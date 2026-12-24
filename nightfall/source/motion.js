import * as T from 'three'
const {damp,clamp,smoothstep}=T.MathUtils
export const rechargeTime=.96
const {sin,cos}=Math
// The off hand moves independently while the bodycam follows the torso.
export function operator(rig,cam,dress){
 const arm=new T.Group();rig.add(arm)
 dress(arm)
 let weight=0,sprint=0,focus=0,phase=0,lean=0,lagX=0,lagY=0,lastYaw=0,lastPitch=0
 let burst=0,turn=0
 return ({dt,t,p,yaw,pitch,aim,run,advance,strafe,loading,kick,damage,shake,drive,charging})=>{
 if(t<=dt+.00001){
 weight=sprint=focus=phase=lean=lagX=lagY=0
 lastYaw=yaw;lastPitch=pitch
 }
 const speed=advance/dt
 weight=damp(weight,clamp(speed/3,0,1),13,dt)
 sprint=damp(sprint,run&&!aim&&speed>8&&!drive.air&&drive.slide<=0?1:0,10,dt)
 focus=damp(focus,aim&&!loading?1:0,18,dt)
 lean=damp(lean,clamp(strafe,-1,1),9,dt)
 burst=damp(burst,drive.dash>0?1:drive.slide>0?.5:0,drive.dash>0?30:7,dt)
 if(!drive.air&&drive.slide<=0&&drive.dash<=0)phase+=Math.min(advance*(1.97-.43*sprint)*.72,dt*19)
 lagX=damp(lagX,clamp((yaw-lastYaw)/dt,-3,3),9,dt)
 lagY=damp(lagY,clamp((pitch-lastPitch)/dt,-3,3),9,dt)
 lastYaw=yaw;lastPitch=pitch
 const gait=weight*(1-.71*focus),breath=sin(t*2.04),bob=-cos(phase*2)*gait
 const sway=gait*sin(phase),impact=damage*shake
 const reload=1-loading/rechargeTime
 const lift=smoothstep(reload,0,.27)*(1-smoothstep(reload,.72,1))
 const reach=smoothstep(reload,.13,.45)*(1-smoothstep(reload,.55,.86))
 const deploy=1-smoothstep(t,0,.65)
 turn=damp(turn,lagX*Math.min(1,speed/9),7,dt)
 p.y=1.57+drive.feet-.16*drive.land+shake*(bob*(.021+sprint*.014)+breath*.006)
 cam.rotation.set(pitch+shake*(.012*kick+.0035*bob)+impact*.017,yaw,shake*(.013*sway-.034*lean+.019*turn)-(drive.slide>0?.05:0)*burst+impact*.026*sin(t*35),'YXZ')
 cam.fov=77-25*focus+10*sprint+17*burst;cam.updateProjectionMatrix()
 const drift=shake*(1-.9*focus)
 rig.position.set(.15-.153*focus+drift*(.017*sway+.009*lagX)-.057*lift-.047*sprint,
 -.226+.073*focus+drift*(.011*bob+.006*lagY+.003*breath)-.046*sprint-.26*deploy+.013*lift-.045*drive.land+clamp(-drive.vy*.006,-.035,.05)-.03*burst,
 -.53+.2*focus+charging*.02+kick*.043+.05*burst+.048*lift+.022*sprint+.009*gait*sin(phase*2))
 rig.rotation.set(.045+.109*kick-.34*lift-.27*sprint-.5*deploy+drift*.022*bob,
 .07-.05*focus+.42*sprint+.23*lift+drift*.016*lagX,
 -.05+.038*focus-.52*lift-.28*sprint+drift*(.036*sway-.025*lean))
 arm.position.set(-.012*reach,-.085*reach,.17*reach)
 arm.rotation.set(.12*reach,.05*reach,.08*reach)
 }
}
