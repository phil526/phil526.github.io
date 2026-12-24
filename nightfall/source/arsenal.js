import * as T from 'three'
import {operator} from './motion'
import {rifle} from './rifle'
import {pistol} from './pistol'

// What the hunter carries: rifle, hand cannon, grenades, and the cloak that
// bends light round his arms and weapon.
export const weapons=[
 {name:'KIRI-09',max:18,load:.96,damage:1,gap:.135,kick:1},
 {name:'ONI-6',max:6,load:1.45,damage:5,gap:.6,kick:2.7}
]
export const POUCH=4 // of each grenade, refilled on every floor
export const cloak={on:false,mix:0}
const fade={value:0},clock={value:0}
const bend=new T.ShaderMaterial({transparent:true,uniforms:{fade,clock},
 vertexShader:`varying vec3 n,e;varying vec3 p;void main(){vec4 m=modelViewMatrix*vec4(position,1.);e=-m.xyz;n=normalMatrix*normal;p=m.xyz;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform float fade,clock;varying vec3 n,e;varying vec3 p;
 void main(){
 float rim=pow(1.-abs(dot(normalize(n),normalize(e))),2.1);
 float wave=.5+.5*sin(p.y*90.+p.z*34.-clock*5.);
 float lines=smoothstep(.7,1.,sin((p.x+p.y+p.z)*260.+clock*9.));
 vec3 col=vec3(.16,.72,.95)*(rim*(.55+.5*wave)+.05)+vec3(.5,.95,1.)*lines*rim*.35+vec3(.35,.85,1.)*(1.-fade)*.8;
 gl_FragColor=vec4(col,.05+rim*.42+(1.-fade)*.75);
 }`})
export function armoury(rig,cam,renderer){
 const long=new T.Group(),short=new T.Group();rig.add(long,short);short.visible=false
 let first
 const pose=operator(rig,cam,arm=>{long.add(arm);first=rifle(long,renderer,arm)})
 const guns=[first,pistol(short,renderer)],skins=[]
 rig.traverse(o=>{if(o.isMesh&&!o.material.transparent)skins.push([o,o.material])})
 return {pose,guns,
 show(i){long.visible=i===0;short.visible=i===1},
 // LEDs swap their own materials while visible, so remember the latest one.
 tick(dt,t){
 clock.value=t;const before=cloak.mix
 cloak.mix=T.MathUtils.damp(cloak.mix,cloak.on?1:0,cloak.on?4.5:9,dt);if(cloak.mix<.004)cloak.mix=0
 fade.value=cloak.mix
 const worn=cloak.on||cloak.mix>.35
 for(const s of skins){
 if(s[0].material!==bend)s[1]=s[0].material
 s[0].material=worn?bend:s[1]
 }
 return before
 }}
}
