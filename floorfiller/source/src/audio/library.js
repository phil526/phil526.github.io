// FLOORFILLER • the record bag. Every track is generated from this recipe, so it is identical on every device.
// key: tonic as a pitch class (0 = C). All in minor. Camelot codes are worked out from the key.

const CAMELOT_MINOR = { 8: '1A', 3: '2A', 10: '3A', 5: '4A', 0: '5A', 7: '6A', 2: '7A', 9: '8A', 4: '9A', 11: '10A', 6: '11A', 1: '12A' };
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const TRACKS = [
  // ---- tribal house ----
  { id: 'bermondsey', title: 'Bermondsey Drums', artist: 'Kofi Mensah-Reid', genre: 'tribal', bpm: 124, key: 9, energy: 4, seed: 11,
    style: { bass: 'pluck', chant: 'low', stab: false, pad: true, toms: 0.5, congas: 1, mood: 'deep' } },
  { id: 'gaunt', title: 'Gaunt Street Ritual', artist: 'Ayo & The Night Bus', genre: 'tribal', bpm: 125, key: 4, energy: 5, seed: 23,
    style: { bass: 'offbeat', chant: 'call', stab: false, pad: true, toms: 0.8, congas: 1, mood: 'deep' } },
  { id: 'southwark', title: 'Southwark Stomp', artist: 'Kaya Bloom', genre: 'tribal', bpm: 126, key: 11, energy: 6, seed: 37,
    style: { bass: 'offbeat', chant: 'hey', stab: true, pad: false, toms: 1, congas: 0.8, mood: 'drive' } },
  { id: 'congaline', title: 'Conga Line SE1', artist: 'Mantra Collective', genre: 'tribal', bpm: 126, key: 2, energy: 7, seed: 41,
    style: { bass: 'rolling', chant: 'call', stab: true, pad: true, toms: 0.9, congas: 1, mood: 'drive' } },
  { id: 'thamestribe', title: 'Thames Tribe', artist: 'Dele Okafor', genre: 'tribal', bpm: 127, key: 7, energy: 8, seed: 53,
    style: { bass: 'rolling', chant: 'hey', stab: true, pad: false, toms: 1, congas: 0.9, mood: 'peak' } },
  { id: 'bassritual', title: 'Bass Ritual (Warehouse Dub)', artist: 'The Rotation', genre: 'tribal', bpm: 128, key: 5, energy: 9, seed: 67,
    style: { bass: 'reese4', chant: 'hey', stab: true, pad: false, toms: 1, congas: 0.7, mood: 'peak' } },
  // ---- UK garage ----
  { id: 'sundayroast', title: 'Sunday Roast Shuffle', artist: 'Lady Saffron', genre: 'garage', bpm: 130, key: 9, energy: 4, seed: 71,
    style: { bass: 'organ', chords: 'keys', vox: 'oh', speed: false, mood: 'smooth', swing: 0.2 } },
  { id: 'pirate', title: 'Pirate Frequencies', artist: 'Deptford Prince', genre: 'garage', bpm: 131, key: 4, energy: 5, seed: 83,
    style: { bass: 'organ', chords: 'organ', vox: 'yeah', speed: false, mood: 'smooth', swing: 0.22 } },
  { id: 'rooftop', title: 'Peckham Rooftop', artist: 'Two Tone Tina', genre: 'garage', bpm: 132, key: 0, energy: 6, seed: 97,
    style: { bass: 'reese', chords: 'organ', vox: 'oh', speed: false, mood: 'bounce', swing: 0.21 } },
  { id: 'twostep', title: 'Two-Step Lover', artist: 'Marcus Vale ft. Jade', genre: 'garage', bpm: 132, key: 7, energy: 6, seed: 101,
    style: { bass: 'organ', chords: 'keys', vox: 'yeah', speed: false, mood: 'bounce', swing: 0.23 } },
  { id: 'oldkent', title: 'Old Kent Road Bump', artist: 'Sub Dynamics', genre: 'garage', bpm: 133, key: 2, energy: 8, seed: 113,
    style: { bass: 'reese', chords: 'organ', vox: 'oh', speed: true, mood: 'bump', swing: 0.16 } },
  { id: 'palace', title: 'Crystal Palace Skank', artist: 'Rude Boy Rennie', genre: 'garage', bpm: 134, key: 5, energy: 9, seed: 127,
    style: { bass: 'wobble', chords: 'organ', vox: 'yeah', speed: true, mood: 'bump', swing: 0.15 } },
  // ---- the bigger crate (v0.12): 20 more ChatGPT records, in four shapes (arr: std 104 bars, long 120, double 128 with two
  // drops, short 80). They have no synth recipe of their own: with ?synth they borrow the nearest original's sound.
  { id: 'deptfordrain', title: 'Deptford Rain Dance', artist: 'Nia Asante', genre: 'tribal', bpm: 122, key: 2, energy: 3, arr: 'long', file2: 'deptford_rain_dance_122.mp3' },
  { id: 'elephant', title: 'Elephant & Castle Drums', artist: 'Obi Lagos-Smith', genre: 'tribal', bpm: 123, key: 7, energy: 4, arr: 'std', file2: 'elephant_castle_drums_123.mp3' },
  { id: 'canada', title: 'Canada Water Ceremony', artist: 'Selah Moon', genre: 'tribal', bpm: 124, key: 11, energy: 4, arr: 'double', file2: 'canada_water_ceremony_124.mp3' },
  { id: 'rotherhithe', title: 'Rotherhithe Rhythm Section', artist: 'The Tide Kings', genre: 'tribal', bpm: 125, key: 0, energy: 5, arr: 'std', file2: 'rotherhithe_rhythm_section_125.mp3' },
  { id: 'borough', title: 'Borough Market Bongo', artist: 'Femi Hart', genre: 'tribal', bpm: 125, key: 9, energy: 6, arr: 'long', file2: 'borough_market_bongo_125.mp3' },
  { id: 'vauxhall', title: 'Vauxhall Arches', artist: 'Mantra Collective', genre: 'tribal', bpm: 126, key: 5, energy: 7, arr: 'double', file2: 'vauxhall_arches_126.mp3' },
  { id: 'brixton', title: 'Brixton Firewalk', artist: 'Kemi Adeyemi', genre: 'tribal', bpm: 126, key: 4, energy: 7, arr: 'short', file2: 'brixton_firewalk_126.mp3' },
  { id: 'stockwell', title: 'Stockwell Stampede', artist: 'Dele Okafor', genre: 'tribal', bpm: 127, key: 10, energy: 8, arr: 'std', file2: 'stockwell_stampede_127.mp3' },
  { id: 'lewisham', title: 'Lewisham Lion Dance', artist: 'The Rotation', genre: 'tribal', bpm: 127, key: 1, energy: 8, arr: 'double', file2: 'lewisham_lion_dance_127.mp3' },
  { id: 'greenwich', title: 'Greenwich Mean Tribe', artist: 'Jaxx Okoro', genre: 'tribal', bpm: 128, key: 8, energy: 9, arr: 'long', file2: 'greenwich_mean_tribe_128.mp3' },
  { id: 'bow', title: 'Bow Road Swing', artist: 'Lady Saffron', genre: 'garage', bpm: 129, key: 4, energy: 3, arr: 'long', file2: 'bow_road_swing_129.mp3' },
  { id: 'stratford', title: 'Stratford Sunrise', artist: 'Imani Grey', genre: 'garage', bpm: 130, key: 11, energy: 4, arr: 'std', file2: 'stratford_sunrise_130.mp3' },
  { id: 'hackney', title: 'Hackney Marshes Shuffle', artist: 'Ty Brooks', genre: 'garage', bpm: 130, key: 2, energy: 5, arr: 'double', file2: 'hackney_marshes_shuffle_130.mp3' },
  { id: 'dalston', title: 'Dalston Junction', artist: 'Two Tone Tina', genre: 'garage', bpm: 131, key: 7, energy: 5, arr: 'short', file2: 'dalston_junction_131.mp3' },
  { id: 'walthamstow', title: 'Walthamstow Dogs', artist: 'Rude Boy Rennie', genre: 'garage', bpm: 132, key: 9, energy: 6, arr: 'std', file2: 'walthamstow_dogs_132.mp3' },
  { id: 'croydon', title: 'Croydon Tram Stop', artist: 'Sub Dynamics', genre: 'garage', bpm: 132, key: 0, energy: 6, arr: 'long', file2: 'croydon_tram_stop_132.mp3' },
  { id: 'lambeth', title: 'Lambeth Walk-Out', artist: 'Marcus Vale', genre: 'garage', bpm: 133, key: 5, energy: 7, arr: 'double', file2: 'lambeth_walk_out_133.mp3' },
  { id: 'bermondseybump', title: 'Bermondsey Bump & Grind', artist: 'Deptford Prince', genre: 'garage', bpm: 133, key: 3, energy: 7, arr: 'short', file2: 'bermondsey_bump_grind_133.mp3' },
  { id: 'newcross', title: 'New Cross Night Bus', artist: 'Kaya Bloom', genre: 'garage', bpm: 134, key: 10, energy: 8, arr: 'std', file2: 'new_cross_night_bus_134.mp3' },
  { id: 'elephantbass', title: 'Elephant Bassline', artist: 'Bassline Barry', genre: 'garage', bpm: 135, key: 6, energy: 9, arr: 'double', file2: 'elephant_bassline_135.mp3' },
];

// Recorded versions made in ChatGPT (v0.7). A track listed here plays the MP3 in public/music/;
// the rest (or every track with ?synth) are synthesised in the browser as before.
export const RECORDED = {
  bermondsey: 'bermondsey_drums_124.mp3', gaunt: 'gaunt_street_ritual_125.mp3', southwark: 'southwark_stomp_126.mp3',
  congaline: 'conga_line_se1_126.mp3', thamestribe: 'thames_tribe_127.mp3', bassritual: 'bass_ritual_128.mp3',
  sundayroast: 'sunday_roast_shuffle_130.mp3', pirate: 'pirate_frequencies_131.mp3', rooftop: 'peckham_rooftop_132.mp3',
  twostep: 'two_step_lover_132.mp3', oldkent: 'old_kent_road_bump_133.mp3', palace: 'crystal_palace_skank_134.mp3',
};
const forceSynth = typeof location !== 'undefined' && /[?&]synth\b/.test(location.search);
const BARS = { std: 104, long: 120, double: 128, short: 80 };
const ORIGINALS = TRACKS.filter(t => t.style);
for (const t of TRACKS) {
  t.camelot = CAMELOT_MINOR[t.key];
  t.keyName = NAMES[t.key] + 'm';
  if (t.file2) RECORDED[t.id] = t.file2;
  if (!t.style) {
    // a recipe for the synth fallback: the same-genre original nearest in energy, with a seed of its own
    const near = ORIGINALS.filter(o => o.genre === t.genre).sort((a, b) => Math.abs(a.energy - t.energy) - Math.abs(b.energy - t.energy))[0];
    t.style = near.style; t.seed = [...t.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  }
  const rec = RECORDED[t.id] && !forceSynth;
  t.arr = rec ? (t.arr || 'std') : 'std';
  t.seconds = BARS[t.arr] * 4 * 60 / t.bpm;
  if (rec) t.file = 'music/' + RECORDED[t.id];
}

// the bag reads tribal first, then garage, slowest to fastest
TRACKS.sort((a, b) => (a.genre === b.genre ? 0 : a.genre === 'tribal' ? -1 : 1) || a.bpm - b.bpm || a.energy - b.energy);

export function trackById(id) { return TRACKS.find(t => t.id === id); }

// Camelot compatibility: same code, ±1 on the wheel, or relative major (we only use minor here).
export function keyDistance(a, b) {
  const na = parseInt(a.camelot), nb = parseInt(b.camelot);
  const d = Math.abs(na - nb) % 12; return Math.min(d, 12 - d);
}
