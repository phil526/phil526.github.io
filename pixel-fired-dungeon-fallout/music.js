/* The Lantern Stair · original score in D minor
   Each bar starts with a chord. A dash holds a note for one more eighth. */
(() => {
  'use strict';
  const chords = {
    d: [38, 53, 57, 60, 64], // Dm9
    b: [34, 50, 53, 57, 58], // Bb major 7
    g: [43, 53, 57, 58, 62], // Gm9
    s: [33, 52, 55, 57, 62], // A7sus4
    a: [33, 52, 55, 57, 61], // A7
    c: [36, 52, 55, 60, 62], // Cadd9
    h: [41, 50, 53, 57, 62], // Dm/F
    e: [40, 52, 55, 58, 62], // Em half-diminished
    f: [41, 53, 57, 60, 64], // F major 7
    F: [41, 53, 57, 60, 65], // F
    B: [34, 50, 53, 58, 62], // Bb
    C: [36, 52, 55, 58, 60], // C7
    D: [38, 53, 57, 62, 65], // D minor
    G: [43, 50, 55, 58, 62], // G minor
    A: [45, 52, 57, 60, 64], // A minor
    R: [43, 50, 55, 59, 62], // G major
    E: [40, 52, 55, 59, 62], // Em7
    P: [39, 51, 55, 58, 62], // Eb major 7
  };
  const score = [
    'd . A4 D5 - - C5 A4 E4',
    'b F4 - - A4 - G4 F4 -',
    'g D4 G4 Bb4 - - A4 F4 G4',
    's E4 - - - . D4 E4 -',
    'd . A4 D5 - F5 E5 D5 A4',
    'c G4 - - C5 D5 - E5 -',
    'b D5 - C5 A4 - F4 A4 -',
    'a C#5 - A4 G4 E4 - F4 G4',

    'g Bb4 - A4 G4 - D4 F4 -',
    'h A4 - - F4 A4 C5 D5 -',
    'e G4 - Bb4 D5 - E5 D5 Bb4',
    'a A4 - - - . A4 G4 E4',
    'b F4 - A4 D5 - C5 A4 F4',
    'c G4 - C5 E5 - D5 C5 E4',
    'd F4 A4 D5 - - E5 F5 A4',
    'd D5 - - - . . . .',

    'f C5 - A4 G4 - E4 F4 -',
    'c G4 C5 - D5 E5 - C5 -',
    'g Bb4 - D5 - G5 F5 D5 -',
    'd E5 - F5 D5 - A4 - .',
    'b D5 - F5 - - E5 D5 A4',
    'f C5 - A4 C5 - G4 F4 E4',
    'e G4 - Bb4 - D5 E5 G5 E5',
    'a E5 - C#5 - A4 G4 E4 -',

    'd . A4 D5 - - C5 A4 E4',
    'b F4 - - A4 - G4 F4 -',
    'g D4 G4 Bb4 - - D5 E5 F5',
    'c E5 - D5 C5 - G4 E4 -',
    'b F4 A4 D5 - - C5 A4 F4',
    'g G4 Bb4 D5 - F5 E5 D5 Bb4',
    's A4 - G4 E4 - D4 - -',
    'a C#4 - - E4 - G4 A4 -',
  ].map(measure);

  // Hearthside · a lilting 6/8 tune in the relative major.
  const tavern = [
    'F A4 - C5 A4 G4 F4',
    'B D4 - F4 G4 A4 Bb4',
    'C G4 - E4 C4 E4 G4',
    'F A4 - - . C4 F4',
    'D A4 - D5 C5 A4 F4',
    'G Bb4 - A4 G4 F4 D4',
    'C E4 - G4 C5 Bb4 G4',
    'F A4 - G4 F4 - -',

    'F A4 - C5 A4 G4 F4',
    'B D4 - F4 Bb4 - D5',
    'C C5 Bb4 G4 E4 - G4',
    'F A4 - - C5 - A4',
    'D F4 - A4 D5 C5 A4',
    'B Bb4 - F4 D4 - F4',
    'C E4 F4 G4 C5 - Bb4',
    'F A4 - F4 . . C5',

    'B D5 - - F5 E5 D5',
    'F C5 - A4 F4 - G4',
    'G Bb4 A4 G4 D4 F4 G4',
    'D A4 - - . A4 C5',
    'B D5 - Bb4 F4 - Bb4',
    'A C5 - A4 E4 - C4',
    'G D4 - G4 Bb4 A4 F4',
    'C G4 - - . E4 G4',

    'F A4 - C5 A4 G4 F4',
    'B D4 - F4 G4 A4 Bb4',
    'C G4 - E4 C4 E4 G4',
    'D A4 - D5 F5 E5 D5',
    'B Bb4 - D5 F4 G4 A4',
    'G Bb4 - A4 G4 F4 D4',
    'C E4 F4 G4 C5 Bb4 G4',
    'F F4 - - . C4 F4',
  ].map(measure);

  // A Light in the Window · three four-bar movements in 6/8.
  const prologue = [
    'd . A4 D5 - - E5',
    'f C5 - - A4 - G4',
    'b F4 A4 D5 - F5 -',
    'c E5 - D5 C5 - .',

    'P Eb4 - Bb3 G3 - -',
    'D A3 D4 - F4 - D4',
    'a C#4 E4 A4 - G4 E4',
    'D D4 - - . A3 C4',

    'B D4 - F4 Bb4 - A4',
    'G G4 - D4 F4 G4 Bb4',
    'C C5 - G4 E4 G4 Bb4',
    'F A4 - G4 F4 - -',
  ].map(measure);

  // Each dungeon has a field theme, two linking passages and a boss theme.
  // The boss reprises the other passages in reverse order in a new key.
  const briar = [
    // Dancing lights · Dorian
    'D D4 A4 - D5 C5 - A4 F4',
    'R G4 - B4 D5 E5 D5 B4 -',
    'A A4 E4 - C4 E4 - A4 C5',
    'R B4 - G4 A4 B4 - D5 -',
    'D D5 C5 A4 - F4 E4 D4 -',
    'F C5 - A4 C5 F5 - E5 C5',
    'E B4 G4 - E4 G4 B4 D5 -',
    'a C#5 - E5 - A4 - G4 E4',

    'F F4 - A4 C5 A4 F4 G4 A4',
    'c G4 - E4 - D4 C4 D4 E4',
    'R G4 B4 D5 - B4 D5 E5 -',
    'D F5 - D5 - C5 A4 F4 -',
    'A E4 A4 C5 - A4 E4 C4 E4',
    'E G4 - E4 B4 - G4 E4 G4',
    'F A4 C5 D5 F5 E5 C5 A4 -',
    'R B4 - D5 B4 G4 - A4 -',

    'D F4 - - E4 D4 A4 - C5',
    'R B4 - A4 G4 - D4 E4 G4',
    'E B4 - - D5 E5 G5 E5 D5',
    'A C5 - B4 A4 - C5 B4 A4',
    'F F4 A4 C5 - F5 E5 C5 -',
    'c G4 E4 C4 - E4 G4 C5 -',
    'R B4 - G4 D5 - G4 B4 D5',
    'a C#5 - A4 E4 G4 - E4 -',

    // The Thorn Regent
    'D A3 D4 F4 A4 - D5 - C5',
    'R B4 G4 D4 B3 D4 - G4 -',
    'F A4 - F4 A4 C5 - A4 C5',
    'a C#5 - E5 C#5 A4 G4 E4 -',
    'D D4 F4 A4 D5 F5 - D5 -',
    'R E5 D5 B4 D5 G5 - E5 D5',
    'E B4 E4 G4 B4 D5 B4 G4 E4',
    'a A4 - G4 E4 C#4 - E4 -',
  ].map(measure);
  const rime = [
    // Mirrors in the ice
    'd E5 - . D5 A4 - C5 D5',
    'b F5 - - . D5 C5 A4 -',
    'g Bb4 - D5 - G5 F5 D5 Bb4',
    'c E5 - C5 G4 - . C5 D5',
    'f E5 - . C5 A4 - G4 E4',
    'b F4 - A4 D5 - F5 D5 -',
    'e Bb4 - G4 - E4 G4 D5 -',
    's A4 - - . E5 D5 A4 -',

    'g G4 D5 - F5 - D5 Bb4 A4',
    'h F4 A4 - D5 - C5 A4 -',
    'e G4 Bb4 D5 E5 - D5 Bb4 -',
    'a A4 - - E4 C#5 - E5 -',
    'b F5 - D5 A4 D5 - C5 A4',
    'P Bb4 - G4 Eb4 G4 - Bb4 D5',
    'D F4 D5 - A4 D5 - F5 E5',
    'c G4 C5 E5 - D5 - C5 -',

    'b D5 - - C5 A4 F4 A4 -',
    'g Bb4 - - A4 G4 D4 G4 -',
    'd E4 F4 A4 - C5 - D5 E5',
    'A C5 - B4 - A4 - . E4',
    'P Eb4 - G4 Bb4 D5 - G4 -',
    'b F4 - A4 Bb4 D5 - A4 F4',
    'e E4 G4 Bb4 - D5 - E5 G5',
    'a E5 - - C#5 A4 G4 E4 -',

    // The Frost Titan
    'D D5 - A4 D5 - F5 E5 D5',
    'P Eb5 - Bb4 Eb5 - G5 Eb5 D5',
    'b Bb4 D5 - A4 Bb4 - F4 D4',
    'a E4 - A4 - C#5 - E5 -',
    'g D5 - Bb4 D5 - G5 F5 D5',
    'b A4 - F4 A4 - D5 C5 Bb4',
    'e G4 E4 Bb4 G4 D5 Bb4 E5 D5',
    'a C#5 - A4 - E4 G4 A4 -',
  ].map(measure);
  const spire = [
    // The broken bell · harmonic minor
    'D D4 - A4 C#5 D5 - E5 F5',
    'a E5 - C#5 A4 - G4 E4 C#4',
    'b D4 - F4 A4 Bb4 - C5 D5',
    'g G4 - D4 Bb3 D4 F4 G4 -',
    'P G4 Bb4 D5 - Eb5 D5 Bb4 G4',
    'D F4 A4 C#5 - D5 A4 F4 D4',
    'e E4 G4 Bb4 - D5 E5 G5 -',
    'a E5 - - C#5 A4 G4 E4 -',

    'g D4 Bb4 - D5 G5 - F5 D5',
    'D A4 F4 - A4 D5 - C5 A4',
    'b Bb4 - D5 F5 D5 - A4 Bb4',
    'a C#5 - E5 - A4 - C#5 -',
    'D D5 C#5 D5 A4 F4 D4 E4 F4',
    'c G4 E4 G4 C5 E5 C5 G4 -',
    'b F4 D4 F4 A4 D5 A4 F4 D4',
    'a E4 - C#4 E4 A4 - E5 -',

    'P Eb5 - - D5 Bb4 - G4 Eb4',
    'b F4 - - A4 D5 C5 Bb4 A4',
    'g G4 - F4 D4 Bb3 - D4 F4',
    'D A4 - - F4 D4 F4 A4 D5',
    'e E5 D5 Bb4 G4 E4 - G4 -',
    'g Bb4 G4 D4 G4 Bb4 - D5 -',
    's E5 A4 D5 A4 G4 E4 D4 -',
    'a C#4 E4 A4 C#5 - E5 C#5 A4',

    // The Void Seraph
    'D A4 D5 A4 F4 D4 - D5 -',
    'a C#5 E5 C#5 A4 E4 - E5 -',
    'P Eb5 D5 Eb5 G5 Eb5 - Bb4 G4',
    'D F4 D4 F4 A4 C#5 - D5 -',
    'g Bb4 D5 G5 F5 D5 Bb4 G4 D4',
    'b F4 Bb4 D5 F5 D5 Bb4 F4 D4',
    'e G4 Bb4 E5 D5 Bb4 E4 G4 Bb4',
    'a A4 C#5 E5 - C#5 A4 E4 C#4',
  ].map(measure);

  function measure(line) {
    const [key, ...notes] = line.split(' ');
    const melody = notes.map((note, i) => {
      if (note === '-' || note === '.') return null;
      const name = note.slice(0, -1);
      const pitch =
        12 * (1 + Number(note.slice(-1))) +
        { C: 0, 'C#': 1, D: 2, Eb: 3, E: 4, F: 5, G: 7, A: 9, Bb: 10, B: 11 }[name];
      let beats = 1;
      while (notes[i + beats] === '-') beats++;
      return { pitch, beats };
    });
    return { chord: chords[key], melody };
  }

  let ctx, output, musicBus, lead, effects, noise, wave;
  let muted = false,
    mode = 'menu',
    step = 0,
    when = 0,
    timer;
  const tempo = { menu: 86, battle: 112, boss: 122, inn: 88, prologue: (24 * 30) / 8.5 };
  const nextBar = { menu: 0, battle: 8, boss: 0, inn: 0, prologue: 0 };
  const areas = {};
  function area(id, tune, bpm, key, voice) {
    const boss = id.startsWith('boss');
    const phrases = boss ? [24, 16, 8, 24] : [0, 8, 16, 0];
    const bars = phrases.flatMap((offset) => tune.slice(offset, offset + 8));
    areas[id] = { bars, boss, key, voice };
    tempo[id] = bpm;
    nextBar[id] = 0;
  }
  area('battle1', briar, 110, 2, 'flute');
  area('boss1', briar, 124, -2, 'reed');
  area('battle2', rime, 98, -2, 'glass');
  area('boss2', rime, 115, 1, 'glass');
  area('battle3', spire, 115, -1, 'organ');
  area('boss3', spire, 126, 1, 'organ');
  const track = () => {
    if (mode === 'prologue') return prologue;
    return areas[mode]?.bars || (mode === 'inn' ? tavern : score);
  };
  const meter = () => track()[0].melody.length;
  const hz = (note) => 440 * 2 ** ((note - 69) / 12);

  function gain(to, level) {
    const node = ctx.createGain();
    node.gain.value = level;
    node.connect(to);
    return node;
  }

  function instrument(...partials) {
    const harmonics = new Float32Array([0, ...partials]);
    return ctx.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
  }

  function player() {
    output = gain(ctx.destination, muted ? 0 : 1);
    effects = gain(output, 0.78);
    wave = {
      flute: instrument(1, 0.14, 0.28, 0.035, 0.065, 0, 0.014),
      reed: instrument(1, 0.36, 0.19, 0.09, 0.12, 0.08, 0.03),
      harp: instrument(1, 0.28, 0.09, 0.12, 0.03),
      lute: instrument(1, 0.43, 0.2, 0.14, 0.05, 0.03),
      bass: instrument(1, 0.52, 0.21, 0.15, 0.055),
      pad: instrument(1, 0.16, 0.09, 0.05, 0.025, 0.012),
      glass: instrument(1, 0.035, 0.06, 0.11, 0, 0.035),
      organ: instrument(1, 0.49, 0.26, 0.18, 0.05, 0.05, 0.025, 0.02),
    };
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.35), ctx.sampleRate);
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;

    startScene();
  }

  function startScene() {
    if (musicBus) {
      const previous = musicBus;
      previous.gain.setTargetAtTime(0, ctx.currentTime, 0.045);
      setTimeout(() => previous.disconnect(), 400);
    }
    musicBus = gain(output, 0.61);
    // A little room ambience on the lead, keeping the rhythm section crisp.
    lead = gain(musicBus, 1);
    const echo = ctx.createDelay();
    echo.delayTime.value = (mode === 'inn' ? 15 : 45) / tempo[mode];
    const filter = ctx.createBiquadFilter();
    filter.frequency.value = 1800;
    lead.connect(echo);
    echo.connect(filter);
    filter.connect(gain(musicBus, mode === 'inn' ? 0.14 : 0.22));
    step = nextBar[mode] * meter();
    when = ctx.currentTime + 0.08;
  }

  // Notes use MIDI pitch. An optional final pitch gives a smooth portamento.
  function tone(bus, timbre, pitch, t, length, level, hold = 0, attack = 0.005, end = pitch) {
    const source = ctx.createOscillator();
    if (typeof timbre === 'string') source.type = timbre;
    else source.setPeriodicWave(timbre);
    source.frequency.setValueAtTime(hz(pitch), t);
    if (end !== pitch) source.frequency.exponentialRampToValueAtTime(hz(end), t + length * 0.76);
    const env = gain(bus, 0);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(level, t + attack);
    if (hold > attack) env.gain.linearRampToValueAtTime(level * 0.76, t + hold);
    env.gain.exponentialRampToValueAtTime(0.00005, t + length);
    source.connect(env);
    source.start(t);
    source.stop(t + length + 0.01);
  }

  function rustle(bus, t, length, level, frequency) {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.value = frequency;
    band.Q.value = 0.65;
    const env = gain(bus, 0);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(level, t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.00005, t + length);
    src.connect(band);
    band.connect(env);
    src.start(t);
    src.stop(t + length);
  }

  function playTavern(bar, i, t, beat) {
    const { melody, chord } = tavern[bar];
    const note = melody[i];
    const bridge = bar >= 16 && bar < 24;
    if (note) {
      const held = beat * (note.beats - 0.13);
      tone(lead, bridge ? wave.flute : wave.pad, note.pitch, t, held + 0.25, 0.057, held, 0.038);
      tone(lead, wave.lute, note.pitch, t, 0.58, 0.036);
    }

    // A walking bass under brushed lute chords. Reverse the upstroke.
    if (i % 3 === 0) {
      const skip = bar % 4 === 3 ? 12 : 7;
      tone(musicBus, wave.bass, chord[0] + (i ? skip : 0), t, beat * 3, i ? 0.055 : 0.072, beat, 0.017);
      if (bridge && !i) {
        for (const pitch of chord.slice(1, 4)) {
          tone(musicBus, wave.pad, pitch, t, beat * 6.5, 0.016, beat * 4, 0.17);
        }
      }
    } else if (i % 3 === 1) {
      for (let j = 1; j <= 3; j++) {
        const pitch = chord[i === 1 ? j : 4 - j];
        tone(musicBus, wave.lute, pitch, t + 0.013 * j, 0.8, 0.031, 0.052);
      }
    } else {
      const index = i === 2 ? 4 : 2 + (bar % 2);
      tone(musicBus, wave.harp, chord[index], t, 0.62, 0.039, 0.043);
    }
  }

  function playPrologue(bar, i, t, beat) {
    const { melody, chord } = prologue[bar];
    const night = bar >= 4 && bar < 8;
    const home = bar >= 8;
    if (!i) {
      // Rolled harmonies linger just across each bar line.
      for (let j = 1; j <= 4; j++) {
        tone(musicBus, wave.pad, chord[j], t + j * 0.025, beat * 7, 0.017, beat * 4.55, 0.28);
      }
      tone(musicBus, night ? wave.organ : wave.bass, chord[0], t, beat * 6.6,
        night ? 0.064 : 0.043, beat * 3.85, night ? 0.12 : 0.27);
    }
    const note = melody[i];
    if (note) {
      const length = beat * (note.beats - 0.14);
      const voice = night ? wave.organ : home ? wave.flute : wave.glass;
      tone(lead, voice, note.pitch, t, length + 0.41, 0.045, length, night ? 0.08 : 0.048);
      if (!night) tone(lead, wave.harp, note.pitch, t, 0.63, 0.025, 0, 0.016);
    }
    if (night) {
      // The organ's answering figure folds down and rises like a wingbeat.
      const pitch = chord[[4, 3, 2, 1, 2, 3][i]];
      tone(musicBus, wave.reed, pitch, t, beat * 1.82, 0.022, beat * 0.52, 0.051);
      if (!i && bar !== 7) rustle(musicBus, t, 0.34, 0.041, 570);
    } else {
      const pitch = chord[[1, 2, 3, 4, 3, 2][i]];
      tone(musicBus, home ? wave.lute : wave.harp, pitch, t, beat * 2.6,
        home ? 0.036 : 0.025, 0.048, 0.014);
      if (home && i === 3) tone(musicBus, wave.harp, chord[0] + 12, t, 0.95, 0.036);
    }
  }

  function playArea(area, bar, i, t, beat) {
    const { boss, voice, key, bars } = area;
    const { melody, chord } = bars[bar];
    const note = melody[i];
    const glass = voice === 'glass',
      organ = voice === 'organ';
    const song = (instrument, pitch, volume, length, hold = 0, offset = 0, attack = 0.006) =>
      tone(
        musicBus,
        wave[instrument],
        pitch + key,
        t + beat * offset,
        beat * length,
        volume,
        beat * hold,
        attack,
      );

    if (note) {
      const sustain = beat * (note.beats - (glass ? 0.45 : 0.17));
      tone(
        lead,
        wave[voice],
        note.pitch + key,
        t,
        sustain + (glass ? 0.75 : 0.21),
        glass ? 0.063 : 0.074,
        sustain,
        glass ? 0.004 : 0.018,
      );
      if (boss || bar >= 24) {
        song(organ ? 'organ' : 'pad', note.pitch - 12, 0.034, note.beats + 0.38, note.beats * 0.76);
      }
    }

    if (glass) {
      // Bell overtones and a slow pad above a syncopated bass.
      if (!i) for (const pitch of chord.slice(1)) song('pad', pitch, 0.019, 8.1, 5.5, 0, 0.19);
      if ([0, 3, 4, 7].includes(i))
        song('bass', chord[0] + (i % 2 ? 12 : 0), 0.076, i % 2 ? 1 : 2.6, i % 2 ? 0.21 : 0.96);
      const chime = chord[[1, 4, 3, 2, 1, 2, 3, 4][i]];
      song('glass', chime + (i % 2 ? 12 : 0), 0.036, 2.8, 0, 0.5);
      if (note) song('harp', note.pitch + 12, 0.019, 1.48);
    } else if (organ) {
      // Cathedral bells and pedal notes, grouped 3 + 3 + 2.
      if ([0, 3, 6].includes(i)) {
        for (const pitch of chord.slice(1, 4)) song('organ', pitch, 0.028, 2.7, 1.17, 0, 0.026);
        if (i === 0 && bar % 2 === 0) song('glass', chord[0] + 24, 0.039, 5.2);
      }
      song('bass', chord[0] + (i % 2 ? 12 : 0), 0.085, 1.3, 0.54);
      song('reed', chord[[2, 4, 3, 1, 3, 4, 2, 1][i]], 0.036, 1.1, 0.18, 0.5);
    } else {
      // Plucked strings, wooden clicks and an answering flute.
      if (i === 0 || i === 4 || i === 7) song('bass', chord[0] + (i === 7 ? 12 : 0), 0.082, 3.2, 0.96);
      const string = chord[[1, 2, 4, 3, 1, 3, 2, 4][i]];
      song('lute', string, 0.061, 1.9, 0.22);
      if (i % 2) song('harp', string + 12, 0.039, 1.2, 0, 0.5);
      if (i === 3 || i === 6) {
        tone(musicBus, 'triangle', 73, t, 0.077, 0.048, 0, 0.002, 65);
        song('flute', chord[3], 0.029, 1.32, 0.63, 0, 0.033);
      }
    }
    const kick = i === 0 || i === 4 || (boss && (i === 3 || i === 5));
    if (kick) tone(musicBus, 'sine', 48, t, glass ? 0.32 : 0.22, 0.132, 0.015, 0.002, 28);
    if (i === 2 || i === 6) {
      rustle(musicBus, t, 0.19, boss ? 0.074 : 0.054, glass ? 2850 : 1250);
      tone(musicBus, 'triangle', 54, t, 0.14, 0.06, 0.012, 0.003, 43);
    }
    if (i % 2) rustle(musicBus, t, 0.08, 0.032, 4700);
    if ((boss && i % 2) || (bar % 4 === 3 && i >= 6)) rustle(musicBus, t + beat / 2, 0.12, 0.063, 1700);
  }

  function playStep(n, t, beat) {
    const bar = Math.floor(n / meter()),
      i = n % meter();
    if (mode === 'inn') return playTavern(bar, i, t, beat);
    if (mode === 'prologue') return playPrologue(bar, i, t, beat);
    if (areas[mode]) return playArea(areas[mode], bar, i, t, beat);
    const { melody, chord } = score[bar];
    const combat = mode !== 'menu',
      boss = mode === 'boss';
    const transpose = boss ? -2 : 0;
    const play = (voice, pitch, offset, ...env) =>
      tone(musicBus, voice, pitch + transpose, t + offset * beat, ...env);

    const note = melody[i];
    if (note) {
      const duration = beat * (note.beats - (combat ? 0.23 : 0.08));
      const strength = (i % 2 ? 0.061 : 0.072) * (combat ? 1.08 : 1);
      tone(
        lead,
        combat ? wave.reed : wave.flute,
        note.pitch + transpose,
        t,
        duration + 0.18,
        strength,
        duration,
        combat ? 0.011 : 0.033,
      );
      play(wave.harp, note.pitch, 0, beat * 1.4, 0.028);
      if (boss || (bar >= 16 && bar < 24))
        play(wave.flute, note.pitch - 12, 0, duration + 0.15, 0.032, duration, 0.022);
    }

    if (!combat) {
      if (!i) {
        for (let j = 1; j < 5; j++) play(wave.pad, chord[j], 0.04 * j, beat * 9, 0.021, beat * 6, 0.22);
      }
      if (!i || i === 5)
        play(
          wave.bass,
          chord[0] + (i ? 12 : 0),
          0,
          beat * (i ? 3 : 6.3),
          i ? 0.051 : 0.082,
          beat * (i ? 0.56 : 2.5),
          0.024,
        );
      const string = [0, 2, 3, 4, 1, 2, 4, 3][i];
      const octave = string === 0 || (i === 6 && bar % 4 === 3);
      if (i !== 3 || bar >= 8)
        play(wave.harp, chord[string] + (octave ? 12 : 0), 0, beat * 2.3, i % 2 ? 0.04 : 0.051);
    } else {
      // The combat arrangement adds syncopated chords and a marching rhythm.
      if (i === 0 || i === 3 || i === 6) {
        for (let j = 1; j < 5; j++) play(wave.reed, chord[j], 0, beat * 1.7, 0.021, beat * 0.55, 0.03);
      }
      play(wave.bass, chord[0] + [0, 12, 0, 12, 0, 0, 12, 0][i], 0, beat, i % 2 ? 0.067 : 0.089, beat * 0.43);
      play(wave.harp, chord[[1, 2, 4, 3, 2, 4, 3, 2][i]] + (i % 2 ? 12 : 0), 0.5, beat * 1.32, 0.038);
      if (i === 0 || i === 4 || i === 5 || (boss && i === 3))
        tone(musicBus, 'sine', 50, t, 0.2, 0.14, 0.012, 0.002, 28);
      if (i === 2 || i === 6) {
        rustle(musicBus, t, 0.19, 0.072, 1650);
        play('triangle', 56, 0, 0.11, 0.057);
      }
      if (i % 2) rustle(musicBus, t, 0.075, 0.036, 5200);
      if ((boss && i % 2) || (bar % 4 === 3 && i >= 6)) {
        play(wave.bass, chord[0] + 12, 0.5, 0.115, 0.047);
        rustle(musicBus, t + beat / 2, 0.096, 0.048, 2200);
      }
    }
  }

  function schedule() {
    const beat = 30 / tempo[mode];
    if (when < ctx.currentTime) when = ctx.currentTime + 0.025;
    while (when < ctx.currentTime + 0.16) {
      playStep(step, when, beat);
      step = (step + 1) % (track().length * meter());
      when += beat;
    }
  }

  function sync() {
    if (!ctx) return;
    const quiet = muted || document.hidden;
    output.gain.setTargetAtTime(quiet ? 0 : 1, ctx.currentTime, 0.012);
    if (quiet) {
      clearInterval(timer);
      timer = null;
    } else {
      if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume().catch(() => {});
      if (!timer) {
        schedule();
        timer = setInterval(schedule, 50);
      }
    }
  }

  function unlock() {
    if (!ctx) {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        ctx = new Audio();
        player();
        document.addEventListener('visibilitychange', sync);
      } catch {
        ctx = null;
        return;
      }
    }
    if (!muted && (!timer || ctx.state !== 'running')) sync();
  }

  function scene(next) {
    if (typeof tempo[next] !== 'number' || next === mode) return;
    // Re-enter a scene on a fresh bar without repeating the opening phrase.
    if (ctx && mode !== 'prologue') nextBar[mode] = Math.ceil(step / meter()) % track().length;
    mode = next;
    if (ctx) startScene();
  }

  function mute(value) {
    muted = Boolean(value);
    sync();
  }

  function sfx(name) {
    if (!ctx || muted || document.hidden) return;
    const t = ctx.currentTime + 0.005;
    const chime = (notes, gap, length, level = 0.097, voice = wave.harp) =>
      notes.forEach((pitch, i) => tone(effects, voice, pitch, t + gap * i, length, level));
    const sweep = (from, to, length, level = 0.1, voice = 'triangle') =>
      tone(effects, voice, from, t, length, level, 0.014, 0.003, to);
    switch (name) {
      case 'move':
        sweep(70, 75, 0.065, 0.047);
        break;
      case 'pick':
        chime([69, 76, 81], 0.046, 0.23, 0.077);
        break;
      case 'remove':
        chime([71, 64], 0.058, 0.19, 0.076);
        break;
      case 'back':
        chime([69, 62], 0.063, 0.18, 0.065);
        break;
      case 'error':
        chime([48, 47], 0.09, 0.2, 0.091, wave.reed);
        break;
      case 'start':
        chime([50, 57, 62, 65, 69, 74], 0.072, 0.49);
        break;
      case 'hit':
        rustle(effects, t, 0.127, 0.17, 2550);
        sweep(66, 26, 0.18, 0.18, wave.bass);
        break;
      case 'magic':
        sweep(49, 92, 0.49, 0.092, wave.harp);
        chime([62, 69, 77, 81, 86], 0.049, 0.38, 0.068, 'sine');
        break;
      case 'heal':
        chime([67, 71, 74, 79, 83], 0.088, 0.48, 0.075, wave.flute);
        break;
      case 'guard':
        sweep(60, 45, 0.21, 0.142, wave.bass);
        chime([76, 83], 0.014, 0.42, 0.06);
        break;
      case 'hurt':
        rustle(effects, t, 0.28, 0.19, 800);
        sweep(49, 25, 0.36, 0.157, wave.reed);
        break;
      case 'reward':
        chime([74, 77, 81, 86], 0.077, 0.44, 0.088);
        break;
      case 'trade':
        rustle(effects, t, 0.087, 0.051, 2150);
        chime([81, 88], 0.081, 0.31, 0.073);
        chime([88, 93], 0.081, 0.19, 0.026, 'sine');
        break;
      case 'learn':
        chime([60, 65, 69, 72, 77, 81], 0.065, 0.47, 0.086, wave.flute);
        tone(effects, wave.pad, 65, t + 0.32, 0.84, 0.047, 0.21, 0.042);
        break;
      case 'rest':
        [72, 69, 65, 60].forEach((pitch, i) =>
          tone(effects, wave.pad, pitch, t + i * 0.17, 1.15, 0.063, 0.24, 0.085),
        );
        break;
      case 'equip':
        sweep(56, 38, 0.14, 0.124, wave.bass);
        rustle(effects, t + 0.069, 0.12, 0.087, 1650);
        tone(effects, wave.harp, 77, t + 0.082, 0.39, 0.071);
        break;
      case 'win':
      case 'lose': {
        const win = name === 'win';
        musicBus.gain.setTargetAtTime(0.095, t, 0.05);
        musicBus.gain.setTargetAtTime(0.61, t + 1.85, 0.37);
        chime(
          win ? [62, 69, 74, 78, 81, 78, 81, 86] : [69, 65, 64, 61, 57, 53, 50],
          win ? 0.13 : 0.22,
          0.65,
          0.101,
          wave.flute,
        );
        (win ? [50, 57, 66, 74] : [38, 45, 53, 62]).forEach((pitch) =>
          tone(effects, wave.pad, pitch, t + (win ? 0.91 : 1.32), 1.36, 0.054, 0.51, 0.042),
        );
        break;
      }
    }
  }

  window.music = { unlock, mute, scene, sfx };
})();
