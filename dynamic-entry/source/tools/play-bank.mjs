// Plays the bank through with a fake Xbox pad and checks the hostage mechanics for real:
// shoots the roof lookout (RT), makes a dazed suspect give up (LB) and cuffs him (hold X), lets a boardroom guard
// start the executioner clock, takes him down, secures every hostage (hold X), then walks the rest of the
// objectives to the debrief. Screenshots go to <outdir>. node tools/play-bank.mjs <outdir> [diff]
import { createRequire } from 'module'
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')
const [out = '/tmp/de/play', diff = 'normal'] = process.argv.slice(2)
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
const logs = []
p.on('console', m => { if (m.type() === 'error' && !/403|404/.test(m.text())) logs.push('error: ' + m.text()) })
p.on('pageerror', e => logs.push('pageerror: ' + e.message))
await p.addInitScript(() => {
  const btn = () => ({ pressed: false, touched: false, value: 0 })
  window.__pad = { id: 'Xbox Wireless Controller (STANDARD GAMEPAD)', index: 0, connected: true, mapping: 'standard', timestamp: 0, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, btn) }
  navigator.getGamepads = () => [window.__pad, null, null, null]
  window.__press = (i, on) => { const x = window.__pad.buttons[i]; x.pressed = on; x.value = on ? 1 : 0; window.__pad.timestamp++ }
})
await p.goto(`http://127.0.0.1:3100/?debug&nolo&god&map=bank&diff=${diff}`, { waitUntil: 'load' })
await p.waitForFunction(() => window.__tb && window.__tb.map && window.__tb.state === 'play', null, { timeout: 180000 })
await p.evaluate(() => { window.__tb.stepping = true; if (document.pointerLockElement) document.exitPointerLock(); window.__tb.crumbs && (window.__tb.crumbs.visible = false) })
const step = n => p.evaluate(n => window.__tb.step(n), n)
const shot = async n => { await p.evaluate(() => { const c = window.__tb.crumbs; if (c) c.visible = false }); await p.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 80 }) }
const state = () => p.evaluate(() => { const G = window.__tb, S = G.mission.st; return { obj: G.obj, text: G.map.objectives[G.obj]?.text, state: G.state, saved: S.saved, lost: S.lost, arrests: S.arrests, unlawful: S.unlawful, hud: document.querySelector('#hostN')?.textContent } })
const lookAt = sel => p.evaluate(sel => { const G = window.__tb, P = G.player, t = eval(sel); const d = t.clone().sub(G.camera.position); P.yaw = Math.atan2(-d.x, -d.z); P.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)) }, sel)
const goto = (x, y, z) => p.evaluate(([x, y, z]) => { const P = window.__tb.player; P.pos.set(x, y, z); P.vel.set(0, 0, 0) }, [x, y, z])

// stands next to a held hostage from whichever side the furniture allows (the target check must pick that
// hostage), then holds X. Returns the hostage's name when no side works, so a stuck hostage shows as a FAIL.
const secure = async room => p.evaluate(async room => {
  const G = window.__tb, P = G.player, c = G.civs.filter(c => c.room === room && !c.dead && c.hState === 'held')[0]
  if (!c) return 'none'
  const V3 = G.T.Vector3
  for (let a = 0; a < 16; a++) {
    const ang = a * Math.PI / 8, r = a < 8 ? 1.0 : 1.5
    P.pos.set(c.g.position.x + Math.sin(ang) * r, c.g.position.y, c.g.position.z + Math.cos(ang) * r); P.vel.set(0, 0, 0)
    G.step(12)   // let collision settle
    const d = c.chestP.clone().sub(G.camera.position); P.yaw = Math.atan2(-d.x, -d.z); P.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); G.step(2)
    const t = G.mission.target(P)
    if (t && t.who === c) { window.__press(2, true); G.step(80); window.__press(2, false); G.step(3); return c.hState === 'secured' ? 'ok' : 'held:' + c.look }
  }
  return 'unreachable:' + c.look + ' at ' + c.g.position.toArray().map(v => v.toFixed(2))
}, room)
const check = []
const ok = (name, v, extra = '') => { check.push(`${v ? 'PASS' : 'FAIL'} ${name} ${extra}`); console.log(check.at(-1)) }
await step(20)

// --- 1. the roof lookout, shot with RT
await goto(-1.5, 8.4, -9)
for (let k = 0; k < 8; k++) {
  await lookAt('G.enemies[0].chestP'); await p.evaluate(() => window.__press(7, true)); await step(5); await p.evaluate(() => window.__press(7, false)); await step(3)
  if (await p.evaluate(() => window.__tb.enemies[0].dead)) break
}
ok('roof lookout shot with RT', await p.evaluate(() => window.__tb.enemies[0].dead), JSON.stringify(await p.evaluate(() => ({ shots: window.__tb.shots, hits: window.__tb.hits }))))
await step(10); await shot('01-roof')
ok('objective moves on after the roof', (await state()).obj >= 1, (await state()).text)

// --- 2. down the stairs (walk it with the stick to check the stair works), then the landing
await goto(0, 8.4, -20)
await p.evaluate(() => { const P = window.__tb.player; P.yaw = 0; P.pitch = -.2; window.__pad.axes[1] = -1 })
for (let k = 0; k < 8; k++) { await step(40); const y = await p.evaluate(() => window.__tb.player.pos.z); if (y < -29.5) break }
await p.evaluate(() => { window.__pad.axes[1] = 0 })
const pos = await p.evaluate(() => window.__tb.player.pos.toArray().map(v => +v.toFixed(2)))
ok('walked down the roof stairs to the first floor', pos[1] < 4.6 && pos[2] < -27, JSON.stringify(pos))
await step(5); await shot('02-landing')

// --- 3. a dazed suspect gives up when shouted at (LB), then cuffed (hold X)
const sus = 1   // the one rifling the manager's office
await goto(-4.5, 4.2, -33.4)
await p.evaluate(i => { const e = window.__tb.enemies[i]; e.stun = 4; e.alert = 1 }, sus)
let gave = false
for (let k = 0; k < 10 && !gave; k++) {
  await lookAt(`G.enemies[${sus}].chestP`); await p.evaluate(() => window.__press(4, true)); await step(2); await p.evaluate(() => window.__press(4, false)); await step(30)
  gave = await p.evaluate(i => window.__tb.enemies[i].gaveUp, sus)
  if (!gave) await p.evaluate(i => { window.__tb.enemies[i].stun = 4 }, sus)
}
ok('dazed suspect gives up after LB shouts', gave)
await step(20); await shot('03-surrender')
// stand where the target check picks him (furniture can block one side), as a player would
const prompt1 = await p.evaluate(i => {
  const G = window.__tb, e = G.enemies[i], P = G.player
  for (let a = 0; a < 16; a++) {
    const ang = a * Math.PI / 8 + Math.PI / 2, r = a < 8 ? .9 : 1.4
    P.pos.set(e.g.position.x + Math.sin(ang) * r, e.g.position.y, e.g.position.z + Math.cos(ang) * r); P.vel.set(0, 0, 0); G.step(12)   // let collision settle
    const d = e.chestP.clone().sub(G.camera.position); P.yaw = Math.atan2(-d.x, -d.z); P.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)); G.step(4)
    if (G.mission.target(P)?.who === e && P.pos.distanceTo(e.g.position) < 1.6 && Math.abs(P.pos.y - e.g.position.y) < .3) break
  }
  return document.querySelector('#prompt').textContent
}, sus)
await p.evaluate(() => window.__press(2, true))
for (let k = 0; k < 5; k++) { await step(20); if (process.env.DBG) console.log('hold', JSON.stringify(await p.evaluate(i => { const G = window.__tb, e = G.enemies[i], P = G.player, t = G.mission.target(P); return { t: t && (t.who === e), prog: +G.mission.st.prog.toFixed(2), e: e.g.position.toArray().map(v => +v.toFixed(2)), p: P.pos.toArray().map(v => +v.toFixed(2)), yaw: +P.yaw.toFixed(2), clip: e.clip || e.cur } }, sus))) }
await p.evaluate(() => window.__press(2, false)); await step(3)
ok('hold X cuffs him', await p.evaluate(i => window.__tb.enemies[i].cuffed, sus), `prompt="${prompt1}"`)
await shot('04-cuffed')
// the rest of the floor
await p.evaluate(() => { const G = window.__tb; for (const e of G.enemies) if (e.group === 2 && !e.dead && !e.cuffed) e.damage(999, true, G.player.pos) })
await step(10)
ok('first floor cleared with one arrest', (await state()).obj >= 3, (await state()).text)

// --- 4. boardroom: the guards hear us, one puts a gun on a hostage; we watch the clock, then take him
await goto(-.6, 4.2, -40.5)
await p.evaluate(() => { const G = window.__tb; G.dev.ai = true; for (const e of G.enemies) if (e.group === 3) { e.alert = 1 } })
await step(60)
const ex = await p.evaluate(() => { const r = window.__tb.mission.st.rooms.A; return { exec: !!r.exec, t: r.execT && +r.execT.toFixed(1), bar: document.querySelector('#exec')?.className } })
ok('executioner picks a hostage', ex.exec, JSON.stringify(ex))
await step(40); await shot('05-execution')
const ex2 = await p.evaluate(() => { const r = window.__tb.mission.st.rooms.A; return { t: r.execT && +r.execT.toFixed(1), bar: document.querySelector('#exec')?.textContent } })
console.log('clock', JSON.stringify(ex2))
await p.evaluate(() => { const G = window.__tb, r = G.mission.st.rooms.A; if (r.exec) r.exec.damage(999, true, G.player.pos); for (const e of G.enemies) if (e.group === 3 && !e.dead) e.damage(999, true, G.player.pos) })
await step(20)
await p.evaluate(() => { window.__tb.dev.ai = false })
// secure the three hostages
for (let k = 0; k < 4; k++) { const r = await secure('A'); if (r === 'none') break; if (r !== 'ok') console.log('boardroom:', r) }
await shot('06-boardroom')
let s = await state()
ok('boardroom hostages secured and objective done', s.obj >= 4, JSON.stringify(s))

// --- 5. mezzanine, hall
await goto(0, 4.2, -47); await step(10)
await p.evaluate(() => { const G = window.__tb; for (const e of G.enemies) if (e.group === 4) e.damage(999, true, G.player.pos) })
await step(10)
await goto(0, 0, -57.5); await step(5)
await p.evaluate(() => { const G = window.__tb; for (const e of G.enemies) if ((e.group === 5 || e.group === 6) && !e.dead) e.damage(999, true, G.player.pos) })
await step(10)
for (let k = 0; k < 8; k++) { const r = await secure('B'); if (r === 'none') break; if (r !== 'ok') console.log('hall:', r) }
await shot('07-hall')
s = await state()
ok('hall hostages secured and objective done', s.obj >= 7, JSON.stringify(s))

// --- 6. down to the vault, clear, debrief
await goto(0, -4.2, -82); await step(10)
await p.evaluate(() => { const G = window.__tb; for (const e of G.enemies) if (!e.dead && !e.cuffed) e.damage(999, true, G.player.pos) })
await step(30)
s = await state()
ok('debrief reached', s.state === 'done', JSON.stringify(s))
await shot('08-debrief')
console.log(JSON.stringify(await p.evaluate(() => document.querySelector('#dStats')?.innerText.replace(/\n/g, ' | '))))
console.log(logs.slice(0, 10).join('\n'))
await b.close()
