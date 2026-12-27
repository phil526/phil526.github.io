// Developer mode: switches for the game's attributes, changed live and kept on this device (localStorage
// 'tb.dev', apart from the game's own options). Opened from Developer on the main menu, from the pause menu, or
// with the ` key in play. The same panel is built in both places; main.js reads G.dev wherever a switch acts.
const $ = id => document.getElementById(id)
export const DEV_DEFAULT = {
  god: false, ammo: false, nades: false, oneshot: false, speed: 1,
  ai: true, fire: true, acc: 1, dmg: 1, labels: false, gibs: false,
  time: 1, lens: true, grain: true, bloom: 1, route: false, fps: false,
}
export function loadDev() {
  try { return { ...DEV_DEFAULT, ...JSON.parse(localStorage.getItem('tb.dev') || '{}') } } catch (e) { return { ...DEV_DEFAULT } }
}
const ROWS = [
  ['Player'],
  ['god', 'God mode', 'onoff'], ['ammo', 'Infinite ammo', 'onoff'], ['nades', 'Infinite grenades', 'onoff'], ['oneshot', 'One-shot kills', 'onoff'],
  ['speed', 'Move speed', 'range', .5, 3, .1, 'x'],
  ['Enemies'],
  ['ai', 'Enemy AI', ['On', 'Frozen']], ['fire', 'Enemies shoot', 'onoff'],
  ['acc', 'Enemy accuracy', 'range', 0, 2, .1, 'x'], ['dmg', 'Enemy damage', 'range', 0, 3, .1, 'x'],
  ['labels', 'Show what each enemy is doing', 'onoff'],
  ['gibs', 'Limbs off on every kill', 'onoff'],
  ['World and camera'],
  ['time', 'Game speed', 'range', .25, 2, .05, 'x'],
  ['lens', 'Bodycam lens', 'onoff'], ['grain', 'Film grain', 'onoff'], ['bloom', 'Glow (bloom)', 'range', 0, 2, .1, 'x'],
  ['route', 'Route arrows on the floor', ['Always', 'Normal']], ['fps', 'Frame rate counter', 'onoff'],
]
export const PARTS = [
  [1, 'checkpoint', 'Ch 1 · Checkpoint'], [1, 'house', 'Ch 1 · Main house'],
  [2, 'wards', 'Ch 2 · Wards'], [2, 'basement', 'Ch 2 · Basement'], [2, 'hospital', 'Ch 2 · Back gate'], [2, 'road', 'Ch 2 · Chase'], [2, 'docks', 'Ch 2 · Docks'],
  [3, 'city', 'Ch 3 · City'],
  [4, 'hollow', 'Ch 4 · Hollow Ground'], [5, 'airfield', 'Ch 5 · Varek Airfield'],
]
// build the panel into el. inGame: the actions that only make sense in a running map are shown
export function buildDev(el, G, inGame) {
  const D = G.dev
  let h = ''
  for (const r of ROWS) {
    if (r.length === 1) { h += `<h3 class="sub">${r[0]}</h3>`; continue }
    const [k, label, kind, a, b, step, unit] = r
    if (kind === 'range') h += `<div class="row"><label>${label} <em data-val="${k}"></em></label><input type="range" min="${a}" max="${b}" step="${step}" data-dev="${k}" data-unit="${unit}"></div>`
    else { const [on, off] = kind === 'onoff' ? ['On', 'Off'] : kind; h += `<div class="row"><label>${label}</label><div class="seg" data-dev="${k}"><button data-v="1">${on}</button><button data-v="0">${off}</button></div></div>` }
  }
  if (inGame) h += `<h3 class="sub">Right now</h3><div class="devacts"><button class="dact" data-dact="refill">Refill health, ammo and grenades</button><button class="dact" data-dact="kill">Kill every hostile</button><button class="dact" data-dact="skip">Skip this objective</button></div>`
  h += `<h3 class="sub">Jump to a part of the story</h3><div class="devparts">${PARTS.map(([c, m, t]) => `<button class="dact" data-part="${c}:${m}">${t}</button>`).join('')}</div>`
  h += `<button class="dact reset" data-dact="reset">Put every switch back to normal</button>`
  el.innerHTML = h
  el.querySelectorAll('input[data-dev]').forEach(inp => {
    const k = inp.dataset.dev
    inp.oninput = () => { D[k] = +inp.value; save(G); syncDev(G) }
  })
  el.querySelectorAll('.seg[data-dev]').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => {
    D[s.dataset.dev] = b.dataset.v === '1'; save(G); syncDev(G); G.audio.menuTick?.()
  }))
  el.querySelectorAll('[data-dact]').forEach(b => b.onclick = () => {
    const a = b.dataset.dact
    if (a === 'reset') { Object.assign(D, DEV_DEFAULT); save(G); syncDev(G) } else G.devAct?.(a)
    G.audio.menuTick?.()
  })
  el.querySelectorAll('[data-part]').forEach(b => b.onclick = () => { const [c, m] = b.dataset.part.split(':'); G.devJump?.(+c, m) })
  syncDev(G)
}
function save(G) { localStorage.setItem('tb.dev', JSON.stringify(G.dev)) }
export function syncDev(G) {
  const D = G.dev
  document.querySelectorAll('input[data-dev]').forEach(inp => { inp.value = D[inp.dataset.dev] })
  document.querySelectorAll('[data-val]').forEach(e => { e.textContent = (+D[e.dataset.val]).toFixed(2).replace(/0$/, '') + '×' })
  // the "inverted" switches (AI, enemies shoot, lens, grain) read On when true; route reads Always when true
  document.querySelectorAll('.seg[data-dev]').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', (D[s.dataset.dev] ? '1' : '0') === b.dataset.v)))
  // anything switched away from normal lights the DEV tag in the corner of the screen
  const changed = Object.keys(DEV_DEFAULT).filter(k => D[k] !== DEV_DEFAULT[k])
  const tag = $('devtag'); if (tag) { tag.hidden = !changed.length; tag.textContent = 'DEV · ' + changed.length }
}
