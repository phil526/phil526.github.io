import {Vector3 as V} from 'three'

// Where a shot landed on somebody, and what that is worth. Soldiers have a head and legs, androids a
// lit cell in the chest as well, drones an eye and ceiling guns a lens; the last bosses on foot have a head.
const at=new V(),face=new V(),near=new V()
const place=(node,root,out)=>{node.updateWorldMatrix(true,false);return root.worldToLocal(node.getWorldPosition(out))}
// Where an android carries its cell: how high, how far out in front, how big
const CHEST={y:1.3,out:.16}
const HEAD=.165,CELL=.17,EYE=.21
const WORTH={head:3,core:3,eye:2.5,leg:.75,'':1}
// An android's skull is armoured, and no boss goes down to one lucky shot.
export const worth=(e,part)=>e.worth?e.worth[part]??1:e.boss?part==='head'?1.6:1:e.android&&part==='head'?2:part==='head'?Math.max(3,1.3*(e.max||3)):WORTH[part]
// The middle of his head. Falls back on where it would be for somebody whose model is not there yet.
export function headOf(e,root,out=new V()){
 const bone=e.head
 if(bone&&(!e.boss||bone.isBone)){place(bone,root,out);if(Math.hypot(out.x-e.p.x,out.z-e.p.z)<1.4&&out.y>e.p.y+.3){if(e.boss)out.y+=.09;return out}}
 return out.set(e.p.x,e.p.y+1.7-(e.duck||0),e.p.z)
}
export function cellOf(e,root,out=new V()){
 const a=e.g.rotation.y,{y,out:o}=e.cell||CHEST;return out.set(e.p.x+Math.sin(a)*o,e.p.y+y-(e.duck||0),e.p.z+Math.cos(a)*o)
}
const eyeOf=(e,root,out)=>place(e.turret&&e.lens||e.aura,root,out)
// The marks on him worth aiming for, best first: [name, middle, how big].
function marks(e,root){
 if(e.turret||e.drone)return [['eye',eyeOf(e,root,at),EYE]]
 if(e.cell)return [['head',headOf(e,root,at),HEAD],['core',cellOf(e,root,face),e.cell.size]]
 return e.android?[['head',headOf(e,root,at),HEAD],['core',cellOf(e,root,face),CELL]]:[['head',headOf(e,root,at),HEAD]]
}
// from, dir: the shot. slack: how forgiving, 1 for a mouse. Returns {part, point}.
export function part(e,from,dir,root,slack=1){
 if(e.heart||e.walker||e.dormant)return {part:''}
 for(const [name,mid,size] of marks(e,root)){
  const far=near.subVectors(mid,from).dot(dir);if(far<=0)continue
  near.copy(dir).multiplyScalar(far).add(from)
  if(near.distanceTo(mid)>(size+far*.0022)*slack)continue
  // A cell in the chest only shows from in front of him, a pack on the back from behind
  if(name==='core'&&(dir.x*Math.sin(e.g.rotation.y)+dir.z*Math.cos(e.g.rotation.y))*(e.cell?.out<0?-1:1)>-.2)continue
  return {part:name,point:near.clone().addScaledVector(dir,-size)}
 }
 if(e.drone||e.turret||e.boss)return {part:''}
 const far=near.set(e.p.x-from.x,0,e.p.z-from.z).length(),flat=Math.hypot(dir.x,dir.z)||1
 return {part:from.y+dir.y*far/flat<e.p.y+.62-(e.duck||0)*.5?'leg':''}
}

// ---------------------------------------------------------------- help for thumbs
// A controller or a finger gets three small helps: the view slows as the sight crosses somebody, it goes
// part of the way with him when either moves, and bringing the sight up near him brings it onto him.
const SLOW=.075,GRIP=.055,SNAP=.20
const turn=x=>Math.atan2(Math.sin(x),Math.cos(x))
let held=null,was=null,lastYaw=0,lastPitch=0,snap=0,up=false
export const help={slow:1,yaw:0,pitch:0,on:null}
export function letGo(){held=was=null;snap=0;up=false;Object.assign(help,{slow:1,yaw:0,pitch:0,on:null})}
// how: strength 0 to 1. busy: he is moving or turning himself. aiming: the sight is up.
export function assist(dt,{how,p,yaw,pitch,enemies,root,clear,aiming,busy,hidden=()=>false}){
 help.yaw=help.pitch=0;help.slow=1;help.on=null
 if(!how){held=null;up=aiming;return help}
 let best=null,score=1,by=0,bp=0
 for(const e of enemies){
  if(!e.hp||!e.g.visible||e.dormant||e.asleep||e.held||hidden(e))continue
  const flyer=e.drone||e.turret,d=Math.hypot(e.p.x-p.x,e.p.z-p.z);if(d<.6||d>48)continue
  const way=turn(Math.atan2(p.x-e.p.x,p.z-e.p.z)-yaw);if(Math.abs(way)>.5)continue
  const mid=e.heart||flyer?e.p.y:e.p.y+1.18-(e.duck||0),top=flyer||e.heart?mid:headOf(e,root,at).y,tm=Math.atan2(mid-p.y,d),tt=Math.atan2(top-p.y,d)
  // Whichever of chest and head he is already nearer to
  const lift=Math.abs(tt-pitch)<Math.abs(tm-pitch)?tt-pitch:tm-pitch,off=Math.hypot(way,lift*.8)-Math.min(.06,.32/d)
  const s=off/SNAP;if(s<score&&clear(p,at.set(e.p.x,mid,e.p.z))){score=s;best=e;by=way;bp=lift}
 }
 const off=best?Math.max(0,score*SNAP):9
 if(best){
  if(off<SLOW)help.slow=1-.55*how*(1-off/SLOW)
  help.on=off<.03?best:null
  if(aiming&&!up&&off<SNAP)snap=.17
  const dir=Math.atan2(p.x-best.p.x,p.z-best.p.z)
  if(held===best&&was&&busy&&off<GRIP)help.yaw+=turn(dir-was)*.55*how
  if(snap>0){const k=(1-Math.exp(-dt*17))*Math.min(1,how*1.3);help.yaw+=by*k;help.pitch+=bp*k}
  held=best;was=dir
 }else held=was=null
 snap=Math.max(0,snap-dt);up=aiming;return help
}
