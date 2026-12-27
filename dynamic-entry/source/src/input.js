// Keyboard and mouse, any standard controller (Xbox in Edge included) and touch, merged into one state per frame.
const XBOX = /Xbox/i.test(navigator.userAgent)
try { navigator.gamepadInputEmulation = 'gamepad' } catch (e) { }

export const I = {
  move: { x: 0, y: 0 }, look: { x: 0, y: 0 }, fire: false, aim: false, sprint: false,
  pressed: new Set(), held: new Set(), pad: false, touch: false, sens: 1, padSens: 1, invert: false, locked: false,
}
const keys = new Set(), down = new Set()
let mdx = 0, mdy = 0, mouseL = false, mouseR = false
const KEYMAP = {
  KeyR: 'reload', Digit1: 'w1', Digit2: 'w2', KeyQ: 'swap', KeyC: 'crouch', ControlLeft: 'crouch', KeyF: 'yell', KeyT: 'torch',
  Escape: 'pause', KeyP: 'pause', Backquote: 'dev', KeyI: 'inv', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'accept', Space: 'accept', Backspace: 'back', KeyV: 'melee', KeyE: 'use', KeyH: 'hud', KeyG: 'frag', KeyX: 'flash', KeyN: 'nv', Digit4: 'flash', Digit3: 'frag', KeyB: 'smoke', Digit5: 'smoke',
}
const EDGE = { GamepadA: 'accept', GamepadB: 'back', GamepadDPadUp: 'up', GamepadDPadDown: 'down', GamepadDPadLeft: 'left', GamepadDPadRight: 'right', GamepadMenu: 'pause', GamepadView: 'pause' }
addEventListener('keydown', e => {
  if (EDGE[e.key]) { e.preventDefault(); down.add(EDGE[e.key]); I.pad = true; return }
  if (e.repeat) return
  keys.add(e.code)
  const k = KEYMAP[e.code]; if (k) down.add(k)
  if (['Space', 'ArrowUp', 'ArrowDown', 'Tab'].includes(e.code)) e.preventDefault()
  I.pad = false; I.touch = false
})
addEventListener('keyup', e => keys.delete(e.code))
// any touch anywhere (menus included) switches the game to touch controls; a coarse pointer starts there
addEventListener('touchstart', () => { I.touch = true; I.pad = false }, { capture: true, passive: true })
if (!XBOX && matchMedia('(pointer: coarse)').matches) I.touch = true
addEventListener('blur', () => { keys.clear(); mouseL = mouseR = false })
addEventListener('mousemove', e => { if (document.pointerLockElement) { mdx += e.movementX; mdy += e.movementY } })
addEventListener('mousedown', e => { if (!document.pointerLockElement) return; if (e.button === 0) mouseL = true; if (e.button === 2) mouseR = true; I.pad = false })
addEventListener('mouseup', e => { if (e.button === 0) mouseL = false; if (e.button === 2) mouseR = false })
addEventListener('contextmenu', e => e.preventDefault())
addEventListener('wheel', e => { if (document.pointerLockElement) down.add('swap') })
document.addEventListener('pointerlockchange', () => { I.locked = !!document.pointerLockElement; if (!I.locked) mouseL = mouseR = false })
if (XBOX) {
  history.pushState({ tb: 1 }, '')
  addEventListener('popstate', () => { history.pushState({ tb: 1 }, ''); down.add('back') })
}

// ------------------------------------------------------------------------------------------- touch
const touch = { move: null, look: null, btn: {} }
export function bindTouch(root) {
  const stick = root.querySelector('#stick'), knob = root.querySelector('#knob')
  const area = root.querySelector('#touch')
  area.addEventListener('touchstart', e => {
    I.touch = true; I.pad = false
    for (const t of e.changedTouches) {
      const b = t.target.closest('[data-b]')
      if (b && b.dataset.hold) {
        // two jobs on one button: a quick tap does the first, holding it does the second
        const id = t.identifier, n = b.dataset.b, h = b.dataset.hold; b.classList.add('on')
        touch.btn[id] = { n, el: b, fired: false, timer: setTimeout(() => { const s = touch.btn[id]; if (s && !s.fired) { s.fired = true; down.add(h); b.classList.add('held') } }, 380) }
        continue
      }
      // AIM is a toggle on touch: one tap raises the sights, the next lowers them
      if (b && b.dataset.b === 'aimHold') { I.aimLatch = !I.aimLatch; b.classList.toggle('on', I.aimLatch); continue }
      if (b) { const n = b.dataset.b; touch.btn[t.identifier] = n; down.add(n); I.held.add(n); b.classList.add('on'); continue }
      if (t.clientX < innerWidth * .42 && !touch.move) { touch.move = { id: t.identifier, x: t.clientX, y: t.clientY }; stick.style.left = t.clientX + 'px'; stick.style.top = t.clientY + 'px'; stick.classList.add('on') }
      else if (!touch.look) touch.look = { id: t.identifier, x: t.clientX, y: t.clientY }
    }
    e.preventDefault()
  }, { passive: false })
  area.addEventListener('touchmove', e => {
    for (const t of e.changedTouches) {
      if (touch.move && t.identifier === touch.move.id) {
        let dx = t.clientX - touch.move.x, dy = t.clientY - touch.move.y; const L = Math.hypot(dx, dy), m = 56
        if (L > m) { dx *= m / L; dy *= m / L }
        touch.mx = dx / m; touch.my = dy / m; knob.style.transform = `translate(${dx}px,${dy}px)`
      } else if (touch.look && t.identifier === touch.look.id) {
        mdx += (t.clientX - touch.look.x) * 1.6; mdy += (t.clientY - touch.look.y) * 1.6; touch.look.x = t.clientX; touch.look.y = t.clientY
      }
    }
    e.preventDefault()
  }, { passive: false })
  const end = e => {
    for (const t of e.changedTouches) {
      if (touch.move && t.identifier === touch.move.id) { touch.move = null; touch.mx = touch.my = 0; knob.style.transform = ''; stick.classList.remove('on') }
      if (touch.look && t.identifier === touch.look.id) touch.look = null
      const s = touch.btn[t.identifier]
      if (s && typeof s === 'object') { clearTimeout(s.timer); if (!s.fired) down.add(s.n); s.el.classList.remove('on', 'held'); delete touch.btn[t.identifier]; continue }
      const n = s; if (n) { I.held.delete(n); delete touch.btn[t.identifier]; root.querySelectorAll(`[data-b="${n}"]`).forEach(b => b.classList.remove('on')) }
    }
  }
  area.addEventListener('touchend', end); area.addEventListener('touchcancel', end)
}

// ------------------------------------------------------------------------------------------- per frame
// drop a touch aim toggle (new map, death, back to the menu)
export function clearAim() { I.aimLatch = false; document.querySelectorAll('[data-b="aimHold"]').forEach(b => b.classList.remove('on')) }
const padPrev = {}
const dz = v => Math.abs(v) < .14 ? 0 : (v - Math.sign(v) * .14) / .86
export function poll(dt) {
  I.pressed = new Set(down); down.clear()
  let mx = 0, my = 0
  if (keys.has('KeyW')) my -= 1; if (keys.has('KeyS')) my += 1; if (keys.has('KeyA')) mx -= 1; if (keys.has('KeyD')) mx += 1
  const s = .0022 * I.sens
  let lx = mdx * s, ly = mdy * s * (I.invert ? -1 : 1); mdx = mdy = 0
  let fire = mouseL, aim = mouseR, sprint = keys.has('ShiftLeft') || keys.has('ShiftRight')
  if (touch.mx || touch.my) { mx += touch.mx; my += touch.my; if (Math.hypot(touch.mx, touch.my) > .96) sprint = true }
  if (I.held.has('fire')) fire = true
  if (I.held.has('aimHold') || I.aimLatch) aim = true
  let padUse = false
  const pads = navigator.getGamepads ? navigator.getGamepads() : []
  for (const p of pads) {
    if (!p || !p.connected) continue
    const b = i => p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .4)
    // one edge per button, which may carry several actions (menu move + game action). Checking the same button
    // twice in a frame used to swallow the second action: D-pad NV / light / smoke and B crouch never fired.
    const tap = (i, ...ns) => { const v = b(i); if (v && !padPrev[p.index + ':' + i]) { for (const n of ns) I.pressed.add(n); I.pad = true; I.touch = false } padPrev[p.index + ':' + i] = v }
    const ax = dz(p.axes[0] || 0), ay = dz(p.axes[1] || 0), rx = dz(p.axes[2] || 0), ry = dz(p.axes[3] || 0)
    if (ax || ay || rx || ry) { I.pad = true; I.touch = false }
    mx += ax; my += ay
    const curve = v => Math.sign(v) * Math.pow(Math.abs(v), 1.7)
    const rate = 2.9 * I.padSens * (aim ? .45 : 1)
    lx += curve(rx) * rate * dt; ly += curve(ry) * rate * dt * (I.invert ? -1 : 1)
    if (b(7)) fire = true
    if (b(6)) aim = true
    if (b(10)) sprint = true
    tap(0, 'accept'); tap(1, 'back', 'crouch'); tap(2, 'reload'); tap(3, 'swap'); tap(9, 'pause'); tap(8, 'pause')
    tap(12, 'up', 'nv'); tap(13, 'down', 'torch'); tap(14, 'left', 'nade'); tap(15, 'right', 'nade'); tap(11, 'melee'); tap(5, 'throw'); tap(4, 'yell'); tap(7, 'fireTap')
    if (b(2)) padUse = true
    if (b(0) || b(7)) I.pad = true
  }
  const L = Math.hypot(mx, my); if (L > 1) { mx /= L; my /= L }
  I.move.x = mx; I.move.y = my; I.look.x = lx; I.look.y = ly; I.fire = fire; I.aim = aim; I.sprint = sprint
  I.use = keys.has('KeyE') || padUse || I.held.has('reload') || I.held.has('use')
  return I
}
export const isXbox = XBOX
