// Sound: recorded gunshots with a room or street tail, distance and direction for everything in the world,
// an ambience bed per map, and small synthesised sounds (steps, impacts, casings) so nothing is ever silent.
const base = (import.meta.env.BASE_URL || './') + 'audio/'
let ctx, master, sfx, amb, vo, buffers = {}, ambNode = null, unlocked = false
const NAMES = ['carbine1', 'carbine2', 'carbine3', 'carbine-room', 'carbine-street', 'guard1', 'guard2', 'guard3', 'guard-far', 'reload', 'reload-done', 'dry', 'cock', 'glass',
  'amb-night', 'amb-day', 'amb-inside', 'amb-hospital', 'pistol', 'shout1', 'shout2', 'shout3', 'hurt1', 'hurt2', 'die1', 'die2', 'impact1', 'impact2', 'flesh1', 'flesh2', 'step-dirt', 'step-hard',
  // Chapter 1 voice lines (ElevenLabs speech)
  'vo-spotted', 'vo-spotted-day', 'vo-push', 'vo-inside', 'vo-offices', 'vo-topfloor', 'vo-empty', 'vo-signs', 'vo-staged', 'vo-heli', 'vo-radio', 'vo-sold', 'vo-medic', 'vo-doctor1', 'vo-doctor2',
  // kit and squad comms
  'frag', 'flashbang', 'ring', 'pin', 'bounce', 'nvon',
  'cm-r-contact', 'cm-r-flankL', 'cm-r-flankR', 'cm-r-clear', 'cm-r-down', 'cm-o-contact', 'cm-o-flankL', 'cm-o-flankR', 'cm-o-reload', 'cm-o-clear', 'cm-o-down', 'cm-m-frag', 'cm-m-flash']
export const S = { vol: .9, ready: false }

export function unlock() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    master = ctx.createGain(); master.gain.value = S.vol; master.connect(ctx.destination)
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
export const setVolume = v => { S.vol = v; if (master) master.gain.value = v; if (vo) vo.gain.value = v }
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
// Synthesised: a short filtered noise burst.
export function noise(o = {}) {
  if (!ctx) return
  const len = o.len || .08, n = ctx.createBuffer(1, ctx.sampleRate * len | 0, ctx.sampleRate), d = n.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, o.decay || 3)
  const src = ctx.createBufferSource(); src.buffer = n
  const f = ctx.createBiquadFilter(); f.type = o.type || 'bandpass'; f.frequency.value = o.freq || 900; f.Q.value = o.q || 1.2
  const { g, pan } = spatial(o.pos, o.vol ?? .3)
  const gain = ctx.createGain(); gain.gain.value = g
  src.connect(f); f.connect(gain)
  if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; gain.connect(p); p.connect(sfx) } else gain.connect(sfx)
  src.start(ctx.currentTime + (o.delay || 0))
}
export function tone(freq, len, o = {}) {
  if (!ctx) return
  const os = ctx.createOscillator(); os.type = o.type || 'sine'; os.frequency.value = freq
  if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, ctx.currentTime + len)
  const g = ctx.createGain(); g.gain.setValueAtTime(o.vol ?? .1, ctx.currentTime); g.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime + len)
  os.connect(g); g.connect(sfx); os.start(); os.stop(ctx.currentTime + len)
}
// Ambience bed: a recorded loop if there is one, otherwise wind made from filtered noise.
export function ambience(name, vol = .5) {
  if (!ctx) return
  if (ambNode) { try { ambNode.stop() } catch (e) { } ambNode = null }
  const go = () => {
    let src
    if (buffers[name]) { src = ctx.createBufferSource(); src.buffer = buffers[name]; src.loop = true; const g = ctx.createGain(); g.gain.value = vol; src.connect(g); g.connect(amb) }
    else {
      const len = 4, b = ctx.createBuffer(2, ctx.sampleRate * len, ctx.sampleRate)
      for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < d.length; i++) { v = v * .995 + (Math.random() * 2 - 1) * .02; d[i] = v * 2.5 } }
      src = ctx.createBufferSource(); src.buffer = b; src.loop = true
      const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = name === 'amb-inside' ? 300 : 650
      const g = ctx.createGain(); g.gain.value = vol * .6; src.connect(f); f.connect(g); g.connect(amb)
    }
    src.start(); ambNode = src
  }
  ambWant = name
  go()
  // the recording may still be loading: swap it in when it arrives
  if (!buffers[name]) { let n = 0; const t = setInterval(() => { if (ambWant !== name || ++n > 20) return clearInterval(t); if (buffers[name]) { clearInterval(t); ambience(name, vol) } }, 1000) }
}
let ambWant = null
export function stopAmbience() { ambWant = null; if (ambNode) { try { ambNode.stop() } catch (e) { } ambNode = null } }

// ------------------------------------------------------------------------------------ game sounds
export function gunshot(kind, inside, pos) {
  if (kind === 'carbine') {
    play('carbine' + (1 + (Math.random() * 3 | 0)), { vol: 1, vary: .05 })
    play(inside ? 'carbine-room' : 'carbine-street', { vol: inside ? .55 : .45, delay: .01 })
    if (!buffers.carbine1) noise({ len: .18, freq: 1200, q: .4, vol: .9, decay: 4 })
  } else if (kind === 'pistol') {
    if (buffers.pistol) play('pistol', { vol: 1 }); else play('guard' + (1 + (Math.random() * 3 | 0)), { vol: 1.1, rate: 1.05 })
    play(inside ? 'carbine-room' : 'carbine-street', { vol: .35, delay: .01, rate: 1.1 })
  } else {
    const d = pos ? Math.hypot(pos.x - listener.x, pos.z - listener.z) : 0
    if (d > 18) play('guard-far', { pos, vol: 2.2 }); else play('guard' + (1 + (Math.random() * 3 | 0)), { pos, vol: 1.6 })
  }
}
export function step(hard, vol = .12, pos) {
  if (buffers[hard ? 'step-hard' : 'step-dirt']) play(hard ? 'step-hard' : 'step-dirt', { vol: vol * 2.4, pos, vary: .25 })
  else noise({ len: .06, freq: hard ? 1600 : 500, q: hard ? 2 : .7, vol, pos, decay: 5 })
}
export function impact(pos, flesh) {
  const n = flesh ? 'flesh' + (1 + (Math.random() * 2 | 0)) : 'impact' + (1 + (Math.random() * 2 | 0))
  if (buffers[n]) play(n, { pos, vol: flesh ? 1.2 : .8, vary: .2 })
  else noise({ len: flesh ? .07 : .05, freq: flesh ? 300 : 2400, q: flesh ? .8 : 3, vol: .5, pos })
}
export function casing(delay = .35) { tone(5200 + Math.random() * 1400, .05, { vol: .025, type: 'triangle' }); setTimeout(() => tone(4800 + Math.random() * 900, .04, { vol: .018, type: 'triangle' }), delay * 1000) }
export function voice(kind, pos) {
  const n = kind + (1 + (Math.random() * (kind === 'shout' ? 3 : 2) | 0))
  if (buffers[n]) play(n, { pos, vol: 1.4, vary: .1 })
}
export function menuTick() { tone(1320, .05, { vol: .05, type: 'square' }) }
export function menuGo() { tone(660, .09, { vol: .06, type: 'square' }); setTimeout(() => tone(990, .12, { vol: .05, type: 'square' }), 70) }

// ------------------------------------------------------------------------------------ story sounds (synthesised)
// A two-tone wail rising and falling, like a camp alarm. Returns a stop function.
export function siren(len = 14, vol = .05) {
  if (!ctx) return () => { }
  const os = ctx.createOscillator(); os.type = 'sawtooth'
  const lfo = ctx.createOscillator(); lfo.frequency.value = .28; const depth = ctx.createGain(); depth.gain.value = 260
  lfo.connect(depth); depth.connect(os.frequency); os.frequency.value = 640
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500
  const g = ctx.createGain(), t = ctx.currentTime
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 1.2); g.gain.setValueAtTime(vol, t + len - 2); g.gain.linearRampToValueAtTime(0, t + len)
  os.connect(f); f.connect(g); g.connect(sfx); os.start(); lfo.start(); os.stop(t + len); lfo.stop(t + len)
  return () => { try { g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, .2); os.stop(ctx.currentTime + 1); lfo.stop(ctx.currentTime + 1) } catch (e) { } }
}
// Helicopter: low noise chopped by the blade rate, plus a turbine whine. set(level 0..1) moves it in and out.
export function rotor() {
  if (!ctx) return { set() { }, stop() { } }
  const len = 2, b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0)
  let v = 0; for (let i = 0; i < d.length; i++) { v = v * .97 + (Math.random() * 2 - 1) * .1; d[i] = v * 3 }
  const src = ctx.createBufferSource(); src.buffer = b; src.loop = true
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420
  const chop = ctx.createGain(); chop.gain.value = .5
  const lfo = ctx.createOscillator(); lfo.type = 'square'; lfo.frequency.value = 17; const lg = ctx.createGain(); lg.gain.value = .5
  lfo.connect(lg); lg.connect(chop.gain)
  const whine = ctx.createOscillator(); whine.type = 'triangle'; whine.frequency.value = 2300; const wg = ctx.createGain(); wg.gain.value = .012
  const g = ctx.createGain(); g.gain.value = 0
  src.connect(lp); lp.connect(chop); chop.connect(g); whine.connect(wg); wg.connect(g); g.connect(sfx)
  src.start(); lfo.start(); whine.start()
  return {
    set(k) { g.gain.setTargetAtTime(k * .9, ctx.currentTime, .4) },
    stop() { g.gain.setTargetAtTime(0, ctx.currentTime, .5); setTimeout(() => { try { src.stop(); lfo.stop(); whine.stop() } catch (e) { } }, 2500) },
  }
}
// A heavy machine gun burst from far off (the recorded guard shot, pitched down).
export function heavyGun(pos) { play('guard' + (1 + (Math.random() * 3 | 0)), { pos, vol: 2.4, rate: .72, vary: .08 }); noise({ len: .12, freq: 160, q: .5, vol: .5, pos }) }
// Muffled: everything heard as if half conscious.
export function muffle(on) { if (!master) return; master.gain.setTargetAtTime(on ? S.vol * .45 : S.vol, ctx.currentTime, .6) }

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
