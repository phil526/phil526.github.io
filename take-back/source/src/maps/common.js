// Shared pieces for the maps: skies, ground, slabs, stairs and the lighting looks.
import * as T from 'three'
import { NOISE, surface } from '../mats.js'
import { V } from '../kit.js'

export const LOOK = {
  night: { fog: 0x090c10, fogD: .03, hemi: [0x34445e, 0x0c0b09, .32], sun: [0x8ea4cc, .32, [-.35, 1, .25]], ex: 1.75, exIn: 2.1, wet: .85, sat: .8, motes: [0xc8d0ff, .18], env: .12 },
  day: { fog: 0x9ea3a2, fogD: .012, hemi: [0xc9d1d8, 0x5c564a, 1.25], sun: [0xeeeeea, 1.1, [.35, 1, .45]], ex: .85, exIn: 1.6, wet: .1, sat: .7, motes: [0xfff0d8, .25], env: .35 },
  inside: { fog: 0x141412, fogD: .022, hemi: [0x6c7470, 0x24221d, .22], sun: [0xe8edf2, 2.6, [.75, .55, .2]], ex: 1.5, exIn: 1.5, wet: 0, sat: .74, motes: [0xfff0d8, .55], env: .1 },
  hospital: { fog: 0x07080a, fogD: .028, hemi: [0x2c3648, 0x0a0908, .26], sun: [0x8ea4cc, .3, [-.3, 1, .35]], ex: 1.8, exIn: 1.9, wet: .7, sat: .78, motes: [0xffe2c0, .3], env: .1 },
}

export function sky(night, o = {}) {
  // o.dawn: the sun is coming up in the east (direction o.sunDir); uniforms.dawn 0..1 is how far (a chapter can raise
  // it as it goes). Clouds pick up warm light on their undersides near the sun. o.storm: a low, heavy deck of rolling
  // cloud; uniforms.flash lights it from inside for a lightning strike.
  const m = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, fog: false,
    uniforms: { night: { value: night ? 1 : 0 }, top: { value: new T.Color(o.top ?? (night ? 0x0a0f18 : 0x8e9496)) }, hor: { value: new T.Color(o.hor ?? (night ? 0x1a1f28 : 0xb4b8b6)) }, moon: { value: new T.Vector3(-.35, .55, -.7).normalize() },
      dawn: { value: o.dawn ?? 0 }, sun: { value: (o.sunDir || new T.Vector3(0, 0, -1)).clone().normalize() }, storm: { value: o.storm ? 1 : 0 }, flash: { value: 0 }, t: { value: 0 } },
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `uniform float night,dawn,storm,flash,t;uniform vec3 top,hor,moon,sun;varying vec3 vD;${NOISE}
      void main(){float y=max(vD.y,0.);
        float toSun=max(dot(normalize(vec3(vD.x,0.,vD.z)),normalize(vec3(sun.x,0.,sun.z))),0.);
        // dawn: the top lifts from black to deep blue, a band of orange and rose builds along the horizon under the sun
        vec3 tp=mix(top,vec3(.035,.06,.13),dawn*.8),hz=mix(hor,mix(vec3(.14,.1,.13),vec3(.62,.27,.11),pow(toSun,3.)),dawn*(.4+.6*pow(toSun,1.5)));
        vec3 c=mix(hz,tp,pow(y,mix(.55,.35,dawn)));c=mix(c,c*.45,storm);
        c+=vec3(1.,.5,.2)*dawn*pow(toSun,8.)*exp(-y*10.)*.7;
        // cloud: streaky bands at dawn, a thick rolling deck in a storm, thin and dim otherwise
        vec2 uv=vD.xz/(vD.y+.12);
        float cl=fbm(vec3(uv*vec2(1.2,2.6)+vec2(t*.004,0.),1.))*.65+fbm(vec3(uv*4.+vec2(t*.01,t*.003),3.))*.35;
        float cover=mix(mix(.62,.55,dawn),.32,storm);
        float k=smoothstep(cover,cover+.22,cl)*smoothstep(-.02,.12,vD.y);
        vec3 under=mix(vec3(.04,.045,.055),vec3(.07,.065,.07),night<.5?1.:0.);
        under=mix(under,mix(vec3(.05,.045,.06),vec3(.5,.22,.1)*(1.-y)*(1.-y),pow(toSun,2.5)),dawn*(.5+.5*toSun));
        under=mix(under,vec3(.03,.028,.03)+hor*1.15,storm);   // a storm deck lit from below by the airport's sodium lamps: lighter than the gaps
        float edge=smoothstep(cover+.1,cover+.3,cl);
        c=mix(c,under*(1.1-.4*edge),k*mix(mix(.65,.85,dawn),.92,storm));
        c+=vec3(.55,.6,.75)*flash*(k*.9+.15)*(1.-y*.5);
        if(night>.5&&dawn<.5){float md=max(dot(vD,moon),0.);c+=vec3(.12,.14,.18)*pow(md,300.)*.5*(1.-k);}
        c*=mix(1.,.5,dawn)*mix(1.,.55,storm);float lm=dot(c,vec3(.3,.55,.15));c=max(vec3(0.),mix(vec3(lm),c,1.+dawn*.5));   // the bodycam grade lifts it: keep dawn deep and coloured
        if(vD.y<0.)c=hz*.5;
        gl_FragColor=vec4(c*(night>.5?1.:1.25),1.);}`,
  })
  const s = new T.Mesh(new T.SphereGeometry(400, 32, 16), m); s.renderOrder = -10; s.frustumCulled = false
  s.onBeforeRender = () => { m.uniforms.t.value = performance.now() / 1000 }   // flash is faded by whoever sets it, on game time
  return s
}
// A flat slab (floor or ceiling). top = height of its upper face.
export function slab(w, mat, x0, z0, x1, z1, top, th = .3, o = {}) { return w.box(mat, (x0 + x1) / 2, top - th, (z0 + z1) / 2, Math.abs(x1 - x0), th, Math.abs(z1 - z0), o) }
// A straight flight of steps along an axis; collision is a ramp.
export function stairs(w, mat, x0, z0, x1, z1, y0, y1, axis, o = {}) {
  const n = Math.max(2, Math.round(Math.abs(y1 - y0) / .18)), rise = (y1 - y0) / n
  for (let i = 0; i < n; i++) {
    const k0 = i / n, k1 = (i + 1) / n
    if (axis === 'z') { const za = z0 + (z1 - z0) * k0, zb = z0 + (z1 - z0) * k1; w.box(mat, (x0 + x1) / 2, Math.min(y0, y1) - .2, (za + zb) / 2, Math.abs(x1 - x0), y0 + rise * (i + 1) - Math.min(y0, y1) + .2, Math.abs(zb - za), { collide: false }) }
    else { const xa = x0 + (x1 - x0) * k0, xb = x0 + (x1 - x0) * k1; w.box(mat, (xa + xb) / 2, Math.min(y0, y1) - .2, (z0 + z1) / 2, Math.abs(xb - xa), y0 + rise * (i + 1) - Math.min(y0, y1) + .2, Math.abs(z1 - z0), { collide: false }) }
  }
  w.ramp(x0, z0, x1, z1, y0, y1, axis)
}
export function rail(w, m, a, b, h = 1) {
  const L = a.distanceTo(b), n = Math.max(2, Math.ceil(L / .12))
  for (let i = 0; i <= n; i++) { const p = a.clone().lerp(b, i / n); w.box(m.metal, p.x, p.y, p.z, .018, h, .018, { collide: false }) }
  const top = new T.CylinderGeometry(.025, .025, L, 6); top.translate(0, L / 2, 0); top.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize())); top.translate(a.x, a.y + h, a.z); w.batch(m.darkwood, top)
}
// A bright overexposed view outside interior windows: sky, a tree line and the next building.
export function outsideCard(w, x, y, z, rot, wd, ht, o = {}) {
  const m = new T.ShaderMaterial({
    uniforms: { k: { value: o.night ? 1 : o.k ?? 3.2 }, night: { value: o.night ? 1 : 0 } },
    vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform float k,night;varying vec2 vUv;${NOISE}void main(){vec3 c=mix(vec3(.75,.78,.8),vec3(.9,.92,.93),vUv.y);
      float tl=.28+.12*fbm(vec3(vUv.x*6.,1.,1.))+.1*fbm(vec3(vUv.x*30.,2.,1.));float tr=smoothstep(tl,tl-.02,vUv.y);
      float tw=step(.6,fbm(vec3(vUv*vec2(60.,30.),4.)))*smoothstep(tl+.25,tl,vUv.y);
      vec3 tree=vec3(.32,.33,.3);
      if(night>.5){c=mix(vec3(.006,.008,.013),vec3(.022,.027,.04),vUv.y)+vec3(.022,.012,.006)*smoothstep(.55,.25,vUv.y);tree=vec3(.0015,.002,.0025);
        // a few lit windows far off below the tree line, and the glow of the town
        vec2 g=floor(vUv*vec2(140.,60.));float lit=step(.985,fract(sin(dot(g,vec2(12.9,78.2)))*43758.5))*step(vUv.y,tl-.04)*step(.06,vUv.y);c+=vec3(1.,.7,.35)*lit*.9;}
      c=mix(c,tree,max(tr,tw*.6));gl_FragColor=vec4(c*k,1.);}`,
    fog: false,
  })
  const ms = new T.Mesh(new T.PlaneGeometry(wd, ht), m); ms.position.set(x, y, z); ms.rotation.y = rot; w.add(ms); return ms
}
export function ground(w, mat, size = 300, y = 0) {
  const g = new T.PlaneGeometry(size, size, 1, 1); g.rotateX(-Math.PI / 2); g.translate(0, y, 0)
  const ms = new T.Mesh(g, mat); ms.receiveShadow = true; w.add(ms)
  w.solid(-size / 2, y - 1, -size / 2, size / 2, y, size / 2)
  return ms
}
export const mats = {
  asphalt: (o = {}) => surface({ kind: 4, base: 'wall.concrete', bump: 'wall.concrete', scale: 3, dirt: o.dirt ?? .6, rough: .8, tint: o.tint ?? 0x6a6a6a }),
  dirt: (o = {}) => surface({ kind: 4, base: 'wall.concrete', bump: 'floor.concrete', scale: 4, dirt: 1, rough: .95, tint: o.tint ?? 0x948a76 }),
  render: (o = {}) => surface({ kind: 1, base: 'wall.plaster-white', bump: 'wall.plaster-white', upper: o.color ?? 0xcfcbc0, scale: 2, peel: o.peel ?? .5, brick: o.brick ?? .55, stain: .9, dirt: .9, storey: 3.3, floor: o.floor ?? 0 }),
  paint: (o = {}) => surface({ kind: 0, lower: o.lower ?? 0x52705f, upper: o.upper ?? 0xc8c0a4, dado: o.dado ?? 1.35, floor: o.floor ?? 0, storey: o.storey ?? 3.3, peel: o.peel ?? .45, brick: o.brick ?? .28, stain: o.stain ?? .7, dirt: .8, scale: 1.6 }),
  ceiling: (o = {}) => surface({ kind: 5, base: 'wall.plaster-white', tint: o.tint ?? 0xb8b2a2, stain: .9, scale: 2 }),
  floor: (o = {}) => surface({ kind: 2, base: o.base ?? 'wall.concrete', bump: o.base ?? 'floor.concrete', tint: o.tint ?? 0x8a867e, scale: o.scale ?? 2.4, dirt: .8, rough: .8, dry: o.dry ?? 0 }),
  tiles: (o = {}) => surface({ kind: 3, base: 'floor.concrete', bump: 'floor.tile', tileA: o.a ?? 0xcfc8b2, tileB: o.b ?? 0x3e4640, tile: o.tile ?? .5, dirt: .7, rough: .5 }),
  brick: () => surface({ kind: 6, base: 'wall.brick-red', bump: 'wall.brick-red', tint: 0xb0a090, scale: 1.4, stain: .7 }),
  timber: (o = {}) => surface({ kind: 6, base: 'timber.grey-oak', bump: 'timber.grey-oak', tint: o.tint ?? 0xd8d2c4, scale: o.scale ?? 1.2, stain: 1, rough: .85 }),
}
