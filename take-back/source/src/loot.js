// Searching the dead (Chapters 2 and 3, where you are on your own and there are no ammo crates to fall back on).
// Every soldier you drop carries one or two rifle magazines, and Halberd's contractors sometimes a frag. Walk over a
// body to take the magazines (if you have a rifle to load them into). If you are still carrying only the pistol Dr
// Varga gave you, stand over a body and press E (X on the pad, TAKE on touch) to take the dead man's rifle as well.
import * as A from './audio.js'
import { SPECS } from './weapons.js'

const MAG = 20
const flat = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
// stock the body when he goes down
export function stock(G, s) {
  if (!G.map?.loot || s.civ || s.team !== 'enemy') return
  s.loot = { mags: 1 + (Math.random() < .55 ? 1 : 0), gun: true, frag: s.faction === 'halberd' && Math.random() < .35 }
}
// the nearest body with something on it, close enough to reach down to
export function nearBody(G, P, r = 1.7) {
  let best = null, bd = r
  for (const e of G.enemies) {
    if (!e.dead || !e.loot) continue
    const p = e.pelvisP; if (Math.abs(p.y - P.pos.y) > 1.4) continue
    const d = flat(p, P.pos); if (d < bd) { bd = d; best = e }
  }
  return best
}
export const hasRifle = W => W.lock !== 'pistol' && W.lock !== 'none'
// a body whose rifle you could take (only while all you have is the pistol)
export function gunToTake(G, P, W) { if (!G.map?.loot || hasRifle(W)) return null; const b = nearBody(G, P); return b && b.loot.gun ? b : null }
// walking over a body takes its magazines and grenade
export function sweep(G, P, W, ui) {
  if (!G.map?.loot || !hasRifle(W)) return
  const b = nearBody(G, P, 1.25); if (!b || (!b.loot.mags && !b.loot.frag)) return
  const st = W.state.carbine, cap = Math.round(SPECS.carbine.reserve * 1.5)
  let add = 0, frag = false
  if (b.loot.mags && st.reserve < cap) { add = Math.min(MAG * b.loot.mags, cap - st.reserve); st.reserve += add; b.loot.mags = 0 }
  if (b.loot.frag && P.kit.frag < 3) { P.kit.frag++; b.loot.frag = false; frag = true }
  if (!add && !frag) return
  A.play('ammo', { vol: .8, vary: .06 })
  ui.toast([add && `+${add} rifle rounds`, frag && 'a frag grenade'].filter(Boolean).join(' and ') + ' off the body')
}
// take the dead man's rifle, with the magazine still in it and what was in his pouches
export function takeGun(G, b, W, ui, P) {
  const st = W.state.carbine
  W.lock = null
  st.ammo = 11 + (Math.random() * 9 | 0); st.reserve = MAG * b.loot.mags
  b.loot.gun = false; b.loot.mags = 0
  if (b.loot.frag) { P.kit.frag = Math.min(3, P.kit.frag + 1); b.loot.frag = false }
  W.switchTo('carbine')
  A.play('cock', { vol: .6 }); A.play('ammo', { vol: .6, delay: .25 })
  ui.toast(`Took his rifle: ${st.ammo} in the magazine, ${st.reserve} spare`)
  G.chapter?.gotRifle?.()
}
