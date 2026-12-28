// Back to back (v0.12): two DJs take turns, one record each. Against the computer, Lady Saffron mixes her records in
// on her turn (you see the faders and EQs move on your own mixer); on yours you mix the next one. With two players on
// one screen, PLAYER 1 and PLAYER 2 take turns on the same decks. Each mix is graded as usual and goes to whoever's
// turn it was; tricks and answered requests during your turn count for you.
import { keyDistance } from './audio/library.js';

const PTS = { 'A+': 5, A: 4, B: 3, C: 2, D: 0 };

export class B2B {
  // ctl: { session, engine, act(id, phase, v), loadTo(deck, id), tracks, toast(text, kind, sub) }
  constructor(mode, ctl) {
    this.mode = mode; this.c = ctl; this.s = ctl.session;
    this.names = mode === 'cpu' ? ['YOU', 'LADY SAFFRON'] : ['PLAYER 1', 'PLAYER 2'];
    this.turn = 0; this.score = [0, 0]; this.mixes = [[], []]; this.seen = 0; this.cpu = null;
    this.tricks0 = 0; this.reqs0 = 0;
    this.announce();
  }
  get cpuTurn() { return this.mode === 'cpu' && this.turn === 1; }
  announce() {
    const who = this.names[this.turn];
    this.c.toast(this.cpuTurn ? 'LADY SAFFRON IS ON' : `${who}: YOUR MIX`, 'info', this.cpuTurn ? 'watch her bring the next one in' : 'bring the next record in');
  }
  // called every frame in play
  update(dt) {
    const s = this.s;
    // a mix just finished: it belongs to whoever's turn it was, then the turn passes
    const log = (s.log || []).filter(e => e.kind === 'mix');
    if (log.length > this.seen) {
      const m = log[log.length - 1]; this.seen = log.length;
      const life = s.life, extra = (life.tricks - this.tricks0) * 1 + (life.reqsDone - this.reqs0) * 1;
      this.tricks0 = life.tricks; this.reqs0 = life.reqsDone;
      const p = (PTS[m.grade] ?? 2) + extra;
      this.score[this.turn] += p; this.mixes[this.turn].push(m.grade);
      this.c.toast(`${this.names[this.turn]} ${m.grade}`, m.grade.startsWith('A') ? 'good' : m.grade === 'D' ? 'bad' : 'info', `+${p} · ${this.score[0]} – ${this.score[1]}`);
      this.turn = 1 - this.turn;
      if (this.cpu && (this.cpu.stage === 'wait' || this.cpu.stage === 'done')) this.cpu = null;
      setTimeout(() => this.announce(), 1600);
    }
    // the computer finishes its own fade even after the turn has passed to you
    if (this.cpuTurn || (this.cpu && this.cpu.stage === 'mix')) this.cpuMix(dt);
    else if (this.cpu && this.cpu.stage === 'done') this.cpu = null;
  }
  // the computer's turn: pick a record, line it up, start it on the phrase and mix it over 32 bars
  cpuMix(dt) {
    const { engine, act, loadTo, tracks } = this.c, s = this.s;
    const C = this.cpu ||= { stage: 'wait', t: 0 };
    const out = C.O != null ? engine.decks[C.O] : engine.masterDeck(); if (!out || !out.data || !out.playing) return;
    const inn = engine.decks[1 - out.idx], bar = out.pos() / out.data.spb / 4, left = out.data.bars - bar;
    C.t += dt;
    if (C.stage === 'wait' && left < 44) {
      const pool = tracks.filter(t => !String(t.id).startsWith('home') && !s.played.has(t.id) && t.id !== out.track.id && Math.abs(t.bpm - out.track.bpm) < 9)
        .sort((a, b) => keyDistance(out.track, a) - keyDistance(out.track, b) + (Math.abs(a.energy - out.track.energy - 0.5) - Math.abs(b.energy - out.track.energy - 0.5)) * 0.6);
      const pick = pool[Math.floor(Math.random() * Math.min(3, pool.length))];
      if (!pick) return;
      C.stage = 'loading'; C.O = out.idx; C.pick = pick.id; act(`${inn.idx}.fader`, 'move', 0); act(`${inn.idx}.low`, 'move', 0);
      loadTo(inn.idx, pick.id).then(() => { C.stage = 'cue'; }).catch(() => { C.stage = 'wait'; });
    }
    if (C.stage === 'cue' && inn.data && inn.track?.id === C.pick) {
      // start on the next 16-bar phrase of the outgoing record, matched in tempo and phase (frames can be slow, so
      // aim at the phrase once and start a touch late if need be, already in step)
      if (C.at == null) { C.at = Math.ceil(bar / 16) * 16; if (C.at - bar < 0.25) C.at += 16; if (C.at > out.data.bars - 30) { C.at = Math.ceil(bar / 8) * 8; if (C.at - bar < 0.25) C.at += 8; } }
      if (bar - C.at > 2) C.at = null;   // the record jumped (a seek or a loop): aim again
      else if (bar >= C.at) {
        inn.seek(Math.max(0, bar - C.at) * 4 * inn.data.spb); inn.play(); inn.syncTo(out, true);
        C.stage = 'mix'; C.b0 = C.at;
      }
    }
    if (C.stage === 'mix') {
      const k = bar - C.b0, I = inn.idx, O = out.idx;
      // bars 0-8: bring the new record up with its bass cut; bar 16: swap the basslines; bars 16-28: fade the old one out
      act(`${I}.fader`, 'move', Math.min(0.85, k / 8 * 0.85));
      if (k >= 15.5 && k < 17) { const u = (k - 15.5) / 1.5; act(`${I}.low`, 'move', 0.5 * u); act(`${O}.low`, 'move', 0.5 * (1 - u)); }
      if (k >= 17) act(`${I}.low`, 'move', 0.5);
      if (k >= 16) act(`${O}.fader`, 'move', Math.max(0, 0.85 * (1 - (k - 16) / 12)));
      if (k >= 29) { act(`${O}.low`, 'move', 0.5); C.stage = 'done'; }
    }
  }
  result() {
    const [a, b] = this.score, w = a === b ? -1 : a > b ? 0 : 1;
    return { names: this.names, score: this.score, mixes: this.mixes, winner: w };
  }
}
