/* Hall sound, all synthesised (no files): room tone, trains rumbling over the arch,
   cabinets playing little attract jingles around you, footsteps, and the arcade's
   PALAX menu tick and three-bell chime. */
export class HallAudio {
  constructor(muted){ this.muted = muted; this.ac = null; this.on = false; this.nextJingle = 2; this.nextTrain = 18; }
  unlock(){
    try {
      if (!this.ac) {
        const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
        this.ac = new C(); this.build();
      }
      if (this.ac.state === 'suspended') this.ac.resume();
    } catch (e) {}
  }
  setMuted(m){ this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 1, this.ac.currentTime, 0.05); }
  start(){ this.on = true; if (this.master && !this.muted) this.master.gain.setTargetAtTime(1, this.ac.currentTime, 0.2); }
  stop(){ this.on = false; if (this.master) this.master.gain.setTargetAtTime(0, this.ac.currentTime, 0.1); }
  buf(dur, fn){ const sr = this.ac.sampleRate, n = Math.ceil(dur*sr), b = this.ac.createBuffer(1, n, sr), d = b.getChannelData(0); fn(d, sr); let m = 1e-6; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) d[i] /= m; return b; }
  build(){
    const ac = this.ac;
    this.master = ac.createGain(); this.master.gain.value = this.muted || !this.on ? 0 : 1; this.master.connect(ac.destination);
    // a little room reverb made from decaying noise
    const ir = ac.createBuffer(2, ac.sampleRate*1.8, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < d.length; i++) d[i] = (Math.random()*2 - 1) * Math.pow(1 - i/d.length, 2.6); }
    this.verb = ac.createConvolver(); this.verb.buffer = ir;
    const vg = ac.createGain(); vg.gain.value = 0.35; this.verb.connect(vg).connect(this.master);
    // room tone: brown noise, low-passed
    const nb = this.buf(4, d => { let l = 0; for (let i = 0; i < d.length; i++) { l = (l + 0.02*(Math.random()*2 - 1))/1.02; d[i] = l; } });
    const src = ac.createBufferSource(); src.buffer = nb; src.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220;
    const g = ac.createGain(); g.gain.value = 0.16;
    src.connect(lp).connect(g).connect(this.master); src.start();
    this.trainBuf = nb;
    // tick and chime (the arcade's own)
    const bell = (d, sr, f, t0, tau, gain) => { const s = Math.round(t0*sr); let pc = 0, pm = 0; for (let i = s; i < d.length; i++) { const t = (i - s)/sr, env = t < 0.002 ? t/0.002 : Math.exp(-(t - 0.002)/tau); const idx = 3.5*Math.exp(-t/(tau*0.5)); const v = 0.7*Math.sin(6.2832*pc + idx*Math.sin(6.2832*pm)) + 0.5*Math.sin(6.2832*f*t) + 0.15*Math.sin(6.2832*f*2.01*t); d[i] += v*env*gain; pc += f/sr; pm += f*3.5/sr; } };
    this.tickBuf = this.buf(0.05, (d, sr) => { for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = Math.sin(6.2832*900*t)*Math.exp(-t/0.012) + (Math.random()*2 - 1)*0.3*Math.exp(-t/0.002); } });
    this.chimeBuf = this.buf(1.1, (d, sr) => { bell(d, sr, 1319, 0, 0.3, 1); bell(d, sr, 1976, 0.085, 0.34, 0.8); bell(d, sr, 2637, 0.17, 0.22, 0.3); });
    this.stepBuf = this.buf(0.12, (d, sr) => { for (let i = 0; i < d.length; i++) { const t = i/sr; d[i] = (Math.random()*2 - 1)*Math.exp(-t/0.018) + Math.sin(6.2832*90*t)*Math.exp(-t/0.03)*0.8; } });
  }
  play(b, vol, pan = 0, wet = 0.2){
    if (!this.ac || !b || this.muted) return;
    const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = b; g.gain.value = vol;
    let node = s.connect(g);
    if (this.ac.createStereoPanner) { const p = this.ac.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(this.master);
    if (wet) { const w = this.ac.createGain(); w.gain.value = wet; node.connect(w).connect(this.verb); }
    s.start();
  }
  tick(){ this.play(this.tickBuf, 0.16, 0, 0.05); }
  chime(){ this.play(this.chimeBuf, 0.28, 0, 0.3); }
  step(){ this.play(this.stepBuf, 0.05 + Math.random()*0.02, (Math.random() - 0.5)*0.2, 0.25); }
  jingle(vol, pan){
    const ac = this.ac, t0 = ac.currentTime + 0.02;
    const scales = [[0, 4, 7, 12, 16], [0, 3, 7, 10, 15], [0, 5, 7, 12, 14], [0, 2, 4, 7, 9]];
    const sc = scales[(Math.random()*scales.length)|0], base = 220*Math.pow(2, ((Math.random()*12)|0)/12);
    const out = ac.createGain(); out.gain.value = vol;
    let node = out;
    if (ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; out.connect(p); node = p; }
    node.connect(this.master); const w = ac.createGain(); w.gain.value = 0.5; node.connect(w).connect(this.verb);
    const n = 5 + ((Math.random()*6)|0), len = 0.07 + Math.random()*0.05;
    for (let k = 0; k < n; k++) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = Math.random() < 0.6 ? 'square' : 'triangle';
      o.frequency.value = base*Math.pow(2, sc[(Math.random()*sc.length)|0]/12)*(Math.random() < 0.3 ? 2 : 1);
      const t = t0 + k*len;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.12, t + 0.005); g.gain.exponentialRampToValueAtTime(0.001, t + len*0.95);
      o.connect(g).connect(out); o.start(t); o.stop(t + len);
    }
  }
  train(){
    const ac = this.ac, s = ac.createBufferSource(); s.buffer = this.trainBuf; s.loop = true;
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 120;
    const g = ac.createGain(), t = ac.currentTime;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.9, t + 2.5); g.gain.linearRampToValueAtTime(0.9, t + 4.5); g.gain.linearRampToValueAtTime(0, t + 8);
    // rhythmic clatter of wheels on joints
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 3.2; lg.gain.value = 0.35; lfo.connect(lg).connect(g.gain);
    s.connect(lp).connect(g).connect(this.master); s.start(); lfo.start(); s.stop(t + 8.2); lfo.stop(t + 8.2);
  }
  update(pos, yaw, cabinets, focus, dt){
    if (!this.ac || this.muted || !this.on) return;
    this.nextJingle -= dt; this.nextTrain -= dt;
    if (this.nextJingle <= 0) {
      this.nextJingle = 1.2 + Math.random()*2.8;
      const near = cabinets.filter(c => Math.hypot(c.screenWorld.x - pos.x, c.screenWorld.z - pos.z) < 7);
      if (near.length) {
        const c = near[(Math.random()*near.length)|0];
        const dx = c.screenWorld.x - pos.x, dz = c.screenWorld.z - pos.z, d = Math.hypot(dx, dz);
        const rx = Math.cos(yaw), rz = -Math.sin(yaw);
        const pan = Math.max(-1, Math.min(1, (dx*rx + dz*rz)/Math.max(0.5, d)));
        this.jingle(0.22/(1 + d*0.9), pan*0.8);
      }
    }
    if (this.nextTrain <= 0) { this.nextTrain = 35 + Math.random()*30; this.train(); }
  }
}
