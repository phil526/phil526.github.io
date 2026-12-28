// FLOORFILLER • a London club DJ simulator. Boot, layout, input (mouse, touch, keys, pad), menus and the loop.
import './style.css';
import * as THREE from 'three';
import { Engine } from './audio/engine.js';
import { TrackStore, TRACKS, trackById } from './tracks.js';
import { keyDistance } from './audio/library.js';
import { Room } from './room.js';
import { Booth } from './booth.js';
import { Hud, drawPlayerScreen, drawJog, drawFxScreen } from './hud.js';
import { Session, LEVELS } from './game.js';
import { VENUES } from './venues.js';
import { Home } from './home.js';
import { DIFFICULTY, rng } from './setlife.js';
import { Cutaway } from './cutaway.js';
import { Hands } from './hands.js';
import { careerState, offersToday, payout, nextDay, gigByKey, DAYS } from './career.js';
import { B2B } from './b2b.js';
import { SetRecorder } from './recorder.js';

const $ = id => document.getElementById(id);
const BASE = import.meta.env.BASE_URL || './';
const IS_XBOX = /\bXbox\b/i.test(navigator.userAgent);
// iPad with a keyboard/trackpad reports a fine pointer, so also go by touch points on an iPad (it calls itself a Mac)
const TOUCH = matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 1 && /Macintosh|iPad/.test(navigator.userAgent));
const ARCADE = ['phil526.github.io', 'trocaderoarcade.com', 'www.trocaderoarcade.com'].includes(location.hostname) || /[?&]arcade\b/.test(location.search);
const Q = new URLSearchParams(location.search);
// the first tap / key / pad press also lets the crowd video start where the browser held it back
addEventListener('pointerdown', () => room && room.vc && room.vc.unlock(), true);
addEventListener('keydown', () => room && room.vc && room.vc.unlock(), true);
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const SAVE_KEY = 'floorfiller.v1';

window.addEventListener('error', e => { const el = $('err'); if (el) el.textContent += (e.message || e) + '\n'; });
window.addEventListener('unhandledrejection', e => { const el = $('err'); if (el) el.textContent += 'Promise: ' + (e.reason?.message || e.reason) + '\n'; });

const save = (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch { return {}; } })();
save.stars ??= {}; save.assist ??= 'tempo'; save.best ??= {}; save.flash ??= 'reduced'; save.decks ??= 'cdj'; save.diff ??= 'normal'; save.sets ??= {}; save.daily ??= {}; save.cuts ??= 'on'; save.hands ??= 'on'; save.rec ??= 'on';
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {} }

// ------------------------------------------------------------ app state
const app = { mode: 'boot', session: null, level: null, camUp: 0, camTarget: 0, crateOpen: false, focusDeck: 0, eqSel: 1, padUsed: false, coach: [] };
let renderer, room, booth, hud, engine, store, home, hands;

async function boot() {
  if (TOUCH) document.body.classList.add('touch');
  if (IS_XBOX) { document.body.classList.add('xbox'); for (const [id, k] of [['bCrate', 'VIEW'], ['bCam', 'L3+R3'], ['bDecks', 'LB+RB'], ['bPause', 'MENU']]) $(id).querySelector('kbd').textContent = k; }
  renderer = new THREE.WebGLRenderer({ canvas: $('gl'), antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const lowEnd = IS_XBOX || TOUCH || Q.get('q') === 'low';
  app.dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1.25 : 2);
  renderer.setPixelRatio(app.dpr);
  hud = new Hud($('hud'));
  engine = new Engine(); await engine.init();
  store = new TrackStore(); store.onError = m => { $('err').textContent += m + '\n'; };
  room = new Room(renderer); room.videoOK = Q.get('video') !== '0' && save.video !== 'off'; room.crowdScale = lowEnd ? 0.6 : 1; room.fullFlash = save.flash === 'full'; await room.init(BASE);
  booth = new Booth(renderer); booth.onAction = act; booth.touch = TOUCH; hands = new Hands(booth, BASE); hands.on = save.hands !== 'off';
  // the flat and the home studio (their tracks join the record bag)
  home = new Home({ base: BASE, engine, save, persist,
    onPractice: () => { showMenu(); showFree(); }, onCareer: () => { showMenu(); showCareer(); }, onExit: () => { home.close(); showMenu(); },
    unlocked: () => (save.stars.box || 0) > 0 || Q.has('unlock'),
    status: () => { const w = app.weekMsg; app.weekMsg = ''; return w || (save.career ? `Week ${save.career.week}, ${DAYS[save.career.day]}. £${save.career.cash.toLocaleString('en-GB')} earned, ${save.career.followers.toLocaleString('en-GB')} followers.` : ''); } });
  await room.setVenue('box');
  store.loadCrowd().then(kit => { engine.crowdKit = kit; });
  // start pressing the first level's records while the menu is up
  for (const id of LEVELS.loft.start) store.request(id);
  resize(); addEventListener('resize', resize); window.visualViewport?.addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 300));
  setupInput(); setupMenus();
  if (save.decks === 'vinyl' || Q.get('decks') === 'vinyl') setDecks('vinyl', false);
  $('boot').hidden = true;
  showMenu();
  history.pushState({ ff: 1 }, ''); addEventListener('popstate', () => { history.pushState({ ff: 1 }, ''); back(); });
  requestAnimationFrame(loop);
}

// ------------------------------------------------------------ layout: room on top, booth below, waveforms over the room
// iPad home-bar strip at the bottom (0 elsewhere)
const safeProbe = Object.assign(document.createElement('div'), { style: 'position:fixed;bottom:0;height:env(safe-area-inset-bottom,0px);width:1px;visibility:hidden;pointer-events:none' });
document.body.appendChild(safeProbe);
function resize() {
  // size to what the browser actually shows: on iPad Safari 100vh runs under the toolbar, which cut off the
  // bottom of the gear and put every touch a little above where the finger was
  const vv = window.visualViewport;
  const W = Math.round(vv ? vv.width : innerWidth), H = Math.round(vv ? vv.height : innerHeight);
  renderer.setSize(W, H, true);
  hud.resize(W, H, app.dpr);
  const portraitish = W / H < 1.45;
  app.layout = { W, H, safeB: Math.round(safeProbe.getBoundingClientRect().height || 0), boothFrac: portraitish ? 0.48 : 0.4, waveH: Math.round(clamp(H * (IS_XBOX ? 0.17 : portraitish ? 0.13 : 0.145), 92, 210)), safe: IS_XBOX ? Math.round(W * 0.035) : 0 };
  placeOverlay();
}
export function hudGeo(L) {
  const pad = Math.max(4, Math.round(L.W * 0.004)), infoW = Math.round(clamp(L.W * 0.17, 150, 330)), sf = L.safe || 0;
  return { pad, infoW, rowH: (L.waveH - sf * 0.6 - pad * 3) / 2, wx: infoW + pad * 2 + sf, sf, top: sf * 0.6 };
}
function views() {
  const { W, H, boothFrac } = app.layout;
  // crowd cam slides the booth away so the room fills the screen
  // zoomed onto one deck (touch), the booth takes more of the screen so the controls grow under a finger
  const bf = (boothFrac + (0.62 - boothFrac) * Math.abs(booth.zv || 0)) * (1 - app.camUp);
  const bh = Math.round(H * bf), sb = app.layout.safeB || 0;
  return { room: { x: 0, y: bh, w: W, h: H - bh }, booth: { x: 0, y: sb, w: W, h: Math.max(0, bh - sb) } };
}
function setBoothZoom(z) {
  booth.setZoom(z);
  document.querySelectorAll('#zoomTabs button').forEach(b => b.classList.toggle('on', +b.dataset.z === z));
}
document.querySelectorAll('#zoomTabs button').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); setBoothZoom(+b.dataset.z); }));
function placeOverlay() {
  const L = app.layout; if (!L) return;
  const V = views();
  const top = L.waveH + 8, seam = L.H - V.booth.h;
  // score bar sits just under the seam, in the dark strip behind the gear; the rest hangs under the waveforms
  // crowd meter fills the empty left cell under deck 1's info, the buttons the empty right cell above deck 2's
  const G = hudGeo(L);
  Object.assign($('topbar').style, { left: (G.pad + G.sf) + 'px', top: (G.top + G.pad * 2 + G.rowH) + 'px', width: G.infoW + 'px', height: G.rowH + 'px' });
  Object.assign($('tbtns').style, { left: (L.W - G.pad - G.infoW - G.sf) + 'px', top: (G.top + G.pad) + 'px', width: G.infoW + 'px', height: G.rowH + 'px' });
  $('goals').style.left = $('coach').style.left = (12 + G.sf) + 'px'; $('padhint').style.right = (12 + G.sf) + 'px';
  $('goals').style.top = top + 'px';
  $('coach').style.top = top + 'px';
  $('padhint').style.top = top + 'px';
  Object.assign($('life').style, { top: top + 'px', right: (12 + G.sf) + 'px' });
  $('crate').style.top = top + 'px';
  Object.assign($('zoomTabs').style, { top: Math.max(top, seam - 50) + 'px' });
  $('crate').style.maxHeight = `calc(100vh - ${top + 20}px)`;
}

// ------------------------------------------------------------ actions from the gear, keys and pad
const lit = {}, values = {};
const FX_TYPES = ['echo', 'reverb', 'flanger'];
function deckOf(id) { return engine.decks[+id[0]]; }
function other(d) { return engine.decks[1 - d.idx]; }
function act(id, phase, v) {
  engine.resume();
  if (phase !== 'up' && app.mode === 'play' && !app.cpuActing) hands?.touch(id);
  const s = app.session;
  const [a, b] = id.includes('.') ? id.split('.') : [null, id];
  const isDeck = a === '0' || a === '1';
  if (isDeck) {
    const d = engine.decks[+a], ch = +a;
    if (booth.mode === 'vinyl') {
      // a turntable: the cue is your hand on the record (it stops while held and runs up to speed when let go)
      if (b === 'cue') { if (phase === 'down' && d.data) { d.scratchStart(); d.scratchVel(0); } else if (phase === 'up' && d.scratching) d.scratchEnd(); return; }
      if ((b === 'sync' || b.startsWith('hot') || b.startsWith('loop')) && phase === 'down') { if (s) s.toast('VINYL', 'info', 'no sync or cues on a turntable: match it by ear'); return; }
    }
    switch (b) {
      case 'play': if (phase === 'down') { if (!d.playing) assistOnPlay(d); d.toggle(); coachStep('play', d); } break;
      case 'cue': if (phase === 'down') d.cueDown(); else if (phase === 'up') d.cueUp(); break;
      case 'sync': if (phase === 'down' && other(d).data) { d.syncTo(other(d)); if (s) s.synced = true; values[`${a}.tempo`] = 0.5 + d.pitch / (2 * d.range); } break;
      case 'range': if (phase === 'down') { d.range = d.range < 0.1 ? 0.16 : d.range < 0.2 ? 0.5 : 0.08; values[`${a}.tempo`] = clamp(0.5 + d.pitch / (2 * d.range), 0, 1); } break;
      case 'tempo': if (phase === 'move') { values[id] = v; d.setPitch((v - 0.5) * 2 * d.range); } break;
      case 'loop4': if (phase === 'down') d.setLoop(4); break;
      case 'loophalf': if (phase === 'down') { if (d.loop.on) d.resizeLoop(0.5); else d.setLoop(2); } break;
      case 'loopdbl': if (phase === 'down') { if (d.loop.on) d.resizeLoop(2); else d.setLoop(8); } break;
      case 'loopexit': if (phase === 'down') d.exitLoop(); break;
      case 'trim': if (phase === 'move') { values[id] = v; engine.setTrim(ch, v < 0.5 ? v * 2 : 1 + (v - 0.5) * 2); } break;
      case 'hi': case 'mid': case 'low': if (phase === 'move') { values[id] = v; engine.setEQ(ch, { hi: 2, mid: 1, low: 0 }[b], v); } break;
      case 'filter': if (phase === 'move') { values[id] = v; engine.setFilter(ch, (v - 0.5) * 2); } break;
      case 'fader': if (phase === 'move') { values[id] = v; engine.setFader(ch, v); coachStep('fader', d); } break;
      case 'chcue': if (phase === 'down') { const on = !engine.ch[ch].cueOn; engine.setCue(ch, on); phonesUpdate(); coachStep('cue', d); } break;
      case 'jog': break;
      default:
        if (b.startsWith('hot') && phase === 'down') { const r = d.hotCue(+b[3]); if (r === 'jump' && s) s.toast('', 'info'); }
    }
    return;
  }
  switch (id) {
    case 'xf': if (phase === 'move') { values.xf = v; engine.setXf(v); } break;
    case 'phmix': if (phase === 'move') { values.phmix = v; phonesUpdate(); } break;
    case 'phlvl': if (phase === 'move') { values.phlvl = v; engine.out.gain.value = 0.2 + v * 1.1; } break;
    case 'split': if (phase === 'down') { engine.phones.split = !engine.phones.split; phonesUpdate(); } break;
    case 'horn': if (phase === 'down' && s) s.horn(); break;
    case 'rewind': if (phase === 'down') rewind(); break;
    case 'fxdepth': if (phase === 'move') { values.fxdepth = v; engine.setFx({ depth: v }); } break;
    case 'fxon': if (phase === 'down') engine.setFx({ on: !engine.fx.on }); break;
    case 'master': if (phase === 'move') { values.master = v; engine.master.gain.setTargetAtTime(v * 1.2, engine.ctx.currentTime, 0.02); } break;
    case 'fxsel':
      // stepped selector: drag turns it through the three effects, a tap clicks it on to the next one
      if (phase === 'move') { const i = Math.round(v * 2); values.fxsel = v; engine.setFx({ type: FX_TYPES[i] }); }
      if (phase === 'tap') { const i = (FX_TYPES.indexOf(engine.fx.type) + 1) % 3; values.fxsel = i / 2; engine.setFx({ type: FX_TYPES[i] }); }
      break;
    default:
      if (id.startsWith('fx.') && phase === 'down') engine.setFx({ type: id.slice(3) });
      if (id.startsWith('fxb.') && phase === 'down') { const B = [0.5, 0.75, 1, 2], i = B.indexOf(engine.fx.beats); engine.setFx({ beats: B[clamp((i < 0 ? 1 : i) + (id === 'fxb.up' ? 1 : -1), 0, 3)] }); }
      if (id.startsWith('fxt.') && phase === 'down') engine.setFx({ target: ['A', 'M', 'B'][+id[4]] });
  }
}
// CDJs or vinyl: the booth swaps its gear, the players get a turntable motor, and the choice is remembered
function setDecks(mode, keep = true) {
  if (keep) { save.decks = mode; persist(); }
  booth.setDeckMode(mode);
  engine.decks.forEach(d => { d.setMotor(mode === 'vinyl'); if (d.scratching) d.scratchEnd(); });
  const b = $('bDecks'); if (b) b.firstChild.textContent = mode === 'vinyl' ? 'CDJ' : 'VINYL';
  if (app.session && app.mode === 'play') app.session.toast(mode === 'vinyl' ? 'VINYL' : 'CDJS', 'info', mode === 'vinyl' ? 'grab the record to hold or scratch it, push the platter edge to nudge' : 'hot cues, loops and sync are back');
}
function phonesUpdate() {
  const any = engine.ch.some(c => c.cueOn);
  engine.setPhones(any, values.phmix ?? 0.3, engine.phones.split);
}
// assist: tempo = the incoming record is matched to the one playing when you load / start it; full = it also starts in phase
function assistOnPlay(d) {
  const o = other(d); const s = app.session;
  if (!o.data || !o.playing || !s) return;
  if (s.assist === 'tempo' || s.assist === 'full') { const want = o.bpm() / d.data.bpm - 1; if (Math.abs(want) <= 0.16) { if (Math.abs(want) > d.range) d.range = 0.16; d.setPitch(want); values[`${d.idx}.tempo`] = 0.5 + d.pitch / (2 * d.range); } }
  if (s.assist === 'full') d.syncTo(o, true);
}
// UK garage pull-up: spin the record back and run it again from the top of the section
function rewind() {
  const d = engine.masterDeck(); const s = app.session; if (!d || !d.playing) return;
  const p0 = d.pos(); const bar = Math.floor(p0 / d.data.spb / 4);
  const sec = d.data.sections.find(x => bar >= x.start && bar < x.start + x.bars);
  d.scratchStart(); let t = 0;
  const iv = setInterval(() => { t += 0.03; d.scratchVel(-3.2 * Math.min(1, t * 4) * Math.max(0, 1 - t / 0.9)); if (t >= 0.9) { clearInterval(iv); d.scratchEnd(); d.seek(sec.start * 4 * d.data.spb); } }, 30);
  engine.playCrowd('horn', 0.7);
  if (s) {
    const ok = !s.rewound.has(d.track.id) && (sec.name === 'Drop' || sec.name === 'Groove'); s.life.onRewind(ok);
    if (ok) { s.rewound.add(d.track.id); s.energy = Math.min(1, s.energy + 0.1); s.score += 250 * s.mult; s.toast('REWIND!', 'good', 'pull up selecta'); setTimeout(() => engine.playCrowd('cheerM', 0.9), 900); }
    else { s.energy -= 0.08; s.toast('NOT AGAIN', 'bad', 'one rewind per record'); }
  }
}

// ------------------------------------------------------------ pointer input on the gear and the room
const drags = new Map();
function ndcIn(e, vp) { const r = $('gl').getBoundingClientRect(); const x = e.clientX - r.left, y = r.height - (e.clientY - r.top); return { x: (x - vp.x) / vp.w * 2 - 1, y: (y - vp.y) / vp.h * 2 - 1, inside: x >= vp.x && x <= vp.x + vp.w && y >= vp.y && y <= vp.y + vp.h, px: x, py: y }; }
function faderTo(c, nb) {
  const lp = booth.planePoint(new THREE.Vector2(nb.x, nb.y), c.unit); if (!lp) return;
  const U = c.unit.userData; let v;
  if (c.horizontal) v = (lp.x * 1000 + U.W / 2 - c.z0) / (c.z1 - c.z0);
  else { v = (lp.z * 1000 + U.D / 2 - c.z0) / (c.z1 - c.z0); if (!c.id.endsWith('tempo')) v = 1 - v; }
  act(c.id, 'move', clamp(v, 0, 1));
}
function setupInput() {
  const cv = $('gl');
  cv.addEventListener('pointerdown', e => {
    if (app.mode !== 'play') return;
    engine.resume();
    const V = views(); const nb = ndcIn(e, V.booth);
    cv.setPointerCapture(e.pointerId);
    if (nb.inside && V.booth.h > 20) {
      const hit = booth.pick(new THREE.Vector2(nb.x, nb.y), TOUCH ? 44 : 14, V.booth.w, V.booth.h);
      if (!hit) return;
      const c = hit.c; const dr = { c, x: e.clientX, y: e.clientY, t: performance.now(), v0: c.value };
      if (c.type === 'button') { c.pressed = true; act(c.id, 'down'); }
      else if (c.type === 'jog') {
        const lp = booth.planePoint(new THREE.Vector2(nb.x, nb.y), c.unit);
        const cx = (c.x - c.unit.userData.W / 2) / 1000, cz = (c.z - c.unit.userData.D / 2) / 1000;
        const dx = lp ? lp.x - cx : 0, dz = lp ? lp.z - cz : 0;
        dr.ang = Math.atan2(dz, dx); dr.top = Math.hypot(dx, dz) < c.r / 1000 * (c.topR ?? 0.78); dr.lt = performance.now();
        const d = engine.decks[+c.id[0]];
        if (dr.top) { d.scratchStart(); d.scratchVel(0); }
      } else if (c.type === 'knob' && performance.now() - (c.lastTap || 0) < 320 && c.center) { act(c.id, 'move', 0.5); }
      else if (c.type === 'fader' && TOUCH) faderTo(c, nb);   // on a touch screen the fader cap jumps to the finger
      c.lastTap = performance.now();
      drags.set(e.pointerId, dr);
    } else {
      const nr = ndcIn(e, V.room);
      if (nr.inside) drags.set(e.pointerId, { room: true, x: e.clientX, y: e.clientY, px: room.pan.x, py: room.pan.y });
    }
  });
  cv.addEventListener('pointermove', e => {
    const dr = drags.get(e.pointerId);
    const V = views();
    if (!dr) { // hover cursor
      if (app.mode === 'play' && !TOUCH) { const nb = ndcIn(e, V.booth); const hit = nb.inside ? booth.pick(new THREE.Vector2(nb.x, nb.y), 0, V.booth.w, V.booth.h) : null; cv.style.cursor = hit ? (hit.c.type === 'button' ? 'pointer' : 'grab') : 'default'; }
      return;
    }
    if (dr.room) {
      room.pan.x = clamp(dr.px - (e.clientX - dr.x) / (V.room.w * 0.5), -1, 1);
      room.pan.y = clamp(dr.py - (e.clientY - dr.y) / (V.room.h * 0.5), -1, 1);
      room.layout(V.room, app.layout.waveH); return;
    }
    const c = dr.c; const nb = ndcIn(e, V.booth);
    if (Math.hypot(e.clientX - dr.x, e.clientY - dr.y) > 6) dr.moved = true;
    if (c.type === 'knob') { const v = clamp(dr.v0 - (e.clientY - dr.y) / (TOUCH ? 160 : 200) + (e.clientX - dr.x) / (TOUCH ? 400 : 600), 0, 1); act(c.id, 'move', v); }
    else if (c.type === 'fader') faderTo(c, nb); else if (c.type === 'jog') {
      const lp = booth.planePoint(new THREE.Vector2(nb.x, nb.y), c.unit); if (!lp) return;
      const cx = (c.x - c.unit.userData.W / 2) / 1000, cz = (c.z - c.unit.userData.D / 2) / 1000;
      const ang = Math.atan2(lp.z - cz, lp.x - cx);
      let da = ang - dr.ang; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
      dr.ang = ang; const now = performance.now(); const dt = Math.max(0.008, (now - dr.lt) / 1000); dr.lt = now;
      const d = engine.decks[+c.id[0]];
      const turns = da / (Math.PI * 2);
      if (dr.top) d.scratchVel(turns / dt * 1.8);       // one turn = 1.8 s of record
      else { d.nudge(clamp(turns / dt * 0.35, -0.12, 0.12)); dr.nudging = true; }
    }
  });
  const up = e => {
    const dr = drags.get(e.pointerId); drags.delete(e.pointerId); if (!dr || dr.room) return;
    const c = dr.c;
    if (c.type === 'button') { c.pressed = false; act(c.id, 'up'); }
    if (c.type === 'knob' && !dr.moved) act(c.id, 'tap');
    if (c.type === 'jog') { const d = engine.decks[+c.id[0]]; if (dr.top) d.scratchEnd(); d.nudge(0); }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => {
    if (app.mode !== 'play') return;
    const V = views(); const nb = ndcIn(e, V.booth);
    if (nb.inside) { const hit = booth.pick(new THREE.Vector2(nb.x, nb.y), 0, V.booth.w, V.booth.h); if (hit && (hit.c.type === 'knob' || hit.c.type === 'fader')) { e.preventDefault(); act(hit.c.id, 'move', clamp(hit.c.value - Math.sign(e.deltaY) * 0.04, 0, 1)); } }
    else { room.zoom = clamp(room.zoom * (e.deltaY < 0 ? 1.06 : 1 / 1.06), 1, 1.8); room.layout(V.room, app.layout.waveH); }
  }, { passive: false });
  // keyboard
  const held = new Set();
  addEventListener('keydown', e => {
    if (e.repeat) return; held.add(e.code);
    if (app.mode === 'menu') { menuKey(e); return; }
    if (app.mode === 'home') { homeKey(e); return; }
    if (app.mode !== 'play') { if (e.code === 'Escape') back(); return; }
    if (app.crateOpen) { crateKey(e); return; }
    const K = KEYS[e.code]; if (K) { e.preventDefault(); K(true); }
  });
  addEventListener('keyup', e => { held.delete(e.code); if (app.mode === 'play') { const K = KEYS_UP[e.code]; if (K) K(); } });
  app.held = held;
}
const tap = id => { const c = booth.byId[id]; if (c) { c.pressed = true; setTimeout(() => c.pressed = false, 120); } act(id, 'down'); };
const KEYS = {
  KeyQ: () => tap('0.play'), KeyW: () => { booth.byId['0.cue'].pressed = true; act('0.cue', 'down'); }, KeyE: () => tap('0.sync'),
  KeyP: () => tap('1.play'), KeyO: () => { booth.byId['1.cue'].pressed = true; act('1.cue', 'down'); }, KeyI: () => tap('1.sync'),
  Digit1: () => tap('0.hot0'), Digit2: () => tap('0.hot1'), Digit3: () => tap('0.hot2'), Digit4: () => tap('0.hot3'),
  Digit7: () => tap('1.hot0'), Digit8: () => tap('1.hot1'), Digit9: () => tap('1.hot2'), Digit0: () => tap('1.hot3'),
  KeyR: () => tap('0.loop4'), KeyU: () => tap('1.loop4'), KeyF: () => tap('0.chcue'), KeyJ: () => tap('1.chcue'),
  KeyH: () => tap('horn'), KeyC: () => toggleCrate(), KeyV: () => setDecks(booth.mode === 'vinyl' ? 'cdj' : 'vinyl'), Space: () => toggleCam(), Escape: () => pause(), KeyB: () => tap('rewind'),
};
const KEYS_UP = {
  KeyW: () => { booth.byId['0.cue'].pressed = false; act('0.cue', 'up'); }, KeyO: () => { booth.byId['1.cue'].pressed = false; act('1.cue', 'up'); },
};
// held keys, every frame: nudges, pitch, crossfader, channel faders
function keyHold(dt) {
  const h = app.held; if (!h || app.mode !== 'play' || app.crateOpen) return;
  const [A, B] = engine.decks;
  A.nudge(h.has('KeyA') ? -0.06 : h.has('KeyS') ? 0.06 : (A._padNudge || 0));
  B.nudge(h.has('KeyK') ? -0.06 : h.has('KeyL') ? 0.06 : (B._padNudge || 0));
  const pitch = (d, dn, up) => { if (h.has(dn) || h.has(up)) { const v = clamp((values[`${d}.tempo`] ?? 0.5) + (h.has(up) ? 1 : -1) * dt * 0.025, 0, 1); act(`${d}.tempo`, 'move', v); } };
  pitch(0, 'KeyZ', 'KeyX'); pitch(1, 'Comma', 'Period');
  if (h.has('ArrowLeft') || h.has('ArrowRight')) act('xf', 'move', clamp((values.xf ?? 0.5) + (h.has('ArrowRight') ? 1 : -1) * dt * 1.2, 0, 1));
  const fader = (ch, dn, up) => { if (h.has(dn) || h.has(up)) act(`${ch}.fader`, 'move', clamp((values[`${ch}.fader`] ?? 0) + (h.has(up) ? 1 : -1) * dt * 1.2, 0, 1)); };
  fader(0, 'KeyD', 'KeyG'); fader(1, 'Semicolon', 'Quote');
  if (h.has('ArrowUp') || h.has('ArrowDown')) { const ch = app.focusDeck; fader(ch, 'ArrowDown', 'ArrowUp'); }
}

// ------------------------------------------------------------ gamepad
const padPrev = {};
function pollPad(dt) {
  const pads = navigator.getGamepads ? [...navigator.getGamepads()].filter(Boolean) : [];
  const p = pads.find(x => x.mapping === 'standard') || pads[0]; if (!p) return;
  const B = i => p.buttons[i] && p.buttons[i].pressed, V = i => p.buttons[i] ? p.buttons[i].value : 0, ax = i => { const v = p.axes[i] || 0; return Math.abs(v) < 0.16 ? 0 : v; };
  const now = {}; for (let i = 0; i < 17; i++) now[i] = B(i);
  const pressed = i => now[i] && !padPrev[i], released = i => !now[i] && padPrev[i];
  if (Object.values(now).some(Boolean) || p.axes.some(a => Math.abs(a) > 0.4)) { if (!app.padUsed) { app.padUsed = true; document.body.classList.add('hasPad'); $('bCrate').querySelector('kbd').textContent = 'VIEW'; $('bCam').querySelector('kbd').textContent = 'L3+R3'; $('bDecks').querySelector('kbd').textContent = 'LB+RB'; $('bPause').querySelector('kbd').textContent = 'MENU'; showPadHint(); } engine.resume(); }
  if (app.mode === 'home') { padHome(pressed); Object.assign(padPrev, now); return; }
  if (app.mode === 'menu' || app.mode === 'results' || app.mode === 'pause' || app.mode === 'soundcheck') { padMenu(pressed, ax); Object.assign(padPrev, now); return; }
  if (app.mode !== 'play') { Object.assign(padPrev, now); return; }
  if (app.crateOpen) { padCrate(pressed, ax, dt); Object.assign(padPrev, now); return; }
  const fd = app.focusDeck, d = engine.decks[fd];
  if (now[4] && now[5] && (pressed(4) || pressed(5))) { setDecks(booth.mode === 'vinyl' ? 'cdj' : 'vinyl'); Object.assign(padPrev, now); return; }
  if (pressed(4)) app.focusDeck = 0; if (pressed(5)) app.focusDeck = 1;
  if (pressed(0)) tap(`${fd}.play`);
  if (pressed(2)) { booth.byId[`${fd}.cue`].pressed = true; act(`${fd}.cue`, 'down'); } if (released(2)) { booth.byId[`${fd}.cue`].pressed = false; act(`${fd}.cue`, 'up'); }
  if (pressed(3)) tap(`${fd}.sync`);
  if (pressed(1)) tap(`${fd}.chcue`);
  d._padNudge = (V(7) - V(6)) * 0.1; other(d)._padNudge = 0;
  if (now[10] && now[11] && (pressed(10) || pressed(11))) { toggleCam(); Object.assign(padPrev, now); return; }
  if (pressed(10)) tap(`${fd}.loop4`);
  const bands = ['trim', 'hi', 'mid', 'low'];
  if (pressed(12)) app.eqSel = (app.eqSel + 3) % 4; if (pressed(13)) app.eqSel = (app.eqSel + 1) % 4;
  const eqId = `${fd}.${bands[app.eqSel]}`;
  if (now[14] || now[15]) act(eqId, 'move', clamp((values[eqId] ?? 0.5) + (now[15] ? 1 : -1) * dt * 0.6, 0, 1));
  if (pressed(11)) act(eqId, 'move', (values[eqId] ?? 0.5) < 0.1 ? 0.5 : 0);
  booth.focus = booth.byId[eqId];
  // sticks: left Y = channel fader, left X = filter (springs back), right X = crossfader, right Y = tempo
  const ly = ax(1), lx = ax(0), rx = ax(2), ry = ax(3);
  if (ly) act(`${fd}.fader`, 'move', clamp((values[`${fd}.fader`] ?? 0) - ly * dt * 1.1, 0, 1));
  if (lx || app._filterHeld) { app._filterHeld = !!lx; act(`${fd}.filter`, 'move', 0.5 + lx * 0.5); }
  if (rx) act('xf', 'move', clamp((values.xf ?? 0.5) + rx * dt * 1.1, 0, 1));
  if (ry) act(`${fd}.tempo`, 'move', clamp((values[`${fd}.tempo`] ?? 0.5) + ry * dt * 0.05, 0, 1));
  if (pressed(8)) toggleCrate();
  if (pressed(9)) pause();
  Object.assign(padPrev, now);
}
function showPadHint() {
  const el = $('padhint');
  el.innerHTML = '<b>PAD</b> · LB/RB pick deck · A play · X cue · Y sync · B headphones<br>LT/RT nudge · L-stick ↕ fader · ↔ filter · R-stick ↔ crossfader · ↕ tempo<br>D-pad ↕ pick EQ · ↔ turn it · R3 kill · L3 loop · LB+RB vinyl/CDJ · VIEW crate · MENU pause';
  el.hidden = app.mode !== 'play'; clearTimeout(app._ph); app._ph = setTimeout(() => el.hidden = true, 14000);
}

// ------------------------------------------------------------ crate
let crateSel = 0, crateCol = 0;
function toggleCrate(force) {
  app.crateOpen = force ?? !app.crateOpen; $('crate').hidden = !app.crateOpen;
  if (app.crateOpen) buildCrate();
}
function buildCrate() {
  const m = engine.masterDeck(); const ol = $('tracks'); ol.innerHTML = '';
  const lvl = app.level;
  TRACKS.forEach((t, i) => {
    const li = document.createElement('li');
    const kd = m ? keyDistance(m.track, t) : 9;
    const kc = kd <= 1 ? 'ok' : kd === 2 ? 'near' : '';
    const busy = store.busy.has(t.id) ? `pressing ${Math.round((store.progress.get(t.id) || 0) * 100)}%` : '';
    const played = (app.session && app.session.played.has(t.id)) || engine.decks.some(d => d.track && d.track.id === t.id);
    li.className = (played ? 'played ' : '') + (i === crateSel ? 'f' : '');
    const rq = app.session && app.session.life.req && app.session.life.req.badge(t) && !played ? '<span class="rq">REQ</span>' : ''; const nw = t.file2 && !rq ? '<span class="rq new">NEW</span>' : '';
    li.innerHTML = `<div><span class="t">${t.title}${rq}${nw}</span><span class="a">${t.artist}</span></div><span>${t.genre === 'tribal' ? 'Tribal' : 'UKG'}</span><span>${t.bpm}</span><span class="k ${kc}">${t.camelot}</span><span class="len">${Math.floor(t.seconds / 60)}:${String(Math.round(t.seconds % 60)).padStart(2, '0')}</span><span class="en">${'▮'.repeat(t.energy)}<span style="opacity:.2">${'▮'.repeat(9 - t.energy)}</span></span><span class="ld"><button data-d="0">◀ DECK 1</button><button data-d="1">DECK 2 ▶</button></span>${busy ? `<span class="busy">${busy}</span>` : ''}`;
    li.querySelectorAll('button').forEach(b => b.onclick = ev => { ev.stopPropagation(); loadTo(+b.dataset.d, t.id); });
    li.onclick = () => { crateSel = i; [...ol.children].forEach((x, k) => x.classList.toggle('f', k === i)); };
    ol.appendChild(li);
  });
  markCrateFocus();
}
function markCrateFocus() { const lis = [...$('tracks').children]; lis.forEach((x, k) => { x.classList.toggle('f', k === crateSel); x.querySelectorAll('button').forEach((b, j) => b.classList.toggle('f', k === crateSel && app.padUsed && j === crateCol)); }); lis[crateSel]?.scrollIntoView({ block: 'nearest' }); }
function crateKey(e) {
  if (e.code === 'ArrowDown') crateSel = Math.min(TRACKS.length - 1, crateSel + 1);
  else if (e.code === 'ArrowUp') crateSel = Math.max(0, crateSel - 1);
  else if (e.code === 'ArrowLeft' || e.code === 'Digit1') { loadTo(0, TRACKS[crateSel].id); return; }
  else if (e.code === 'ArrowRight' || e.code === 'Digit2') { loadTo(1, TRACKS[crateSel].id); return; }
  else if (e.code === 'Escape' || e.code === 'KeyC') toggleCrate(false);
  markCrateFocus();
}
function padCrate(pressed, ax, dt) {
  if (pressed(13)) crateSel = Math.min(TRACKS.length - 1, crateSel + 1);
  if (pressed(12)) crateSel = Math.max(0, crateSel - 1);
  if (pressed(14)) crateCol = 0; if (pressed(15)) crateCol = 1;
  if (pressed(4)) loadTo(0, TRACKS[crateSel].id); if (pressed(5)) loadTo(1, TRACKS[crateSel].id);
  if (pressed(0)) loadTo(crateCol, TRACKS[crateSel].id);
  if (pressed(1) || pressed(8)) toggleCrate(false);
  markCrateFocus();
}
async function loadTo(di, id) {
  const d = engine.decks[di];
  if (d.playing && engine.audible(di) > 0.05) { app.session?.toast('DECK ' + (di + 1) + ' IS ON AIR', 'bad', 'load the other deck'); return; }
  toggleCrate(false);
  d.loading = id;
  const meta = await store.request(id, true);
  if (d.loading !== id) return;
  const a = store.take(id);
  if (!a) { store.request(id, true).then(() => loadTo(di, id)); return; }
  d.load(trackById(id), { ...meta, L: a.L, R: a.R });
  d.loading = 0;
  values[`${di}.tempo`] = 0.5;
  // tempo assist sets the pitch as soon as it's loaded
  const o = other(d);
  if (app.session && app.session.assist !== 'off' && o.data) { const want = o.bpm() / d.data.bpm - 1; if (Math.abs(want) <= 0.16) { if (Math.abs(want) > d.range) d.range = 0.16; d.setPitch(want); values[`${di}.tempo`] = 0.5 + d.pitch / (2 * d.range); } }
  coachStep('loaded', d);
  // keep the next likely records pressed, drop the rest
  const keep = [engine.decks[0].track?.id, engine.decks[1].track?.id];
  prefetch(keep);
}
function prefetch(keep) {
  const m = engine.masterDeck(); if (!m) return;
  const cands = TRACKS.filter(t => !keep.includes(t.id) && !(app.session && app.session.played.has(t.id))).sort((a, b) => keyDistance(m.track, a) - keyDistance(m.track, b) + Math.abs(a.energy - m.track.energy - 1) * 0.5 - Math.abs(b.energy - m.track.energy - 1) * 0.5);
  const want = cands.slice(0, 2).map(t => t.id);
  store.trim(want);
  for (const id of want) store.request(id);
}

// ------------------------------------------------------------ coach (level one teaches mixing)
const COACH = [
  { id: 'start', text: '<b>YOU\'RE ON</b> Deck 1 is playing. Deck 2 has the next record loaded. Press <b>CUE</b> on the mixer\'s channel 2 to hear it in your headphones.', done: s => engine.ch[1].cueOn, hl: () => '1.chcue' },
  { id: 'play', text: '<b>DROP IT IN</b> Wait for a bar to start (the white line on deck 1\'s waveform), then press <b>PLAY</b> on deck 2 — its fader is still down, so the crowd can\'t hear it yet.', done: s => engine.decks[1].playing, hl: () => '1.play' },
  { id: 'match', text: '<b>MATCH IT</b> Watch the two beat grids. If they drift, nudge deck 2 by spinning the jog wheel\'s outer ring (or press SYNC). When the lines sit together, you\'re matched.', done: s => s.phaseMs != null && s.phaseMs < 20 || (engine.decks[1].playing && engine.decks[0].playing && app._matchT > 8), hl: () => '1.jog' },
  { id: 'fader', text: '<b>BRING IT UP</b> At the start of a 16-bar phrase (red line), turn deck 2\'s <b>LOW</b> down, slide its <b>fader</b> up, then swap the lows over in one move (a <b>bass swap</b>) and pull deck 1 out.', done: s => s.mixes > 0, hl: () => {
    const l1 = engine.ch[1].eq[0], f1 = values['1.fader'] ?? 0, l0 = engine.ch[0].eq[0];
    if (f1 < 0.5 && l1 > 0.25) return '1.low'; if (f1 < 0.7) return '1.fader'; if (l1 < 0.4) return '1.low'; if (l0 > 0.22) return '0.low'; return '0.fader';
  } },
  { id: 'next', text: '<b>NICE</b> Open the <b>CRATE</b> and load your next record on the free deck. Green keys mix in key with what\'s playing.', done: s => engine.decks.some(d => !d.playing && d.data && !s.played.has(d.track.id)), hl: () => '#bCrate' },
];
// the lesson goes on to the tricks
const LESSON = [
  { id: 'filter', text: '<b>FILTER BUILD</b> When the playing record reaches its <b>BUILD</b> (shown on its waveform), turn its <b>FILTER</b> knob right to thin it out, then snap it back to the middle just as the drop lands.', done: s => s.life.trickLog.has('filterbuild'), hl: () => { const m = engine.masterDeck(); return `${m ? m.idx : 0}.filter`; } },
  { id: 'echo', text: '<b>ECHO OUT</b> In your next mix, press <b>FX ON</b> with ECHO selected just before you pull the old record\'s fader down. Its last beat echoes away under the new one.', done: s => s.life.trickLog.has('echoout'), hl: () => (engine.fx.on ? (() => { const m = engine.masterDeck(); return m ? `${1 - m.idx}.fader` : 'fxon'; })() : 'fxon') },
];
function coachStep() {}
function coachSteps() { return app.level === 'lesson' ? COACH.concat(LESSON) : COACH; }
function updateCoach(dt) {
  const el = $('coach'), s = app.session, hand = $('hand');
  if (!s || (app.level !== 'loft' && app.level !== 'lesson') || app.coachDone) { el.hidden = true; hand.hidden = true; if (s) s.quiet = false; return; }
  s.quiet = true;
  if (engine.decks[0].playing && engine.decks[1].playing) app._matchT = (app._matchT || 0) + dt;
  const steps = coachSteps();
  let i = app.coachI || 0;
  while (i < steps.length && steps[i].done(s)) i++;
  app.coachI = i;
  if (i >= steps.length) {
    app.coachDone = true; el.hidden = true; hand.hidden = true; s.quiet = false;
    if (app.level === 'lesson') { s.toast('LESSON COMPLETE', 'good', 'you can mix. The Loft\'s first night is waiting'); save.lesson = true; persist(); }
    return;
  }
  if (el.dataset.i !== String(i) || el.dataset.l !== app.level) { el.innerHTML = steps[i].text; el.dataset.i = i; el.dataset.l = app.level; }
  el.hidden = app.crateOpen;
  // the gold hand points at the control to use
  const id = steps[i].hl && steps[i].hl();
  let pos = null;
  if (id && id[0] === '#') { const r = $(id.slice(1)).getBoundingClientRect(); if (r.width) pos = { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  else if (id) pos = booth.screenPos(booth.mode === 'vinyl' && id.endsWith('.sync') ? id.replace('sync', 'jog') : id, views().booth, app.layout.H);
  hand.hidden = !pos || app.crateOpen || app.camUp > 0.5;
  if (pos) { hand.style.left = pos.x + 'px'; hand.style.top = pos.y + 'px'; }
}

// ------------------------------------------------------------ menus
let navItems = [], navI = 0;
function setNav(container, items) {
  container.innerHTML = '';
  navItems = items.map((it, i) => {
    const b = document.createElement('button'); b.innerHTML = it.label + (it.sub ? `<small>${it.sub}</small>` : ''); if (it.disabled) b.disabled = true;
    b.onclick = () => { engine.resume(); it.go(); };
    b.onmouseenter = () => { navI = i; markNav(); };
    container.appendChild(b); return b;
  });
  navI = 0; markNav();
}
function markNav() { navItems.forEach((b, i) => b.classList.toggle('f', i === navI && (app.padUsed || app.keyNav))); }
function menuKey(e) {
  app.keyNav = true;
  if (e.code === 'ArrowDown' || e.code === 'ArrowRight') navI = (navI + 1) % navItems.length;
  else if (e.code === 'ArrowUp' || e.code === 'ArrowLeft') navI = (navI + navItems.length - 1) % navItems.length;
  else if (e.code === 'Enter' || e.code === 'Space') navItems[navI]?.click();
  else if (e.code === 'Escape') back();
  markNav();
}
function padMenu(pressed, ax) {
  if (pressed(13) || pressed(15)) navI = (navI + 1) % navItems.length;
  if (pressed(12) || pressed(14)) navI = (navI + navItems.length - 1) % navItems.length;
  if (pressed(0)) navItems[navI]?.click();
  if (pressed(1)) back();
  if (pressed(9) && app.mode === 'pause') resume();
  markNav();
}
function setupMenus() {
  $('bCrate').onclick = () => toggleCrate(); $('crateX').onclick = () => toggleCrate(false);
  $('bCam').onclick = () => toggleCam(); $('bDecks').onclick = () => setDecks(booth.mode === 'vinyl' ? 'cdj' : 'vinyl'); $('bPause').onclick = () => pause();
  $('scGo').onclick = () => startSet();
  if (window.FSB) { window.FSB.style({ bg: 'rgba(8,8,10,.8)', fg: '#ff2a3a', border: '1px solid rgba(255,42,58,.8)', radius: '0px' }); window.FSB.when(() => app.mode === 'menu'); }
}
function showMenu() {
  app.mode = 'menu'; $('menu').hidden = false; $('game').hidden = true; $('pause').hidden = true; $('results').hidden = true; $('soundcheck').hidden = true;
  $('levelCards').hidden = true; $('panel').hidden = true; $('mainNav').hidden = false;
  const items = [
    { label: 'Play the career', sub: careerSub(), go: showCareer },
    { label: 'Learn to mix', sub: save.lesson ? 'the step-by-step lesson (done ✓)' : 'a step-by-step lesson with a gold hand showing you where', go: () => soundcheck('lesson') },
    { label: 'Daily set', sub: dailySub(), go: () => { LEVELS.daily = dailyLevel(); soundcheck('daily'); } },
    { label: 'Free play', sub: 'any room, any records, no goals', go: showFree },
    { label: 'Back to back', sub: 'take turns with Lady Saffron, or with a friend on one screen', go: showB2B },
    { label: 'Your flat', sub: 'make your own tracks in the home studio', go: openHome },
    { label: 'Best sets', go: showBest },
    { label: 'How to play', go: () => showPanel(HOWTO) },
    { label: 'Settings', go: showSettings },
  ];
  if (ARCADE) items.push({ label: 'Back to arcade', go: () => { location.href = (/trocaderoarcade\.com$/.test(location.hostname) ? location.origin + '/' : 'https://www.trocaderoarcade.com/'); } });
  setNav($('mainNav'), items);
  menuScene();
}
function menuScene() { app.menuView = true; }
function openHome(room = 'flat') { $('menu').hidden = true; app.mode = 'home'; engine.resume?.(); home.open(room); }
const HOME_KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'ok', Space: 'ok', Escape: 'back', Backspace: 'back', KeyP: 'play', KeyS: 'alt', Tab: 'tabR', KeyB: 'bounce', Minus: 'slower', Equal: 'faster', BracketLeft: 'tabL', BracketRight: 'tabR' };
function homeKey(e) { const k = HOME_KEYS[e.code]; if (k) { e.preventDefault(); home.input(k); } }
function padHome(pressed) {
  const map = [[12, 'up'], [13, 'down'], [14, 'left'], [15, 'right'], [0, 'ok'], [1, 'back'], [2, 'play'], [3, 'alt'], [4, 'tabL'], [5, 'tabR'], [8, 'bounce'], [6, 'slower'], [7, 'faster']];
  for (const [b, k] of map) if (pressed(b)) home.input(k);
}
function showLevels() {
  $('mainNav').hidden = true; const box = $('levelCards'); box.hidden = false; box.innerHTML = '';
  const order = ['loft', 'box', 'field'];
  navItems = order.map((k, i) => {
    const L = LEVELS[k], V = VENUES[L.venue];
    const locked = i > 0 && !save.stars[order[i - 1]] && !Q.has('unlock');
    const b = document.createElement('button'); b.className = 'card' + (locked ? ' locked' : '');
    b.innerHTML = `<img src="${BASE}plates/${k === 'field' ? 'field-sunset' : V.plate.split('/')[1].replace('.jpg', '')}.jpg" alt=""><div><h3>${i + 1}. ${V.name}</h3><p>${L.when}</p><div class="stars">${'★'.repeat(save.stars[k] || 0)}<span class="off">${'☆'.repeat(3 - (save.stars[k] || 0))}</span></div>${locked ? '<p>Finish the night before to unlock</p>' : ''}</div>`;
    b.onclick = () => { if (!locked) soundcheck(k); };
    b.onmouseenter = () => { navI = i; markNav(); };
    box.appendChild(b); return b;
  });
  navI = 0; markNav();
  app.back = showMenu;
}
// ------------------------------------------------------------ career week (v0.12): the flat is home, promoters book you
function careerSub() { const c = careerState(save); return `week ${c.week}, ${DAYS[c.day]} · £${c.cash.toLocaleString('en-GB')} · ${c.followers.toLocaleString('en-GB')} followers`; }
function showCareer() {
  $('mainNav').hidden = true; $('panel').hidden = true; const box = $('levelCards'); box.hidden = false; box.innerHTML = '';
  const c = careerState(save), offers = offersToday(save);
  const head = document.createElement('div'); head.className = 'career-head';
  head.innerHTML = `<h2>WEEK ${c.week} · ${DAYS[c.day].toUpperCase()}</h2><p><b>£${c.cash.toLocaleString('en-GB')}</b> earned · <b>${c.followers.toLocaleString('en-GB')}</b> followers${c.history.length ? ` · last gig: ${gigByKey(c.history[c.history.length - 1].gig).promoter} (${c.history[c.history.length - 1].grade})` : ''}</p><p class="dim">Tonight's offers. Bigger rooms book you once enough people follow you, or after an A in the room before.</p>`;
  box.appendChild(head);
  navItems = offers.map((o, i) => {
    const L = LEVELS[o.level], V = VENUES[L.venue];
    const b = document.createElement('button'); b.className = 'card' + (o.locked ? ' locked' : '');
    b.innerHTML = `<img src="${BASE}plates/${L.venue === 'field' ? 'field-sunset' : V.plate.split('/')[1].replace('.jpg', '')}.jpg" alt=""><div><h3>${o.promoter}</h3><p>${o.when}</p><p class="fee">£${o.fee} for a B${o.b2b ? ' · back to back' : ''}</p>${o.locked ? `<p>Needs ${o.need.toLocaleString('en-GB')} followers</p>` : ''}</div>`;
    b.onclick = () => { if (!o.locked) soundcheck(o.level, null, o.key); };
    b.onmouseenter = () => { navI = i; markNav(); };
    box.appendChild(b); return b;
  });
  const mk = (label, sub, go) => { const b = document.createElement('button'); b.className = 'card slim'; b.innerHTML = `<div><h3>${label}</h3><p>${sub}</p></div>`; b.onclick = go; b.onmouseenter = () => { navI = navItems.indexOf(b); markNav(); }; box.appendChild(b); navItems.push(b); };
  mk('Night off', 'stay in: make a track at the flat, then sleep', () => { const w = nextDay(save); persist(); if (w) weekToast(w); openHome(); });
  mk('Classic nights', 'the three nights with stars, as before', showLevels);
  navI = 0; markNav(); app.back = showMenu;
}
function weekToast(w) { app.weekMsg = (`Week ${w.week} done: ${w.gigs} gig${w.gigs === 1 ? '' : 's'}, £${w.cash}, +${w.fol} followers${w.fest ? ', and the main stage' : ''}.`); }
function showB2B() {
  $('mainNav').hidden = true; const box = $('levelCards'); box.hidden = false; box.innerHTML = '';
  navItems = [['b2b', 'Against Lady Saffron', 'the resident mixes her records in on her turn; out-mix her'], ['b2b2p', 'Two players', 'take turns on the same decks; most points wins']].map(([k, t, sub], i) => {
    const b = document.createElement('button'); b.className = 'card';
    b.innerHTML = `<img src="${BASE}plates/box.jpg" alt=""><div><h3>${t}</h3><p>${sub}</p></div>`;
    b.onclick = () => soundcheck(k); b.onmouseenter = () => { navI = i; markNav(); };
    box.appendChild(b); return b;
  });
  navI = 0; markNav(); app.back = showMenu;
}
function showFree() {
  $('mainNav').hidden = true; const box = $('levelCards'); box.hidden = false; box.innerHTML = '';
  navItems = ['loft', 'box', 'field'].map((k, i) => {
    const V = VENUES[k]; const b = document.createElement('button'); b.className = 'card';
    b.innerHTML = `<img src="${BASE}plates/${k === 'field' ? 'field-sunset' : V.plate.split('/')[1].replace('.jpg', '')}.jpg" alt=""><div><h3>${V.name}</h3><p>${V.sub}</p></div>`;
    b.onclick = () => soundcheck('free', k); b.onmouseenter = () => { navI = i; markNav(); };
    box.appendChild(b); return b;
  });
  navI = 0; markNav(); app.back = showMenu;
}
// ------------------------------------------------------------ the daily set: same room, records and goals for everyone today
function todayKey() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function dailySub() { const b = save.daily[todayKey()]; return b ? `today's best: ${b.toLocaleString('en-GB')}` : 'today\'s room, records and goals: one shot at a best score'; }
function dailyLevel() {
  const key = todayKey(); let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const r = rng(h >>> 0), pick = a => a[Math.floor(r() * a.length)];
  const venue = pick(['loft', 'box', 'field']);
  const pool = TRACKS.filter(t => !String(t.id).startsWith('home') && (venue !== 'loft' || t.energy <= 7) && (venue !== 'box' || t.energy >= 5));
  const a = pick(pool), b = pick(pool.filter(t => t.id !== a.id && keyDistance(a, t) <= 2)) || pick(pool.filter(t => t.id !== a.id));
  const G = [
    () => { const n = 3 + Math.floor(r() * 3); return { id: 'mixes', n, text: `Mix in ${n} records` }; },
    () => { const n = 2 + Math.floor(r() * 3); return { id: 'tricks', n, text: `Pull off ${n} tricks` }; },
    () => { const n = 1 + Math.floor(r() * 2); return { id: 'reqs', n, text: `Answer ${n} request${n > 1 ? 's' : ''} from the floor` }; },
    () => { const n = 1 + Math.floor(r() * 2); return { id: 'inkey', n, text: `${n} mix${n > 1 ? 'es' : ''} in key (A+)` }; },
    () => { const n = 1 + Math.floor(r() * 2); return { id: 'drops', n, text: `Land ${n} drop${n > 1 ? 's' : ''} on the phrase` }; },
    () => ({ id: 'peak', p: 0.8, text: 'Hit 80% crowd energy' }),
    () => ({ id: 'events', n: 1, text: 'Handle 1 thing going wrong' }),
  ];
  const goals = []; const used = new Set();
  while (goals.length < 3) { const k = Math.floor(r() * G.length); if (used.has(k)) continue; used.add(k); goals.push(G[k]()); }
  const V = VENUES[venue];
  return { venue, title: `Daily set · ${key}`, when: V.name, brief: `Today's set, the same for everyone: ${V.name}, starting with ${a.title} into ${b.title}. ${goals.map(g => g.text).join(', ')}.`,
    goals, start: [a.id, b.id], night: venue === 'field', crowdGrow: venue === 'loft', seed: h >>> 0, daily: key };
}
function showBest() {
  const names = { loft: 'The Loft', box: 'The Box', field: 'Estuary Weekender', b2b: 'Back to back', daily: 'Daily sets' };
  let html = '<h2>BEST SETS</h2>';
  for (const k of ['loft', 'box', 'field', 'b2b', 'daily']) {
    const list = save.sets[k] || [];
    html += `<h3>${names[k]}</h3>` + (list.length ? `<table class="best">${list.map((x, i) => `<tr><td>${i + 1}.</td><td>${x.date}</td><td>${x.grade || ''}</td><td>${DIFFICULTY[x.diff]?.label || ''}</td><td>${x.decks === 'vinyl' ? 'vinyl' : 'CDJs'}</td><td class="sc">${x.score.toLocaleString('en-GB')}</td></tr>${x.tl ? `<tr class="tl"><td></td><td colspan="5">${x.tl.join(' → ')}</td></tr>` : ''}`).join('')}</table>` : '<p>No sets yet.</p>');
  }
  showPanel(html);
}
function recordSet(key, score, grade, tl) {
  const list = save.sets[key] || (save.sets[key] = []);
  const entry = { score, grade, date: todayKey(), diff: app.session.diff === DIFFICULTY.pro ? 'pro' : app.session.diff === DIFFICULTY.easy ? 'easy' : 'normal', decks: booth.mode, tl };
  list.push(entry); list.sort((a, b) => b.score - a.score); list.length = Math.min(5, list.length);
  persist(); return list.indexOf(entry);
}
function showPanel(html) { $('mainNav').hidden = true; const p = $('panel'); p.hidden = false; p.innerHTML = html + '<p><br>Press Esc / B to go back.</p>'; navItems = []; app.back = showMenu; }
function showSettings() {
  $('mainNav').hidden = true; const p = $('panel'); p.hidden = false;
  const opts = [['off', 'Off'], ['tempo', 'Tempo'], ['full', 'Tempo + beat']];
  const fl = [['reduced', 'Reduced'], ['full', 'Full strobe']];
  p.innerHTML = `<h2>SETTINGS</h2><div class="opt"><b>Difficulty</b>${Object.entries(DIFFICULTY).map(([k, d]) => `<button data-x="${k}" class="${save.diff === k ? 'on' : ''}">${d.label}</button>`).join('')}</div>
  <p>Easy: the crowd forgives more and less goes wrong. Pro: no mixing help, things go wrong more often, the crowd cools faster and every score is worth 1.5 times as much.</p><div class="opt"><b>Mixing help</b>${opts.map(([k, l]) => `<button data-a="${k}" class="${save.assist === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <p>Off: you match tempo and beats yourself (score bonus). Tempo: the incoming record's tempo is matched for you; you still have to start it on the beat. Tempo + beat: it also starts in time.</p>
  <div class="opt"><b>Flashing lights</b>${fl.map(([k, l]) => `<button data-f="${k}" class="${save.flash === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="opt"><b>Crowd</b>${[['on', 'Filmed'], ['off', '3D']].map(([k, l]) => `<button data-v="${k}" class="${(save.video || 'on') === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="opt"><b>Camera cuts</b>${[['on', 'On'], ['off', 'Off']].map(([k, l]) => `<button data-c="${k}" class="${save.cuts === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="opt"><b>Your hands</b>${[['on', 'On'], ['off', 'Off']].map(([k, l]) => `<button data-h="${k}" class="${save.hands === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="opt"><b>Record my sets</b>${[['on', 'On'], ['off', 'Off']].map(([k, l]) => `<button data-r="${k}" class="${save.rec === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="opt"><b>Decks</b>${[['cdj', 'CDJs'], ['vinyl', 'Vinyl']].map(([k, l]) => `<button data-d="${k}" class="${save.decks === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <p>CDJs have hot cues, loops and sync. Vinyl is two direct-drive turntables: grab the record to hold or scratch it, push the platter edge to nudge it, and match the tempo by ear. Switch any time with V, the VINYL button, or LB+RB together on a pad.</p>
  <p>Filmed: real-looking clubbers from video clips that react to your mixing (the default). 3D: the older computer-drawn crowd, lighter on slow machines. Takes effect from the next set. Camera cuts: big drops cut to a filmed shot from the dancefloor for a few seconds.</p>
  <p>Reduced keeps the strobe to one short flash per beat at most. Full adds the fast strobe chase on drops. It may affect people with photosensitive epilepsy.</p>`;
  navItems = [...p.querySelectorAll('button')];
  navItems.forEach((b, i) => { b.onclick = () => { if (b.dataset.x) save.diff = b.dataset.x; if (b.dataset.a) save.assist = b.dataset.a; if (b.dataset.f) { save.flash = b.dataset.f; room.fullFlash = save.flash === 'full'; } if (b.dataset.d) setDecks(b.dataset.d); if (b.dataset.c) save.cuts = b.dataset.c; if (b.dataset.r) save.rec = b.dataset.r; if (b.dataset.h) { save.hands = b.dataset.h; hands.on = save.hands !== 'off'; } if (b.dataset.v) { save.video = b.dataset.v; room.videoOK = Q.get('video') !== '0' && save.video !== 'off'; } persist(); const keep = i; showSettings(); navI = keep; markNav(); }; b.onmouseenter = () => { navI = i; markNav(); }; });
  navI = Math.max(0, opts.findIndex(o => o[0] === save.assist)); markNav();
  app.back = showMenu;
}
const HOWTO = `<h2>HOW TO PLAY</h2>
<p>You're the DJ. Keep the floor moving: mix one record into the next without the beats clashing, without a silent gap, and with the energy right for the room and the hour.</p>
<h3>THE MIX</h3>
<p>1. Load the next record on the free deck from the <b>crate</b>. 2. Press the mixer's <b>CUE</b> for that channel to hear it in your headphones. 3. Start it on a bar. 4. Line its beat grid up with the playing one (jog wheel ring to nudge, tempo fader to match, or SYNC). 5. On a 16-bar phrase, swap the basslines with the <b>LOW</b> knobs and move the faders over.</p>
<h3>MOUSE AND TOUCH</h3><p>Drag knobs up and down (double-tap to centre). Drag faders. Press buttons. Jog wheel: the outer ring nudges, the top platter scratches and holds. Drag the room to look around, wheel to zoom.</p>
<h3>KEYBOARD</h3><table>
<tr><td>Deck 1</td><td>Q play · W cue · E sync · A/S nudge · Z/X tempo · 1–4 hot cues · R loop · F headphones · D/G fader</td></tr>
<tr><td>Deck 2</td><td>P play · O cue · I sync · K/L nudge · , . tempo · 7–0 hot cues · U loop · J headphones · ; ' fader</td></tr>
<tr><td>Mixer FX</td><td>Turn or tap FX SELECT for echo, reverb or flanger · ◀ ▶ beat length · 1 / M / 2 channel · DEPTH · ON. MASTER sets the overall level</td></tr>
<tr><td>Mixer</td><td>← → crossfader · H air horn · B rewind · C crate · V vinyl/CDJs · Space crowd cam · Esc pause</td></tr></table>
<h3>CONTROLLER</h3><table>
<tr><td>LB / RB</td><td>pick deck 1 / deck 2</td></tr><tr><td>A · X · Y · B</td><td>play · cue (hold) · sync · headphones</td></tr>
<tr><td>LT / RT</td><td>nudge slower / faster</td></tr><tr><td>Left stick</td><td>↕ channel fader · ↔ filter</td></tr>
<tr><td>Right stick</td><td>↔ crossfader · ↕ tempo</td></tr><tr><td>D-pad</td><td>↕ pick EQ band · ↔ turn it · R3 kill it · L3 4-beat loop</td></tr>
<tr><td>View · Menu</td><td>crate · pause</td></tr></table>
<h3>TRICKS</h3><p>Score extra (small gold stars) for: a <b>bass swap</b> (trade the two LOW knobs in one move mid-mix), a <b>filter build</b> (sweep the FILTER through the build, snap it back on the drop), an <b>echo out</b> (ECHO on as the old record's fader comes down), a <b>loop roll</b> (loop down to a beat or less in the build), a <b>loop mix</b> (mix out of a 4+ beat loop) and, on vinyl, <b>cuts</b> (three short scratches in a groove).</p>
<h3>THE FLOOR</h3><p>Two crowds share the floor: tribal heads and the garage crowd. Play one style too long and the other gets restless (it flashes red, top right) and the room holds back. They shout requests too, with a timer: <b>REQ</b> marks matching records in the crate. Things go wrong (a needle jump, a power dip — hit the air horn), the MC asks for a drop, the next DJ watches your mix, last orders tempts people to the bar.</p>
<h3>CAREER WEEK</h3><p>Home is your flat. Each day promoters offer gigs: small rooms first, The Box once enough people follow you (or after an A in the room before), and the festival main stage on Sunday. Gigs pay a fee by your grade and win followers. Take a night off to make a track in the studio: play your own records out and the crowd learns them. The third time they sing them back.</p>
<h3>BACK TO BACK</h3><p>Two DJs, one record each. Against Lady Saffron, watch her bring her record in on your mixer, then answer with a better mix. With a friend, PLAYER 1 and PLAYER 2 take turns on the same decks. Each mix is graded and goes to whoever's turn it was.</p>
<h3>YOUR MIX</h3><p>Every set is recorded (turn it off in Settings). After the set, LISTEN BACK or SAVE THE MIX as an audio file.</p>
<h3>THE CROWD</h3><p>Two records out of time ("trainwreck"), two basslines on top of each other, keys that clash, dead air, or records too hard for a warm-up all cool the floor. Clean mixes on the phrase, drops that land, and the odd well-timed air horn or rewind heat it up.</p>`;

// ------------------------------------------------------------ level flow
async function soundcheck(levelKey, venueOverride, gig = null) {
  const L = { ...LEVELS[levelKey] }; if (venueOverride) L.venue = venueOverride;
  app.gig = gig;
  if (gig) { const g = gigByKey(gig), c = careerState(save); L.title = g.promoter; L.when = `${DAYS[c.day]}, ${g.when} · £${g.fee} for a B`; }
  app.level = levelKey; app.levelDef = L;
  app.mode = 'soundcheck'; $('menu').hidden = true; $('soundcheck').hidden = false; $('scGo').hidden = true;
  const V = VENUES[L.venue];
  const showV = L.free && !L.lesson; $('scTitle').textContent = showV ? V.name.toUpperCase() : L.title.toUpperCase(); $('scWhen').textContent = showV ? V.sub : L.when; $('scBrief').textContent = L.brief;
  for (const d of engine.decks) { d.pause(); }
  const p0 = room.setVenue(L.venue);
  engine.setVenue(VENUES[L.venue].acoustics);
  const reqs = L.start.map(id => store.request(id, true));
  const tick = setInterval(() => { const pr = L.start.map(id => store.ready(id) ? 1 : (store.progress.get(id) || 0)); $('scBar').style.width = (pr.reduce((a, b) => a + b, 0) / pr.length * 100) + '%'; }, 150);
  await Promise.all([p0, ...reqs]);
  clearInterval(tick); $('scBar').style.width = '100%';
  $('scMsg').textContent = 'Records pressed. The room\'s waiting.';
  $('scGo').hidden = false; navItems = [$('scGo')]; navI = 0; markNav();
  app.back = showMenu;
}
function startSet() {
  engine.resume();
  const L = app.levelDef; const k = app.level;
  $('soundcheck').hidden = true; $('game').hidden = false;
  app.mode = 'play'; app.coachI = 0; app.coachDone = false; app._matchT = 0; app.crateOpen = false; $('crate').hidden = true;
  const diff = L.lesson ? 'easy' : (save.diff || 'normal');
  const s = app.session = new Session(engine, store, L, { assist: diff === 'pro' ? 'off' : save.assist, difficulty: diff, seed: L.seed, anthems: save.home?.plays || {} });
  s.log = [];
  if (L.b2b) s.b2b = new B2B(L.b2b, { session: s, engine, tracks: TRACKS, toast: (t, k, sub) => s.toast(t, k, sub), loadTo: (d, id) => loadTo(d, id),
    act: (id, ph, v) => { app.cpuActing = true; act(id, ph, v); values[id] = v; app.cpuActing = false; } });
  if (save.rec !== 'off' && !L.lesson) { app.rec ||= new SetRecorder(engine); app.rec.start(); }
  s.present = VENUES[L.venue].crowd.start;
  // mixer to a known state
  for (let i = 0; i < 2; i++) { for (const b of ['hi', 'mid', 'low', 'filter', 'trim']) act(`${i}.${b}`, 'move', 0.5); engine.setCue(i, false); }
  act('0.fader', 'move', 0.85); act('1.fader', 'move', 0); act('xf', 'move', 0.5); act('phmix', 'move', 0.3); act('phlvl', 'move', 0.7); act('fxdepth', 'move', 0.5); act('master', 'move', 0.75); values.fxsel = FX_TYPES.indexOf(engine.fx.type) / 2;
  phonesUpdate();
  const [A, B] = engine.decks;
  const mA = store.meta.get(L.start[0]), aA = store.take(L.start[0]);
  A.load(trackById(L.start[0]), { ...mA, L: aA.L, R: aA.R });
  const mB = store.meta.get(L.start[1]), aB = store.take(L.start[1]);
  B.load(trackById(L.start[1]), { ...mB, L: aB.L, R: aB.R });
  // the box picks up from the last DJ: deck 1 starts late in the groove
  if (k === 'box') A.seek(40 * 4 * A.data.spb);
  if (s.assist !== 'off') { B.setPitch(A.bpm() / B.data.bpm - 1); }
  values['0.tempo'] = 0.5; values['1.tempo'] = 0.5 + B.pitch / (2 * B.range);
  A.play();
  prefetch([A.track.id, B.track.id]);
  room.look.night = 0;
}
function toggleCam() { app.camTarget = app.camTarget ? 0 : 1; }
function pause() { if (app.mode !== 'play') return; app.mode = 'pause'; $('pause').hidden = false; setNav($('pauseNav'), [
  { label: 'Resume', go: resume }, { label: 'End the set', sub: 'see how you did', go: endSet },
  { label: 'Restart', go: () => { $('pause').hidden = true; for (const d of engine.decks) d.pause(); soundcheck(app.level, app.levelDef.venue, app.gig); } },
  { label: 'How to play', go: () => { $('pause').hidden = true; app.mode = 'menu'; $('menu').hidden = false; showPanel(HOWTO); app.back = () => { $('menu').hidden = true; app.mode = 'pause'; $('pause').hidden = false; pause2(); }; } },
  { label: 'Quit to menu', go: quit }, ...(ARCADE ? [{ label: 'Back to arcade', go: () => location.href = (/trocaderoarcade\.com$/.test(location.hostname) ? location.origin + '/' : 'https://www.trocaderoarcade.com/') }] : []),
]); app.back = resume; }
function pause2() { app.mode = 'play'; pause(); }
function resume() { $('pause').hidden = true; app.mode = 'play'; }
function quit() { if (app.listen) app.listen.pause(); for (const d of engine.decks) d.pause(); app.session = null; showMenu(); }
function endSet() {
  const s = app.session; $('pause').hidden = true; app.mode = 'results';
  for (const d of engine.decks) d.pause();
  // v0.11 festival finale: fireworks over the estuary as the weekend ends (the crowd roars)
  if (app.levelDef.venue === 'field' && room.fw) { room.fw.show(11); engine.playCrowd?.('cheerL', 0.9); }
  const goals = s.goals(); const met = goals.filter(g => g.done).length;
  const stars = app.levelDef.free ? 0 : Math.min(3, met + (s.score > 3000 ? 0 : 0));
  const grade = met === goals.length ? 'A' : met >= goals.length - 1 ? 'B' : met > 0 ? 'C' : 'D';
  if (!app.levelDef.free && stars > (save.stars[app.level] || 0)) { save.stars[app.level] = stars; persist(); }
  save.best[app.level] = Math.max(save.best[app.level] || 0, Math.round(s.score)); persist();
  const L = app.levelDef, setKey = L.daily ? 'daily' : L.lesson ? null : L.free ? null : app.level;
  const tl = [trackById(L.start[0])?.title, ...(s.log || []).filter(e => e.kind === 'mix').map(e => trackById(e.to)?.title)].filter(Boolean).slice(0, 10);
  const rank = setKey ? recordSet(setKey, Math.round(s.score), grade, tl) : -1;
  // v0.12: your own records that got played out (the crowd learns them), the career payout, back-to-back result
  const own = [...s.played].filter(id => String(id).startsWith('home'));
  if (!L.free && own.length) { save.home.plays ??= {}; for (const id of own) save.home.plays[id] = (save.home.plays[id] || 0) + 1; persist(); }
  const bb = s.b2b ? s.b2b.result() : null;
  let pay = null, week = null;
  if (app.gig) { pay = payout(save, app.gig, grade, s.score, { ownTracks: own.length, b2bWon: bb && bb.winner === 0 }); week = nextDay(save); if (week) weekToast(week); persist(); }
  const recP = app.rec && app.rec.rec ? app.rec.stop() : null;
  if (L.daily) { save.daily[L.daily] = Math.max(save.daily[L.daily] || 0, Math.round(s.score)); persist(); }
  const life = s.life;
  $('resBox').innerHTML = `<div class="res-grade">${app.levelDef.free ? '' : grade}</div><h2>${app.levelDef.free ? 'SET OVER' : 'SET COMPLETE'}</h2><p>${app.levelDef.title}</p>
    <div class="res-row"><span>Score</span><span>${Math.round(s.score)}</span></div>
    <div class="res-row"><span>Mixes</span><span>${s.mixes}</span></div><div class="res-row"><span>Drops</span><span>${s.drops}</span></div>
    <div class="res-row"><span>Peak crowd</span><span>${Math.round(s.peak * 100)}%</span></div>
    <div class="res-row"><span>Tricks</span><span>${life.tricks}${life.trickLog.size ? ' · ' + [...life.trickLog].map(t => TRICK_NAMES[t] || t).join(', ') : ''}</span></div>
    <div class="res-row"><span>Requests</span><span>${life.reqsDone} answered${life.reqsMissed ? ` · ${life.reqsMissed} missed` : ''}</span></div>
    ${own.length ? `<div class="res-row"><span>Your own records</span><span>${own.map(id => { const n = save.home.plays?.[id] || 0; return `${trackById(id)?.title || id}${n >= 3 ? ' · ANTHEM' : n >= 2 ? ' · they know it' : ''}`; }).join(', ')}</span></div>` : ''}
    ${bb ? `<div class="res-row best"><span>${bb.winner < 0 ? 'A draw' : bb.names[bb.winner] + (bb.winner === 0 && s.b2b.mode === 'cpu' ? ' WIN' : ' WINS')}</span><span>${bb.score[0]} – ${bb.score[1]}</span></div><div class="res-sub">${bb.names[0]}: ${bb.mixes[0].join(' ') || '—'} · ${bb.names[1]}: ${bb.mixes[1].join(' ') || '—'}</div>` : ''}
    ${pay ? `<div class="res-row best"><span>Fee</span><span>£${pay.fee}</span></div><div class="res-row best"><span>New followers</span><span>+${pay.fol}</span></div>` : ''}
    ${week ? `<div class="res-sub">Week ${week.week} done: ${week.gigs} gigs, £${week.cash}, +${week.fol} followers.</div>` : ''}
    ${rank >= 0 ? `<div class="res-row best"><span>${rank === 0 ? 'NEW BEST SET' : 'Best sets'}</span><span>#${rank + 1}</span></div>` : ''}
    ${goals.map(g => `<div class="res-row ${g.done ? 'done' : ''}"><span>${g.text}</span><span>${g.done ? '✓' : g.prog}</span></div>`).join('')}
    <nav id="resNav" style="margin-top:16px"></nav>`;
  $('results').hidden = false;
  const order = ['loft', 'box', 'field']; const ni = order.indexOf(app.level) + 1;
  const resItems = () => [
    ...(app.gig ? [{ label: 'Back to the flat', go: () => { quit(); openHome(); } },
      { label: 'Tomorrow\'s offers', go: () => { quit(); showCareer(); } }]
      : [...(ni > 0 && ni < 3 && stars > 0 ? [{ label: 'Next night', go: () => { $('results').hidden = true; soundcheck(order[ni]); } }] : []),
        { label: 'Play it again', go: () => { $('results').hidden = true; soundcheck(app.level, app.levelDef.venue); } }]),
    ...(app.rec && app.rec.url ? [{ label: app.listen && !app.listen.paused ? 'Stop playback' : 'Listen back', sub: `your mix, ${Math.floor(app.rec.secs / 60)}:${String(Math.round(app.rec.secs % 60)).padStart(2, '0')}`, go: () => { listenBack(); setNav($('resNav'), resItems()); } },
      { label: 'Save the mix', sub: 'download it as an audio file', go: () => app.rec.download(`floorfiller-${app.level}-${todayKey()}`) }] : []),
    { label: 'Menu', go: () => { $('results').hidden = true; quit(); } }];
  setNav($('resNav'), resItems());
  if (recP) recP.then(() => { if (app.mode === 'results') setNav($('resNav'), resItems()); });
  app.back = () => { $('results').hidden = true; quit(); };
}
function listenBack() {
  if (!app.rec?.url) return;
  if (app.listen && !app.listen.paused) { app.listen.pause(); return; }
  app.listen ||= new Audio(); if (app.listen.src !== app.rec.url) app.listen.src = app.rec.url;
  app.listen.currentTime = 0; app.listen.play().catch(() => {});
}
const TRICK_NAMES = { bassswap: 'bass swap', filterbuild: 'filter build', echoout: 'echo out', looproll: 'loop roll', loopmix: 'loop mix', cuts: 'cuts' };
function back() {
  if (app.mode === 'play') { if (app.crateOpen) toggleCrate(false); else pause(); return; }
  if (app.mode === 'home') { home.input('back'); return; }
  if (app.back) { const b = app.back; app.back = null; b(); }
}

// ------------------------------------------------------------ the loop
let last = performance.now(), screenT = 0, frame = 0;
const MANUAL = Q.has('capture');
function loop(now, fixedDt) {
  if (!MANUAL) requestAnimationFrame(loop);
  const dt = fixedDt ?? Math.min(0.05, (now - last) / 1000); last = now; frame++;
  pollPad(dt); keyHold(dt);
  const s = app.session;
  let mi;
  if (s && (app.mode === 'play' || app.mode === 'pause')) {
    mi = s.update(app.mode === 'play' ? dt : 0);
    mi.wreck = s.wreck; mi.heat = s.energy;
    if (app.levelDef.crowdGrow) s.present = clamp(s.present + dt * (s.energy - 0.34) * 0.55, 8, room.crowd.people.length);
    else s.present = room.crowd.people.length;
    room.present = Math.round(s.present);
    room.look.night = s.night;
    updateGame(dt);
    updateCoach(dt);
  } else {
    // menu: the room idles with a slow look
    mi = { playing: true, beat: now / 1000 * 2.1, energy: 0.55, kick: Math.exp(-((now / 1000 * 2.1) % 1) * 7), dropHit: 0, build: 0, breakdown: false };
    room.present = room.crowd.people.length;
  }
  app.camUp += (app.camTarget - app.camUp) * Math.min(1, dt * 5);
  const V = views();
  if (!app._lastRoomH || Math.abs(app._lastRoomH - V.room.h) > 0.5 || app._lastW !== V.room.w) { room.layout(V.room, app.layout.waveH); placeOverlay(); booth.layout(V.booth.w, Math.max(1, V.booth.h)); app._lastRoomH = V.room.h; app._lastW = V.room.w; }
  room.update(dt, mi);
  // v0.11 camera cuts: a filmed floor-view shot on big drops (filmed crowd only, not in the lesson)
  if (!app.cut) app.cut = new Cutaway($('cutaway'), BASE);
  app.cut.prepare(room.video && room.v ? room.v.cutaway : null); app.cut.place(V.room, app.layout.H);
  if (s && app.mode === 'play') {
    const dh = s.dropHit || 0;
    if (dh > 0.95 && !(app._dh > 0.95) && save.cuts !== 'off' && !app.levelDef.lesson && !app.crateOpen && (s.drops || 0) % 2 === 1) app.cut.show(3.4);
    app._dh = dh;
  } else if (app.cut.on) app.cut.stop();
  app.cut.update(dt);
  if (hands) { if (app.mode === 'play') hands.update(dt); else hands.hide(); }
  booth.tickZoom(dt);
  if (app._pm !== app.mode) { app._pm = app.mode; document.body.classList.toggle('playing', app.mode === 'play'); if (app.mode === 'menu') setBoothZoom(0); }
  // booth visuals
  if (app.mode === 'play' || app.mode === 'pause') {
    const jog = {};
    engine.decks.forEach((d, i) => { jog[`${i}.jog`] = d.data ? d.pos() / d.data.sr / 1.8 * Math.PI * 2 : 0; });
    for (let i = 0; i < 2; i++) {
      const d = engine.decks[i];
      const blink = (now % 1000) < 500 ? 1 : 0.15;
      lit[`${i}.play`] = d.playing ? 1 : d.data ? blink : 0;
      lit[`${i}.cue`] = d.data && !d.playing ? 1 : (d.cueHeld ? 1 : 0.15);
      lit[`${i}.sync`] = app.session?.synced && Math.abs(d.bpm() - engine.decks[1 - i].bpm()) < 0.02 && d.data ? 0.8 : 0;
      lit[`${i}.chcue`] = engine.ch[i].cueOn ? 1 : 0;
      lit[`${i}.loop4`] = d.loop.on ? 1 : 0;
      lit[`${i}.range`] = d.range > 0.1 ? 1 : 0.2;
      for (let k = 0; k < 8; k++) lit[`${i}.hot${k}`] = d.hot[k] != null ? 0.9 : 0.08;
      lit[`${i}.rpm33`] = d.data ? 0.9 : 0.15; lit[`${i}.rpm45`] = 0.05;
    }
    lit.split = engine.phones.split ? 1 : 0; lit.fxon = engine.fx.on ? 1 : 0;
    lit['fxb.dn'] = lit['fxb.up'] = 0.35;
    ['A', 'M', 'B'].forEach((t, i) => lit['fxt.' + i] = engine.fx.target === t ? 1 : 0.1);
    lit.horn = 0.3; lit.rewind = 0.3;
    const meters = [0, 1].map(i => Math.min(1, engine.level(engine.ch[i].an) * 1.15));
    const sp = room.bgU ? room.bgU.uLed.value : new THREE.Color(1, 0, 0);
    booth.sync({ decks: engine.decks, values, lit, jog, meters, spill: sp, spillI: mi.energy || 0, strobe: room.bgU ? room.bgU.uStrobe.value : 0 }, dt);
    screenT += dt;
    if (screenT > 1 / 15) {
      screenT = 0;
      const m = engine.masterDeck();
      if (booth.mode !== 'vinyl') engine.decks.forEach((d, i) => { drawPlayerScreen(booth.players[i].scr, d, i, m === d); drawJog(booth.players[i].jog.canvas, booth.players[i].jog.tex, d, jog[`${i}.jog`]); });
      if (booth.mixer.fxScr) drawFxScreen(booth.mixer.fxScr, engine.fx, engine.masterBpm());
    }
  }
  // draw (the flat and studios are photos with their own canvas: no 3D while they're up)
  if (app.mode === 'home') { home.update(dt); return; }
  renderer.setScissorTest(false); renderer.setClearColor(0x000000, 1);
  if (app.mode === 'menu' || app.mode === 'soundcheck' || app.mode === 'boot') {
    room.layout({ w: app.layout.W, h: app.layout.H }); app._lastRoomH = 0;
    room.render(renderer, 0, 0, app.layout.W, app.layout.H);
    hud.g.setTransform(1, 0, 0, 1, 0, 0); hud.g.clearRect(0, 0, hud.c.width, hud.c.height);
  } else {
    room.render(renderer, V.room.x, V.room.y, V.room.w, V.room.h);
    if (V.booth.h > 2) { renderer.setScissor(V.booth.x, V.booth.y, V.booth.w, V.booth.h); renderer.setScissorTest(true); renderer.setClearColor(0x020203, 1); renderer.clear(); booth.render(renderer, V.booth.x, V.booth.y, V.booth.w, V.booth.h); }
    hud.draw({ decks: engine.decks, session: app.session, layout: app.layout, geo: hudGeo(app.layout) });
  }
}
function updateGame(dt) {
  const s = app.session;
  if (s.b2b && app.mode === 'play') s.b2b.update(dt);
  $('energy').style.width = (s.energy * 100).toFixed(1) + '%';
  $('epct').textContent = Math.round(s.energy * 100) + '%';
  $('pts').textContent = Math.round(s.score).toLocaleString('en-GB');
  $('mult').textContent = '×' + s.mult.toFixed(1).replace('.0', '');
  const hc = Math.round(app.levelDef.venue === 'field' ? s.present * 7.5 : s.present);
  $('epct').textContent = Math.round(s.energy * 100) + '% · ' + hc.toLocaleString('en-GB') + ' IN';
  const gl = s.goals();
  const html = gl.map(g => `<li class="${g.done ? 'done' : ''}">${g.done ? '✓' : '○'} ${g.text}<b>${g.prog}</b></li>`).join('');
  // goals show in full when something changes, then step back so they don't sit on the dancers' faces
  if ($('goals').dataset.h !== html) { $('goals').innerHTML = html; $('goals').dataset.h = html; app._goalT = 0; }
  app._goalT = (app._goalT || 0) + dt; $('goals').classList.toggle('quiet', app._goalT > 8);
  $('goals').hidden = !gl.length || !$('coach').hidden;
  for (const p of s.popups) if (!p.shown && p.text) {
    p.shown = true; const el = document.createElement('div'); el.className = 'pop ' + p.kind; el.innerHTML = p.text + (p.sub ? `<small>${p.sub}</small>` : '');
    const box = $('pops'); box.innerHTML = ''; box.appendChild(el);
  }
  // the floor: who's on it, what they're asking for, what's going on
  const L2 = s.life, ts = Math.round(L2.tribalShare * 100), rest = L2.restless();
  const cards = L2.cards();
  const tn = s.b2b ? `<div class="turn ${s.b2b.cpuTurn ? 'cpu' : ''}"><b>${s.b2b.cpuTurn ? 'LADY SAFFRON\'S MIX' : s.b2b.names[s.b2b.turn] + ': YOUR MIX'}</b><span>${s.b2b.names[0]} ${s.b2b.score[0]} – ${s.b2b.score[1]} ${s.b2b.names[1]}</span></div>` : '';
  const lh = tn + `<div class="split"><div class="lab"><span class="${rest === 'tribal' ? 'hot' : ''}">TRIBAL ${ts}%</span><span class="${rest === 'garage' ? 'hot' : ''}">GARAGE ${100 - ts}%</span></div><div class="bar"><i style="width:${ts}%"></i><b></b></div></div>`
    + cards.map(c => `<div class="lcard ${c.k}"><b>${c.text}</b>${c.sub ? `<small>${c.sub}</small>` : ''}<div class="lt"><i style="width:${Math.round(c.p * 100)}%"></i></div></div>`).join('');
  if ($('life').dataset.h !== lh) { $('life').innerHTML = lh; $('life').dataset.h = lh; }
  $('life').hidden = app.crateOpen || !!app.levelDef.lesson && !app.coachDone;
  // all goals met: say so once
  if (gl.length && gl.every(g => g.done) && !s.allDone) { s.allDone = true; s.toast('SET NAILED', 'good', 'finish the record, then end the set from the pause menu'); }
}

// test hooks for automated checks (no effect on play)
window.__ff = { renderOnlyRoom() { renderer.setScissorTest(false); room.render(renderer, 0, 0, app.layout.W, app.layout.H); hud.g.clearRect(0, 0, hud.c.width, hud.c.height); }, get renderer() { return renderer; }, app, advance(dt = 1 / 30, n = 1) { for (let i = 0; i < n; i++) { if (MANUAL) engine.manualT = (engine.manualT || 0) + dt; loop(performance.now(), dt); } }, get engine() { return engine; }, get room() { return room; }, get booth() { return booth; }, get store() { return store; }, get home() { return home; }, TRACKS, act, soundcheck, startSet, loadTo, toggleCam, endSet, THREE, views };
boot().catch(e => { $('err').textContent += (e.stack || e) + '\n'; });
