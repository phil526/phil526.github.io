/* Music for the Transcendent Tower. A shared rising fourth links the field
   melodies to The Lantern Stair. Each line starts with the harmony. Dashes
   tie the previous eighth, periods leave space for a second instrument. */
function createScore(ctx, output) {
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

  // Embers in the Courtyard • horns, hammered strings and distant drums.
  const cinders = [
    'd A3 - D4 - - F4 E4 D4',
    'b F4 - - - . A4 G4 F4',
    'c G4 - C5 - G4 - E4 -',
    'A A4 - - - - G4 E4 C4',
    'b D4 - F4 A4 - C5 A4 -',
    'g Bb4 - - A4 G4 D4 F4 -',
    's E4 - D4 - - A3 D4 -',
    'a C#4 - - - . . A3 C#4',
    'g D4 - G4 - - A4 Bb4 D5',
    'd C5 - - - A4 - G4 E4',
    'b F4 A4 D5 - - F5 E5 D5',
    'f C5 - - A4 - E4 F4 -',
    'P G4 - Bb4 - D5 - G4 -',
    'b F4 - A4 F4 - D4 - -',
    'e E4 - G4 - Bb4 - D5 -',
    'a C#5 - - A4 - G4 E4 -',
  ].map(measure);
  // Sporelights • a reed pipe in compound time.
  const boughs = [
    'D A4 - D5 . C5 A4',
    'R B4 - G4 . D4 -',
    'E E4 G4 B4 D5 - B4',
    'F A4 - - . C5 A4',
    'D D5 - A4 F4 D4 -',
    'c E4 - G4 . E4 C4',
    'E B3 D4 E4 G4 - B4',
    'A A4 - - . E4 G4',
    'R B4 - D5 . G5 -',
    'F E5 F5 E5 C5 - A4',
    'E G4 - B4 B4 D5 E5',
    'D D5 - - . A4 F4',
    'c E4 G4 C5 E5 - D5',
    'A C5 - A4 . G4 E4',
    'R D4 G4 B4 D5 - -',
    'a C#5 - A4 G4 E4 -',
  ].map(measure);
  // Moon Behind Glass • celesta waltz over a bowed ostinato.
  const mirror = [
    'b F5 - D5 - - .',
    'c E5 - C5 - G4 -',
    'd A4 - - . C5 D5',
    'h F5 - E5 D5 - .',
    'g D5 Bb4 - G4 - -',
    'd A4 F4 - E4 - D4',
    'P G4 - - Bb4 - G4',
    'a E4 - - . A4 C#5',
    'D D5 - . A4 D5 A4',
    'c G4 - E4 - C4 -',
    'b D4 - F4 A4 - D5',
    'A C5 - E5 - . .',
    'g G5 - F5 - D5 -',
    'b A4 - - . F4 D4',
    'e G4 - Bb4 - E5 -',
    'a C#5 - - A4 - -',
  ].map(measure);
  // The Crown of Night • minor seconds, pipes, tolling bells.
  const vigil = [
    'D D4 - - - A4 - C#5 D5',
    'P Eb5 - - D5 - Bb4 G4 -',
    'D F4 - - - . D4 A3 -',
    'a C#4 - - E4 - - - .',
    'b D4 - F4 - - A4 D5 -',
    'g Bb4 - - - G4 - D4 -',
    'P Eb4 - G4 - Bb4 - D5 -',
    'a C#5 - - - - . A4 E4',
    'D F4 A4 D5 - A4 - - .',
    'h A4 C5 F5 - E5 - D5 -',
    'P Bb4 - Eb5 - - D5 Bb4 -',
    'g G4 - - - . D4 F4 G4',
    'b A4 - - D5 F5 - D5 -',
    'P Eb5 - - Bb4 G4 - - .',
    's E4 - - A4 D5 - A4 -',
    'a E5 - - C#5 A4 - . E4',
  ].map(measure);

  const flame = [
    'D D4 - A4 D5 - C5 A4 -',
    'c E5 - D5 C5 G4 - E4 -',
    'b F4 A4 D5 F5 - E5 D5 -',
    'a C#5 - A4 G4 E4 G4 A4 -',
    'D D5 - A4 D5 F5 - A5 -',
    'b F5 E5 D5 Bb4 A4 - F4 -',
    'g G4 - D5 Bb4 G4 D4 F4 -',
    'a E4 G4 A4 C#5 E5 - C#5 -',
    'D D5 - . A4 D5 - F5 -',
    'P Eb5 - . Bb4 Eb5 - G5 -',
    'D F5 E5 D5 A4 F4 - D4 -',
    'a C#4 - E4 - G4 A4 C#5 -',
    'b D5 - A4 F4 D4 F4 A4 -',
    'c E5 - C5 G4 E4 G4 C5 -',
    's D5 A4 D5 E5 - A4 E5 -',
    'a C#5 - E5 - A5 G5 E5 C#5',
  ].map(measure);
  const battle = [...flame.slice(0, 8), ...score.slice(8, 24), ...flame.slice(8)];
  // A second voice answers the menu's opening theme in the return.
  const descant = [
    'd F4 - - A4 - G4 F4 -',
    'b D4 - . F4 - E4 D4 -',
    'g Bb3 - D4 - G4 - - A4',
    'c G4 - E4 - - C4 D4 -',
    'b D4 - F4 - - E4 D4 -',
    'g Bb3 D4 G4 - A4 G4 F4 D4',
    's E4 - D4 - A3 - G3 -',
    'a A3 - - C#4 - E4 G4 -',
  ].map(measure);
  const tracks = {};
  function add(id, bars, bpm, transpose, solo, second, style, level = 1) {
    tracks[id] = {
      bars,
      dt: 30 / bpm,
      transpose,
      solo,
      second,
      style,
      level,
      meter: bars[0].melody.length,
      start: 0,
      boss: id.startsWith('boss'),
    };
  }
  add('menu', score, 82, 0, 'pipe', 'fiddle', 'menu');
  add('inn', tavern, 115, 0, 'fiddle', 'pipe', 'inn');
  add('prologue', prologue, 720 / 8.5, 0, 'bell', 'pipe', 'prologue');
  add('field', cinders, 84, 0, 'horn', 'pipe', 'ember');
  add('field1', boughs, 101, 2, 'pipe', 'fiddle', 'briar');
  add('field2', mirror, 78, -2, 'bell', 'pipe', 'ice', 1.18);
  add('field3', vigil, 76, -1, 'organ', 'horn', 'night');
  function combat(suffix, tune, style, bpm, shift, solo, second, bossTempo, bossShift, bossSolo) {
    const bars = (phrases) => phrases.flatMap((n) => tune.slice(n * 8, n * 8 + 8));
    add(
      'battle' + suffix,
      bars([0, 1, 2, 0]),
      bpm,
      shift,
      solo,
      second,
      style,
      style === 'ice' || style === 'briar' ? 0.97 : 0.87,
    );
    add(
      'boss' + suffix,
      bars([3, 2, 1, 3]),
      bossTempo,
      bossShift,
      bossSolo,
      solo,
      style,
      style === 'ice' ? 0.76 : 0.81,
    );
  }
  combat('', battle, 'ember', 124, 0, 'fiddle', 'horn', 137, -2, 'horn');
  combat('1', briar, 'briar', 117, 2, 'pipe', 'fiddle', 132, -2, 'fiddle');
  combat('2', rime, 'ice', 110, -2, 'bell', 'pipe', 126, 1, 'horn');
  combat('3', spire, 'night', 122, -1, 'organ', 'fiddle', 140, 1, 'organ');
  // Build a small sampler from scratch. Sustain samples have independent
  // chorus tuning, a bow/breath transient and delayed vibrato. On plucks
  // and bells the higher modes decay faster than the fundamental.
  const sampleRate = 24000,
    tau = Math.PI * 2,
    cache = new Map();
  let seed = 841;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 2147483648 - 1;
  }
  // MIDI root, rise, decay (zero sustains), vibrato, overtone strengths
  const voices = {
    strings: [
      56,
      0.16,
      0,
      0.0018,
      [1, 0.53, 0.22, 0.28, 0.15, 0.12, 0.09, 0.06, 0.06, 0.05, 0.04, 0.03, 0.02, 0.025, 0.018],
    ],
    horn: [
      60,
      0.035,
      0,
      0.001,
      [1, 0.87, 0.54, 0.27, 0.15, 0.06, 0.084, 0.07, 0.04, 0.027, 0.02, 0.019, 0.011],
    ],
    fiddle: [
      69,
      0.022,
      0,
      0.004,
      [1, 0.63, 0.52, 0.35, 0.16, 0.22, 0.12, 0.15, 0.07, 0.05, 0.08, 0.05, 0.04, 0.02],
    ],
    pipe: [72, 0.027, 0, 0.003, [1, 0.2, 0.11, 0.05, 0.016, 0.008]],
    organ: [63, 0.035, 0, 0, [1, 0.43, 0.16, 0.23, 0.026, 0.07, 0.018, 0.05, 0.018, 0.01]],
    bass: [39, 0.008, 2.3, 0, [1, 0.69, 0.39, 0.18, 0.08, 0.12, 0.07, 0.035, 0.032, 0.027]],
    harp: [61, 0.003, 4.4, 0, [1, 0.49, 0.19, 0.08, 0.15, 0.09, 0.04, 0.043, 0.02, 0.008]],
    lute: [
      61,
      0.004,
      6.4,
      0,
      [1, 0.64, 0.46, 0.2, 0.049, 0.14, 0.133, 0.094, 0.028, 0.04, 0.07, 0.04, 0.02],
    ],
    bell: [71, 0.004, 2.3, 0, [1, 0.5, 0.26, 0.22, 0.103, 0.054]],
  };
  function sample(id) {
    if (cache.has(id)) return cache.get(id);
    // The highest string mode here is only 3.1 kHz. A half-rate sample
    // keeps the four-part ensemble light enough for a cold mobile launch.
    const rate = id === 'strings' ? sampleRate / 2 : sampleRate;
    const [root, rise, decay, vibrato, harmonics] = voices[id];
    const buffer = ctx.createBuffer(1, rate * (decay ? 2 : id === 'strings' ? 5.5 : 4), rate);
    const data = buffer.getChannelData(0),
      freq = 440 * 2 ** ((root - 69) / 12);
    const section = id === 'strings' || id === 'fiddle';
    const tuning = id === 'strings' ? [0.993, 0.998, 1.003, 1.009] : section ? [0.997, 1.002] : [1];

    let volume = 0;
    if (decay) {
      // Each struck or plucked mode is a decaying sine resonator.
      // Stiff strings sharpen the upper modes. Bells use a non-integer series.
      harmonics.forEach((amp, j) => {
        const mode =
          id === 'bell' ? [1, 2.008, 3.016, 4.155, 6.53, 9.18][j] : (j + 1) * (1 + 0.000024 * j * j);
        const step = (tau * freq * mode) / rate,
          start = random() * Math.PI;
        const k = decay * (1 + j * 0.65),
          r = Math.exp(-k / rate);
        const a = 2 * r * Math.cos(step),
          b = r * r;
        const count = Math.min(data.length, Math.ceil((7 * rate) / k));
        let prev = Math.sin(start) * amp,
          prev2 = Math.sin(start - step) * amp;
        for (let i = 0; i < count; i++) {
          const val = a * prev - b * prev2;
          data[i] += val;
          prev2 = prev;
          prev = val;
        }
        volume += amp * amp;
      });
    } else {
      // One cycle per player. Table interpolation keeps the first chord
      // inexpensive even when a whole string section enters together.
      const size = 1024,
        cycle = new Float32Array(size + 1);
      for (const ratio of tuning) {
        cycle.fill(0);
        harmonics.forEach((amp, j) => {
          const start = random() * Math.PI,
            step = (tau * (j + 1)) / size;
          for (let i = 0; i < size; i++) cycle[i] += amp * Math.sin(step * i + start);
          volume += amp * amp;
        });
        cycle[size] = cycle[0];
        let phase = 0;
        const vibratoRate = (tau * (5.25 + random() * 0.46)) / rate,
          step = (freq * ratio * size) / rate;
        for (let i = 0; i < data.length; i++) {
          const t = i / rate;
          const bend = vibrato * Math.sin(vibratoRate * i) * Math.min(t * 3, 1);
          phase += step * (1 + bend - (t < 0.06 ? 0.008 * (1 - t / 0.06) : 0));
          if (phase >= size) phase -= size;
          const k = Math.floor(phase);
          data[i] += cycle[k] + (phase - k) * (cycle[k + 1] - cycle[k]);
        }
      }
    }
    const brassy = id === 'horn',
      woody = id === 'pipe';
    let air = 0,
      low = 0,
      soft = 0;
    const gain = 0.83 / Math.sqrt(volume);
    for (let i = 0; i < data.length; i++) {
      const t = i / rate;
      const attack = Math.min(1, t / rise);
      air += (random() - air) * 0.57;
      low += (air - low) * 0.14;
      let value = data[i] * gain;
      if (woody || section || decay) value += (air - low) * (t < 0.055 ? 0.21 * (1 - t / 0.055) : 0);
      if (woody || section) value += (air - low) * (woody ? 0.09 : 0.054);
      soft += (value - soft) * (brassy ? 0.11 + 0.37 * Math.min(1, t / 0.096) : 0.76);
      data[i] = soft * attack * Math.min(1, (data.length - i) / 1200);
    }
    cache.set(id, buffer);
    return buffer;
  }
  // Swept membrane modes, frame clicks and filtered brush noise.
  function drum(id) {
    const rate = sampleRate;
    if (cache.has(id)) return cache.get(id);
    const [pitch, bend, decay, snap, air] = {
      taiko: [74, 65, 7, 0.14, 0.07],
      snare: [173, 110, 19, 0.58, 0.89],
      frame: [126, 81, 13, 0.31, 0.27],
      tick: [561, 169, 58, 0.12, 0.07],
      brush: [0, 0, 37, 0.12, 0.93],
      crash: [0, 0, 3.5, 0.06, 0.59],
    }[id];
    const buffer = ctx.createBuffer(1, Math.floor(rate * (id === 'crash' ? 1.8 : 0.9)), rate);
    const data = buffer.getChannelData(0);
    let p = 0,
      low = 0,
      middle = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / rate,
        noise = random();
      p += (tau * (pitch + bend * Math.exp(-46 * t))) / rate;
      const hit = Math.sin(p) * 0.85 + 0.42 * Math.sin(p * 1.53) + 0.21 * Math.sin(p * 2.28);
      const high = noise - middle;
      low += (noise - low) * 0.08;
      middle += (noise - middle) * 0.58;
      const hiss = air * (pitch ? middle - low : high) + noise * snap * Math.exp(-140 * t);
      data[i] = (hit + hiss) * Math.exp(-t * decay) * Math.min(t * 750, 1);
    }
    cache.set(id, buffer);
    return buffer;
  }
  function gain(bus, amp) {
    const n = ctx.createGain();
    n.gain.value = amp;
    n.connect(bus);
    return n;
  }
  // A single stereo room for all the players, with decorrelated reflections.
  const falloff = Math.exp(-5.1 / ctx.sampleRate);
  const room = ctx.createConvolver(),
    impulse = ctx.createBuffer(2, Math.ceil(ctx.sampleRate * 1.03), ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let v = 0,
      amplitude = 0.88;
    for (let i = Math.floor(ctx.sampleRate * (0.021 + 0.008 * ch)); i < data.length; i++) {
      v += (random() - v) * 0.3;
      data[i] = v * amplitude;
      amplitude *= falloff;
    }
  }
  room.buffer = impulse;
  room.connect(gain(output, 0.245));
  let current = 'menu',
    track = tracks.menu,
    timer = null,
    step = 0,
    next = 0,
    channels;
  function openStage() {
    const master = gain(output, track.level);
    master.connect(room);
    const parts = [-0.33, -0.12, 0, 0.17, 0.38].map((pan) => {
      if (!ctx.createStereoPanner) return master;
      const n = ctx.createStereoPanner();
      n.pan.value = pan;
      n.connect(master);
      return n;
    });
    return { master, parts, testUntil: 0 };
  }
  function closeStage() {
    if (!channels) return;
    const { master } = channels;
    channels = null;
    master.gain.setTargetAtTime(0, ctx.currentTime, 0.065);
    window.setTimeout(() => master.disconnect(), 600);
  }
  function play(id, pitch, start, hold, level, part = 2) {
    const tone = voices[id];
    const src = ctx.createBufferSource(),
      vol = gain(channels.parts[part], level);
    src.buffer = tone ? sample(id) : drum(id);
    const speed = tone ? 2 ** ((pitch + track.transpose - tone[0]) / 12) : pitch;
    src.playbackRate.value = speed;
    const tail = tone ? (id === 'strings' ? 0.52 : tone[2] ? 0.36 : 0.16) : 0.1;
    vol.gain.setValueAtTime(level, start + hold);
    vol.gain.exponentialRampToValueAtTime(0.00001, start + hold + tail);
    src.connect(vol);
    src.start(start);
    src.stop(start + hold + tail + 0.01);
  }
  function arrange(n, t) {
    const { meter, bars, dt, style, boss, solo, second } = track;
    const bar = Math.floor(n / meter),
      i = n % meter;
    const { chord: c, melody } = bars[bar];
    const fight = boss || current.startsWith('battle');
    const large = bar >= 8 && bar < 24,
      bridge = bar >= 8 && bar < 16;
    const menu = style === 'menu',
      inn = style === 'inn',
      story = style === 'prologue';
    const ice = style === 'ice',
      forest = style === 'briar',
      night = style === 'night';
    const middle = story && bar >= 4 && bar < 8;
    const line = middle ? 'organ' : story && bar >= 8 ? 'pipe' : bridge ? second : solo;
    const accent = i === 0 || i === meter / 2;
    const hit = (id, vel, offset = 0, speed = 1, pan = 2) =>
      play(id, speed * (1 + 0.012 * random()), t + offset * dt, 1.8, vel, pan);
    const note = (id, pitch, level, length, pan = 2, offset = 0) =>
      play(id, pitch, t + dt * offset, dt * length, level, pan);
    const lead = melody[i];
    if (lead) {
      const duration = lead.beats - (fight ? 0.16 : 0.04);
      const gain = (accent ? 0.092 : 0.08) * (line === 'horn' ? 1.16 : line === 'bell' ? 1.45 : 1);
      note(line, lead.pitch, gain, duration + 0.01, 3);
      if (menu || inn || story || ice) note(inn ? 'lute' : 'harp', lead.pitch, 0.042, 1.48, 1);
      if (boss || (fight && bar >= 24))
        note(night ? 'organ' : 'horn', lead.pitch - 12, 0.052, duration - 0.06, 1);
    }
    // The reprise adds an independent alto under the first eight bars.
    if (menu && bar >= 24) {
      const answer = descant[bar - 24].melody[i];
      if (answer) note('fiddle', answer.pitch, 0.043, answer.beats - 0.08, 0);
    }
    const pad = (level, length) => {
      for (let j = 1; j <= 4; j++)
        note('strings', c[j], level, length, j === 1 || j === 3 ? 0 : 4, j * 0.044);
    };
    if (inn) {
      if (!i && large) pad(0.015, 5.87);
      if (i % 3 === 0) {
        note('bass', c[0] + (i ? (bar % 4 === 3 ? 12 : 7) : 0), 0.112, 2.73);
        hit('frame', i ? 0.035 : 0.052);
      } else if (i % 3 === 1) {
        for (let j = 1; j <= 3; j++) note('lute', c[i === 1 ? j : 4 - j], 0.048, 1.2, 0, j * 0.048);
        if (large || i === 4) hit('tick', 0.038, 0, 1.18, 4);
      } else {
        note('harp', c[i === 2 ? 4 : 2 + (bar % 2)] + (i === 5 ? 12 : 0), 0.053, 2.3, 4);
        hit('brush', 0.058, 0.51, 1.17, 4);
      }
      return;
    }
    if (!fight) {
      if (!i) {
        pad(ice || night ? 0.026 : 0.021, meter - 0.45);
        note('bass', c[0], 0.112, meter * 0.74);
        if (night || middle) note('organ', c[0], 0.051, meter - 0.27);
        if ((style === 'ember' || night) && bar % 2 === 0) hit('taiko', 0.069, 0, 0.91);
        if (night && bar % 4 === 0) note('bell', c[0] + 24, 0.122, 6.1, 0);
        if (menu && bar % 8 === 0) note('bell', c[0] + 36, 0.063, 4.3, 4);
      }
      if (meter === 6) {
        const j = [1, 2, 3, 4, 3, 2][i];
        if (ice) {
          if (i === 2 || i === 4) {
            note('harp', c[i - 1], 0.065, 2.2, 0);
            note('harp', c[i], 0.037, 1.9, 0, 0.12);
          }
          if (i % 2) note('bell', c[j] + 12, 0.036, 4.2, 4, 0.5);
        } else {
          note(forest ? 'lute' : 'harp', c[j], 0.048, 2.5, 0);
          if (forest && i === 3) {
            note('bass', c[0] + 12, 0.073, 2.25);
            hit('frame', 0.038, 0, 1.15);
          }
          if (forest && (i === 1 || i === 5)) {
            hit('tick', 0.029, 0.5, i === 1 ? 1.31 : 1.04, 4);
            note('harp', c[i === 1 ? 3 : 2] + 12, 0.042, 2.3, 4, 0.5);
          }
        }
      } else {
        if (i === 5) note('bass', c[0] + 12, 0.069, 2.87);
        const index = [0, 2, 3, 4, 1, 2, 4, 3][i];
        if (!night || !(i % 2)) note(menu ? 'harp' : 'lute', c[index] + (index ? 0 : 12), 0.06, 2.6, 0);
        if (night && i % 2) note('bell', c[index] + 12, 0.04, 3.5, 4, 0.4);
        if ((i === 3 || i === 6) && (!menu || large)) {
          note(menu ? 'bell' : 'harp', c[index] + 12, 0.049, 3.1, 4, 0.48);
          if (style === 'ember') hit('frame', 0.037, 0, i === 3 ? 1.1 : 1.26);
        }
      }
      return;
    }

    // Assault. The bass and drums use four distinct rhythmic cells.
    const pulse = forest ? [0, 3, 4, 7] : ice ? [0, 3, 5, 6] : night ? [0, 3, 6] : [0, 2, 3, 4, 7];
    if (!i && ((!forest && !night) || boss)) pad(0.018, 7.52);
    if (pulse.includes(i) || boss || night) {
      const up = i % 2 || i === 6;
      note('bass', c[0] + (up ? 12 : 0), up ? 0.101 : 0.127, up ? 0.77 : 1.36);
    }
    const string = c[(forest ? [1, 2, 4, 3, 1, 3, 2, 4] : [1, 4, 3, 2, 1, 2, 3, 4])[i]];
    note(ice ? 'bell' : night ? 'organ' : 'lute', string, ice ? 0.059 : 0.055, night ? 0.66 : 1.44, 0);
    if (!ice || i % 2)
      note(ice ? 'harp' : night ? 'lute' : 'harp', string + (i % 2 ? 12 : 0), 0.042, 1.39, 4, 0.5);
    if ((boss || night || style === 'ember') && [0, 3, 6].includes(i)) {
      for (let j = 1; j <= 3; j++) note(night ? 'organ' : 'horn', c[j], 0.029, 0.89, j === 1 ? 1 : 4);
    }
    if (forest && [3, 6].includes(i)) hit('tick', 0.052, 0.01, i === 3 ? 1.2 : 0.93, 4);
    if (!i && (bar % 8 === 0 || (boss && bar % 4 === 0))) hit('crash', 0.087, 0, 0.86, 0);
    if (!i || i === 4 || (boss && (i === 3 || i === 5))) hit('taiko', 0.142, 0, ice ? 0.87 : 1);
    if (i === 2 || i === 6) {
      hit(forest ? 'frame' : 'snare', 0.09, 0, ice ? 0.9 : 1, 1);
      if (boss) hit('snare', 0.043, 0.11, 1.24, 3);
    }
    if (i % 2) hit('brush', 0.092, 0, 0.98, 4);
    if ((boss && i % 2) || (bar % 4 === 3 && i >= 5)) hit('frame', 0.063, 0.5, 1.42 - (i - 1) * 0.07);
    if (bar % 4 === 3 && i === 7) hit('snare', 0.057, 0.75, 1.14, 3);
  }

  function schedule() {
    if (!channels) return;
    if (next < ctx.currentTime) next = ctx.currentTime + 0.035;
    while (next < ctx.currentTime + 0.24) {
      arrange(step, next);
      step = (step + 1) % (track.meter * track.bars.length);
      next += track.dt;
    }
  }
  function begin() {
    channels = openStage();
    step = track.start * track.meter;
    next = ctx.currentTime + (cache.size ? 0.059 : 0.127);
    schedule();
  }
  function leave() {
    if (!channels) return;
    if (current !== 'prologue') track.start = Math.ceil(step / track.meter) % track.bars.length;
    closeStage();
  }
  function scene(id) {
    if (!Object.prototype.hasOwnProperty.call(tracks, id) || current === id) return;
    leave();
    current = id;
    track = tracks[id];
    if (timer !== null) begin();
  }
  function pause(value) {
    if (value) {
      window.clearInterval(timer);
      timer = null;
      leave();
    } else if (timer === null) {
      begin();
      timer = window.setInterval(schedule, 60);
    }
  }

  // Play the mixer test in the current harmony, through the same music bus.
  function preview() {
    if (!channels || ctx.currentTime < channels.testUntil) return;
    const { bars, meter } = track;
    const chord = bars[Math.floor((step - 1 + meter * bars.length) / meter) % bars.length].chord;
    const start = ctx.currentTime + 0.012;
    channels.testUntil = start + 1.19;
    [chord[0] + 12, chord[2], chord[3], chord[4], chord[2] + 12].forEach((pitch, i) => {
      play('harp', pitch, start + i * 0.125, 0.59, 0.132, 1);
    });
    play('pipe', chord[4], start + 0.365, 0.13, 0.088, 3);
    play('pipe', chord[2] + 12, start + 0.5, 0.87, 0.099, 3);
  }
  return { scene, pause, preview };
}
