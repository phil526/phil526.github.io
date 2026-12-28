// FLOORFILLER • composer + mixdown. renderTrack(recipe) -> stereo club master plus the data the decks need
// (beat grid, sections, 3-band waveform, energy per bar). Deterministic: same recipe, same audio.
import { rng, mtof, Biquad, SVF, place, placeStereo, fdnReverb, pingPong, compress, limit, dbToGain, tanhSat, clamp } from './dsp.js';
import * as I from './instruments.js';

const MINOR = [0, 2, 3, 5, 7, 8, 10];
const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const PENTA = [0, 3, 5, 7, 10];

// the shapes a record can take (v0.12 crate: the ChatGPT tracks were made to one of these)
const A = (...p) => p.map(([name, bars]) => ({ name, bars }));
export const ARRANGEMENTS = {
  std: A(['Intro', 16], ['Groove', 16], ['Build', 8], ['Breakdown', 16], ['Drop', 32], ['Outro', 16]),             // 104 bars
  long: A(['Intro', 16], ['Groove', 32], ['Build', 8], ['Breakdown', 16], ['Drop', 32], ['Outro', 16]),            // 120: a long groove
  double: A(['Intro', 16], ['Groove', 16], ['Build', 8], ['Breakdown', 8], ['Drop', 16], ['Breakdown', 16], ['Build', 8], ['Drop', 24], ['Outro', 16]),  // 128: two drops
  short: A(['Intro', 16], ['Groove', 8], ['Build', 8], ['Breakdown', 8], ['Drop', 24], ['Outro', 16]),             // 80: a quick tool
};
export const ARRANGEMENT = ARRANGEMENTS.std;
export const arrBars = arr => (ARRANGEMENTS[arr] || ARRANGEMENT).reduce((s, a) => s + a.bars, 0);

function sectionTable() {
  const out = []; let b = 0;
  for (const s of ARRANGEMENT) { out.push({ name: s.name, start: b, bars: s.bars }); b += s.bars; }
  return out;
}

// Build a diatonic chord (degree 0..6) as pitch classes stacked in thirds: [root, 3rd, 5th, 7th, 9th]
function chordTones(scale, deg) {
  const t = []; for (let k = 0; k < 5; k++) { const d = deg + k * 2; t.push(scale[d % 7] + 12 * Math.floor(d / 7)); } return t;
}

// Voice upper structure (3rd, 5th, 7th, 9th) near a target register with smooth voice leading.
function voice(tonic, scale, deg, prev, lo = 55, hi = 74) {
  const tones = chordTones(scale, deg).slice(1).map(x => x + tonic);
  let best = null, bestCost = 1e9;
  for (let base = lo - 12; base <= hi; base++) {
    // put each tone in the octave starting at base
    const v = tones.map(pc => { let n = pc; while (n < base) n += 12; while (n >= base + 12) n -= 12; return n; }).sort((a, b) => a - b);
    if (v[0] < lo || v[v.length - 1] > hi) continue;
    const cost = prev ? v.reduce((s, n, i) => s + Math.abs(n - (prev[i] ?? n)), 0) : Math.abs(v[0] - (lo + 5));
    if (cost < bestCost) { bestCost = cost; best = v; }
  }
  return best || tones.map(x => x + 60);
}

export function renderTrack(t, sr = 44100, onProgress = () => {}) {
  const r = rng(t.seed * 7919 + 13);
  const st = t.style || {};
  const bpm = t.bpm, spb = sr * 60 / bpm, step = spb / 4;
  const sections = sectionTable();
  const bars = sections.reduce((s, x) => s + x.bars, 0);
  const len = Math.round(bars * 4 * spb + sr * 2.0);
  const mk = () => [new Float32Array(len), new Float32Array(len)];
  const kick = new Float32Array(len), bass = new Float32Array(len);
  const [drL, drR] = mk(), [hiL, hiR] = mk(), [pcL, pcR] = mk(), [muL, muR] = mk(), [vxL, vxR] = mk(), [fxL, fxR] = mk();
  const [rvL, rvR] = mk(); // reverb send
  const [ecL, ecR] = mk(); // echo send (vox)
  const kickTimes = [];
  const scale = st.mood === 'deep' ? DORIAN : MINOR;
  const tonic = t.key; // pitch class
  const garage = t.genre === 'garage';
  const swing = garage ? (st.swing ?? 0.2) : 0.07;
  const secAt = bar => sections.find(s => bar >= s.start && bar < s.start + s.bars);

  const tAt = (bar, s16, human = 0) => {
    const swingOff = (Math.floor(s16) % 2 === 1) ? swing * step : 0;
    return Math.round(bar * 4 * spb + s16 * step + swingOff + (human ? (r() * 2 - 1) * human * sr : 0));
  };
  const hit = (L, R, src, at, g, pan = 0, rev = 0) => { place(L, R, src, at, g, pan); if (rev) place(rvL, rvR, src, at, g * rev, pan); };

  // ---------- kit ----------
  let kTuneMidi = 29; for (let n = 29; n <= 34; n++) if (((n % 12) - tonic + 12) % 12 === 0) kTuneMidi = n;
  const K = {
    kick: I.kick(sr, r, garage
      ? { tune: mtof(kTuneMidi), punch: 0.9, decay: st.speed ? 0.42 : 0.33, click: 0.75, drive: 1.8 }
      : { tune: mtof(kTuneMidi), punch: 1.05, decay: 0.34, click: 0.7, drive: 1.7, boom: 1 }),
    clap: I.clap(sr, r, { tone: garage ? 1300 : 1050, tail: garage ? 0.18 : 0.26 }),
    snare: I.snare(sr, r, { tone: garage ? 210 : 180, decay: 0.15 }),
    rim: I.rim(sr, r, { tone: 1750 }),
    hatC: [I.hat(sr, r, { decay: 0.032 }), I.hat(sr, r, { decay: 0.04, tone: 8500 }), I.hat(sr, r, { decay: 0.026, tone: 9500 })],
    hatO: I.hat(sr, r, { decay: 0.05, open: true, tone: 7200 }),
    shaker: [I.shaker(sr, r, { decay: 0.045, attack: 0.01 }), I.shaker(sr, r, { decay: 0.06, attack: 0.016, tone: 5800 })],
    crash: I.cymbal(sr, r, { decay: 2.2 }),
    ride: I.cymbal(sr, r, { decay: 0.6, tone: 7000 }),
    cow: I.cowbell(sr, r, { f: 540 + r() * 60 }),
    clave: I.clave(sr, r), wood: I.woodblock(sr, r, { f: 820 + r() * 160 }),
  };
  // hand drums: several takes each so repeats are not machine-identical
  const takes = (fn, n) => Array.from({ length: n }, () => fn());
  const congaF = 180 + r() * 50;
  K.congaOpen = takes(() => I.handDrum(sr, r, { f: congaF, decay: 0.3, slap: 0.25 }), 3);
  K.congaLow = takes(() => I.handDrum(sr, r, { f: congaF * 0.75, decay: 0.38, slap: 0.2 }), 3);
  K.congaMute = takes(() => I.handDrum(sr, r, { f: congaF, decay: 0.3, slap: 0.5, muted: true }), 3);
  K.congaSlap = takes(() => I.handDrum(sr, r, { f: congaF * 1.2, decay: 0.12, slap: 1.4, muted: true }), 3);
  K.bongoHi = takes(() => I.handDrum(sr, r, { f: 410 + r() * 40, decay: 0.16, slap: 0.35, modes: [1, 1.6, 2.3], amps: [1, 0.3, 0.1] }), 3);
  K.bongoLo = takes(() => I.handDrum(sr, r, { f: 300 + r() * 30, decay: 0.2, slap: 0.3, modes: [1, 1.6, 2.3], amps: [1, 0.3, 0.1] }), 3);
  const tomBase = mtof(tonic + 36 + (tonic > 5 ? 0 : 12)); // toms tuned to the key
  K.toms = [1, 1.19, 1.5, 1.78].map(m => takes(() => I.tom(sr, r, { f: tomBase * m * 0.5, decay: 0.42 }), 2));
  const pick = arr => arr[(r() * arr.length) | 0];

  const progs = garage ? [[0, 3, 5, 4], [0, 5, 3, 4], [0, 6, 5, 6], [0, 3, 6, 2]] : [[0, 0, 5, 6], [0, 3, 0, 4], [0, 5, 6, 0]];
  const prog = progs[(r() * progs.length) | 0];
  const chordAtBar = bar => prog[Math.floor(bar / 2) % prog.length]; // 2 bars per chord
  const rootMidi = deg => { const pc = (tonic + scale[deg % 7]) % 12; return 31 + ((pc - 7 + 12) % 12); }; // bass register G1..F#2

  // caches for repeated renders
  const cache = new Map();
  const cached = (key, fn) => { let v = cache.get(key); if (!v) { v = fn(); cache.set(key, v); } return v; };

  // pattern choices
  const congaPats = [
    // step: [type, vel]   types: o open, l low, m mute, s slap
    { 0: 'm', 3: 'o', 6: 'o', 8: 'm', 10: 's', 11: 'o', 14: 'l' },
    { 2: 's', 4: 'm', 6: 'o', 7: 'o', 10: 'l', 12: 'm', 14: 'o', 15: 's' },
    { 0: 'o', 3: 'm', 4: 's', 7: 'o', 10: 'o', 11: 'l', 13: 's', 14: 'l' },
  ];
  const cPat = congaPats[(r() * congaPats.length) | 0], cPat2 = congaPats[(r() * congaPats.length) | 0];
  const tomPat = [[3, 0], [7, 1], [10, 2], [11, 1], [14, 3], [15, 2]];
  const garageKicks = st.speed ? null : [[0, 10], [0, 3, 10], [0, 10, 14], [0, 7, 10]];
  const gkA = garage && !st.speed ? garageKicks[(r() * 4) | 0] : null, gkB = garage && !st.speed ? garageKicks[(r() * 4) | 0] : null;
  const rimPat = [3, 7, 11, 15].filter(() => r() < 0.75);
  const chordRhythm = pick([
    [[0, 3], [3, 3], [6, 4], [11, 2], [14, 2]],
    [[3, 2], [6, 2], [10, 3], [13, 3]],
    [[0, 2], [3, 3], [7, 2], [10, 2], [14, 2]],
  ]);
  const voxRhythm = pick([[[2, 2], [6, 2], [10, 1], [11, 3], [24, 2], [27, 3]], [[0, 3], [3, 1], [6, 4], [18, 2], [22, 2], [26, 4]], [[3, 2], [6, 2], [9, 3], [19, 2], [22, 4]]]);
  const voxNotes = voxRhythm.map(() => tonic + 60 + PENTA[(r() * 5) | 0] + (r() < 0.25 ? 12 : 0));
  // keep the phrase singable: limit leaps
  for (let i = 1; i < voxNotes.length; i++) { while (voxNotes[i] - voxNotes[i - 1] > 7) voxNotes[i] -= 12; while (voxNotes[i - 1] - voxNotes[i] > 9) voxNotes[i] += 12; }

  let prevVoicing = null;
  const flags = { kickBars: new Uint8Array(bars), bassBars: new Uint8Array(bars) };

  for (let bar = 0; bar < bars; bar++) {
    const sec = secAt(bar), inSec = bar - sec.start, name = sec.name, lastBarOfSec = inSec === sec.bars - 1;
    const intro = name === 'Intro', groove = name === 'Groove', build = name === 'Build', brk = name === 'Breakdown', drop = name === 'Drop', outro = name === 'Outro';
    const full = groove || drop;
    const deg = chordAtBar(bar);
    const preDrop = build && lastBarOfSec; // last bar before the drop: leave a gap on the final beat

    // ---- kick ----
    const kickOn = !brk && !(preDrop);
    if (kickOn) {
      flags.kickBars[bar] = 1;
      let steps = garage && !st.speed ? ((bar & 1) ? gkB : gkA) : [0, 4, 8, 12];
      if (outro && inSec >= 14) steps = [0, 4, 8, 12];
      if (build && inSec >= 6) steps = [0, 4, 8, 12];
      for (const s of steps) { const at = tAt(bar, s); hit(kick, kick, K.kick, at, s === 0 ? 1 : 0.97); kickTimes.push(at); }
    } else if (preDrop) { for (const s of [0, 4, 8]) { const at = tAt(bar, s); hit(kick, kick, K.kick, at, 0.95); kickTimes.push(at); } }

    // ---- clap / snare ----
    const clapOn = (intro && inSec >= 8) || full || (outro && inSec < 12) || (build && inSec < 4);
    if (clapOn) for (const s of [4, 12]) {
      hit(drL, drR, K.clap, tAt(bar, s, 0.001), garage ? 0.42 : 0.48, 0, 0.22);
      if (garage) hit(drL, drR, K.snare, tAt(bar, s), 0.32, 0, 0.08);
    }
    if (build) { // roll: quarters -> eighths -> sixteenths -> 32nds, rising
      const div = inSec < 4 ? 0 : inSec < 6 ? 2 : inSec < 7 ? 1 : 0.5;
      if (div) for (let s = 0; s < 16; s += div) {
        if (preDrop && s >= 14) break;
        const prog01 = (inSec * 16 + s) / (8 * 16);
        hit(drL, drR, garage ? K.snare : K.clap, tAt(bar, s), 0.18 + prog01 * 0.32, (s % 2 ? 0.15 : -0.15), 0.25);
      }
    }
    if (garage && (full || intro || outro) && !preDrop) for (const s of rimPat) hit(drL, drR, K.rim, tAt(bar, s, 0.002), 0.12 + r() * 0.06, 0.35, 0.1);

    // ---- hats / shakers ----
    const hatsOn = !brk || inSec >= 12;
    if (hatsOn && !preDrop) {
      const openOn = (intro && inSec >= 4) || full || outro || build;
      if (openOn) for (const s of [2, 6, 10, 14]) hit(hiL, hiR, K.hatO, tAt(bar, s, 0.0015), garage ? 0.2 : 0.25, 0.3, 0.08);
      const closedOn = full || (intro && inSec >= 8) || (outro && inSec < 12) || garage;
      if (closedOn) for (let s = 0; s < 16; s++) {
        if (!garage && s % 4 === 2) continue;
        const acc = s % 4 === 0 ? 0.5 : s % 2 ? 0.85 : 0.7;
        hit(hiL, hiR, pick(K.hatC), tAt(bar, s, 0.002), (garage ? 0.2 : 0.16) * acc * (0.85 + r() * 0.3), (s & 1) ? -0.45 : -0.2, 0.04);
      }
    }
    const shakerOn = (intro && inSec >= 8) || full || build || outro || (brk && !garage);
    if (shakerOn) for (let s = 0; s < 16; s++) {
      const acc = s % 4 === 2 ? 1 : s % 2 ? 0.6 : 0.75;
      hit(hiL, hiR, pick(K.shaker), tAt(bar, s, 0.003), 0.16 * acc * (0.8 + r() * 0.35), 0.6, 0.08);
    }
    if (drop && garage && (bar & 1)) hit(hiL, hiR, K.ride, tAt(bar, 8), 0.06, -0.4, 0.1);

    // ---- tribal percussion ----
    if (!garage) {
      const congaOn = (intro && inSec >= 8) || full || brk || build || (outro && inSec < 8);
      if (congaOn && (st.congas ?? 1) > 0) {
        const pat = (bar % 4 === 3) ? cPat2 : cPat;
        for (const [s, ty] of Object.entries(pat)) {
          const src = ty === 'o' ? pick(K.congaOpen) : ty === 'l' ? pick(K.congaLow) : ty === 'm' ? pick(K.congaMute) : pick(K.congaSlap);
          hit(pcL, pcR, src, tAt(bar, +s, 0.004), 0.3 * (st.congas ?? 1) * (0.8 + r() * 0.3), ty === 'l' ? -0.35 : -0.15, 0.14);
        }
        if (full || brk) for (const s of [2, 5, 9, 13]) if (r() < 0.7) hit(pcL, pcR, pick(r() < 0.5 ? K.bongoHi : K.bongoLo), tAt(bar, s, 0.004), 0.2 * (0.8 + r() * 0.4), 0.5, 0.15);
      }
      const tomsOn = ((drop || brk) && (st.toms ?? 1) > 0.4) || (groove && inSec >= 8 && (st.toms ?? 1) > 0.7);
      if (tomsOn) for (const [s, k] of tomPat) hit(pcL, pcR, pick(K.toms[k]), tAt(bar, s, 0.003), 0.3 * (st.toms ?? 1) * (0.85 + r() * 0.3), -0.5 + k * 0.33, 0.12);
      if (build && inSec >= 4 && !preDrop) for (let s = 0; s < 16; s += (inSec >= 6 ? 1 : 2)) hit(pcL, pcR, pick(K.toms[(s >> 2) % 4]), tAt(bar, s), 0.2 + 0.1 * (inSec - 4), -0.6 + (s / 16) * 1.2, 0.15);
      if (full && bar % 8 === 7) for (const s of [0, 3, 6, 10, 12, 13, 14, 15]) hit(pcL, pcR, pick(K.toms[3 - (s % 4)]), tAt(bar, s), 0.32, 0.4 - (s / 16) * 0.8, 0.15);
      if ((full || outro) && bar % 2 === 1) hit(pcL, pcR, K.cow, tAt(bar, 14), 0.08, 0.6, 0.12);
      if (full && st.mood !== 'deep') for (const s of [3, 6, 12]) hit(pcL, pcR, K.wood, tAt(bar, s, 0.002), 0.07, -0.65, 0.1);
    } else if (full || brk) {
      if (bar % 4 === 3) hit(pcL, pcR, K.clave, tAt(bar, 15), 0.08, 0.5, 0.2);
    }

    // ---- bass ----
    const bassOn = full || (build && inSec < 6) || (brk && inSec >= 8 && garage) || (outro && inSec < 4);
    if (bassOn) {
      flags.bassBars[bar] = 1;
      const root = rootMidi(deg);
      const style = st.bass;
      const notes = []; // [step, len16, midi, glideFrom]
      if (style === 'offbeat') { for (const s of [2, 6, 10, 14]) notes.push([s, 1.6, root + ((s === 10 && (bar & 1)) ? 12 : 0)]); }
      else if (style === 'pluck') { for (const [s, l, o] of [[0, 2, 0], [3, 1, 0], [6, 2, 12], [10, 1, 0], [11, 2, 7], [14, 1.5, 0]]) notes.push([s, l, root + o]); }
      else if (style === 'rolling') { for (let s = 0; s < 16; s++) if (s % 4 !== 0) notes.push([s, 0.8, root + (s % 4 === 3 && (bar & 1) ? 12 : 0)]); }
      else if (style === 'reese4') { notes.push([2, 5, root], [8, 2, root + 3], [10, 5.5, root]); }
      else if (style === 'organ') {
        const pats = [[[0, 2, 0], [3, 2, 0], [6, 1, 12], [7, 2, 10], [10, 2, 0], [13, 2, 3]], [[0, 3, 0], [3, 1, 0], [6, 2, 7], [10, 3, 0], [14, 1, 12]]];
        for (const [s, l, o] of pats[bar & 1]) notes.push([s, l, root + o]);
      } else if (style === 'reese') { notes.push([0, 5.5, root], [6, 3.5, root], [10, 5.5, root + (bar & 1 ? 3 : 0)]); }
      else if (style === 'wobble') { notes.push([0, 7.5, root], [8, 7.5, root + (bar % 4 === 3 ? 5 : 0)]); }
      let prev = null;
      for (const [s, l, m, gf] of notes) {
        const dur = l * step / sr;
        const from = (style === 'organ' || style === 'reese') && prev != null && prev !== m && r() < 0.5 ? prev : null;
        const key = `${style}|${m}|${l}|${from}`;
        const src = cached(key, () => {
          if (style === 'pluck' || style === 'rolling' || style === 'offbeat') return I.pluckBass(sr, r, m, dur, { cutoff: style === 'offbeat' ? 500 : 700, env: style === 'rolling' ? 1600 : 2200, decay: 0.09 });
          if (style === 'organ') return I.organBass(sr, m, dur, { from });
          if (style === 'wobble') return I.reese(sr, r, m, dur, { lfoRate: bpm / 60 * 2, lfoDepth: 1.1, cutoff: 500, res: 0.5, from });
          return I.reese(sr, r, m, dur, { from, lfoRate: 0.35 + r() * 0.3, cutoff: style === 'reese4' ? 600 : 800 });
        });
        hit(bass, bass, src, tAt(bar, s), style === 'organ' ? 0.6 : 0.55);
        prev = m;
      }
    }

    // ---- music: chords, pads, stabs ----
    if (garage) {
      const chordsOn = full || brk || (build && inSec < 4) || (intro && inSec >= 12);
      if (chordsOn) {
        const v = voice(tonic, scale, deg, prevVoicing); prevVoicing = v;
        const rh = brk && inSec < 8 ? [[0, 14]] : chordRhythm;
        for (const [s, l] of rh) {
          const dur = l * step / sr;
          const src = cached(`ch|${v.join(',')}|${l}|${st.chords}`, () => I.organStab(sr, r, v, dur, { kind: st.chords === 'keys' ? 'keys' : 'organ', bright: st.chords === 'keys' ? 0.9 : 1.1 }));
          hit(muL, muR, src, tAt(bar, s), brk && inSec < 8 ? 0.4 : 0.34, (s % 2 ? 0.12 : -0.12), 0.25);
        }
      }
      if (brk && bar === sections[3].start) {
        const [pL, pR] = I.pad(sr, r, voice(tonic, scale, 0, null, 52, 70), 16 * 4 * 60 / bpm * 0.95, { attack: 2.5, cutoff: 1400 });
        placeStereo(muL, muR, pL, pR, tAt(bar, 0), 0.22); placeStereo(rvL, rvR, pL, pR, tAt(bar, 0), 0.08);
      }
    } else {
      if (st.pad && (brk || (drop && bar % 8 === 0))) {
        if (bar % 4 === 0) {
          const v = voice(tonic, scale, deg, prevVoicing, 50, 70); prevVoicing = v;
          const [pL, pR] = I.pad(sr, r, v, 4 * 4 * 60 / bpm * 0.98, { attack: brk ? 1.5 : 0.4, cutoff: brk ? 1600 : 1100, detune: 0.14 });
          placeStereo(muL, muR, pL, pR, tAt(bar, 0), brk ? 0.24 : 0.14); placeStereo(rvL, rvR, pL, pR, tAt(bar, 0), 0.08);
        }
      }
      if (st.stab && drop) {
        const v = voice(tonic, scale, deg, null, 57, 72);
        for (const [s, l] of [[3, 1], [6, 1.5], [14, 1]]) {
          if (bar % 4 === 3 && s === 14) continue;
          const src = cached(`st|${v.join(',')}|${l}`, () => I.sawStab(sr, r, v, l * step / sr, { cutoff: 1200, env: 3500 }));
          hit(muL, muR, src, tAt(bar, s), 0.22, s === 6 ? 0.25 : -0.25, 0.3);
          place(ecL, ecR, src, tAt(bar, s), 0.08, 0);
        }
      }
    }

    // ---- voice ----
    if (garage) {
      const voxOn = (brk && inSec >= 4) || (drop && (bar % 8 < 4 || inSec >= 16)) || (groove && inSec >= 8 && (bar & 1));
      if (voxOn && (bar & 1) === 0) {
        voxRhythm.forEach(([s, l], i) => {
          const m = voxNotes[i];
          const vw = st.vox === 'yeah' ? (i % 3 === 0 ? 'i' : 'a') : (i % 2 ? 'o' : 'u');
          const to = st.vox === 'yeah' && i % 3 === 0 ? 'a' : null;
          const src = cached(`vx|${m}|${l}|${vw}|${to}`, () => I.vox(sr, r, m, l * step / sr * 0.95, { vowel: vw, to, breath: 0.06, vib: l >= 3 ? 0.4 : 0.1 }));
          const at = Math.round(bar * 4 * spb + s * step + ((s % 2) ? swing * step : 0));
          hit(vxL, vxR, src, at, 0.34, (i % 2 ? 0.18 : -0.18), 0.3);
          place(ecL, ecR, src, at, 0.18, 0);
        });
      }
    } else {
      const chantOn = brk || (drop && bar % 4 === 0) || (groove && inSec >= 8 && bar % 4 === 0);
      if (chantOn) {
        if (st.chant === 'hey' || (st.chant === 'call' && !brk)) {
          const at = tAt(bar, brk ? 0 : 12);
          for (let v = 0; v < 4; v++) { // a group shouting together
            const src = cached(`hey|${v}`, () => I.vox(sr, r, tonic + 48 + [0, 7, 12, 3][v] - (v === 1 ? 12 : 0), 0.22, { vowel: 'ey', male: true, breath: 0.25, vib: 0, scoop: 1.2, consonant: 'h', gain: 1 }));
            hit(vxL, vxR, src, at + Math.round((r() * 0.02) * sr), 0.16, -0.6 + v * 0.4, 0.4);
          }
        }
        if (st.chant === 'call' || st.chant === 'low') {
          const phrase = st.chant === 'low' ? [[0, 6, 'o'], [8, 6, 'u']] : [[0, 2, 'o'], [3, 3, 'ey'], [8, 2, 'o'], [11, 4, 'a']];
          if (brk || bar % 8 === 0) phrase.forEach(([s, l, vw], i) => {
            const m = tonic + 48 + PENTA[[0, 2, 1, 0][i % 4]] + (st.chant === 'low' ? -12 : 0);
            for (let v = 0; v < 3; v++) {
              const src = cached(`call|${m}|${l}|${vw}|${v}`, () => I.vox(sr, r, m + (v === 2 ? -12 : 0), l * step / sr, { vowel: vw, male: true, breath: 0.12, vib: 0.2, scoop: 0.4 }));
              hit(vxL, vxR, src, tAt(bar, s) + Math.round(r() * 0.015 * sr), 0.13, -0.4 + v * 0.4, 0.45);
            }
          });
        }
      }
    }

    // ---- FX ----
    if (build && inSec === 0) { const rs = I.riser(sr, r, 8 * 4 * 60 / bpm, { from: 250, to: 10000 }); hit(fxL, fxR, rs, tAt(bar, 0), 0.22, 0, 0.3); }
    if (drop && inSec === 0) { hit(fxL, fxR, K.crash, tAt(bar, 0), 0.3, 0.2, 0.15); hit(fxL, fxR, I.impact(sr, r), tAt(bar, 0), 0.4, 0, 0.2); }
    if ((groove && inSec === 0) || (drop && inSec === 16) || (outro && inSec === 0)) hit(fxL, fxR, K.crash, tAt(bar, 0), 0.2, -0.2, 0.1);
    if (brk && inSec === 0) { hit(fxL, fxR, I.downlifter(sr, r, 4 * 60 / bpm * 2), tAt(bar, 0), 0.25, 0, 0.3); hit(fxL, fxR, K.crash, tAt(bar, 0), 0.22, 0, 0.3); }

    if ((bar & 7) === 7) onProgress(0.7 * bar / bars);
  }

  // ---------- section automation on stems ----------
  const build = sections[2], brkS = sections[3];
  const bs = Math.round(build.start * 4 * spb), be = Math.round((build.start + build.bars) * 4 * spb);
  { // build: high-pass climbs on bass + music, so the drop lands
    const hpB = new SVF(sr), hpM = [new SVF(sr), new SVF(sr)];
    for (let i = bs; i < be; i++) {
      const x = (i - bs) / (be - bs);
      if ((i & 31) === 0) { const f = 30 * Math.pow(400 / 30, x * x); hpB.setFreq(f, 0.3); hpM[0].setFreq(f * 0.8, 0.2); hpM[1].setFreq(f * 0.8, 0.2); }
      hpB.tick(bass[i]); bass[i] = hpB.hp;
      hpM[0].tick(muL[i]); muL[i] = hpM[0].hp; hpM[1].tick(muR[i]); muR[i] = hpM[1].hp;
    }
  }

  // ---------- sidechain pump from the kick ----------
  const duck = new Float32Array(len).fill(1);
  const att = Math.round(0.003 * sr), relT = (garage ? 0.11 : 0.14) * sr;
  for (const k of kickTimes) {
    const e = Math.min(len, k + Math.round(relT * 3));
    for (let i = Math.max(0, k - att); i < e; i++) {
      const d = i < k ? (k - i) / att : Math.exp(-(i - k) / relT);
      const g = 1 - d; if (g < duck[i]) duck[i] = g;
    }
  }
  const depthBass = garage ? (st.speed ? 0.55 : 0.35) : 0.45, depthMus = 0.4, depthVox = 0.18;
  for (let i = 0; i < len; i++) {
    const d = duck[i];
    bass[i] *= 1 - depthBass * (1 - d);
    const m = 1 - depthMus * (1 - d); muL[i] *= m; muR[i] *= m;
    const v = 1 - depthVox * (1 - d); vxL[i] *= v; vxR[i] *= v;
  }
  onProgress(0.75);

  // ---------- returns ----------
  // echo on voice (dotted eighth), then everything wet goes to the room
  const [eL, eR] = pingPong(ecL, ecR, sr, 0.75 * 60 / bpm, 0.38, 3000);
  for (let i = 0; i < len; i++) { rvL[i] += eL[i] * 0.3; rvR[i] += eR[i] * 0.3; }
  const [wL, wR] = fdnReverb(rvL, rvR, sr, { size: garage ? 0.8 : 1.05, decay: garage ? 1.4 : 2.0, damp: 5200, pre: 0.018 });
  onProgress(0.85);

  // ---------- drum bus glue ----------
  const dbL = new Float32Array(len), dbR = new Float32Array(len);
  for (let i = 0; i < len; i++) { dbL[i] = drL[i] + pcL[i] * 0.9 + hiL[i]; dbR[i] = drR[i] + pcR[i] * 0.9 + hiR[i]; }
  compress(dbL, dbR, sr, { threshold: -20, ratio: 3, attack: 0.004, release: 0.09, makeup: 2 });

  // bass: tidy lows (mono below ~120 Hz is already true: bass/kick are mono)
  const bHP = new Biquad('hp', 32, 0.7, 0, sr), bLP = new Biquad('lp', 5000, 0.7, 0, sr);
  for (let i = 0; i < len; i++) bass[i] = bLP.tick(bHP.tick(bass[i]));

  // ---------- master ----------
  const L = new Float32Array(len), R = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const k = kick[i] * 0.5, b = bass[i] * 0.42;
    L[i] = k + b + dbL[i] * 1.5 + muL[i] * 1.35 + vxL[i] * 1.35 + fxL[i] + eL[i] * 0.22 + wL[i] * 1.1;
    R[i] = k + b + dbR[i] * 1.5 + muR[i] * 1.35 + vxR[i] * 1.35 + fxR[i] + eR[i] * 0.22 + wR[i] * 1.1;
  }
  // tone: gentle air + low tightening
  const ls = [new Biquad('lowshelf', 90, 0.7, 1.0, sr), new Biquad('lowshelf', 90, 0.7, 1.0, sr)];
  const hs = [new Biquad('highshelf', 6000, 0.6, 3, sr), new Biquad('highshelf', 6000, 0.6, 3, sr)];
  for (let i = 0; i < len; i++) { L[i] = hs[0].tick(ls[0].tick(L[i])); R[i] = hs[1].tick(ls[1].tick(R[i])); }
  autoEq(L, R, sr, Math.round(sections[4].start * 4 * spb), Math.round(16 * 4 * spb));
  compress(L, R, sr, { threshold: -12, ratio: 2, attack: 0.012, release: 0.18, knee: 8 });
  // loudness: set drop RMS near -10.5 dBFS before limiting
  const ds = Math.round(sections[4].start * 4 * spb), de = Math.round((sections[4].start + 8) * 4 * spb);
  let acc = 0; for (let i = ds; i < de; i++) acc += (L[i] * L[i] + R[i] * R[i]) * 0.5;
  const rms = Math.sqrt(acc / Math.max(1, de - ds));
  const gain = dbToGain(-10.5) / Math.max(1e-6, rms);
  for (let i = 0; i < len; i++) { L[i] = tanhSat(L[i] * gain, 1.05); R[i] = tanhSat(R[i] * gain, 1.05); }
  const peak = limit(L, R, sr, 0.93, 0.004, 0.06);
  onProgress(0.95);

  // ---------- analysis for the decks ----------
  const hop = Math.round(sr / 100); // 10 ms
  const nh = Math.ceil(len / hop);
  const low = new Uint8Array(nh), mid = new Uint8Array(nh), high = new Uint8Array(nh);
  const lowMax = [], f = [0, 0, 0];
  for (let h = 0; h < nh; h++) {
    let a = 0, b = 0, c = 0; const s0 = h * hop, s1 = Math.min(len, s0 + hop);
    for (let i = s0; i < s1; i++) {
      const lo = kick[i] + bass[i] * 0.55;
      const mi = muL[i] + vxL[i] + drL[i] * 0.7 + pcL[i] * 0.7 + fxL[i] * 0.5;
      const hi = hiL[i] * 2.2 + drL[i] * 0.2;
      a += lo * lo; b += mi * mi; c += hi * hi;
    }
    const n = Math.max(1, s1 - s0);
    low[h] = clamp(Math.sqrt(a / n) * gain * 215, 0, 255); mid[h] = clamp(Math.sqrt(b / n) * gain * 520, 0, 255); high[h] = clamp(Math.sqrt(c / n) * gain * 1150, 0, 255);
  }
  const energy = new Float32Array(bars);
  for (let bar = 0; bar < bars; bar++) {
    const s0 = Math.round(bar * 4 * spb), s1 = Math.round((bar + 1) * 4 * spb); let a = 0;
    for (let i = s0; i < s1; i += 4) a += L[i] * L[i];
    energy[bar] = Math.sqrt(a / ((s1 - s0) / 4));
  }
  onProgress(1);
  return {
    id: t.id, sr, L, R, bpm, spb, bars, beats: bars * 4, sections, peak,
    wave: { hop, low, mid, high }, energy, kickBars: flags.kickBars, bassBars: flags.bassBars,
  };
}

// ---------- tonal balance: nudge the long-term spectrum of the drop towards a club-master curve ----------
const EQ_BANDS = [[20, 60, -1.5], [60, 120, -3.5], [120, 300, -6.5], [300, 1000, -9.5], [1000, 4000, -12], [4000, 10000, -16.5], [10000, 20000, -22]];
function bandEnergies(x, sr) {
  // average power spectrum of 8192-point frames
  const N = 8192, half = N / 2, P = new Float64Array(half + 1), win = new Float32Array(N);
  for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N);
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let s0 = 0; s0 + N <= x.length; s0 += N) {
    for (let i = 0; i < N; i++) { re[i] = x[s0 + i] * win[i]; im[i] = 0; }
    fft(re, im);
    for (let k = 0; k <= half; k++) P[k] += re[k] * re[k] + im[k] * im[k];
  }
  let tot = 0; const e = EQ_BANDS.map(() => 0);
  for (let k = 1; k <= half; k++) { const f = k * sr / N; tot += P[k]; EQ_BANDS.forEach((b, j) => { if (f >= b[0] && f < b[1]) e[j] += P[k]; }); }
  return e.map(v => 10 * Math.log10(v / tot + 1e-12));
}
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let j = 0; j < len / 2; j++) {
        const a = i + j, b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci, ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
        const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
      }
    }
  }
}
function eqChain(gains, sr) {
  // low shelf for band 0, peaks for 1..5, high shelf for band 6; gains relative so the mean is 0
  const g = gains.map(v => clamp(v, -9, 9));
  return [
    new Biquad('lowshelf', 70, 0.7, g[0] - g[1] * 0.5, sr),
    new Biquad('peak', 85, 1.4, g[1], sr), new Biquad('peak', 190, 1.0, g[2], sr), new Biquad('peak', 550, 0.8, g[3], sr),
    new Biquad('peak', 2000, 0.7, g[4], sr), new Biquad('peak', 6300, 0.9, g[5], sr),
    new Biquad('highshelf', 11000, 0.7, g[6], sr),
  ];
}
function autoEq(L, R, sr, start, length) {
  const n = Math.min(length, L.length - start);
  const ex = new Float32Array(n); for (let i = 0; i < n; i++) ex[i] = (L[start + i] + R[start + i]) * 0.5;
  let gains = EQ_BANDS.map(() => 0);
  for (let it = 0; it < 3; it++) {
    const chain = eqChain(gains, sr), y = new Float32Array(ex);
    for (const f of chain) f.run(y);
    const m = bandEnergies(y, sr);
    const d = EQ_BANDS.map((b, j) => b[2] - m[j]);
    const mean = d.reduce((a, b) => a + b, 0) / d.length;
    gains = gains.map((g, j) => g + (d[j] - mean) * 0.8);
  }
  const cl = eqChain(gains, sr), cr = eqChain(gains, sr);
  for (let i = 0; i < L.length; i++) { let l = L[i], r = R[i]; for (let k = 0; k < cl.length; k++) { l = cl[k].tick(l); r = cr[k].tick(r); } L[i] = l; R[i] = r; }
  return gains;
}
