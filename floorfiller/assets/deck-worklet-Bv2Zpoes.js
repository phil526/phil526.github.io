// FLOORFILLER • one media player. Plays a 16-bit stereo track at a variable rate with cubic interpolation,
// supports jog nudge, vinyl-style scratching, seamless loops, hot-cue jumps with micro crossfades.
class DeckProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.L = null; this.R = null; this.n = 0; this.srcRate = 44100;
    this.pos = 0; this.playing = false; this.rate = 1; this.bend = 0;
    this.scratch = false; this.scratchVel = 0; this.vel = 0; // smoothed actual velocity (src samples per out sample)
    this.loopOn = false; this.loopA = 0; this.loopB = 0;
    this.fade = 0; this.fadePos = 0; // crossfade from an old position after jumps
    this.gate = 0; // play/pause declick
    this.vinyl = false; // turntable motor: slower start and a brake, instead of a player's instant start/stop
    this.tick = 0;
    this.port.onmessage = e => this.msg(e.data);
  }
  msg(d) {
    switch (d.t) {
      case 'load': this.L = d.L; this.R = d.R; this.n = d.L.length; this.srcRate = d.sr; this.pos = 0; this.playing = false; this.loopOn = false; this.vel = 0; break;
      case 'unload': this.L = this.R = null; this.n = 0; this.playing = false; break;
      case 'play': this.playing = d.on; break;
      case 'rate': this.rate = d.v; break;
      case 'bend': this.bend = d.v; break;
      case 'seek': this.jump(d.pos); break;
      case 'scratch': this.scratch = d.on; if (d.on) this.scratchVel = 0; break;
      case 'scratchVel': this.scratchVel = d.v; break;
      case 'motor': this.vinyl = !!d.vinyl; break;
      case 'loop': this.loopOn = d.on; if (d.on) { this.loopA = d.a; this.loopB = d.b; if (this.pos >= d.b || this.pos < d.a) this.jump(d.a); } break;
    }
  }
  jump(p) {
    if (!this.n) return;
    this.fadePos = this.pos; this.fade = 1;
    this.pos = Math.max(0, Math.min(this.n - 4, p));
  }
  sample(ch, p) {
    const i = Math.floor(p), f = p - i;
    if (i < 1 || i + 2 >= this.n) return 0;
    const y0 = ch[i - 1] / 32768, y1 = ch[i] / 32768, y2 = ch[i + 1] / 32768, y3 = ch[i + 2] / 32768;
    const c1 = 0.5 * (y2 - y0), c2 = y0 - 2.5 * y1 + 2 * y2 - 0.5 * y3, c3 = 0.5 * (y3 - y0) + 1.5 * (y1 - y2);
    return ((c3 * f + c2) * f + c1) * f + y1;
  }
  process(_, outputs) {
    const out = outputs[0], oL = out[0], oR = out[1] || out[0];
    const N = oL.length;
    if (!this.n) { oL.fill(0); if (oR !== oL) oR.fill(0); return true; }
    const ratio = this.srcRate / sampleRate;
    for (let k = 0; k < N; k++) {
      // target velocity: scratching follows the hand; otherwise the motor
      let target;
      if (this.scratch) target = this.scratchVel * ratio;
      else target = this.playing ? (this.rate + this.bend) * ratio : 0;
      // motor torque: fast start/stop like a modern player, hand moves instantly-ish
      const k1 = this.scratch ? 0.02 : this.vinyl ? (this.playing ? 1 / (sampleRate * 0.075) : 1 / (sampleRate * 0.22)) : (this.playing ? 0.004 : 0.006);
      this.vel += (target - this.vel) * k1;
      if (!this.scratch && !this.playing && Math.abs(this.vel) < 1e-4) this.vel = 0;
      const moving = Math.abs(this.vel) > 1e-5;
      let l = 0, r = 0;
      if (moving || this.fade > 0) {
        l = this.sample(this.L, this.pos); r = this.sample(this.R, this.pos);
        if (this.fade > 0) {
          const g = this.fade; const fl = this.sample(this.L, this.fadePos), fr = this.sample(this.R, this.fadePos);
          l = l * (1 - g) + fl * g; r = r * (1 - g) + fr * g;
          this.fadePos += this.vel; this.fade -= 1 / 96; if (this.fade < 0) this.fade = 0;
        }
        // slow speeds get a touch of level drop, like a platter dragging
        const sp = Math.min(1, Math.abs(this.vel) / ratio * 3);
        l *= sp; r *= sp;
      }
      oL[k] = l; oR[k] = r;
      this.pos += this.vel;
      if (this.loopOn && this.vel > 0 && this.pos >= this.loopB) { this.fadePos = this.pos; this.fade = 1; this.pos -= (this.loopB - this.loopA); }
      if (this.pos < 0) { this.pos = 0; this.vel = 0; }
      if (this.pos >= this.n - 4) { this.pos = this.n - 4; this.playing = false; this.vel = 0; }
    }
    if ((++this.tick & 1) === 0) this.port.postMessage({ pos: this.pos, vel: this.vel / ratio, t: currentTime, playing: this.playing });
    return true;
  }
}
registerProcessor('ff-deck', DeckProcessor);
