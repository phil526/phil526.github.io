/* Spire of the Fallen Star · short, layered sounds for the interface and combat.
   All scheduling uses the audio clock, including the lead-in before a hit. */
function createFoley(ctx, output) {
  'use strict';

  // Give repeated actions a slightly different texture without consuming any
  // random numbers from the generator that chooses dungeon rooms and rewards.
  let seed = 0x472b35;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
  const scatter = (spread) => (2 * random() - 1) * spread;
  const rate = ctx.sampleRate;
  const staticBed = ctx.createBuffer(1, rate * 2, rate);
  const samples = staticBed.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = scatter(1);

  // A few early wall reflections with a diffuse tail. All sounds share the
  // same short room, so quick menu clicks stay clear of the next selection.
  const dry = ctx.createGain();
  dry.connect(output);
  const room = ctx.createConvolver();
  const ir = ctx.createBuffer(2, Math.floor(rate * 0.35), rate);
  for (let channel = 0; channel < 2; channel++) {
    const side = ir.getChannelData(channel);
    for (let i = Math.floor(rate * 0.026); i < side.length; i++)
      side[i] = scatter(0.0055) * Math.exp(-i / (0.068 * rate));
    side[Math.floor(rate * (0.016 + channel * 0.008))] = 0.095;
    side[Math.floor(rate * (0.043 - channel * 0.01))] = -0.058;
  }
  room.normalize = false;
  room.buffer = ir;
  dry.connect(room);
  room.connect(output);

  function envelope(src, t, dur, level, attack, pan) {
    const env = ctx.createGain();
    const peak = t + Math.min(dur * 0.85, attack);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(level, peak);
    env.gain.exponentialRampToValueAtTime(level * 0.32, peak + (t + dur - peak) * 0.36);
    env.gain.exponentialRampToValueAtTime(0.00005, t + dur);
    env.gain.linearRampToValueAtTime(0, t + dur + 0.003);
    src.connect(env);
    if (pan && ctx.createStereoPanner) {
      const stereo = ctx.createStereoPanner();
      stereo.pan.value = Math.max(-1, Math.min(1, pan));
      env.connect(stereo);
      stereo.connect(dry);
    } else env.connect(dry);
  }

  function note(t, hz, dur, level, pan = 0, end = hz, rise = 0.003, wave = 'sine') {
    const src = ctx.createOscillator();
    src.type = wave;
    src.frequency.setValueAtTime(hz, t);
    if (end !== hz) src.frequency.exponentialRampToValueAtTime(end, t + dur * 0.52);
    envelope(src, t, dur, level, rise, pan);
    src.start(t);
    src.stop(t + dur + 0.005);
  }

  function air(t, hz, end, dur, level, pan = 0, rise = 0.003, q = 0.72) {
    const src = ctx.createBufferSource();
    src.buffer = staticBed;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = q;
    band.frequency.setValueAtTime(hz, t);
    band.frequency.exponentialRampToValueAtTime(end, t + dur * 0.78);
    src.connect(band);
    envelope(band, t, dur, level, rise, pan);
    src.start(t, random() * 0.85);
    src.stop(t + dur + 0.005);
  }

  function bell(t, pitch, dur, level, pan = 0) {
    const hz = 440 * 2 ** ((pitch - 69) / 12);
    note(t, hz, dur, level, pan);
    note(t, hz * 2.012, dur * 0.64, level * 0.34, pan);
    note(t, hz * 3.93, dur * 0.22, level * 0.16, pan);
  }

  function ripple(t, notes, step, level, dur = 0.56) {
    notes.forEach((n, i) => bell(t + step * i, n, dur, level, i % 2 ? 0.16 : -0.16));
  }

  // A metal object vibrates at inharmonic frequencies. Closer modes beating
  // against one another give the metal its bright, changing decay.
  function metal(t, hz, level, pan) {
    const pitch = hz * (1 + scatter(0.036));
    [1, 1.029, 1.79, 2.45, 3.92].forEach((ratio, i) =>
      note(t, pitch * ratio, 0.56 - 0.087 * i, level * [1, 0.46, 0.58, 0.35, 0.24][i], pan),
    );
    air(t, 4900, 2300, 0.078, level * 2.7, pan);
  }

  function thud(t, pan, power = 1) {
    const hz = 171 + scatter(28);
    note(t, hz, 0.34, 0.18 * power, pan, 45);
    note(t, hz * 1.87, 0.117, 0.102 * power, pan, 87, 0.002, 'triangle');
    air(t, 1220, 164, 0.19, 0.35 * power, pan);
    air(t, 4000, 1360, 0.05, 0.162 * power, pan);
  }

  function coin(t, pan) {
    metal(t, 1480, 0.045, pan);
    metal(t + 0.069, 2020, 0.037, -pan);
  }

  function lock(t, pan) {
    thud(t, pan, 0.58);
    metal(t + 0.016, 484, 0.078, pan);
    metal(t + 0.072, 805, 0.049, -pan);
  }

  function drops(t, count, hz, step) {
    for (let i = 0; i < count; i++) {
      const pitch = hz * (1 + random() * 1.25);
      note(
        t + step * (i + random() * 0.45),
        pitch,
        0.074 + random() * 0.07,
        0.053,
        scatter(0.44),
        pitch * 2.2,
      );
    }
  }

  function heal(t, pan, name) {
    air(t, 610, 4100, 0.61, 0.114, pan, 0.18);
    note(t, 262, 0.82, 0.074, pan, 523, 0.16, 'triangle');
    const phrase = {
      'Regen Spell': [72, 76, 79, 72, 76, 79, 84],
      Pray: [79, 76, 72, 79, 84],
      Cleanse: [72, 74, 76, 79, 84, 91],
      'Second Wind': [60, 67, 72, 79],
    }[name] || [72, 79, 81, 88, 91];
    ripple(t + 0.03, phrase, 0.073, 0.074, 0.62);
  }

  function drink(t, item) {
    if (item === 'Sun Feather') {
      air(t, 1300, 4300, 0.43, 0.18, 0, 0.105);
      ripple(t + 0.091, [67, 74, 79, 83, 86, 91], 0.053, 0.072);
      return;
    }
    note(t, 377, 0.085, 0.146, 0, 1026);
    drops(t + 0.057, 4, item === 'Ether' ? 380 : 236, 0.054);
    ripple(t + 0.21, item === 'Ether' ? [71, 78, 83] : [72, 76, 84], 0.075, 0.07);
  }

  let lastMove = -1;
  function sfx(name) {
    const t = ctx.currentTime + 0.005;
    switch (name) {
      case 'move':
        if (t - lastMove < 0.042) return;
        lastMove = t;
        note(t, 647, 0.087, 0.056, 0, 902);
        air(t, 2700, 1600, 0.048, 0.063);
        break;
      case 'pick':
        air(t, 2050, 2500, 0.058, 0.08);
        ripple(t, [74, 81], 0.043, 0.073, 0.249);
        break;
      case 'back':
      case 'remove':
        ripple(t, name === 'remove' ? [77, 70] : [74, 67], 0.052, 0.062, 0.236);
        break;
      case 'error':
        for (const time of [t, t + 0.107]) {
          note(time, 211, 0.17, 0.098, 0, 177, 0.005, 'triangle');
          note(time, 223, 0.14, 0.043, 0, 186);
        }
        break;
      case 'start':
        air(t, 390, 2450, 0.52, 0.13, 0, 0.136);
        ripple(t, [50, 57, 62, 69, 76, 81], 0.068, 0.086);
        break;
      case 'enter':
        air(t, 135, 1060, 0.41, 0.19, 0, 0.12);
        thud(t + 0.16, 0, 0.8);
        ripple(t + 0.18, [62, 69, 74], 0.066, 0.067);
        break;
      case 'phase':
        air(t, 202, 1514, 0.76, 0.153, 0, 0.25);
        [116, 123, 175].forEach((hz) => note(t, hz, 0.84, 0.093, 0, hz * 0.7, 0.18, 'triangle'));
        thud(t + 0.32, 0);
        break;
      case 'chest':
        note(t, 223, 0.24, 0.076, -0.12, 478, 0.067, 'triangle');
        lock(t + 0.097, -0.16);
        coin(t + 0.246, 0.18);
        break;
      case 'reward':
      case 'learn':
        air(t, 630, 2400, 0.34, 0.137, 0, 0.11);
        ripple(
          t,
          name === 'reward' ? [62, 69, 74, 78, 81, 86] : [60, 65, 69, 72, 77, 84],
          0.073,
          0.08,
          0.68,
        );
        note(t + 0.23, 294, 0.73, 0.07, 0, 294, 0.033);
        break;
      case 'trade':
        coin(t, -0.19);
        break;
      case 'equip':
      case 'guard':
        lock(t, 0);
        break;
      case 'fountain':
        drops(t, 10, 448, 0.052);
        heal(t + 0.14, 0.1);
        break;
      case 'potion':
        drink(t, 'Potion');
        break;
      case 'heal':
        heal(t, 0);
        break;
      case 'rest':
        [72, 69, 65, 60].forEach((n, i) => {
          const hz = 440 * 2 ** ((n - 69) / 12);
          note(t + i * 0.175, hz, 1.26, 0.068, 0, hz, 0.084, 'triangle');
          note(t + i * 0.175, hz * 0.501, 1.05, 0.062, 0, hz * 0.501, 0.106);
        });
        break;
      case 'win':
      case 'lose': {
        const win = name === 'win';
        thud(t, 0, 0.75);
        ripple(
          t,
          win ? [62, 69, 74, 78, 81, 78, 81, 86] : [69, 65, 64, 61, 57, 53, 50],
          win ? 0.13 : 0.22,
          0.093,
          0.68,
        );
        (win ? [50, 57, 66, 74] : [38, 45, 53, 62]).forEach((pitch, i) => {
          const hz = 440 * 2 ** ((pitch - 69) / 12);
          note(t + (win ? 0.92 : 1.32), hz, 1.6, 0.074, i % 2 ? 0.21 : -0.21, hz, 0.081, 'triangle');
        });
        break;
      }
      case 'hit':
      case 'hurt':
        thud(t, 0);
        break;
      case 'magic':
        ripple(t, [65, 69, 77, 84, 89], 0.055, 0.079);
        break;
    }
  }

  // Enemy attacks have no player damage type in the model. Classify them
  // by their visual spell. Special player abilities can also override type.
  const timbres = {
    Strike: 'Claw',
    'Acid Rain': 'Venom',
    'Sonic Wave': 'Pulse',
    'Soul Rend': 'Dark',
    Flare: 'Fire',
    'Gold Rush': 'Gold',
    Inferno: 'Fire',
    'Spore Cloud': 'Venom',
    'Needle Rain': 'Piercing',
    Stampede: 'Blunt',
    'Briar Storm': 'Thorn',
    Whiteout: 'Ice',
    'Frozen Howl': 'Ice',
    'Snow Blind': 'Ice',
    'Cold Snap': 'Ice',
    'Starfall Rift': 'Dark',
    'Dusk Veil': 'Dark',
    'Rift Pulse': 'Pulse',
    'Void Cry': 'Pulse',
    Thunderclap: 'Thunder',
    Thunder: 'Thunder',
    'War Cry': 'Rally',
    'Mass Provoke': 'Rally',
    'Shield Spell': 'Buff',
    'Acid Mist': 'Venom',
    'Venom Flask': 'Venom',
    'Venom Storm': 'Venom',
    'Black Powder': 'Fire',
  };

  function action(fx, duration) {
    const { name, source, hits } = fx;
    const start = ctx.currentTime + 0.005;
    if (source < 0) return drink(start, name);
    const contact = (duration / 1000) * 0.46;
    const t = start + contact;
    const enemy = source >= 4;
    const pan = (enemy ? 0.23 : -0.23) + scatter(0.06);
    const kind = timbres[name] || fx.type;
    const damage = hits.some((h) => h[2] === 'hurt' || h[2] === 'crit');
    const blocked = hits.some((h) => h[1] === 'Block');
    const resisted = hits.some((h) => String(h[1]).startsWith('Resist'));
    const critical = hits.some((h) => h[2] === 'crit');

    // Poison or burn can end a turn before an enemy gets to swing.
    if (hits.some((h) => h[2] === 'dot')) {
      drops(start, 3, 167, 0.052);
      if (!damage && !blocked) {
        note(t, 240, 0.31, 0.109, -pan, 80, 0.016, 'triangle');
        return air(t, 515, 125, 0.29, 0.21, -pan);
      }
    }

    // Limit the lead-in on reduced-motion turns (250ms total).
    const wind = (low, high, level, length = 0.29, q = 0.81) => {
      const head = Math.min(length, contact);
      air(t - head, low, high, head + 0.078, level, -pan, head * 0.77, q);
    };
    if (blocked && !damage) {
      wind(540, 1950, 0.165, 0.17);
      lock(t, pan);
      return;
    }

    const power = resisted ? 0.58 : critical ? 1.08 : 1;
    // The Priest and the Seraph both call down stars. Use a darker, more
    // dissonant version of the Priest's motif for the Seraph.
    if (name === 'Starfall Rift' || name === 'Starfall') {
      ripple(t + 0.114, enemy ? [91, 85, 78, 73, 67] : [93, 90, 86, 81, 74], 0.071, 0.05, 0.493);
    }
    switch (kind) {
      case 'Slash':
      case 'Claw':
        wind(376, 2990, 0.246, 0.224);
        air(t - 0.048, 4400, 330, 0.241, 0.255 * power, pan, 0.04);
        thud(t, pan, 0.78 * power);
        if (kind === 'Claw') {
          air(t + 0.052, 1590, 351, 0.165, 0.299, pan);
          note(t, 277, 0.26, 0.081, pan, 71, 0.006, 'triangle');
        } else {
          metal(t + 0.008, 902, 0.062 * power, pan);
          if (name === 'Sunder') {
            air(t + 0.049, 3460, 190, 0.26, 0.227, -pan);
            metal(t + 0.112, 488, 0.063, -pan);
          } else if (name === 'Shadow Cut') {
            note(t + 0.05, 536, 0.41, 0.081, pan, 83, 0.036, 'triangle');
          } else if (name === 'Whirlwind') {
            air(t + 0.046, 390, 3260, 0.224, 0.16, -pan, 0.087);
            metal(t + 0.153, 1230, 0.05, -pan);
          }
        }
        break;
      case 'Piercing':
      case 'Dagger':
        wind(1320, 4480, 0.198, 0.142, 1.75);
        note(t - 0.072, 765, 0.139, 0.058, -pan, 1834, 0.039);
        thud(t, pan, 0.73 * power);
        metal(t + 0.004, 1584, 0.064 * power, pan);
        if (name === 'Steal' && hits.some((h) => String(h[1]).endsWith('G'))) coin(t + 0.129, -pan);
        if (name === 'Toxic Dart' || name === 'Venom') drops(t + 0.065, 5, 237, 0.047);
        if (name === 'Blade Rain' || name === 'Needle Rain') {
          metal(t + 0.055, 1650, 0.046, -pan);
          metal(t + 0.114, 1428, 0.057, pan);
        }
        break;
      case 'Blunt':
      case 'Gold':
        wind(124, 1230, 0.256, 0.248);
        thud(t, pan, 1.16 * power);
        air(t + 0.015, 473, 138, 0.45, 0.391 * power, pan);
        if (kind === 'Gold') coin(t + 0.025, pan);
        else if (name === 'Stampede' || name === 'Earthsplitter' || name === 'Shatter') {
          thud(t + 0.094, -pan, 0.69);
          thud(t + 0.201, pan, 0.51);
        } else metal(t + 0.012, 468, 0.062 * power, pan);
        break;
      case 'Venom':
        wind(316, 3160, 0.201);
        drops(t - 0.068, 7, 178, 0.06);
        air(t, 4130, 1240, 0.512, 0.154 * power, pan);
        thud(t, pan, 0.7 * power);
        if (name === 'Venom Flask') metal(t + 0.02, 2060, 0.044, pan);
        break;
      case 'Fire':
        if (['Black Powder', 'Detonate', 'Flare Trap'].includes(name)) {
          metal(start, 1170, 0.043, -pan);
          air(start, 6990, 2350, contact, 0.114, -pan, 0.047, 1.22);
        }
        wind(88, 1250, 0.347, 0.396, 0.52);
        thud(t, pan, power);
        air(t + 0.014, 1020, 89, 0.68, 0.394 * power, pan, 0.042, 0.41);
        air(t + 0.014, 312, 126, 0.671, 0.32 * power, -pan, 0.05);
        for (let i = 0; i < 8; i++)
          air(
            t + 0.045 + i * 0.048 + scatter(0.02),
            2520 + scatter(1430),
            864,
            0.047,
            0.145,
            scatter(0.47),
          );
        if (name === 'Chain Blast' || name === 'Inferno' || name === 'Meteor') {
          thud(t + 0.147, -pan, 0.75);
          thud(t + 0.275, pan, 0.49);
        }
        break;
      case 'Ice':
        if (name === 'Whiteout' || name === 'Frozen Howl' || name === 'Deep Freeze') {
          air(start, 380, 812, contact + 0.58, 0.233, 0, contact * 0.57, 1.87);
          note(start, 328, contact + 0.39, 0.057, 0, 518, contact * 0.65);
          note(t, 520, 0.59, 0.041, pan, 267, 0.082);
        }
        wind(1560, 6750, 0.16, 0.391, 1.73);
        note(t - contact * 0.69, 783, contact, 0.045, -pan, 1550, contact * 0.55);
        thud(t, pan, 0.68 * power);
        air(t, 7340, 1375, 0.29, 0.225 * power, pan);
        [1070, 1580, 2290, 1890, 3250, 2760, 2280, 1320].forEach((hz, i) => {
          const at = t + 0.013 + i * i * 0.006;
          note(at, hz + scatter(61), 0.26, 0.066 / (1 + 0.25 * i), scatter(0.49));
          air(at, hz * 2, hz, 0.042, 0.128 / (1 + 0.2 * i), scatter(0.39));
        });
        break;
      case 'Thunder':
        wind(1810, 7300, 0.155, 0.336, 2.2);
        for (const offset of [0, 0.032, 0.107, 0.137, 0.21]) {
          air(t + offset, 5300, 311, 0.084, 0.267, scatter(0.37), 0.001, 0.42);
          note(t + offset, 1281, 0.066, 0.064, pan, 99, 0.001, 'triangle');
        }
        thud(t + 0.027, pan, 0.98 * power);
        air(t + 0.031, 353, 83, 0.75, 0.481 * power, 0, 0.055, 0.34);
        if (name === 'Thunder') thud(t + 0.229, -pan, 0.67);
        break;
      case 'Dark':
      case 'Pulse': {
        const pulse = kind === 'Pulse';
        wind(181, 1710, 0.18, 0.33, 1.95);
        for (const hz of [116, 124, 175])
          note(start, hz, contact + 0.186, 0.051, -pan, hz * 2.96, contact * 0.71, 'triangle');
        thud(t, pan, 0.86 * power);
        for (let i = 0; i < 3; i++) {
          const freq = (pulse ? 527 : 277) + scatter(12);
          note(
            t + 0.018 + i * 0.093,
            freq,
            0.397,
            0.101 / (1 + i * 0.54),
            pan,
            freq * 0.22,
            0.024,
            'triangle',
          );
        }
        air(t, 1217, 135, 0.512, 0.213, pan);
        if (name === 'Mana Drain') ripple(t + 0.16, [62, 69, 74], 0.045, 0.053);
        if (name === 'Black Lotus' || name === 'Nightshade') drops(t + 0.102, 5, 147, 0.055);
        break;
      }
      case 'Light':
        wind(461, 3230, 0.16, 0.359);
        ripple(start, [69, 76, 81], contact * 0.28, 0.05, 0.37);
        thud(t, pan, 0.79 * power);
        air(t, 4080, 1140, 0.42, 0.17 * power, pan, 0.024);
        ripple(t + 0.025, [86, 93, 90, 98], 0.038, 0.055);
        break;
      case 'Thorn':
        wind(196, 2450, 0.193, 0.38);
        for (let i = 0; i < 8; i++) {
          const at = t + i * 0.049;
          air(at, 2740, 316, 0.133, 0.23, scatter(0.51));
          note(at, 632 + scatter(298), 0.096, 0.092, pan, 93, 0.003, 'triangle');
        }
        thud(t, pan, 0.95);
        break;
      case 'Guard':
        wind(624, 1410, 0.157, 0.139);
        lock(t, 0);
        if (name !== 'Defend') ripple(t + 0.064, [62, 69, 74], 0.066, 0.066);
        break;
      case 'Buff':
        wind(229, 1940, 0.167);
        metal(t, 676, 0.067, 0);
        ripple(t + 0.042, [69, 74, 81, 86], 0.056, 0.072);
        break;
      case 'Heal':
        wind(675, 2800, 0.11);
        heal(t, -pan, name);
        break;
      case 'Rally':
        wind(179, 769, 0.18, 0.313);
        thud(t, 0);
        [147, 220, 294].forEach((hz) =>
          note(t + 0.024, hz * 0.8, 0.59, 0.081, 0, hz, 0.053, 'triangle'),
        );
        break;
      default:
        thud(t, pan, power);
    }
    if (critical) ripple(t + 0.079, [81, 93], 0.054, 0.063, 0.365);
    if (resisted) air(t + 0.059, 689, 147, 0.17, 0.198, pan);
    if (blocked) metal(t + 0.066, 580, 0.055, pan);
    if (damage && hits.some((h) => h[2] === 'heal')) ripple(t + 0.179, [69, 76], 0.053, 0.045);
  }
  return { sfx, action, kind: (fx) => timbres[fx.name] || fx.type };
}
