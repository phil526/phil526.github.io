import {operator} from './motion'
import {district} from './district'
import {dressRig} from './detail'
import {searchlight} from './searchlight'
import {soldier,posts,animate} from './soldier'
import {pad,poll} from './controller'
import './style.css'
import * as T from 'three'
import {scene,chip,build,V,box,walls,glow} from './city'
const $=id=>document.getElementById(id)
const rain=$('rain'),ctx=rain.getContext('2d')
let surroundings,pose,cityLife,displayCharge,sweep,renderer,cam,rt,post,quad,rig,flash,worldRain
let active=false,paused=false,life,charge,loading,damage,elapsed,yaw,pitch,kick,cool,score,firing,zoom,hit
let keys={},joy=[0,0],muted=false,audio,gain
const enemies=[],ray=new T.Ray(),temp=new V()
const drops=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()])
function resize(){
 rain.width=innerWidth;rain.height=innerHeight
 if(!renderer)return
 const ratio=Math.min(1,1440/innerWidth)
 renderer.setSize(innerWidth,innerHeight);rt.setSize(innerWidth*ratio,innerHeight*ratio)
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
}
onresize=resize;resize()
function soundInit(){
 if(!audio){
 audio=new AudioContext();gain=audio.createGain();gain.connect(audio.destination)
 const src=audio.createBufferSource(),buf=audio.createBuffer(1,audio.sampleRate*3,audio.sampleRate)
 let last=0
 const channel=buf.getChannelData(0)
 for(let i=0;i<channel.length;i++)channel[i]=last=last*.89+(Math.random()-.5)*.056
 src.buffer=buf;src.loop=true;src.connect(gain);src.start()
 }
 audio.resume();gain.gain.value=muted?0:$('volume').value/10
}
function beep(f,end,d=.12,type='sine'){
 if(!audio)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 o.connect(g);g.connect(gain);g.gain.value=.19;g.gain.exponentialRampToValueAtTime(.001,t+d)
 o.start();o.stop(t+d)
}
$('sound').onclick=()=>{
 muted=!muted;soundInit()
 $('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')
}
$('volume').oninput=soundInit
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').title='Fullscreen unavailable in this browser'}}
$('info').innerHTML=['Move|W A S D','Sprint|Shift','Look|Mouse / arrows','Fire|Left click / Space','Focus|Right click','Recharge|R','Take chip|E','Pause|Esc / P'].map(x=>'<label>'+x.replace('|','<span>')+'</span></label>').join('')+(matchMedia('(pointer:coarse)').matches?'Drag left pad to move. Swipe to look. Hold ◎ to fire.':'')
function panel(which){
 $('panel').hidden=!which;$('home').hidden=!!which
 $('info').hidden=which!=='Controls';$('prefs').hidden=which!=='Settings'
 document.querySelector('h2').textContent=which||''
}
$('controls').onclick=()=>panel('Controls');$('settings').onclick=()=>panel('Settings');$('back').onclick=()=>panel()
function init(){
 renderer=new T.WebGLRenderer({antialias:false})
 document.body.prepend(renderer.domElement)
 cam=new T.PerspectiveCamera(77,1,.025,180);scene.add(cam)
 rt=new T.WebGLRenderTarget(1,1)
 post=new T.Scene()
 quad=new T.ShaderMaterial({
 uniforms:{frame:{value:rt.texture},time:{value:0},damage:{value:0}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D frame;uniform float time,damage;varying vec2 v;
 void main(){
 vec2 q=v*2.-1.;float r=dot(q,q);
 vec2 uv=.5+q*(.411+.058*r);
 vec2 d=q*r*.0016;
 vec3 col=vec3(texture2D(frame,uv+d).r,texture2D(frame,uv).g,texture2D(frame,uv-d).b);
 vec3 bloom=vec3(0.);
 for(int i=0;i<12;i++){
 float a=float(i)*2.4;
 bloom+=max(texture2D(frame,uv+vec2(cos(a),sin(a))*float(i)*.002).rgb-.48,0.);
 }
 col=pow(col+bloom*.11,vec3(1.12))*1.23;
 col+=vec3(.8,.018,.003)*damage*r;
 col*=1.-.98*smoothstep(.53,1.68,r);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.233))+time)*4559.)-.5)*.056;
 }`})
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),quad))
 post.children[0].frustumCulled=false
 surroundings=build();cityLife=district();sweep=searchlight();resize()
 const vertices=[]
 for(let i=0;i<2300;i++){
 const x=Math.random()*22-11,y=Math.random()*14,z=Math.random()*32-16
 vertices.push(x,y,z,x-.025,y-.28,z)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 worldRain=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xb3e6ff,transparent:true,opacity:.21,depthWrite:false}));scene.add(worldRain)
 rig=new T.Group();cam.add(rig)
 const part=(...a)=>box(rig,...a,...(a.length===7?[false,0]:[]))
 part(0,0,0,.123,.15,.42,0x26323d)
 part(0,.067,0,.13,.055,.36,0x10171c)
 part(0,.024,.19,.14,.155,.065,0x37414a)
 part(0,.04,.225,.104,.071,.012,0x070e14)
 for(let i of [-1,1]){
 for(let j=0;j<6;j++)part(.067*i,.03,.155-j*.014,.008,.063,.006,0x12171a)
 part(i*.059,.057,.225,.014,.094,.01,0x14191e)
 for(let j of [-1,1])part(i*.058,.055+j*.036,.231,.006,.006,.004,0x828683)
 part(i*.053,.102,.172,.028,.024,.058,0x1d262b)
 part(i*.053,.106,.202,.011,.006,.003,0xff4728,true)
 }
 for(let j=0;j<7;j++)part(0,-.012-j*.006,.225,.076,.003,.007,0x14191e)
 part(0,.049,.232,.07,.009,.004,0xe36d42,true)
 for(let i of [-1,1]){
 part(i*.05,.122,-.033,.014,.065,.036,0x121820)
 part(i*.05,.146,-.012,.008,.01,.006,0xff5436,true)
 part(i*.064,0,-.06,.01,.017,.24,0x818386,true)
 }
 part(0,.157,-.033,.11,.012,.036,0x121820)
 for(let i=0;i<9;i++)part(0,.096,i*.016+.005,.12,.009,.009,0x30383a)
 part(0,-.14,.11,.13,.19,.15,0x11171d).rotation.x=-.3
 displayCharge=dressRig(rig);pose=operator(rig,cam)
 flash=glow(rig,0,.012,-.245,.68,.68,0x77ffff)
 const light=new T.PointLight(0xfff3dd,3.2,8);light.position.set(-.28,.34,-.3);cam.add(light)
 posts.forEach((_,i)=>enemies.push(soldier(i)))
}
const homeBrief=$('brief').textContent
let take=false
$('take').onclick=()=>{take=true}
function deploy(controller=false){
 if(active)return
 soundInit();beep(170,540,.32)
 if(!renderer)try{init()}catch(e){console.error(e);$('city').textContent='WebGL 2 required';return}
 if(!paused){
 life=100;charge=18;loading=damage=elapsed=yaw=pitch=kick=cool=score=hit=0
 cam.position.set(0,1.57,118);pitch=.076
 enemies.forEach((e,i)=>{
 e.down=0;e.weight=0;e.phase=i;e.hp=3;e.g.visible=false;e.g.rotation.set(0,0,0);e.body.rotation.set(0,0,0);e.head.visible=true;e.aura.visible=true;e.pulse.visible=false;e.timer=2.2+i%3*.52;e.flinch=0
 e.p.set(posts[i][0],0,posts[i][1])
 })
 }
 take=false;$('take').hidden=true;active=true;paused=false;document.body.className='play';$('hud').hidden=false
 if(!controller&&matchMedia('(pointer:fine)').matches)renderer.domElement.requestPointerLock?.()?.catch(()=>{})
}
$('start').onclick=()=>deploy()
function stop(msg='Paused'){
 if(!active&&!paused)return
 active=false;paused=msg==='Paused';keys={};joy=[0,0];firing=zoom=false
 document.exitPointerLock?.();document.body.className='';$('hud').hidden=true
 $('city').innerHTML='<b></b>'+msg
 $('brief').textContent=msg==='Chip secured'?'K-09 recovered for your buyer. Contract complete.':homeBrief
 $('start').querySelector('strong').textContent=paused?'Resume':'Redeploy';$('quit').hidden=!paused
}
$('quit').onclick=()=>stop('Aborted');$('pause').onclick=()=>stop()
onblur=()=>{if(active)stop()}
document.onpointerlockchange=()=>{if(active&&!document.pointerLockElement)stop()}
function reload(){if(active&&!loading&&charge<18){loading=1.28;beep(220,55,.38)}}
$('reload').onclick=reload
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP'){if(active)stop();else panel();return}
 if(!active){if(e.code==='Enter'&&$('panel').hidden&&document.activeElement!==$('full')&&document.activeElement!==$('sound')&&document.activeElement!==$('settings')&&document.activeElement!==$('controls')&&document.activeElement!==$('quit')){e.preventDefault();deploy()}return}
 keys[e.code]=true;if(e.code==='KeyR')reload()
}
onkeyup=e=>keys[e.code]=false
oncontextmenu=e=>e.preventDefault()
function look(dx,dy){
 const s=.00043*$('speed').value*(zoom?.56:1)
 yaw-=dx*s;pitch=T.MathUtils.clamp(pitch-dy*s,-1.25,1.25)
}
const touches={}
onpointerdown=e=>{
 if(!active||['take','pause','reload'].includes(e.target.id))return
 if(e.pointerType==='touch'){
 touches[e.pointerId]={id:e.target.id,x:e.clientX,y:e.clientY}
 if(e.target.id==='fire')firing=true
 }else{
 if(!document.pointerLockElement)renderer.domElement.requestPointerLock?.()?.catch(()=>{})
 if(e.button===0)firing=true;if(e.button===2)zoom=true
 }
}
onpointermove=e=>{
 if(!active)return
 const t=touches[e.pointerId]
 if(t){
 let x=e.clientX-t.x,y=e.clientY-t.y
 if(t.id==='move')joy=[x/36,y/36]
 else{look(x*2,y*2);t.x=e.clientX;t.y=e.clientY}
 }else if(e.pointerType==='mouse')look(e.movementX,e.movementY)
}
onpointercancel=onpointerup=e=>{
 const t=touches[e.pointerId]
 if(t?.id==='move')joy=[0,0]
 if(t?.id==='fire'||(!t&&e.button===0))firing=false
 if(e.button===2)zoom=false
 delete touches[e.pointerId]
}
function clear(a,b){
 const dist=a.distanceTo(b);ray.set(a,temp.subVectors(b,a).normalize())
 return !walls.some(w=>ray.intersectBox(w,new V())?.distanceTo(a)<dist)
}
function shoot(){
 if(cool>0||loading)return
 if(!charge){reload();return}
 charge--;cool=.135;kick=1;beep(390,38,.2,'triangle');beep(110,25,.22,'sawtooth')
 let target,nearest=100
 const dir=cam.getWorldDirection(new V())
 for(const e of enemies)if(e.hp&&e.g.visible){
 const center=e.p.clone();center.y=1.12
 const dist=center.clone().sub(cam.position).dot(dir)
 if(dist<=0||dist>=nearest)continue
 const point=dir.clone().multiplyScalar(dist).add(cam.position)
 center.y=T.MathUtils.clamp(point.y,.25,1.72)
 if(point.distanceTo(center)<.4+dist*.009&&clear(cam.position,center)){
 nearest=dist;target=e
 }
 }
 if(target){
 hit=.13;target.flinch=.16
 if(--target.hp===0){
 target.down=.001;score++;beep(850,85,.42)

 }
 }
}
function move(p,dx,dz){
 for(const [axis,amount] of [['x',dx],['z',dz]]){
 const old=p[axis];p[axis]+=amount
 if(p.x>7.33||p.x< -14.97||(p.x< -7.33&&!(p.z>=26&&p.z<=34||p.z>=-14&&p.z<=-10||p.x< -9.88&&p.z>=-15.25&&p.z<=33.62))||p.z>123.05||p.z< -41.2||walls.some(w=>w.distanceToPoint(temp.set(p.x,.5,p.z))<.38))p[axis]=old
 }
}
function update(dt){
 elapsed+=dt;cool-=dt;damage=Math.max(0,damage-dt*2);kick=Math.max(0,kick-dt*8);hit-=dt
 if(loading>0&&(loading-=dt)<=0){loading=0;charge=18;beep(550,990)}
 const aiming=zoom||pad.focus
 const sensitivity=dt*.7*$('stickSpeed').value*(aiming?.47:1)
 yaw-=pad.turn*Math.abs(pad.turn)*sensitivity
 pitch=T.MathUtils.clamp(pitch-pad.tilt*Math.abs(pad.tilt)*sensitivity*.78,-1.25,1.25)
 const k=code=>keys[code]?1:0
 look((k('ArrowRight')-k('ArrowLeft'))*dt*800,(k('ArrowDown')-k('ArrowUp'))*dt*600)
 const x=k('KeyD')-k('KeyA')+joy[0]+pad.x,z=k('KeyS')-k('KeyW')+joy[1]+pad.z
 const run=pad.sprint||k('ShiftLeft')||k('ShiftRight'),speed=(run?7:aiming?2.4:4.6)*dt/Math.max(1,Math.hypot(x,z))
 const p=cam.position,shake=$('shake').value/5
 const beforeX=p.x,beforeZ=p.z
 move(p,(x*Math.cos(yaw)+z*Math.sin(yaw))*speed,(z*Math.cos(yaw)-x*Math.sin(yaw))*speed)
 pose({dt,t:elapsed,p,yaw,pitch,aim:aiming,run,advance:Math.hypot(p.x-beforeX,p.z-beforeZ),strafe:x,loading,kick,damage,shake})
 surroundings(elapsed,p)
 flash.visible=kick>.54
 displayCharge(charge,loading>0)
 worldRain.position.set(p.x,Math.floor(elapsed*1.2)*14-elapsed*16.8,Math.max(10,p.z))
 worldRain.visible=p.z>-8
 cityLife(elapsed,p.z);sweep(elapsed,p.z)
 scene.getObjectByName("wetRoad").visible=p.z>-7||Math.cos(yaw)<.8
 scene.fog.color.set(p.z<-6?0x100f12:0x244047)
 chip.position.set(2,1.58+.066*Math.sin(elapsed*2),-39.8)
 chip.rotation.y=elapsed*1.6
 if(pad.fire||firing||keys.Space)shoot()
 if(!active)return
 enemies.forEach((e,i)=>{
 if(!e.hp){
 if(e.down<1)animate(e,dt,0,elapsed)
 return
 }
 const d=p.distanceTo(e.p)
 e.g.visible=d<34&&!(p.z< -17&&e.p.z> -6)&&!(p.z> -6&&e.p.z< -17)
 if(!e.g.visible)return
 const eye=e.p.clone();eye.y=1.61
 const visible=d<16&&clear(eye,p)
 e.alert=visible
 const dx=e.p.x-p.x,dz=e.p.z-p.z,gap=Math.hypot(dx,dz)
 if(gap<1&&gap>.001)move(e.p,dx*(1-gap)/gap,dz*(1-gap)/gap)
 const moving=visible&&(i>=3||e.p.z<posts[i][1]+3)&&d>3.8&&e.flinch<=0
 const lookDir=visible?Math.atan2(p.x-e.p.x,p.z-e.p.z):.31*Math.sin(elapsed*.75+i)
 const delta=lookDir-e.g.rotation.y
 e.g.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*9))
 const oldX=e.p.x,oldZ=e.p.z
 if(moving){
 const pace=1.48*dt/d
 move(e.p,(p.x-e.p.x)*pace,(p.z-e.p.z)*pace)
 }
 animate(e,dt,Math.hypot(e.p.x-oldX,e.p.z-oldZ),elapsed)
 if(visible&&e.flinch<=0){
 e.timer-=dt
 if(e.timer<=0){
 life=Math.max(0,life-9);damage=.88;e.timer=3.45;beep(100,28,.37,'sawtooth')
 }
 }
 })
 if(life<=0){stop('Signal lost');return}
 const near=p.distanceTo(chip.position)<2.35
 $('take').hidden=!near
 $('take').textContent=pad.using?'A / ×   Take chip':matchMedia('(pointer:coarse)').matches?'Take chip':'[E]   Take chip'
 if(near&&(keys.KeyE||pad.take||take)){beep(340,1060,.65);stop('Chip secured');return}
 take=false
 const [tx,tz,label]=p.x< -7.33?(p.z>25&&p.x>-10?[-12.55,30,'Turn into service alley']:p.z> -10?[-12.55,-12,'Service entrance']:[-6,-12,'Enter reception']):p.z>70?[3,68,'Cross the rail underpass']:p.z>36?[0,32,'Approach Sanei Labs']:p.z>-6?[0,-6,'Enter Sanei Labs']:p.z>-16?[4,-16,'Enter Research 02']:p.z>-27?[-3.5,-27,'Find Server Room 03']:p.z>-36?[-3.5,-37,'Reach the core']:[2,-39.8,'Recover K-09']
 const angle=Math.atan2(tx-p.x,p.z-tz)+yaw
 const arrow=Math.cos(angle)>.88?'↑':Math.sin(angle)>0?'→':'←'
 $('goal').textContent=label+'  '+arrow+'  '+Math.ceil(Math.hypot(tx-p.x,tz-p.z))+' m'
 $('hp').textContent='+ '+life
 $('ammo').textContent=loading?'Recharging':charge+' / 18'
 $('hint').textContent=elapsed<5?'BUYER  //  Recover the K-09 microchip from Server Room 03':p.z>26&&p.z<36&&p.x>-7.33?'←  SERVICE ALLEY    /    MAIN GATE  ↑':!charge?'Recharge':''
 $('dot').textContent=hit>0?'✕':''
 quad.uniforms.time.value=elapsed;quad.uniforms.damage.value=damage
 renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(post,cam)
}
let last=performance.now()
function loop(now){
 const dt=Math.max(.0001,Math.min(.08,(now-last)/1000));last=now
 document.querySelector('time').textContent=new Date(active?elapsed*1000:now).toISOString().slice(11,19)
 poll(now,active,()=>stop(),()=>deploy(true),reload)
 if(active)update(dt)
 else{
 ctx.clearRect(0,0,innerWidth,innerHeight)
 ctx.strokeStyle='#c8ebf526';ctx.lineWidth=.7;ctx.beginPath()
 for(let a of drops){
 a[1]=(a[1]+dt*(.5+a[2]))%1
 const y=a[1]*innerHeight,x=a[0]*innerWidth-y*.07
 ctx.moveTo(x,y);ctx.lineTo(x-1,y+16*a[2])
 }
 ctx.stroke()
 }
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
