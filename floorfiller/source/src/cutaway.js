// Camera cuts (v0.11): on a big drop the room view cuts to a filmed floor-view shot (Seedance clip of a Flow still) for a
// few seconds, the way a club video cuts to the dancefloor, then dissolves back to the view from the booth.
// It's a plain <video> laid over the room's part of the screen, under the HUD; the booth stays where it is.
export class Cutaway {
  constructor(el, base) {
    this.el = el; this.v = el.querySelector('video'); this.base = base; this.src = null; this.t = 0; this.hold = 0; this.on = false;
    const v = this.v; v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.loop = true;
  }
  prepare(url) {
    if (url === this.src) return;
    this.src = url; this.stop();
    if (url) { this.v.src = this.base + url; this.v.load(); } else this.v.removeAttribute('src');
  }
  place(r, H) { Object.assign(this.el.style, { left: r.x + 'px', top: (H - r.y - r.h) + 'px', width: r.w + 'px', height: r.h + 'px' }); }
  ready() { return !!this.src && this.v.readyState >= 2; }
  show(sec = 3.4) {
    if (!this.ready()) return false;
    const v = this.v;
    try { v.currentTime = Math.random() * Math.max(0, (v.duration || 8) - sec - 0.3); } catch (e) { /* not seekable */ }
    const p = v.play(); if (p && p.catch) p.catch(() => this.stop());
    this.hold = sec; this.on = true; this.el.classList.add('on'); this.el.hidden = false;
    return true;
  }
  stop() { this.on = false; this.hold = 0; this.el.classList.remove('on'); this.v.pause(); }
  update(dt) {
    if (!this.on) return;
    this.hold -= dt;
    if (this.hold <= 0) { this.on = false; this.el.classList.remove('on'); setTimeout(() => { if (!this.on) this.v.pause(); }, 700); }
  }
}
