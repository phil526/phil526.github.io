// The video crowd: real-looking clubbers from short AI clips of one photo, the way the arcade does it.
// Every clip starts and ends on the same still (the plate), so any clip can follow any other at its boundary
// without a jump. The game picks the next clip from what's happening in the set (bored, groove, build, drop,
// breakdown, trainwreck, sing-along). Big moments (the drop, a trainwreck) don't wait: they cut straight away with a
// short dissolve, hidden under the strobe on a drop. Live lights, beams and the strobe are drawn on top by room.js.
import * as THREE from 'three';

// fallbacks while a mood has no clip of its own
const FALLBACK = { build: 'groove', bored: 'groove', wince: 'groove', singalong: 'drop', breakdown: 'groove', drop: 'groove', groove: 'drop', steady: 'groove' };

export class VideoCrowd {
  constructor(base, cfg) {
    this.base = base; this.cfg = cfg; this.vids = {}; this.tex = {};
    this.cur = null; this.prev = null; this.mix = 1; this.fade = 0; this.mood = 'groove';
    this.ready = false; this.lastPick = 0; this.wreckHold = 0;
    for (const name of Object.keys(cfg.clips)) this.vids[name] = null;
  }
  make(name) {
    if (this.vids[name]) return this.vids[name];
    const v = document.createElement('video');
    v.src = this.base + this.cfg.clips[name]; v.muted = true; v.defaultMuted = true; v.playsInline = true;
    v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.preload = 'auto'; v.crossOrigin = 'anonymous'; v.loop = false;
    v.addEventListener('error', () => { v.broken = true; });
    const t = new THREE.VideoTexture(v); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false;
    this.vids[name] = v; this.tex[name] = t;
    return v;
  }
  has(name) { const v = this.vids[name] || (this.cfg.clips[name] && this.make(name)); return !!v && !v.broken && v.readyState >= 2; }
  // resolves once the first clip can draw (or after a timeout: the plate still stands in)
  async start() {
    const first = this.make('groove');
    for (const n of Object.keys(this.cfg.clips)) if (n !== 'groove') setTimeout(() => this.make(n), 400);
    await new Promise(res => {
      if (first.readyState >= 2) return res();
      const done = () => { first.removeEventListener('loadeddata', done); res(); };
      first.addEventListener('loadeddata', done); setTimeout(done, 6000);
    });
    this.play('groove', true);
  }
  play(name, hard) {
    const v = this.make(name);
    if (v.broken) return;
    if (this.cur && this.cur !== name) {
      const old = this.vids[this.cur];
      if (hard) { old.pause(); this.prev = null; this.mix = 1; }
      else { this.prev = this.cur; this.mix = 0; this.fade = 0.35; }
    }
    this.cur = name; this.mood = name;
    try { v.currentTime = 0; } catch (e) { /* not seekable yet */ }
    const p = v.play(); if (p && p.catch) p.catch(() => { this.blocked = true; });
    this.ready = true;
  }
  // what the room should be doing now
  want(m) {
    if (!m.playing) return 'bored';
    if ((m.wreck || 0) > 0.8) return 'wince';
    if (m.breakdown) return 'breakdown';
    if (m.build > 0.45) return 'build';
    if (m.section === 'Drop') return (m.heat ?? 0.7) > 0.72 && (this.dropCount++ % 2) ? 'singalong' : 'drop';
    if ((m.heat ?? 0.6) < 0.32) return 'bored';
    return 'groove';
  }
  pick(name) {
    const alt = this.cfg.alt && this.cfg.alt[name];
    if (alt) { this.altI = (this.altI || 0) + 1; const a = alt[this.altI % alt.length]; if (this.has(a)) name = a; }
    let n = name, k = 0; while (!this.has(n) && k++ < 3) n = FALLBACK[n]; return this.has(n) ? n : (this.has('groove') ? 'groove' : null); }
  update(dt, m) {
    if (!this.ready) return;
    this.dropCount = this.dropCount || 0;
    const v = this.vids[this.cur];
    // dissolve out the clip we cut away from
    if (this.prev) { this.mix = Math.min(1, this.mix + dt / this.fade); if (this.mix >= 1) { this.vids[this.prev].pause(); this.prev = null; } }
    // big moments cut in straight away
    if (m.dropHit > 0.9 && this.cur !== 'drop' && this.cur !== 'singalong' && !this.dropCut) { this.dropCut = true; const n = this.pick('drop'); if (n && n !== this.cur) { this.play(n, false); this.fade = 0.12; } }
    if (m.dropHit <= 0) this.dropCut = false;
    if ((m.wreck || 0) > 1.0 && this.cur !== 'wince' && this.has('wince') && this.wreckHold <= 0) { this.play('wince', false); this.wreckHold = 10; }
    this.wreckHold -= dt;
    // otherwise: at the end of each clip, choose the next one (they all end on the plate, so the join is clean)
    if (v && (v.ended || (v.duration && v.currentTime >= v.duration - 0.06))) {
      const n = this.pick(this.want(m)) || this.cur;
      this.play(n, true);
    } else if (v && v.paused && !this.blocked && !v.ended) { const p = v.play(); if (p && p.catch) p.catch(() => { this.blocked = true; }); }
  }
  // iOS / Xbox may refuse to start video before a tap; main.js calls this from the first input
  unlock() { if (!this.blocked) return; this.blocked = false; const v = this.vids[this.cur]; if (v) v.play().catch(() => { this.blocked = true; }); }
  texture() { return this.cur && this.tex[this.cur] && this.vids[this.cur].readyState >= 2 ? this.tex[this.cur] : null; }
  prevTexture() { return this.prev ? this.tex[this.prev] : null; }
  dispose() { for (const n in this.vids) { const v = this.vids[n]; if (v) { v.pause(); v.removeAttribute('src'); v.load(); } if (this.tex[n]) this.tex[n].dispose(); } this.vids = {}; this.tex = {}; this.ready = false; }
}
