// Sound: recorded gunshots with a room or street tail, distance and direction for everything in the world,
// an ambience bed per map. Every sound is a recording (ElevenLabs sound effects, ChatGPT voices for Chapters 4-5); nothing is synthesised.
const base = (import.meta.env.BASE_URL || './') + 'audio/'
let ctx, master, dull, sfx, amb, vo, buffers = {}, ambNode = null, unlocked = false
const NAMES = ['carbine1', 'carbine2', 'carbine3', 'carbine-room', 'carbine-street', 'guard1', 'guard2', 'guard3', 'guard-far', 'reload', 'reload-done', 'dry', 'cock', 'glass',
  'amb-night', 'amb-day', 'amb-inside', 'amb-hospital', 'pistol', 'shout1', 'shout2', 'shout3', 'hurt1', 'hurt2', 'die1', 'die2', 'impact1', 'impact2', 'flesh1', 'flesh2', 'step-dirt', 'step-hard',
  // Chapter 1 voice lines (ElevenLabs speech)
  'vo-spotted', 'vo-spotted-day', 'vo-push', 'vo-inside', 'vo-offices', 'vo-topfloor', 'vo-empty', 'vo-signs', 'vo-staged', 'vo-heli', 'vo-radio', 'vo-sold', 'vo-medic', 'vo-doctor1', 'vo-doctor2',
  // kit and squad comms
  'frag', 'flashbang', 'ring', 'pin', 'bounce', 'nvon',
  'cm-r-contact', 'cm-r-flankL', 'cm-r-flankR', 'cm-r-clear', 'cm-r-down', 'cm-o-contact', 'cm-o-flankL', 'cm-o-flankR', 'cm-o-reload', 'cm-o-clear', 'cm-o-down', 'cm-m-frag', 'cm-m-flash', 'cm-r-mandown', 'cm-r-revive', 'cm-o-mandown', 'cm-o-revive', 'cm-r-ammo',
  // round 3: doors, melee, pickups, revive, and recordings in place of the old synthesised sounds
  'kick', 'door-burst', 'door-open', 'casing', 'whiz', 'hit-me', 'hmg', 'butt', 'ammo', 'medic', 'glass2', 'torch', 'nvoff', 'ui-tick', 'ui-go', 'siren', 'heli',
  // round 4: smoke grenade, trap blow-out, half-conscious breathing and heartbeat
  'heart', 'smoke', 'blowout', 'breath', 'heli-close', 'debris',
  // Chapters 2 and 3 (and the Chapter 1 tie-ins): voice lines and the sounds of the hospital escape, the chase and the city
  'v2-varga1', 'v2-varga15', 'v2-nurse1', 'v2-nurse2', 'v2-matt1', 'v2-varga2', 'v2-varga3', 'v2-varga4', 'v2-varga5', 'v2-capt1', 'v2-matt2', 'v2-varga6', 'v2-capt2', 'v2-voss1', 'v2-matt3', 'v2-matt4', 'v2-matt5', 'v2-varga7', 'v2-varga8', 'v2-voss2', 'v2-varga9', 'v2-varga10', 'v2-varga11', 'v2-varga12', 'v2-varga13', 'v2-voss3', 'v2-varga14', 'v2-ow1', 'v3-news1', 'v3-varga1', 'v3-matt1', 'v3-matt2', 'v3-varga2', 'v3-varga3', 'v3-nadia1', 'v3-matt4', 'v3-nadia2', 'v3-voss4', 'v3-nadia3', 'v3-nadia4', 'v3-matt5', 'vo-sold2', 'vo-ow-house', 'v3-matt3',
  // Chapter 2 lines that were subtitle-only until it was re-voiced with ChatGPT (27 Dec 2026). All v2- files are ChatGPT now;
  // the original ElevenLabs takes of v2-varga1..15, v2-matt1..5, v2-voss1..3, v2-nurse, v2-capt and v2-ow1 are kept in public/audio/elevenlabs-ch2/
  'v2-matt6', 'v2-varga16', 'v2-varga17', 'v2-varga18', 'v2-varga19', 'v2-matt7', 'v2-varga20', 'v2-varga21', 'v2-varga22', 'v2-matt8', 'v2-matt9', 'v2-voss4', 'v2-matt10', 'v2-voss5', 'v2-matt11', 'v2-matt12', 'v2-varga23', 'v2-matt13', 'v2-varga24', 'v2-voss6', 'v2-varga25', 'v2-voss7', 'v2-varga26', 'v2-varga27', 'v2-matt14', 'v2-varga28',
  'amb-rain', 'drone', 'amb-engine', 'truck', 'powerdown', 'crash', 'rope', 'drone-die',
  // Chapters 4 and 5 voice lines (ChatGPT speech, 27 Dec 2026; see tools/voice-lines-ch45.md)
  'v4-kerr1', 'v4-kerr2', 'v4-matthe1', 'v4-matthe2', 'v4-halber1', 'v4-kerr3', 'v4-varga1', 'v4-matthe3', 'v4-matthe4', 'v4-kerr4', 'v4-matthe5', 'v4-halber2', 'v4-kerr5', 'v4-kerr6', 'v4-kerr7',
  'v4-overwa1', 'v4-matthe6', 'v4-matthe7', 'v4-matthe8', 'v4-matthe9', 'v4-kerr8', 'v4-kerr9', 'v4-matthe10', 'v4-matthe11', 'v4-kerr10', 'v4-varga2', 'v4-interc1', 'v4-interc2', 'v5-matthe1',
  'v5-kerr1', 'v5-voss1', 'v5-varga1', 'v5-kerr2', 'v5-matthe2', 'v5-kerr3', 'v5-kerr4', 'v5-halber1', 'v5-leader1', 'v5-team1', 'v5-matthe3', 'v5-voss2', 'v5-kerr5', 'v5-kerr6', 'v5-matthe4',
  'v5-overwa1', 'v5-matthe5', 'v5-screen1', 'v5-kerr7', 'v5-voss3', 'v5-voss4', 'v5-matthe6', 'v5-hale1', 'v5-matthe7', 'v5-hale2', 'v5-matthe8', 'v5-hale3',
  'v5-end-m1', 'v5-end-hale', 'v5-end-kerr', 'v5-end-m3']
export const S = { vol: .9, ready: false }

export function unlock() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    // the world mix runs through a low-pass that closes when you are stunned or fading out (daze)
    dull = ctx.createBiquadFilter(); dull.type = 'lowpass'; dull.frequency.value = 22000; dull.Q.value = .9; dull.connect(ctx.destination)
    master = ctx.createGain(); master.gain.value = S.vol; master.connect(dull)
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(master)
    sfx = ctx.createGain(); sfx.connect(comp); amb = ctx.createGain(); amb.gain.value = .55; amb.connect(master)
    // voice lines skip the compressor and the wounded muffle, so they stay clear over gunfire
    vo = ctx.createGain(); vo.gain.value = S.vol; vo.connect(ctx.destination)
    for (const n of NAMES) fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).then(a => a && ctx.decodeAudioData(a)).then(b => { if (b) buffers[n] = b }).catch(() => { })
    S.ready = true
  }
  if (ctx.state !== 'running') ctx.resume()
  unlocked = true
}
export const setVolume = v => { S.vol = v; if (master) master.gain.value = v * (1 - .55 * dazeK); if (vo) vo.gain.value = v }
export const has = n => !!buffers[n]

let listener = { x: 0, z: 0, yaw: 0 }
export function setListener(p, yaw) { listener.x = p.x; listener.z = p.z; listener.yaw = yaw }
function spatial(pos, vol) {
  if (!pos) return { g: vol, pan: 0 }
  const dx = pos.x - listener.x, dz = pos.z - listener.z, d = Math.hypot(dx, dz)
  const ang = Math.atan2(dx, -dz) + listener.yaw
  return { g: vol / (1 + d * d * .012), pan: Math.max(-1, Math.min(1, Math.sin(ang) * Math.min(1, d / 3))), d }
}
export function play(name, o = {}) {
  if (!ctx || !buffers[name]) return null
  const src = ctx.createBufferSource(); src.buffer = buffers[name]; src.playbackRate.value = (o.rate || 1) * (1 + (Math.random() - .5) * (o.vary ?? .06))
  const { g, pan } = spatial(o.pos, o.vol ?? 1)
  const gain = ctx.createGain(); gain.gain.value = g
  let node = src
  if (o.low) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.low; node.connect(f); node = f }
  node.connect(gain)
  if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; gain.connect(p); p.connect(sfx) } else gain.connect(sfx)
  src.start(ctx.currentTime + (o.delay || 0))
  return src
}
// (the old synthesised noise and tone helpers are gone: every sound is a recording)
// Ambience bed: a recorded loop. If it is still loading, it starts as soon as it arrives.
export function ambience(name, vol = .5) {
  if (!ctx) return
  if (ambNode) { try { ambNode.stop() } catch (e) { } ambNode = null }
  ambWant = name
  if (buffers[name]) { const src = ctx.createBufferSource(); src.buffer = buffers[name]; src.loop = true; const g = ctx.createGain(); g.gain.value = vol; src.connect(g); g.connect(amb); src.start(); ambNode = src; return }
  let n = 0; const t = setInterval(() => { if (ambWant !== name || ++n > 30) return clearInterval(t); if (buffers[name]) { clearInterval(t); ambience(name, vol) } }, 500)
}
let ambWant = null
export function stopAmbience() { ambWant = null; if (ambNode) { try { ambNode.stop() } catch (e) { } ambNode = null } }

// ------------------------------------------------------------------------------------ game sounds
export function gunshot(kind, inside, pos) {
  if (kind === 'carbine') {
    play('carbine' + (1 + (Math.random() * 3 | 0)), { vol: 1, vary: .05 })
    play(inside ? 'carbine-room' : 'carbine-street', { vol: inside ? .55 : .45, delay: .01 })
  } else if (kind === 'pistol') {
    if (buffers.pistol) play('pistol', { vol: 1 }); else play('guard' + (1 + (Math.random() * 3 | 0)), { vol: 1.1, rate: 1.05 })
    play(inside ? 'carbine-room' : 'carbine-street', { vol: .35, delay: .01, rate: 1.1 })
  } else {
    const d = pos ? Math.hypot(pos.x - listener.x, pos.z - listener.z) : 0
    if (d > 18) play('guard-far', { pos, vol: 2.2 }); else play('guard' + (1 + (Math.random() * 3 | 0)), { pos, vol: 1.6 })
  }
}
export function step(hard, vol = .12, pos) {
  play(hard ? 'step-hard' : 'step-dirt', { vol: vol * 2.4, pos, vary: .25 })
}
export function impact(pos, flesh) {
  const n = flesh ? 'flesh' + (1 + (Math.random() * 2 | 0)) : 'impact' + (1 + (Math.random() * 2 | 0))
  play(n, { pos, vol: flesh ? 1.2 : .8, vary: .2 })
}
// brass on the floor, a moment after the shot (a slice of the recording so each one differs)
export function casing(delay = .35) { if (!ctx || !buffers.casing) return; const src = ctx.createBufferSource(); src.buffer = buffers.casing; src.playbackRate.value = .9 + Math.random() * .25; const g = ctx.createGain(); g.gain.value = .16; src.connect(g); g.connect(sfx); const off = Math.random() * .9; src.start(ctx.currentTime + delay, off, .55) }
export function voice(kind, pos) {
  const n = kind + (1 + (Math.random() * (kind === 'shout' ? 3 : 2) | 0))
  if (buffers[n]) play(n, { pos, vol: 1.4, vary: .1 })
}
// menus: a radio selector click, and a rifle being charged to start
export function menuTick() { play('ui-tick', { vol: .5, vary: .08 }) }
export function menuGo() { play('ui-go', { vol: .45, vary: 0 }) }

// ------------------------------------------------------------------------------------ story sounds (recorded)
// a looped recording with a level that can move: returns { set(level), stop() }
function loop(name, vol, fadeIn = .4, bus) {
  if (!ctx || !buffers[name]) return { set() { }, stop() { } }
  const src = ctx.createBufferSource(); src.buffer = buffers[name]; src.loop = true; src.loopStart = .05; src.loopEnd = buffers[name].duration - .05
  const g = ctx.createGain(); g.gain.value = 0; src.connect(g); g.connect(bus || sfx); src.start(0, .05)
  return {
    set(k) { g.gain.setTargetAtTime(k * vol, ctx.currentTime, fadeIn) },
    stop(f = .5) { g.gain.setTargetAtTime(0, ctx.currentTime, f); setTimeout(() => { try { src.stop() } catch (e) { } }, f * 5000) },
  }
}
// the camp alarm: a recorded siren wailing across the compound. Returns a stop function.
export function siren(len = 14, vol = .05) {
  const L = loop('siren', vol * 9, 1.2); L.set(1)
  const t = setTimeout(() => L.stop(1), (len - 2) * 1000)
  return () => { clearTimeout(t); L.stop(.3) }
}
// Helicopter: a recorded hover loop. set(level 0..1) moves it in and out.
export function rotor() { return loop('heli', 1.1) }
// any recorded loop with a level that can move (the close rotor wash, a smoke canister's hiss)
export const hum = (name, vol, fadeIn) => loop(name, vol, fadeIn)
// The helicopter's door gun: a recorded heavy machine gun burst.
// (the recording is a whole burst, so a run of calls only restarts it once it has played out)
let hmgT = 0
export function heavyGun(pos) { if (!ctx || ctx.currentTime - hmgT < 2.1) return; hmgT = ctx.currentTime; play('hmg', { pos, vol: 2.6, vary: .08 }) }
// Dazed hearing, 0 (clear) to 1 (nearly gone): the world mix loses its top end and level together, the way your
// ears go after a blast or as you pass out. The game sets it every frame from what is happening to you;
// muffle(true) holds it down for the story scenes whatever else is going on.
let held = 0, dazeK = 0
export function daze(k) {
  if (!ctx) return
  k = Math.max(0, Math.min(1, Math.max(k, held)))
  if (Math.abs(k - dazeK) < .004) return
  dazeK = k
  dull.frequency.setTargetAtTime(22000 * Math.pow(300 / 22000, Math.pow(k, .8)), ctx.currentTime, .12)
  master.gain.setTargetAtTime(S.vol * (1 - .55 * k), ctx.currentTime, .15)
}
export function muffle(on) { held = on ? .72 : 0; daze(dazeK) }
// inside your own head: a heartbeat and ragged breathing, each 0..1, heard clear of the muffle
let heartL = null, breathL = null
export function body(heart, breath) {
  if (!ctx) return
  if (heart > .01 && !heartL && buffers.heart) heartL = loop('heart', 1.3, .5, vo)
  if (breath > .01 && !breathL && buffers.breath) breathL = loop('breath', .75, .7, vo)
  heartL?.set(heart); breathL?.set(breath)
}

// A spoken line. o.low muffles it (heard through a haze), o.vol scales it. Returns the source or null if not loaded.
let lastLine = null
export function say(name, o = {}) {
  if (!ctx || !buffers[name]) return null
  try { lastLine?.stop() } catch (e) { }
  const src = ctx.createBufferSource(); src.buffer = buffers[name]
  const g = ctx.createGain(); g.gain.value = o.vol ?? 1
  let node = src
  if (o.low) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.low; node.connect(f); node = f }
  node.connect(g); g.connect(vo); src.start(ctx.currentTime + (o.delay || 0))
  lastLine = src
  // duck the ambience (rain, wind, rotor beds) under the line so the words sit on top, then let it back up
  const t0 = ctx.currentTime + (o.delay || 0), t1 = t0 + src.buffer.duration
  amb.gain.cancelScheduledValues(ctx.currentTime); amb.gain.setTargetAtTime(.3, t0, .08); amb.gain.setTargetAtTime(.55, t1, .35)
  return src
}
export function hush() { try { lastLine?.stop() } catch (e) { } lastLine = null }
// a sound heard inside your own head (ear ringing, your own radio): skips the world mix and the muffle
export function ear(name, vol = 1) {
  if (!ctx || !buffers[name]) return null
  const src = ctx.createBufferSource(); src.buffer = buffers[name]
  const g = ctx.createGain(); g.gain.value = vol; src.connect(g); g.connect(vo); src.start()
  return src
}
