import {stance,resetStance,body,posture,peek,releaseLean} from './stance'
import {tactics,resetGuard} from './tactics'
import {roadX,waypoint} from './route'
import {reflex,resetReflex,engage,step,launch,incoming} from './reflex'
import {uniforms,pulseShader,resetPulse,emit,analyse} from './pulse'
import {floors,buildFloor,sentinel,fly} from './tower'
import {weapons,armoury,cloak,POUCH} from './arsenal'
import {muster,battle,release,raiseAlarm,noiseAt} from './battle'
import {setupTrails,resetTrails,tickTrails} from './machines'
import {setupGrenades,resetGrenades,tickGrenades,toss,blast,shock,stunned,wave} from './grenades'
import {district} from './district'
import {streetPeople,alarm} from './people'
import {searchlight} from './searchlight'
import {soldier,posts,animate} from './soldier'
import {droneDetail} from './troops'
import {pad,poll,swallowPad} from './controller'
import './style.css'
import * as T from 'three'
import {scene,chip,build,V,box,walls,glow,facadeMat,roadTime} from './city'
import {lensMap,updateLens,wipeLens} from './lens'
import {storm} from './storm'
import {manholes,burn} from './debris'
import * as story from './story'
import {drive,resetDrive,dash,slide,jump,advance} from './drive'
import {shield,resetShield,absorb,tickShield,shieldShader,uniforms as shieldUniforms} from './shield'
import {setupShots,resetShots,fireBolt,strikeAt,tickShots,chip as scrap} from './shots'
import {burst,fail} from './sparks'
import * as S from './sound'
const $=id=>document.getElementById(id)
const rain=$('rain'),ctx=rain.getContext('2d')
let surroundings,crowd,strike,flashV=0,lensAmt=1,arms,cityLife,sweep,renderer,cam,rt,post,quad,rig,flash,worldRain
let active=false,paused=false,life,charge,loading,damage,elapsed,yaw,pitch,kick,cool,score,firing,zoom,hit
let keys={},joy=[0,0],muted=false,audio,gain
const enemies=[],ray=new T.Ray(),temp=new V()
const drops=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()])
// Slower machines draw the scene at a lower resolution, so aiming stays smooth.
let sharp=1,pace=16,settled=0,climbs=3
function keepPace(dt){
 pace+=(dt*1000-pace)*.04;settled+=dt
 if(pace>25&&settled>2&&sharp>.6){sharp=Math.max(.6,sharp*.88);settled=0;resize()}
 else if(pace<12.5&&settled>12&&sharp<1&&climbs){sharp=Math.min(1,sharp/.88);climbs--;settled=0;resize()}
}
function resize(){
 rain.width=innerWidth;rain.height=innerHeight
 if(!renderer)return
 const ratio=Math.min(1,1440/innerWidth)*sharp
 renderer.setSize(innerWidth,innerHeight);rt.setSize(innerWidth*ratio,innerHeight*ratio)
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
}
onresize=resize;resize()
function soundInit(){
 if(!audio){
 audio=new AudioContext();gain=audio.createGain();gain.connect(audio.destination)
 S.startSound(audio,gain,$('music').value/10)
 }
 audio.resume();gain.gain.value=muted?0:$('volume').value/10
 S.setMusic($('music').value/10);if(!active)S.menuAmbience()
}
function thunder(){
 if(!audio||S.thunder())return
 const t=audio.currentTime,len=3.2,buf=audio.createBuffer(1,audio.sampleRate*len,audio.sampleRate),data=buf.getChannelData(0)
 let last=0
 for(let i=0;i<data.length;i++){last=last*.97+(Math.random()-.5)*.3;data[i]=last*(1+Math.sin(i/audio.sampleRate*9)*.4)}
 const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain()
 src.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(120,t+len)
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.1,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+len)
 src.connect(f);f.connect(g);g.connect(gain);src.start(t);src.stop(t+len)
}
function beep(f,end,d=.12,type='sine'){
 if(!audio)return
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,t+d)
 o.connect(g);g.connect(gain);g.gain.value=.19;g.gain.exponentialRampToValueAtTime(.001,t+d)
 o.start();o.stop(t+d)
}
function noise(len,cut,vol,decay){
 if(!audio)return
 const t=audio.currentTime,buf=audio.createBuffer(1,audio.sampleRate*len,audio.sampleRate),d=buf.getChannelData(0)
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/audio.sampleRate*decay)
 const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain()
 src.buffer=buf;f.type='lowpass';f.frequency.value=cut;g.gain.value=vol
 src.connect(f);f.connect(g);g.connect(gain);src.start(t)
}
function storySfx(kind){
 if(kind==='tick')beep(1900,1500,.035,'square')
 else if(kind==='alarm'){for(let i=0;i<4;i++)setTimeout(()=>beep(880,440,.42,'sawtooth'),i*550)}
 else if(kind==='shot'){if(!S.carbine(true))noise(1.4,5200,1.6,7);beep(150,38,.5,'sawtooth')}
 else if(kind==='boom'){thunder()}
}
let charging=0,trigger=false,rush=0,gun=0,swap=0,rack=0,climb=0,cocked=true,stock=[0,0],pouch=[0,0],throwing=0,trap=0,introSeen=false,menuLock=0,inStory=false
$('sound').onclick=()=>{
 muted=!muted;soundInit()
 $('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')
}
$('volume').oninput=soundInit;$('music').oninput=soundInit
{const d=document,el=d.documentElement;if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled))$('full').hidden=true
$('full').onclick=async e=>{e.stopPropagation();try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);else await(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}catch{$('full').title='Fullscreen unavailable in this browser'}}}
$('info').innerHTML=['Move|W A S D','Sprint|Shift','Dash|F','Jump, boost in the air|Space','Look|Mouse / arrows','Fire|Left click','Aim, hold fire to charge|Right click','Swap weapon|1 / 2 / wheel','Frag grenade|G','Shock grenade|H','Cloak on / off|T','Crouch, slide at a run|C','Lean left / right|Hold Z / X','Threat pulse|Q','Bullet time|B','Recharge|R','Lift / chip|E','Wipe lens|V','Pause|Esc / P'].map(x=>'<label>'+x.replace('|','<span>')+'</span></label>').join('')+(matchMedia('(pointer:coarse)').matches?'Drag the left pad to move, all the way to sprint. Swipe to look. Hold ◎ to fire.':'')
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
 rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 post=new T.Scene()
 quad=new T.ShaderMaterial({
 uniforms:{...uniforms,slowMo:{value:0},frame:{value:rt.texture},time:{value:0},damage:{value:0},lens:{value:lensMap},lensAmt:{value:1},flash:{value:0},focus:{value:0},rush:{value:0},aspect:{value:1},cloak:{value:0},wave,...shieldUniforms},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D frame,lens;uniform float time,damage,slowMo,lensAmt,flash,focus,rush,aspect,cloak;uniform vec4 wave;varying vec2 v;
 ${shieldShader}
 ${pulseShader}
 float depthM(vec2 uv){
 return 4.5/(180.-texture2D(depthFrame,uv).x*179.975);
 }
 // Paired samples suppress flat slopes and distant silhouette halos.
 float contact(vec2 uv){
 float z=depthM(uv),occlusion=0.;
 vec2 px=1./vec2(textureSize(depthFrame,0));
 for(int j=0;j<5;j++){
 float a=float(j)*2.4;
 vec2 offset=vec2(cos(a),sin(a))*px*(2.+float(j)*2.1);
 vec2 d=z-vec2(depthM(uv-offset),depthM(uv+offset));
 float edge=(d.x+d.y)/max(.2,z);
 occlusion+=smoothstep(.003,.048,edge)*(1.-smoothstep(.17,.85,max(abs(d.x),abs(d.y))));
 }
 return 1.-occlusion*.081;
 }
 void main(){
 vec2 q=v*2.-1.;float r=dot(q,q);
 vec2 uv=.5+q*(.411+.058*r);
 // Beads of rain on the housing refract the street behind them.
 vec4 L=texture2D(lens,vec2(v.x,1.-v.y));
 float drop=L.a*lensAmt;
 vec2 ln=(L.rg*2.-1.)*drop;
 uv-=ln*vec2(.022,-.032);
 // A blast bends the air as its pressure front passes.
 if(wave.w>.002){
 vec2 w=(q-wave.xy)*vec2(aspect,1.);float far=length(w)+.001;
 uv-=w/far*exp(-pow((far-wave.z)*4.2,2.))*wave.w*.05;
 }
 if(cloak>.002)uv+=cloak*.0035*smoothstep(.35,1.5,r)*vec2(sin(q.y*21.+time*3.),cos(q.x*17.-time*2.6));
 float dist=depthM(uv);
 // Distance haze blur and a shallow focus when aiming; the weapon stays crisp.
 float coc=smoothstep(16.,75.,dist)*1.5+focus*smoothstep(2.5,14.,dist)*1.4;
 vec3 sharp=texture2D(frame,uv).rgb;
 coc=coc*(1.-.85*smoothstep(.75,1.,max(sharp.r,max(sharp.g,sharp.b))))+drop*.9;
 vec2 d=q*r*.0016;
 vec3 col=vec3(textureLod(frame,uv+d,coc).r,textureLod(frame,uv,coc).g,textureLod(frame,uv-d,coc).b);
 // Speed smears the edges of the view; the centre stays sharp.
 float smear=rush*smoothstep(.16,1.35,r);
 if(smear>.004){
 vec3 sum=col;float w=1.;
 for(int i=1;i<=6;i++){float k=float(i)*.0135*smear;float a=1.-float(i)*.11;sum+=textureLod(frame,uv-q*k,smear*1.4).rgb*a;w+=a;}
 col=sum/w;
 }
 vec3 bloom=max(textureLod(frame,uv,2.).rgb-.5,0.)*.3+max(textureLod(frame,uv,3.5).rgb-.4,0.)*.6+max(textureLod(frame,uv,5.).rgb-.28,0.)*1.1;
 vec3 haze=textureLod(frame,uv,6.5).rgb;
 col=pow(col*contact(uv)+bloom*.55+haze*.1,vec3(1.12))*1.2;
 col*=1.-drop*smoothstep(.55,.0,L.b)*.75;
 col+=drop*smoothstep(.85,1.,dot(ln/max(drop,.001),vec2(-.55,.83)))*smoothstep(.3,.6,L.b)*.22;
 col+=flash*(vec3(.42,.47,.62)*.22+col*.55);
 if(slowMo>.001){
 float lum=dot(col,vec3(.24,.65,.11));
 col=mix(col,col*vec3(.72,1.,1.13)+vec3(.02,.07,.10)*lum+vec3(.0,.05,.079)*r,slowMo);
 }
 if(cloak>.002){
 float lum=dot(col,vec3(.24,.65,.11));
 col=mix(col,vec3(lum)*vec3(.74,1.,1.12),cloak*(.34+.3*smoothstep(.2,1.4,r)));
 vec4 cell=hexCell(vec2(q.x*aspect,q.y)*9.);vec2 g=abs(cell.xy);
 float line=smoothstep(.4,.5,max(dot(g,vec2(.5,.8660254)),g.x)),seed=fract(sin(dot(cell.zw,vec2(12.98,78.23)))*4375.5);
 col+=cloak*vec3(.04,.26,.33)*smoothstep(.55,1.55,r)*(line*(.35+.65*sin(time*1.7+seed*6.3)*sin(time*1.7+seed*6.3))+.12);
 }
 if(scan>0.)col=analyse(col,uv);
 col+=shieldGlow(q,aspect,r);
 col+=vec3(.7,.018,.003)*damage*smoothstep(.35,1.5,r);
 col*=1.-.98*smoothstep(.53,1.68,r);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.233))+time)*4559.)-.5)*.056;
 }`})
 post.add(new T.Mesh(new T.PlaneGeometry(2,2),quad))
 post.children[0].frustumCulled=false
 surroundings=build();cityLife=district();crowd=streetPeople();sweep=searchlight();strike=storm(scene,manholes,thunder);resize()
 const vertices=[]
 for(let i=0;i<2300;i++){
 const x=Math.random()*22-11,y=Math.random()*14,z=Math.random()*32-16
 vertices.push(x,y,z,x-.025,y-.28,z)
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 worldRain=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xb3e6ff,transparent:true,opacity:.21,depthWrite:false}));scene.add(worldRain)
 setupShots(cam)
 setupTrails();setupGrenades()
 arms=armoury(cam,renderer);rig=arms.rig
 flash=glow(rig,0,0,0,.5,.5,0xffc27a)
 const light=new T.PointLight(0xdfe9ff,3,8);light.position.set(-.55,.95,.25);cam.add(light)
 posts.forEach((_,i)=>guards.push(soldier(i)))
 for(let i=0;i<6;i++){const b=sentinel();droneDetail(b.g);bots.push(b)}
 levels.push({world:scene,root:scene,walls,update(){}})

}
const homeBrief=$('brief').textContent
let take=false
$('take').onclick=()=>{take=true}
const levels=[],guards=[],bots=[]
let floor=0,level,ride=0,arrival=0
function enter(n){
 resetStance();resetDrive();resetPulse();resetReflex();S.resetDrones()
 floor=n
 level=levels[n]??(levels[n]=buildFloor(n))
 const data=floors[n],locations=posts
 arms.light(n&&n<5?2.6:1.6)
 level.root.add(cam);resetShots(level.root);resetTrails(level.root);resetGrenades(level.root);charging=climb=throwing=0
 pouch=[POUCH,POUCH]
 cam.position.set(0,1.57,n?26:118)
 yaw=0;pitch=n?.012:.076
 chip.visible=n===5
 if(chip.visible)level.root.add(chip)
 enemies.length=0
 if(n){
 level.reset()
 level.broken=pane=>{S.at('glass',cam.position,yaw,pane,.8);const c=level.cabinets.find(c=>c.box===pane.box);if(c?.unit)release(c.unit,field())}
 for(const e of guards)e.g.visible=false
 muster(data,level,bots,enemies)
 life=Math.min(100,life+30);stock=weapons.map(w=>w.max);charge=stock[gun];arrival=2.7
 }else{
 arrival=0
 guards.forEach((e,index)=>{
 const i=index
 e.g.visible=false
 if(i>=locations.length)return
 level.root.add(e.g)
 resetGuard(e,i)
 e.down=0;e.weight=0;e.lean=0;e.duck=0;e.burst=0;e.slot=i;e.seed=i*2.17;e.alert=false;e.phase=i;e.hp=3;e.g.rotation.set(0,0,0)
 e.body.rotation.set(0,0,0);e.head.visible=true;e.aura.visible=true;e.pulse.visible=false
 e.timer=2.3+i%3*.56;e.flinch=0;e.stun=0;e.power=9;e.strike=0
 e.p.set(locations[i][0],0,locations[i][1])
 enemies.push(e)
 })
 bots.forEach((e,i)=>{
 e.patrol=i>=2;e.stun=0;e.power=6
 level.root.add(e.g)
 e.hp=2;e.down=0;e.phase=2.5*i;e.timer=e.patrol?1.8+.27*(i%3):3.35+i*.84;e.flinch=0;e.g.visible=false
 e.bank=0;e.origin=data.bots[i]
 e.p.set(e.origin[0]+roadX(e.origin[1]),2.32,e.origin[1])
 enemies.push(e)
 })
 }
 loading=damage=kick=cool=hit=0
 take=false;trap=0;$('alarm').hidden=true
 $('take').hidden=true
}
let bound=1
function ascend(to=floor+1,way='ASCENDING'){
 ride=1.22;bound=to
 $('ride').hidden=false
 $('ride').innerHTML='<span>SANEI &nbsp; / &nbsp; '+way+'</span><strong>0'+to+'F</strong><span>'+floors[to].name+'</span>'
 $('take').hidden=true
 firing=false;zoom=false;$('sight').setAttribute('aria-pressed',false)
 beep(230,630,.45)
}
// The street is set up behind the film, so the last frame gives way to it.
function stage(){
 if(!renderer)init()
 life=100;resetShield();gun=swap=0;arms.show(0);stock=weapons.map(w=>w.max);charge=stock[0];cloak.on=false
 loading=damage=elapsed=yaw=pitch=kick=cool=score=hit=0
 ride=0;$('ride').hidden=true;enter(0);rack=RACK;cocked=false;staged=true
}
const RACK=2.1
let staged=false
function deploy(controller=false,skipIntro=false){
 if(active||story.playing()||performance.now()<menuLock)return
 soundInit();beep(170,540,.32)
 if(!paused&&!skipIntro&&!introSeen){
 introSeen=true
 if(!controller&&matchMedia('(pointer:fine)').matches)document.body.requestPointerLock?.()?.catch(()=>{})
 story.play('intro',{sfx:storySfx,volume:muted?0:$('volume').value/10,ready:()=>{try{stage();update(.001)}catch(e){console.error(e)}},done:()=>deploy(controller||pad.using,true)})
 return
 }
 if(!renderer)try{init()}catch(e){console.error(e);$('city').textContent='WebGL 2 required';return}
 if(!paused){
 S.restartMusic()
 if(!staged)stage()
 staged=false
 }
 take=false;$('take').hidden=true;active=true;paused=false;document.body.className='play';$('hud').hidden=false
 if(!controller&&!document.pointerLockElement&&matchMedia('(pointer:fine)').matches)document.body.requestPointerLock?.()?.catch(()=>{})
}
$('start').onclick=()=>deploy()
// Arcade builds get a way home; the Claude link does not.
if(['phil526.github.io','trocaderoarcade.com','www.trocaderoarcade.com'].includes(location.hostname)||/[?&]arcade\b/.test(location.search)){$('arcade').hidden=false;$('arcade').onclick=()=>{beep(300,160,.2);setTimeout(()=>location.href='https://phil526.github.io/',200)}}
if(/[?&]debug\b/.test(location.search))window.__nf={get enemies(){return enemies},teleport(x,z,y=0,pt=0){cam.position.x=x;cam.position.z=z;yaw=y;pitch=pt},get floor(){return floor},enter:n=>enter(n),get info(){return {...renderer.info.render,lights:(()=>{let n=0;scene.traverse(o=>{if(o.isLight)n++});return n})(),geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures}},get flash(){return flashV},get sharp(){return sharp},get cam(){return cam},get state(){return {life,shield:shield.value,charge,gun,pouch,cloak:cloak.on,elapsed,active,drive:{...drive},level}},tick:(dt,n=1,draw=true)=>{for(let i=0;i<n;i++){blind=!draw||i<n-1;update(dt)}blind=false},freeze(v){frozen=v},set gunIn(v){gun=v;arms.show(v);charge=weapons[v].max},get rig(){return rig},sees:e=>clear(cam.position,new V(e.p.x,e.drone||e.turret?e.p.y:1.2-(e.duck||0),e.p.z)),do:{reload,shoot:()=>shoot(),heavy:()=>shoot(true),lob:k=>lob(k),swap:()=>swapGun(),cloak:toggleCloak,dash:doDash,jump:doJump,aim:v=>{zoom=v},fire:v=>{firing=v},hurt:(e,n)=>hurt(e,n),wound:n=>wound(n,new V(cam.position.x+3,1,cam.position.z)),rounds:n=>{charge=n},keys:k=>{keys=k}},get scene(){return scene}}
function stop(msg='Paused'){
 if(!active&&!paused)return
 releaseLean();active=false;paused=msg==='Paused';keys={};joy=[0,0];firing=zoom=false;$('sight').setAttribute('aria-pressed',false)
 S.quietDrones();S.menuAmbience()
 document.exitPointerLock?.();document.body.className='';$('hud').hidden=true
 $('city').innerHTML='<b></b>'+msg
 $('brief').textContent=msg==='Prelude complete'?'The chip was bait. Fifty years later, in a military lab, he wakes. To be continued.':homeBrief
 $('start').querySelector('strong').textContent=paused?'Resume':'Redeploy';$('quit').hidden=!paused
}
$('quit').onclick=()=>stop('Aborted');$('pause').onclick=()=>stop()
onblur=()=>{if(active)stop()}
document.onpointerlockchange=()=>{if(active&&!document.pointerLockElement)stop()}
function slow(){
 if(active&&!ride&&engage())beep(560,48,.65,'triangle')
}
$('slow').onclick=slow
const heading=()=>{const k=c=>keys[c]?1:0,x=k('KeyD')-k('KeyA')+joy[0]+pad.x,z=k('KeyS')-k('KeyW')+joy[1]+pad.z;return [x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw)]}
function doDash(){
 if(!active||ride||trap)return
 if(dash(...heading(),yaw)){S.dash?.()||(noise(.24,2600,.5,1.4),beep(190,820,.17,'sawtooth'))}
}
function doJump(){
 if(!active||ride||trap)return
 const n=jump(yaw)
 if(n===1)noise(.09,700,.28,2)
 else if(n===2){noise(.3,1900,.5,1.6);beep(140,520,.24,'sawtooth')}
}
function crouch(action){
 if(action===0&&slide()){noise(.5,900,.42,1.2);return}
 stance(action)
}
$('leap').onclick=doJump;$('burst').onclick=doDash
function pulse(){
 if(active&&!ride&&emit(elapsed,cam))beep(1280,90,.52,'sine')
}
$('scan').onclick=pulse
function reload(){if(active&&!loading&&!swap&&!rack&&!throwing&&charge<weapons[gun].max)loading=weapons[gun].load}
$('reload').onclick=reload
function swapGun(to=1-gun){
 if(!active||swap||rack||throwing||to===gun)return
 swap=.44;loading=charging=0;zoom=false;$('sight').setAttribute('aria-pressed',false);beep(300,620,.1,'triangle')
}
function toggleCloak(){
 if(!active||trap)return
 cloak.on=!cloak.on;S.cloak(cloak.on);$('cloak').setAttribute('aria-pressed',cloak.on)
}
const aimed=new V(),THROW=.62,LETGO=.27
let holding=0
function lob(kind){
 if(!active||ride||trap||rack||swap||throwing)return
 if(!pouch[kind]){S.dry();return}
 pouch[kind]--;throwing=THROW;loading=charging=0;holding=kind
}
function letGo(){
 noise(.16,1800,.3,2);cam.getWorldDirection(aimed)
 toss(cam.position.clone().addScaledVector(aimed,.45).add(temp.set(-.22*Math.cos(yaw),-.12,.22*Math.sin(yaw))),aimed,temp.set(drive.vx*.5,0,drive.vz*.5),holding===1)
}
$('swap').onclick=()=>swapGun();$('cloak').onclick=toggleCloak;$('frag').onclick=()=>lob(0);$('shock').onclick=()=>lob(1)
onwheel=e=>{if(active&&Math.abs(e.deltaY)>4)swapGun()}
$('sight').onclick=()=>{if(active){zoom=!zoom;$('sight').setAttribute('aria-pressed',zoom)}}
onkeydown=e=>{
 if(e.repeat)return
 if(e.code==='Escape'||e.code==='KeyP'){if(active)stop();else panel();return}
 if(!active){if(e.code==='Enter'&&$('panel').hidden&&document.activeElement!==$('full')&&document.activeElement!==$('sound')&&document.activeElement!==$('settings')&&document.activeElement!==$('controls')&&document.activeElement!==$('quit')){e.preventDefault();deploy()}return}
 if(e.code==='KeyC'&&!ride)crouch(0)
 if(e.code==='KeyF')doDash()
 if(e.code==='KeyT')toggleCloak()
 if(e.code==='KeyG')lob(0)
 if(e.code==='KeyH')lob(1)
 if(e.code==='Digit1')swapGun(0)
 if(e.code==='Digit2')swapGun(1)
 if(e.code==='Space'){e.preventDefault();doJump()}
 if(e.code==='KeyZ'||e.code==='KeyX')releaseLean()
 if(e.code==='KeyB')slow()
 if(e.code==='KeyV')wipeLens()
 if(e.code==='KeyQ')pulse()
 keys[e.code]=true;if(e.code==='KeyR')reload()
}
onkeyup=e=>keys[e.code]=false
oncontextmenu=e=>e.preventDefault()
function look(dx,dy){
 const s=.00043*$('speed').value*(zoom?.56:1)
 yaw-=dx*s;pitch=T.MathUtils.clamp(pitch-dy*s,-1.25,1.25)
}
for(const [id,action] of [['duck',0],['leftLean',-1],['rightLean',1]]){
 $(id).onclick=()=>{if(active&&!ride)crouch(action)}
}
const touches={}
onpointerdown=e=>{
 if(!active||['take','pause','reload','scan','slow','duck','leftLean','rightLean','sight','leap','burst','swap','cloak','frag','shock'].includes(e.target.id))return
 if(e.pointerType==='touch'){
 touches[e.pointerId]={id:e.target.id,x:e.clientX,y:e.clientY}
 if(e.target.id==='fire')firing=true
 }else{
 if(!document.pointerLockElement)document.body.requestPointerLock?.()?.catch(()=>{})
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
const struck=new V()
function clear(a,b){
 const dist=a.distanceTo(b);ray.set(a,temp.subVectors(b,a).normalize())
 return !level.walls.some(w=>!w.glass&&ray.intersectBox(w,struck)&&struck.distanceTo(a)<dist)
}
// Hip fire is automatic. Down the sight each pull fires one bolt, and holding
// it charges a heavy bolt that goes through everything in line.
function trigger_(){
 const down=(pad.fire||firing)&&!swap&&!rack&&!throwing,aiming=zoom||pad.focus
 if(!down){charging=0;trigger=false;return}
 if(gun){charging=0;if(!trigger){trigger=true;shoot()}return}
 if(!aiming){charging=0;trigger=true;shoot();return}
 if(!trigger){trigger=true;shoot();return}
 if(loading||cool>0)return
 if(charge<4){shoot();return}
 if(!charging)beep(120,900,.62,'sine')
 charging+=frameTime/.62
 if(charging>=1){charging=0;shoot(true)}
}
let frameTime=0,blind=false // blind: the debug stepper skips drawing
function hurt(e,amount){
 if(!e.hp)return
 if(e.dormant)release(e,field())
 e.flinch=.16
 if(e.memory!==undefined)e.memory=Math.max(e.memory,6)
 e.hp=Math.max(0,e.hp-amount)
 const flyer=e.drone||e.turret,middle=()=>e.g.visible||e.down<2?new V(e.p.x,flyer?e.p.y:Math.max(.35,1.15-e.down*1.1),e.p.z):null
 if(e.hp){
 ;(flyer?S.droneHit:S.robotHit)(cam.position,yaw,e.p)
 if(e.hp<2)fail(middle,.5)
 return
 }
 ;(flyer?S.droneDie:S.robotDie)(cam.position,yaw,e.p);fail(middle,e.drone?2.2:1.6)
 e.down=.001;score++;beep(850,85,.42)
 if(e.turret){e.beam.visible=e.aura.visible=e.spot.visible=e.pulse.visible=false;burst(e.p,up,34,4.4);scrap(e.p,up,12)}
 if(e.android){burst(temp.set(e.p.x,1.3,e.p.z).clone(),up,22,3.6,0x7fdcff);scrap(temp,up,7)}
}
const up=new V(0,1,0),muzzleAt=new V()
// Everything the squads, robots and grenades need to know about the scene.
function field(){
 return {level,enemies,clear,move,hidden:cloak.on,time:reflex.clock,floorAt,
 reach:(from,dir)=>strikeAt(from,dir,level.walls,0).distance,
 sound:(key,at,gain)=>S.at(key,cam.position,yaw,at,gain),
 klaxon:()=>{for(let i=0;i<3;i++)setTimeout(()=>beep(760,430,.36,'sawtooth'),i*460)},
 hum:(e,dt,on)=>S.droneNoise(e,cam.position,yaw,dt,on),
 crash:e=>{S.droneCrash(cam.position,yaw,e.p);burst(e.p,up,20,3)},
 fire:(e,spread)=>{launch(level.root,e,cam.position,spread);S.enemyShot(!!(e.drone||e.turret||e.android),cam.position,yaw,e.p,true)||beep(100,28,.3,'sawtooth')},
 slam:e=>{wound(22,e.p);kick=Math.max(kick,1.2);noise(.3,700,.9,2)}}
}
// Damage from somewhere: the shield takes it first.
function wound(amount,from){
 const side=Math.atan2(from.x-cam.position.x,-(from.z-cam.position.z))+yaw
 const [through,broke]=absorb(amount,side)
 if(broke)S.shieldBreak()||noise(.5,4200,.7,2.4)
 else if(!through)noise(.12,3000,.3,3)
 if(through){life=Math.max(0,life-Math.ceil(through));damage=through>=9?.88:.63}
}
function detonate(g){
 const at=g.position.clone(),far=at.distanceTo(cam.position),ctx=field()
 if(g.shock){
 const hit=enemies.filter(e=>e.hp&&e.g.visible&&Math.hypot(e.p.x-at.x,e.p.z-at.z)<8.5)
 shock(at,hit);S.at('shock',cam.position,yaw,at,1.1,.03)
 // The charge burns out every machine in reach and leaves people twitching.
 for(const e of hit){stunned(e);if(e.drone||e.turret||e.android)hurt(e,99);else{e.stun=3.6;hurt(e,1)}}
 }else{
 blast(at);S.at('frag',cam.position,yaw,at,1.25,.025);level.glass?.blast(at,6.4)
 for(const e of enemies){
 if(!e.hp||!e.g.visible)continue
 const c=temp.copy(e.p).clone();if(!e.drone&&!e.turret)c.y=1
 const d=c.distanceTo(at)
 if(d<6.6&&(d<2.2||clear(c,at.clone().setY(at.y+.5))))hurt(e,Math.ceil(7*(1-d/7.4)))
 }
 if(far<4)wound(Math.round(34*(1-far/4.6)),at)
 kick=Math.max(kick,2.6*Math.max(0,1-far/22))
 }
 if(floor)noiseAt(at,20,ctx);else alarm(at)
}
function shoot(heavy=false){
 if(cool>0||loading)return
 const w=weapons[gun]
 if(!charge){S.dry();reload();return}
 charge-=heavy?4:1;cool=heavy?.42:w.gap;kick=heavy?1.9:w.kick
 if(!floor)alarm(cam.position);else noiseAt(cam.position,13,field())
 if(gun){S.cannon()||noise(.5,1400,1.2,2);beep(120,26,.4,'sawtooth');climb+=.075}
 else if(!S.carbine(floor>0||cam.position.z<-7)){beep(390,38,.2,'triangle');beep(110,25,.22,'sawtooth')}
 if(heavy){noise(.4,1500,.8,1.5);beep(210,32,.5,'sawtooth');climb+=.03}
 const dir=cam.getWorldDirection(new V()),wall=strikeAt(cam.position,dir,level.walls,level.ceiling||0),found=[]
 const wide=heavy?.62:gun?.5:.4
 for(const e of enemies)if(e.hp&&e.g.visible){
 const air=e.drone||e.turret,center=e.p.clone();if(!air)center.y=1.12-e.duck
 const dist=center.clone().sub(cam.position).dot(dir)
 if(dist<=0||dist>=100)continue
 const point=dir.clone().multiplyScalar(dist).add(cam.position)
 if(!air)center.y=T.MathUtils.clamp(point.y,.25,1.72-e.duck)
 if(point.distanceTo(center)<wide+dist*.009&&clear(cam.position,center)&&clear(cam.position,point))found.push({e,dist,point:point.lerp(center,.4).addScaledVector(dir,-.16)})
 }
 found.sort((a,b)=>a.dist-b.dist)
 const through=heavy||gun
 if(!through)found.length=Math.min(1,found.length)
 const last=through?null:found[0],reach=last?last.dist:wall.distance
 level.glass?.shoot(cam.position,dir,reach)
 for(const f of found){
 hit=.13;hurt(f.e,heavy?4:w.damage)
 if(gun&&!f.e.drone&&!f.e.turret)move(f.e.p,dir.x*.7,dir.z*.7)
 }
 const to=last?last.point:dir.clone().multiplyScalar(wall.distance).add(cam.position)
 level.root.worldToLocal(flash.getWorldPosition(muzzleAt))
 fireBolt(muzzleAt,to,last?null:wall.solid?wall.normal:null,!!last,gun?3:heavy?2.6:1,!!gun)
 if(through)for(const f of found)fireBolt(muzzleAt,f.point,null,true,1.4,!!gun)
}
function move(p,dx,dz,flying=false){
 for(const [axis,amount] of [['x',dx],['z',dz]]){
 const old=p[axis];p[axis]+=amount
 if(!canStand(temp.set(p.x,flying?p.y:.5,p.z),flying?.78:.38))p[axis]=old
 }
}
function canStand(p,radius){
 const x=p.x-roadX(p.z)
 const outside=floor?!level.inside(p.x,p.z):
 p.z>123.05||p.z< -41.2||x>(p.z< -6?11.36:7.33)||
 (p.z< -16?x< -11.36:x< -14.97||(x< -7.33&&!(p.z>=26&&p.z<=34||p.z>=-14&&p.z<=-10||x< -9.88&&p.z>=-15.25&&p.z<=33.62)))
 return !outside&&!level.walls.some(w=>w.distanceToPoint(p)<radius)
}
const floorAt=(x,z)=>level.heightAt?.(x,z)??0
function crashThrough(at,dir,reach){if(level.glass?.crash(at,dir,reach))kick=Math.max(kick,1.1)}
function update(dt){
 if(ride>0){
 ride=Math.max(0,ride-dt)
 if(ride>0)return
 enter(bound)
 $('ride').hidden=true
 beep(850,1170,.2)
 }
 arrival=Math.max(0,arrival-dt)
 frameTime=dt;elapsed+=dt;cool-=dt;damage=Math.max(0,damage-dt*2);kick=Math.max(0,kick-dt*8);hit-=dt
 if(throwing){const before=throwing;throwing=Math.max(0,throwing-dt);if(before>LETGO&&throwing<=LETGO)letGo()}
 if(swap){const before=swap;swap=Math.max(0,swap-dt);if(before>.22&&swap<=.22){stock[gun]=charge;gun=1-gun;charge=stock[gun];arms.show(gun)}}
 if(rack){rack=Math.max(0,rack-dt);if(!cocked&&rack<RACK-.12){cocked=true;S.cock()}}
 if(loading>0){
 const w=weapons[gun],before=1-loading/w.load;loading=Math.max(0,loading-dt)
 for(const [at,cue] of w.cues)if(before<at&&1-loading/w.load>=at)S.handle(cue)||beep(420,180,.05)
 if(!loading)charge=w.max
 }
 if(trap>0){
 trap-=dt;keys={};joy=[0,0];firing=zoom=false;pad.x=pad.z=pad.turn=pad.tilt=0;pad.fire=pad.focus=false
 damage=.45+.4*Math.sin(elapsed*9);yaw+=dt*.35*Math.sin(elapsed*1.3)
 if(trap<=0){trap=0;active=false;releaseLean();document.exitPointerLock?.();$('hud').hidden=true
 story.play('ending',{sfx:storySfx,done:()=>{active=true;stop('Prelude complete');$('alarm').hidden=true;menuLock=performance.now()+1500}})}
 }
 const aiming=zoom||pad.focus
 const sensitivity=dt*.7*$('stickSpeed').value*(aiming?.47:1)
 yaw-=pad.turn*Math.abs(pad.turn)*sensitivity
 pitch=T.MathUtils.clamp(pitch-pad.tilt*Math.abs(pad.tilt)*sensitivity*.78,-1.25,1.25)
 const k=code=>keys[code]?1:0
 look((k('ArrowRight')-k('ArrowLeft'))*dt*800,(k('ArrowDown')-k('ArrowUp'))*dt*600)
 const x=k('KeyD')-k('KeyA')+joy[0]+pad.x,z=k('KeyS')-k('KeyW')+joy[1]+pad.z
 if(pad.stance!==undefined)crouch(pad.stance)
 if(pad.dash)doDash()
 if(pad.swap)swapGun()
 if(pad.cloak)toggleCloak()
 if(pad.frag)lob(0)
 if(pad.shock)lob(1)
 const rise=climb*(1-Math.exp(-dt*22));climb-=rise;pitch=Math.min(1.25,pitch+rise)
 if(pad.jump&&$('take').hidden)doJump()
 const stanceNow=posture(keys)
 if(drive.slide>0){stanceNow.low=true;stanceNow.side=0}
 // Pushing the touch pad all the way sprints.
 const run=!stanceNow.low&&!stanceNow.side&&!aiming&&z<.1&&(pad.sprint||k('ShiftLeft')||k('ShiftRight')||Math.hypot(...joy)>1.45)
 const top=run?12:stanceNow.low?3:aiming||stanceNow.side?3.8:7
 const p=body(cam),shake=$('shake').value/5
 const beforeX=p.x,beforeZ=p.z
 advance(dt,p,x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw),top,level.walls,canStand,floorAt,crashThrough)
 const flat=1-Math.abs(swap/.22-1)
 arms.pose({dt,t:elapsed,p,yaw,pitch,aim:aiming,run,advance:Math.hypot(p.x-beforeX,p.z-beforeZ),strafe:x,loading:loading?1-loading/weapons[gun].load:0,kick,damage,shake,drive,charging,gun,stow:swap?flat:0,rack:rack?1-rack/RACK:0,toss:throwing?1-throwing/THROW:0})
 arms.tick(dt,elapsed)
 rush=T.MathUtils.damp(rush,drive.dash>0?1:drive.slide>0?.62:drive.speed>9?.34:0,drive.dash>0?26:7,dt)
 const bodyX=p.x,bodyZ=p.z
 peek(cam,yaw,dt,stanceNow,canStand)
 const deltaWorld=step(dt,pad.using),worldTime=reflex.clock
 if(!floor)surroundings(worldTime,p)
 const outdoors=!floor&&p.z>-7
 lensAmt=updateLens(dt,outdoors?1:0,Math.hypot(p.x-beforeX,p.z-beforeZ)/dt)
 flashV=floor?0:strike(worldTime,dt,p,outdoors)
 S.ambience(outdoors,floor,reflex.mix>.5)
 if(!floor)burn(worldTime,p)
 roadTime.value=worldTime
 const fs=facadeMat.userData.shader;if(fs)fs.uniforms.lightning.value=flashV
 level.update(worldTime,dt)
 flash.visible=kick>.54
 arms.update({rounds:charge,max:weapons[gun].max,loading:loading?1-loading/weapons[gun].load:0,rack:rack?1-rack/RACK:0,toss:throwing?1-throwing/THROW:0,kick,slow:reflex.mix,t:elapsed})
 flash.position.copy(arms.muzzles[gun]);flash.scale.setScalar(gun?1.15:.5)
 if(!floor){
 worldRain.position.set(p.x,Math.floor(worldTime*1.2)*14-worldTime*16.8,Math.max(10,p.z))
 worldRain.visible=p.z>-8
 cityLife(worldTime,p.z);crowd(worldTime,deltaWorld,cam);sweep(worldTime,p.z)
 scene.getObjectByName("wetRoad").visible=p.z>-7||Math.cos(yaw)<.8
 scene.fog.color.set(p.z<-6?0x100f12:0x262833)
 }
 chip.position.set(floors[5].exit[0],1.58+.066*Math.sin(worldTime*2),floors[5].exit[1])
 chip.rotation.y=worldTime*1.6
 trigger_()
 if(!active)return
 const impact=incoming(deltaWorld,p,level.walls,level.glass)
 if(impact)wound(impact,temp.set(p.x+incoming.x,0,p.z+incoming.z))
 if(tickShield(dt))beep(260,980,.55,'sine')
 tickShots(dt,cam);tickTrails(deltaWorld)
 tickGrenades(deltaWorld,cam,{walls:level.walls,height:floorAt,smash:(from,dir,len)=>level.glass?.shoot(from,dir,len),
 touching:q=>enemies.some(e=>e.hp&&!e.dormant&&e.g.visible&&Math.hypot(e.p.x-q.x,e.p.z-q.z)<.55&&Math.abs((e.drone||e.turret?e.p.y:.95)-q.y)<(e.drone||e.turret?.6:.95)),
 clink:g=>{if(g.v.length()>1.5)S.at('clank',cam.position,yaw,g.position,.35)},boom:detonate})
 if(floor)battle(deltaWorld,p,worldTime,field())
 else enemies.forEach((e,i)=>{
 if(e.stun>0&&e.hp){e.stun-=deltaWorld;animate(e,deltaWorld,0,worldTime);return}
 if(!e.hp){
 if(e.drone){
 S.droneNoise(e,p,yaw,deltaWorld,false)
 e.p.y=Math.max(.16,e.p.y-deltaWorld*5);e.g.rotation.z+=deltaWorld*9
 if(e.p.y<=.16&&e.g.visible){e.g.visible=false;S.droneCrash(p,yaw,e.p)}
 }else if(e.down<1)animate(e,deltaWorld,0,worldTime)
 return
 }
 if(e.patrol&&e.hp){
 const [side,center]=e.origin,phase=worldTime*.54+e.phase+2.4
 const z=center+7*Math.sin(phase),x=roadX(z)+side*(2.98+.58*Math.sin(phase*2.3))
 e.bank=T.MathUtils.damp(e.bank,T.MathUtils.clamp((e.p.x-x)*.17,-.37,.37),8,deltaWorld)
 e.p.set(x,3.07+.21*Math.cos(phase*3),z)
 }
 const d=p.distanceTo(e.p)
 e.g.visible=d<34&&!(p.z< -17&&e.p.z> -6)&&!(p.z> -6&&e.p.z< -17)
 if(e.drone)S.droneNoise(e,p,yaw,deltaWorld,e.g.visible)
 if(!e.g.visible)return
 if(e.drone){
 const [ox,oz]=e.origin
 const dart=worldTime*1.75+e.phase
 const drift=ox+.94*Math.tanh(1.9*Math.sin(dart))
 const lastX=e.p.x
 if(!e.patrol)move(e.p,(drift-e.p.x)*deltaWorld*4,(oz+.61*Math.cos(dart*.83)-e.p.z)*deltaWorld*4,true)
 if(!e.patrol)e.bank=T.MathUtils.damp(e.bank,(lastX-e.p.x)/deltaWorld*.16,9,deltaWorld)
 const inSight=!cloak.on&&d<13&&clear(e.p,p)
 e.alert=inSight
 fly(e,p,worldTime,deltaWorld,inSight)
 if(inSight&&e.flinch<=0){
 e.timer-=deltaWorld
 if(e.timer<=0){
 launch(level.root,e,p);e.timer=3.7;S.enemyShot(true,p,yaw,e.p,true)||beep(780,110,.28,'triangle')
 }
 }
 return
 }
 const eye=e.p.clone();eye.y=1.61-e.duck
 const visible=!cloak.on&&d<16&&clear(eye,p)
 e.alert=visible
 const dx=e.p.x-p.x,dz=e.p.z-p.z,gap=Math.hypot(dx,dz)
 if(gap<1&&gap>.001)move(e.p,dx*(1-gap)/gap,dz*(1-gap)/gap)
 const oldX=e.p.x,oldZ=e.p.z
 const tactical=tactics(e,p,visible,deltaWorld,enemies,canStand,clear,move)
 const tucked=tactical&&e.hidden>0
 const free=i>=3||e.p.z<posts[i][1]+3
 const beat=worldTime*(2.65+.14*i)+e.seed
 const rush=Math.max(0,Math.sin(beat))**3
 const feint=Math.sin(beat*.86+1.2)
 const poised=visible&&e.timer<.54
 const lateral=visible&&!poised?feint*(.35+2.7*feint*feint):0
 e.duck=T.MathUtils.damp(e.duck,tucked?.77:tactical?0:visible?.27*Math.max(0,-Math.cos(beat*1.23))**3:0,10,deltaWorld)
 e.burst=T.MathUtils.damp(e.burst,visible&&free&&d>4?rush:0,9,deltaWorld)
 const lookDir=visible||tactical?Math.atan2(e.lastSeen.x-e.p.x,e.lastSeen.z-e.p.z):.31*Math.sin(worldTime*.75+i)
 const delta=lookDir-e.g.rotation.y
 e.g.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-deltaWorld*9))
 if(!tactical&&visible&&gap>.01){
 const advance=e.flinch>0?-1.8:poised?0:d<2.3?-1.45:free&&d>3.8?1.35+2.18*rush:0
 const pace=deltaWorld/gap
 move(e.p,(-dx*advance+dz*lateral)*pace,(-dz*advance-dx*lateral)*pace)
 }else if(!tactical&&!visible){
 const anchor=posts[i]
 move(e.p,(anchor[0]+.88*Math.sin(beat*.47)-e.p.x)*deltaWorld*.77,(anchor[1]+.5*Math.cos(beat*.63)-e.p.z)*deltaWorld*.77)
 }
 const slide=((e.p.x-oldX)*Math.cos(lookDir)-(e.p.z-oldZ)*Math.sin(lookDir))/deltaWorld
 e.lean=T.MathUtils.damp(e.lean,T.MathUtils.clamp(slide*.37,-1,1),11,deltaWorld)
 animate(e,deltaWorld,Math.hypot(e.p.x-oldX,e.p.z-oldZ),worldTime)
 const muzzle=level.root.worldToLocal(e.pulse.getWorldPosition(new V()))
 e.alert=visible&&!tucked&&clear(muzzle,p)&&clear(eye,muzzle)
 if(e.alert&&e.flinch<=0){
 e.timer-=deltaWorld
 if(e.timer<=0){
 launch(level.root,e,p);if(e.goal?.cover&&!e.goal.path.length)e.hidden=1.41;e.timer=3.45;S.enemyShot(false,p,yaw,e.p,true)||beep(100,28,.37,'sawtooth')
 }
 }
 })
 if(life<=0){stop('Signal lost');return}
 const [ex,ez]=floors[floor].exit
 const near=Math.hypot(bodyX-ex,bodyZ-ez)<(floor===0?2.35:1.98)
 if(floor&&floor<5&&bodyZ<-38.4){ascend(Math.min(5,floor+2),'STAIRWELL');return}
 const final=floor===5
 const action=final?'Take chip':'Lift to 0'+(floor+1)+'F'
 $('take').hidden=!near||trap>0
 $('take').textContent=(pad.using?'A / ×  ':matchMedia('(pointer:coarse)').matches?'':'[E]  ')+action
 if(near&&!trap&&(keys.KeyE||pad.take||take)){
 if(final){if(!trap){beep(340,1060,.65);trap=2.4;chip.visible=false;storySfx('alarm');$('alarm').hidden=false;$('take').hidden=true}}
 else ascend()
 return
 }
 take=false
 const [tx,tz,label]=floor?bodyZ<-28.5?[3.2,-39,'Stairs to 0'+Math.min(5,floor+2)+'F']:[ex,ez,'0'+floor+'F  /  '+(final?'Recover K-09':action+'   •   Stairs to 0'+Math.min(5,floor+2)+'F')]:p.x< -7.33&&p.z>=-15.5?(p.z>25&&p.x>-10?[-12.55,30,'Turn into service alley']:p.z> -10?[-12.55,-12,'Service entrance']:[-6,-12,'Enter reception']):p.z>36?waypoint(p):p.z>-6?[0,-6,'Enter Sanei Labs']:p.z>-16?[4,-16,'Enter Research 02']:p.z>-27?[-3.5,-27,'Reach lift lobby']:p.z>-36?[-3.5,-37,'Reach the lift']:[2,-39.8,'Lift to 01F']
 const angle=Math.atan2(tx-p.x,p.z-tz)+yaw
 const arrow=Math.cos(angle)>.88?'↑':Math.sin(angle)>0?'→':'←'
 $('goal').textContent=label+'  '+arrow+'  '+Math.ceil(Math.hypot(tx-p.x,tz-p.z))+' m'
 $('hp').textContent='+ '+life;$('shield').style.setProperty('--shield',shield.value+'%');$('shield').classList.toggle('empty',shield.value<=0)
 $('dashes').dataset.n=drive.charges
 $('ammo').textContent=loading?'Recharging':charge+' / '+weapons[gun].max;$('ammo').dataset.gun=weapons[gun].name
 $('fragN').textContent=pouch[0];$('shockN').textContent=pouch[1];$('hud').classList.toggle('cloaked',cloak.on);$('hud').classList.toggle('arriving',rack>RACK*.25)
 $('hint').textContent=arrival>0?floors[floor].name+'  //  '+(floor===5?'K-09 LOCATED':'RESEARCH FLOOR'):floor===5?(trap?'VAULT SEALED  //  INTRUSION DETECTED':'No guards. No drones. Too quiet.'):floor?tally():elapsed<5?'BENEFACTOR  //  Recover K-09 from the 05F server vault':p.z>26&&p.z<36&&p.x>-7.33?'←  SERVICE ALLEY    /    MAIN GATE  ↑':!charge?'Recharge':''
 $('dot').textContent=hit>0?'✕':'';$('dot').style.opacity=aiming&&!(hit>0)?0:''
 quad.uniforms.depthFrame.value=rt.depthTexture;quad.uniforms.rush.value=rush;quad.uniforms.cloak.value=cloak.mix;quad.uniforms.aspect.value=cam.aspect
 quad.uniforms.slowMo.value=reflex.mix;quad.uniforms.time.value=elapsed;quad.uniforms.damage.value=damage
 quad.uniforms.lensAmt.value=lensAmt;quad.uniforms.flash.value=flashV;quad.uniforms.focus.value=T.MathUtils.damp(quad.uniforms.focus.value,aiming?1:0,8,dt)
 if(blind)return
 renderer.setRenderTarget(rt);renderer.render(level.world,cam);analyse(renderer,cam,rt,enemies,elapsed,pad,reflex.left);renderer.setRenderTarget(null);renderer.render(post,cam)
}
function tally(){
 const left=k=>enemies.filter(e=>e.hp&&k(e)).length
 return 'Soldiers '+left(e=>!e.drone&&!e.turret&&!e.android)+'   •   Robots '+left(e=>e.android)+'   •   Drones '+left(e=>e.drone)+'   •   Turrets '+left(e=>e.turret)
}
let last=performance.now(),frozen=false
function loop(now){
 const dt=Math.max(.0001,Math.min(.08,(now-last)/1000));last=now
 document.querySelector('time').textContent=new Date(active?elapsed*1000:now).toISOString().slice(11,19)
 if(story.playing()){story.tick(dt);inStory=true;S.storyMix(true)}
 else{if(inStory){swallowPad();inStory=false;S.storyMix(false);if(!active)S.menuAmbience()}poll(now,active,()=>stop(),()=>deploy(true),reload,pulse,slow)}
 if(active){if(!frozen){keepPace(dt);update(dt)}}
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
