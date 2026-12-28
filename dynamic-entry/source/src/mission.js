// The callout: briefing, hostages, surrenders and arrests, the executioner clock, and the debrief.
//   Hostages are people on the 'civ' team (G.civs). They kneel or sit where the robbers put them; you secure each one
//   by holding USE next to them (E, X on the pad, the SECURE button on touch). Shooting one is a lost hostage.
//   YELL (F, LB on the pad, SHOUT on touch) orders every suspect who can see you to drop the weapon. Whether he does
//   depends on whether he is dazed by a flashbang, hurt, alone, has your sights on him, and the difficulty. A suspect
//   who gives up kneels with his hands up; hold USE by him to cuff him. A cuffed suspect counts as cleared. Shooting
//   one who has given up is unlawful force and costs you on the debrief.
//   Each hostage room has guards. Once they know you are in the building one of them walks to a hostage and puts a
//   gun to them: kill him, make him give up, or flashbang him (that resets his nerve) before the clock runs out.
import * as T from 'three'
import * as A from './audio.js'
import { Soldier, STAFF } from './actors.js'

const $ = id => document.getElementById(id)
const V = (x, y, z) => new T.Vector3(x, y, z)
// seconds a guard holds a hostage at gunpoint before he fires, by difficulty
const EXEC = { easy: 14, normal: 10, hard: 7.5, veteran: 5.5 }
// a suspect's base nerve to give up when shouted at, by difficulty
const GIVE = { easy: .38, normal: .28, hard: .2, veteran: .14 }
const YELLS = ['POLICE! DROP THE WEAPON!', 'SWAT! GET ON THE GROUND!', 'POLICE! HANDS! SHOW ME YOUR HANDS!', 'DROP IT! DROP IT NOW!', 'POLICE! DOWN ON THE FLOOR!']
const PLEAS = ['Please don\'t shoot!', 'Help us! Over here!', 'Oh thank God...', 'Don\'t hurt us!', 'Please, I have kids!']
// the hostages' voices: a woman's or a man's, by who they are (ChatGPT recordings, de-hf-* and de-hm-*)
const FEMALE = { dana: 1, ruth: 1 }
const hv = (c, k) => `de-h${FEMALE[c.look] ? 'f' : 'm'}-${k}`
const GIVEUP = ['Okay! Okay! Don\'t shoot!', 'I give up! I give up!', 'Alright, alright!', 'Don\'t shoot, I\'m done!']
const REFUSE = ['Screw you, pig!', 'Not happening!', 'Come and get me!']
const EXECW = ['Back off or she dies!', 'One more step and I shoot her!', 'You want them dead? Keep coming!']

export const BRIEF = {
  bank: {
    k: '211 IN PROGRESS · 02:14 · METRO SWAT, TEAM 2',
    t: 'First Sterling Bank',
    b: 'An alarm at the First Sterling branch on Harbor Avenue. Patrol units arrived to find the doors chained and the power cut. Four to six armed suspects, maybe more, are holding staff and customers. A teller who got a text out says three are upstairs in the boardroom and the rest are on the floor of the banking hall. They have the vault open and a thermal lance on the cage.<br><br>You come in from the roof. Clear it floor by floor, get the hostages out alive and stop the robbery. Suspects who give up are arrested, not shot. If they hear you coming they will start using the hostages.',
  },
}

export class Mission {
  constructor(G, h) {
    this.G = G; this.h = h; this.noRevive = false
    this.st = null
  }
  // ------------------------------------------------------------------------------------- screen helpers
  fade(v, t = 0) { const f = $('fade'); if (!f) return; f.style.transition = `opacity ${t}s`; f.style.opacity = v }
  sub(text, dur = 2.5) { const s = $('sub'); if (!s) return; s.innerHTML = text; s.classList.add('on'); clearTimeout(this.subT); this.subT = setTimeout(() => s.classList.remove('on'), dur * 1000) }
  quit() { this.st = null; clearTimeout(this.subT); $('sub')?.classList.remove('on'); $('exec')?.classList.remove('on') }

  // the briefing card, then the loadout and the map
  brief(o) {
    const B = BRIEF[o.map] || BRIEF.bank, ui = this.h.ui
    $('stK').textContent = B.k; $('stT').textContent = B.t; $('stB').innerHTML = B.b
    $('stGo').textContent = 'Deploy'; $('stAlt').hidden = false
    $('stGo').onclick = () => { A.menuGo(); this.h.startMap({ ...o, time: 'night' }) }
    $('stAlt').onclick = () => { A.menuTick(); ui.show('menu') }
    ui.show('story')
  }

  // ------------------------------------------------------------------------------------- map lifecycle
  prep(world, map, opts) {
    // every suspect is a robber in dark clothes
    for (const e of map.enemies) e.faction ??= 'robber'
  }
  onStart(map, opts) {
    const G = this.G
    this.st = { t: 0, lost: 0, saved: 0, arrests: 0, unlawful: 0, civKilledByYou: 0, yellT: 0, prog: 0, progOn: null, failed: false, rooms: {} }
    map.enemies.forEach((d, i) => { const e = G.enemies[i]; if (e) { e.room = d.room || null; e.gaveUp = false; e.cuffed = false } })
    // the hostages
    const civLook = { manager: 'hale', teller: 'dana', staffF: 'ruth', staffM: 'kenji', custM: 'marcus', custF: ['ruth', 'dana'] }
    for (const h of map.hostages || []) {
      const pick = civLook[h.look], look = Array.isArray(pick) ? pick[G.civs.length % pick.length] : pick || STAFF[G.civs.length % STAFF.length]
      const c = new Soldier(G, { p: h.p.clone(), yaw: h.yaw, team: 'civ', look })
      c.room = h.room; c.pose = h.pose; c.hState = 'held'; c.hp = 60; c.pleaT = 0
      c.play('cower', 0); c.mixer.update(Math.random() * 2)
      // not everyone reacts the same: some stay curled up when you come in, and nobody moves in step
      const ci = G.civs.length; c.shy = (ci * 7 + 3) % 10 < 4; c.mixer.timeScale = .82 + ((ci * 13) % 10) * .04
      c.script = (dt, s) => this.civMind(dt, s)
      G.civs.push(c)
    }
    for (const k in map.rooms || {}) this.st.rooms[k] = { ...map.rooms[k], execT: null, exec: null, hostage: null, warned: false, armed: 0 }
    this.total = G.civs.length
    this.hostHud()
    // Control clears the team in over the radio
    setTimeout(() => { if (this.st && G.state === 'play') G.comms('c', 'start', true) }, 2500)
  }
  objective(i) {
    const ob = this.G.map.objectives[i]
    if (ob?.cond && /hostage/i.test(ob.text)) setTimeout(() => this.G.comms('r', 'secure', true) || this.G.comms('o', 'clear', true), 500)
  }

  // ------------------------------------------------------------------------------------- hostages
  civMind(dt, c) {
    const G = this.G, P = G.player
    c.pleaT -= dt
    if (c.hState === 'secured') { c.play('cower', .4); c.mixer.update(0); this.kneel(c); return }
    const d = c.g.position.distanceTo(P.pos)
    // hands up and pleading when an officer is close and in sight; back to cowering otherwise
    const near = d < 5.5 && Math.abs(c.g.position.y - P.pos.y) < 1.5
    if (near) {
      // stay down on the knees and show the hands (elbows bent, palms by the head) instead of the standing yield clip,
      // which read as mannequins stretching
      c.play('cower', .3)
      c.face(P.pos, dt, 2.5)
      if (c.pleaT <= 0 && d < 4) {
        c.pleaT = 7 + Math.random() * 5; c.talk = 1.2
        const i = Math.random() * PLEAS.length | 0
        if (A.plea(hv(c, i + 1), c.headP)) this.sub(`HOSTAGE: ${PLEAS[i]}`, 1.8)
      }
    } else c.play('cower', .5)
    c.mixer.update(0); this.kneel(c)
    if (near && !(c.shy && d > 2.2)) this.armsPose(c, 'show', c.tremble = (c.tremble ?? Math.random() * 9) + dt)
    else if (!c.shy) this.armsPose(c, 'head', c.tremble = (c.tremble ?? Math.random() * 9) + dt)
    // the cower clip buries the face in the chest; lift it so you see who you're saving: up to the officer when he's
    // close, eyes half-down otherwise. Eased so the head doesn't snap.
    c.lookK = (c.lookK ?? 0) + ((near ? 1 : 0) - (c.lookK ?? 0)) * Math.min(1, dt * 3)
    this.liftHead(c, .45 + .75 * c.lookK)
  }
  // tip the neck and head back by `a` radians about the body's side axis (world space, after the clip has posed them)
  liftHead(s, a) {
    if (!s.neck || !s.head) return
    // the cower clip has no keys for the neck and head, so nothing resets them between frames: start each frame from
    // the pose they had before we first turned them, or the turn piles up frame on frame and the head nods wildly
    if (!s.neckQ0) { s.neckQ0 = s.neck.quaternion.clone(); s.headQ0 = s.head.quaternion.clone() }
    s.neck.quaternion.copy(s.neckQ0); s.head.quaternion.copy(s.headQ0)
    const side = V(Math.cos(s.yaw), 0, -Math.sin(s.yaw))
    s.g.updateMatrixWorld(true)
    for (const [b, k] of [[s.neck, .45], [s.head, .55]]) {
      _q.setFromAxisAngle(side, -a * k); b.getWorldQuaternion(_wq); b.parent.getWorldQuaternion(_pq)
      b.quaternion.copy(_pq.invert().multiply(_q).multiply(_wq)); b.updateMatrixWorld(true)
    }
  }
  // the cower clip crouches on its heels as if on a low stool; put the knees and shins on the floor instead,
  // hips back over the heels, the way people kneel when they're told to get down
  kneel(s) {
    const B = s.bones; if (!B.pelvis || !B.thigh_l || !B.calf_l || !B.foot_l) return
    s.g.updateMatrixWorld(true)
    const fwd = V(Math.sin(s.yaw), 0, Math.cos(s.yaw)), side = V(Math.cos(s.yaw), 0, -Math.sin(s.yaw))
    for (const sd of ['l', 'r']) {
      const sg = sd === 'l' ? 1 : -1, th = B['thigh_' + sd], ca = B['calf_' + sd], ft = B['foot_' + sd]
      aimBone(th, ca, V(0, -1, 0).addScaledVector(fwd, .32).addScaledVector(side, sg * .08).normalize())
      aimBone(ca, ft, fwd.clone().multiplyScalar(-1).add(V(0, -.12, 0)).addScaledVector(side, sg * .05).normalize())
    }
    // drop the hips until the knees touch the floor
    const k = Math.min(B.calf_l.getWorldPosition(_a).y, B.calf_r ? B.calf_r.getWorldPosition(_b).y : 1e9)
    const drop = k - (s.g.position.y + .07)
    if (Math.abs(drop) > .005 && Math.abs(drop) < .6) {
      const pp = B.pelvis.parent, w0 = B.pelvis.getWorldPosition(_a).clone(), w1 = w0.clone(); w1.y -= drop
      pp.worldToLocal(w0); pp.worldToLocal(w1); B.pelvis.position.add(w1.sub(w0)); B.pelvis.updateMatrixWorld(true)
    }
  }
  // a round from you hit a hostage
  civHit(c, dmg, head, info) {
    if (c.dead) return
    c.damage(dmg, head, this.G.player.pos, info)
    if (c.dead) { this.st.civKilledByYou++; this.lose(c, 'You shot a hostage') }
    else { A.plea(hv(c, 'hurt'), c.headP, 1.8); this.sub('HOSTAGE: <i>Aaagh!</i> Stop shooting!', 1.8) }
  }
  lose(c, why) {
    const S = this.st; if (!S || c.lostCounted) return
    c.lostCounted = true; S.lost++
    this.G.comms('r', 'lost', true)
    this.h.ui.toast(`HOSTAGE KILLED · ${why}`)
    this.hostHud()
    if (S.lost > this.total / 2 && !S.failed) {
      S.failed = true
      setTimeout(() => { if (this.G.state !== 'play') return; this.G.state = 'dead'; $('deadT').textContent = 'Mission failed'; $('deadN').textContent = 'Too many hostages were killed.'; this.h.ui.show('dead'); if (document.pointerLockElement) document.exitPointerLock() }, 2200)
    }
  }
  hostHud() {
    const e = $('hostN'); if (!e || !this.st) return
    const left = this.G.civs.filter(c => !c.dead && c.hState !== 'secured').length
    e.innerHTML = `HOSTAGES <b>${this.st.saved}</b>/${this.total}${this.st.lost ? ` &nbsp;<s>${this.st.lost} lost</s>` : ''}`
    e.classList.toggle('done', left === 0)
  }
  // a room is done when its guards are down or cuffed and nobody in it is still waiting to be secured
  roomDone(k) {
    const G = this.G, r = this.st?.rooms[k]; if (!r) return true
    const groups = r.clear || r.guards
    const guards = G.enemies.filter(e => groups.includes(e.group)).every(e => e.dead || e.cuffed)
    const held = G.civs.some(c => c.room === k && !c.dead && c.hState !== 'secured')
    return guards && !held
  }

  // ------------------------------------------------------------------------------------- use: secure / cuff
  target(P) {
    if (!this.st) return null
    let best = null, bd = 1.9
    const f = P.fwd, check = (s, kind) => {
      const p = s.g.position, d = Math.hypot(p.x - P.pos.x, p.z - P.pos.z)
      if (d > bd || Math.abs(p.y - P.pos.y) > 1.2) return
      const dx = (p.x - P.pos.x) / (d || 1), dz = (p.z - P.pos.z) / (d || 1)
      if (d > .7 && dx * f.x + dz * f.z < .45) return
      bd = d; best = { who: s, kind }
    }
    for (const c of this.G.civs) if (!c.dead && c.hState === 'held') check(c, 'hostage')
    for (const e of this.G.enemies) if (!e.dead && e.gaveUp && !e.cuffed) check(e, 'suspect')
    return best
  }
  promptFor(b, key, touch) {
    const what = b.kind === 'hostage' ? 'secure the hostage' : 'cuff the suspect'
    const pct = this.st.prog > 0 ? ` <span class="pbar"><i style="width:${Math.round(this.st.prog * 100)}%"></i></span>` : ''
    return touch ? `Hold SECURE to ${what}${pct}` : `Hold <kbd>${key}</kbd> ${what}${pct}`
  }
  interact(dt, b, P) {
    const S = this.st; if (!S) return
    const who = b?.who
    if (!who || !this.G.I.use || S.progOn !== who) { S.prog = who && this.G.I.use ? S.prog : 0; S.progOn = who }
    if (!who || !this.G.I.use) { S.prog = 0; return }
    S.prog += dt / (b.kind === 'hostage' ? .9 : 1.3)
    if (S.prog < 1) return
    S.prog = 0; S.progOn = null
    A.play('reload', { vol: .45, vary: .2 })
    if (b.kind === 'hostage') {
      who.hState = 'secured'; S.saved++
      this.h.ui.toast(`HOSTAGE SECURED · ${S.saved} / ${this.total}`)
      // you tell them they're safe (some of the time), and they thank you
      const talk = Math.random() < .5
      if (talk) { A.play('de-y-safe', { vol: 1.1, vary: 0 }); this.sub('YOU: You\'re safe. Stay down, stay here.', 2) }
      setTimeout(() => { if (!who.dead && A.plea(hv(who, 'thanks'), who.headP)) this.sub('HOSTAGE: Thank you... thank you.', 1.8) }, talk ? 2300 : 400)
      this.hostHud()
    } else {
      who.cuffed = true; S.arrests++
      this.h.ui.toast('SUSPECT ARRESTED')
      A.play('de-y-custody', { vol: 1.1, vary: 0 }); this.sub('YOU: Suspect in custody.', 1.8)
    }
  }

  // ------------------------------------------------------------------------------------- yelling and surrender
  yell(P) {
    const G = this.G, S = this.st; if (!S || S.yellT > 0) return
    S.yellT = 1.4
    const yi = Math.random() * YELLS.length | 0
    A.play(`de-y-${yi + 1}`, { vol: 1.3, vary: 0 }); this.sub(`YOU: ${YELLS[yi]}`, 1.8)
    const eye = P.eye, f = P.fwd, base = GIVE[G.last?.diff] ?? GIVE.normal
    for (const e of G.enemies) {
      if (e.dead || e.gaveUp || e.team !== 'enemy') continue
      const d = e.chestP.distanceTo(eye); if (d > 15) continue
      if (!G.world.clear(eye, e.chestP)) continue
      if ((e.yellT || 0) > G.time) continue
      e.yellT = G.time + 2.2
      // how far your sights are from his chest, in radians
      const to = e.chestP.clone().sub(eye).normalize(), off = Math.acos(Math.min(1, Math.max(-1, to.dot(f))))
      const alone = !G.enemies.some(o => o !== e && !o.dead && !o.gaveUp && o.g.position.distanceTo(e.g.position) < 9)
      let p = base
      if (e.stun > 0) p += .5
      if (e.hp < 70) p += .2
      if (alone) p += .15
      if (off < .14) p += .15
      if (!e.alert) p += .12
      if (d < 4) p += .08
      if (this.isExec(e)) p -= .1
      if (Math.random() < p) this.giveUp(e)
      else { e.alert = 1; if (Math.random() < .35) G.bark?.(e, 'contact', true); else if (Math.random() < .3) this.h.ui.bark(`SUSPECT: ${REFUSE[Math.random() * REFUSE.length | 0]}`, d) }
    }
    for (const c of G.civs) if (!c.dead && c.hState === 'held' && c.g.position.distanceTo(P.pos) < 12) c.pleaT = Math.min(c.pleaT, .3)
  }
  isExec(e) { return Object.values(this.st?.rooms || {}).some(r => r.exec === e) }
  giveUp(e) {
    const G = this.G
    e.gaveUp = true; e.alert = 0; e.stun = 0; if (e.cover) { e.cover.taken = null; e.cover = null }
    this.h.ui.bark(`SUSPECT: ${GIVEUP[Math.random() * GIVEUP.length | 0]}`, e.g.position.distanceTo(G.player.pos))
    e.script = (dt, s) => this.surrendered(dt, s)
    for (const r of Object.values(this.st.rooms)) if (r.exec === e) this.stopExec(r)
  }
  // on his knees with his hands up (cuffed: hands behind his back); the gun is lowered to the floor
  surrendered(dt, s) {
    s.play('crouchIdle', .35)
    s.face(this.G.player.pos, dt, s.cuffed ? .5 : 2)
    s.mixer.update(0)
    this.armsPose(s, s.cuffed ? 'behind' : 'up')
  }
  // bend the arms after the clip has posed him: aim each bone of the arm at a direction in the world
  armsPose(s, how, t = 0) {
    s.g.updateMatrixWorld(true)
    const fwd = V(Math.sin(s.yaw), 0, Math.cos(s.yaw)), side = V(Math.cos(s.yaw), 0, -Math.sin(s.yaw)), up = V(0, 1, 0)
    // a frightened person's hands never hold still: a slow sway and a little shake
    const sway = Math.sin(t * 1.3) * .06, shake = Math.sin(t * 17) * .012
    for (const sd of ['l', 'r']) {
      const sg = sd === 'l' ? 1 : -1, ua = s.bones['upperarm_' + sd], la = s.bones['lowerarm_' + sd], ha = s.bones['hand_' + sd]
      if (!ua || !la || !ha) continue
      if (how === 'show') {   // hands up by the head, elbows bent and a little forward, palms toward you
        aimBone(ua, la, up.clone().multiplyScalar(.05 + sway).addScaledVector(side, sg * .8).addScaledVector(fwd, .38).normalize())
        aimBone(la, ha, up.clone().addScaledVector(fwd, .18 + shake).addScaledVector(side, sg * (.12 + shake)).normalize()); continue
      }
      if (how === 'head') {   // fingers laced on the head: elbows out to the sides, forearms folded in over the crown
        aimBone(ua, la, up.clone().multiplyScalar(.5 + sway * .5).addScaledVector(side, sg * .85).addScaledVector(fwd, .1).normalize())
        aimBone(la, ha, side.clone().multiplyScalar(-sg).addScaledVector(up, .45).addScaledVector(fwd, .05).normalize()); continue
      }
      const wantU = how === 'up' ? up.clone().multiplyScalar(.35).addScaledVector(side, sg * .9).addScaledVector(fwd, .15) : up.clone().multiplyScalar(-.9).addScaledVector(fwd, -.35).addScaledVector(side, sg * .15)
      const wantL = how === 'up' ? up.clone().addScaledVector(fwd, .1).addScaledVector(side, sg * .05) : fwd.clone().multiplyScalar(-.3).addScaledVector(side, -sg * .9).addScaledVector(up, .1)
      aimBone(ua, la, wantU.normalize()); aimBone(la, ha, wantL.normalize())
    }
  }

  // ------------------------------------------------------------------------------------- the executioner clock
  stopExec(r) { if (r.exec && !r.exec.dead && !r.exec.gaveUp) r.exec.script = null; r.exec = null; r.hostage = null; r.execT = null; $('exec')?.classList.remove('on') }
  execMind(dt, e, r) {
    const G = this.G, h = r.hostage
    if (!h || h.dead || h.hState === 'secured') { this.stopExec(r); return }
    const hp = h.g.position, d = Math.hypot(hp.x - e.g.position.x, hp.z - e.g.position.z)
    if (e.stun > 0) { e.play('stunned', .15); return }
    if (d > 1.3) {
      const dir = V(hp.x - e.g.position.x, 0, hp.z - e.g.position.z).normalize()
      e.face(hp, dt, 8); e.move(dir, 2.6, dt); e.play('aimWalk', .2)
    } else { e.face(hp, dt, 8); e.play('aim', .2) }
  }
  update(dt) {
    const G = this.G, S = this.st; if (!S || G.state !== 'play') return
    S.t += dt; S.yellT -= dt
    const diff = G.last?.diff || 'normal', full = EXEC[diff] ?? 10
    let warn = null
    for (const [k, r] of Object.entries(S.rooms)) {
      const guards = G.enemies.filter(e => r.guards.includes(e.group) && !e.dead && !e.gaveUp)
      const held = G.civs.filter(c => c.room === k && !c.dead && c.hState === 'held')
      if (!guards.length || !held.length) { if (r.exec) this.stopExec(r); continue }
      const alerted = guards.some(e => e.alert > 0 || e.canSee)
      if (!alerted && !r.exec) continue
      // a moment after they know you are here, the nearest guard takes a hostage
      r.armed += dt
      if (!r.exec && r.armed > 1.6) {
        let best = null, bd = 1e9, bh = null
        for (const e of guards) for (const c of held) { const d = e.g.position.distanceTo(c.g.position); if (d < bd) { bd = d; best = e; bh = c } }
        r.exec = best; r.hostage = bh; r.execT = full; r.warned = false
        best.script = (dt2, s) => this.execMind(dt2, s, r)
      }
      if (!r.exec) continue
      const e = r.exec
      if (e.dead || e.gaveUp) { this.stopExec(r); r.armed = 0; continue }
      // a flashbang breaks his nerve: the clock starts again
      if (e.stun > 0) { r.execT = full; continue }
      const near = r.hostage && e.g.position.distanceTo(r.hostage.g.position) < 1.6
      if (!near) continue
      if (!r.warned) { r.warned = true; this.h.ui.bark(`SUSPECT: ${EXECW[Math.random() * EXECW.length | 0]}`, e.g.position.distanceTo(G.player.pos)); const hh = r.hostage; setTimeout(() => { if (hh && !hh.dead) A.plea(hv(hh, 'held'), hh.headP, 1.8) }, 600); setTimeout(() => this.G.comms('r', 'exec', true) || this.sub(`He's got a gun on a hostage in the ${r.name}! Take him!`, 2.6), 2200) }
      r.execT -= dt
      warn = { name: r.name, t: r.execT, k: r.execT / full }
      if (r.execT <= 0) {
        // he fires
        const h = r.hostage
        e.flashT = .06; A.gunshot('enemy', true, e.g.position)
        h.damage(999, true, e.g.position, { p: h.headP.clone(), dir: h.headP.clone().sub(e.muzzleP).normalize(), head: true, bone: 'head', weapon: 'rifle' })
        this.lose(h, `executed in the ${r.name}`)
        r.hostage = null; r.execT = full * .75; r.warned = false
        // next one
        const next = held.filter(c => c !== h && !c.dead)
        if (next.length) r.hostage = next.reduce((a, b) => a.g.position.distanceTo(e.g.position) < b.g.position.distanceTo(e.g.position) ? a : b)
        else this.stopExec(r)
      }
    }
    const x = $('exec')
    if (x) {
      x.classList.toggle('on', !!warn)
      if (warn) { x.innerHTML = `HOSTAGE UNDER THREAT · ${warn.name.toUpperCase()} <i style="width:${Math.max(0, warn.k * 100).toFixed(1)}%"></i>`; x.classList.toggle('crit', warn.t < 3) }
    }
    // hostages killed by anything else (a grenade, a ricochet, the robbers)
    for (const c of G.civs) if (c.dead && !c.lostCounted) this.lose(c, 'caught in the fight')
  }
  unlawful(e) {
    const S = this.st; if (!S) return
    if (!e.dead) { S.unlawful++; this.h.ui.toast('UNLAWFUL USE OF FORCE · the suspect had surrendered') }
  }

  // ------------------------------------------------------------------------------------- debrief
  debrief() {
    const G = this.G, S = this.st || {}, P = G.player
    const killed = G.enemies.filter(e => e.dead).length, total = G.enemies.length
    const saved = G.civs.filter(c => !c.dead).length
    let score = 100
    score -= S.lost * 18; score -= S.unlawful * 20; score -= S.civKilledByYou * 12
    score += S.arrests * 4
    score -= Math.max(0, (S.t - 600) / 60) * 2
    score += Math.round(P.hp / 20)
    score = Math.max(0, Math.min(110, Math.round(score)))
    const grade = score >= 100 ? 'S' : score >= 88 ? 'A' : score >= 74 ? 'B' : score >= 58 ? 'C' : score >= 40 ? 'D' : 'F'
    const m = Math.floor(S.t / 60), s = Math.floor(S.t % 60)
    $('dTitle').innerHTML = `<small>${(G.map.title || '').toUpperCase()} · DEBRIEF</small>${S.lost ? 'Scene secured' : 'All hostages rescued'}`
    $('dStats').innerHTML = [
      ['Hostages rescued', `${saved} / ${this.total}`], ['Hostages lost', S.lost],
      ['Suspects arrested', S.arrests], ['Suspects killed', killed], ['Unlawful force', S.unlawful],
      ['Time', `${m}:${String(s).padStart(2, '0')}`], ['Health', Math.max(0, Math.round(P.hp))], ['Accuracy', `${G.shots ? Math.round(G.hits / G.shots * 100) : 0}%`],
    ].map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('') + `<span class="grade">Grade</span><b class="grade g${grade}">${grade}</b>`
    void total
    this.h.ui.show('done')
  }
}

// rotate a bone (in world space) so that the line from it to its child points along want
const _a = V(), _b = V(), _q = new T.Quaternion(), _pq = new T.Quaternion(), _wq = new T.Quaternion()
function aimBone(bone, child, want) {
  bone.getWorldPosition(_a); child.getWorldPosition(_b)
  const cur = _b.sub(_a).normalize()
  _q.setFromUnitVectors(cur, want)
  bone.getWorldQuaternion(_wq); bone.parent.getWorldQuaternion(_pq)
  bone.quaternion.copy(_pq.invert().multiply(_q).multiply(_wq))
  bone.updateMatrixWorld(true)
}
