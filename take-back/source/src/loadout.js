// Loadout (picked on a screen before each level) and the inventory (from the pause menu).
// The loadout changes the two guns' numbers (SPECS), the armour you wear and the grenade mix the level hands
// you. A story part can take things away (Chapter 2 starts with your kit gone): those rows show why.
import { SPECS } from './weapons.js'
import * as A from './audio.js'
import rifleImg from '../ui/rifle.png'   // side views of the game's own gun models (rendered from viewmodel.glb)
import pistolImg from '../ui/pistol.png'

const BASE = JSON.parse(JSON.stringify(SPECS))
export const RIFLE = {
  std: { name: 'Standard', note: '50-round magazines', mod: {} },
  ext: { name: 'Extended mags', note: '75 rounds, slower reload', mod: { mag: 75, reload: 2.03 } },
  ap: { name: 'Armour-piercing', note: 'hits harder, fewer spare rounds', mod: { dmg: 68, reserve: 80 } },
}
export const SIDE = {
  std: { name: 'Standard', note: '15-round magazines', mod: {} },
  ext: { name: 'Extended mags', note: '22 rounds, slower reload', mod: { mag: 22, reload: 1.3 } },
  hp: { name: 'Hollow point', note: 'hits harder, fewer spare rounds', mod: { dmg: 42, reserve: 40 } },
}
export const ARMOUR = {
  light: { name: 'Light', note: 'move faster, take more damage', speed: 1.1, dmg: 1.2 },
  std: { name: 'Plate carrier', note: 'the issue vest', speed: 1, dmg: 1 },
  heavy: { name: 'Heavy plates', note: 'take less damage, move slower', speed: .9, dmg: .75 },
}
export const MIX = {
  issued: { name: 'As issued', w: null },
  assault: { name: 'Assault', note: 'mostly frags', w: { frag: 2, flash: 1, smoke: 1 } },
  breach: { name: 'Breacher', note: 'mostly flashbangs', w: { frag: 1, flash: 2, smoke: 1 } },
  cover: { name: 'Cover', note: 'mostly smoke', w: { frag: 1, flash: 1, smoke: 2 } },
}
const DEF = { rifle: 'std', side: 'std', armour: 'std', nades: 'issued' }
export function loadLoadout() {
  try { const o = JSON.parse(localStorage.getItem('tb.loadout') || '{}'); return { ...DEF, ...o } } catch (e) { return { ...DEF } }
}
const saveLoadout = L => { try { localStorage.setItem('tb.loadout', JSON.stringify(L)) } catch (e) { } }

// share a number of grenades out by weight (largest remainder), at least one of each kind when there are enough
function share(total, w) {
  const ks = ['frag', 'flash', 'smoke'], sum = ks.reduce((a, k) => a + w[k], 0), out = {}
  let left = total
  const rem = ks.map(k => { const v = total * w[k] / sum; out[k] = Math.floor(v); left -= out[k]; return [k, v - out[k]] }).sort((a, b) => b[1] - a[1])
  for (let i = 0; left > 0; i++, left--) out[rem[i % 3][0]]++
  return out
}

// what this level lets you change
function locks(G, map) {
  const lock = map.loadout || null, total = ['frag', 'flash', 'smoke'].reduce((a, k) => a + (G.player.kit?.[k] || 0), 0)
  return {
    rifle: lock === 'pistol' || lock === 'none' ? 'Taken from you' : null,
    side: lock === 'none' ? 'Taken from you' : null,
    armour: lock ? 'Your vest was taken' : null,
    nades: total ? null : 'None issued for this part',
    total,
  }
}

// the guns' numbers for a loadout (also called with the saved loadout at start so the HUD is right)
export function setSpecs(L) {
  Object.assign(SPECS.carbine, BASE.carbine, RIFLE[L.rifle]?.mod || {})
  Object.assign(SPECS.pistol, BASE.pistol, SIDE[L.side]?.mod || {})
}

// after Deploy: fill the guns to the new magazines (a level that sets its own ammo keeps it), share the grenades
export function applyLoadout(G, W, map, L) {
  const lk = locks(G, map), P = G.player
  setSpecs({ rifle: lk.rifle ? 'std' : L.rifle, side: lk.side ? 'std' : L.side })
  for (const k of ['carbine', 'pistol']) {
    const st = W.state[k], s = SPECS[k], m = map.ammo?.[k]
    if (m) { st.ammo = Math.min(m.ammo ?? s.mag, s.mag); st.reserve = m.reserve ?? s.reserve } else { st.ammo = s.mag; st.reserve = s.reserve }
  }
  if (!lk.nades && MIX[L.nades]?.w) { P.kit = share(lk.total, MIX[L.nades].w); if (!P.kit[P.nade]) P.nade = ['frag', 'flash', 'smoke'].find(k => P.kit[k]) || 'frag' }
  G.armour = lk.armour ? ARMOUR.std : ARMOUR[L.armour] || ARMOUR.std
  G.armourName = lk.armour ? 'None (hospital gown)' : G.armour.name
}

// ------------------------------------------------------------------------------------------ pictures
const RIFLE_SVG = `<img class="gun" src="${rifleImg}" alt="">`
const PISTOL_SVG = `<img class="gun pg" src="${pistolImg}" alt="">`
const NADE_SVG = { frag: '<svg viewBox="0 0 40 50" class="nd"><ellipse cx="20" cy="31" rx="13" ry="15"/><rect x="14" y="8" width="12" height="9"/><path d="M26 10h8v4h-8z"/></svg>', flash: '<svg viewBox="0 0 40 50" class="nd"><rect x="10" y="14" width="20" height="32" rx="3"/><rect x="14" y="6" width="12" height="8"/><path d="M26 8h8v4h-8z"/></svg>', smoke: '<svg viewBox="0 0 40 50" class="nd"><rect x="9" y="12" width="22" height="34" rx="2"/><rect x="13" y="5" width="14" height="7"/><path d="M27 7h8v4h-8z"/><rect x="9" y="24" width="22" height="4" opacity=".4"/></svg>' }
const bar = (v, max) => `<b class="bar"><i style="width:${Math.max(4, Math.min(100, v / max * 100)).toFixed(0)}%"></i></b>`

// ------------------------------------------------------------------------------------------ the loadout screen
const seg = (key, table, L, lock) => lock
  ? `<div class="lrow"><label>${{ rifle: 'Rifle · 7.62', side: 'Pistol · .45', armour: 'Armour', nades: 'Grenades' }[key]}</label><em class="locked">${lock}</em></div>`
  : `<div class="lrow"><label>${{ rifle: 'Rifle · 7.62', side: 'Pistol · .45', armour: 'Armour', nades: 'Grenades' }[key]}</label><div class="seg" data-lo="${key}">${Object.entries(table).map(([k, o]) => `<button data-v="${k}" class="${L[key] === k ? 'on' : ''}">${o.name}</button>`).join('')}</div><small class="lnote" data-note="${key}"></small></div>`

// shows the screen; resolves true on Deploy, false on Quit
export function openLoadout(G, ui, map, opts) {
  const L = loadLoadout(), lk = locks(G, map), el = document.getElementById('loadout')
  const title = opts.loadTitle || map.title || ''
  el.innerHTML = `<div class="card lcard">
    <small class="kick">LOADOUT</small><h2>${title.replace(/^Chapter \d · /, '') || 'Deploy'}</h2>
    <p class="brief">${map.objectives?.[0]?.text || ''}</p>
    <div class="lgrid"><div class="lopts">
      ${seg('rifle', RIFLE, L, lk.rifle)}${seg('side', SIDE, L, lk.side)}${seg('armour', ARMOUR, L, lk.armour)}${seg('nades', MIX, L, lk.nades)}
    </div><div class="lsum" id="loSum"></div></div>
    <div class="lbtns"><button class="go" id="loGo">Deploy</button><button id="loQuit">Quit to menu</button></div></div>`
  const paint = () => {
    for (const s of el.querySelectorAll('[data-lo]')) {
      const k = s.dataset.lo, t = { rifle: RIFLE, side: SIDE, armour: ARMOUR, nades: MIX }[k]
      s.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === L[k]))
      const n = el.querySelector(`[data-note="${k}"]`); if (n) n.textContent = t[L[k]].note || (k === 'nades' ? `${lk.total} grenades, the mix this part gives you` : '')
    }
    // what you will carry, worked out the same way Deploy will
    const save = JSON.stringify(SPECS)
    setSpecs({ rifle: lk.rifle ? 'std' : L.rifle, side: lk.side ? 'std' : L.side })
    const c = SPECS.carbine, p = SPECS.pistol, ar = lk.armour ? ARMOUR.std : ARMOUR[L.armour]
    const kit = lk.nades ? { frag: 0, flash: 0, smoke: 0 } : MIX[L.nades].w ? share(lk.total, MIX[L.nades].w) : G.player.kit
    const am = k => map.ammo?.[k]
    el.querySelector('#loSum').innerHTML = `
      <div class="tile ${lk.rifle ? 'gone' : ''}">${RIFLE_SVG}<div><b>Rifle · 7.62</b>${lk.rifle ? '<span>Taken</span>' : `<span>${am('carbine') ? Math.min(am('carbine').ammo, c.mag) : c.mag} / ${am('carbine')?.reserve ?? c.reserve}</span>`}
        <dl><dt>Damage</dt><dd>${bar(c.dmg, 70)}</dd><dt>Magazine</dt><dd>${bar(c.mag, 75)}</dd><dt>Reload</dt><dd>${bar(2.4 - c.reload, 1.4)}</dd></dl></div></div>
      <div class="tile ${lk.side ? 'gone' : ''}">${PISTOL_SVG}<div><b>Pistol · .45</b><span>${am('pistol') ? Math.min(am('pistol').ammo, p.mag) : p.mag} / ${am('pistol')?.reserve ?? p.reserve}</span>
        <dl><dt>Damage</dt><dd>${bar(p.dmg, 70)}</dd><dt>Magazine</dt><dd>${bar(p.mag, 30)}</dd><dt>Reload</dt><dd>${bar(2.4 - p.reload, 1.4)}</dd></dl></div></div>
      <div class="tile row2"><div class="nades">${['frag', 'flash', 'smoke'].map(k => `<span class="${kit[k] ? '' : 'out'}">${NADE_SVG[k]}${{ frag: 'Frag', flash: 'Flash', smoke: 'Smoke' }[k]} ×${kit[k] || 0}</span>`).join('')}</div>
        <dl><dt>Armour</dt><dd>${lk.armour ? 'none' : ar.name}</dd><dt>Protection</dt><dd>${bar(1.45 - ar.dmg, .7)}</dd><dt>Speed</dt><dd>${bar(ar.speed - .75, .35)}</dd></dl></div>`
    Object.assign(SPECS.carbine, JSON.parse(save).carbine); Object.assign(SPECS.pistol, JSON.parse(save).pistol)
  }
  el.querySelectorAll('[data-lo] button').forEach(b => b.onclick = () => { L[b.closest('[data-lo]').dataset.lo] = b.dataset.v; saveLoadout(L); A.menuTick(); paint() })
  paint()
  G.state = 'loadout'; ui.show('loadout')
  const it = ui.items(); ui.focus = Math.max(0, it.indexOf(el.querySelector('#loGo'))); ui.paint()
  return new Promise(res => {
    el.querySelector('#loGo').onclick = () => { A.menuGo(); saveLoadout(L); res(L) }
    el.querySelector('#loQuit').onclick = () => { A.menuTick(); res(null) }
  })
}

// ------------------------------------------------------------------------------------------ the inventory
// what the story has given you so far (what the bodycam would see on your vest)
function storyItems(G) {
  const n = G.last?.chapter || 0, m = G.last?.map, it = G.items || new Set(), out = []
  if (n <= 1) {
    out.push(['Bodycam', 'recording everything'], ['Team radio', 'TB-07 net, OVERWATCH on the other end'], ['Op orders', 'recover the scientist and his intel'])
    if (m === 'house') out.push(['Intel photo', 'the scientist: last seen in the main house'])
    return out
  }
  if (n === 2 && m === 'wards' && !it.has('kit')) out.push(['Hospital gown', 'two bullet wounds, freshly stitched'], ['Pistol', "slipped to you by Dr Varga"])
  else out.push(['Vest and night vision', 'your own kit, back from the records room'], ['Radio', 'Dr Varga on channel 2'])
  if (n === 2 && m === 'wards' && it.has('kit') && !it.has('card')) out.push(["Varga's note", '"Office. Safe. Zero four one nine."'])
  if (n > 2 || m !== 'wards' || it.has('card')) out.push(['Bodycam card', 'everything your camera saw at the house: the proof'])
  if (n === 3) out.push(['Phone number', 'Nadia Kerr, the analyst who can read the card'])
  if (n >= 4) out.push(['Radio', 'Nadia Kerr in your ear; Dr Varga waiting with the car'])
  if (n >= 5 || it.has('tags')) out.push(['Dog tags', 'Carl Richards and Rick Owens. You are taking them home'])
  if (n === 4 && it.has('launcher')) out.push(['Launcher', 'from the Hollow Ground armoury: your grenade button fires it'])
  if (n === 5) out.push(['The Varek files', 'the order for tonight, signed SHEPHERD'])
  if (n === 5 && it.has('fakecam')) out.push(["Their bodycam", "the fake team's own footage of the lie"])
  return out
}

export function buildInventory(G, W, ui) {
  const el = document.getElementById('invIn'), P = G.player, lock = W.lock
  const gun = (k, svg, name) => {
    const st = W.state[k], s = SPECS[k], gone = lock === 'none' || (k === 'carbine' && lock === 'pistol')
    const L = loadLoadout(), build = k === 'carbine' ? RIFLE[L.rifle]?.name : SIDE[L.side]?.name
    return `<div class="tile ${gone ? 'gone' : ''} ${W.cur === k && !gone ? 'cur' : ''}">${svg}<div><b>${name}</b><span>${gone ? 'Taken from you' : `${st.ammo} / ${st.reserve} · ${build}`}</span>
      ${gone ? '' : W.cur === k ? '<em class="inhand">In hand</em>' : `<button class="ib" data-inv="eq:${k}">Equip</button>`}</div></div>`
  }
  const nade = k => `<div class="tile nt ${P.kit?.[k] ? '' : 'out'} ${P.nade === k ? 'cur' : ''}">${NADE_SVG[k]}<b>${{ frag: 'Frag', flash: 'Flashbang', smoke: 'Smoke' }[k]} ×${P.kit?.[k] || 0}</b>${P.nade === k ? '<em class="inhand">Ready</em>' : `<button class="ib" data-inv="nd:${k}">Ready</button>`}</div>`
  const ar = G.armour || ARMOUR.std
  el.innerHTML = `
    <h3 class="sub">Weapons</h3><div class="igrid two">${gun('carbine', RIFLE_SVG, 'Rifle · 7.62')}${gun('pistol', PISTOL_SVG, 'Pistol · .45')}</div>
    <h3 class="sub">Grenades</h3><div class="igrid three">${nade('frag')}${nade('flash')}${nade('smoke')}</div>
    <h3 class="sub">You</h3><div class="igrid two">
      <div class="tile"><div><b>Health ${Math.round(P.hp)}%</b>${bar(P.hp, 100)}<span>Armour: ${G.armourName || ar.name}</span></div></div>
      <div class="tile"><div><b>Gear</b><span>Torch ${P.torchOK === false ? 'not carried' : P.torch ? 'on' : 'off'} · Night vision ${P.nvOK === false ? 'not carried' : P.nv ? 'on' : 'ready'}</span>
        ${P.torchOK === false || lock === 'none' ? '' : `<button class="ib" data-inv="torch">Torch ${P.torch ? 'off' : 'on'}</button>`}</div></div></div>
    <h3 class="sub">Carrying</h3><ul class="items">${storyItems(G).map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul>`
  el.querySelectorAll('[data-inv]').forEach(b => b.onclick = () => {
    const [a, k] = b.dataset.inv.split(':')
    if (a === 'eq') W.switchTo(k)
    if (a === 'nd') P.nade = k
    if (a === 'torch') { P.torch = !P.torch; W.torchOn = P.torch }
    A.menuTick(); const f = ui.focus; buildInventory(G, W, ui); ui.focus = f; ui.paint()
  })
}
