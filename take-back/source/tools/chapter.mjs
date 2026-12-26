// Plays Chapter 1 from the menu: briefing, checkpoint opening, house lines, trap scene, hospital, end card.
// Usage: node tools/chapter.mjs [night|day]  (dev server on 3100). Screenshots go to /tmp/ch2/<time>-*.jpg
import { createRequire } from 'module'
const { chromium } = createRequire('/opt/node22/lib/node_modules/')('playwright')
const TIME = process.argv[2] || 'night', O = '/tmp/ch2/' + TIME + '-'; (await import('fs')).mkdirSync('/tmp/ch2', { recursive: true })
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] })
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 } })
const p = await ctx.newPage()
const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()) })
await p.addInitScript(() => { window.__said = []; const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function (...a) { if (this.buffer && this.buffer.duration > 1.9 && this.buffer.duration < 5.5) window.__said.push(+this.buffer.duration.toFixed(2)); return st.apply(this, a) } })
await p.goto('http://localhost:3100/?debug&nolo&god', { waitUntil: 'load' })
await p.waitForFunction(() => window.__tb && window.__tb.state === 'menu')
const shot = async n => { await p.waitForTimeout(250); await p.screenshot({ path: O + n + '.jpg', type: 'jpeg', quality: 78 }) }
const info = () => p.evaluate(() => [__tb.state, __tb.map?.title, document.getElementById('sub').classList.contains('on') ? document.getElementById('sub').textContent : '-', (+document.getElementById('fade').style.opacity || 0).toFixed(2)].join(' | '))
await shot('menu')
await p.click(`#p-chapter [data-opt=chTime] [data-v=${TIME}]`)
await p.click('#chGo'); await p.waitForTimeout(400); await shot('card')
console.log('card', await p.evaluate(() => document.getElementById('stB').innerText.slice(0, 120)))
await p.evaluate(() => __tb.stepping = true)
await p.click('#stGo')
await p.waitForFunction(() => __tb.state === 'play' && __tb.weapons.modelled, null, { timeout: 120000 })
console.log('map', await p.evaluate(() => [__tb.map.title, __tb.last.time]))
let t = 0
for (const [at, n] of [[1.5, 'cp1'], [3.3, 'cp3'], [7.2, 'cp7']]) { await p.evaluate(n => __tb.step(n, 1 / 30), Math.round((at - t) * 30)); t = at; await shot(n); console.log(n, await info()) }
// skip the checkpoint fight: finish it
await p.evaluate(() => { const G = __tb; for (const e of G.enemies) e.dead = true; G.obj = G.map.objectives.length - 1; const r = G.map.objectives[G.obj].reach; if (r) G.player.pos.set((r[0] + r[2]) / 2, 0, (r[1] + r[3]) / 2); G.step(10, 1 / 30) })
await p.waitForFunction(() => __tb.state === 'play' && __tb.map.title === 'The Main House', null, { timeout: 120000 })
await p.evaluate(() => __tb.step(3, 1 / 30)); await p.waitForTimeout(1800); await p.evaluate(() => __tb.step(2, 1 / 30))
await shot('house'); console.log('house', await info())
// offices cleared line, then top floor line
await p.evaluate(() => { const G = __tb; G.obj = 2; for (const e of G.enemies) if (e.group <= 2) e.dead = true; G.step(3, 1 / 30) }); console.log('offices', await info())
await p.evaluate(() => { const G = __tb; for (const e of G.enemies) e.dead = true; G.obj = 4; G.step(3, 1 / 30) }); console.log('gallery', await info())
await p.evaluate(() => { const G = __tb; G.player.pos.set(0, 11.4, -75.2); G.player.yaw = .4; G.step(20, 1 / 30); G.player.pos.set(0, 11.4, -77); G.step(4, 1 / 30) })
console.log('trap state', await info())
t = 0
for (const [at, n] of [[1.2, 't01'], [4, 't04'], [7, 't07'], [10.5, 't10'], [14.4, 't14'], [16.6, 't16'], [17.4, 't17'], [18.2, 't18'], [21, 't21'], [25, 't25']]) { await p.evaluate(n => __tb.step(n, 1 / 30), Math.round((at - t) * 30)); t = at; await shot(n); console.log(n, await info()) }
await p.evaluate(() => __tb.step(150, 1 / 30))
await p.waitForFunction(() => __tb.state === 'scene' && __tb.map.title !== 'The Main House', null, { timeout: 120000 })
t = 0
for (const [at, n] of [[2, 'h02'], [8, 'h08'], [13, 'h13']]) { await p.evaluate(n => __tb.step(n, 1 / 30), Math.round((at - t) * 30)); t = at; await shot(n); console.log(n, await info()) }
await p.evaluate(() => __tb.step(200, 1 / 30)); await shot('end')
console.log('end', await p.evaluate(() => [__tb.state, document.getElementById('stT').textContent, document.getElementById('stB').innerText.slice(0, 90)].join(' | ')))
console.log('said', JSON.stringify(await p.evaluate(() => __said)))
console.log('ERR', errs.slice(0, 6).join('\n'))
await b.close()
