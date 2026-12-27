// FLOORFILLER • synthesised instruments. Each returns a mono Float32Array one-shot at sample rate sr,
// or renders a pitched note. Everything is generated, no samples are shipped.
import { TAU, Biquad, SVF, polyBlep, tanhSat, mtof, clamp } from './dsp.js';

const buf = (sec, sr) => new Float32Array(Math.max(1, Math.round(sec * sr)));

// ---------- drums ----------
export function kick(sr, r, { tune = 50, punch = 1, decay = 0.42, click = 0.6, drive = 1.6, boom = 1 } = {}) {
  const out = buf(decay * 1.6 + 0.05, sr);
  let ph = 0;
  const hp = new Biquad('hp', 28, 0.7, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    // two-stage pitch envelope: very fast snap then body glide
    const f = tune * (1 + 3.2 * punch * Math.exp(-t / 0.0065) + 0.65 * Math.exp(-t / 0.045));
    ph += TAU * f / sr;
    const body = Math.sin(ph) * Math.exp(-Math.pow(t / decay, 1.6)) * boom;
    out[i] = body;
  }
  // click: short band-passed noise + a 2.5 kHz blip
  const cl = new Biquad('bp', 3200, 0.9, 0, sr);
  const n = Math.round(0.006 * sr);
  for (let i = 0; i < n; i++) {
    const t = i / sr, e = Math.exp(-t / 0.0012);
    out[i] += (cl.tick((r() * 2 - 1)) * 1.4 + Math.sin(TAU * 2500 * t) * 0.25) * e * click;
  }
  for (let i = 0; i < out.length; i++) out[i] = tanhSat(hp.tick(out[i]), drive) * 0.95;
  return out;
}

export function clap(sr, r, { tone = 1150, width = 1, tail = 0.22, layers = 4 } = {}) {
  const out = buf(tail + 0.08, sr);
  const bp = new Biquad('bp', tone, 1.3, 0, sr), hp = new Biquad('hp', 600, 0.7, 0, sr);
  const offs = [0, 0.0105, 0.0205, 0.031].slice(0, layers);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr; let e = 0;
    for (let k = 0; k < offs.length - 1; k++) { const d = t - offs[k]; if (d >= 0 && d < 0.011) e = Math.max(e, Math.exp(-d / 0.0026)); }
    const d = t - offs[offs.length - 1]; if (d >= 0) e = Math.max(e, Math.exp(-d / (tail * 0.32)));
    out[i] = hp.tick(bp.tick(r() * 2 - 1)) * e * 2.6;
  }
  return out;
}

export function snare(sr, r, { tone = 190, snap = 1, decay = 0.17 } = {}) {
  const out = buf(decay + 0.1, sr);
  const hp = new Biquad('hp', 1500, 0.7, 0, sr); let p1 = 0, p2 = 0;
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    p1 += TAU * tone * (1 + 0.5 * Math.exp(-t / 0.01)) / sr; p2 += TAU * tone * 1.62 / sr;
    const body = (Math.sin(p1) * 0.7 + Math.sin(p2) * 0.35) * Math.exp(-t / 0.05);
    const nz = hp.tick(r() * 2 - 1) * Math.exp(-t / (decay * 0.45)) * snap;
    out[i] = (body + nz * 1.1) * 0.8;
  }
  return out;
}

export function rim(sr, r, { tone = 1700 } = {}) {
  const out = buf(0.07, sr);
  const bp = new Biquad('bp', tone, 3, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr, e = Math.exp(-t / 0.009);
    out[i] = (bp.tick(r() * 2 - 1) * 1.5 + Math.sin(TAU * 520 * t) * 0.6 + Math.sin(TAU * tone * t) * 0.4) * e;
  }
  return out;
}

const HAT_F = [205.3, 304.4, 369.6, 522.7, 540, 800];
export function hat(sr, r, { decay = 0.045, open = false, tone = 8000, metal = 0.55 } = {}) {
  const d = open ? decay * 5.5 : decay;
  const out = buf(d * 3 + 0.02, sr);
  const hp = new Biquad('hp', tone, 0.8, 0, sr), hp2 = new Biquad('hp', tone * 0.8, 0.6, 0, sr), pk = new Biquad('peak', tone * 1.35, 1.2, 5, sr);
  const ph = HAT_F.map(() => r());
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    let m = 0; for (let k = 0; k < 6; k++) { ph[k] += HAT_F[k] * 1.7 / sr; m += (ph[k] % 1) < 0.5 ? 1 : -1; }
    const s = m / 6 * metal + (r() * 2 - 1) * (1 - metal);
    const e = Math.exp(-t / d) * (1 - Math.exp(-t / 0.0004));
    out[i] = pk.tick(hp2.tick(hp.tick(s))) * e * 1.4;
  }
  return out;
}

export function shaker(sr, r, { decay = 0.06, tone = 6500, attack = 0.012 } = {}) {
  const out = buf(decay * 3 + attack, sr);
  const bp = new Biquad('bp', tone, 1.1, 0, sr), hp = new Biquad('hp', 3500, 0.7, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const e = t < attack ? Math.pow(t / attack, 2) : Math.exp(-(t - attack) / decay);
    // granular grit: beads hitting the shell
    const g = r() < 0.35 ? 1 : 0.35;
    out[i] = hp.tick(bp.tick(r() * 2 - 1)) * e * g * 1.6;
  }
  return out;
}

// Hand drums by modal synthesis: membrane modes with a pitch drop and a slap transient.
export function handDrum(sr, r, { f = 220, decay = 0.28, slap = 0.3, modes = [1, 1.59, 2.14, 2.3], amps = [1, 0.35, 0.22, 0.12], bend = 0.06, muted = false } = {}) {
  const d = muted ? decay * 0.28 : decay;
  const out = buf(d * 4 + 0.02, sr);
  const ph = modes.map(() => r() * TAU);
  const nbp = new Biquad('bp', f * 4.5, 0.8, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const pf = 1 + bend * Math.exp(-t / 0.03);
    let s = 0;
    for (let k = 0; k < modes.length; k++) {
      ph[k] += TAU * f * modes[k] * pf / sr;
      s += Math.sin(ph[k]) * amps[k] * Math.exp(-t / (d / (1 + k * 0.9)));
    }
    const nz = nbp.tick(r() * 2 - 1) * Math.exp(-t / 0.006) * slap * 3;
    out[i] = (s + nz) * (1 - Math.exp(-t / 0.0006));
  }
  return out;
}

export function tom(sr, r, { f = 110, decay = 0.45, bend = 0.35 } = {}) {
  return handDrum(sr, r, { f, decay, slap: 0.12, modes: [1, 1.5, 1.98], amps: [1, 0.3, 0.12], bend });
}

export function cowbell(sr, r, { f = 560 } = {}) {
  const out = buf(0.35, sr); let a = 0, b = 0;
  const bp = new Biquad('bp', f * 1.3, 1.6, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr; a += f / sr; b += f * 1.48 / sr;
    const s = ((a % 1) < 0.5 ? 1 : -1) + ((b % 1) < 0.5 ? 1 : -1);
    out[i] = bp.tick(s) * (Math.exp(-t / 0.018) * 0.6 + Math.exp(-t / 0.11) * 0.4) * 0.9;
  }
  return out;
}

export function clave(sr, r, { f = 2500 } = {}) {
  const out = buf(0.08, sr);
  for (let i = 0; i < out.length; i++) { const t = i / sr; out[i] = Math.sin(TAU * f * t) * Math.exp(-t / 0.012) * 0.8; }
  return out;
}

export function woodblock(sr, r, { f = 900 } = {}) {
  const out = buf(0.1, sr);
  for (let i = 0; i < out.length; i++) { const t = i / sr; out[i] = (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2.7 * t) * Math.exp(-t / 0.006)) * Math.exp(-t / 0.02) * 0.8; }
  return out;
}

export function cymbal(sr, r, { decay = 1.8, tone = 5000 } = {}) {
  const out = buf(decay * 2.2, sr);
  const hp = new Biquad('hp', tone, 0.6, 0, sr), pk = new Biquad('peak', 9000, 0.8, 4, sr);
  const ph = HAT_F.map(() => r());
  for (let i = 0; i < out.length; i++) {
    const t = i / sr; let m = 0;
    for (let k = 0; k < 6; k++) { ph[k] += HAT_F[k] * 3.1 / sr; m += (ph[k] % 1) < 0.5 ? 1 : -1; }
    const s = (m / 6) * 0.45 + (r() * 2 - 1) * 0.55;
    out[i] = pk.tick(hp.tick(s)) * Math.exp(-t / (decay * 0.5)) * (1 - Math.exp(-t / 0.001)) * 0.9;
  }
  return out;
}

// ---------- FX ----------
export function riser(sr, r, sec, { from = 300, to = 9000, q = 0.6 } = {}) {
  const out = buf(sec, sr); const f = new SVF(sr);
  for (let i = 0; i < out.length; i++) {
    const x = i / out.length;
    f.setFreq(from * Math.pow(to / from, x * x), q);
    f.tick(r() * 2 - 1);
    out[i] = f.bp * (0.15 + 0.85 * x * x) * 1.3;
  }
  return out;
}

export function downlifter(sr, r, sec) {
  const out = buf(sec, sr); const f = new SVF(sr);
  for (let i = 0; i < out.length; i++) {
    const x = i / out.length;
    f.setFreq(8000 * Math.pow(200 / 8000, Math.sqrt(x)), 0.5);
    f.tick(r() * 2 - 1);
    out[i] = f.bp * Math.pow(1 - x, 1.5) * 1.2;
  }
  return out;
}

export function impact(sr, r) {
  const out = buf(2.2, sr); let ph = 0;
  const lp = new Biquad('lp', 1800, 0.7, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    ph += TAU * (38 + 60 * Math.exp(-t / 0.08)) / sr;
    out[i] = Math.sin(ph) * Math.exp(-t / 0.7) * 0.9 + lp.tick(r() * 2 - 1) * Math.exp(-t / 0.25) * 0.35;
  }
  return out;
}

// ---------- pitched voices (render into a mono buffer for a given duration) ----------

// Sub bass with optional glide from a previous note; slight 2nd harmonic for small speakers.
export function subNote(sr, midi, dur, { from = null, glide = 0.05, harm = 0.18, attack = 0.004, release = 0.03, drive = 1.2 } = {}) {
  const out = buf(dur + release, sr); let ph = 0;
  const f1 = mtof(midi), f0 = from != null ? mtof(from) : f1;
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const f = from != null && t < glide ? f0 * Math.pow(f1 / f0, t / glide) : f1;
    ph += TAU * f / sr;
    const env = Math.min(1, t / attack) * (t < dur ? 1 : Math.exp(-(t - dur) / (release * 0.3)));
    out[i] = tanhSat(Math.sin(ph) + harm * Math.sin(2 * ph), drive) * env;
  }
  return out;
}

// Organ bass in the style of 90s garage (additive partials with a fast percussive decay).
export function organBass(sr, midi, dur, { from = null, glide = 0.04 } = {}) {
  const out = buf(dur + 0.04, sr); let ph = 0;
  const f1 = mtof(midi), f0 = from != null ? mtof(from) : f1;
  const lp = new Biquad('lp', 2400, 0.7, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const f = from != null && t < glide ? f0 * Math.pow(f1 / f0, t / glide) : f1;
    ph += TAU * f / sr;
    const perc = Math.exp(-t / 0.09);
    const s = Math.sin(ph) * 1.0 + Math.sin(2 * ph) * (0.25 + 0.55 * perc) + Math.sin(3 * ph) * 0.45 * perc + Math.sin(4 * ph) * 0.3 * perc + Math.sin(6 * ph) * 0.12 * perc;
    const env = Math.min(1, t / 0.003) * (t < dur ? 0.82 + 0.18 * Math.exp(-t / 0.15) : Math.exp(-(t - dur) / 0.012));
    out[i] = lp.tick(tanhSat(s * 0.62, 1.5)) * env;
  }
  return out;
}

// Reese: detuned saws through a moving low-pass. lfoRate in Hz, sweep 0..1
export function reese(sr, r, midi, dur, { detune = 0.12, cutoff = 700, res = 0.35, lfoRate = 0.5, lfoDepth = 0.6, from = null, glide = 0.06, sub = 0.6 } = {}) {
  const out = buf(dur + 0.05, sr);
  const f1 = mtof(midi), f0 = from != null ? mtof(from) : f1;
  const ph = [r(), r(), r(), r()]; let sp = 0;
  const det = [-detune, -detune * 0.33, detune * 0.31, detune];
  const flt = new SVF(sr); const flt2 = new SVF(sr);
  const lfo0 = r() * TAU;
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    const f = from != null && t < glide ? f0 * Math.pow(f1 / f0, t / glide) : f1;
    let s = 0;
    for (let k = 0; k < 4; k++) {
      const fk = f * Math.pow(2, det[k] / 12), dt = fk / sr;
      ph[k] += dt; if (ph[k] >= 1) ph[k] -= 1;
      s += (2 * ph[k] - 1) - polyBlep(ph[k], dt);
    }
    sp += TAU * f / sr;
    const lfo = 0.5 + 0.5 * Math.sin(lfo0 + TAU * lfoRate * t);
    if ((i & 15) === 0) { const c = cutoff * Math.pow(2, (lfo - 0.5) * 2 * lfoDepth * 2); flt.setFreq(c, res); flt2.setFreq(c * 1.02, res * 0.5); }
    const y = flt2.tick(flt.tick(s * 0.25));
    const env = Math.min(1, t / 0.006) * (t < dur ? 1 : Math.exp(-(t - dur) / 0.015));
    out[i] = (tanhSat(y * 1.6, 1.8) * 0.75 + Math.sin(sp) * sub) * env;
  }
  return out;
}

// Plucky square bass for tribal / deep grooves
export function pluckBass(sr, r, midi, dur, { cutoff = 900, env = 2400, decay = 0.12, res = 0.45 } = {}) {
  const out = buf(dur + 0.05, sr); const f = mtof(midi), dt = f / sr;
  let p = r(); let sp = 0; const flt = new SVF(sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr;
    p += dt; if (p >= 1) p -= 1;
    let sq = (p < 0.5 ? 1 : -1) + polyBlep(p, dt) - polyBlep((p + 0.5) % 1, dt);
    sp += TAU * f / sr;
    if ((i & 7) === 0) flt.setFreq(cutoff + env * Math.exp(-t / decay), res);
    const y = flt.tick(sq * 0.4);
    const amp = Math.min(1, t / 0.003) * (t < dur ? 1 : Math.exp(-(t - dur) / 0.01));
    out[i] = (tanhSat(y * 1.3, 1.4) * 0.7 + Math.sin(sp) * 0.55) * amp;
  }
  return out;
}

// Additive organ / electric-piano chord stab (garage M1-style organ, or rounder keys)
export function organStab(sr, r, notes, dur, { bright = 1, perc = 0.12, kind = 'organ' } = {}) {
  const out = buf(dur + 0.25, sr);
  const parts = kind === 'organ'
    ? [[0.5, 0.35], [1, 1], [2, 0.6], [3, 0.42], [4, 0.28], [6, 0.12], [8, 0.08]]
    : [[1, 1], [2, 0.45], [3, 0.16], [4, 0.1], [7.02, 0.05]];
  const lp = new Biquad('lp', 2600 * bright, 0.6, 0, sr), hp = new Biquad('hp', 160, 0.7, 0, sr);
  const phs = notes.map(() => parts.map(() => r() * TAU));
  for (let i = 0; i < out.length; i++) {
    const t = i / sr; let s = 0;
    for (let n = 0; n < notes.length; n++) {
      const f = mtof(notes[n]);
      for (let k = 0; k < parts.length; k++) {
        const pf = f * parts[k][0]; if (pf > sr * 0.45) continue;
        phs[n][k] += TAU * pf / sr;
        const dec = kind === 'organ' ? (k > 2 ? Math.exp(-t / perc) * 0.7 + 0.3 : 1) : Math.exp(-t / (0.6 / (1 + k)));
        s += Math.sin(phs[n][k]) * parts[k][1] * dec;
      }
    }
    const env = Math.min(1, t / 0.002) * (t < dur ? (kind === 'organ' ? 1 : Math.exp(-t / 0.5)) : Math.exp(-(t - dur) / 0.04));
    out[i] = hp.tick(lp.tick(tanhSat(s / (notes.length * 1.6), 1.3))) * env;
  }
  return out;
}

// Supersaw pad, stereo; returns [L, R]
export function pad(sr, r, notes, dur, { attack = 0.6, release = 1.2, cutoff = 1800, voices = 5, detune = 0.18, res = 0.2, motion = 0.15 } = {}) {
  const len = Math.round((dur + release) * sr);
  const L = new Float32Array(len), R = new Float32Array(len);
  const fl = new SVF(sr), fr = new SVF(sr);
  const osc = [];
  for (const n of notes) for (let v = 0; v < voices; v++) {
    const d = (v / (voices - 1) - 0.5) * 2 * detune;
    osc.push({ f: mtof(n) * Math.pow(2, d / 12), p: r(), pan: (v / (voices - 1)) * 2 - 1 });
  }
  const norm = 1 / Math.sqrt(osc.length);
  for (let i = 0; i < len; i++) {
    const t = i / sr; let l = 0, rr = 0;
    for (const o of osc) {
      const dt = o.f / sr; o.p += dt; if (o.p >= 1) o.p -= 1;
      const s = (2 * o.p - 1) - polyBlep(o.p, dt);
      l += s * (1 - o.pan) * 0.5; rr += s * (1 + o.pan) * 0.5;
    }
    if ((i & 31) === 0) { const c = cutoff * (1 + motion * Math.sin(TAU * 0.11 * t)); fl.setFreq(c, res); fr.setFreq(c * 1.01, res); }
    const env = Math.min(1, t / attack) * (t < dur ? 1 : Math.exp(-(t - dur) / (release * 0.35)));
    L[i] = fl.tick(l * norm) * env * 0.9; R[i] = fr.tick(rr * norm) * env * 0.9;
  }
  return [L, R];
}

// Bright filtered saw stab (tribal / peak time)
export function sawStab(sr, r, notes, dur, { cutoff = 2400, env = 3000, decay = 0.14, res = 0.4 } = {}) {
  const out = buf(dur + 0.12, sr); const flt = new SVF(sr);
  const osc = []; for (const n of notes) for (const d of [-0.08, 0.08]) osc.push({ f: mtof(n) * Math.pow(2, d / 12), p: r() });
  for (let i = 0; i < out.length; i++) {
    const t = i / sr; let s = 0;
    for (const o of osc) { const dt = o.f / sr; o.p += dt; if (o.p >= 1) o.p -= 1; s += (2 * o.p - 1) - polyBlep(o.p, dt); }
    if ((i & 7) === 0) flt.setFreq(cutoff + env * Math.exp(-t / decay), res);
    const amp = Math.min(1, t / 0.002) * (t < dur ? Math.exp(-t / (dur * 1.5)) : Math.exp(-(t - dur) / 0.03));
    out[i] = flt.tick(s / osc.length) * amp * 1.4;
  }
  return out;
}

// ---------- voice: formant synthesis for vocal chops and chants ----------
const VOWELS = { // F1..F4 Hz, bandwidths, relative amps (female-ish base, scaled for male)
  a: [[800, 80, 1], [1150, 90, 0.63], [2900, 120, 0.1], [3900, 130, 0.015]],
  e: [[400, 60, 1], [1600, 80, 0.32], [2700, 120, 0.25], [3300, 150, 0.1]],
  i: [[330, 50, 1], [2200, 100, 0.18], [3000, 120, 0.12], [3800, 140, 0.05]],
  o: [[450, 70, 1], [800, 80, 0.35], [2830, 100, 0.06], [3500, 130, 0.03]],
  u: [[325, 50, 1], [700, 60, 0.25], [2530, 170, 0.04], [3500, 180, 0.01]],
  ey: [[530, 70, 1], [1850, 90, 0.4], [2500, 120, 0.2], [3500, 130, 0.08]],
};
export function vox(sr, r, midi, dur, { vowel = 'a', to = null, male = false, breath = 0.08, vib = 0.35, scoop = 0.6, consonant = null, gain = 1 } = {}) {
  const out = buf(dur + 0.12, sr);
  const shift = male ? 0.86 : 1.06;
  const fa = VOWELS[vowel] || VOWELS.a, fb = VOWELS[to || vowel] || fa;
  const bands = fa.map(() => new Biquad('bp', 500, 5, 0, sr));
  const f0 = mtof(midi); let ph = r();
  const vibPh = r() * TAU;
  const lpG = new Biquad('lp', male ? 2200 : 3200, 0.7, 0, sr);
  for (let i = 0; i < out.length; i++) {
    const t = i / sr, x = clamp(t / Math.max(0.05, dur), 0, 1);
    const scoopAmt = Math.exp(-t / 0.05) * scoop; // pitch comes up into the note
    const vibAmt = vib * clamp((t - 0.12) / 0.2, 0, 1);
    const f = f0 * Math.pow(2, (-scoopAmt * 1.2 + vibAmt * 0.25 * Math.sin(vibPh + TAU * 5.4 * t)) / 12);
    const dt = f / sr; ph += dt; if (ph >= 1) ph -= 1;
    // glottal pulse approx: saw with soft knee, then tilt
    let g = (2 * ph - 1) - polyBlep(ph, dt);
    g = lpG.tick(g);
    const src = g + (r() * 2 - 1) * breath * (1 + 2 * Math.exp(-t / 0.03));
    if ((i & 63) === 0) for (let k = 0; k < bands.length; k++) {
      const F = (fa[k][0] + (fb[k][0] - fa[k][0]) * x) * shift, B = fa[k][1] * (male ? 1 : 1.15);
      bands[k].set('bp', F, F / B, 0);
    }
    let s = 0; for (let k = 0; k < bands.length; k++) s += bands[k].tick(src) * (fa[k][2] + (fb[k][2] - fa[k][2]) * x);
    const env = Math.min(1, t / 0.012) * (t < dur ? 1 : Math.exp(-(t - dur) / 0.03));
    out[i] = s * env * 3.2 * gain;
  }
  if (consonant === 'h' || consonant === 'ch') { // breathy onset
    const n = Math.round(0.06 * sr), hp = new Biquad('hp', consonant === 'ch' ? 3000 : 1200, 0.7, 0, sr);
    for (let i = 0; i < n; i++) out[i] += hp.tick(r() * 2 - 1) * Math.exp(-i / (0.02 * sr)) * 0.35 * gain;
  }
  return out;
}
