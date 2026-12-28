/* The ChatGPT-composed soundtrack: one looping MP3 per scene, decoded on
   demand and looped sample-accurately through Web Audio. Scenes without a
   recording yet fall back to the live synth score (score.js). */
function createSoundtrack(ctx, output, score) {
  'use strict';
  // One exploration theme per realm (28 Dec soundtrack, in the vein of early-90s
  // action-RPG scores; Drowned Shrine and Ghost Sakura now have their own).
  const realm = ['ember', 'briar', 'rime', 'eclipse', 'tide', 'storm', 'sakura', 'abyss'];
  const battles = ['a', 'a', 'b', 'b', 'c', 'c', 'd', 'd'];
  const bosses = ['a', 'a', 'b', 'b', 'c', 'c', 'd', 'd'];
  // Where a track's loop begins when it has an intro, in seconds after its
  // first sound (so decoders that keep or strip MP3 padding agree).
  // final_boss: 8 s intro, loop 8-104 s; its last 60 ms blend into the loop start.
  const intros = { final_boss: 350796 / 44100 };
  function file(id) {
    if (id === 'menu') return 'title_theme';
    if (id === 'prologue') return 'prologue';
    if (id === 'inn') return 'lantern_inn';
    if (id === 'final') return 'final_boss';
    const m = /^(field|battle|boss)(\d?)$/.exec(id);
    if (!m) return '';
    const z = Number(m[2] || 0);
    if (m[1] === 'field') return 'field_' + realm[z];
    return m[1] === 'battle' ? 'battle_' + battles[z] : 'boss_' + bosses[z];
  }
  const missing = new Set();
  const buffers = new Map(); // name -> Promise<AudioBuffer|null>, kept small (LRU)
  function load(name) {
    if (!name || missing.has(name)) return Promise.resolve(null);
    if (buffers.has(name)) {
      const p = buffers.get(name);
      buffers.delete(name);
      buffers.set(name, p);
      return p;
    }
    const p = fetch('music/' + name + '.mp3?v=abyss33')
      .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((bytes) => new Promise((ok, no) => ctx.decodeAudioData(bytes, ok, no)))
      .catch(() => {
        missing.add(name);
        buffers.delete(name);
        return null;
      });
    buffers.set(name, p);
    while (buffers.size > 4) buffers.delete(buffers.keys().next().value);
    return p;
  }
  // MP3 encoders pad both ends with silence; loop only the sounding part.
  function bounds(buffer, name) {
    if (buffer.loopBounds) return buffer.loopBounds;
    const data = buffer.getChannelData(0),
      rate = buffer.sampleRate,
      limit = Math.min(data.length, rate * 0.15);
    let a = 0,
      b = data.length - 1;
    while (a < limit && Math.abs(data[a]) < 2e-4) a++;
    while (b > data.length - limit && Math.abs(data[b]) < 2e-4) b--;
    const start = a / rate + (intros[name] ?? 0);
    buffer.loopBounds = [start, (b + 1) / rate, a / rate];
    return buffer.loopBounds;
  }
  let want = 'menu',
    paused = true,
    playing = null, // { name, source, gain, began, offset }
    serial = 0,
    usingScore = false;
  function stop(fade = 0.6) {
    if (!playing) return;
    const { source, gain } = playing;
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + fade);
    try {
      source.stop(now + fade + 0.05);
    } catch {}
    playing = null;
  }
  function start(name, buffer, offset = 0, fade = 0.35) {
    const [loopStart, loopEnd, head] = bounds(buffer, name);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = loopStart;
    source.loopEnd = loopEnd;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    source.connect(gain).connect(output);
    const now = ctx.currentTime + 0.02;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(1, now + fade);
    const at = offset > 0 ? offset : head;
    source.start(now, at);
    playing = { name, source, gain, began: now - at, loopStart, loopEnd };
  }
  // Where the current loop is, so a pause can resume in place.
  function position() {
    if (!playing) return 0;
    const { began, loopStart, loopEnd } = playing;
    let t = ctx.currentTime - began;
    if (t > loopEnd) t = loopStart + ((t - loopStart) % (loopEnd - loopStart));
    return t;
  }
  const resume = new Map();
  function update() {
    const id = ++serial;
    const name = file(want);
    if (paused) return;
    if (playing && playing.name === name) return;
    if (!name || missing.has(name)) {
      stop();
      useScore(true);
      return;
    }
    load(name).then((buffer) => {
      if (id !== serial || paused) return;
      if (!buffer) return update();
      if (playing) {
        // Fields remember where they were; battles start from the top.
        if (playing.name.startsWith('field') || playing.name === 'title_theme')
          resume.set(playing.name, position());
        stop();
      }
      useScore(false);
      start(name, buffer, resume.get(name) || 0);
      if (!name.startsWith('field') && name !== 'title_theme') resume.delete(name);
    });
  }
  function useScore(on) {
    if (on === usingScore) return;
    usingScore = on;
    if (on) {
      score.scene(want);
      score.pause(paused);
    } else score.pause(true);
  }
  function scene(id) {
    want = id;
    if (usingScore) score.scene(id);
    update();
    // Warm the likely next track so the battle starts without a gap.
    const z = /\d$/.test(id) ? id.slice(-1) : '';
    if (id.startsWith('field')) load(file('battle' + z));
  }
  function pause(value) {
    value = !!value;
    if (value === paused) return;
    paused = value;
    if (paused) {
      if (playing) resume.set(playing.name, position());
      stop(0.15);
      if (usingScore) score.pause(true);
    } else if (usingScore) score.pause(false);
    else update();
  }
  // One-shot cues (boss power-up sting, victory fanfare) on their own bus,
  // so the looping track can duck underneath them.
  function cue(name, bus, offset = 0, volume = 0.9) {
    return load(name).then((buffer) => {
      if (!buffer) return 0;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      source.connect(gain).connect(bus);
      source.start(ctx.currentTime + 0.01, Math.min(offset, buffer.duration - 0.1));
      return buffer.duration - offset;
    });
  }
  return { scene, pause, preview: () => score.preview(), file, cue };
}
