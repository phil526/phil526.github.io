// Track cache: renders tracks in workers (two at once), keeps the analysis forever and the audio until a deck
// takes it. Audio is big (about 34 MB a track), so only what a deck needs next is kept.
import { TRACKS, trackById } from './audio/library.js';

export class TrackStore {
  constructor() {
    this.workers = []; this.queue = []; this.busy = new Map(); this.audio = new Map(); this.meta = new Map(); this.wait = new Map(); this.progress = new Map();
    const n = Math.min(2, Math.max(1, (navigator.hardwareConcurrency || 2) - 1));
    for (let i = 0; i < n; i++) this.workers.push(this.mkWorker());
    this.crowdKit = null;
  }
  mkWorker() {
    const w = new Worker(new URL('./audio/render-worker.js', import.meta.url), { type: 'module' });
    w.onmessage = e => this.msg(w, e.data);
    w.onerror = e => { console.error('render worker', e.message || e); this.onError?.(e.message || 'worker failed'); };
    w.idle = true; return w;
  }
  msg(w, d) {
    if (d.t === 'progress') { this.progress.set(d.id, d.p); return; }
    if (d.t === 'crowd') { this.crowdKit = d.kit; w.idle = true; this.pump(); this.crowdWait?.(d.kit); return; }
    if (d.t === 'done') {
      w.idle = true; this.busy.delete(d.id); this.progress.set(d.id, 1);
      const meta = { id: d.id, sr: d.sr, bpm: d.bpm, spb: d.spb, bars: d.bars, beats: d.beats, sections: d.sections, wave: d.wave, energy: d.energy, kickBars: d.kickBars, bassBars: d.bassBars, length: d.length, track: trackById(d.id) };
      // normalise bar energy to 0..1 for the crowd model
      let mx = 0; for (const v of d.energy) mx = Math.max(mx, v);
      meta.energyN = Float32Array.from(d.energy, v => v / (mx || 1));
      this.meta.set(d.id, meta);
      this.audio.set(d.id, { L: d.L, R: d.R });
      for (const cb of this.wait.get(d.id) || []) cb(meta);
      this.wait.delete(d.id);
      this.pump();
    }
  }
  pump() {
    for (const w of this.workers) {
      if (!w.idle) continue;
      if (this.wantCrowd) { this.wantCrowd = false; w.idle = false; w.postMessage({ t: 'crowd' }); continue; }
      const id = this.queue.shift(); if (!id) return;
      if (this.audio.has(id) || this.busy.has(id)) { continue; }
      w.idle = false; this.busy.set(id, w); this.progress.set(id, 0);
      w.postMessage({ t: 'render', id });
    }
  }
  loadCrowd() { return new Promise(res => { this.crowdWait = res; this.wantCrowd = true; this.pump(); }); }
  ready(id) { return this.audio.has(id); }
  // ask for a track; resolves with its analysis once the audio is ready
  request(id, urgent = false) {
    return new Promise(res => {
      if (this.audio.has(id)) { res(this.meta.get(id)); return; }
      if (!this.wait.has(id)) this.wait.set(id, []);
      this.wait.get(id).push(res);
      if (!this.busy.has(id) && !this.queue.includes(id)) { urgent ? this.queue.unshift(id) : this.queue.push(id); }
      else if (urgent) { const i = this.queue.indexOf(id); if (i > 0) { this.queue.splice(i, 1); this.queue.unshift(id); } }
      this.pump();
    });
  }
  // hand the audio to a deck (it moves there; we keep the analysis)
  take(id) { const a = this.audio.get(id); this.audio.delete(id); return a; }
  // keep memory down: only these may stay rendered
  trim(keep) { for (const id of [...this.audio.keys()]) if (!keep.includes(id)) this.audio.delete(id); this.queue = this.queue.filter(id => keep.includes(id)); }
}
export { TRACKS, trackById };
