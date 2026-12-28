// FLOORFILLER • analysis for recorded tracks (the ChatGPT-made MP3s). Gives the decks the same data a
// synthesised track carries: beat grid, sections, a 3-band waveform, energy per bar and which bars have
// kick and bass. The tracks were made to a fixed tempo with beat 1 of bar 1 on the first sample, so the grid
// comes from the known BPM; only a small encoder delay at the start is trimmed.
import { ARRANGEMENTS } from './compose.js';
import { Biquad, clamp } from './dsp.js';

export function analyseTrack(t, L, R, sr) {
  const bpm = t.bpm, spb = sr * 60 / bpm, ARRANGEMENT = ARRANGEMENTS[t.arr] || ARRANGEMENTS.std;
  // trim encoder padding: the first kick is the first loud sample (look in the first 80 ms only)
  let off = 0; const look = Math.min(L.length, Math.round(sr * 0.08));
  for (let i = 0; i < look; i++) { if (Math.abs(L[i]) + Math.abs(R[i]) > 0.04) { off = Math.max(0, i - 8); break; } }
  const bars = Math.min(ARRANGEMENT.reduce((s, a) => s + a.bars, 0), Math.floor((L.length - off) / (4 * spb) + 0.02));
  const len = Math.round(bars * 4 * spb);
  const oL = new Float32Array(len), oR = new Float32Array(len);
  oL.set(L.subarray(off, Math.min(L.length, off + len))); oR.set(R.subarray(off, Math.min(R.length, off + len)));

  const sections = []; let b = 0;
  for (const s of ARRANGEMENT) { if (b >= bars) break; sections.push({ name: s.name, start: b, bars: Math.min(s.bars, bars - b) }); b += s.bars; }

  // three bands from the mono sum
  const lo1 = new Biquad('lp', 150, 0.707, 0, sr), lo2 = new Biquad('lp', 150, 0.707, 0, sr);
  const mh = new Biquad('hp', 200, 0.707, 0, sr), ml = new Biquad('lp', 3000, 0.707, 0, sr);
  const h1 = new Biquad('hp', 5000, 0.707, 0, sr), h2 = new Biquad('hp', 5000, 0.707, 0, sr);
  const hop = Math.round(sr / 100), nh = Math.ceil(len / hop);
  const fl = new Float32Array(nh), fm = new Float32Array(nh), fh = new Float32Array(nh);
  for (let h = 0; h < nh; h++) {
    let a = 0, c = 0, d = 0; const s0 = h * hop, s1 = Math.min(len, s0 + hop);
    for (let i = s0; i < s1; i++) {
      const x = (oL[i] + oR[i]) * 0.5;
      const lo = lo2.tick(lo1.tick(x)), mi = ml.tick(mh.tick(x)), hi = h2.tick(h1.tick(x));
      a += lo * lo; c += mi * mi; d += hi * hi;
    }
    const n = Math.max(1, s1 - s0);
    fl[h] = Math.sqrt(a / n); fm[h] = Math.sqrt(c / n); fh[h] = Math.sqrt(d / n);
  }
  const p98 = arr => { const s = Float32Array.from(arr).sort(); return s[Math.floor(s.length * 0.98)] || 1; };
  const kl = 235 / p98(fl), km = 235 / p98(fm), kh = 235 / p98(fh);
  const low = new Uint8Array(nh), mid = new Uint8Array(nh), high = new Uint8Array(nh);
  for (let h = 0; h < nh; h++) { low[h] = clamp(fl[h] * kl, 0, 255); mid[h] = clamp(fm[h] * km, 0, 255); high[h] = clamp(fh[h] * kh, 0, 255); }

  // per bar: loudness, kick (low band punches on the beat) and bass (low band between the beats)
  const energy = new Float32Array(bars), kickBars = new Uint8Array(bars), bassBars = new Uint8Array(bars);
  const hopsPerBeat = spb / hop, onB = new Float32Array(bars), preB = new Float32Array(bars), offB = new Float32Array(bars);
  for (let bar = 0; bar < bars; bar++) {
    let e = 0; const s0 = Math.round(bar * 4 * spb), s1 = Math.round((bar + 1) * 4 * spb);
    for (let i = s0; i < s1; i += 4) e += oL[i] * oL[i] + oR[i] * oR[i];
    energy[bar] = Math.sqrt(e / ((s1 - s0) / 2));
    let on = 0, pre = 0, offv = 0;
    for (let k = 0; k < 4; k++) {
      const h0 = Math.round((bar * 4 + k) * hopsPerBeat);
      let m = 0; for (let j = 0; j < 5; j++) m = Math.max(m, fl[h0 + j] || 0);          // punch on the beat
      let p = 0; for (let j = 2; j <= 5; j++) p += fl[h0 - j] || 0;                      // just before it
      let o = 0; const ha = Math.round(h0 + hopsPerBeat * 0.5), hb = Math.round(h0 + hopsPerBeat * 0.8);
      for (let j = ha; j < hb; j++) o += fl[j] || 0;                                     // the off-beat
      on += m; pre += p / 4; offv += o / Math.max(1, hb - ha);
    }
    onB[bar] = on / 4; preB[bar] = pre / 4; offB[bar] = offv / 4;
  }
  const onMax = p98(onB), offMax = p98(offB);
  for (let bar = 0; bar < bars; bar++) {
    kickBars[bar] = onB[bar] > onMax * 0.3 && onB[bar] > preB[bar] * 1.6 ? 1 : 0;
    // a kick's tail fills the same low band, so bass can't be told apart reliably here: take it from the
    // arrangement the track was made to (bass in Groove, Build and Drop), unless the bar is nearly silent low down
    const sec = sections.find(s => bar >= s.start && bar < s.start + s.bars);
    bassBars[bar] = sec && /Groove|Build|Drop/.test(sec.name) && offB[bar] > offMax * 0.2 ? 1 : 0;
  }
  // 2-step garage skips the kick on some beats and bars, so outside the breakdown a bar counts as having a kick
  // when one is heard within three bars of it
  const det = kickBars.slice();
  for (let bar = 0; bar < bars; bar++) {
    const sec = sections.find(s => bar >= s.start && bar < s.start + s.bars);
    if (det[bar] || !sec || sec.name === 'Breakdown') continue;
    for (let j = Math.max(0, bar - 3); j <= Math.min(bars - 1, bar + 3); j++) if (det[j]) { kickBars[bar] = 1; break; }
  }
  if (typeof process !== 'undefined' && process.env && process.env.ANA_DEBUG) console.log([...onB].map((v, i) => `${i}:${(v / onMax).toFixed(2)}/${(preB[i] / onMax).toFixed(2)}/${(offB[i] / offMax).toFixed(2)}`).join(' '));
  return { sr, L: oL, R: oR, bpm, spb, bars, beats: bars * 4, sections, wave: { hop, low, mid, high }, energy, kickBars, bassBars, offset: off };
}
