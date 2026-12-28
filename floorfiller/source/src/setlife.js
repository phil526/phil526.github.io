// FLOORFILLER • what happens on the floor besides the mixing (v0.10):
//   tricks   – bass swaps, filter builds, echo-outs, loop rolls and vinyl cuts are spotted and scored
//   floor    – two groups share the floor (tribal heads and the garage crowd); keep both happy
//   requests – shouted asks from the floor, with a time limit
//   events   – things that go wrong (or right) mid-set: needle jumps, power dips, the MC, the next DJ, last orders
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

export const DIFFICULTY = {
  easy:   { label: 'Easy', cool: 0.65, events: [120, 170], reqs: [80, 110], reqTime: 110, score: 0.8, wreckMs: 70 },
  normal: { label: 'Normal', cool: 1, events: [80, 120], reqs: [60, 85], reqTime: 85, score: 1, wreckMs: 60 },
  pro:    { label: 'Pro', cool: 1.4, events: [55, 85], reqs: [45, 65], reqTime: 65, score: 1.5, wreckMs: 45 },
};

// a little seeded random so a daily set (and tests) are repeatable
export function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

export class SetLife {
  constructor(session) {
    this.s = session; const s = session;
    this.diff = DIFFICULTY[s.opts.difficulty] || DIFFICULTY.normal;
    this.rand = rng(s.opts.seed || (Date.now() & 0xffffff));
    // the floor: share of the room that came for tribal (the rest came for garage) and how restless each group is
    const v = s.L.venue;
    this.tribalShare = v === 'loft' ? 0.45 : v === 'box' ? 0.55 : 0.5;
    this.want = { tribal: 0, garage: 0 };
    this.lastGenre = null;
    this.tricks = 0; this.trickLog = new Set(); this.trickT = {};
    this.lowState = [null, null]; this.lowT = [[-9, -9], [-9, -9]];   // per channel: time it last went [cut, on]
    this.buildFilt = 0; this.echoT = -99; this.scr = [{ on: false, t0: 0, moved: false }, { on: false, t0: 0, moved: false }]; this.cuts = []; this.scrBusy = 0;
    this.req = null; this.reqsDone = 0; this.reqsMissed = 0; this.nextReq = 40 + this.gap(this.diff.reqs);
    this.ev = null; this.evDone = 0; this.nextEv = 70 + this.gap(this.diff.events) * 0.5;
    this.mcUntil = -1; this.judgeNext = false;
  }
  gap([a, b]) { return a + this.rand() * (b - a); }
  get quiet() { return this.s.quiet; }
  // -------------------------------------------------------------------------------- every frame
  update(dt, mi, master, a) {
    const s = this.s, e = s.e, t = s.time;
    // ---- the floor's two groups
    if (master && a[master.idx] > 0.3) {
      const g = master.track.genre, o = g === 'tribal' ? 'garage' : 'tribal';
      const share = g === 'tribal' ? this.tribalShare : 1 - this.tribalShare;   // the bigger the other group, the sooner they get restless
      this.want[o] = clamp(this.want[o] + dt / (55 + 60 * share), 0, 1.2);
      this.want[g] = Math.max(0, this.want[g] - dt / 25);
      if (this.lastGenre && g !== this.lastGenre && this.want[g] > 0.5) { s.toast(g === 'tribal' ? 'THE DRUMMERS ARE BACK' : 'GARAGE MASSIVE!', 'good', 'you switched it up just in time'); s.energy = clamp(s.energy + 0.05, 0, 1); s.score += 120 * s.mult; }
      this.lastGenre = g;
    }
    // ---- tricks
    this.spotTricks(dt, mi, master, a);
    // ---- requests and events (none while the lesson is talking)
    if (!this.quiet) {
      if (!this.req && t > this.nextReq && master) this.newRequest(master);
      if (this.req) { this.req.left -= dt; if (this.req.left <= 0) this.missRequest(); }
      if (!this.ev && t > this.nextEv && master) this.newEvent(master, a);
      if (this.ev) this.tickEvent(dt, mi, master, a);
    }
  }
  // how the floor's split pulls the target energy (restless groups hold the room back)
  floorFactor() { const m = Math.max(this.want.tribal, this.want.garage); return 1 - 0.28 * clamp((m - 0.55) / 0.45, 0, 1); }
  restless() { return this.want.tribal > 0.55 ? 'tribal' : this.want.garage > 0.55 ? 'garage' : null; }
  // -------------------------------------------------------------------------------- tricks
  trick(id, label, sub, pts, key = id) {
    const s = this.s, t = s.time;
    if (t - (this.trickT[key] ?? -99) < 12) return false;
    this.trickT[key] = t; this.tricks++; this.trickLog.add(id);
    s.score += pts * s.mult * this.diff.score; s.energy = clamp(s.energy + 0.04, 0, 1);
    s.mult = Math.min(4, s.mult + 0.1);
    s.toast(label, 'trick', sub);
    s.lastTrick = { id, t };
    if (this.ev && this.ev.onTrick) this.ev.onTrick(id);
    return true;
  }
  spotTricks(dt, mi, master, a) {
    const s = this.s, e = s.e, t = s.time, [A, B] = e.decks;
    // bass swap: one channel's low comes in while the other's goes out, within a beat or two, with both records playing
    for (let i = 0; i < 2; i++) {
      const lv = e.ch[i].eq[0], st = lv < 0.22 ? 'cut' : lv > 0.4 ? 'on' : this.lowState[i];
      if (st !== this.lowState[i]) { this.lowState[i] = st; if (st) this.lowT[i][st === 'cut' ? 0 : 1] = t; }
    }
    if (A.playing && B.playing && a[0] > 0.15 && a[1] > 0.15) {
      for (let i = 0; i < 2; i++) {
        const j = 1 - i, inT = this.lowT[i][1], outT = this.lowT[j][0];
        if (t - inT < 0.3 && Math.abs(inT - outT) < 1.6 && this.lowState[j] === 'cut') this.trick('bassswap', 'BASS SWAP', 'lows traded in one move', 220, 'bassswap');
      }
    }
    // filter build: the master's filter swept during the build ...
    if (master && mi.section === 'Build') this.buildFilt = Math.max(this.buildFilt, Math.abs(e.ch[master.idx].filter));
    else if (mi.section !== 'Drop') this.buildFilt = 0;
    // echo: remember when it was last feeding
    const fx = e.fx; if (fx.on && fx.type === 'echo') this.echoT = t;
    // echo out: a record that was in the room fades to nothing while the echo is (or just was) feeding
    this.loudT = this.loudT || [-9, -9]; this.fadeDone = this.fadeDone || [true, true];
    for (let i = 0; i < 2; i++) {
      if (a[i] > 0.15) { this.loudT[i] = t; this.fadeDone[i] = false; }
      else if (a[i] < 0.02 && !this.fadeDone[i]) {
        this.fadeDone[i] = true;
        if (t - this.loudT[i] < 1.5 && t - this.echoT < 2.5 && a[1 - i] > 0.2 && (fx.target === 'M' || fx.target === e.decks[i].name)) this.trick('echoout', 'ECHO OUT', 'the old record echoed away', 220);
      }
    }
    // loop roll: the master looped down to a beat or less in the build
    if (master && master.loop.on && master.loop.beats <= 1 && mi.section === 'Build') this.trick('looproll', 'LOOP ROLL', 'tension, tightened', 200);
    // vinyl cuts: short scratches on a record the crowd can hear, in a groove or a drop
    for (let i = 0; i < 2; i++) {
      const d = e.decks[i], sc = this.scr[i];
      if (d.scratching && !sc.on) { sc.on = true; sc.t0 = t; sc.moved = false; }
      if (d.scratching && Math.abs(d.rep.vel || 0) > 0.35) sc.moved = true;
      if (d.scratching && a[i] > 0.25) this.scrBusy += dt;
      if (!d.scratching && sc.on) {
        sc.on = false; const len = t - sc.t0;
        if (sc.moved && len > 0.08 && len < 2.5 && a[i] > 0.25 && d.vinyl && /Groove|Drop/.test(mi.section)) { this.cuts.push(t); }
      }
    }
    this.cuts = this.cuts.filter(x => t - x < 8);
    if (this.cuts.length >= 3) { this.cuts = []; this.trick('cuts', 'CUTS', 'scratching on the beat', 200); }
    this.scrBusy = Math.max(0, this.scrBusy - dt * 0.35);
    if (this.scrBusy > 4.5) { this.scrBusy = 0; s.energy = clamp(s.energy - 0.06, 0, 1); s.toast('LET IT PLAY', 'bad', 'too much scratching loses the groove'); }
  }
  // called by the session when the drop lands / the mix completes
  onDrop(deck) {
    const s = this.s, e = s.e;
    if (this.buildFilt > 0.35 && Math.abs(e.ch[deck.idx].filter) < 0.12) this.trick('filterbuild', 'FILTER BUILD', 'swept up and let go on the drop', 260);
    this.buildFilt = 0;
    if (s.time < this.mcUntil) { this.mcUntil = -1; s.score += 600 * s.mult; s.toast('MC: "BIG UP THE DJ!"', 'good', 'drop on the MC\'s call: double points'); this.evDone++; this.clearEvent(true); }
  }
  onMix(from, to, grade) {
    const s = this.s, e = s.e, t = s.time;
    if (t - this.echoT < 2.5 && (e.fx.target === 'M' || e.fx.target === from.name)) this.trick('echoout', 'ECHO OUT', 'the old record echoed away', 220);
    if (from.loop.on && from.loop.beats >= 4) this.trick('loopmix', 'LOOP MIX', 'held the outro on a loop', 160);
    if (this.req && this.req.test(to.track)) this.hitRequest();
    if (this.ev && this.ev.onMix) this.ev.onMix(grade, to);
  }
  // -------------------------------------------------------------------------------- requests
  newRequest(master) {
    const s = this.s, r = this.restless(), en = master.track.energy;
    const pool = [];
    if (r === 'garage') pool.push({ text: 'GARAGE!', sub: 'the garage crowd wants a two-step', test: t => t.genre === 'garage', badge: t => t.genre === 'garage' }, { text: 'GARAGE!', sub: 'the garage crowd wants a two-step', test: t => t.genre === 'garage', badge: t => t.genre === 'garage' });
    if (r === 'tribal') pool.push({ text: 'DRUMS!', sub: 'the tribal heads want the percussion back', test: t => t.genre === 'tribal', badge: t => t.genre === 'tribal' }, { text: 'DRUMS!', sub: 'the tribal heads want the percussion back', test: t => t.genre === 'tribal', badge: t => t.genre === 'tribal' });
    if (s.L.venue !== 'loft' && en <= 7) pool.push({ text: 'HARDER!', sub: `something bigger than energy ${en}`, test: t => t.energy > en, badge: t => t.energy > en });
    if (s.L.venue === 'loft' || en >= 7) pool.push({ text: 'TAKE IT DEEPER', sub: `something calmer than energy ${en}`, test: t => t.energy < en, badge: t => t.energy < en });
    if (master.track.genre === 'garage') pool.push({ text: 'REWIND!', sub: 'pull it up and run it again (B / REWIND)', action: 'rewind', test: () => false, badge: () => false });
    pool.push({ text: 'KEEP IT IN KEY', sub: 'your next mix must be green in the crate', key: true, test: t => s.lastKeyDist <= 1, badge: t => false });
    const p = pool[Math.floor(this.rand() * pool.length)];
    this.req = { ...p, left: this.diff.reqTime, total: this.diff.reqTime };
    s.e.playCrowd('cheerS', 0.35, (this.rand() - 0.5) * 1.2);
  }
  hitRequest() {
    const s = this.s; s.score += 350 * s.mult * this.diff.score; s.energy = clamp(s.energy + 0.08, 0, 1);
    s.toast('REQUEST DONE', 'good', this.req.text.toLowerCase().replace(/!$/, '') + ' — the floor goes up');
    if (/GARAGE/.test(this.req.text)) this.want.garage = 0; if (/DRUMS/.test(this.req.text)) this.want.tribal = 0;
    this.req = null; this.reqsDone++; this.nextReq = this.s.time + this.gap(this.diff.reqs);
    s.e.playCrowd('cheerS', 0.7);
  }
  missRequest() {
    const s = this.s; s.energy = clamp(s.energy - 0.06, 0, 1); s.toast('THEY GAVE UP ASKING', 'bad', `nobody heard "${this.req.text.toLowerCase()}"`);
    this.req = null; this.reqsMissed++; this.nextReq = s.time + this.gap(this.diff.reqs);
  }
  onRewind(ok) { if (this.req && this.req.action === 'rewind' && ok) this.hitRequest(); if (this.ev && this.ev.onRewind) this.ev.onRewind(ok); }
  onHorn(ok) { if (this.ev && this.ev.onHorn) this.ev.onHorn(ok); }
  // -------------------------------------------------------------------------------- events
  clearEvent(done) { this.ev = null; this.nextEv = this.s.time + this.gap(this.diff.events); }
  newEvent(master, a) {
    const s = this.s, e = s.e, [A, B] = e.decks, mixing = A.playing && B.playing && a[0] > 0.1 && a[1] > 0.02;
    const other = e.decks[1 - master.idx];
    const kinds = ['mc', 'mc', 'power', 'next'];
    if (other.playing && other.data && a[other.idx] < 0.05) kinds.push('skip', 'skip');      // the cued record jumps: fix it before it goes out
    if (s.L.venue !== 'field') kinds.push('lastorders');
    const k = kinds[Math.floor(this.rand() * kinds.length)];
    const vinyl = master.vinyl;
    if (k === 'skip') {
      const d = other; d.seek(d.pos() + d.data.spb * 0.5);
      s.toast(vinyl ? 'NEEDLE JUMPED' : 'USB HICCUP', 'bad', `deck ${d.idx + 1} slipped half a beat: get it back in time before you bring it in`);
      this.ev = { kind: 'skip', label: vinyl ? 'Needle jumped on deck ' + (d.idx + 1) : 'Deck ' + (d.idx + 1) + ' slipped', left: 20, total: 20, d,
        check: () => s.phaseMs != null && s.phaseMs < 18, win: 'BACK IN TIME', pts: 260 };
    } else if (k === 'power') {
      // the master browns out: it sags and comes back. Air horn to keep them with you.
      const d = master, p0 = d.pitch; let tt = 0;
      const iv = setInterval(() => { tt += 0.04; const k2 = tt < 0.5 ? tt / 0.5 : tt < 1.1 ? 1 : Math.max(0, 1 - (tt - 1.1) / 0.6); d.node.port.postMessage({ t: 'rate', v: (1 + p0) * (1 - 0.35 * k2) }); if (tt > 1.7) { clearInterval(iv); d.sendRate(); } }, 40);
      s.energy = clamp(s.energy - 0.07, 0, 1); e.playCrowd('groan', 0.8);
      s.toast('POWER DIP', 'bad', 'hit the AIR HORN to keep them with you');
      this.ev = { kind: 'power', label: 'Power dip: air horn!', left: 6, total: 6, onHorn: () => { s.energy = clamp(s.energy + 0.09, 0, 1); s.score += 200 * s.mult; s.toast('SAVED IT', 'good', 'the room roared back'); this.evDone++; this.clearEvent(true); } };
    } else if (k === 'mc') {
      this.mcUntil = s.time + 75; e.playCrowd('cheerL', 0.5);
      s.toast('MC ON THE MIC', 'good', '"make some noise!" — land a drop in the next 75 seconds for double points');
      this.ev = { kind: 'mc', label: 'MC: land a drop', left: 75, total: 75, quietEnd: true };
    } else if (k === 'next') {
      s.toast('THE NEXT DJ IS WATCHING', 'info', 'make your next mix a clean one (grade A)');
      this.ev = { kind: 'next', label: 'Next DJ watching: clean mix', left: 150, total: 150, onMix: g => { if (g.startsWith('A')) { s.score += 450 * s.mult; s.toast('RESPECT', 'good', 'the next DJ nods: that was clean'); this.evDone++; } else s.toast('THEY SAW THAT', 'bad', 'not your cleanest'); this.clearEvent(true); } };
    } else if (k === 'lastorders') {
      e.playCrowd('cheerS', 0.3);
      s.toast('LAST ORDERS', 'info', 'keep the crowd above 60% for 45 seconds or they head to the bar');
      this.ev = { kind: 'lastorders', label: 'Last orders: hold 60%', left: 45, total: 45, hold: 0 };
    }
  }
  tickEvent(dt, mi, master, a) {
    const s = this.s, ev = this.ev; ev.left -= dt;
    if (ev.kind === 'skip' && ev.check()) { s.score += ev.pts * s.mult; s.toast(ev.win, 'good', 'nice save'); this.evDone++; this.clearEvent(true); return; }
    if (ev.kind === 'skip' && a[ev.d.idx] > 0.3 && s.phaseMs != null && s.phaseMs > 30) { s.toast('IT WENT OUT LATE', 'bad', 'the slip hit the speakers'); s.energy = clamp(s.energy - 0.05, 0, 1); this.clearEvent(false); return; }
    if (ev.kind === 'lastorders') { if (s.energy >= 0.6) ev.hold += dt; }
    if (ev.left <= 0) {
      if (ev.kind === 'lastorders') {
        if (ev.hold >= 38) { s.score += 300 * s.mult; s.toast('THEY STAYED', 'good', 'nobody left for the bar'); this.evDone++; }
        else { s.toast('BAR RUSH', 'bad', 'a chunk of the floor went for a drink'); s.present *= 0.85; s.energy = clamp(s.energy - 0.08, 0, 1); }
      } else if (ev.kind === 'power') s.toast('THE ROOM COOLED', 'bad', 'no horn to cover the dip');
      else if (ev.kind === 'skip') s.toast('STILL OUT', 'bad', 'deck slipped and stayed slipped');
      else if (ev.kind === 'mc') { this.mcUntil = -1; }
      this.clearEvent(false);
    }
  }
  // the panel: request + event with time bars
  cards() {
    const out = [];
    if (this.req) out.push({ k: 'req', text: this.req.text, sub: this.req.sub, p: this.req.left / this.req.total });
    if (this.ev) out.push({ k: 'ev', text: this.ev.label, sub: '', p: Math.max(0, this.ev.left / this.ev.total) });
    return out;
  }
}
