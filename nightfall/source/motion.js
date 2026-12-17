import * as T from 'three'
import {parts} from './detail'
import {box} from './city'
const {damp,clamp,smoothstep}=T.MathUtils
export const rechargeTime=.96
const {sin,cos}=Math
// The off hand moves independently while the bodycam follows the torso.
export function operator(rig,cam){
 const arm=new T.Group();rig.add(arm)
 const glove=0x202128,carbon=0x10151a,metal=0x79868a
 const sleeve=box(arm,-.144,-.167,.021,.136,.156,.454,0x596270,false,5)
 sleeve.rotation.set(-.46,-.52,.08)
 parts(arm,(b,l,c)=>{
 b(-.105,-.086,-.075,.095,.109,.173,glove,.32)
 b(-.149,-.065,-.085,.038,.076,.115,carbon,.36)
 for(let i=0;i<4;i++){
 const z=-.156+i*.034
 b(-.088,-.046,z,.048,.089,.031,glove,.25)
 b(-.096,-.009,z,.041,.049,.029,carbon,.63)
 b(-.105,-.028,z,.028,.025,.027,metal,.32)
 }
 b(-.126,-.033,-.036,.056,.107,.048,glove,.74)
 b(-.166,-.097,.001,.136,.033,.113,carbon,.54)
 b(-.175,-.078,.009,.086,.017,.072,metal,.54)
 b(-.179,-.068,.011,.075,.012,.064,carbon,.54)
 for(let i=0;i<3;i++)b(-.184+i*.014,-.061+i*.008,.013,.008,.004,.031,0x9cefee,.54,true)
 c([[-.175,-.098,.094],[-.216,-.11,.03],[-.194,-.105,-.063],[-.147,-.079,-.092]],.004,0x9d4520)
 })
 let weight=0,sprint=0,focus=0,phase=0,lean=0,lagX=0,lagY=0,lastYaw=0,lastPitch=0
 return ({dt,t,p,yaw,pitch,aim,run,advance,strafe,loading,kick,damage,shake})=>{
 if(t<=dt+.00001){
 weight=sprint=focus=phase=lean=lagX=lagY=0
 lastYaw=yaw;lastPitch=pitch
 }
 const speed=advance/dt
 weight=damp(weight,clamp(speed/3,0,1),13,dt)
 sprint=damp(sprint,run&&!aim&&speed>5?1:0,10,dt)
 focus=damp(focus,aim&&!loading?1:0,18,dt)
 lean=damp(lean,clamp(strafe,-1,1),9,dt)
 phase+=advance*(1.97-.43*sprint)
 lagX=damp(lagX,clamp((yaw-lastYaw)/dt,-3,3),9,dt)
 lagY=damp(lagY,clamp((pitch-lastPitch)/dt,-3,3),9,dt)
 lastYaw=yaw;lastPitch=pitch
 const gait=weight*(1-.71*focus),breath=sin(t*2.04),bob=-cos(phase*2)*gait
 const sway=gait*sin(phase),impact=damage*shake
 const reload=1-loading/rechargeTime
 const lift=smoothstep(reload,0,.27)*(1-smoothstep(reload,.72,1))
 const reach=smoothstep(reload,.13,.45)*(1-smoothstep(reload,.55,.86))
 const deploy=1-smoothstep(t,0,.65)
 p.y=1.57+shake*(bob*(.021+sprint*.014)+breath*.006)
 cam.rotation.set(pitch+shake*(.012*kick+.0035*bob)+impact*.017,yaw,shake*(.013*sway-.023*lean)+impact*.026*sin(t*35),'YXZ')
 cam.fov=77-25*focus+4*sprint;cam.updateProjectionMatrix()
 const drift=shake*(1-.9*focus)
 rig.position.set(.167-.162*focus+drift*(.017*sway+.009*lagX)-.057*lift-.047*sprint,
 -.209+.053*focus+drift*(.011*bob+.006*lagY+.003*breath)-.046*sprint-.26*deploy+.013*lift,
 -.53+kick*.043+.048*lift+.022*sprint+.009*gait*sin(phase*2))
 rig.rotation.set(.045+.109*kick-.34*lift-.27*sprint-.5*deploy+drift*.022*bob,
 .19-.17*focus+.42*sprint+.23*lift+drift*.016*lagX,
 -.08+.068*focus-.52*lift-.28*sprint+drift*(.036*sway-.025*lean))
 arm.position.set(-.058*reach,.069*reach,.195*reach)
 arm.rotation.set(-.32*reach,.21*reach,.38*reach)
 }
}
