import * as T from 'three'
import {tag} from './keybinds'
import {tile} from './hud'

const range=28,speed=22,duration=7,cycle=11
const $=id=>document.getElementById(id)
const origin=new T.Vector3(),mask=new T.WebGLRenderTarget(1,1,{depthBuffer:false})
const silhouettes=new T.Scene(),ink=new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide,depthTest:false})
const copies=new WeakMap(),tracked=new Set()
const screen=$('analysis'),ctx=screen.getContext('2d')
let start=-Infinity
export const uniforms={
 scan:{value:0},reach:{value:0},thermal:{value:mask.texture},depthFrame:{value:null},
 unproject:{value:new T.Matrix4()},source:{value:origin}
}
export const pulseShader=`
 uniform float scan,reach;
 uniform vec3 source;
 uniform mat4 unproject;
 uniform sampler2D thermal,depthFrame;
 vec3 analyse(vec3 col,vec2 uv){
 float gray=dot(col,vec3(.26,.63,.11));
 float lines=.93+.07*cos(gl_FragCoord.y*2.);
 vec3 vision=mix(col,vec3(gray*1.35+.013,gray*.21,gray*.13),.79)*lines;
 if(reach<31.){
 float z=texture2D(depthFrame,uv).x;
 vec4 p=unproject*vec4(uv*2.-1.,z*2.-1.,1.);
 float front=length(p.xyz/p.w-source)-reach;
 vision+=vec3(1.,.116,.046)*(1.-smoothstep(.0,.65,abs(front)))*.79;
 vision+=vec3(.24,.018,.01)*exp(-abs(front)*.48);
 }
 vec2 stepUV=1.35/vec2(textureSize(thermal,0));
 float m=texture2D(thermal,uv).r;
 float edge=0.;
 for(int i=0;i<4;i++){
 vec2 offset=i<2?vec2(stepUV.x,0.):vec2(0.,stepUV.y);
 edge=max(edge,abs(texture2D(thermal,uv+offset*(i%2==0?1.:-1.)).r-m));
 }
 vision+=m*vec3(.44,.028,.016)*lines+edge*vec3(1.,.32,.15);
 return mix(col,vision,scan);
 }`

export function resetPulse(){
 tracked.clear();start=-Infinity;uniforms.scan.value=0
 screen.hidden=$('intel').hidden=true
}
export function emit(time,cam){
 if(time-start<cycle)return false
 start=time;tracked.clear();cam.getWorldPosition(origin)
 return true
}
// Share geometry and live joint transforms. Only the isolated mask ignores cover.
function trace(enemy){
 if(!copies.has(enemy)){
 const group=new T.Group()
 enemy.g.traverse(m=>{
 if(!m.isMesh||m.material.transparent)return
 const copy=m.isSkinnedMesh?new T.SkinnedMesh(m.geometry,ink):new T.Mesh(m.geometry,ink)
 if(m.isSkinnedMesh){copy.bind(m.skeleton,m.bindMatrix);copy.bindMatrixInverse=m.bindMatrixInverse;copy.frustumCulled=false}
 copy.matrixAutoUpdate=copy.matrixWorldAutoUpdate=false
 copy.matrixWorld=m.matrixWorld
 group.add(copy)
 })
 copies.set(enemy,group)
 }
 silhouettes.add(copies.get(enemy))
}
// Invert the bodycam lens distortion used in the post process.
function project(v,cam,w,h){
 v.applyMatrix4(cam.matrixWorldInverse)
 const behind=v.z>=0
 if(behind)return [v.x>=0?w+1:-1,h/2]
 v.applyMatrix4(cam.projectionMatrix)
 const r=v.x*v.x+v.y*v.y
 let k=1
 for(let i=0;i<5;i++)k-=(k*(.822+.116*k*k*r)-1)/(.822+.348*k*k*r)
 return [(1+v.x*k)*w/2,(1-v.y*k)*h/2]
}
function mark(t,lock,w,h){
 const {x,y,half,height,color}=t
 ctx.strokeStyle=ctx.fillStyle=lock?'#fff4d9':color
 ctx.lineWidth=lock?2:1.3
 ctx.beginPath()
 if(t.off){
 const side=x<w/2?1:-1,u=Math.min(w-12,Math.max(12,x)),v=Math.min(h*.77,Math.max(h*.23,y))
 ctx.moveTo(u,v);ctx.lineTo(u+side*8,v-6);ctx.lineTo(u+side*8,v+6);ctx.fill()
 return
 }
 const len=Math.min(13,half*.6)
 for(let s of [-1,1])for(let j of [-1,1]){
 const a=x+s*half,b=y+j*height
 ctx.moveTo(a-s*len,b);ctx.lineTo(a,b);ctx.lineTo(a,b-j*len)
 }
 ctx.stroke()
 if(lock){
 ctx.textAlign='center'
 ctx.font='bold 12px monospace'
 ctx.fillText(t.id+' / '+t.dist.toFixed(1)+' M',x,Math.max(h*.18,y-height-9))
 }
 const hp=t.e.hp,max=t.e.max||(t.e.drone?2:3)
 ctx.fillStyle=color
 for(let i=0;i<max;i++){
 ctx.globalAlpha=i<hp?1:.26
 ctx.fillRect(x-half+i*half*2/max,y+height+5,half*2/max-2,3)
 }
 ctx.globalAlpha=1
}
function radar(targets,cam,w,h,age){
 if(w<530||h<350)return
 const r=Math.min(76,h*.097,w*.078)
 const forward=cam.getWorldDirection(new T.Vector3())
 const bearing=Math.atan2(forward.x,-forward.z)
 const point=v=>{
 const dx=v.x-cam.position.x,dz=v.z-cam.position.z
 return [dx*Math.cos(bearing)+dz*Math.sin(bearing),dz*Math.cos(bearing)-dx*Math.sin(bearing)]
 }
 ctx.save()
 // On glass the right edge belongs to the thumb
 const glass=matchMedia('(pointer:coarse)').matches
 ctx.translate(glass&&h<=560?w*.62:w*.964-r-(glass?140:0),glass&&h<=560?h*.36+r:h*.19+r)
 const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI)}
 ctx.lineWidth=1
 circle(0,0,r);ctx.fillStyle='#140507bd';ctx.fill()
 ctx.strokeStyle='#ff766baa';ctx.stroke();ctx.clip()
 ctx.strokeStyle='#ff887757'
 circle(0,0,r*.5);ctx.stroke()
 ctx.fillStyle='#ff786128'
 ctx.beginPath();ctx.moveTo(0,0)
 const halfFov=Math.atan(cam.aspect*Math.tan(cam.fov*Math.PI/360))
 ctx.arc(0,0,r,-Math.PI/2-halfFov,-Math.PI/2+halfFov)
 ctx.closePath();ctx.fill()
 if(age*speed<range){
 const [a,b]=point(origin)
 circle(a*r/range,b*r/range,r*age*speed/range);ctx.strokeStyle='#ff6246';ctx.stroke()
 }
 for(const t of targets){
 const [a,b]=point(t.e.p),k=r/Math.max(range,Math.hypot(a,b)+2)
 const x=a*k,y=b*k
 ctx.fillStyle=t.color
 if(t.e.drone){circle(x,y,3);ctx.fill()}
 else ctx.fillRect(x-3,y-3,6,6)
 if(t===targets[0]){circle(x,y,6);ctx.strokeStyle='#fff';ctx.stroke()}
 }
 ctx.fillStyle='white';ctx.beginPath();ctx.moveTo(0,-5);ctx.lineTo(3,3);ctx.lineTo(-3,3);ctx.fill()
 ctx.restore()
}
export function analyse(renderer,cam,rt,enemies,time,pad,slowLeft=0){
 const age=time-start,active=age<duration
 tile('scan',pad.using?'↑':matchMedia('(pointer:coarse)').matches?'':tag('pulse'),'Pulse',{value:age<cycle?Math.ceil(cycle-age)+'s':'',meter:Math.min(1,age/cycle),on:active,off:!active&&age<cycle})
 screen.hidden=$('intel').hidden=!active
 uniforms.scan.value=active?Math.min(1,(duration-age)*3):0
 if(!active)return
 const w=innerWidth,h=innerHeight
 if(screen.width!==w||screen.height!==h){screen.width=w;screen.height=h}
 ctx.clearRect(0,0,w,h)
 ctx.shadowColor='#160000';ctx.shadowBlur=4
 uniforms.reach.value=age*speed
 uniforms.depthFrame.value=rt.depthTexture
 uniforms.unproject.value.multiplyMatrices(cam.matrixWorld,cam.projectionMatrixInverse)
 mask.setSize(Math.ceil(rt.width*.7),Math.ceil(rt.height*.7))
 silhouettes.clear()
 const targets=[]
 for(const [i,e] of enemies.entries()){
 if(!e.hp)continue
 const center=e.g.getWorldPosition(new T.Vector3())
 if(!e.drone&&!e.turret)center.y+=e.walker?2.5:.93
 if(age<=range/speed+.09&&center.distanceTo(origin)<=Math.min(range,age*speed))tracked.add(e)
 if(!tracked.has(e))continue
 trace(e)
 const dist=e.p.distanceTo(cam.position)
 const [x,y]=project(center.clone(),cam,w,h)
 const off=x<8||x>w-8||y<8||y>h-8
 const size=Math.min(h*.33,Math.max(11,Math.abs(y-project(center.add(new T.Vector3(0,1,0)),cam,w,h)[1])))
 const danger=e.g.visible&&e.alert
 const threat=danger?(e.timer+Math.max(0,e.flinch)<.86?'IMMINENT':'HIGH'):(dist>(e.drone?13:16)?'OUT OF RANGE':'OBSTRUCTED')
 const color=danger?'#ff5038':'#ffca60'
 const id=(e.turret?'T':e.android?'R':e.drone?'D':'S')+String(i+1).padStart(2,'0')
 targets.push({x,y,off,e,id,dist,danger,threat,color,half:Math.max(10,size*(e.drone||e.turret?.87:.43)),height:Math.max(9,size*(e.drone||e.turret?.36:1.06)),rank:off?w+h+dist:Math.hypot(x-w/2,y-h/2)})
 }
 renderer.setRenderTarget(mask);renderer.render(silhouettes,cam)
 targets.sort((a,b)=>a.rank-b.rank)
 const focus=targets[0]
 for(const t of targets)mark(t,t===focus,w,h)
 radar(targets,cam,w,h,age)
 const sweeping=age*speed<range
 const intel=$('intel')
 intel.style.borderColor=focus?.color||'#ff4631'
 const title=(sweeping?'SWEEP  '+Math.round(age*speed)+' M':'TRACKING  '+targets.length)+'   //   '+Math.ceil(duration-age)+'s'
 $('feed').textContent=title
 $('stats').hidden=!focus
 $('unit').textContent=focus?focus.id+'  '+(focus.e.name&&focus.e.boss?focus.e.name:focus.e.turret?'CAMERA TURRET':focus.e.android?'COMBAT ANDROID':focus.e.drone?'SENTINEL':focus.e.look?'SOLDIER':'MERCENARY'):(sweeping?'Scanning…':'No contacts')
 if(!focus)return
 const {e,dist,danger,threat,color}=focus
 $('risk').style.color=color
 $('risk').textContent='THREAT  /  '+threat
 $('readings').textContent='HP '+e.hp+'/'+(e.max||(e.drone?2:3))+'   DMG '+(e.power||(e.drone?6:9))+'   '+dist.toFixed(1)+' M'
 const remaining=Math.max(0,e.timer)+Math.max(0,e.flinch)
 const seconds=remaining+3*Math.min(remaining,slowLeft*.25)
 $('status').textContent=focus.off?'TURN TO TARGET':danger?'FIRE IN  '+seconds.toFixed(1)+' s':'NO FIRING LINE'
}
