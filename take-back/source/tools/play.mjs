// Plays a map through with a fake Xbox pad: aims at the nearest enemy and holds RT, then walks the objectives
// (clearing groups and moving the player into each reach box) and screenshots the debrief.
// node tools/play.mjs <map> <outdir> [time]
import { createRequire } from 'module'
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')
const [map, out = '/tmp/look', time = ''] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
const logs = []
p.on('console', m => { if (m.type() === 'error') logs.push('error: ' + m.text()) })
p.on('pageerror', e => logs.push('pageerror: ' + e.message))
await p.addInitScript(() => {
  const btn = () => ({ pressed: false, touched: false, value: 0 })
  window.__pad = { id: 'Xbox Wireless Controller (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }
  navigator.getGamepads = () => [window.__pad, null, null, null]
  window.__press = (i, on) => { const x = window.__pad.buttons[i]; x.pressed = on; x.value = on ? 1 : 0; window.__pad.timestamp++ }
})
await p.goto(`http://localhost:3100/?debug&nolo&god&map=${map}${time ? '&time=' + time : ''}`, { waitUntil: 'load' })
await p.waitForFunction(() => window.__tb && window.__tb.map && window.__tb.state === 'play', null, { timeout: 120000 })
await p.evaluate(() => { window.__tb.stepping = true })
const step = n => p.evaluate(n => window.__tb.step(n), n)
await step(30)

// --- 1. shoot the nearest enemy we can see, with RT on the pad
const aim = await p.evaluate(() => {
  const G = window.__tb, P = G.player
  let best = null, bd = 1e9
  for (const e of G.enemies) { if (e.dead) continue; const d = e.chestP.distanceTo(P.pos); if (d < bd) { bd = d; best = e } }
  // walk up to 9 m from it with a clear line, then aim
  const dir = best.chestP.clone().sub(P.pos); dir.y = 0; const L = dir.length(); dir.normalize()
  if (L > 9) P.pos.copy(best.g.position).addScaledVector(dir, -9)
  P.pos.y = best.g.position.y
  window.__target = best
  return { d: Math.min(L, 9).toFixed(1), hp: best.hp, group: best.group }
})
let res = null
for (let k = 0; k < 6; k++) {
  await p.evaluate(() => {
    const G = window.__tb, P = G.player, t = window.__target.chestP, e = P.eye || G.camera.position
    const d = t.clone().sub(G.camera.position)
    P.yaw = Math.atan2(-d.x, -d.z); P.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z))
  })
  await p.evaluate(() => window.__press(7, true)); await step(6); await p.evaluate(() => window.__press(7, false)); await step(4)
  res = await p.evaluate(() => ({ hp: window.__target.hp, dead: window.__target.dead, shots: window.__tb.shots, hits: window.__tb.hits, ammo: document.querySelector('#ammo')?.textContent.trim() }))
  if (res.dead) break
}
console.log('shoot', JSON.stringify(aim), '->', JSON.stringify(res))
await p.screenshot({ path: `${out}/${map}-shot.jpg`, type: 'jpeg', quality: 80 })

// --- 2. walk the objectives
const Y = { block: [0, 0, 0, -3], wards: [0, 3.4, 3.4, 3.4], hospital: [0, 0, 0, 0, 0], checkpoint: [0, 0, 0] }[map] || []
for (let i = 0; i < 10; i++) {
  const st = await p.evaluate(Y => {
    const G = window.__tb, ob = G.map.objectives[G.obj]
    if (!ob) return { done: true, state: G.state }
    if (ob.clear) for (const e of G.enemies) if (!e.dead && ob.clear.includes(e.group)) e.damage(999, true, G.player.pos)
    if (ob.reach) { const r = ob.reach; G.player.pos.set((r[0] + r[2]) / 2, Y[G.obj] ?? 0, (r[1] + r[3]) / 2) }
    return { obj: G.obj, text: ob.text, ui: document.querySelector('#obj')?.textContent.trim() }
  }, Y)
  if (st.done) break
  await step(40)
  console.log('objective', JSON.stringify(st))
}
await step(60)
const end = await p.evaluate(() => ({ state: window.__tb.state, title: document.querySelector('#dTitle')?.textContent, stats: document.querySelector('#dStats')?.innerText.replace(/\n/g, ' | '), kills: window.__tb.kills }))
console.log('end', JSON.stringify(end))
await p.screenshot({ path: `${out}/${map}-done.jpg`, type: 'jpeg', quality: 80 })
console.log(logs.slice(0, 10).join('\n'))
await b.close()
