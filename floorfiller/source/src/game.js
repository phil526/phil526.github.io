// The DJ session: decks, mixer, what the crowd hears and how they feel about it.
// Scoring listens the way a crowd does: two records fighting (beats apart, basslines on top of each other),
// silence, the drop landing on the phrase, keys that clash, and whether the energy suits the room and the hour.
import { keyDistance } from './audio/library.js';
import { TRACKS } from './tracks.js';
import { SetLife } from './setlife.js';

const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const wrap = (x, m) => ((x % m) + m) % m;

export const LEVELS = {
  loft: {
    venue: 'loft', title: 'Warm-up at The Loft', when: 'Tuesday night, upstairs at The Depot',
    brief: 'Twelve people and a barman. Warm the room up: mix three records in without a trainwreck and grow the floor past thirty. Keep it deep, nothing above energy 7.',
    goals: [{ id: 'mixes', n: 3, text: 'Mix in 3 records' }, { id: 'crowd', n: 30, text: 'Grow the floor to 30 people' }, { id: 'warm', text: 'Keep the energy at 7 or under' }],
    start: ['bermondsey', 'gaunt'], maxEnergy: 7, crowdGrow: true,
  },
  box: {
    venue: 'box', title: 'Peak time in The Box', when: 'Saturday, 1:15am, main room',
    brief: 'The main room is rammed and the last DJ left it hot. Keep it there: four clean mixes, land two drops on the phrase, and keep the crowd above 70% for most of the set.',
    goals: [{ id: 'mixes', n: 4, text: 'Mix in 4 records' }, { id: 'drops', n: 2, text: 'Land 2 drops on the phrase' }, { id: 'hot', p: 0.7, text: 'Crowd above 70% for most of the set' }],
    start: ['congaline', 'thamestribe'], minEnergy: 6,
  },
  field: {
    venue: 'field', title: 'Main stage, sunset to dark', when: 'Saturday 8:20pm, Thames Estuary',
    brief: 'Sunset on the main stage, thousands in front of you. Take them from golden hour into the night: four mixes, build it up, and land a perfect drop after dark for the fireworks.',
    goals: [{ id: 'mixes', n: 4, text: 'Mix in 4 records' }, { id: 'night', text: 'Land a drop after dark' }, { id: 'peak', p: 0.85, text: 'Hit 85% crowd energy' }],
    start: ['rooftop', 'twostep'], night: true,
  },
  lesson: {
    venue: 'loft', title: 'Learn to mix', when: 'Afternoon, The Loft before doors', lesson: true, crowdGrow: true,
    brief: 'The room is yours before doors open. A step-by-step lesson: headphones, starting a record on the beat, matching it, the bass swap, then the tricks — a filter build and an echo out. Gold hands show you where to press.',
    goals: [], start: ['bermondsey', 'gaunt'], free: true,
  },
  b2b: {
    venue: 'box', title: 'Back to back with Lady Saffron', when: 'Thursday, Garage Thursdays in The Box', b2b: 'cpu',
    brief: 'One record each with Lady Saffron, the resident. She mixes hers in on her turn; you bring in the next one on yours. Every mix is graded: out-mix her.',
    goals: [{ id: 'b2bmix', n: 2, text: 'Mix in 2 records on your turns' }, { id: 'b2bwin', text: 'Out-score Lady Saffron' }, { id: 'peak', p: 0.75, text: 'Hit 75% crowd energy' }],
    start: ['sundayroast', 'pirate'], minEnergy: 4,
  },
  b2b2p: {
    venue: 'box', title: 'Back to back: 2 players', when: 'The Box, one set, two DJs', b2b: '2p', free: true,
    brief: 'Two DJs, one set. Take turns on the same decks: each of you brings in a record on your turn, and every mix is graded. Most points wins.',
    goals: [], start: ['congaline', 'thamestribe'],
  },
  free: { venue: 'box', title: 'Free play', when: '', brief: 'No goals. Just play.', goals: [], start: ['southwark', 'sundayroast'], free: true },
};

export class Session {
  constructor(engine, store, level, opts = {}) {
    this.e = engine; this.store = store; this.L = level; this.opts = opts;
    this.assist = opts.assist ?? 'tempo';     // off | tempo | full
    this.energy = level.venue === 'box' ? 0.72 : level.venue === 'field' ? 0.55 : 0.4; this.score = 0; this.mult = 1;
    this.events = []; this.popups = [];
    this.mixes = 0; this.drops = 0; this.synced = false; this.hotTime = 0; this.time = 0; this.peak = 0; this.nightDrop = false;
    this.silence = 0; this.wreck = 0; this.clash = 0; this.flam = 0;
    this.lastMaster = null; this.trans = null; this.played = new Set();
    this.hornT = -99; this.rewound = new Set(); this.night = 0;
    this.present = 0; this.lastBeat = {};
    this.goalState = {};
    this.kick = 0; this.dropHit = 0; this.aplus = 0; this.lastKeyDist = 9;
    this.life = new SetLife(this); this.diff = this.life.diff;
  }
  toast(text, kind = 'info', sub = '') { this.popups.push({ text, kind, sub, t: 0 }); }
  // ------------------------------------------------------------ the music, as the lights and crowd need it
  musicInfo() {
    const m = this.e.masterDeck();
    if (!m || !m.data) return { playing: false, beat: this.lastBeatV || 0, energy: 0, kick: 0, dropHit: this.dropHit, build: 0, breakdown: false, section: '' };
    const p = m.heardPos(), beat = p / m.data.spb, bar = Math.floor(beat / 4);
    const sec = m.data.sections.find(s => bar >= s.start && bar < s.start + s.bars) || m.data.sections[0];
    const ebar = m.data.energyN[Math.min(m.data.bars - 1, Math.max(0, bar))] || 0;
    const rate = m.track.energy / 9;
    const lvl = Math.min(1, this.e.audible(m.idx));
    const energy = clamp(ebar * (0.45 + 0.55 * rate) * (0.4 + 0.6 * lvl), 0, 1);
    const build = sec.name === 'Build' ? (bar - sec.start + (beat % 4) / 4) / sec.bars : 0;
    // kick envelope on each beat where the bar has a kick
    const bf = wrap(beat, 1);
    const hasKick = m.data.kickBars ? m.data.kickBars[bar] : 1;
    this.kick = hasKick ? Math.exp(-bf * 7) : 0;
    this.lastBeatV = beat;
    return { playing: true, beat, bar, energy, section: sec.name, build, breakdown: sec.name === 'Breakdown', kick: this.kick, dropHit: this.dropHit, deck: m.idx, anthem: !!this.anthem && m.track.id === this.anthem };
  }
  // ------------------------------------------------------------ per frame
  update(dt) {
    const e = this.e, [A, B] = e.decks;
    this.time += dt;
    this.dropHit = Math.max(0, this.dropHit - dt * 0.8);
    const a = [e.audible(0), e.audible(1)];
    const total = a[0] + a[1];
    const master = e.masterDeck();
    const mi = this.musicInfo();
    // --- target energy from the music
    let target = mi.playing ? 0.15 + mi.energy * 0.95 : 0;
    // --- both records in the room: how well do they sit together?
    let q = 1;
    // for the HUD: how far the other record is from the one the room hears, whenever both spin
    if (A.playing && B.playing && A.data && B.data && master) {
      const o = master === A ? B : A;
      const pm = wrap(master.heardPos() / master.data.spb, 1), po = wrap(o.heardPos() / o.data.spb, 1);
      let dd = po - pm; if (dd > 0.5) dd -= 1; if (dd < -0.5) dd += 1;
      this.phaseView = dd * (master.data.spb / (1 + master.pitch) / master.data.sr) * 1000;
      this.driftView = (o.bpm() - master.bpm());
    } else this.phaseView = null;
    const both = a[0] > 0.12 && a[1] > 0.12 && A.playing && B.playing;
    if (both) {
      const spbA = A.data.spb / (1 + A.pitch), spbB = B.data.spb / (1 + B.pitch);
      const tempoDiff = Math.abs(A.bpm() - B.bpm()) / A.bpm();
      const pa = wrap(A.heardPos() / A.data.spb, 1), pb = wrap(B.heardPos() / B.data.spb, 1);
      let d = pa - pb; if (d > 0.5) d -= 1; if (d < -0.5) d += 1;
      const ms = Math.abs(d) * (spbA / A.data.sr) * 1000;
      this.phaseMs = ms; this.tempoDiff = tempoDiff;
      const weight = Math.min(a[0], a[1]) / Math.max(a[0], a[1]);
      if (ms > this.diff.wreckMs || tempoDiff > 0.015) { this.wreck += dt * weight; q -= 0.9 * weight; }
      else if (ms > 22) { this.flam += dt * weight; q -= 0.35 * weight * (ms - 22) / 38; }
      else { this.wreck = Math.max(0, this.wreck - dt * 2); this.flam = Math.max(0, this.flam - dt); }
      // basslines on top of each other
      const barA = Math.floor(A.heardPos() / A.data.spb / 4), barB = Math.floor(B.heardPos() / B.data.spb / 4);
      const bassA = (A.data.bassBars?.[barA] ? 1 : 0.2) * e.bassLevel(0), bassB = (B.data.bassBars?.[barB] ? 1 : 0.2) * e.bassLevel(1);
      if (bassA > 0.45 && bassB > 0.45) { this.clash += dt; q -= 0.25; } else this.clash = Math.max(0, this.clash - dt);
      // keys
      const kd = keyDistance(A.track, B.track);
      if (kd > 2 && weight > 0.5) q -= 0.12;
      if (this.wreck > 1.2 && !this.wreckSaid) { this.wreckSaid = true; this.toast('TRAINWRECK', 'bad', 'the beats are apart — nudge or sync'); e.playCrowd('groan', 0.9); }
      if (this.clash > 3 && !this.clashSaid) { this.clashSaid = true; this.toast('BASS CLASH', 'bad', 'cut the low on one deck'); }
      if (!this.trans) this.trans = { from: master ? master.idx : 0, start: this.time, wreck: 0, clash: 0, flam: 0, phrase: null, key: kd };
    } else {
      this.phaseMs = null;
      if (!both) { this.wreckSaid = false; this.clashSaid = false; }
    }
    if (this.trans) { this.trans.wreck = Math.max(this.trans.wreck, this.wreck); this.trans.clash = Math.max(this.trans.clash, this.clash); this.trans.flam = Math.max(this.trans.flam, this.flam); }
    // --- silence
    if (total < 0.04) { this.silence += dt; if (this.silence > 1.2) { q = 0; target = 0; if (!this.silenceSaid && this.time > 3 && this.everPlayed) { this.silenceSaid = true; this.toast('DEAD AIR', 'bad', 'never let the music stop'); e.playCrowd('groan', 1); } } }
    else { this.silence = 0; this.silenceSaid = false; this.everPlayed = true; }
    // --- energy rules for the room
    if (master && this.L.maxEnergy && master.track.energy > this.L.maxEnergy && a[master.idx] > 0.3) { target *= 0.55; if (!this.tooHard) { this.tooHard = true; this.toast('TOO HARD, TOO EARLY', 'bad', 'it\'s a warm-up — keep it deep'); } }
    if (master && this.L.minEnergy && master.track.energy < this.L.minEnergy && a[master.idx] > 0.3) { target *= 0.75; if (!this.tooSoft) { this.tooSoft = true; this.toast('LOSING THEM', 'bad', 'peak time needs bigger records'); } }
    // --- the handover: who's master now?
    if (master && this.lastMaster && master !== this.lastMaster && a[master.idx] > 0.4) this.handover(this.lastMaster, master);
    if (master) this.lastMaster = master;
    if (master && !this.played.has(master.track.id) && a[master.idx] > 0.3) this.played.add(master.track.id);
    // --- drops
    if (master && mi.section === 'Drop' && (this.lastSection === 'Breakdown' || this.lastSection === 'Build') && master === this.lastSecDeck) this.drop(master, mi);
    this.lastSection = mi.section; this.lastSecDeck = master;
    this.life.update(dt, mi, master, a);
    target *= this.life.floorFactor();
    // --- crowd energy follows the target, quicker down than up
    const goal = clamp(target * clamp(q, 0, 1), 0, 1);
    const rate = goal < this.energy ? 0.55 * this.diff.cool : 0.12;
    this.energy += (goal - this.energy) * Math.min(1, dt * rate);
    this.peak = Math.max(this.peak, this.energy);
    if (this.energy > 0.7) this.hotTime += dt;
    // night falls at the festival over the set
    if (this.L.night) this.night = clamp((this.mixes - 1.2) / 2.2 + (this.time / 600), 0, 1);
    // score
    if (mi.playing) this.score += dt * 10 * this.energy * this.mult * (this.synced ? 0.85 : 1) * this.diff.score;
    // floor count: the loft fills up as you play well
    const v = this.L.venue;
    for (const p of this.popups) p.t += dt;
    this.popups = this.popups.filter(p => p.t < 3.2);
    return mi;
  }
  handover(from, to) {
    // the new record has taken over: grade the mix
    const t = this.trans || { wreck: 0, clash: 0, flam: 0 };
    this.trans = null;
    if (!from.data || !to.data) return;
    // phrase: is the new record's bar count on a 16-bar boundary relative to the old one?
    const barFrom = Math.floor(from.heardPos() / from.data.spb / 4), barTo = Math.floor(to.heardPos() / to.data.spb / 4);
    const phrase = wrap(barFrom - barTo, 8) === 0 || wrap(barFrom - barTo, 8) === 0;
    const kd = keyDistance(from.track, to.track);
    let grade = 'A'; const notes = [];
    if (t.wreck > 0.6) { grade = 'D'; notes.push('trainwreck'); }
    else if (t.flam > 2 || t.clash > 3) { grade = 'C'; notes.push(t.clash > 3 ? 'bass clash' : 'flamming beats'); }
    else if (!phrase) { grade = 'B'; notes.push('off the phrase'); }
    if (grade === 'A' && kd <= 1) { grade = 'A+'; notes.push('in key'); }
    if (phrase && grade !== 'D') notes.push('on the phrase');
    const pts = { 'A+': 500, A: 380, B: 220, C: 100, D: 0 }[grade];
    this.score += pts * this.mult * this.diff.score;
    this.lastKeyDist = kd; if (grade === 'A+') this.aplus++;
    this.mult = grade === 'D' ? 1 : Math.min(4, this.mult + (grade.startsWith('A') ? 0.5 : 0.25));
    this.mixes++;
    this.toast(grade === 'D' ? 'MESSY MIX' : grade.startsWith('A') ? 'CLEAN MIX' : 'MIX', grade === 'D' ? 'bad' : 'good', `${grade} · ${notes.join(' · ')}`);
    if (grade.startsWith('A')) this.e.playCrowd('cheerS', 0.6);
    this.energy = clamp(this.energy + (grade.startsWith('A') ? 0.06 : grade === 'D' ? -0.15 : 0), 0, 1);
    this.log?.push({ t: this.time, kind: 'mix', grade, from: from.track.id, to: to.track.id });
    this.life.onMix(from, to, grade);
    // v0.12 anthems: a record from your home studio that this crowd has heard before gets sung back
    const plays = this.opts.anthems?.[to.track.id] || 0;
    if (String(to.track.id).startsWith('home')) {
      this.ownTracks = (this.ownTracks || 0) + 1;
      if (plays >= 1) { this.anthem = to.track.id; this.energy = clamp(this.energy + 0.05 * Math.min(3, plays), 0, 1); this.score += 250 * Math.min(3, plays) * this.mult; this.e.playCrowd(this.L.venue === 'loft' ? 'cheerS' : 'cheerL', 0.9); this.toast(plays >= 3 ? 'ANTHEM!' : 'THEY KNOW THIS ONE', 'trick', to.track.title); }
      else this.toast('YOUR OWN RECORD', 'info', 'play it out again and they\'ll learn it');
    } else this.anthem = null;
  }
  drop(deck, mi) {
    // did the drop come at the end of a full phrase of the mix (i.e. the record was played, not dropped in mid-breakdown)?
    const good = this.energy > 0.35;
    this.dropHit = 1;
    if (good) {
      this.drops++; this.score += 300 * this.mult;
      this.e.playCrowd(this.L.venue === 'loft' ? 'cheerS' : 'cheerL', this.L.venue === 'loft' ? 0.5 : 1);
      this.energy = clamp(this.energy + 0.12, 0, 1);
      this.toast('DROP', 'good', deck.track.title);
      this.life.onDrop(deck);
      if (this.L.night && this.night > 0.75) { this.nightDrop = true; this.fireworks = 1; }
    }
  }
  horn() {
    if (this.time - this.hornT < 6) { this.energy -= 0.03; this.toast('EASY ON THE HORN', 'bad'); }
    else if (this.lastSection === 'Drop') { this.energy = clamp(this.energy + 0.03, 0, 1); this.score += 40; }
    this.life.onHorn(true);
    this.hornT = this.time;
    this.e.playCrowd('horn', 0.8);
  }
  goals() {
    const out = [];
    for (const g of this.L.goals) {
      let done = false, prog = '';
      if (g.id === 'mixes') { done = this.mixes >= g.n; prog = `${Math.min(this.mixes, g.n)}/${g.n}`; }
      if (g.id === 'crowd') { done = this.present >= g.n; prog = `${Math.round(this.present)}/${g.n}`; }
      if (g.id === 'warm') { done = !this.tooHard; prog = this.tooHard ? 'missed' : 'ok'; }
      if (g.id === 'drops') { done = this.drops >= g.n; prog = `${Math.min(this.drops, g.n)}/${g.n}`; }
      if (g.id === 'hot') { const p = this.time > 0 ? this.hotTime / this.time : 0; done = p >= 0.6 && this.time > 120; prog = `${Math.round(p * 100)}%`; }
      if (g.id === 'night') { done = this.nightDrop; prog = done ? 'yes' : '—'; }
      if (g.id === 'tricks') { done = this.life.tricks >= g.n; prog = `${Math.min(this.life.tricks, g.n)}/${g.n}`; }
      if (g.id === 'reqs') { done = this.life.reqsDone >= g.n; prog = `${Math.min(this.life.reqsDone, g.n)}/${g.n}`; }
      if (g.id === 'inkey') { done = this.aplus >= g.n; prog = `${Math.min(this.aplus, g.n)}/${g.n}`; }
      if (g.id === 'events') { done = this.life.evDone >= g.n; prog = `${Math.min(this.life.evDone, g.n)}/${g.n}`; }
      if (g.id === 'b2bmix') { const n = this.b2b ? this.b2b.mixes[0].length : 0; done = n >= g.n; prog = `${Math.min(n, g.n)}/${g.n}`; }
      if (g.id === 'b2bwin') { const r = this.b2b && this.b2b.score; done = !!r && r[0] > r[1]; prog = r ? `${r[0]}–${r[1]}` : '—'; }
      if (g.id === 'peak') { done = this.peak >= g.p; prog = `${Math.round(this.peak * 100)}%`; }
      out.push({ ...g, done, prog });
    }
    return out;
  }
}

export { TRACKS };
