// FLOORFILLER • renders tracks off the main thread and hands back 16-bit audio plus analysis.
import { renderTrack } from './compose.js';
import { trackById } from './library.js';
import { crowdKit } from './crowdfx.js';
import { analyseTrack } from './analyse.js';

function toI16(f) {
  const o = new Int16Array(f.length);
  for (let i = 0; i < f.length; i++) { let v = f[i] * 32767 + (Math.random() - Math.random()) * 0.5; o[i] = v > 32767 ? 32767 : v < -32768 ? -32768 : v; }
  return o;
}

self.onmessage = e => {
  const d = e.data;
  if (d.t === 'render' || d.t === 'analyse') {
    const t = d.track ? { ...(trackById(d.id) || {}), ...d.track } : trackById(d.id);
    // 'analyse' = a recorded track decoded on the main thread; 'render' = synthesise it here
    const res = d.t === 'analyse' ? analyseTrack(t, d.L, d.R, d.sr) : renderTrack(t, 44100, p => self.postMessage({ t: 'progress', id: d.id, p }));
    const L = toI16(res.L), R = toI16(res.R);
    const msg = {
      t: 'done', id: d.id, sr: res.sr, L, R, bpm: res.bpm, spb: res.spb, bars: res.bars, beats: res.beats,
      sections: res.sections, wave: res.wave, energy: res.energy, kickBars: res.kickBars, bassBars: res.bassBars, length: res.L.length,
    };
    self.postMessage(msg, [L.buffer, R.buffer, res.wave.low.buffer, res.wave.mid.buffer, res.wave.high.buffer, res.energy.buffer]);
  } else if (d.t === 'crowd') {
    const kit = crowdKit(44100);
    const tr = []; for (const k in kit) tr.push(kit[k].buffer);
    self.postMessage({ t: 'crowd', kit }, tr);
  }
};
