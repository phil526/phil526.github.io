// FLOORFILLER • the audio side of the booth: two players, a four-band club mixer, beat FX, headphones,
// the room's acoustics and the crowd. All state the game reads (levels, phase, tempo) comes from here.
import workletUrl from './deck-worklet.js?url';
import { TRACKS } from './library.js';

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const eqGain = v => v < 0.5 ? (v < 0.02 ? 0 : Math.pow(v / 0.5, 2.2)) : Math.pow(10, ((v - 0.5) / 0.5) * 6 / 20);

function lr4(ctx, type, f) { // Linkwitz-Riley 4th order = two Butterworth biquads
  const a = ctx.createBiquadFilter(), b = ctx.createBiquadFilter();
  a.type = b.type = type; a.frequency.value = b.frequency.value = f; a.Q.value = b.Q.value = Math.SQRT1_2;
  a.connect(b); return { input: a, output: b };
}

// Impulse responses for each venue, generated so nothing has to download.
function makeIR(ctx, { seconds, decay, pre = 0.01, bright = 0.6, early = [] }) {
  const sr = ctx.sampleRate, n = Math.round(seconds * sr), ir = ctx.createBuffer(2, n, sr);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c); let lp = 0;
    for (let i = Math.round(pre * sr); i < n; i++) {
      const t = i / sr, env = Math.pow(10, (-3 * t) / decay);
      const w = Math.random() * 2 - 1; lp = lp + (w - lp) * (bright * Math.exp(-t * 2.5) + 0.05);
      d[i] = lp * env;
    }
    for (const [t, g] of early) { const i = Math.round((t + (c ? 0.0013 : 0)) * sr); if (i < n) d[i] += g * (c ? 0.9 : 1); }
  }
  return ir;
}

export const VENUE_ACOUSTICS = {
  small: { ir: { seconds: 1.0, decay: 0.55, bright: 0.5, early: [[0.011, 0.5], [0.019, 0.35], [0.027, 0.25]] }, wet: 0.13, slap: 0 },
  main: { ir: { seconds: 2.2, decay: 1.25, bright: 0.55, early: [[0.021, 0.45], [0.037, 0.3], [0.052, 0.22]] }, wet: 0.16, slap: 0 },
  festival: { ir: { seconds: 1.4, decay: 0.7, bright: 0.35, early: [] }, wet: 0.06, slap: 0.12 },
};

export class Deck {
  constructor(engine, idx) {
    this.e = engine; this.idx = idx; this.name = 'AB'[idx];
    this.node = new AudioWorkletNode(engine.ctx, 'ff-deck', { numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [2] });
    this.node.port.onmessage = m => { this.rep = m.data; };
    this.rep = { pos: 0, vel: 0, t: 0, playing: false };
    this.track = null; this.data = null;
    this.playing = false; this.cue = 0; this.cueHeld = false;
    this.pitch = 0; this.range = 0.08; this.bend = 0;
    this.hot = [null, null, null, null, null, null, null, null];
    this.loop = { on: false, beats: 4, a: 0, b: 0 };
    this.sync = false; this.scratching = false;
    this.loading = 0;
  }
  get loaded() { return !!this.data; }
  load(track, data) {
    this.track = track; this.data = data;
    this.node.port.postMessage({ t: 'load', L: data.L, R: data.R, sr: data.sr }, [data.L.buffer, data.R.buffer]);
    data.L = data.R = null; // now owned by the player
    this.playing = false; this.cue = 0; this.hot = [null, null, null, null, null, null, null, null]; this.loop.on = false;
    this.pitch = 0; this.sendRate(); this.rep = { pos: 0, vel: 0, t: this.e.ctx.currentTime, playing: false };
    this.sync = false;
  }
  // position in source samples, extrapolated to "now"
  pos(now = this.e.ctx.currentTime) {
    const r = this.rep; if (!this.data) return 0;
    const dt = clamp(now - r.t, -0.05, 0.5);
    return r.pos + r.vel * this.data.sr * dt;
  }
  heardPos() { return this.pos(this.e.ctx.currentTime - this.e.latency); }
  beat(p = this.pos()) { return this.data ? p / this.data.spb : 0; }
  bpm() { return this.data ? this.data.bpm * (1 + this.pitch) : 0; }
  secLeft() { return this.data ? (this.data.length - this.pos()) / this.data.sr / Math.max(0.01, 1 + this.pitch) : 0; }
  sendRate() { this.node.port.postMessage({ t: 'rate', v: 1 + this.pitch }); }
  setPitch(p) { this.pitch = clamp(p, -this.range, this.range); this.sendRate(); }
  nudge(b) { this.bend = b; this.node.port.postMessage({ t: 'bend', v: b }); }
  seek(p) { this.node.port.postMessage({ t: 'seek', pos: p }); this.rep = { ...this.rep, pos: p, t: this.e.ctx.currentTime }; }
  play() { if (!this.data) return; this.playing = true; this.node.port.postMessage({ t: 'play', on: true }); }
  pause() { this.playing = false; this.node.port.postMessage({ t: 'play', on: false }); }
  toggle() { this.playing ? this.pause() : this.play(); }
  // CDJ-style cue: paused -> set cue here (snapped to the beat) and hold to preview; playing -> back to cue and stop
  cueDown() {
    if (!this.data) return;
    if (this.playing && !this.cueHeld) { this.pause(); this.seek(this.cue); return; }
    if (!this.playing) {
      const p = this.pos();
      if (Math.abs(p - this.cue) > 64) this.cue = this.snap(p);
      this.seek(this.cue); this.cueHeld = true; this.play();
    }
  }
  cueUp() { if (this.cueHeld) { this.cueHeld = false; if (!this.e.cueLatch[this.idx]) { this.pause(); this.seek(this.cue); } else this.e.cueLatch[this.idx] = false; } }
  snap(p) { const s = this.data.spb; return Math.round(p / s) * s; }
  hotCue(i, set = false) {
    if (!this.data) return;
    if (this.hot[i] == null || set) { this.hot[i] = this.snap(this.pos()); return 'set'; }
    this.seek(this.hot[i]); if (!this.playing) this.play(); return 'jump';
  }
  setLoop(beats) {
    if (!this.data) return;
    if (this.loop.on && this.loop.beats === beats) { this.exitLoop(); return; }
    const s = this.data.spb, p = this.pos();
    const a = Math.floor(p / s) * s; // start on the beat we are in
    this.loop = { on: true, beats, a, b: a + beats * s };
    this.node.port.postMessage({ t: 'loop', on: true, a, b: a + beats * s });
  }
  resizeLoop(k) { if (!this.loop.on) return; const nb = clamp(this.loop.beats * k, 0.25, 32); this.loop.beats = nb; this.loop.b = this.loop.a + nb * this.data.spb; this.node.port.postMessage({ t: 'loop', on: true, a: this.loop.a, b: this.loop.b }); }
  exitLoop() { this.loop.on = false; this.node.port.postMessage({ t: 'loop', on: false }); }
  beatJump(beats) { if (this.data) this.seek(Math.max(0, this.pos() + beats * this.data.spb)); }
  scratchStart() { this.scratching = true; this.node.port.postMessage({ t: 'scratch', on: true }); }
  scratchVel(v) { this.node.port.postMessage({ t: 'scratchVel', v }); }
  setMotor(vinyl) { this.vinyl = vinyl; this.node.port.postMessage({ t: 'motor', vinyl }); }
  scratchEnd() { this.scratching = false; this.node.port.postMessage({ t: 'scratch', on: false }); }
  // match tempo and line the beat (and the bar) up with the other player
  syncTo(o, bar = true) {
    if (!this.data || !o.data) return false;
    // just started and the player hasn't reported its position yet: try again in a moment
    if ((this.playing && !this.rep.playing) || (o.playing && !o.rep.playing)) { setTimeout(() => this.syncTo(o, bar), 60); return true; }
    const want = o.bpm() / this.data.bpm - 1;
    if (Math.abs(want) > this.range) { this.range = Math.abs(want) > 0.16 ? 0.5 : 0.16; }
    this.setPitch(want);
    const unit = bar ? 4 : 1;
    const mb = o.beat(), my = this.beat();
    const mf = ((mb % unit) + unit) % unit, yf = ((my % unit) + unit) % unit;
    let d = mf - yf; if (d > unit / 2) d -= unit; if (d < -unit / 2) d += unit;
    this.seek(Math.max(0, this.pos() + d * this.data.spb));
    return true;
  }
}

export class Engine {
  async init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AC({ latencyHint: 'interactive' });
    await this.ctx.audioWorklet.addModule(workletUrl);
    const c = this.ctx;
    this.latency = (c.outputLatency || 0) + (c.baseLatency || 0);
    this.cueLatch = [false, false];
    // ---- master section ----
    this.masterIn = c.createGain();
    this.master = c.createGain(); this.master.gain.value = 0.9;
    this.limiter = c.createDynamicsCompressor();
    Object.assign(this.limiter, {}); this.limiter.threshold.value = -4; this.limiter.knee.value = 3; this.limiter.ratio.value = 14; this.limiter.attack.value = 0.002; this.limiter.release.value = 0.12;
    this.masterIn.connect(this.master); this.master.connect(this.limiter);
    // room: dry + convolver + optional slapback (festival delay towers)
    this.roomIn = c.createGain(); this.limiter.connect(this.roomIn);
    this.dry = c.createGain(); this.wet = c.createGain(); this.conv = c.createConvolver();
    this.slap = c.createDelay(0.5); this.slapG = c.createGain(); this.slapLP = c.createBiquadFilter(); this.slapLP.type = 'lowpass'; this.slapLP.frequency.value = 2500;
    this.roomIn.connect(this.dry); this.roomIn.connect(this.conv); this.conv.connect(this.wet);
    this.roomIn.connect(this.slap); this.slap.connect(this.slapLP); this.slapLP.connect(this.slapG);
    this.speakers = c.createGain();
    this.dry.connect(this.speakers); this.wet.connect(this.speakers); this.slapG.connect(this.speakers);
    // headphones / cue
    this.cueBus = c.createGain();
    this.phones = { on: false, mix: 0.35, split: false };
    this.out = c.createGain(); this.out.gain.value = 1;
    this.spkToOut = c.createGain(); this.cueToOut = c.createGain(); this.cueToOut.gain.value = 0;
    this.speakers.connect(this.spkToOut); this.cueBus.connect(this.cueToOut);
    // split cue: left = cue, right = room
    this.merger = c.createChannelMerger(2);
    this.cueMono = c.createGain(); this.spkMono = c.createGain(); this.cueMono.channelCount = 1; this.cueMono.channelCountMode = 'explicit'; this.spkMono.channelCount = 1; this.spkMono.channelCountMode = 'explicit';
    this.cueBus.connect(this.cueMono); this.speakers.connect(this.spkMono);
    this.cueMono.connect(this.merger, 0, 0); this.spkMono.connect(this.merger, 0, 1);
    this.splitG = c.createGain(); this.splitG.gain.value = 0; this.merger.connect(this.splitG);
    this.spkToOut.connect(this.out); this.cueToOut.connect(this.out); this.splitG.connect(this.out);
    // crowd goes straight into the room (they are in the room, not in the mixer)
    this.crowdBus = c.createGain(); this.crowdBus.gain.value = 0.55; this.crowdBus.connect(this.speakers);
    this.out.connect(c.destination);
    this.masterAn = c.createAnalyser(); this.masterAn.fftSize = 1024; this.limiter.connect(this.masterAn);
    // ---- channels ----
    this.decks = [new Deck(this, 0), new Deck(this, 1)];
    this.ch = this.decks.map((d, i) => this.makeChannel(d, i));
    this.xf = { v: 0.5, curve: 'sharp' }; this.applyXf();
    // ---- beat FX ----
    this.makeFx();
    this.setVenue('main');
    this.crowdKit = null;
  }
  makeChannel(deck, i) {
    const c = this.ctx;
    const trim = c.createGain();
    deck.node.connect(trim);
    const lowF = lr4(c, 'lowpass', 220), highF = lr4(c, 'highpass', 2600);
    const midHP = lr4(c, 'highpass', 220), midLP = lr4(c, 'lowpass', 2600); midHP.output.connect(midLP.input);
    const gL = c.createGain(), gM = c.createGain(), gH = c.createGain();
    trim.connect(lowF.input); trim.connect(midHP.input); trim.connect(highF.input);
    lowF.output.connect(gL); midLP.output.connect(gM); highF.output.connect(gH);
    const sum = c.createGain(); gL.connect(sum); gM.connect(sum); gH.connect(sum);
    const lp = c.createBiquadFilter(), hp = c.createBiquadFilter(); lp.type = 'lowpass'; hp.type = 'highpass';
    lp.frequency.value = 22000; hp.frequency.value = 10; sum.connect(lp); lp.connect(hp);
    const fader = c.createGain(), xg = c.createGain();
    hp.connect(fader); fader.connect(xg); xg.connect(this.masterIn);
    const cue = c.createGain(); cue.gain.value = 0; hp.connect(cue); cue.connect(this.cueBus);
    const an = c.createAnalyser(); an.fftSize = 512; hp.connect(an);
    const st = { trim, gL, gM, gH, lp, hp, fader, xg, cue, an, eq: [0.5, 0.5, 0.5], filter: 0, fv: 0.8, cueOn: false, fxSend: null };
    this.setFader(i, i === 0 ? 0.8 : 0, st);
    return st;
  }
  makeFx() {
    const c = this.ctx;
    this.fx = { type: 'echo', on: false, target: 'M', depth: 0.5, beats: 0.75 };
    this.fxIn = c.createGain(); this.fxIn.gain.value = 0;
    // echo
    this.dl = c.createDelay(4); this.fb = c.createGain(); this.dlLP = c.createBiquadFilter(); this.dlLP.type = 'lowpass'; this.dlLP.frequency.value = 3800;
    this.dlHP = c.createBiquadFilter(); this.dlHP.type = 'highpass'; this.dlHP.frequency.value = 300;
    this.echoG = c.createGain(); this.echoG.gain.value = 0;
    this.fxIn.connect(this.dl); this.dl.connect(this.dlLP); this.dlLP.connect(this.dlHP); this.dlHP.connect(this.fb); this.fb.connect(this.dl); this.dlHP.connect(this.echoG);
    // reverb
    this.fxConv = c.createConvolver(); this.fxConv.buffer = makeIR(c, { seconds: 3.6, decay: 2.8, bright: 0.7 });
    this.revG = c.createGain(); this.revG.gain.value = 0; this.fxIn.connect(this.fxConv); this.fxConv.connect(this.revG);
    // flanger
    this.fl = c.createDelay(0.02); this.fl.delayTime.value = 0.004; this.flFb = c.createGain(); this.flFb.gain.value = 0.6;
    this.flLfo = c.createOscillator(); this.flLfoG = c.createGain(); this.flLfoG.gain.value = 0.0032; this.flLfo.frequency.value = 0.25;
    this.flLfo.connect(this.flLfoG); this.flLfoG.connect(this.fl.delayTime); this.flLfo.start();
    this.flG = c.createGain(); this.flG.gain.value = 0; this.fxIn.connect(this.fl); this.fl.connect(this.flFb); this.flFb.connect(this.fl); this.fl.connect(this.flG);
    for (const g of [this.echoG, this.revG, this.flG]) g.connect(this.limiter);
    // sends: master tap or channel tap
    this.sendM = c.createGain(); this.sendM.gain.value = 0; this.masterIn.connect(this.sendM); this.sendM.connect(this.fxIn);
    this.ch.forEach((s, i) => { s.fxSend = c.createGain(); s.fxSend.gain.value = 0; s.xg.connect(s.fxSend); s.fxSend.connect(this.fxIn); });
  }
  setVenue(name) {
    const v = VENUE_ACOUSTICS[name]; this.venue = name;
    this.conv.buffer = makeIR(this.ctx, v.ir);
    this.wet.gain.value = v.wet; this.dry.gain.value = 1 - v.wet * 0.5;
    this.slapG.gain.value = v.slap; this.slap.delayTime.value = 0.14;
  }
  // ---- controls ----
  setEQ(i, band, v) { const s = this.ch[i]; s.eq[band] = clamp(v, 0, 1); const g = [s.gL, s.gM, s.gH][band]; g.gain.setTargetAtTime(eqGain(s.eq[band]), this.ctx.currentTime, 0.008); }
  setFilter(i, v) {
    const s = this.ch[i]; s.filter = clamp(v, -1, 1); const t = this.ctx.currentTime, a = Math.abs(s.filter);
    const q = 0.75 + 5 * Math.pow(a, 0.7) * 0.5;
    if (s.filter < -0.03) { s.lp.frequency.setTargetAtTime(20000 * Math.pow(140 / 20000, (a - 0.03) / 0.97), t, 0.012); s.hp.frequency.setTargetAtTime(10, t, 0.012); s.lp.Q.value = q; s.hp.Q.value = 0.7; }
    else if (s.filter > 0.03) { s.hp.frequency.setTargetAtTime(20 * Math.pow(9000 / 20, (a - 0.03) / 0.97), t, 0.012); s.lp.frequency.setTargetAtTime(22000, t, 0.012); s.hp.Q.value = q; s.lp.Q.value = 0.7; }
    else { s.lp.frequency.setTargetAtTime(22000, t, 0.012); s.hp.frequency.setTargetAtTime(10, t, 0.012); s.lp.Q.value = s.hp.Q.value = 0.7; }
  }
  setFader(i, v, st = this.ch[i]) { st.fv = clamp(v, 0, 1); st.fader.gain.setTargetAtTime(Math.pow(st.fv, 1.7), this.ctx.currentTime, 0.006); }
  setTrim(i, v) { this.ch[i].trim.gain.value = clamp(v, 0, 2); }
  xfGains(v = this.xf.v) {
    if (this.xf.curve === 'smooth') return [Math.cos(v * Math.PI / 2), Math.sin(v * Math.PI / 2)];
    const a = v < 0.5 ? 1 : clamp((1 - v) / 0.06, 0, 1), b = v > 0.5 ? 1 : clamp(v / 0.06, 0, 1);
    return [a, b];
  }
  setXf(v) { this.xf.v = clamp(v, 0, 1); this.applyXf(); }
  applyXf() { const [a, b] = this.xfGains(); const t = this.ctx.currentTime; this.ch[0].xg.gain.setTargetAtTime(a, t, 0.004); this.ch[1].xg.gain.setTargetAtTime(b, t, 0.004); }
  setCue(i, on) { const s = this.ch[i]; s.cueOn = on; s.cue.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.01); }
  setPhones(on, mix = this.phones.mix, split = this.phones.split) {
    this.phones = { on, mix, split }; const t = this.ctx.currentTime;
    if (!on) { this.spkToOut.gain.setTargetAtTime(1, t, 0.02); this.cueToOut.gain.setTargetAtTime(0, t, 0.02); this.splitG.gain.setTargetAtTime(0, t, 0.02); return; }
    if (split) { this.spkToOut.gain.setTargetAtTime(0, t, 0.02); this.cueToOut.gain.setTargetAtTime(0, t, 0.02); this.splitG.gain.setTargetAtTime(1, t, 0.02); return; }
    this.splitG.gain.setTargetAtTime(0, t, 0.02);
    this.spkToOut.gain.setTargetAtTime(0.25 + 0.75 * mix, t, 0.02); this.cueToOut.gain.setTargetAtTime(1 - mix, t, 0.02);
  }
  setFx(p) {
    Object.assign(this.fx, p); const f = this.fx, t = this.ctx.currentTime;
    const bpm = this.masterBpm() || 126, beat = 60 / bpm;
    this.dl.delayTime.setTargetAtTime(clamp(beat * f.beats, 0.02, 3.9), t, 0.05);
    this.fb.gain.setTargetAtTime(0.25 + 0.5 * f.depth, t, 0.05);
    this.flLfo.frequency.value = 1 / (beat * 16);
    const wet = f.on ? 1 : 0;
    this.echoG.gain.setTargetAtTime(f.type === 'echo' ? (0.5 + 0.5 * f.depth) * wet : 0, t, 0.02);
    this.revG.gain.setTargetAtTime(f.type === 'reverb' ? (0.35 + 0.9 * f.depth) * wet : 0, t, 0.05);
    this.flG.gain.setTargetAtTime(f.type === 'flanger' ? (0.4 + 0.6 * f.depth) * wet : 0, t, 0.02);
    // the send: on = feed, off = stop feeding (tails spill out naturally)
    const send = f.on ? 1 : 0;
    this.sendM.gain.setTargetAtTime(f.target === 'M' ? send : 0, t, 0.01);
    this.ch.forEach((s, i) => s.fxSend.gain.setTargetAtTime(f.target === 'AB'[i] ? send : 0, t, 0.01));
    this.fxIn.gain.value = 1;
  }
  masterBpm() { const m = this.masterDeck(); return m ? m.bpm() : 0; }
  // how loud each player is in the room right now, 0..~1.4 (control-based, so it is stable and cheap)
  audible(i) {
    const d = this.decks[i], s = this.ch[i];
    if (!d.data || (!d.playing && !d.scratching)) return 0;
    const xg = this.xfGains()[i];
    const eq = (eqGain(s.eq[0]) * 0.5 + eqGain(s.eq[1]) * 0.3 + eqGain(s.eq[2]) * 0.2);
    const filt = s.filter < -0.03 ? 1 - Math.abs(s.filter) * 0.85 : s.filter > 0.03 ? 1 - Math.abs(s.filter) * 0.7 : 1;
    return Math.pow(s.fv, 1.7) * xg * eq * filt * s.trim.gain.value;
  }
  bassLevel(i) { const d = this.decks[i]; if (!d.data || !d.playing) return 0; const s = this.ch[i]; return Math.pow(s.fv, 1.7) * this.xfGains()[i] * eqGain(s.eq[0]) * (s.filter > 0.15 ? 0.2 : 1); }
  masterDeck() { const a = this.audible(0), b = this.audible(1); if (!a && !b) return null; return a >= b ? this.decks[0] : this.decks[1]; }
  level(an) { const buf = new Float32Array(an.fftSize); an.getFloatTimeDomainData(buf); let m = 0; for (let i = 0; i < buf.length; i++) m = Math.max(m, Math.abs(buf[i])); return m; }
  playCrowd(name, gain = 1, pan = 0) {
    if (!this.crowdKit) return;
    const L = this.crowdKit[name + 'L'], R = this.crowdKit[name + 'R']; if (!L) return;
    const b = this.ctx.createBuffer(2, L.length, 44100); b.copyToChannel(L, 0); b.copyToChannel(R, 1);
    const s = this.ctx.createBufferSource(); s.buffer = b;
    const g = this.ctx.createGain(); g.gain.value = gain;
    const p = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    s.connect(g); if (p) { p.pan.value = pan; g.connect(p); p.connect(this.crowdBus); } else g.connect(this.crowdBus);
    s.start();
  }
  resume() { if (this.ctx.state !== 'running') this.ctx.resume(); }
}

export { TRACKS };
