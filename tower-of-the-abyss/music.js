/* One audio context for the live score, battle effects and Japanese voice cast.
   Unlock in a user gesture. Preference changes are shared across save slots. */
const music = (() => {
  'use strict';
  const levels = { voice: 90, music: 60, effects: 80 };
  const storageKey = 'pixelFired.mix';
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const key in levels) {
      const value = saved?.[key];
      if (Number.isInteger(value) && value >= 0 && value <= 100) levels[key] = value;
    }
  } catch {
    /* Local storage can be disabled. */
  }

  const banks = [],
    channels = {};
  let ctx,
    master,
    score,
    foley,
    samples,
    duck,
    current = 'menu',
    muted = false;
  let speaker,
    serial = 0,
    test = 0;
  const silent = () => !ctx || muted || document.hidden;
  function gain(output, volume = 1) {
    const node = ctx.createGain();
    node.gain.value = volume;
    node.connect(output);
    return node;
  }
  function ramp(node, value, time = 0.012) {
    const param = node.gain,
      now = ctx.currentTime;
    param.cancelScheduledValues(now);
    param.setTargetAtTime(value, now, time);
  }
  function level(key, value) {
    if (!Object.hasOwn(levels, key)) return 0;
    if (Number.isFinite(value)) {
      levels[key] = Math.min(100, Math.max(0, Math.round(value)));
      try {
        localStorage.setItem(storageKey, JSON.stringify(levels));
      } catch {}
      if (ctx) {
        ramp(channels[key], levels[key] / 100);
        if (key === 'music') score.pause(silent() || !levels.music);
        if (key === 'voice') {
          if (!levels.voice) interrupt();
          else warm();
        }
      }
    }
    return levels[key];
  }
  function sync() {
    if (!ctx) return;
    ramp(master, silent() ? 0 : 1);
    score.pause(silent() || !levels.music);
    if (silent()) interrupt();
    else {
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      warm();
    }
  }
  function unlock() {
    if (ctx) {
      if (!silent() && ctx.state !== 'running') sync();
      return;
    }
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    try {
      ctx = new Audio();
    } catch {
      return;
    }
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -5;
    limiter.knee.value = 5;
    limiter.ratio.value = 8;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;
    limiter.connect(ctx.destination);
    master = gain(limiter, 0);
    for (const key in levels) channels[key] = gain(master, levels[key] / 100);
    duck = gain(channels.music);
    score = createSoundtrack(ctx, duck, createScore(ctx, duck));
    foley = createFoley(ctx, channels.effects);
    if (typeof createSamples === 'function') {
      samples = createSamples(ctx, channels.effects);
      samples.load();
    }
    score.scene(current);
    document.addEventListener('visibilitychange', sync);
    sync();
  }
  function scene(name) {
    if (current === name) return;
    current = name;
    if (ctx) score.scene(name);
  }
  function mute(value) {
    muted = !!value;
    sync();
  }
  function lower(until, value) {
    ramp(duck, value, 0.021);
    duck.gain.setTargetAtTime(1, until, 0.14);
  }
  // A recorded music cue: the score dips underneath it while it plays.
  function cue(name, offset = 0) {
    if (silent() || !levels.music || !score.cue) return;
    score.cue(name, channels.music, offset).then((len) => {
      if (len) lower(ctx.currentTime + Math.max(0.5, len - 1.2), 0.12);
    });
  }
  function sfx(name) {
    if (silent() || !levels.effects) return;
    if (name === 'win' || name === 'lose') lower(ctx.currentTime + 1.95, 0.19);
    foley.sfx(name);
  }

  // A bank holds one gapless encoded recording per hero and cue ranges in
  // seconds. Inline data also lets the downloadable build run without a server.
  function bank(id, cues, encoded) {
    banks[id] = { cues, encoded };
    if (!silent() && levels.voice) decode(banks[id]);
  }
  function decode(entry) {
    if (!entry.ready) {
      const bytes = Uint8Array.from(atob(entry.encoded), (c) => c.charCodeAt(0));
      entry.ready = ctx.decodeAudioData(bytes.buffer).catch(() => null);
    }
    return entry.ready;
  }
  function warm() {
    if (!silent() && levels.voice) banks.forEach(decode);
  }
  function interrupt() {
    ++serial;
    if (!speaker) return;
    ramp(speaker.gain, 0, 0.006);
    speaker.src.stop(ctx.currentTime + 0.035);
    speaker = null;
    ramp(duck, 1, 0.08);
  }
  // Inn recruits borrow a founding hero's recording at a different pitch.
  const voices = { 6: [3, 0.93], 7: [2, 0.95], 8: [0, 1.06], 9: [4, 1.07] };
  function speak(id, index, demo = false) {
    const [bank, rate] = banks[id] ? [id, 1] : voices[id] || [id, 1];
    const entry = banks[bank],
      cue = entry?.cues[Math.min(index, (entry?.cues.length || 1) - 1)];
    if (!cue || silent() || !levels.voice) return;
    interrupt();
    const request = serial,
      time = ctx.currentTime;
    decode(entry).then((buffer) => {
      if (!buffer || request !== serial || silent() || !levels.voice) return;
      if (!demo && ctx.currentTime - time > 0.24) return;
      const start = ctx.currentTime + 0.005;
      const [offset, duration] = cue;
      const src = ctx.createBufferSource();
      const bus = gain(channels.voice);
      const voice = { src, gain: bus };
      speaker = voice;
      src.buffer = buffer;
      src.playbackRate.value = rate;
      src.connect(bus);
      src.onended = () => {
        src.disconnect();
        bus.disconnect();
        if (speaker === voice) speaker = null;
      };
      lower(start + Math.max(0.12, duration / rate - 0.07), 0.42);
      src.start(start, offset, duration);
    });
  }
  function action(fx, duration, hero) {
    if (silent()) return;
    if (levels.effects && !samples?.action(fx, duration, foley.kind(fx))) foley.action(fx, duration);
    if (Number.isInteger(hero) && Number.isInteger(fx.skill)) {
      const style = fx.skill === 0 ? DB.styles({ id: hero }).indexOf(fx.type) : 0;
      const index = style > 0 ? DB.classes[hero].skills.length + style - 1 : fx.skill;
      speak(hero, index);
    }
  }
  function preview(key) {
    if (silent() || !levels[key]) return;
    if (key === 'voice') {
      const cast = [4, 0, 2, 3, 1, 5];
      speak(cast[test++ % cast.length], 1, true);
    } else if (key === 'music') score.preview();
    else sfx('equip');
  }
  // One recorded sound by set name (e.g. 'boss_roar'), if it has loaded.
  function sample(set, delay = 0, volume = 1) {
    if (silent() || !levels.effects || !samples) return false;
    return samples.play(set, ctx.currentTime + delay, volume, 0, 0.02);
  }
  return { unlock, scene, mute, level, sfx, cue, bank, action, preview, sample };
})();
window.music = music;
