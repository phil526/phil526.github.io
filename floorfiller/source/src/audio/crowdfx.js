// FLOORFILLER • crowd and booth sounds, synthesised once at start-up.
import { rng, Biquad, place, fdnReverb, TAU, mtof } from './dsp.js';
import { vox, clap } from './instruments.js';

function stereo(sec, sr) { const n = Math.round(sec * sr); return [new Float32Array(n), new Float32Array(n)]; }

function whistle(sr, r, dur) {
  const o = new Float32Array(Math.round(dur * sr)); let ph = 0;
  const f0 = 2300 + r() * 900, sweep = (r() < 0.5 ? 1 : -1) * (200 + r() * 500);
  for (let i = 0; i < o.length; i++) {
    const t = i / sr, x = t / dur;
    const f = f0 + sweep * x + 40 * Math.sin(TAU * 7 * t);
    ph += TAU * f / sr;
    const env = Math.min(1, t / 0.03) * Math.min(1, (dur - t) / 0.06);
    o[i] = (Math.sin(ph) + (r() * 2 - 1) * 0.08) * env * 0.5;
  }
  return o;
}

function applause(sr, r, L, R, at, dur, density, gain) {
  const c = clap(sr, r, { tone: 1600, tail: 0.04, layers: 1 });
  const n = Math.round(dur * density);
  for (let k = 0; k < n; k++) {
    const t = at + r() * dur * sr;
    const env = Math.sin(Math.PI * Math.min(1, (t - at) / (dur * sr)));
    place(L, R, c, t, gain * (0.3 + 0.7 * r()) * env, r() * 2 - 1);
  }
}

// A crowd roar: many voices sliding up on "woo"/"yeah", whistles, claps, then a room.
function roar(sr, seed, dur, size) {
  const r = rng(seed);
  const [L, R] = stereo(dur + 1.5, sr);
  const voices = Math.round(18 + size * 30);
  for (let v = 0; v < voices; v++) {
    const male = r() < 0.5;
    const m = (male ? 52 : 63) + r() * 9;
    const d = 0.6 + r() * (dur * 0.8);
    const s = vox(sr, r, m, d, { vowel: r() < 0.5 ? 'u' : 'o', to: r() < 0.5 ? 'a' : 'o', male, breath: 0.35, vib: 0.1, scoop: 2.2 + r() * 2, gain: 0.5 });
    place(L, R, s, r() * dur * 0.35 * sr, 0.05 + r() * 0.04, r() * 2 - 1);
  }
  for (let w = 0; w < 2 + size * 4; w++) place(L, R, whistle(sr, r, 0.25 + r() * 0.6), r() * dur * 0.6 * sr, 0.05 + r() * 0.05, r() * 2 - 1);
  applause(sr, r, L, R, 0.1 * sr, dur, 60 + size * 160, 0.05);
  // breath of the room: band-passed noise swell
  const bp = new Biquad('bp', 900, 0.6, 0, sr);
  for (let i = 0; i < L.length; i++) {
    const t = i / sr, env = Math.min(1, t / 0.35) * Math.exp(-Math.max(0, t - dur * 0.5) / (dur * 0.35));
    const nz = bp.tick(r() * 2 - 1) * env * 0.12 * (0.5 + size);
    L[i] += nz; R[i] += nz * 0.9;
  }
  const [wL, wR] = fdnReverb(L, R, sr, { size: 1.2, decay: 1.6, damp: 4000 });
  for (let i = 0; i < L.length; i++) { L[i] += wL[i] * 0.6; R[i] += wR[i] * 0.6; }
  let pk = 0; for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = 0.8 / (pk || 1); for (let i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; }
  return [L, R];
}

// Classic air horn: stacked detuned saw-ish horn notes with a pitch dip.
function airhorn(sr, r) {
  const dur = 1.25, [L, R] = stereo(dur + 0.6, sr);
  const blasts = [[0, 0.16], [0.2, 0.16], [0.4, 0.75]];
  const lp = new Biquad('lp', 3200, 0.8, 0, sr), pk = new Biquad('peak', 1200, 1.2, 6, sr);
  const parts = [mtof(70), mtof(70) * 1.007, mtof(77), mtof(77) * 0.995, mtof(82)];
  const ph = parts.map(() => r());
  const mono = new Float32Array(L.length);
  for (const [s, d] of blasts) {
    const a = Math.round(s * sr), n = Math.round(d * sr);
    for (let i = 0; i < n && a + i < mono.length; i++) {
      const t = i / sr, bend = 1 - 0.06 * Math.exp(-t / 0.03) - (t > d - 0.05 ? 0.08 * (t - (d - 0.05)) / 0.05 : 0);
      let v = 0; for (let k = 0; k < parts.length; k++) { ph[k] += parts[k] * bend / sr; v += ((ph[k] % 1) * 2 - 1); }
      const env = Math.min(1, t / 0.008) * Math.min(1, (d - t) / 0.02);
      mono[a + i] += Math.tanh(v * 0.6) * env * 0.55;
    }
  }
  for (let i = 0; i < mono.length; i++) { const v = pk.tick(lp.tick(mono[i])); L[i] = v; R[i] = v; }
  const [wL, wR] = fdnReverb(L, R, sr, { size: 1, decay: 1.2 });
  for (let i = 0; i < L.length; i++) { L[i] += wL[i] * 0.35; R[i] += wR[i] * 0.35; }
  return [L, R];
}

// Disappointed groan when the mix falls apart.
function groan(sr, seed) {
  const r = rng(seed); const [L, R] = stereo(2.2, sr);
  for (let v = 0; v < 22; v++) {
    const male = r() < 0.55, m = (male ? 50 : 60) + r() * 6;
    const s = vox(sr, r, m, 0.9 + r() * 0.6, { vowel: 'o', to: 'u', male, breath: 0.4, vib: 0, scoop: -1.5, gain: 0.5 });
    place(L, R, s, r() * 0.3 * sr, 0.05, r() * 2 - 1);
  }
  const [wL, wR] = fdnReverb(L, R, sr, { size: 1.1, decay: 1.4 });
  for (let i = 0; i < L.length; i++) { L[i] = (L[i] + wL[i] * 0.5) * 0.9; R[i] = (R[i] + wR[i] * 0.5) * 0.9; }
  return [L, R];
}

export function crowdKit(sr) {
  const out = {};
  const put = (name, [l, r]) => { out[name + 'L'] = l; out[name + 'R'] = r; };
  put('cheerS', roar(sr, 3, 2.4, 0.2));
  put('cheerM', roar(sr, 5, 3.0, 0.6));
  put('cheerL', roar(sr, 7, 3.6, 1.0));
  put('horn', airhorn(sr, rng(9)));
  put('groan', groan(sr, 11));
  return out;
}
