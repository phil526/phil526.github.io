import * as T from 'three'
import {glow,V} from './city'
import {tag} from './keybinds'
import {dev} from './dev'

const control=document.getElementById('slow')
export const reflex={left:0,cool:0,clock:0,mix:0}
const bolts=[],axis=new V(0,0,1),ray=new T.Ray(),point=new V()
export function resetReflex(){
 Object.assign(reflex,{left:0,cool:0,clock:0,mix:0})
 for(const b of bolts){b.removeFromParent();b.visible=false}
}
export function engage(){
 if(reflex.cool>0)return false
 reflex.left=4;reflex.cool=12
 return true
}
// pinch: a landed punch slows the world further still.
export function step(dt,controller,pinch=1){
 const r=reflex
 const slow=Math.min(dt,r.left)
 r.left=Math.max(0,r.left-dt);r.cool=Math.max(0,r.cool-dt)
 r.mix=T.MathUtils.damp(r.mix,r.left?1:0,12,dt)
 const key=controller?'RB / R1':matchMedia('(pointer:coarse)').matches?'':tag('slow')
 const label=(key?key+'  ':'')+(r.left?'SLOW '+r.left.toFixed(1)+'s':'BULLET TIME'+(r.cool?' '+Math.ceil(r.cool)+'s':''))
 if(control.textContent!==label)control.textContent=label
 control.classList.toggle('engaged',!!r.left)
 control.style.setProperty('--meter',100*(r.left?r.left/4:1-r.cool/8)+'%')
 const delta=Math.min(dt-.75*slow,dt*pinch)
 r.clock+=delta
 return delta
}
function bolt(){
 const g=new T.Group()
 const trail=new T.Mesh(new T.CylinderGeometry(.018,.004,.65,7).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0xff5015}))
 trail.position.z=-.325;g.add(trail)
 const tip=new T.Mesh(new T.SphereGeometry(.035,8,6),new T.MeshBasicMaterial({color:0xffefbd}))
 g.add(tip);glow(g,0,0,0,.54,.54,0xff4514)
 bolts.push(g);return g
}
// spread is in metres at the target.
export function launch(root,e,p,spread=0){
 spread/=dev.foeAim
 const b=bolts.find(o=>!o.visible)||bolt()
 root.add(b);b.visible=true
 b.position.copy((e.drone&&!e.turret?e.aura:e.pulse).getWorldPosition(point))
 root.worldToLocal(b.position)
 b.dir=new V((Math.random()-.5)*spread,(Math.random()-.5)*spread*.6,(Math.random()-.5)*spread).add(p).sub(b.position).normalize()
 b.quaternion.setFromUnitVectors(axis,b.dir)
 b.damage=e.power||(e.drone?6:9);b.life=1.25/dev.bolt
}
// Resolve the entire segment each tick, including shots that cross the target in one frame.
export function incoming(dt,p,walls,glass){
 let damage=0
 for(const b of bolts){
 if(!b.visible)continue
 ray.set(b.position,b.dir)
 const step=dt*26*dev.bolt
 glass?.shoot(b.position,b.dir,step)
 ray.set(b.position,b.dir)
 let stop=step
 for(const w of walls){
 if(w.glass)continue
 if(w.containsPoint(b.position)){stop=0;break}
 if(ray.intersectBox(w,point))stop=Math.min(stop,point.distanceTo(b.position))
 }
 const along=T.MathUtils.clamp(point.subVectors(p,b.position).dot(b.dir),0,stop)
 if(ray.at(along,point).distanceToSquared(p)<.32**2&&stop>0){
 damage+=b.damage;b.visible=false;incoming.x=-b.dir.x;incoming.z=-b.dir.z
 }else if(stop<step||(b.life-=dt)<=0)b.visible=false
 else b.position.addScaledVector(b.dir,step)
 }
 return damage
}
