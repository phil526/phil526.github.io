// Sound: recorded gunshots with a room or street tail, distance and direction for everything in the world,
// an ambience bed per map, and small synthesised sounds (steps, impacts, casings) so nothing is ever silent.
const base = (import.meta.env.BASE_URL || './') + 'audio/'
let ctx, master, sfx, amb, buffers = {}, ambNode = null, unlocked = false
const NAMES = ['carbine1', 'carbine2', 'carbine3', 'carbine-room', 'carbine-street', 'guard1', 'guard2', 'guard3', 'guard-far', 'reload', 'reload-done', 'dry', 'cock', 'glass',
  'amb-night', 'amb-day', 'amb-inside', 'amb-hospital', 'pistol', 'shout1', 'shout2', 'shout3', 'hurt1', 'hurt2', 'die1', 'die2', 'impact1', 'impact2', 'flesh1', 'flesh2', 'step-dirt', 'step-hard']
export const S = { vol: .9, ready: false }

export function unlock() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    master = ctx.createGain(); master.gain.value = S.vol; master.connect(ctx.destination)
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(master)
    sfx = ctx.createGain(); sfx.connect(comp); amb = ctx.createGain(); amb.gain.value = .55; amb.connect(master)
    for (const n of NAMES) fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : null).then(a => a && ctx.decodeAudioData(a)).then(b => { if (b) buffers[n] = b }).catch(() => { })
    S.ready = true
  }
  if (ctx.state !== 'running') ctx.resume()
  unlocked = true
}
export const setVolume = v => { S.vol = v; if (master) master.gain.value = v }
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
