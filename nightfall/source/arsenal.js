import * as T from 'three'
import {operator} from './motion'
import {hunter} from './viewmodel'

// What the hunter carries: rifle, hand cannon, submachine gun, grenades, and the cloak that
// bends light round his arms and weapon.
export const weapons=[
 {name:'KIRI-09',max:36,load:2,cues:[[.19,'magOut'],[.61,'magIn'],[.72,'slap'],[.84,'bolt']],damage:1,gap:.135,kick:1},
 {name:'ONI-6',max:7,load:2.2,cues:[[.06,'magOut'],[.17,'cells'],[.58,'magIn'],[.84,'bolt']],damage:5,gap:.6,kick:2.7},
 // Many light rounds: as strong as the rifle close to, weaker past `near` metres and never quite straight.
 {name:'HACHI-36',max:45,load:1.5,cues:[[.17,'smgOut'],[.58,'smgIn'],[.82,'smgBolt']],damage:.55,gap:.066,kick:.55,near:15,stray:[.024,.007]}
]
// What the army issues: harder on the hands and not as strong, and there are only the two of them.
const OWN=[...weapons],ARMY=[
 {name:'ARMY CARBINE',max:30,load:2.1,cues:[[.19,'magOut'],[.61,'magIn'],[.72,'slap'],[.84,'bolt']],damage:.8,gap:.115,kick:1.15,hot:true},
 {name:'ARMY SIDEARM',max:12,load:1.7,cues:[[.10,'smgOut'],[.55,'smgIn'],[.84,'smgBolt']],damage:1.4,gap:.19,kick:1.3,hot:true,light:true}
]
// Developer mode sets the magazines. Returns whether that changed any of them.
export const magazines=(...n)=>OWN.filter((w,i)=>w.max!==n[i]&&(w.max=n[i])).length>0
export function supply(army){weapons.splice(0,weapons.length,...(army?ARMY:OWN))}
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
export function armoury(cam,renderer){
 // The holder carries the arms' own field of view, see motion.js.
 const holder=new T.Group(),rig=new T.Group();cam.add(holder);holder.add(rig)
 const skins=[],body=hunter(rig,renderer,()=>{skins.length=0;holder.traverse(o=>{if(o.isMesh&&!o.material.transparent)skins.push([o,o.material])})})
 return {rig,pose:operator(rig,cam),show:body.show,issue:body.issue,copy:body.copy,light:body.light,muzzles:body.muzzles,update:body.update,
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
