// Save your set (v0.12): the master out (your mix, before the room and the crowd) is recorded while you play, so the
// results screen can play it back and save it as an audio file to keep or share. Uses MediaRecorder where the browser
// has it (webm/opus in Chrome and Edge, mp4/aac in Safari); where it doesn't, the button just isn't offered.
export class SetRecorder {
  constructor(engine) { this.e = engine; this.rec = null; this.blob = null; this.url = null; }
  get supported() { return typeof MediaRecorder !== 'undefined' && !!this.e.ctx.createMediaStreamDestination; }
  start() {
    this.stop(true); this.blob = null; if (this.url) { URL.revokeObjectURL(this.url); this.url = null; }
    if (!this.supported) return;
    try {
      this.dest ||= this.e.ctx.createMediaStreamDestination();
      if (!this.tapped) { this.e.limiter.connect(this.dest); this.tapped = true; }
      const type = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported?.(t));
      this.type = type || ''; this.parts = [];
      this.rec = new MediaRecorder(this.dest.stream, type ? { mimeType: type, audioBitsPerSecond: 160000 } : undefined);
      this.rec.ondataavailable = e => { if (e.data && e.data.size) this.parts.push(e.data); };
      this.rec.start(5000); this.t0 = performance.now();
    } catch (err) { console.warn('set recorder', err); this.rec = null; }
  }
  // resolves with the recording (or null)
  stop(discard = false) {
    const r = this.rec; this.rec = null;
    if (!r || r.state === 'inactive') return Promise.resolve(null);
    return new Promise(res => {
      r.onstop = () => {
        if (discard) return res(null);
        this.blob = new Blob(this.parts, { type: (this.type || 'audio/webm').split(';')[0] });
        this.url = URL.createObjectURL(this.blob); this.secs = (performance.now() - this.t0) / 1000;
        res(this.blob);
      };
      try { r.stop(); } catch (e) { res(null); }
    });
  }
  ext() { return /mp4/.test(this.type) ? 'm4a' : /ogg/.test(this.type) ? 'ogg' : 'webm'; }
  download(name) {
    if (!this.url) return;
    const a = document.createElement('a'); a.href = this.url; a.download = `${name}.${this.ext()}`; document.body.appendChild(a); a.click(); a.remove();
  }
}
