import * as T from 'three'
import {SIGHT} from './viewmodel'
import {track} from './tracks'
import {dev} from './dev'
const {damp,clamp,smoothstep}=T.MathUtils
const {sin,cos}=Math
// Where the weapon sits: at the hip, and with the eye exactly behind the sight.
// The arms are drawn through their own lens so they stay large in the
// frame whatever the bodycam's field of view is doing.
export const HOLD={lens:50,hip:[[.155,-.192,-.540],[.155,-.186,-.560],[.146,-.180,-.625]],turn:[[.070,.190,-.090],[.070,.190,-.090],[.070,.200,-.100]],eye:[-.200,-.250,-.300]}
const mix=(a,b,k)=>a+(b-a)*k
// stow lowers the weapon (0 up, 1 down); rack runs 0 to 1 while he works the
// bolt; toss runs 0 to 1 through a throw.
export function operator(rig,cam){
 let weight=0,sprint=0,focus=0,phase=0,lean=0,lagX=0,lagY=0,lastYaw=0,lastPitch=0
 let burst=0,turn=0,blowNo=0,ease=0;const tipNow=[0,0,0,0,0,0],tipFrom=[0,0,0,0,0,0]
 return ({dt,t,p,yaw,pitch,aim,run,advance,strafe,loading,kick,damage,shake,drive,charging,gun,stow,rack,toss,press,punch,surge})=>{
 if(t<=dt+.00001){
 weight=sprint=focus=phase=lean=lagX=lagY=0
 lastYaw=yaw;lastPitch=pitch
 }
 const speed=advance/dt
 weight=damp(weight,clamp(speed/3,0,1),13,dt)
 sprint=damp(sprint,run&&!press&&!punch.u&&!aim&&!loading&&!toss&&speed>6.6&&!drive.air&&drive.slide<=0?1:0,10,dt)
 const sighted=aim&&!loading&&!rack&&!toss&&!punch.u&&stow<.05
 focus=damp(focus,sighted?1:0,sighted?17:14,dt);if(sighted&&focus>.997)focus=1
 lean=damp(lean,clamp(strafe,-1,1),9,dt)
 burst=damp(burst,drive.dash>0?1:drive.slide>0?.5:0,drive.dash>0?30:7,dt)
 if(!drive.air&&drive.slide<=0&&drive.dash<=0)phase+=Math.min(advance*(1.97-.43*sprint)*.72,dt*19)
 lagX=damp(lagX,clamp((yaw-lastYaw)/dt,-3,3),9,dt)
 lagY=damp(lagY,clamp((pitch-lastPitch)/dt,-3,3),9,dt)
 lastYaw=yaw;lastPitch=pitch
 const gait=weight*(1-.71*focus),breath=sin(t*2.04),bob=-cos(phase*2)*gait
 const sway=gait*sin(phase),impact=damage*shake
 const deploy=Math.max(1-smoothstep(t,0,.65),stow)
 turn=damp(turn,lagX*Math.min(1,speed/9),7,dt)
 p.y=1.57+drive.feet-.16*drive.land+shake*(bob*(.021+sprint*.014)+breath*.006)
 cam.rotation.set(pitch+shake*(.012*kick+.0035*bob)+impact*.017,yaw,shake*(.013*sway-.034*lean+.019*turn)-(drive.slide>0?.05:0)*burst+impact*.026*sin(t*35),'YXZ')
 cam.rotation.z+=punch.roll*shake;cam.fov=dev.fov-27*focus+10*sprint+17*burst-punch.zoom;cam.updateProjectionMatrix()
 const wide=Math.tan(cam.fov*Math.PI/360)/Math.tan(HOLD.lens*Math.PI/360);rig.parent.scale.set(wide,wide,1)
 // Everything loose fades out completely as the eye settles behind the sight.
 const free=1-focus,drift=shake*free,h=HOLD.hip[gun],r=HOLD.turn[gun]
 const tip=loading?track(['tipMag','tipDrum','tipSmg'][gun],loading):rack?track('tipRack',rack):press?track('tipPress',press):punch.u?track({punch:'tipPunch',kick:'tipKick',slash:'tipSlash'}[punch.move],punch.u):track('tipToss',toss||0)
 // Blow after blow: the weapon eases from one place to the next.
 if(punch.no!==blowNo){blowNo=punch.no;for(let i=0;i<6;i++)tipFrom[i]=tipNow[i];ease=1}
 ease=Math.max(0,ease-dt/.14);for(let i=0;i<6;i++)tipNow[i]=tip[i]+(tipFrom[i]-tip[i])*ease*ease
 rig.position.set(
 h[0]*free+drift*(.013*sway+.008*lagX)-.030*sprint+tipNow[0],
 mix(h[1],-SIGHT[gun],focus)+drift*(.009*bob+.006*lagY+.003*breath)-.030*sprint-.30*deploy-.04*drive.land*free+clamp(-drive.vy*.006,-.035,.05)*free-.03*burst*free+tipNow[1],
 mix(h[2],HOLD.eye[gun],focus)+charging*.014+kick*mix(.040,.020,focus)+.05*burst*free+.03*sprint+.007*gait*sin(phase*2)*free+tipNow[2])
 rig.rotation.set(
 r[0]*free+kick*mix(.10,.006,focus)-.20*sprint-.6*deploy+drift*.018*bob+tipNow[3],
 r[1]*free+.52*sprint+drift*.014*lagX+tipNow[4],
 r[2]*free-.16*sprint+drift*(.030*sway-.025*lean)+tipNow[5])
 }
}
