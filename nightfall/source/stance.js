import * as T from 'three'

const offset=new T.Vector3(),test=new T.Vector3()
const $=id=>document.getElementById(id)
let low=false,side=0,drop=0,tilt=0
export function stance(action){
 if(action===0)low=!low
 else side=side===action?0:action
}
export function resetStance(){
 low=false;side=drop=tilt=0;offset.setScalar(0)
}
export function releaseLean(){side=0}
export function body(cam){return cam.position.sub(offset)}
export function posture(keys){
 const held=Number(!!keys.KeyX)-Number(!!keys.KeyZ)
 return {low,side:held||side}
}
export function peek(cam,yaw,dt,pose,canStand){
 drop=T.MathUtils.damp(drop,pose.low?1:0,16,dt)
 tilt=T.MathUtils.damp(tilt,pose.side,15,dt)
 const p=cam.position
 p.y-=drop*.82
 // Sweep the eye from the collision capsule each frame, including while turning.
 offset.setScalar(0)
 for(let i=1;i<=12;i++){
 const amount=tilt*i/12
 test.set(.77*amount*Math.cos(yaw),drop*.59*Math.abs(amount),-.77*amount*Math.sin(yaw))
 test.add(p)
 if(!canStand(test,.13))break
 offset.copy(test).sub(p)
 }
 p.add(offset)
 const actual=(offset.x*Math.cos(yaw)-offset.z*Math.sin(yaw))/.77
 cam.rotation.z-=actual*.145
 $('stance').textContent=[low?'CROUCHED':'',pose.side?(Math.abs(actual)<.04?'BLOCKED':pose.side<0?'LEAN LEFT':'LEAN RIGHT'):''].filter(Boolean).join('  /  ')
 for(const [id,on] of [['duck',low],['leftLean',pose.side<0],['rightLean',pose.side>0]]){
 $(id).setAttribute('aria-pressed',String(on))
 }
}
