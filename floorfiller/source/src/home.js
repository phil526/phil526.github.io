// FLOORFILLER • home: your flat, the bedroom studio and (later) a proper recording studio.
// Each room is a ChatGPT photo with live code on top, the arcade way: rain running down the windows, the city
// twinkling, lamps and candles breathing, LED strips and speaker cones pulsing with what you're playing.
// The studio monitor runs a small music app (drum grid, bass and lead rolls, chords) that plays live and bounces a
// full-length track (Intro 16 / Groove 16 / Build 8 / Breakdown 16 / Drop 32 / Outro 16) into your record bag.
// Patterns are saved (not audio) under save.home, next to the career save; nothing else in the save is touched.
import { TRACKS } from './audio/library.js';

const IMG_W = 1672, IMG_H = 941;
const CAMELOT_MINOR = { 8: '1A', 3: '2A', 10: '3A', 5: '4A', 0: '5A', 7: '6A', 2: '7A', 9: '8A', 4: '9A', 11: '10A', 6: '11A', 1: '12A' };
const NOTE = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const SCALE = [0, 2, 3, 5, 7, 8, 10];           // natural minor
const ROMAN = ['i', 'ii°', 'III', 'iv', 'v', 'VI', 'VII'];
const KIT = ['kick', 'clap', 'snare', 'hat', 'openhat', 'shaker', 'tom', 'rim', 'perc', 'bass', 'reese', 'lead', 'organ', 'pad', 'vox', 'riser', 'impact', 'fx'];
const DRUM_ROWS = [['kick', 'KICK'], ['clap', 'CLAP'], ['snare', 'SNARE'], ['hat', 'HAT'], ['openhat', 'OPEN HAT'], ['shaker', 'SHAKER'], ['tom', 'CONGA'], ['rim', 'RIM']];
const GAIN = { kick: 1, clap: 0.62, snare: 0.5, hat: 0.3, openhat: 0.3, shaker: 0.2, tom: 0.45, rim: 0.35, perc: 0.4, bass: 0.85, reese: 0.6, lead: 0.36, organ: 0.38, pad: 0.3, vox: 0.45, riser: 0.4, impact: 0.6, fx: 0.3 };
const BASE_NOTE = { bass: 36, reese: 36, lead: 60, vox: 60, organ: 60, pad: 60 };
const NAMES = ['Rain on the Glass', 'Top Floor Dub', 'Night Bus Home', 'Shoreditch 3am', 'Bermondsey Rooftop', 'Last Train Riddim', 'Brick Lane Bounce', 'Sunday Comedown'];
const SECTIONS = [['Intro', 16], ['Groove', 16], ['Build', 8], ['Breakdown', 16], ['Drop', 32], ['Outro', 16]];

function defaultSong() {
  const row = on => Array.from({ length: 16 }, (_, i) => on.includes(i) ? 1 : 0);
  return {
    bpm: 126, key: 9, swing: 0, bassSound: 'bass', leadSound: 'organ', pad: 1,
    drums: { kick: row([0, 4, 8, 12]), clap: row([4, 12]), snare: row([]), hat: row([2, 6, 10, 14]), openhat: row([14]), shaker: row([1, 3, 5, 7, 9, 11, 13, 15]), tom: row([3, 7, 10]), rim: row([6, 11]) },
    bass: [-1, -1, 0, -1, -1, -1, 0, -1, -1, -1, 0, -1, -1, 2, 0, -1],
    lead: [0, -1, -1, 2, -1, -1, 4, -1, -1, -1, 2, -1, -1, -1, -1, -1],
    chords: [0, 5, 2, 6],
    mix: { drums: 0.8, bass: 0.8, lead: 0.7, chords: 0.7, verb: 0.3 },
  };
}

// ---------------------------------------------------------------- sounds
// The kit made in ChatGPT lives in public/kit/*.mp3. If it isn't there (or fails), these synthesised stand-ins play.
function synthKit(sr) {
  const B = {};
  const mk = (sec, f) => { const n = Math.round(sec * sr), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f(i / sr, i); return a; };
  let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 1073741823.5 - 1; };
  const lp = (a, k) => { let y = 0; for (let i = 0; i < a.length; i++) { y += k * (a[i] - y); a[i] = y; } return a; };
  const hp = (a) => { let p = 0; for (let i = 0; i < a.length; i++) { const x = a[i]; a[i] = x - p; p = x; } return a; };
  const saw = (f, t) => 2 * ((f * t) % 1) - 1;
  const chord = (notes, sec, att, dec, fn) => mk(sec, t => { let v = 0; for (const n of notes) v += fn(440 * 2 ** ((n - 69) / 12), t); return v / notes.length * Math.min(1, t / att) * Math.exp(-t / dec); });
  B.kick = mk(0.5, t => { const ph = 2 * Math.PI * (45 * t + (105 / 28) * (1 - Math.exp(-28 * t))); return Math.sin(ph) * Math.exp(-t * 7) * 0.95 + (t < 0.004 ? rnd() * 0.3 : 0); });
  B.clap = mk(0.4, t => { const e = [0, 0.011, 0.022].reduce((a, o) => a + (t >= o ? Math.exp(-(t - o) * (o < 0.02 ? 180 : 14)) : 0), 0); return rnd() * e * 0.5; }); hp(B.clap); lp(B.clap, 0.5);
  B.snare = mk(0.3, t => (rnd() * 0.6 + Math.sin(2 * Math.PI * 190 * t) * 0.5) * Math.exp(-t * 20)); hp(B.snare);
  B.hat = hp(hp(mk(0.1, t => rnd() * Math.exp(-t * 60))));
  B.openhat = hp(hp(mk(0.4, t => rnd() * Math.exp(-t * 9))));
  B.shaker = hp(hp(mk(0.15, t => rnd() * Math.min(1, t / 0.03) * Math.exp(-t * 25))));
  B.tom = mk(0.4, t => Math.sin(2 * Math.PI * (120 * t + 60 * (1 - Math.exp(-18 * t)) / 18)) * Math.exp(-t * 9));
  B.rim = mk(0.15, t => (Math.sin(2 * Math.PI * 1700 * t) * 0.6 + rnd() * 0.3) * Math.exp(-t * 60));
  B.perc = mk(0.2, t => Math.sin(2 * Math.PI * 900 * t) * Math.exp(-t * 30));
  B.bass = mk(1.5, t => Math.tanh(Math.sin(2 * Math.PI * 65.41 * t) * 1.6) * Math.min(1, t / 0.005) * Math.exp(-t * 2.2));
  B.reese = lp(mk(1.5, t => (saw(65.41 * 0.996, t) + saw(65.41 * 1.004, t)) * 0.5 * Math.min(1, t / 0.01) * Math.exp(-t * 1.6)), 0.08);
  B.lead = lp(mk(0.6, t => saw(261.63, t) * Math.exp(-t * 7)), 0.3);
  B.organ = chord([60, 63, 67], 0.6, 0.003, 0.25, (f, t) => Math.sin(2 * Math.PI * f * t) + 0.5 * Math.sin(4 * Math.PI * f * t) + 0.25 * Math.sin(6 * Math.PI * f * t));
  B.pad = lp(chord([48, 60, 63, 67, 70], 4, 0.6, 3.5, (f, t) => saw(f * 0.997, t) + saw(f * 1.003, t)), 0.06);
  B.vox = mk(1, t => { const f = 261.63 * (1 + 0.006 * Math.sin(2 * Math.PI * 5.5 * t)); let v = 0; for (let h = 1; h < 8; h++) v += Math.sin(2 * Math.PI * f * h * t) * Math.exp(-Math.abs(h * f - 700) / 400) / h; return v * Math.min(1, t / 0.08) * Math.min(1, (1 - t) / 0.2); });
  B.riser = mk(3, t => { return rnd() * (t / 3) ** 2 * 0.6 + Math.sin(2 * Math.PI * (200 * t + 300 * t * t)) * 0.15 * t / 3; }); hp(B.riser);
  B.impact = mk(3, t => (Math.sin(2 * Math.PI * (40 * t + 30 * (1 - Math.exp(-6 * t)))) * 0.9 + rnd() * 0.3 * Math.exp(-t * 3)) * Math.exp(-t * 1.4));
  B.fx = mk(0.5, t => Math.sin(2 * Math.PI * (2000 * t - 1500 * t * t)) * Math.exp(-t * 6) * 0.6);
  return B;
}
async function loadKit(base, ctx) {
  const fallback = synthKit(ctx.sampleRate), out = {}, src = {};
  await Promise.all(KIT.map(async n => {
    try {
      const r = await fetch(base + 'kit/' + n + '.mp3'); if (!r.ok) throw 0;
      const ab = await ctx.decodeAudioData(await r.arrayBuffer());
      out[n] = ab; src[n] = 'chatgpt';
    } catch {
      const a = fallback[n], b = ctx.createBuffer(1, a.length, ctx.sampleRate); b.copyToChannel(a, 0); out[n] = b; src[n] = 'synth';
    }
  }));
  return { buf: out, src };
}

// ---------------------------------------------------------------- the song engine (live and offline)
// note in the scale (degree, may exceed 6) relative to a chord root degree -> semitones above the key's tonic
const semi = (deg) => { const o = Math.floor(deg / 7), d = ((deg % 7) + 7) % 7; return SCALE[d] + 12 * o; };
const tonicShift = k => (k > 6 ? k - 12 : k);     // keep every key within half an octave of the samples

class Player {
  constructor(ctx, kit, song, { live } = {}) {
    this.ctx = ctx; this.kit = kit; this.song = song; this.live = live;
    const c = ctx;
    this.out = c.createGain(); this.out.gain.value = live ? 0.8 : 1;
    this.comp = c.createDynamicsCompressor(); this.comp.threshold.value = -12; this.comp.ratio.value = 4; this.comp.attack.value = 0.005; this.comp.release.value = 0.15;
    this.comp.connect(this.out);
    this.verb = c.createConvolver(); this.verb.buffer = this.makeIR(); this.verbGain = c.createGain(); this.verb.connect(this.verbGain); this.verbGain.connect(this.comp);
    this.bus = {};
    for (const k of ['drums', 'bass', 'lead', 'chords']) { const g = c.createGain(); g.connect(this.comp); this.bus[k] = g; }
    this.duck = { bass: c.createGain(), chords: c.createGain() };
    this.duck.bass.connect(this.bus.bass); this.duck.chords.connect(this.bus.chords);
    this.leadF = c.createBiquadFilter(); this.leadF.type = 'lowpass'; this.leadF.frequency.value = 12000; this.leadF.Q.value = 0.8; this.leadF.connect(this.bus.lead);
    this.applyMix();
    this.bassNode = null; this.padNode = null;
  }
  applyMix() { const m = this.song.mix || {}; const t = this.ctx.currentTime; for (const k in this.bus) this.bus[k].gain.setTargetAtTime(m[k] ?? 0.8, t, 0.02); this.verbGain.gain.setTargetAtTime((m.verb ?? 0.3) * 0.6, t, 0.02); }
  makeIR() {
    const sr = this.ctx.sampleRate, n = Math.round(sr * 1.2), b = this.ctx.createBuffer(2, n, sr);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let s = 1 + ch; for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 1073741823.5 - 1) * Math.exp(-i / sr * 3.2) * 0.5; } }
    return b;
  }
  hit(name, t, { gain = 1, rate = 1, dest, send = 0, dur } = {}) {
    const c = this.ctx, b = this.kit.buf[name]; if (!b) return null;
    const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = c.createGain(); g.gain.value = (GAIN[name] ?? 0.5) * gain;
    s.connect(g); g.connect(dest || this.bus.drums);
    if (send > 0) { const sg = c.createGain(); sg.gain.value = send; g.connect(sg); sg.connect(this.verb); }
    s.start(t);
    if (dur) { g.gain.setValueAtTime(g.gain.value, t + dur); g.gain.linearRampToValueAtTime(0, t + dur + 0.03); s.stop(t + dur + 0.05); }
    return { s, g };
  }
  // one 16-step bar starting at t0; layers say what plays in this part of the song
  bar(t0, barNo, L) {
    const S = this.song, spb = 60 / S.bpm, st = spb / 4;
    const ks = tonicShift(S.key), root = S.chords[barNo % 4];
    const stepT = i => t0 + i * st + (i % 2 ? S.swing * st : 0);
    for (const [name] of DRUM_ROWS) {
      if (!L.drums || (name === 'kick' && !L.kick)) continue;
      if (L.only && !L.only.includes(name)) continue;
      const row = S.drums[name];
      for (let i = 0; i < 16; i++) if (row[i]) this.hit(name, stepT(i), { send: name === 'clap' || name === 'snare' ? 0.25 : 0 });
    }
    if (L.kick && L.drums) for (let i = 0; i < 16; i++) if (S.drums.kick[i]) this.sidechain(stepT(i));
    if (L.roll) for (let i = 0; i < 16; i++) if (L.roll === 2 || i % 2 === 0) this.hit('snare', stepT(i), { gain: 0.35 + 0.65 * i / 15, send: 0.2 });
    if (L.bass) {
      const nm = S.bassSound;
      for (let i = 0; i < 16; i++) {
        const d = S.bass[i]; if (d < 0) continue;
        let len = 1; while (i + len < 16 && S.bass[i + len] < 0 && len < 4) len++;
        const midi = 36 + ks + semi(d + root);
        this.hit(nm, stepT(i), { rate: 2 ** ((midi - BASE_NOTE[nm]) / 12), dest: this.duck.bass, dur: len * st * 0.95 });
      }
    }
    if (L.lead) {
      const nm = S.leadSound;
      for (let i = 0; i < 16; i++) {
        const d = S.lead[i]; if (d < 0) continue;
        const midi = 60 + ks + semi(d + root);
        this.hit(nm, stepT(i), { rate: 2 ** ((midi - BASE_NOTE[nm]) / 12), dest: this.leadF, send: 0.35, dur: nm === 'vox' ? st * 3.5 : undefined });
      }
    }
    if (L.pad && S.pad) {
      const midi = 60 + ks + SCALE[root % 7];
      this.hit('pad', t0, { rate: 2 ** ((midi - 60) / 12), dest: this.duck.chords, send: 0.5, dur: spb * 4 });
    }
  }
  sidechain(t) { for (const k in this.duck) { const g = this.duck[k].gain; g.setValueAtTime(0.45, t); g.linearRampToValueAtTime(1, t + 0.16); } }
}

// what plays in each part of the bounced arrangement
function layersFor(sec, b, n) {
  switch (sec) {
    case 'Intro': return { drums: true, kick: true, only: b < 8 ? ['kick', 'hat', 'shaker'] : ['kick', 'hat', 'shaker', 'clap', 'openhat', 'rim'] };
    case 'Groove': return { drums: true, kick: true, bass: true, lead: b >= 8, pad: false };
    case 'Build': return { drums: true, kick: b < n - 1, bass: b < 4, lead: true, roll: b >= n - 2 ? (b === n - 1 ? 2 : 1) : 0, only: ['kick', 'hat', 'clap', 'shaker', 'openhat'] };
    case 'Breakdown': return { drums: b >= 8, kick: false, only: ['shaker', 'rim', 'tom'], lead: true, pad: true };
    case 'Drop': return { drums: true, kick: true, bass: true, lead: true, pad: b >= 16 };
    case 'Outro': return { drums: true, kick: true, bass: b < 8, only: b < 8 ? null : ['kick', 'hat', 'shaker'] };
  }
  return { drums: true, kick: true };
}

async function bounce(kit, song, onProgress) {
  const sr = 44100, spb = 60 / song.bpm, barT = spb * 4, bars = SECTIONS.reduce((a, s) => a + s[1], 0);
  const len = Math.ceil((bars * barT + 2.5) * sr);
  const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  const ctx = new OAC(2, len, sr);
  const p = new Player(ctx, kit, song, { live: false });
  p.out.connect(ctx.destination);
  let bar = 0;
  for (const [sec, n] of SECTIONS) {
    const t0 = bar * barT;
    if (sec === 'Build') { p.hit('riser', t0 + (n - 4) * barT, { rate: kit.buf.riser.duration / (4 * barT), dest: p.bus.chords, gain: 1 }); p.leadF.frequency.setValueAtTime(400, t0); p.leadF.frequency.exponentialRampToValueAtTime(12000, t0 + n * barT); }
    if (sec === 'Breakdown') { p.leadF.frequency.setValueAtTime(1500, t0); p.leadF.frequency.exponentialRampToValueAtTime(5000, t0 + n * barT); }
    if (sec === 'Drop') { p.leadF.frequency.setValueAtTime(12000, t0); p.hit('impact', t0, { dest: p.bus.chords, send: 0.4 }); p.hit('openhat', t0, { gain: 1.5 }); }
    if (sec === 'Outro') p.leadF.frequency.setValueAtTime(12000, t0);
    for (let b = 0; b < n; b++) p.bar(t0 + b * barT, b, layersFor(sec, b, n));
    bar += n;
  }
  // report progress every 8 bars (the render pauses briefly at each mark)
  if (onProgress && ctx.suspend) for (let b = 8; b < bars; b += 8) ctx.suspend(b * barT).then(() => { onProgress(b / bars); ctx.resume(); });
  const ab = await new Promise((res, rej) => { const r = ctx.startRendering(); if (r && r.then) r.then(res, rej); else ctx.oncomplete = e => res(e.renderedBuffer); });
  const L = ab.getChannelData(0), R = ab.getChannelData(1);
  let pk = 0; for (let i = 0; i < L.length; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i]));
  const g = pk > 0 ? 0.93 / pk : 1;
  const oL = new Float32Array(Math.round(bars * barT * sr)), oR = new Float32Array(oL.length);
  for (let i = 0; i < oL.length; i++) { oL[i] = L[i] * g; oR[i] = R[i] * g; }
  return { L: oL, R: oR, sr };
}

// ---------------------------------------------------------------- rooms
const ROOMS = {
  flat: {
    img: 'home/flat.jpg',
    spots: [
      { id: 'studio', label: 'STUDIO DESK', sub: 'make a track', x: 380, y: 395, w: 260, h: 210 },
      { id: 'decks', label: 'DECKS', sub: 'practise mixing', x: 30, y: 480, w: 310, h: 90 },
      { id: 'out', label: 'GO OUT', sub: "tonight's gigs", x: 690, y: 110, w: 385, h: 300 },
      { id: 'rec', label: 'STUDIO A', sub: 'the recording studio', x: 1145, y: 110, w: 320, h: 300 },
    ],
  },
  studio: { img: 'home/studio.jpg', screen: { x: 494, y: 266, w: 684, h: 326 } },
  rec: { img: 'home/recstudio.jpg', screen: { x: 565, y: 57, w: 545, h: 263 } },
};

export class Home {
  constructor(o) {
    Object.assign(this, o);       // base, engine, save, persist, onPractice, onCareer, onExit, unlocked(), toast
    this.el = document.getElementById('home');
    this.t = 0; this.room = null; this.sel = 0; this.zoomT = 0; this.zoom = 0;
    this.save.home ??= {};
    this.save.home.song ??= defaultSong();
    this.save.home.tracks ??= [];
    this.song = this.save.home.song;
    this.song.mix ??= defaultSong().mix;
    this.tab = 'drums'; this.cur = { r: 0, c: 0 }; this.playing = false; this.step = -1;
    this.build();
    for (const tr of this.save.home.tracks) this.addTrack(tr, false);
  }
  build() {
    const el = this.el; el.innerHTML = '';
    el.innerHTML = `<div class="hw"><img class="hp" alt=""><img class="hcat" alt="" hidden><canvas class="hfx" width="836" height="471"></canvas><div class="hspots"></div><canvas class="happ" width="1368" height="652"></canvas></div>
      <div class="hbar"><div class="hnav"></div><div class="hmsg"></div></div>`;
    this.wrap = el.querySelector('.hw'); this.img = el.querySelector('.hp'); this.cat = el.querySelector('.hcat'); this.cat.src = this.base + 'home/cat.png'; this.fx = el.querySelector('.hfx'); this.fg = this.fx.getContext('2d');
    this.spotsEl = el.querySelector('.hspots'); this.app = el.querySelector('.happ'); this.ag = this.app.getContext('2d');
    this.nav = el.querySelector('.hnav'); this.msg = el.querySelector('.hmsg');
    this.app.addEventListener('pointerdown', e => this.appPointer(e));
    addEventListener('resize', () => this.layout());
  }
  async open(room = 'flat') {
    this.el.hidden = false; this.active = true;
    if (!this.kit) { this.msg.textContent = 'Loading the sounds…'; this.kit = await loadKit(this.base, this.engine.ctx); this.msg.textContent = ''; }
    this.go(room);
  }
  close() { this.stop(); this.active = false; this.el.hidden = true; }
  go(room) {
    this.stop(); this.room = room; const R = ROOMS[room];
    this.img.src = this.base + R.img; this.zoom = room === 'flat' ? 0 : 1; this.zoomT = 0;   // studios: start on the room, then lean in to the screen
    this.app.hidden = room === 'flat'; this.spotsEl.innerHTML = '';
    this.cat.hidden = room !== 'flat';
    this.isRec = room === 'rec';
    if (room === 'flat') {
      const items = R.spots.map(s => {
        const locked = s.id === 'rec' && !this.unlocked();
        const b = document.createElement('button'); b.className = 'hs' + (locked ? ' locked' : '');
        Object.assign(b.style, { left: s.x + 'px', top: s.y + 'px', width: s.w + 'px', height: s.h + 'px' });
        b.innerHTML = `<span><b>${s.label}</b><i>${locked ? 'get a star at The Box to book it' : s.sub}</i></span>`;
        b.onclick = () => this.pick(s.id); b.onmouseenter = () => { this.sel = R.spots.indexOf(s); this.mark(); };
        this.spotsEl.appendChild(b); return b;
      });
      this.spotBtns = items;
      this.setNav([['STUDIO DESK', () => this.pick('studio')], ['DECKS', () => this.pick('decks')], ['GO OUT', () => this.pick('out')], ['STUDIO A', () => this.pick('rec')], ['BACK', () => this.onExit()]]);
      const st = this.status?.() || '';
      this.say(st + (st ? '  ' : '') + (this.save.home.tracks.length ? `${this.save.home.tracks.length} of your own track${this.save.home.tracks.length > 1 ? 's are' : ' is'} in your record bag.` : 'Rain on the windows. Make a track at the desk, practise on the decks, or go out and play.'));
    } else {
      const S = R.screen; Object.assign(this.app.style, { left: S.x + 'px', top: S.y + 'px', width: S.w + 'px', height: S.h + 'px' });
      this.setNav([['PLAY', () => this.toggle()], ['BOUNCE TO BAG', () => this.doBounce()], [this.zoom ? 'LEAN BACK' : 'SIT DOWN', () => this.lean()], ['BACK TO THE FLAT', () => this.go('flat')]]);
      this.say(this.isRec ? 'Studio A: the big room. Same app on the big screen, plus a MIX page to balance the parts and add reverb.' : 'Tap the grid to write a beat. PLAY to hear it, BOUNCE to turn it into a full record for your bag.');
      this.drawApp();
    }
    this.layout();
  }
  setNav(items) {
    this.nav.innerHTML = ''; this.navItems = items.map(([l, f]) => { const b = document.createElement('button'); b.textContent = l; b.onclick = f; this.nav.appendChild(b); return b; });
    this.sel = 0; this.mark();
  }
  mark() {
    (this.navItems || []).forEach((b, i) => b.classList.toggle('sel', i === this.sel && this.navFocus !== false));
    if (this.room === 'flat') (this.spotBtns || []).forEach((b, i) => b.classList.toggle('sel', i === this.sel));
  }
  say(t) { this.msg.textContent = t; }
  pick(id) {
    if (id === 'studio') this.go('studio');
    else if (id === 'decks') { this.close(); this.onPractice(); }
    else if (id === 'out') { this.close(); this.onCareer(); }
    else if (id === 'rec') { if (this.unlocked()) this.go('rec'); else this.say('Studio A is booked solid. Earn a star at The Box and they will give you a session.'); }
  }
  lean() { this.zoom = this.zoom ? 0 : 1; if (this.navItems[2]) this.navItems[2].textContent = this.zoom ? 'LEAN BACK' : 'SIT DOWN'; }
  // fit the photo to the window (cover); in a studio, zoom so the screen fills most of the view
  layout() {
    if (!this.room) return;
    const vw = innerWidth, vh = innerHeight - (this.el.querySelector('.hbar').offsetHeight || 0);
    const cover = Math.max(vw / IMG_W, vh / IMG_H);
    let s = cover, cx = IMG_W / 2, cy = IMG_H / 2;
    const S = ROOMS[this.room].screen;
    if (S) {
      const fit = Math.min(vw * 0.96 / S.w, vh * 0.94 / S.h);
      const z = this.zoomT;
      s = cover + (fit - cover) * z; cx = IMG_W / 2 + (S.x + S.w / 2 - IMG_W / 2) * z; cy = IMG_H / 2 + (S.y + S.h / 2 - IMG_H / 2) * z;
    }
    this.scale = s;
    this.wrap.style.transform = `translate(${vw / 2 - cx * s}px, ${vh / 2 - cy * s}px) scale(${s})`;
  }
  update(dt) {
    if (!this.active) return;
    this.t += dt;
    if (this.room !== 'flat') {
      const want = this.zoom ? 1 : 0;
      if (Math.abs(this.zoomT - want) > 0.001) { this.zoomT += (want - this.zoomT) * Math.min(1, dt * 5); this.layout(); }
      if (this.playing) this.schedule();
      this.drawApp();
    }
    this.drawFx(dt);
  }
  // ---------------------------------------------------------- live effects on the photos
  drawFx(dt) {
    const g = this.fg, W = 836, H = 471, k = 0.5, t = this.t;
    g.clearRect(0, 0, W, H);
    const glow = (x, y, r, col, a) => { const gr = g.createRadialGradient(x * k, y * k, 0, x * k, y * k, r * k); gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect((x - r) * k, (y - r) * k, 2 * r * k, 2 * r * k); };
    const flick = (seed) => 0.75 + 0.15 * Math.sin(t * 7.3 + seed) + 0.1 * Math.sin(t * 13.1 + seed * 2.7);
    const rain = (rects, n) => {
      this.drops ??= {}; const key = this.room;
      if (!this.drops[key]) { const D = []; for (let i = 0; i < n; i++) { const r = rects[i % rects.length]; D.push({ r, x: r[0] + Math.random() * (r[2] - r[0]), y: r[1] + Math.random() * (r[3] - r[1]), v: 20 + Math.random() * 60, l: 4 + Math.random() * 10, w: Math.random() }); } this.drops[key] = D; }
      g.lineCap = 'round';
      for (const d of this.drops[key]) {
        d.y += d.v * dt * (d.w > 0.85 ? 3 : 1); if (d.y > d.r[3]) { d.y = d.r[1]; d.x = d.r[0] + Math.random() * (d.r[2] - d.r[0]); }
        g.strokeStyle = `rgba(200,215,255,${0.10 + 0.18 * d.w})`; g.lineWidth = 0.6 + d.w * 0.8;
        g.beginPath(); g.moveTo(d.x * k, d.y * k); g.lineTo((d.x + 0.4) * k, (d.y + d.l) * k); g.stroke();
      }
    };
    const twinkle = (pts) => { for (const [x, y, c, sp] of pts) { const a = 0.5 + 0.5 * Math.sin(t * sp + x); if (c === 'red') { if ((t * 0.8 + x * 0.01) % 1 < 0.35) glow(x, y, 9, '255,40,40', 0.9); } else glow(x, y, 5, '255,210,150', 0.35 * a); } };
    g.globalCompositeOperation = 'lighter';
    if (this.room === 'flat') {
      // v0.11: the windows follow your own clock (or the career week's day): grey London daylight, an orange dusk, night
      const now = new Date(), hr = this.hour ?? (now.getHours() + now.getMinutes() / 60);
      const ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
      const day = ss(6.5, 8.5, hr) * (1 - ss(16.5, 18.5, hr)), dusk = Math.max(0, 1 - Math.abs(hr - 17.6) / 1.2) + Math.max(0, 1 - Math.abs(hr - 7.2) / 1) * 0.6;
      this.dayLight = day;
      if (day > 0.01 || dusk > 0.01) {
        for (const [x0, y0, x1, y1] of [[292, 100, 632, 448], [692, 100, 1073, 448], [1147, 100, 1463, 448]]) {
          const gr = g.createLinearGradient(0, y0 * k, 0, y1 * k);
          gr.addColorStop(0, `rgba(${Math.round(150 + 60 * dusk)},${Math.round(165 - 30 * dusk)},${Math.round(185 - 90 * dusk)},${0.5 * day + 0.3 * dusk})`);
          gr.addColorStop(1, `rgba(${Math.round(110 + 80 * dusk)},${Math.round(120 - 20 * dusk)},${Math.round(135 - 70 * dusk)},${0.32 * day + 0.2 * dusk})`);
          g.fillStyle = gr; g.fillRect(x0 * k, y0 * k, (x1 - x0) * k, (y1 - y0) * k);
        }
        glow(880, 760, 420, '150,165,185', 0.12 * day); glow(1300, 640, 300, '150,165,185', 0.08 * day);
      }
      rain([[292, 100, 632, 448], [692, 100, 1073, 448], [1147, 100, 1463, 448]], 260);
      if (day < 0.8) twinkle([[1018, 208, 'red'], [893, 275, 'red'], [430, 352, 'w', 1.3], [760, 265, 'w', 0.7], [905, 360, 'w', 1.1], [1180, 300, 'w', 0.9], [1352, 340, 'w', 1.7], [1300, 230, 'w', 0.5], [640, 390, 'w', 2.1], [995, 330, 'w', 0.8]]);
      glow(790, 425, 70, '255,190,110', 0.22 * flick(1));
      glow(665, 620, 40, '255,170,80', 0.35 * flick(2)); glow(1625, 835, 70, '255,170,80', 0.3 * flick(3)); glow(18, 548, 50, '255,170,80', 0.3 * flick(4));
      // the studio monitor: its picture changes now and then, and the glow on the wall with it
      if (!(this.monT > t)) { this.monT = t + 0.5 + Math.random() * 2.5; this.monA = 0.09 + Math.random() * 0.1; this.monC = Math.random() < 0.25 ? '255,150,90' : '90,140,255'; }
      glow(492, 428, 70, this.monC || '90,140,255', (this.monA || 0.12) + 0.02 * Math.sin(t * 9)); glow(492, 470, 120, this.monC || '90,140,255', (this.monA || 0.12) * 0.35);
      const p = 0.5 + 0.5 * Math.sin(t * 1.6); g.fillStyle = `rgba(160,60,255,${0.08 + 0.1 * p})`; g.fillRect(0, 452 * k, 330 * k, 18 * k);
      glow(1375, 300, 60, '255,190,120', 0.1 * flick(5)); glow(1445, 285, 60, '255,190,120', 0.1 * flick(6));
    } else if (this.room === 'studio') {
      rain([[442, 0, 488, 545], [1185, 0, 1252, 545], [1430, 0, 1530, 545], [1540, 0, 1672, 545], [488, 0, 1185, 258], [1252, 0, 1430, 300]], 220);
      twinkle([[1245, 108, 'red'], [775, 200, 'red'], [1352, 255, 'red'], [1622, 200, 'red'], [1450, 260, 'w', 1.2], [535, 180, 'w', 0.8], [1600, 330, 'w', 1.6], [1560, 470, 'w', 0.6]]);
      glow(170, 458, 90, '255,200,120', 0.18 * flick(1)); glow(195, 690, 45, '255,170,80', 0.35 * flick(2));
      const beat = this.playing ? Math.max(0, 1 - ((this.engine.ctx.currentTime - this.t0) * this.song.bpm / 60 % 1) * 4) : 0;
      const kick = this.playing && this.song.drums.kick[(this.step + 16) % 16] ? beat : 0;
      glow(348, 476, 70, '255,220,170', 0.12 * kick); glow(1340, 476, 70, '255,220,170', 0.12 * kick);
      // pads light with the drum hits
      for (let i = 0; i < 8; i++) { const row = DRUM_ROWS[i][0]; const on = this.playing && this.song.drums[row][(this.step + 16) % 16]; if (on) glow(1123 + (i % 4) * 35, 722 + Math.floor(i / 4) * 24, 22, '255,180,90', 0.5 * beat); }
      const p = 0.5 + 0.5 * Math.sin(t * 1.4); g.fillStyle = `rgba(170,60,255,${0.06 + 0.08 * p})`; g.fillRect(0, 392 * k, 262 * k, 12 * k); g.fillRect(1185 * k, 556 * k, 487 * k, 16 * k);
    } else if (this.room === 'rec') {
      glow(88, 472, 80, '255,200,120', 0.2 * flick(1)); glow(1450, 488, 80, '255,200,120', 0.2 * flick(2)); glow(1232, 462, 30, '255,210,150', 0.3 * flick(3));
      const lev = this.playing ? 0.5 + 0.5 * Math.abs(Math.sin(this.engine.ctx.currentTime * this.song.bpm / 60 * Math.PI)) : 0.15;
      for (const [x, y] of [[735, 637], [783, 637], [835, 637], [887, 637], [939, 637], [993, 637], [145, 632], [147, 733], [1612, 703]]) glow(x, y, 30, '255,170,60', 0.15 + 0.3 * lev * (0.8 + 0.2 * Math.sin(x)));
    }
    g.globalCompositeOperation = 'source-over';
  }
  // ---------------------------------------------------------- the app on the monitor
  tabs() { return this.isRec ? ['drums', 'bass', 'lead', 'chords', 'mix'] : ['drums', 'bass', 'lead', 'chords']; }
  grid() {
    const S = this.song;
    if (this.tab === 'drums') return { rows: DRUM_ROWS.map(r => r[1]), cols: 16, get: (r, c) => S.drums[DRUM_ROWS[r][0]][c], set: (r, c) => { const a = S.drums[DRUM_ROWS[r][0]]; a[c] = a[c] ? 0 : 1; } };
    if (this.tab === 'bass' || this.tab === 'lead') {
      const a = S[this.tab]; const rows = []; for (let d = 7; d >= 0; d--) rows.push(NOTE[(S.key + SCALE[d % 7]) % 12] + (d === 7 ? "'" : ''));
      return { rows, cols: 16, get: (r, c) => a[c] === 7 - r, set: (r, c) => { a[c] = a[c] === 7 - r ? -1 : 7 - r; } };
    }
    if (this.tab === 'chords') return { rows: ROMAN.map((n, d) => `${n}  ${NOTE[(S.key + SCALE[d]) % 12]}`), cols: 4, get: (r, c) => S.chords[c] === r, set: (r, c) => { S.chords[c] = r; } };
    const keys = ['drums', 'bass', 'lead', 'chords', 'verb'];
    return { rows: ['DRUMS', 'BASS', 'LEAD', 'CHORDS', 'REVERB'], cols: 10, get: (r, c) => Math.round((S.mix[keys[r]] ?? 0.8) * 10) > c, set: (r, c) => { S.mix[keys[r]] = (c + 1) / 10; this.player?.applyMix(); } };
  }
  // layout of the app canvas (1368 x 652)
  geo() { const G = this.grid(); const x0 = 150, y0 = 96, w = 1368 - x0 - 24, h = 652 - y0 - 64; return { G, x0, y0, cw: w / G.cols, rh: h / G.rows.length }; }
  buttons() {
    const S = this.song, B = [];
    let x = 18;
    const add = (id, label, w, on) => { B.push({ id, label, x, y: 14, w, h: 52, on }); x += w + 8; };
    add('play', this.playing ? '■ STOP' : '▶ PLAY', 118, this.playing);
    add('bpm-', '−', 40); add('bpmv', `${S.bpm} BPM`, 110); add('bpm+', '+', 40);
    add('key-', '−', 40); add('keyv', `${NOTE[S.key]}m ${CAMELOT_MINOR[S.key]}`, 110); add('key+', '+', 40);
    add('swing', S.swing ? 'SWING ON' : 'SWING OFF', 110, !!S.swing);
    for (const t of this.tabs()) add('tab:' + t, t.toUpperCase(), 90, this.tab === t);
    const snd = this.tab === 'bass' ? S.bassSound.toUpperCase() : this.tab === 'lead' ? S.leadSound.toUpperCase() : this.tab === 'chords' ? (S.pad ? 'PAD ON' : 'PAD OFF') : null;
    if (snd) add('sound', snd, 104, true);
    B.push({ id: 'bounce', label: this.bouncing ? `BOUNCING ${Math.round((this.bounceF || 0) * 100)}%` : 'BOUNCE ⤓', x: 1368 - 170, y: 14, w: 152, h: 52, on: true, hot: true });
    return B;
  }
  drawApp() {
    const g = this.ag, W = 1368, H = 652, S = this.song;
    g.fillStyle = '#0b0c10'; g.fillRect(0, 0, W, H);
    const grd = g.createLinearGradient(0, 0, 0, 80); grd.addColorStop(0, '#191b24'); grd.addColorStop(1, '#101117'); g.fillStyle = grd; g.fillRect(0, 0, W, 80);
    g.textBaseline = 'middle'; g.textAlign = 'center';
    this.btns = this.buttons();
    for (const b of this.btns) {
      const sel = this.navFocus === false && this.cur.r === -1 && this.btns[this.cur.c] === b;
      g.fillStyle = b.hot ? '#ff2a3a' : b.on ? '#2a2f42' : '#1a1c25'; g.fillRect(b.x, b.y, b.w, b.h);
      if (sel) { g.strokeStyle = '#ffd34a'; g.lineWidth = 3; g.strokeRect(b.x + 1.5, b.y + 1.5, b.w - 3, b.h - 3); }
      g.fillStyle = b.hot ? '#fff' : b.on ? '#fff' : '#a8acbd'; g.font = '700 20px "Barlow Condensed", system-ui, sans-serif'; g.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1);
    }
    const { G, x0, y0, cw, rh } = this.geo();
    g.textAlign = 'right'; g.font = '600 19px "Barlow Condensed", system-ui, sans-serif';
    for (let r = 0; r < G.rows.length; r++) {
      const y = y0 + r * rh;
      g.fillStyle = r % 2 ? '#12131a' : '#15171f'; g.fillRect(x0, y, cw * G.cols, rh);
      g.fillStyle = '#9aa0b4'; g.fillText(G.rows[r], x0 - 14, y + rh / 2);
      for (let c = 0; c < G.cols; c++) {
        const x = x0 + c * cw, on = G.get(r, c), beat = G.cols === 16 && c % 4 === 0;
        const playCol = this.playing && G.cols === 16 && c === this.step;
        g.fillStyle = on ? (this.tab === 'drums' ? '#ff3b4e' : this.tab === 'mix' ? '#38d39f' : '#ffb23a') : beat ? '#242737' : '#1c1e29';
        if (playCol && on) g.fillStyle = '#fff2b0';
        const pad = 4; g.fillRect(x + pad, y + pad, cw - pad * 2, rh - pad * 2);
        if (playCol && !on) { g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(x + pad, y + pad, cw - pad * 2, rh - pad * 2); }
        if (this.navFocus === false && this.cur.r === r && this.cur.c === c) { g.strokeStyle = '#ffd34a'; g.lineWidth = 3; g.strokeRect(x + pad - 1, y + pad - 1, cw - pad * 2 + 2, rh - pad * 2 + 2); }
      }
    }
    if (this.tab === 'chords') { g.textAlign = 'center'; g.fillStyle = '#6f7488'; g.font = '600 17px "Barlow Condensed", system-ui'; for (let c = 0; c < 4; c++) g.fillText(`BAR ${c + 1}`, x0 + (c + 0.5) * cw, y0 - 14); }
    else if (G.cols === 16) { g.textAlign = 'center'; g.fillStyle = '#6f7488'; g.font = '600 16px "Barlow Condensed", system-ui'; for (let c = 0; c < 16; c += 4) g.fillText(String(c / 4 + 1), x0 + (c + 0.5) * cw, y0 - 14); }
    g.textAlign = 'left'; g.fillStyle = '#7d8296'; g.font = '500 18px "Barlow Condensed", system-ui';
    const kitNote = this.kit ? (Object.values(this.kit.src).includes('chatgpt') ? 'Kit: ChatGPT sounds' : 'Kit: built-in sounds') : '';
    const hint = this.tab === 'chords' ? 'Pick one chord per bar. Bass and lead follow the chords.' : this.tab === 'mix' ? 'Balance the parts and the reverb, then bounce.' : this.tab === 'drums' ? 'Tap steps to switch hits on. Four steps = one beat.' : 'One note per step. Notes move with the chord in each bar.';
    g.fillText(`${hint}   ·   ${kitNote}`, 24, H - 30);
    g.textAlign = 'right'; g.fillStyle = '#ff5566'; g.fillText(this.isRec ? 'STUDIO A' : 'FLOORFILLER STUDIO', W - 24, H - 30);
  }
  appPointer(e) {
    e.preventDefault(); this.engine.resume?.();
    const r = this.app.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width * 1368, y = (e.clientY - r.top) / r.height * 652;
    if (!this.zoom && this.zoomT < 0.5) { this.lean(); return; }
    for (const b of this.btns || []) if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { this.press(b.id); return; }
    const { G, x0, y0, cw, rh } = this.geo();
    const c = Math.floor((x - x0) / cw), rr = Math.floor((y - y0) / rh);
    if (c >= 0 && c < G.cols && rr >= 0 && rr < G.rows.length) { G.set(rr, c); this.cur = { r: rr, c }; this.changed(); }
  }
  press(id) {
    const S = this.song;
    if (id === 'play') this.toggle();
    else if (id === 'bpm-') S.bpm = Math.max(118, S.bpm - 1);
    else if (id === 'bpm+') S.bpm = Math.min(136, S.bpm + 1);
    else if (id === 'key-') S.key = (S.key + 11) % 12;
    else if (id === 'key+') S.key = (S.key + 1) % 12;
    else if (id === 'swing') S.swing = S.swing ? 0 : 0.2;
    else if (id.startsWith('tab:')) { this.tab = id.slice(4); this.cur = { r: 0, c: 0 }; }
    else if (id === 'sound') {
      if (this.tab === 'bass') S.bassSound = S.bassSound === 'bass' ? 'reese' : 'bass';
      else if (this.tab === 'lead') S.leadSound = { organ: 'lead', lead: 'vox', vox: 'organ' }[S.leadSound] || 'organ';
      else if (this.tab === 'chords') S.pad = S.pad ? 0 : 1;
    } else if (id === 'bounce') this.doBounce();
    this.changed();
  }
  changed() { this.saveSoon(); this.drawApp(); }
  saveSoon() { clearTimeout(this._st); this._st = setTimeout(() => this.persist(), 400); }
  // ---------------------------------------------------------- live playback (a 4-bar loop of the Drop)
  toggle() { if (this.playing) this.stop(); else this.start(); if (this.navItems && this.navItems[0]) this.navItems[0].textContent = this.playing ? 'STOP' : 'PLAY'; this.drawApp(); }
  start() {
    const ctx = this.engine.ctx; this.engine.resume?.();
    this.player = new Player(ctx, this.kit, this.song, { live: true }); this.player.out.connect(ctx.destination);
    this.playing = true; this.t0 = ctx.currentTime + 0.08; this.nextBar = 0;
    this.schedule();
  }
  stop() {
    if (!this.playing) return; this.playing = false; this.step = -1;
    const p = this.player; if (p) { const t = this.engine.ctx.currentTime; p.out.gain.setTargetAtTime(0, t, 0.03); setTimeout(() => p.out.disconnect(), 400); }
    this.player = null;
  }
  schedule() {
    const ctx = this.engine.ctx, barT = 240 / this.song.bpm;
    while (this.t0 + this.nextBar * barT < ctx.currentTime + 0.25) {
      const b = this.nextBar; this.player.bar(this.t0 + b * barT, b, { drums: true, kick: true, bass: true, lead: true, pad: true });
      this.nextBar++;
    }
    const pos = (ctx.currentTime - this.t0) / (barT / 16);
    this.step = pos < 0 ? -1 : Math.floor(pos) % 16;
    if (Math.abs(barT - this._barT) > 1e-6 && this._barT) { this.t0 = ctx.currentTime - ((ctx.currentTime - this.t0) / this._barT % 1) * barT; this.nextBar = Math.ceil((ctx.currentTime - this.t0) / barT); }
    this._barT = barT;
  }
  // ---------------------------------------------------------- bounce to the record bag
  async doBounce() {
    if (this.bouncing) return;
    this.bouncing = true; this.bounceF = 0; this.drawApp(); this.say('Bouncing the full track (104 bars)…');
    try {
      const song = JSON.parse(JSON.stringify(this.song));
      const tracks = this.save.home.tracks;
      const n = tracks.length;
      const tr = { id: 'home' + Date.now().toString(36), title: NAMES[n % NAMES.length], song };
      const audio = await bounce(this.kit, song, f => { this.say(`Bouncing “${tr.title}”… ${Math.round(f * 100)}%`); this.bounceF = f; });
      tracks.push(tr); while (tracks.length > 4) { const old = tracks.shift(); const i = TRACKS.findIndex(t => t.id === old.id); if (i >= 0) TRACKS.splice(i, 1); }
      this.persist();
      this.addTrack(tr, true, audio);
      this.say(`“${tr.title}” is in your record bag (${song.bpm} BPM, ${NOTE[song.key]}m). Play it out tonight.`);
      this.toast?.(`New record: ${tr.title}`);
    } catch (e) { console.error(e); this.say('The bounce failed: ' + (e.message || e)); }
    this.bouncing = false; this.drawApp();
  }
  // a home track in the bag: rendered from its saved pattern the first time a deck wants it
  addTrack(tr, fresh, audio) {
    if (TRACKS.find(t => t.id === tr.id)) return;
    const s = tr.song; let cache = audio || null;
    const energy = Math.max(3, Math.min(9, Math.round(3 + (s.bpm - 120) / 3 + s.drums.kick.reduce((a, b) => a + b, 0) / 4 + (s.bassSound === 'reese' ? 1 : 0))));
    const t = {
      id: tr.id, title: tr.title, artist: 'You (home studio)', genre: s.swing ? 'garage' : 'tribal', bpm: s.bpm, key: s.key, energy, home: true,
      camelot: CAMELOT_MINOR[s.key], keyName: NOTE[s.key] + 'm', seconds: 104 * 240 / s.bpm,
      make: async () => { if (!cache) { if (!this.kit) this.kit = await loadKit(this.base, this.engine.ctx); cache = await bounce(this.kit, s); } return { L: cache.L.slice(), R: cache.R.slice(), sr: cache.sr }; },
    };
    TRACKS.push(t);
  }
  // ---------------------------------------------------------- controller / keyboard
  input(k) {
    // k: 'up' 'down' 'left' 'right' 'ok' 'back' 'play' 'alt' 'tabL' 'tabR' 'bounce' 'slower' 'faster'
    if (this.room === 'flat') {
      const n = this.navItems.length;
      if (k === 'left' || k === 'up') this.sel = (this.sel + n - 1) % n;
      else if (k === 'right' || k === 'down') this.sel = (this.sel + 1) % n;
      else if (k === 'ok') this.navItems[this.sel].click();
      else if (k === 'back') this.onExit();
      this.mark(); return;
    }
    if (k === 'back') { if (this.navFocus === false) { this.navFocus = true; this.mark(); this.drawApp(); return; } this.go('flat'); return; }
    if (k === 'play') { this.toggle(); return; }
    if (k === 'bounce') { this.doBounce(); return; }
    if (k === 'slower') { this.press('bpm-'); return; } if (k === 'faster') { this.press('bpm+'); return; }
    if (k === 'tabL' || k === 'tabR') { const T = this.tabs(); this.tab = T[(T.indexOf(this.tab) + (k === 'tabR' ? 1 : T.length - 1)) % T.length]; this.cur = { r: 0, c: Math.min(this.cur.c, this.grid().cols - 1) }; this.changed(); return; }
    if (k === 'alt') { this.press('sound'); return; }
    if (this.navFocus !== false) {
      // focus on the bar below: left/right picks, ok presses, up goes into the app
      const n = this.navItems.length;
      if (k === 'left') this.sel = (this.sel + n - 1) % n; else if (k === 'right') this.sel = (this.sel + 1) % n;
      else if (k === 'ok') this.navItems[this.sel].click();
      else if (k === 'up') { this.navFocus = false; if (!this.zoom) this.lean(); this.cur = { r: 0, c: 0 }; }
      this.mark(); this.drawApp(); return;
    }
    const G = this.grid(), nb = this.btns.length;
    if (this.cur.r === -1) {
      if (k === 'left') this.cur.c = (this.cur.c + nb - 1) % nb; else if (k === 'right') this.cur.c = (this.cur.c + 1) % nb;
      else if (k === 'down') this.cur = { r: 0, c: 0 }; else if (k === 'ok') this.press(this.btns[this.cur.c].id);
    } else {
      if (k === 'left') this.cur.c = (this.cur.c + G.cols - 1) % G.cols; else if (k === 'right') this.cur.c = (this.cur.c + 1) % G.cols;
      else if (k === 'up') { if (this.cur.r === 0) this.cur = { r: -1, c: 0 }; else this.cur.r--; }
      else if (k === 'down') { if (this.cur.r >= G.rows.length - 1) { this.navFocus = true; this.mark(); } else this.cur.r++; }
      else if (k === 'ok') { G.set(this.cur.r, this.cur.c); this.changed(); }
    }
    this.drawApp();
  }
}
