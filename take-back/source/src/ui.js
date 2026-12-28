// Menus, HUD and screens. Mouse, touch and controller all drive the same focus list.
import * as A from './audio.js'
import { MAPS } from './maps/index.js'
import { isXbox } from './input.js'
import { buildDev, syncDev } from './dev.js'

const $ = id => document.getElementById(id)
const ARCADE = ['phil526.github.io', 'trocaderoarcade.com', 'www.trocaderoarcade.com'].includes(location.hostname) || /[?&]arcade\b/.test(location.search)
const goArcade = () => { A.menuGo(); setTimeout(() => location.href = (/trocaderoarcade\.com$/.test(location.hostname) ? location.origin + '/' : 'https://www.trocaderoarcade.com/'), 200) }

export class UI {
  constructor(G, act) {
    this.G = G; this.act = act; this.cur = null; this.focus = 0
    this.opts = { map: 'checkpoint', time: 'night', squad: 2, diff: 'easy', chTime: 'night', chap: '1' }
    try { Object.assign(this.opts, JSON.parse(localStorage.getItem('tb.opts') || '{}')) } catch (e) { }
    this.panel = 'chapter'
    if (ARCADE) { $('arcade').hidden = false; document.querySelectorAll('.arc').forEach(b => b.hidden = false) }
    // map cards
    const maps = $('maps')
    for (const [k, m] of Object.entries(MAPS)) {
      if (m.hidden) continue
      const b = document.createElement('button'); b.className = 'map'; b.dataset.map = k
      b.innerHTML = `<b>${m.title}</b><span>${m.blurb}</span>`
      if (m.thumb) b.style.backgroundImage = `url(${m.thumb})`
      b.onclick = () => { this.opts.map = k; this.sync(); A.menuTick() }
      maps.appendChild(b)
    }
    document.querySelectorAll('[data-opt]').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => { const k = s.dataset.opt; this.opts[k] = k === 'squad' ? +b.dataset.v : b.dataset.v; if (k === 'diff') { this.act.diff(b.dataset.v); localStorage.setItem('tb.opts', JSON.stringify(this.opts)) } this.sync(); A.menuTick() }))
    document.querySelectorAll('nav.side button').forEach(b => b.onclick = () => this.side(b.dataset.go))
    $('start').onclick = () => this.start()
    $('chGo').onclick = () => { localStorage.setItem('tb.opts', JSON.stringify(this.opts)); A.unlock(); A.menuGo(); this.act.chapter(this.opts.diff, this.opts.chTime || 'night', +this.opts.chap || 1) }
    document.querySelectorAll('[data-act]').forEach(b => b.onclick = () => this.doAct(b.dataset.act))
    // settings
    document.querySelectorAll('[data-set]').forEach(el => {
      const k = el.dataset.set
      if (el.tagName === 'INPUT') { el.value = G.settings[k]; el.oninput = () => { G.settings[k] = +el.value; G.saveSettings() } }
      else el.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (k === 'quality') G.setQuality(b.dataset.v); else if (k === 'gore') { G.settings.gore = b.dataset.v; G.saveSettings() } else { G.settings[k] = b.dataset.v === '1'; G.saveSettings() }
        this.sync(); A.menuTick()
      })
    })
    addEventListener('pointerdown', () => A.unlock(), { once: false })
    addEventListener('keydown', () => A.unlock())
    // developer mode: the same switches on the main menu and behind the pause menu
    buildDev($('p-dev'), G, false); buildDev($('devIn'), G, true)
    if (window.FSB) FSB.when(() => this.cur === 'menu')
    this.sync()
  }
  side(go) {
    if (go === 'arcade') return goArcade()
    this.panel = go; A.menuTick()
    for (const p of ['chapter', 'play', 'settings', 'dev']) $('p-' + p).hidden = p !== go
    if (go === 'dev') syncDev(this.G)
    document.querySelectorAll('nav.side button').forEach(b => b.classList.toggle('on', b.dataset.go === go))
    this.focus = 0; this.paint()
  }
  start() {
    localStorage.setItem('tb.opts', JSON.stringify(this.opts)); A.unlock(); A.menuGo()
    const m = MAPS[this.opts.map]
    this.act.start({ ...this.opts, time: m.times.includes(this.opts.time) ? this.opts.time : m.times[0] })
  }
  doAct(a) {
    A.menuTick()
    if (a === 'resume') this.act.resume(); if (a === 'retry') this.act.retry(); if (a === 'quit') this.act.quit(); if (a === 'next') this.act.next(); if (a === 'arcade') goArcade(); if (a === 'dev') this.show('devS'); if (a === 'devback') this.show('pause'); if (a === 'inv') this.act.inv(); if (a === 'invback') this.show('pause')
  }
  sync() {
    const o = this.opts, m = MAPS[o.map]
    document.querySelectorAll('.map').forEach(b => b.classList.toggle('on', b.dataset.map === o.map))
    document.querySelectorAll('[data-opt]').forEach(s => s.querySelectorAll('button').forEach(b => b.classList.toggle('on', String(o[s.dataset.opt]) === b.dataset.v)))
    const ts = document.querySelector('[data-opt=time]')
    ts.classList.toggle('off', m.times.length < 2)
    if (m.times.length < 2) ts.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === m.times[0]))
    // the story chapters: what each is about; only Chapter 1 plays by day as well as by night
    const CH = {
      1: ['CHAPTER 1', 'Take Back', 'A scientist and his intel have been taken. Officer Matthews, Carl Richards and Rick Owens go in under OVERWATCH: past the checkpoint, across the courtyard and up through the main house to bring him out.'],
      2: ['CHAPTER 2', 'Critical Condition', 'Matthews wakes in a hospital held by the militia who sprang the trap, with a surgeon he has never met keeping him alive. Then the people who planned it send someone to finish the job.'],
      3: ['CHAPTER 3', 'Dark Network', 'Branded a traitor on every screen, Matthews crosses the city by night to the one person who can read the bodycam card: an analyst he trusted once.'],
      4: ['CHAPTER 4', 'Hollow Ground', 'The order that sent his team to die went through a server at an old forward base his own unit built. Halberd holds it now. Matthews goes in at the end of the night to pull the proof out.'],
      5: ['CHAPTER 5', 'Take Back the Line', 'Varek Airfield, in the rain. A fake team in his unit\'s uniform is about to start a war on camera. Matthews has one night to put the truth on air and face the man who sold them.'],
    }
    const c = CH[o.chap] || CH[1]; $('chapCard').innerHTML = `<small>${c[0]}</small><b>${c[1]}</b><p>${c[2]}</p>`
    $('chTimeRow').hidden = (o.chap || '1') !== '1'
    $('diffnote').textContent = ({ easy: 'They react late, shoot loosely and hold their posts.', normal: 'A fair fight: they spot you sooner and hit more often.', hard: 'Quick to react, accurate, and rounds hurt.', veteran: 'They see you first, rarely miss, and a few hits will drop you.' })[o.diff] || ''
    const S = this.G.settings
    document.querySelectorAll('[data-set]').forEach(el => {
      const k = el.dataset.set
      if (el.tagName !== 'INPUT') el.querySelectorAll('button').forEach(b => b.classList.toggle('on', k === 'quality' ? (localStorage.getItem('tb.q') || (isXbox ? 'low' : 'high')) === b.dataset.v : k === 'gore' ? (S.gore || 'full') === b.dataset.v : (S[k] ? '1' : '0') === b.dataset.v))
    })
    $('dot').style.display = S.dot ? '' : 'none'
  }
  show(id) {
    this.cur = id; this.focus = 0
    if (this.padActive) this.navUsed = true
    for (const s of ['menu', 'hud', 'pause', 'dead', 'done', 'loading', 'story', 'scene', 'devS', 'loadout', 'inv']) $(s).hidden = s !== id
    if (id === 'pause' || id === 'dead' || id === 'done' || id === 'devS' || id === 'inv') $('hud').hidden = false
    if (id === 'devS') syncDev(this.G)
    document.body.classList.toggle('touch', id === 'hud' && this.G.inputTouch)
    this.paint()
  }
  loading(on, title) { if (on) { $('lTitle').textContent = title; this.show('loading') } }
  // the current objective stays on screen: bright when it is new, then dimmed to the corner
  objective(t) { const o = $('obj'); o.innerHTML = `<small>OBJECTIVE</small>${t}<em id="objN"></em>`; o.classList.add('on'); o.classList.remove('faded'); clearTimeout(this.objT); this.objT = setTimeout(() => o.classList.add('faded'), 6500) }
  objLeft(n) { const e = $('objN'); if (e) e.textContent = n > 0 ? `${n} hostile${n > 1 ? 's' : ''} left` : '' }
  // the waypoint: a small gold diamond with the distance, held at the screen edge when it is off to one side
  toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(this.toastT); this.toastT = setTimeout(() => e.classList.remove('on'), 2400) }
  prompt(t) { const e = $('prompt'); if (this.promptS === t) return; this.promptS = t; e.innerHTML = t || ''; e.classList.toggle('on', !!t) }
  down(on, t, who) { const e = $('down'); e.classList.toggle('on', on); if (on) $('downT').textContent = who ? `${who} is coming to you · ${Math.ceil(t)}` : `Bleeding out · ${Math.ceil(t)}` }
  // edge: the angle (radians, 0 = right, clockwise) the arrow points when the waypoint is held at the screen edge
  marker(x, y, label, on, kind, edge = null) {
    const m = $('wp'); m.classList.toggle('on', on); if (!on) return
    m.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
    if (m.dataset.k !== kind) m.dataset.k = kind
    m.classList.toggle('r', x > innerWidth - 90); m.classList.toggle('l', x < 90)
    m.classList.toggle('edge', edge !== null); if (edge !== null) m.style.setProperty('--a', edge.toFixed(3) + 'rad')
    if (this.wpS !== label) { this.wpS = label; $('wpL').textContent = label }
  }
  // an enemy callout: small, off to the lower left, fainter the further away he is
  bark(t, d = 10) { const e = $('bark'); if (!e) return; e.textContent = t; e.style.opacity = Math.max(.45, 1 - d / 50).toFixed(2); e.classList.add('on'); clearTimeout(this.barkT); this.barkT = setTimeout(() => { e.classList.remove('on'); e.style.opacity = '' }, 2300) }
  hitmark(head) { const h = $('hit'); h.className = head ? 'head' : ''; h.style.transition = 'none'; h.style.opacity = 1; requestAnimationFrame(() => { h.style.transition = 'opacity .25s'; h.style.opacity = 0 }) }
  debrief(d) {
    $('dTitle').textContent = d.title + ': secured'
    const m = Math.floor(d.time / 60), s = Math.floor(d.time % 60)
    $('dStats').innerHTML = `<span>Time</span><b>${m}:${String(s).padStart(2, '0')}</b><span>Hostiles down</span><b>${d.kills} / ${d.total}</b><span>Accuracy</span><b>${d.acc}%</b><span>Health</span><b>${d.hp}</b>`
    this.show('done')
  }
  hud(P, W, G) {
    const S = G.settings, a = W.ammo
    const kk = `${P.kit?.frag}${P.kit?.flash}${P.kit?.smoke}${P.nade}${this.padActive}${G.inputTouch}`
    if (this._kk !== kk && P.kit) {
      this._kk = kk; const t = G.inputTouch, pad = this.padActive
      // keyboard: a key per grenade. Controller and touch: one throw button, so show which grenade is chosen
      const key = { frag: 'G', flash: 'X', smoke: 'B' }, name = { frag: 'Frag', flash: 'Flash', smoke: 'Smoke' }
      const one = k => `<i class="${P.kit[k] ? '' : 'out'}${!t && !pad ? '' : P.nade === k ? ' sel' : ''}">${(t || pad) && P.nade === k ? '▸ ' : ''}${name[k]} ×${P.kit[k]}${t || pad ? '' : ` <kbd>${key[k]}</kbd>`}</i>`
      $('kit').innerHTML = ['frag', 'flash', 'smoke'].map(one).join('') + (pad ? ` <i><kbd>RB</kbd> throw <kbd>LB</kbd> change</i>` : '')
      const tb = $('tbThrow'); if (tb) tb.innerHTML = `${name[P.nade].toUpperCase()} ${P.kit[P.nade]}<small>hold: change</small>`
    }
    $('nvtag').classList.toggle('on', !!P.nv)
    const LN = G.launcher && G.launcher.up > .3   // the rocket launcher on the shoulder takes over the ammo readout
    $('ammoN').textContent = LN ? G.launcher.n : a.ammo; $('ammoR').textContent = LN ? 'ROCKETS' : '/ ' + a.reserve; const key = G.inputTouch ? 'SWAP' : this.padActive ? 'Y' : 'Q', wk = (LN ? 'launcher' : W.cur) + key
    if (this._wk !== wk && LN) { this._wk = wk; $('wname').innerHTML = `<i class="on">Launcher · 66 mm</i>` }
    else if (this._wk !== wk) { this._wk = wk; $('wname').innerHTML = `<i class="${W.cur === 'carbine' ? 'on' : ''}">Rifle · 7.62</i><i class="${W.cur === 'pistol' ? 'on' : ''}">Pistol · .45</i><kbd>${key}</kbd>` }
    const show = S.hud || W.t.reload > 0 || a.ammo <= 5
    $('ammo').className = (show ? '' : 'hide') + (a.ammo <= 5 ? ' low' : '')
    $('dot').style.opacity = W.t.ads > .5 || !S.dot ? 0 : .8
    if (S.stamp) {
      const d = new Date(); const ts = d.toISOString().replace('T', ' ').slice(0, 19)
      $('stamp').innerHTML = `${ts} Z<br>TB-07 &nbsp;X81-00${(G.time * 7 | 0) % 10}`
    } else $('stamp').textContent = ''
    if (this.G.inputTouch !== G.inputTouch) this.show(this.cur)
  }
  // touch: RELOAD turns into OPEN / CLOSE at a door, LIGHT shows when night vision is down
  touchLabels(door, P) {
    if (!this.G.inputTouch) return
    const r = door ? (door.take ? 'TAKE' : door.open ? 'CLOSE' : 'OPEN') : 'RELOAD', l = P.nv ? 'NV ON' : 'LIGHT', k = r + l
    if (this._tl === k) return; this._tl = k
    const a = $('tbRel'), b = $('tbLight'); if (a) a.textContent = r; if (b) b.innerHTML = `${l}<small>hold: NV</small>`
  }
  // controller / keyboard navigation of whatever screen is up
  items() {
    if (this.cur === 'menu') {
      const side = [...document.querySelectorAll('nav.side button')].filter(b => !b.hidden)
      if (this.panel === 'chapter') return [...[...document.querySelectorAll('#p-chapter .seg')].filter(s => !s.closest('[hidden]')), $('chGo'), ...side]
      if (this.panel === 'play') return [...document.querySelectorAll('.map'), ...document.querySelectorAll('#p-play .seg:not(.off)'), $('start'), ...side]
      if (this.panel === 'settings') return [...document.querySelectorAll('#p-settings .seg, #p-settings input'), ...side]
      if (this.panel === 'dev') return [...document.querySelectorAll('#p-dev .seg, #p-dev input, #p-dev .dact'), ...side]
      return side
    }
    const s = $(this.cur); if (!s) return []
    return [...s.querySelectorAll('.seg, button, input[type=range]')].filter(b => !b.hidden && !b.closest('.seg, [hidden]') || b.classList.contains('seg'))
  }
  paint() {
    const it = this.items(); document.querySelectorAll('.focus').forEach(e => e.classList.remove('focus'))
    if (!it.length) return
    this.focus = (this.focus + it.length) % it.length
    if (this.navUsed) { it[this.focus].classList.add('focus'); it[this.focus].scrollIntoView?.({ block: 'nearest' }) }
  }
  input(I) {
    this.G.inputTouch = I.touch; this.padActive = I.pad
    if (!['menu', 'pause', 'dead', 'done', 'story', 'devS', 'loadout', 'inv'].includes(this.cur)) return
    const p = I.pressed; if (!p.size) return
    const it = this.items(); if (!it.length) return
    const nav = ['up', 'down', 'left', 'right', 'accept', 'back'].some(k => p.has(k))
    if (!nav) return
    if (!this.navUsed) { this.navUsed = true; this.paint(); if (!p.has('accept')) return }
    const el = it[this.focus]
    const isMap = el && el.classList.contains('map')
    if (p.has('down')) { this.focus += isMap ? (this.focus < 2 ? 2 : (4 - this.focus % 2)) : 1; if (isMap && this.focus < 4) { } A.menuTick() }
    if (p.has('up')) { this.focus -= isMap && this.focus >= 2 ? 2 : 1; A.menuTick() }
    if ((p.has('left') || p.has('right')) && el) {
      const d = p.has('right') ? 1 : -1
      if (isMap) { this.focus += d; A.menuTick() }
      else if (el.classList.contains('seg')) { const bs = [...el.querySelectorAll('button')], i = bs.findIndex(b => b.classList.contains('on')); bs[Math.max(0, Math.min(bs.length - 1, i + d))].click() }
      else if (el.tagName === 'INPUT') { el.value = +el.value + d * +el.step * 2; el.oninput(); A.menuTick() }
    }
    if (p.has('accept') && el) {
      if (el.classList.contains('seg')) { const bs = [...el.querySelectorAll('button')], i = bs.findIndex(b => b.classList.contains('on')); bs[(i + 1) % bs.length].click() }
      else if (el.tagName !== 'INPUT') el.click()
    }
    if (p.has('back')) {
      if (this.cur === 'pause') this.act.resume()
      else if (this.cur === 'devS') this.show('pause')
      else if (this.cur === 'inv') this.show('pause')
      else if (this.cur === 'menu' && this.panel !== 'chapter') this.side('chapter')
    }
    this.paint()
  }
}
