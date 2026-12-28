import {q,start as quality,running,onChange,lower,current,filmed} from './quality'
import reel from './opening.json'
import {stance,resetStance,body,posture,peek,releaseLean} from './stance'
import {roadX,waypoint} from './route'
import * as breakout from './breakout'
import {shielded} from './capture'
import {dropped} from './plain'
import * as checkpoint from './checkpoint'
import {lasts} from './spoken'
import {prologue,film,START,prologueReady} from './prologue'
import {neonEnvironment} from './viewmodel'
import {reflex,resetReflex,engage,step,launch,incoming} from './reflex'
import {uniforms,pulseShader,resetPulse,emit,analyse} from './pulse'
import {floors,buildFloor,sentinel} from './tower'
import {freeFloor} from './release'
import {weapons,armoury,cloak,supply,magazines,POUCH} from './arsenal'
import {muster,battle,release,noiseAt} from './battle'
import {setupTrails,resetTrails,tickTrails} from './machines'
import {anyoneNear,blow,fist,gift,setupPunch,resetPunch,spot,swing,tickFist,tickThrown,upcoming} from './punch'
import {setupGrenades,resetGrenades,tickGrenades,toss,hurl,danger,blast,shock,stunned,wave} from './grenades'
import {district} from './district'
import {streetPeople,alarm,peopleReady} from './people'
import {searchlight} from './searchlight'
import {approach} from './approach'
import {place,ridden,tickLifts,lift,within,inCar,outlook,cars} from './lift'
import {droneDetail,reflect,animateTroop,callTroops} from './troops'
import {pad,poll,swallowPad} from './controller'
import './style.css'
import {turn,flip,grab} from './settings'
import {mode,nextMode} from './mode'
import {assist,help,letGo as unhand,part as struckOn,worth} from './zones'
import {mark,praise} from './hitmark'
import {record} from './record'
import {me,hush,presence,eyes} from './stealth'
import {perk,purse,bounty,counter,shop,onBuy,money,affords} from './gear'
import * as spares from './supplies'
import * as chapters from './chapters'
import {buzz,still} from './rumble'
import {grip,letGo as loosen,nearStick,sizing,steer} from './touchpad'
import {watch as guard,isLost,fell} from './lost'
import {ready} from './warmup'
import {foresee,lookOut} from './panorama'
import {action,held,tag as keyOf,leaveKeys} from './keybinds'
import {title,pageTitle,label,brief,steps,tile,vitals,rounds,aim,task,tally,forget} from './hud'
import {dev,onTune,open as tools,running as playing,over as runOver} from './dev'
import * as T from 'three'
import {scene,build,V,box,walls,glow,facadeMat,roadTime} from './city'
import {lensMap,updateLens,wipeLens} from './lens'
import {storm} from './storm'
import {manholes,burn} from './debris'
import * as story from './story'
import {shift,staff,people} from './staff'
import {duel as makeDuel,KANJI,NAME} from './duel'
import {descent,descentEye} from './descent'
import {walker as makeWalker,walkerReady,KANJI as IRON_KANJI,NAME as IRON} from './walker'
import {entrance,verdict,lensEye} from './finale'
import {drive,resetDrive,dash,slide,jump,advance,surge,pace,overdrive,jolt,tickSurge,resetSurge} from './drive'
import {shield,resetShield,absorb,tickShield,shieldShader,uniforms as shieldUniforms} from './shield'
import {labEnvironment} from './vault'
import {ooze,summon,unseen} from './foes'
import {bleeds,graze,resetGore,ruin,smash as pulp,setupGore,tickGore} from './gore'
import {setupShots,resetShots,fireBolt,strikeAt,tickShots,chip as scrap} from './shots'
import {burst,fail,fork} from './sparks'
import * as S from './sound'
const $=id=>document.getElementById(id)
const rain=$('rain'),ctx=rain.getContext('2d')
let surroundings,crowd,strike,flashV=0,lensAmt=1,arms,cityLife,sweep,renderer,cam,rt,post,quad,rig,flash,worldRain
let active=false,paused=false,life,charge,loading,damage,elapsed,yaw,pitch,kick,cool,score,firing,zoom,hit
let keys={},joy=[0,0],muted=false,audio,gain
const enemies=[],ray=new T.Ray(),temp=new V()
const drops=Array.from({length:190},()=>[Math.random(),Math.random(),Math.random()])
// Slower machines draw the scene at a lower resolution, so aiming stays smooth.
// The opening film is drawn finer than the game, with its edges smoothed.
let lavish=false
function finer(on){if(lavish===on)return;lavish=on;resize()}
// ms is the real length of the last frame. One very long frame is let go; a second one close behind
// it means the card is drowning, and the picture is made much smaller at once.
let sharp=1,frameMs=16,settled=0,climbs=3,stall=0,strain=0
function keepPace(dt,ms){
 const slow=Math.max(25,1350/(q().fps||60));stall=Math.max(0,stall-dt*.25)
 if(ms>220&&document.hasFocus()){if((stall+=1)>1.5&&sharp>.5){sharp=Math.max(.5,sharp*.7);stall=0;climbs=0;settled=0;frameMs=slow;resize()}return}
 frameMs+=(dt*1000-frameMs)*.04;settled+=dt
 // Still struggling at its smallest: next time start a step lower
 if(frameMs>slow*1.5&&sharp<=.6){if((strain+=dt)>8&&strain<1e6&&current()&&!+$('graphics').value){strain=1e9;lower()}}else if(strain<1e6)strain=0
 if(frameMs>slow&&settled>1.5&&sharp>.6){sharp=Math.max(.6,sharp*(frameMs>slow*1.6?.75:.88));settled=0;resize()}
 else if(frameMs<12.5&&settled>12&&sharp<1&&climbs){sharp=Math.min(1,sharp/.88);climbs--;settled=0;resize()}
}
function resize(){
 rain.width=innerWidth;rain.height=innerHeight
 if(!renderer)return
 const ratio=Math.min(1,(lavish?q().film:q().wide)/innerWidth)*sharp,smooth=lavish&&sharp>.85?q().smooth:0
 if(rt.samples!==smooth){rt.samples=smooth;rt.dispose()}
 renderer.setPixelRatio(Math.min(1,q().out/innerWidth));renderer.setSize(innerWidth,innerHeight);rt.setSize(innerWidth*ratio,innerHeight*ratio)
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
let charging=0,trigger=false,single=false,rush=0,gun=0,swap=0,rack=0,climb=0,cocked=true,stock=[0,0,0],next=0,rattle=0,pouch=[0,0],throwing=0,trap=0,sprung=false,emp=0,introSeen=false,menuLock=0,inStory=false
$('sound').onclick=()=>{
 muted=!muted;soundInit()
 $('waves').setAttribute('d',muted?'M16 9l6 6m0-6-6 6':'M15 8q4 4 0 8m3-11q7 7 0 14')
}
$('volume').oninput=soundInit;$('music').oninput=soundInit
{const d=document,el=d.documentElement;if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled))$('full').hidden=true
$('full').onclick=async e=>{e.stopPropagation();try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);else await(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}catch{$('full').title='Fullscreen unavailable in this browser'}}}
function panel(which){
 leaveKeys()
 $('panel').hidden=!which;$('home').hidden=!!which
 $('info').hidden=$('keyNote').hidden=which!=='Controls';$('keyTools').hidden=which!=='Controls';$('prefs').hidden=which!=='Settings';$('sizes').hidden=which!=='Touch controls';$('dev').hidden=which!=='Developer';$('acts').hidden=which!=='Chapters';$('gear').hidden=which!=='Upgrades';$('rank').hidden=which!=='Level complete';label('back',...(which==='Level complete'&&paused?['Continue','','続行']:['Back','','戻る']));if(which==='Upgrades')shop(ok=>ok?S.own('unlock',.7):S.dry());if(which==='Chapters')chapters.list(n=>{panel();go({...(n<breakout.FIRST?{floor:n,kind:n===6?'scan':n===7?'tunnel':'main'}:escapeFrom(Object.keys(breakout.PLACES).find(k=>breakout.PLACES[k][0]===n))),life:100,gun:0,fresh:true})});if(which==='Developer')tools({paused,here:paused?deeds():null,there:places()});sizing(which==='Touch controls');$('scroll').scrollTop=0
 pageTitle(which)
}
$('controls').onclick=$('keys').onclick=()=>panel('Controls');$('settings').onclick=()=>panel('Settings');$('developer').onclick=()=>panel('Developer');$('devGo').onclick=()=>deploy(pad.using);$('touchPage').onclick=()=>panel('Touch controls');// Back from the upgrades goes to the page he opened them from; from a finished level it goes on with the game.
let graded=false
$('back').onclick=()=>{if(!$('rank').hidden){graded=false;panel();if(paused)deploy(pad.using);else offers();return}panel(!$('sizes').hidden?'Settings':!$('gear').hidden&&graded?'Level complete':undefined);offers()}
$('chapters').onclick=()=>panel('Chapters');$('upgrade').onclick=()=>panel('Upgrades')
function grade(i){graded=true;chapters.verdict(i);S.own('rank',.8);panel('Level complete');$('rankGear').onclick=()=>panel('Upgrades')}
// From one place to the next: the same chapter goes on, or the last one is over and he sees how he did.
function moved(from){
 if(chapters.chapterOf(from)===chapters.chapterOf(floor)){chapters.visit(floor);return}
 stop();grade(chapters.chapterOf(from));chapters.start(floor)
}
function init(){
 renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})
 // Set from the start: the opening needs them, and changing them later builds every shader again
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
 guard(renderer,{where:()=>(story.playing()?'opening':readying?'loading':tag(floor))+' '+Math.round(elapsed||0)+'s',hush:()=>{active=false;audio?.suspend();document.exitPointerLock?.()}})
 document.body.prepend(renderer.domElement)
 cam=new T.PerspectiveCamera(77,1,.025,180);scene.add(cam)
 rt=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 post=new T.Scene()
 quad=new T.ShaderMaterial({
 uniforms:{...uniforms,slowMo:{value:0},frame:{value:rt.texture},time:{value:0},damage:{value:0},lens:{value:lensMap},lensAmt:{value:1},flash:{value:0},focus:{value:0},bokeh:{value:new T.Vector2()},rush:{value:0},aspect:{value:1},cloak:{value:0},emp:{value:new T.Vector2()},film:{value:0},wave,...shieldUniforms},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 uniform sampler2D frame,lens;uniform float time,damage,slowMo,lensAmt,flash,focus,rush,aspect,cloak,film;uniform vec4 wave;uniform vec2 emp,bokeh;varying vec2 v;
 ${shieldShader}
 ${pulseShader}
 float depthM(vec2 uv){
 return 4.5/(180.-texture2D(depthFrame,uv).x*179.975);
 }
 // Paired samples suppress flat slopes and distant silhouette halos.
 float contact(vec2 uv){
 float z=depthM(uv),occlusion=0.;
 vec2 px=1./vec2(textureSize(depthFrame,0));
 for(int j=0;j<${quality.shadow?5:2};j++){
 float a=float(j)*2.4;
 vec2 offset=vec2(cos(a),sin(a))*px*(2.+float(j)*2.1);
 vec2 d=z-vec2(depthM(uv-offset),depthM(uv+offset));
 float edge=(d.x+d.y)/max(.2,z);
 occlusion+=smoothstep(.003,.048,edge)*(1.-smoothstep(.17,.85,max(abs(d.x),abs(d.y))));
 }
 return 1.-occlusion*${quality.shadow?'.081':'.16'};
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
 // Burnt-out optics: the picture tears into bands.
 if(emp.x>.002){
 float band=floor(v.y*46.),n=fract(sin(band*91.7+floor(time*22.)*17.3)*4375.5),m=fract(sin(floor(v.y*7.)*37.1+floor(time*13.)*5.3)*437.5);
 uv.x+=emp.x*(step(.8,n)*(n-.9)*.42+step(.78,m)*(m-.89)*.5);
 }
 float dist=depthM(uv);
 // Distance haze blur and a shallow focus when aiming; the weapon stays crisp.
 float coc=smoothstep(16.,75.,dist)*1.5+focus*smoothstep(2.5,14.,dist)*1.4;
 vec3 sharp=texture2D(frame,uv).rgb;
 coc=coc*(1.-.85*smoothstep(.75,1.,max(sharp.r,max(sharp.g,sharp.b))))+drop*.9;
 vec2 d=q*r*.0016;
 vec3 col=vec3(textureLod(frame,uv+d,coc).r,textureLod(frame,uv,coc).g,textureLod(frame,uv-d,coc).b);
 // The film's own lens: what is nearer or further than its subject falls out of focus.
 if(bokeh.y>0.){
 float own=min(.022,bokeh.y*abs(1./bokeh.x-1./dist)),sum=1.,turn=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*4375.5)*6.283;vec3 pool=col;
 for(int i=1;i<${quality.blur};i++){
 float k=sqrt(float(i)/${quality.blur-1}.)*.022,a=float(i)*2.39996+turn;vec2 at=uv+vec2(cos(a)/aspect,sin(a))*k;float there=depthM(at),c=min(.022,bokeh.y*abs(1./bokeh.x-1./there));
 // A sharp thing in front keeps its edge; a blurred one spreads over what is behind it.
 if(there>dist)c=min(c,own*1.15);float w=smoothstep(k-.0022,k+.0006,c);vec3 s=textureLod(frame,at,c*60.).rgb;w*=1.+2.2*smoothstep(.55,1.,max(s.r,max(s.g,s.b)));pool+=s*w;sum+=w;}
 col=pool/sum;
 }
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
 if(emp.x>.002){
 float lum=dot(col,vec3(.24,.65,.11)),snow=fract(sin(dot(floor(v*vec2(420.,240.)),vec2(12.99,78.2))+floor(time*30.)*1.7)*4375.5);
 col=mix(col,vec3(lum)*vec3(.82,.98,1.1),min(1.,emp.x*.85));col*=1.-emp.x*.3*step(.5,fract(v.y*170.));col+=emp.x*(snow-.45)*.12;
 }
 col+=emp.y*vec3(.72,.92,1.);
 if(scan>0.)col=analyse(col,uv);
 col+=shieldGlow(q,aspect,r);
 col+=vec3(.7,.018,.003)*damage*smoothstep(.35,1.5,r);
 // The bodycam's housing darkens the corners. The film has no housing, and its shadows are lifted so faces read on a small screen.
 col*=1.-mix(.98,.22,film)*smoothstep(.53,1.68,r);
 if(film>0.)col=mix(col,pow(col,vec3(.80))*1.22,film*smoothstep(.006,.045,max(col.r,max(col.g,col.b))));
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
 setupShots(cam);setupGore()
 setupTrails();setupGrenades();setupPunch()
 arms=armoury(cam,renderer);rig=arms.rig
 flash=glow(rig,0,0,0,.5,.5,0xffc27a)
 const light=new T.PointLight(0xdfe9ff,3,8);light.position.set(-.55,.95,.25);cam.add(light)
 for(let i=0;i<6;i++){const b=sentinel();droneDetail(b.g);bots.push(b)}
 levels.push(approach(scene,walls))
 opening=prologue({scene,walls,renderer,env:neonEnvironment(renderer),rifle:()=>arms.copy(),target:()=>rt,aspect:()=>innerWidth/innerHeight,sfx:S.scene,show,finer,blind:()=>blind,hands:v=>{rig.visible=v},street:(t,dt,eye)=>{outside(t,dt,eye.position,true,dt,eye)}});opening.park()

}
let opening
// One frame of the opening scene, through the same lens as the game.
function show(world,eye,{time,black=0,lens=0,rush:streak=0,glitch=0,damage:hurtBy=0,focus=0,blur=0,open=0}){
 if(blind){story.veil(black);return}
 const u=quad.uniforms
 u.depthFrame.value=rt.depthTexture;u.rush.value=streak;u.cloak.value=0;u.aspect.value=eye.aspect;u.slowMo.value=0;u.time.value=time;u.damage.value=hurtBy;u.emp.value.set(glitch,0);u.lensAmt.value=lens;u.flash.value=0;u.focus.value=0;u.bokeh.value.set(focus,blur);u.film.value=open
 renderer.setRenderTarget(rt);renderer.render(world,eye);renderer.setRenderTarget(null);renderer.render(post,eye);story.veil(black)
}
// Everything that moves in the street whether he is there or not.
function outside(worldTime,dt,p,outdoors,deltaWorld,eye){
 surroundings(worldTime,p)
 flashV=strike(worldTime,dt,p,outdoors);burn(worldTime,p);roadTime.value=worldTime
 const fs=facadeMat.userData.shader;if(fs)fs.uniforms.lightning.value=flashV
 worldRain.position.set(p.x,Math.floor(worldTime*1.2)*14-worldTime*16.8,Math.max(10,p.z));worldRain.visible=p.z>-6
 cityLife(worldTime,p.z);crowd(worldTime,deltaWorld,eye);sweep(worldTime,p.z)
}
let take=false
$('take').onclick=()=>{take=true}
const levels=[],bots=[]
let floor=0,level,ride=0,arrival=0,note='',noteLeft=0
const say=(text,time=2.6)=>{note=text;noteLeft=Math.max(time,lasts(text));S.sayLine(text)}
// how: {car} rides on in the car he is standing in, {kind} starts again inside
// one of that kind with its doors opening, neither means he came by the stairs.
function enter(n,{car,kind,z,at}={}){
 const left=level
 if(n)callTroops()
 resetStance();if(!car)resetDrive();resetPulse();resetReflex();S.resetDrones()
 floor=n;S.hushLine();S.fetchSpoken(n)
 level=levels[n]??(levels[n]=buildFloor(n))
 const data=floors[n]
 arms.light(n===7?1.9:n&&n!==5?2.6:1.6,n>=breakout.FIRST)
 level.root.add(cam);resetShots(level.root);resetGore(level.root,level,enemies);resetTrails(level.root);resetGrenades(level.root);resetPunch(level.root);charging=climb=throwing=0
 pouch=[POUCH+perk.nades,POUCH+perk.nades];spares.resetSupplies(level.root)
 enemies.length=0;lent=false;jolting=0;cam.far=level.reach||180;cam.updateProjectionMatrix()
 level.reset();shield.duel=n===5||n===12||!!level.boss
 if(level.vault){level.vault.prepare(renderer);reflect(labEnvironment(renderer));level.vault.on(machinery_)}
 level.broken=pane=>S.at('glass',cam.position,yaw,pane,.8)
 lift.grab=null;muster(data,level,bots,enemies);shift(level,n);level.arm?.(enemies,coreGone)
 iron?.clear();if(n===11)walkerReady();if(n===12){iron??=makeWalker(level,Object.assign(arena(),{done(){$('boss').hidden=true}}),renderer);iron.hang()}
 chief?.clear();chief=null;if(level.boss){chief=level.chief??=level.boss(level,arena(),labEnvironment(renderer));chief.clear()}
 emp=0;fight?.clear();if(n===5)(fight??=makeDuel(level,arena())).clear()
 $('boss').hidden=true;$('hud').classList.remove('burnt')
 const from=car&&{x:car.x,z:car.z}
 if(level.entry)level.entry.kind=car?.kind||kind||'main'
 place(level,n,car)
 outfit('own');if(level.lab){const [x,z,look]=breakout.arrive(level,n,enemies,at);yaw=look;pitch=0;cam.position.set(x,1.57,z);outfit(breakout.gear());if(breakout.gifted())gift()}
 else if(car){cam.position.x+=car.x-from.x;cam.position.z+=car.z-from.z}
 else{
 yaw=0;pitch=n?.012:.076
 if(kind&&n){const c=ridden();cam.position.set(c.x,1.57,c.z-c.spec.d*.6)}
 else cam.position.set(z?roadX(z):n?0:START[0],1.57,n?level.half-2.4:z??START[1])
 }
 hush(enemies,cam.position,clear,reflex.clock)
 arrival=0;for(const next of [n,n===6||n===7?1:n+1])summon(floors[next]?.foes)
 if(n){life=Math.min(100,life+30);stock=weapons.map(w=>w.max);charge=stock[gun];spares.top();if(!car&&!kind)arrive()}
 loading=damage=kick=cool=hit=0
 take=false;trap=0;handle=null;$('alarm').hidden=true
 $('take').hidden=true
 // What only the place he left needed goes back to the graphics card's free memory
 if(left&&left!==level)freeFloor(left,[level.world,post])
}
// The doors open on a new level: tell him where he is and remember it.
function arrive(){
 arrival=2.7;if(!level.lab)checkpoint.save({floor,kind:level.entry?.kind,gun,life})
}
// The top floor: what the duel needs to know, and the two scenes either side of it.
let jolting=0
let fight=null,iron=null,chief=null,drag=0,dragTo=1,quake=0
const arena=()=>({enemies,low:()=>stooped,get player(){return cam.position},yaw:()=>yaw,clear,move,free:q=>canStand(temp.set(q.x,.5,q.z),.6),wound:(n,at)=>wound(n*mode.boss,at),
 kick:k=>{kick=Math.max(kick,k)},quake:k=>{if(k>quake)buzz(Math.min(1,k*.7),.5,Math.min(700,300*k));quake=Math.max(quake,k)},knock:(x,z)=>{drive.vx+=x;drive.vz+=z;drive.slide=0;if(!drive.air){drive.vy=2.4;drive.air=true}},slow:(s,to)=>{drag=s;dragTo=to},say,sound:(key,at,gain,rate)=>S.at(key,cam.position,yaw,at,gain,.06,rate),fire:(e,spread,lead=0)=>{lead*=cam.position.distanceTo(e.p)/26/dev.bolt;launch(level.root,e,lead?aimAt.set(cam.position.x+drive.vx*lead,cam.position.y,cam.position.z+drive.vz*lead):cam.position,spread);S.enemyShot('sentry',cam.position,yaw,e.p,true)},
 puffs:(at,k=1)=>{for(let i=0;i<7*k;i++)level.fog.puff(at.x,.2+Math.random()*1.7,at.z,{vy:.3,life:.9,size:1.1,color:0x8a5a5c,wide:.5})},
 life:n=>{life=Math.min(100,life+n)},over:()=>S.overdrive(true),began:()=>nameBoss(IRON_KANJI,IRON),
 // Everything he has goes at once: the arm, the shield, the gun, the picture.
 pulse:()=>{emp=.001;cloak.on=false;shield.value=0;S.shieldBreak();S.at('shock',cam.position,yaw,cam.position,1.4,.02);S.overdrive(false);$('boss').hidden=true;firing=zoom=false},
 done:()=>judged()})
const stage5=()=>({cam,clock:()=>reflex.clock,hands:v=>{rig.visible=v},sound:(key,at,gain)=>S.at(key,cam.position,yaw,at,gain),
 aim(at,dt,now){const dx=at.x-cam.position.x,dz=at.z-cam.position.z,k=now?1:1-Math.exp(-dt*5),turn=Math.atan2(-dx,-dz)-yaw;yaw+=Math.atan2(Math.sin(turn),Math.cos(turn))*k;pitch+=(Math.atan2(at.y-cam.position.y,Math.hypot(dx,dz))-pitch)*k;cam.rotation.set(pitch,yaw,0,'YXZ');this.own=true},
 film(time,o){show(level.world,this.own?cam:this.eye||lensEye,{time,...o});this.own=false},fx:dt=>tickShots(dt,cam,dt),card:on=>story.card(on?IRON_KANJI:'',IRON)})
// The iron spider comes down off its crane. Seen once, the scene starts where the clamps let go.
// Any other scene of a level's own: make(level, boss, stage) in reunion.js. Then he has his hands back.
function perform(make,then){
 let film_;curtain();noteLeft=0;story.playLive({length:60,subs:[],tick:(t,dt)=>film_.tick(t,dt)},{ready(){resetShots(level.root);film_=make(level,chief,stage5());story.subtitles(film_.subs,film_.length)},done(){
  film_?.end();rig.visible=true;active=true;$('hud').hidden=false;yaw=pitch=0;cam.rotation.set(0,0,0);resetStance();take=false;then?.()}})
}
function credits(then){curtain();story.play('credits',{sfx:storySfx,done:()=>{active=true;then()}})}
let met=false
function descends(){
 let film_;curtain();const x=T.MathUtils.clamp(cam.position.x,-4,4)
 const back=()=>{film_?.end();rig.visible=true;active=true;$('hud').hidden=false;cam.position.set(x,1.57,-4.8);iron.begin();nameBoss(IRON_KANJI,IRON);yaw=Math.atan2(cam.position.x-iron.e.p.x,cam.position.z-iron.e.p.z);pitch=.06;resetStance();take=false}
 story.playLive({length:16,subs:[],tick:(t,dt)=>film_.tick(t,dt)},{ready(){resetShots(level.root);const stage=stage5();stage.eye=descentEye;film_=descent(level,iron,stage,met);met=true;story.subtitles(film_.subs,film_.length)},done:back})
}
function curtain(){active=false;releaseLean();keys={};joy=[0,0];firing=zoom=false;S.quietDrones();$('hud').hidden=true;$('alarm').hidden=true}
function challenged(){
 let film_;curtain();const back=()=>{film_?.end();rig.visible=true;active=true;$('hud').hidden=false;nameBoss(KANJI,NAME);fight.fight();level.vault.stand();yaw=Math.atan2(cam.position.x-fight.k.p.x,cam.position.z-fight.k.p.z);pitch=0;resetStance();take=false}
 story.playLive({length:12.4,subs:[],tick:(t,dt)=>film_.tick(t,dt)},{ready(){resetShots(level.root);film_=entrance(level,fight,stage5());story.subtitles(film_.subs,film_.length)},done:back})
}
function judged(){
 curtain();document.exitPointerLock?.();let film_
 story.playLive({length:40,subs:[],tick:(t,dt)=>film_.tick(t,dt)},{ready(){resetShots(level.root);film_=verdict(level,fight,stage5());story.subtitles(film_.subs,film_.length)},done(){
  film_?.end();rig.visible=true;story.play('ending',{sfx:storySfx,done:()=>{active=true;stop('Prelude complete');menuLock=performance.now()+1500;grade(1)}})}})
}
// The vault room wakes up round him: lights a bank at a time, then the vault, then the chip.
const machinery_=what=>{
 const at=new V(level.plinth[0],.5,level.plinth[1]),near=(key,gain)=>S.at(key,cam.position,yaw,at,gain)
 if(what==='lock'){near('cock',1.1);beep(1400,900,.09,'square')}
 else if(what==='door')near('serviceDoor',.9)
 else if(what==='rise'){near('dash',1.2);kick=Math.max(kick,.35)}
 else if(what==='stop'){near('reloadDone',1.2);near('clank',.35)}
 else if(what==='holo')beep(700,2100,.5,'sine')
 else if(what==='drop')near('dash',.8)
 else if(what==='shut'){S.at('blastDoor',cam.position,yaw,cam.position,.55);kick=Math.max(kick,1.1)}
}
let lit=-1
function wakeRoom(p){
 if(p.z<level.half-3.4)level.wakeUp()
 const t=level.lights(),n=t<0?-1:t>level.LAST?9:Math.floor(t/level.STEP)
 if(n!==lit){lit=n;if(n>=0&&t<level.LAST+.2){const last=n===9,at=new V(0,8,last?level.plinth[1]:level.half-(n+.5)*level.half/3);S.at('liftButton',cam.position,yaw,at,last?2:1.4);beep(last?74:62,38,last?.5:.22,'triangle')}}
 if(level.awake()&&Math.hypot(p.x-level.plinth[0],p.z-level.plinth[1])<11.5)level.vault.open()
}
let bound=1
const tag=n=>floors[n].tag||(n?'0'+n+'F':'ST')
function ascend(to=floor+1,way='ASCENDING'){
 ride=1.22;bound=to
 $('ride').hidden=false
 $('ride').innerHTML='<span>'+(to>=breakout.FIRST?'MIKAGE':'SANEI')+' &nbsp; / &nbsp; '+way+'</span><strong>'+tag(to)+'</strong><span>'+floors[to].name+'</span>'
 $('take').hidden=true
 firing=false;zoom=false;$('sight').setAttribute('aria-pressed',false)
 beep(230,630,.45)
}
// The street is set up behind the opening scene, so its last shot gives way to
// it. saved: carry on from a checkpoint instead.
function stage(saved){
 if(!renderer)init()
 life=saved?Math.max(60,saved.life):100;resetShield();resetSurge(saved?1:.6);gun=saved?.gun||0;swap=0;arms.show(gun);stock=weapons.map(w=>w.max);charge=stock[gun];spares.fill();cloak.on=false;$('cloak').setAttribute('aria-pressed',false)
 loading=damage=elapsed=yaw=pitch=kick=cool=score=hit=0
 ride=0;$('ride').hidden=true;enter(saved?.floor||0,saved?{kind:saved.kind||'main',z:saved.z,at:saved.at}:{});chapters.start(floor,saved&&!saved.fresh,!saved);forked=!!saved;rack=saved?0:RACK;cocked=!!saved;staged=true
}
const RACK=2.1
let staged=false
// Everything the opening and the street need is made ready behind the menu, a piece at a time, so
// Deploy goes straight into the film and the film straight into the street. If he presses it before
// that is done, story.js covers the rest with titles. off: he went somewhere else instead.
// film: resolves once the opening can run. ahead: the street behind it is ready as well.
let warm=null
function warmUp(){
 if(warm)return warm
 const job=warm={off:false,ahead:false,going:()=>!job.off&&!isLost()}
 // With the opening as a video only the street is made ready
 job.film=filmed?Promise.resolve().then(()=>{if(job.going())stage()}):prologueReady().then(()=>{if(!job.going())return;stage();return opening.prepare(job.going,()=>{})})
 job.film.then(()=>followUp(job)).catch(e=>console.error(e)).then(()=>callTroops())
 return job
}
// The rest, more slowly if he is already watching.
async function followUp(job){
 const rest=()=>story.playing()?70:0
 const steps=[()=>filmed||opening.later(rest()),()=>Promise.race([peopleReady,new Promise(r=>setTimeout(r,12000))]),()=>ready(renderer,[street()],undefined,rest()),()=>ready(renderer,[[post,cam,null]]),()=>ready(renderer,[foresee()],undefined,rest())]
 for(const s of steps){if(!job.going()||level!==levels[0])return;await s()}
 if(!job.going()||settle.seen)return
 // One picture of the city beyond the lifts, taken in a frame of its own
 settle.seen=true;lookOut(renderer,cam,0,0,120,0);job.ahead=true
}
// He chose something other than the opening: what was made for it goes.
function coolDown(){if(warm&&!warm.off){warm.off=true;if(renderer&&opening)opening.stop()}}
// from: a checkpoint to carry on from, or nothing to start on the street.
function deploy(controller=false,skipIntro=false,from=null){
 if(active||readying||isLost()||story.playing()||performance.now()<menuLock)return
 soundInit();beep(170,540,.32)
 if(!paused&&!skipIntro&&!introSeen&&!from){
 introSeen=true;S.letRain(12)
 // Been somewhere else first: the street has to be set up again
 if(warm?.off)warm=null
 if(!controller&&matchMedia('(pointer:fine)').matches)grab()
 if(filmed){warmUp();story.playReel({...reel,src:'opening/opening.mp4?v=1'},{heard:([,kind,a,b])=>kind==='say'?S.sayLine(a,b):S.scene(a,b),tick:()=>S.letRain(12),done:()=>{if(warm)warm.off=true;S.scene('hum',false);deploy(controller||pad.using,true)}})}
 else story.playLive({...film,tick:(t,d)=>{S.letRain(12);opening.tick(t,d)}},{ready:()=>warmUp().film,done:()=>{warm.off=true;opening?.stop();deploy(controller||pad.using,true)}})
 return
 }
 if(!renderer)try{init()}catch(e){console.error(e);brief('This browser cannot draw Nightfall: it needs WebGL 2.');return}
 if(!paused){
 if(skipIntro&&!warm?.off)coolDown()
 S.restartMusic()
 if(!staged||from)stage(from)
 staged=false;settle(controller);return
 }
 begin(controller)
}
let readying=false
const street=()=>[level.world,cam,rt]
// Gets the level, the lens and the city beyond the lifts onto the graphics card before he can move.
// The screen only shows if that takes a moment.
function settle(controller){
 if(!floor&&warm?.ahead){warm.ahead=false;begin(controller);return}
 readying=true;const box=$('sync'),bar=box.lastElementChild.style,wait=setTimeout(()=>{box.hidden=false},150);bar.setProperty('--p',0)
 if(!controller&&!document.pointerLockElement&&matchMedia('(pointer:fine)').matches)grab()
 const crowded=floor?0:Promise.race([peopleReady,new Promise(r=>setTimeout(r,8000))])
 Promise.resolve(crowded).then(()=>ready(renderer,[street(),[post,cam,null],foresee()],k=>bar.setProperty('--p',k))).then(()=>{if(!isLost()&&!settle.seen){settle.seen=true;lookOut(renderer,cam,0,0,120,0)}}).catch(e=>console.error(e)).then(()=>{
 clearTimeout(wait);readying=false;box.hidden=true;if(!isLost())begin(controller)})
}
function begin(controller){
 playing();if(!$('panel').hidden)panel()
 take=false;$('take').hidden=true;active=true;paused=false;document.body.className='play';$('hud').hidden=false
 if(!controller&&!document.pointerLockElement&&matchMedia('(pointer:fine)').matches)grab()
}
// After he goes down the red button restarts the last checkpoint; the other one
// starts again from the beginning. On the main menu it is the other way round.
let fallen=false
// The prelude ends where the laboratory begins, so the big button carries straight on.
let onward=false
$('start').onclick=()=>{if(paused)deploy(pad.using);else if(onward)$('lab').click();else if(fallen&&level.lab)deploy(pad.using,true,escapeFrom(breakout.saved()?.at||'wake'));else if(fallen)deploy(pad.using,true,checkpoint.load());else deploy(pad.using)}
$('again').onclick=()=>{if(fallen&&level.lab)deploy(pad.using,true,{...escapeFrom('wake'),fresh:true});else if(fallen){checkpoint.clear();deploy(pad.using,true)}else deploy(pad.using,true,checkpoint.load())}
function offers(){
 label('hard','Difficulty',mode.name,mode.jp)
 const kept=breakout.saved(),lab=fallen&&level?.lab
 label('upgrade','Upgrades',money(purse.yen));$('upgrade').classList.toggle('can',affords());$('chapters').hidden=paused
 $('lab').hidden=paused||fallen||!kept&&!onward;label('lab',kept&&breakout.PLACES[kept.at][0]>12?'Continue, 2149':'Lab breakout',kept&&kept.at!=='wake'?breakout.PLACES[kept.at][2]:'')
 if(lab){
  label('start','Restart at checkpoint','','再起');$('again').hidden=false;label('again','Start from the tank','','再開')
  brief((breakout.PLACES[kept?.at||'wake'][0]>12?'He is down.':'They have him again.')+' Your last checkpoint is '+breakout.PLACES[kept?.at||'wake'][2].replace(/^The /,'the ')+'.');steps();return
 }
 const c=checkpoint.load(),where=c?(c.floor?tag(c.floor)+'  '+floors[c.floor].name:'The fork in the road'):''
 label('start',...(paused?['Resume','','再開']:onward?['Wake up, 2149','','起動']:fallen&&c?['Restart at checkpoint','','再起']:fallen?['Start again','','再起']:['Deploy','','出撃']))
 $('again').hidden=paused||!c;label('again',...(fallen?['Start from the beginning','','開始']:['Continue',where,'続行']))
 if(fallen)brief(c?'Your last checkpoint is '+(c.floor?where:'the fork in the road')+'.':'The street is where it begins.')
 steps()
}
chapters.been(checkpoint.load()?.floor,breakout.PLACES[breakout.saved()?.at]?.[0])
offers()
// The rest of the page first, then the opening behind it. Not after a crash: then it waits to be asked.
if(!fell){const go=()=>setTimeout(()=>{if(!active&&!paused&&!story.playing()&&!introSeen)warmUp()},250);document.readyState==='complete'?go():addEventListener('load',go)}
if(fell){introSeen=true;brief('The graphics card gave up last time, so Nightfall is now running with lighter graphics ('+q().name+'). You can change that in Settings.')}
onChange(()=>{sharp=1;climbs=3;resize()})
// Arcade builds get a way home; the Claude link does not.
if(['phil526.github.io','trocaderoarcade.com','www.trocaderoarcade.com'].includes(location.hostname)||/[?&]arcade\b/.test(location.search)){$('arcade').hidden=false;steps();$('arcade').onclick=()=>{beep(300,160,.2);setTimeout(()=>location.href=(/trocaderoarcade\.com$/.test(location.hostname) ? location.origin + '/' : 'https://www.trocaderoarcade.com/'),200)}}
if(/[?&]debug\b/.test(location.search))window.__nf={ascend,score:()=>S.playing(),record,purse,perk,shop,spares,chapters,grade,get stock(){return stock},launch,get yaw(){return yaw},help,mode,hurl:(a,b)=>field().lob(a,b),thud:(e,d)=>pulp(e,new V(e.p.x+d.x*.35,1.15,e.p.z+d.z*.35),d.clone().negate())||hurt(e,99,"punch"),get warm(){return warm},sees:e=>clear(new V(e.p.x,e.drone||e.turret?e.p.y:1.3,e.p.z),cam.position),get way(){return goal(cam.position,0,0)},get level(){return level},finer,cars:()=>cars,get staff(){return people()},get fight(){return fight},get iron(){return iron},get chief(){return chief},listen:()=>listen(performance.now()),challenge(){fight.start();level.changed();level.wakeUp();level.vault.skip();challenged()},judge(){fight.start();judged()},get emp(){return emp},film(dt,n=1){for(let i=0;i<n&&story.playing();i++){blind=i<n-1;story.tick(dt)}blind=false},get enemies(){return enemies},get lift(){return lift},get surge(){return surge},boost,breach:n=>breach(n),punch,blast:armBlast,fist,checkpoint,build:n=>levels[n]??(levels[n]=buildFloor(n)),get opening(){return opening},get quad(){return quad},get story(){return story},teleport(x,z,y=0,pt=0){cam.position.x=x;cam.position.z=z;yaw=y;pitch=pt},get floor(){return floor},enter:(n,o)=>enter(n,o),get info(){return {...renderer.info.render,lights:(()=>{let n=0;scene.traverse(o=>{if(o.isLight)n++});return n})(),geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures}},get flash(){return flashV},get sharp(){return sharp},get cam(){return cam},get state(){return {life,shield:shield.value,charge,gun,pouch,cloak:cloak.on,elapsed,active,drive:{...drive},level}},tick:(dt,n=1,draw=true)=>{for(let i=0;i<n;i++){blind=!draw||i<n-1;update(dt)}blind=false},freeze(v){frozen=v},set gunIn(v){gun=v;arms.show(v);charge=weapons[v].max},get rig(){return rig},sees:e=>clear(cam.position,new V(e.p.x,e.drone||e.turret?e.p.y:1.2-(e.duck||0),e.p.z)),do:{reload,shoot:()=>shoot(),heavy:()=>shoot(true),lob:k=>lob(k),swap:()=>swapGun(),cloak:toggleCloak,dash:doDash,jump:doJump,aim:v=>{zoom=v},fire:v=>{firing=v},hurt:(...a)=>hurt(...a),wound:n=>wound(n,new V(cam.position.x+3,1,cam.position.z)),rounds:n=>{charge=n},life:n=>{life=n},keys:k=>{keys=k}},get scene(){return scene}}
let parting=''
function stop(msg='Paused'){
 if(!active&&!paused)return
 releaseLean();active=false;paused=msg==='Paused';keys={};joy=[0,0];firing=zoom=false;$('sight').setAttribute('aria-pressed',false)
 S.quietDrones();S.hushLine();S.menuAmbience();still();unhand()
 document.exitPointerLock?.();const out=msg==='You are out'||msg==='The end';document.body.className=out?'over out':'over';$('hud').hidden=$('tank').hidden=true
 title(msg==='Aborted'?'Nightfall':msg)
 fallen=msg==='Signal lost';if(fallen)record.falls++;chapters.note();if(msg==='Prelude complete')checkpoint.clear()
 onward=msg==='Prelude complete'
 brief(onward?'The chip was bait. Fifty years later, in a military lab, he wakes.':out?parting:'')
 if(!paused)runOver()
 $('quit').hidden=!paused;offers()
 if(fallen&&pad.using)$('start').focus()
}
const escapeFrom=at=>({floor:breakout.PLACES[at][0],at,life:100,gun:0})
$('hard').onclick=()=>{nextMode();beep([420,620,860][mode.level],[520,820,1240][mode.level],.12);offers()}
$('lab').onclick=()=>deploy(pad.using,true,escapeFrom(breakout.saved()?.at||'wake'))
$('quit').onclick=()=>stop('Aborted');$('pause').onclick=()=>stop()
onblur=()=>{if(active)stop()}
document.onpointerlockchange=()=>{if(active&&!document.pointerLockElement)stop()}
function slow(){
 if(active&&!ride&&!emp&&engage())beep(560,48,.65,'triangle')
}
$('slow').onclick=slow
const heading=()=>{const k=a=>held(keys,a),x=k('right')-k('left')+joy[0]+pad.x,z=k('back')-k('forward')+joy[1]+pad.z;return [x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw)]}
function doDash(){
 if(!active||filming()||ride||trap||emp||lift.busy)return
 if(dash(...heading(),yaw)){buzz(.25,.5,110);S.dash?.()||(noise(.24,2600,.5,1.4),beep(190,820,.17,'sawtooth'))}
}
function doJump(){
 if(!active||filming()||ride||trap||emp||lift.busy)return
 const n=jump(yaw)
 if(n===1)noise(.09,700,.28,2)
 else if(n===2){noise(.3,1900,.5,1.6);beep(140,520,.24,'sawtooth')}
}
function crouch(action){
 if(filming())return
 if(action===0&&slide()){noise(.5,900,.42,1.2);return}
 stance(action)
}
$('leap').onclick=doJump;$('burst').onclick=doDash
function boost(){
 if(!active||ride||trap||emp)return
 if(overdrive()){S.overdrive(true);kick=Math.max(kick,.5)}else if(!surge.left)beep(210,150,.12,'square')
}
$('surge').onclick=boost
function pulse(){
 if(active&&!ride&&emit(elapsed,cam))beep(1280,90,.52,'sine')
}
$('scan').onclick=pulse
function reload(){if(active&&!bare()&&!loading&&!swap&&!rack&&!throwing&&!fist.act&&charge<weapons[gun].max){if(dev.ammo||spares.spare(gun))loading=weapons[gun].load;else if(!charge)dried()}}
// Nothing left for this one: on to the next that has something.
function dried(){
 const n=weapons.length;for(let k=1;k<n;k++){const i=(gun+k)%n;if(stock[i]>=1||spares.spare(i)){say(weapons[gun].name+' EMPTY',1.6);swapGun(i);return}}
 say('NO ROUNDS LEFT  //  Use your fists, take some from the fallen',2.4)
}
$('reload').onclick=reload
function swapGun(to=(gun+1)%weapons.length){
 if(!active||bare()||swap||rack||throwing||fist.act||to===gun)return
 next=to;swap=.44;loading=charging=0;zoom=false;$('sight').setAttribute('aria-pressed',false);beep(300,620,.1,'triangle')
}
// The arm. What the punch needs to know about the scene, the same way the squads do.
const brawl=()=>({player:cam.position,yaw,enemies,walls:level.walls,clear,surge:bare()?2.4:surge.mix,hurt,
 sound:(key,gain)=>key==='dash'?S.dash():S.arm(key,gain)||beep(130,34,.4,'sawtooth'),at:(key,at,gain)=>S.at(key,cam.position,yaw,at,gain,.035),kick:k=>{kick=Math.max(kick,k)},
 smash:(at,dir,reach)=>level.glass?.crash(at,dir,reach)||0,animate:(e,dt)=>animateTroop(e,dt,0,reflex.clock),full:()=>beep(420,1180,.12,'sine')})
function punch(){
 if(active&&filming())return breakout.strike()
 if(!active||ride||trap||emp||lift.busy||swap||rack||throwing)return false
 if(!swing(brawl()))return false
 loading=charging=0;zoom=false;$('sight').setAttribute('aria-pressed',false);return true
}
$('punch').onclick=punch
function armBlast(){
 if(!active||ride||trap||emp||lift.busy||swap||rack||throwing||!blow(brawl()))return false
 loading=charging=0;zoom=false;$('sight').setAttribute('aria-pressed',false);return true
}
$('blast').onclick=armBlast
function toggleCloak(){
 if(!active||unkitted()||trap||emp)return
 cloak.on=!cloak.on;S.cloak(cloak.on);$('cloak').setAttribute('aria-pressed',cloak.on)
}
const aimed=new V(),THROW=.62,LETGO=.27
let holding=0
function lob(kind){
 if(!active||unkitted()||ride||trap||emp||rack||swap||throwing||fist.act)return
 if(!pouch[kind]){S.dry();return}
 if(!dev.nades)pouch[kind]--;throwing=THROW;loading=charging=0;holding=kind
}
function letGo(){
 noise(.16,1800,.3,2);cam.getWorldDirection(aimed)
 toss(cam.position.clone().addScaledVector(aimed,.45).add(temp.set(-.22*Math.cos(yaw),-.12,.22*Math.sin(yaw))),aimed,temp.set(drive.vx*.5,0,drive.vz*.5),holding===1)
}
$('swap').onclick=()=>swapGun();$('cloak').onclick=toggleCloak;$('frag').onclick=()=>lob(0);$('shock').onclick=()=>lob(1)
$('sight').onclick=()=>{if(active){zoom=!zoom;$('sight').setAttribute('aria-pressed',zoom)}}
// Everything a key, a mouse button or the wheel can do; keybinds.js says which does what.
const DO={jump:doJump,dash:doDash,crouch:()=>{if(!ride)crouch(0)},leanLeft:releaseLean,leanRight:releaseLean,fire:()=>{firing=true},aim:()=>{zoom=true},reload,mode:selector,swap:()=>swapGun((gun+(wheelUp?weapons.length-1:1))%weapons.length),rifle:()=>swapGun(0),cannon:()=>swapGun(1),smg:()=>swapGun(2),frag:()=>lob(0),shock:()=>lob(1),punch,blast:armBlast,surge:boost,cloak:toggleCloak,pulse,slow,dev:toolbox,wipe:wipeLens,pause:()=>stop()}
function press(code){keys[code]=true;DO[action(code)]?.()}
function unpress(code){
 keys[code]=false;const a=action(code)
 if(a==='fire')firing=false
 if(a==='aim')zoom=false
}
let turned=0
let wheelUp=false
onwheel=e=>{if(active&&Math.abs(e.deltaY)>4&&e.timeStamp-turned>180){turned=e.timeStamp;wheelUp=e.deltaY<0;press('Wheel');wheelUp=false;keys.Wheel=false}}
onkeydown=e=>{
 if(e.repeat){if(active&&action(e.code))e.preventDefault();return}
 if(!active){
 if(dev.on&&action(e.code)==='dev'){toolbox();return}
 if(e.code==='Enter'){if($('panel').hidden&&(document.activeElement?.tagName!=='BUTTON'||document.activeElement.id==='start')){e.preventDefault();deploy()}}
 else if((e.code==='Escape'||e.code!=='Space'&&action(e.code)==='pause')&&!$('panel').hidden)$('back').click()
 return
 }
 if(e.code==='Escape'){stop();return}
 if(!e.ctrlKey&&!e.metaKey&&(action(e.code)||e.code.startsWith('Arrow')))e.preventDefault()
 press(e.code)
}
onkeyup=e=>unpress(e.code)
oncontextmenu=e=>e.preventDefault()
function look(dx,dy){
 const s=turn(zoom)
 yaw-=dx*s;pitch=T.MathUtils.clamp(pitch-dy*s,-1.25,1.25)
}
for(const [id,action] of [['duck',0],['leftLean',-1],['rightLean',1]]){
 $(id).onclick=()=>{if(active&&!ride)crouch(action)}
}
const touches={},taps=[]
let pointer='mouse'
// Buttons on the glass act the moment they are touched. Waiting for the click would lose them
// while a thumb is on the joystick, because an iPad only makes clicks out of one finger at a time.
const onScreen=e=>{const b=e.target.closest?.('#hud button');return b&&b.id!=='move'&&b.id!=='fire'?b:null}
onpointerdown=e=>{
 pointer=e.pointerType
 if(!active||pointer!=='touch')return
 const button=onScreen(e)
 if(button){taps.push({id:e.pointerId,x:e.clientX,y:e.clientY,t:Infinity});button.click();return}
 // The finger may land on the drawing inside a button, so ask for the button round it
 let id=e.target.closest?.('#hud button')?.id
 if((id==='move'||!id&&nearStick(e.clientX,e.clientY))&&!Object.values(touches).some(t=>t.id==='move')){id='move';joy=grip(e.clientX,e.clientY)}
 touches[e.pointerId]={id,x:e.clientX,y:e.clientY}
 if(id==='fire')firing=true
}
// The click that may still follow has already been acted on, and after Pause it would land on the menu.
addEventListener('click',e=>{
 if(!e.isTrusted)return
 for(let i=taps.length;i--;)if(taps[i].t<e.timeStamp-700)taps.splice(i,1)
 const i=taps.findIndex(t=>Math.hypot(t.x-e.clientX,t.y-e.clientY)<30)
 if(i>=0){taps.splice(i,1);e.stopImmediatePropagation();e.preventDefault()}
},true)
// Mouse events and not pointer events: with one button already down (aiming), a second
// press (firing) only ever comes as a mousedown.
onmousedown=e=>{
 if(!active||pointer==='touch'||onScreen(e))return
 if(e.button)e.preventDefault()
 if(!document.pointerLockElement)grab()
 press('Mouse'+e.button)
}
onmouseup=e=>{if(pointer==='touch')return;if(e.button>2)e.preventDefault();unpress('Mouse'+e.button)}
onpointermove=e=>{
 if(!active)return
 const t=touches[e.pointerId]
 if(t){
 let x=e.clientX-t.x,y=e.clientY-t.y
 if(t.id==='move')joy=steer(e.clientX,e.clientY)
 else{const k=2-1.2*(1-help.slow);look(x*k,y*k);t.x=e.clientX;t.y=e.clientY}
 }else if(e.pointerType==='mouse')look(e.movementX,e.movementY*flip('invert'))
}
onpointercancel=onpointerup=e=>{
 const t=touches[e.pointerId]
 if(t?.id==='move'){joy=[0,0];loosen()}
 if(t?.id==='fire')firing=false
 delete touches[e.pointerId]
 for(const t of taps)if(t.id===e.pointerId&&t.t===Infinity)t.t=e.timeStamp
}
const struck=new V()
function clear(a,b){
 const dist=a.distanceTo(b);ray.set(a,temp.subVectors(b,a).normalize())
 return !level.walls.some(w=>!w.glass&&ray.intersectBox(w,struck)&&struck.distanceTo(a)<dist)
}
// The rifle is automatic from the hip and down the sight. The selector sets it to single
// shots for careful aim: each pull fires one bolt, and holding it charges a heavy bolt
// that goes through everything in line.
function trigger_(){
 if(bare()){const now=pad.fire||firing;if(now&&!trigger)punch();trigger=!!now;return}
 const down=(pad.fire||firing)&&!swap&&!rack&&!throwing&&!fist.act,aiming=zoom||pad.focus
 if(!down){charging=0;trigger=false;return}
 if(gun===1&&!dev.auto){charging=0;if(!trigger){trigger=true;shoot()}return}
 if(gun){charging=0;trigger=true;shoot();return}
 if(weapons[gun].hot&&single){if(!trigger){trigger=true;shoot()}return}
 if(!aiming||!single){charging=0;trigger=true;shoot();return}
 if(!trigger){trigger=true;shoot();return}
 if(loading||cool>0)return
 if(charge<4){shoot();return}
 if(!charging)beep(120,900,.62,'sine')
 charging+=frameTime/.62
 if(charging>=1){charging=0;shoot(true)}
}
function selector(){
 if(!active||bare()||ride||emp||gun)return
 single=!single;charging=0;trigger=true;S.handle('cells');beep(single?720:1080,single?540:1320,.07,'square');say(single?'SINGLE SHOTS  //  Hold to charge':'RAPID FIRE',1.6)
}
$('mode').onclick=selector
let frameTime=0,blind=false // blind: the debug stepper skips drawing
let clang=0 // light rounds land too fast to ring every one
// where, dir: the point he was hit and the way it was going, when there is one.
function hurt(e,amount,kind,where,dir,part=''){
 if(!e.hp)return
 amount*=dev.damage/(e.boss?dev.bossHealth:dev.foeHealth)
 const loud=kind!=='light'||elapsed-clang>.1;if(loud)clang=elapsed
 if(e.guard&&shielded(e,amount,cam.position)){if(loud)S.at('clank',cam.position,yaw,e.p,.8);return}
 if(e.boss){const took=e.take(amount,kind);if(took>.4&&loud)S.robotHit(cam.position,yaw,e.p);if(took>0||!(took<=0)){const weak=part==='head';mark(e.hp?weak?'weak':'hit':'kill');if(!e.hp)bounty(e);if(weak){record.weak++;S.markHead()}}return}
 const weak=/head|core|eye/.test(part)
 e.flinch=.16
 if(e.memory!==undefined)e.memory=Math.max(e.memory,6)
 e.hp=Math.max(0,e.hp-amount)
 const flyer=e.drone||e.turret,middle=()=>e.g.visible||e.down<2?new V(e.p.x,flyer?e.p.y:Math.max(.35,1.15-e.down*1.1),e.p.z):null
 if(e.hp){
 mark(weak?'weak':'hit',part);if(weak)S.markHead()
 if(!loud)return
 if(e.sap&&kind!=='shock')ooze(e,kind==='light'?5:10,where,dir?.clone().negate())
 if(kind!=='shock')graze(e,where,dir,/heavy|cannon|blast/.test(kind)?2:kind==='light'?.6:1)
 ;(flyer?S.droneHit:S.robotHit)(cam.position,yaw,e.p)
 if(e.hp<2)fail(middle,.5)
 return
 }
 const silent=kind==='silent';if(!silent){(flyer?S.droneDie:S.robotDie)(cam.position,yaw,e.p);fail(middle,e.drone?2.2:1.6)}
 e.down=Math.max(e.down,.001);ruin(e,where,dir,part==='head'?kind+' head':kind);score++;mark(weak?'prime':'kill',part);if(weak){record.weak++;S.markHead()}S.markKill();record.kills++;bounty(e,weak,kind);if(kind==='punch'||kind==='slash')record.fists++;if(perk.drain&&/punch|slash|silent|thrown/.test(kind))life=Math.min(100,life+perk.drain);if(!bare()&&Math.random()<(e.turret?1:e.drone?.35:e.android?.65:.8))spares.drop(e.p.x,e.p.z,floorAt(e.p.x,e.p.z));if(silent){record.silent++;praise('Silent');buzz(.3,.6,160)}jolt(silent?.12:.07);if(!silent)beep(850,85,.42)
 if(e.turret){e.beam.visible=e.aura.visible=e.spot.visible=e.pulse.visible=false;burst(e.p,up,34,4.4);scrap(e.p,up,12)}
 if(e.android){burst(temp.set(e.p.x,1.3,e.p.z).clone(),up,22,3.6,0x7fdcff);scrap(temp,up,7)}
}
const up=new V(0,1,0),muzzleAt=new V(),aimAt=new V()
let quietUntil=0
const cars_=()=>{const c=inCar(cam.position);return !!c&&!!floor&&c.arrive&&!c.ends[1].open}
// Spare rounds lying about, more sent in for a long fight, and the pistol's own trickle once everything is dry.
let trickle=0
const gunless=()=>bare()||filming()||!!emp
function tickSupplies(dt,p,none){
 spares.tickSupplies(dt,{p,gun,took(n){S.own('ammo',.5);if(n)say('+'+n+' '+weapons[gun].name,1.3)}})
 if(none)return
 const all=stock.map((n,i)=>i===gun?charge:n)
 if((floor===5?fight:floor===12?iron:chief)?.phase==='fight'&&spares.resupply(dt,p,all,q=>canStand(temp.set(q.x,.5,q.z),.6)))say('AMMO DROPPED NEAR YOU',2)
 if(all.reduce((s,n)=>s+n,0)<3&&weapons.every((w,i)=>!spares.spare(i))){if((trickle+=dt)>2.2){trickle=0;if(gun===1)charge++;else stock[1]++}}else trickle=0
}
// Everything the squads, robots and grenades need to know about the scene.
const taught={} // how often each specialist has been explained
function field(){
 return {level,enemies,clear,move,say,player:cam.position,hidden:cloak.on||dev.unseen,vault:()=>{if(elapsed>quietUntil-.5)for(let i=0;i<2;i++)setTimeout(()=>beep(560,300,.3,'sawtooth'),i*330)},sheltered:cars_(),
 // Half noticed, then made out. Machines growl and lock on, and a soldier's visor does it for him.
 curious:e=>{if(elapsed>quietUntil){quietUntil=elapsed+1.2;S.at('droidScan',cam.position,yaw,e.p,.8)}},
 spotted:e=>{if(elapsed>quietUntil-.6){quietUntil=elapsed+1.6;S.at(e.android?'droidAlert':'droneAlert',cam.position,yaw,e.p,e.android?.95:.8,.04)}},time:reflex.clock,floorAt,
 reach:(from,dir)=>strikeAt(from,dir,level.walls,0).distance,
 sound:(key,at,gain)=>S.at(key,cam.position,yaw,at,gain),
 hum:(e,dt,on)=>S.droneNoise(e,cam.position,yaw,dt,on),
 crash:e=>{S.droneCrash(cam.position,yaw,e.p);burst(e.p,up,20,3)},
 fire:(e,spread)=>{
 // Soldiers have learned to shoot a little ahead of a man who is moving, better on every floor.
 const rank=floor>7?3.5:floor,ahead=e.duty&&floor!==5?Math.min(.95,.42+.09*rank+.12*mode.level)*cam.position.distanceTo(e.p)/26/dev.bolt:0;launch(level.root,e,ahead?aimAt.set(cam.position.x+drive.vx*ahead,cam.position.y,cam.position.z+drive.vz*ahead):cam.position,spread);S.enemyShot(e.turret?'sentry':e.drone?'drone':e.android||e.boss?'droid':'soldier',cam.position,yaw,e.p,true)||beep(100,28,.3,'sawtooth')},
 // A grenade on its way: a shout from whoever has it, then the throw.
 warn:e=>{S.at('hostile',cam.position,yaw,e.p,1.5);say('GRENADE  //  MOVE',1.6)},lob:(from,to)=>{hurl(from,to);S.at('dash',cam.position,yaw,from,.5)},
 // What the specialists do to him (foes.js). bare: strips the shield and keeps it down a while.
 told:taught,strike:(n,at)=>wound(n*mode.bite/1.7,at),kick:k=>{kick=Math.max(kick,k)},knock:(x,z)=>{drive.vx+=x;drive.vz+=z},bare:at=>{if(dev.god)return;if(shield.value>0){shield.burst=1;S.shieldBreak()}shield.value=0;shield.wait=Math.max(shield.wait,4.5);say('SHIELD GONE',1.6)},
 slam:e=>{wound(22*mode.boss,e.p);S.at('robotHit',cam.position,yaw,e.p,.9);kick=Math.max(kick,1.2);noise(.3,700,.9,2)}}
}
// Damage from somewhere: the shield takes it first.
function wound(amount,from){
 record.struck++;record.taken+=amount
 const side=Math.atan2(from.x-cam.position.x,-(from.z-cam.position.z))+yaw
 const had=shield.value,[through,broke]=absorb(amount*dev.harm,side)
 if(dev.god){shield.value=had;shield.wait=0;return}
 if(broke)S.shieldBreak()||noise(.5,4200,.7,2.4)
 else if(!through)noise(.12,3000,.3,3)
 buzz(through?.75:.3,through?.6:.5,through?190:90)
 if(through){life=Math.max(0,life-Math.ceil(through));record.wounds+=Math.ceil(through);damage=through>=9?.88:.63}
}
function detonate(g){
 const at=g.position.clone(),far=at.distanceTo(cam.position),ctx=field()
 if(g.shock){
 const hit=enemies.filter(e=>e.hp&&e.g.visible&&Math.hypot(e.p.x-at.x,e.p.z-at.z)<8.5)
 shock(at,hit);S.at('shock',cam.position,yaw,at,1.1,.03)
 // The charge burns out every machine in reach and leaves people twitching.
 for(const e of hit){stunned(e);if(e.drone||e.turret||e.android)hurt(e,99);else{e.stun=3.6;hurt(e,1,'shock')}}
 }else{
 blast(at);S.at('frag',cam.position,yaw,at,1.25,.025);level.glass?.blast(at,6.4)
 for(const e of enemies){
 if(!e.hp||!e.g.visible)continue
 const c=temp.copy(e.p).clone();if(!e.drone&&!e.turret)c.y=1
 const d=c.distanceTo(at)
 if(d<6.6&&(d<2.2||clear(c,at.clone().setY(at.y+.5))))hurt(e,Math.ceil(7*(1-d/7.4)),'blast',null,c.clone().sub(at).normalize())
 }
 if(g.foe){if(far<5.4&&clear(at.clone().setY(at.y+.5),cam.position))wound(Math.round(62*(1-far/6)*Math.min(1.25,mode.bite)),at)}
 else if(far<4)wound(Math.round(34*(1-far/4.6)),at)
 kick=Math.max(kick,2.6*Math.max(0,1-far/22))
 }
 buzz(Math.max(0,1-far/16),.7*Math.max(0,1-far/22),380);noiseAt(at,20,ctx);if(!floor)alarm(at)
 if(!g.shock&&level.doors?.shut&&at.distanceTo(level.doors.at)<5)breach(3)
}
// The goods entrance takes a grenade, a charged shot or three from the cannon.
function breach(power,point=level.doors.at){
 if(!level.doors.hit(power,point)){if(!power)say('ARMOURED  //  Charged shot, cannon or frag',3);return}
 S.at('blastDoor',cam.position,yaw,level.doors.at,1.3,.02);kick=Math.max(kick,2.4);say('BLAST DOORS DOWN')
 noiseAt(level.doors.at,24,field());level.changed()
}
function shoot(heavy=false){
 if(cool>0||loading)return
 if(dev.ammo)charge=weapons[gun].max
 const w=weapons[gun]
 if(!charge){S.dry();reload();return}
 if(!dev.ammo)charge-=heavy?4:1;const gap=w.gap/dev.rate;cool=heavy?.42/dev.rate:gun===2?gap+Math.max(-frameTime,Math.min(0,cool)):gap;kick=heavy?1.9:w.kick
 if(!floor)alarm(cam.position)
 noiseAt(cam.position,13*perk.hush*(cloak.on?perk.ghost:1),field())
 const indoors=floor>0||cam.position.z<-6,cannon=gun===1&&!w.light,wasp=gun===2
 if(cannon){S.cannon()||noise(.5,1400,1.2,2);beep(120,26,.4,'sawtooth');climb+=.075*dev.recoil}
 else if(wasp){rattle=.1;kick*=.75+.5*Math.random();climb+=.0045*dev.recoil;if(!S.smg(indoors)){beep(620,60,.05,'triangle');noise(.05,2600,.5,1.2)}}
 else if(!S.carbine(indoors)){beep(390,38,.2,'triangle');beep(110,25,.22,'sawtooth')}
 if(heavy){noise(.4,1500,.8,1.5);beep(210,32,.5,'sawtooth');climb+=.03*dev.recoil}
 const dir=cam.getWorldDirection(new V());if(wasp){const loose=w.stray[zoom||pad.focus?1:0]*(surge.mix>.5?.6:1);dir.x+=(Math.random()+Math.random()-1)*loose;dir.y+=(Math.random()+Math.random()-1)*loose;dir.z+=(Math.random()+Math.random()-1)*loose;dir.normalize()}
 const wall=strikeAt(cam.position,dir,level.walls,level.ceiling||0),found=[]
 const wide=(heavy?.62:cannon?.5:.4)*dev.wide,slack=(pad.using?1.3:pointer==='touch'?1.6:1.08)*Math.max(1,dev.wide)
 record.shots++;buzz(heavy?.8:cannon?.75:wasp?.12:.22,heavy?.6:cannon?.5:.3,heavy?170:cannon?150:55,heavy||cannon?1:wasp?.45:.6)
 for(const e of enemies)if(e.hp&&e.g.visible){
 if(e.probe){const h=e.probe(cam.position,dir);if(h&&clear(cam.position,h.point)){h.point.addScaledVector(dir,-.05);found.push({e,...h})}continue}
 const air=e.drone||e.turret,center=e.p.clone();if(!air)center.y=1.12-e.duck
 const dist=center.clone().sub(cam.position).dot(dir)
 if(dist<=0||dist>=100)continue
 const point=dir.clone().multiplyScalar(dist).add(cam.position)
 if(!air)center.y=T.MathUtils.clamp(point.y,.25,(e.tall||1.72)-e.duck)
 if(point.distanceTo(center)<wide+(e.girth||0)+dist*.009&&clear(cam.position,center)&&clear(cam.position,point))found.push({e,dist,point:point.lerp(center,.4).addScaledVector(dir,-.16)})
 }
 found.sort((a,b)=>a.dist-b.dist)
 const through=heavy||cannon
 if(!through)found.length=Math.min(1,found.length)
 if(found.length)record.hits++
 const last=through?null:found[0],reach=last?last.dist:wall.distance
 level.glass?.shoot(cam.position,dir,reach)
 for(const f of found){
 hit=.13;if(f.part)f.e.part=f.part;const spot=f.part?{part:''}:struckOn(f.e,cam.position,dir,level.root,slack);if(spot.point&&clear(cam.position,spot.point))f.point=spot.point;else if(spot.point)spot.part=''
 hurt(f.e,(heavy?4:w.near?w.damage*T.MathUtils.clamp(1.25-.25*f.dist/w.near,.5,1):w.damage)*perk.hot*worth(f.e,spot.part),heavy?'heavy':cannon?'cannon':wasp?'light':'',f.point,dir,spot.part)
 if(cannon&&!f.e.drone&&!f.e.turret&&!f.e.boss)move(f.e.p,dir.x*.7,dir.z*.7)
 }
 if(!last&&level.doors?.shut&&level.doors.box.distanceToPoint(temp.copy(dir).multiplyScalar(wall.distance).add(cam.position))<.12)breach(heavy?3:cannon?1:0,temp.clone())
 const to=last?last.point:dir.clone().multiplyScalar(wall.distance).add(cam.position)
 level.root.worldToLocal(flash.getWorldPosition(muzzleAt))
 fireBolt(muzzleAt,to,last?null:wall.solid?wall.normal:null,last?bleeds(last.e)?2:1:0,cannon?3:heavy?2.6:wasp||w.hot?.7:1,cannon||wasp||w.hot)
 if(through)for(const f of found)fireBolt(muzzleAt,f.point,null,bleeds(f.e)?2:1,1.4,cannon)
}
function move(p,dx,dz,flying=false){
 for(const [axis,amount] of [['x',dx],['z',dz]]){
 const old=p[axis];p[axis]+=amount
 if(!canStand(temp.set(p.x,flying?p.y:.5,p.z),flying?.78:.38))p[axis]=old
 }
}
function canStand(p,radius){
 const outside=!level.inside(p.x,p.z)&&!within(p.x,p.z)
 return !outside&&!level.walls.some(w=>w.distanceToPoint(p)<radius)
}
const floorAt=(x,z)=>level.heightAt?.(x,z)??0
function crashThrough(at,dir,reach){if(level.glass?.crash(at,dir,reach))kick=Math.max(kick,1.1)}
function update(dt){
 if(ride>0){
 ride=Math.max(0,ride-dt)
 if(ride>0)return
 const from=floor;enter(bound)
 $('ride').hidden=true
 beep(850,1170,.2);moved(from);if(!active)return
 }
 arrival=Math.max(0,arrival-dt);bend_(dt)
 frameTime=dt;elapsed+=dt;if(!filming())record.time+=dt;noteLeft-=dt;cool-=dt;damage=Math.max(0,damage-dt*2);kick=Math.max(0,kick-dt*8);hit-=dt
 // The echo of a burst comes once, when it stops
 if(rattle){rattle=Math.max(0,rattle-dt);if(!rattle)S.smgTail(floor>0||cam.position.z<-6)}
 if(throwing){const before=throwing;throwing=Math.max(0,throwing-dt);if(before>LETGO&&throwing<=LETGO)letGo()}
 if(swap){const before=swap;swap=Math.max(0,swap-dt);if(before>.22&&swap<=.22){stock[gun]=charge;gun=next;charge=stock[gun];arms.show(gun)}}
 if(rack){rack=Math.max(0,rack-dt);if(!cocked&&rack<RACK-.12){cocked=true;S.cock()}}
 if(loading>0){
 const w=weapons[gun],before=1-loading/w.load;loading=Math.max(0,loading-dt*dev.reload*perk.hands*(1+.7*surge.mix))
 for(const [at,cue] of w.cues)if(before<at&&1-loading/w.load>=at)S.handle(cue)||beep(420,180,.05)
 if(!loading)charge=dev.ammo?w.max:spares.feed(gun,charge)
 }
 if(trap>0){
 trap-=dt;keys={};joy=[0,0];firing=zoom=false;pad.x=pad.z=pad.turn=pad.tilt=0;pad.mode=pad.fire=pad.focus=false
 // The chip is in his hand for a moment. Then the lights go out, and come back red.
 if(trap<1.95&&!sprung){sprung=true;level.blackout();level.vault.spring();storySfx('alarm');S.at('blastDoor',cam.position,yaw,cam.position,.35);$('alarm').hidden=false}
 if(sprung){damage=.10+.08*Math.sin(elapsed*9);const s=1.95-trap;yaw+=dt*(s<.45?0:s<1.0?1.15:-.95);pitch+=(.20-pitch)*(1-Math.exp(-dt*2.4))}
 if(trap<=0){trap=0;challenged();return}
 }
 if(emp>0){emp+=dt;keys={};joy=[0,0];firing=zoom=false;pad.x=pad.z=pad.turn=pad.tilt=0;pad.mode=pad.fire=pad.focus=pad.jump=pad.dash=pad.swap=pad.frag=pad.shock=pad.cloak=false;pad.stance=undefined;$('hud').classList.add('burnt')}
 const cine=filming()&&breakout.eyes(),tank=$('tank');tank.hidden=!cine?.under;$('hud').classList.toggle('film',!!cine);if(cine?.under){tank.style.setProperty('--level',cine.level);tank.style.setProperty('--lids',cine.lids);tank.style.setProperty('--foam',cine.foam);tank.classList.toggle('broken',!!cine.broken)}drag=Math.max(0,drag-dt);const pinch=Math.min(tickFist(dt,brawl()),drag?T.MathUtils.lerp(1,dragTo,Math.min(1,drag*9)):1),fighting=fist.act&&fist.act!=='back'
 const aiming=(zoom||pad.focus)&&!fist.act
 const sensitivity=dt*.7*$('stickSpeed').value*(aiming?.47:1)*help.slow
 yaw-=pad.turn*Math.abs(pad.turn)*sensitivity
 pitch=T.MathUtils.clamp(pitch-flip('stickInvert')*pad.tilt*Math.abs(pad.tilt)*sensitivity*.78,-1.25,1.25)
 const k=a=>held(keys,a),glance=c=>keys[c]&&!action(c)?1:0
 look((glance('ArrowRight')-glance('ArrowLeft'))*dt*800,(glance('ArrowDown')-glance('ArrowUp'))*dt*600)
 {const thumbs=pad.using?1:pointer==='touch'?.55:0,h=assist(dt,{how:thumbs*$('aimHelp').value/6*(bare()||fighting||cine||lift.busy||trap||emp?0:1),p:cam.position,yaw,pitch,enemies,root:level.root,clear,aiming,hidden:unseen,busy:Math.hypot(pad.turn,pad.tilt)>.02||Math.hypot(pad.x,pad.z)>.1||Math.hypot(...joy)>.1});yaw+=h.yaw;pitch=T.MathUtils.clamp(pitch+h.pitch,-1.25,1.25)}
 const free=lift.busy||cine?0:numb?.35:fighting?(fist.target?0:.5):1,x=free*(k('right')-k('left')+joy[0]+pad.x),z=free*(k('back')-k('forward')+joy[1]+pad.z)
 if(pad.surge)boost()
 if(pad.stance!==undefined)crouch(pad.stance)
 if(pad.dash)doDash()
 if(pad.swap)swapGun()
 if(pad.mode)selector()
 if(pad.cloak)toggleCloak()
 if(pad.frag)lob(0)
 if(pad.shock)lob(1)
 const rise=climb*(1-Math.exp(-dt*22));climb-=rise;pitch=Math.min(1.25,pitch+rise)
 if(pad.jump&&$('take').hidden)doJump()
 const stanceNow=posture(k('leanRight')-k('leanLeft'))
 if(drive.slide>0){stanceNow.low=true;stanceNow.side=0}
 // Pushing the touch pad all the way sprints.
 const run=!stanceNow.low&&!stanceNow.side&&!aiming&&z<.1&&(pad.sprint||k('run')||Math.hypot(...joy)>1.45)
 const top=pace(run?'run':stanceNow.low?'crouch':aiming||stanceNow.side?'aim':'walk')
 const p=body(cam),shake=$('shake').value/5
 const beforeX=p.x,beforeZ=p.z
 advance(dt,p,x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw),top,level.walls,dev.ghost?()=>true:canStand,floorAt,crashThrough)
 if(fighting&&fist.target&&!lift.busy){
 // Eyes on whoever it is for, and one long step to bring them within arm's length.
 const e=fist.target,{x:ex_,z:ez_}=spot(e,p),dx=ex_-p.x,dz=ez_-p.z,d=Math.hypot(dx,dz)||1,k_=1-Math.exp(-dt*(fist.act==='hold'?3:15)),to=Math.atan2(-dx,-dz)-yaw,high=e.drone&&!e.turret?e.p.y:fist.act==='hold'?1.2+e.p.y*.5:1.24,near=e.boss?1.6:fist.move==='punch'?1.34:1.22
 yaw+=Math.atan2(Math.sin(to),Math.cos(to))*k_;pitch+=(Math.atan2(high-p.y,d)-pitch)*k_
 if(fist.act!=='hold'){const go=T.MathUtils.clamp(d-near,-.6,3)*(1-Math.exp(-dt*13));for(let i=0;i<3;i++)move(p,dx/d*go/3,dz/d*go/3)}
 }
 if(lift.facing){
 // Eyes on the button while he presses it.
 const [fx,fy,fz]=lift.facing,dx=fx-p.x,dz=fz-p.z,to=Math.atan2(-dx,-dz)-yaw,k_=1-Math.exp(-dt*6)
 yaw+=Math.atan2(Math.sin(to),Math.cos(to))*k_;pitch+=(Math.atan2(fy-p.y,Math.hypot(dx,dz))-pitch)*k_
 }
 const power=tickSurge(dt);if(power==='full')beep(520,1560,.3,'triangle');if(power==='spent')S.overdrive(false)
 const flat=1-Math.abs(swap/.22-1)
 arms.pose({dt,t:elapsed,p,yaw,pitch,aim:aiming,run,advance:Math.hypot(p.x-beforeX,p.z-beforeZ),strafe:x,loading:loading?1-loading/weapons[gun].load:0,kick:kick*dev.recoil,damage,shake,drive,charging,gun,stow:bare()?1:emp?Math.min(1,emp*1.5):swap?flat:lift.stow*.72,rack:rack?1-rack/RACK:0,toss:throwing?1-throwing/THROW:0,press:lift.press,punch:fist,surge:surge.mix})
 // Something very heavy has come down: the picture shudders and settles
 if(jolting>.004){cam.rotation.z+=.0032*jolting*shake*Math.sin(elapsed*2.1)+.0010*jolting*shake*Math.sin(elapsed*23);p.y+=.004*jolting*shake*Math.sin(elapsed*41)}
 if(quake>.01){quake=Math.max(0,quake-dt*(quake>1?2.6:1.5));const q=shake*Math.min(1.6,quake)**2;cam.rotation.z+=.022*q*Math.sin(elapsed*43);cam.rotation.x+=.016*q*Math.sin(elapsed*57+1);p.y+=.035*q*Math.sin(elapsed*67)}
 if(lift.shake>.004){cam.rotation.z+=.0035*lift.shake*Math.sin(elapsed*31);p.y+=.006*lift.shake*Math.sin(elapsed*47)}
 arms.tick(dt,elapsed)
 rush=T.MathUtils.damp(rush,drive.dash>0?1:drive.slide>0?.62:drive.speed>9?.34+.2*surge.mix:0,drive.dash>0?26:7,dt)
 const bodyX=p.x,bodyZ=p.z
 if(cine){cam.position.set(cine.x,cine.y,cine.z);yaw=T.MathUtils.clamp(yaw,-cine.turn,cine.turn);pitch=T.MathUtils.clamp(pitch,-cine.tilt,cine.tilt);if(cine.nod!==undefined)pitch+=(cine.nod-pitch)*(1-Math.exp(-dt*7))}
 peek(cam,yaw,dt,stanceNow,canStand)
 const deltaWorld=step(dt,pad.using,pinch),worldTime=reflex.clock
 const outdoors=!floor&&p.z>-6
 lensAmt=updateLens(dt,outdoors?1:0,Math.hypot(p.x-beforeX,p.z-beforeZ)/dt)
 flashV=0
 S.ambience(outdoors,floor,reflex.mix>.5||fist.mix>.4);S.music(floor,!$('boss').hidden,hunted,dt);S.rumble(jolting,level.outside);S.alarm(!outdoors&&level.alarmed()&&!level.hold)
 level.update(worldTime,dt*pinch,p)
 if(level.vault&&!trap)wakeRoom(p)
 const use=!!(k('use')||pad.take||take)
 tickLifts(dt,p,use&&!trap,lifts);if(level.lab)escape(dt,p,use,worldTime,stanceNow.low);else if(level.grid)grid(dt,p,use,worldTime);if(use&&lift.press)take=false
 if(!active||ride)return
 flash.visible=kick>.54&&!bare()
 arms.update({dt,bare:bare()?{film:breakout.scene(),punch:fist,move:Math.min(9,Math.hypot(bodyX-beforeX,bodyZ-beforeZ)/Math.max(.001,dt)),run}:null,rounds:charge,max:weapons[gun].max,loading:loading?1-loading/weapons[gun].load:0,rack:rack?1-rack/RACK:0,toss:throwing?1-throwing/THROW:0,kick,slow:reflex.mix,t:elapsed,press:lift.press,punch:fist,grab:lift.grab,surge:surge.mix,charge:charging})
 flash.position.copy(arms.muzzles[gun]);flash.scale.setScalar([.5,1.15,.42][gun])
 if(!floor){
 outside(worldTime,dt,p,outdoors,deltaWorld,cam)
 scene.getObjectByName("wetRoad").visible=p.z>-6||Math.cos(yaw)<.8
 }
 trigger_()
 if(!active)return
 const impact=incoming(deltaWorld,p,level.walls,level.glass)
 if(impact&&!(fighting&&(fist.target||fist.wide)))wound(impact,temp.set(p.x+incoming.x,0,p.z+incoming.z))
 if(tickShield(dt))beep(260,980,.55,'sine')
 tickShots(dt*pinch,cam,dt);tickThrown(deltaWorld,brawl());tickGore(deltaWorld);tickTrails(deltaWorld)
 tickSupplies(deltaWorld,p,gunless())
 tickGrenades(deltaWorld,cam,{walls:level.walls,height:floorAt,smash:(from,dir,len)=>level.glass?.shoot(from,dir,len),
 touching:q=>enemies.some(e=>e.hp&&!e.dormant&&e.g.visible&&Math.hypot(e.p.x-q.x,e.p.z-q.z)<.55&&Math.abs((e.drone||e.turret?e.p.y:.95)-q.y)<(e.drone||e.turret?.6:.95)),
 clink:g=>{if(g.v.length()>1.5)S.at('clank',cam.position,yaw,g.position,.35)},boom:detonate})
 if(presence(deltaWorld,{low:stanceNow.low,speed:drive.speed,air:drive.air})&&floor)noiseAt(p,7*perk.steps*(cloak.on?perk.ghost:1),field())
 if(level.veil)me.k*=1-.68*level.veil.k // the fog off the coolant hides him
 battle(deltaWorld,p,worldTime,field())
 eyes(enemies,p,yaw,!cloak.on&&!cine)
 staff(deltaWorld,p,worldTime,{level,hidden:cloak.on||dev.unseen||filming(),clear,yaw,say,shout:at=>noiseAt(at,9,field())})
 if(floor===5){fight.tick(bossTime(fight,deltaWorld),p,worldTime);if(!active)return;bossBar(fight)}
 if(floor===12){iron.tick(bossTime(iron,deltaWorld),p,worldTime);bossBar(iron)}
 if(chief){chief.tick(bossTime(chief,deltaWorld),p,worldTime);bossBar(chief);if(chief.down&&!$('boss').hidden)$('boss').hidden=true}
 if(!floor&&!forked&&p.z<33){forked=true;checkpoint.save({floor:0,z:34,gun,life});say('CHECKPOINT  //  THE FORK')}
 if(life<=0){stop('Signal lost');return}

 if(level.stairs&&bodyZ<level.stairs.top){ascend(Math.min(5,floor+2),'STAIRWELL');return}
 const final=floor===5,[ex,ez]=final?floors[5].exit:[0,0],near=final&&level.vault.ready&&Math.hypot(bodyX-ex,bodyZ-ez)<2.2
 const prompt=final?near&&!trap?'Take chip':'':level.lab?labPrompt:lift.prompt
 $('take').hidden=!prompt;$('take').classList.toggle('low',final)
 if(prompt)$('take').textContent=(pad.using?'A / ×  ':matchMedia('(pointer:coarse)').matches?'':'['+keyOf('use')+']  ')+prompt
 if(near&&!trap&&use){beep(340,1060,.65);trap=2.7;fight.start();level.changed();level.vault.take(p);sprung=false;$('take').hidden=true;return}
 take=false
 const [tx,tz,words,far]=goal(p,ex,ez)
 const angle=Math.atan2(tx-p.x,p.z-tz)+yaw
 task(words,Math.ceil(far??Math.hypot(tx-p.x,tz-p.z)),angle);vitals(life,shield.value/perk.shield*100,drive.charges);counter(dt)
 const finger=matchMedia('(pointer:coarse)').matches,cue=(a,button)=>pad.using?button:finger?'':keyOf(a)
 const cell=$('surge'),full=surge.charge>=1&&!surge.left;cell.style.setProperty('--meter',surge.charge*100+'%');cell.classList.toggle('ready',full);cell.classList.toggle('engaged',surge.left>0)
 cell.hidden=!full&&!surge.left;{const key=cue('surge','R3'),word=surge.left?'Overdrive '+surge.left.toFixed(1)+'s':'Overdrive';if(cell.firstElementChild.textContent!==key)cell.firstElementChild.textContent=key;if(cell.lastElementChild.textContent!==word)cell.lastElementChild.textContent=word}
 watched(dt)
 const jab=$('punch');jab.hidden=!(fist.near||fist.act&&fist.target&&!pad.using&&matchMedia('(pointer:coarse)').matches)||lift.busy||!!trap||!!emp||!$('take').hidden;if(!jab.hidden){const key=pad.using?'X':matchMedia('(pointer:coarse)').matches?'':keyOf('punch');if(jab.firstElementChild.textContent!==key)jab.firstElementChild.textContent=key;const word=upcoming();if(jab.lastElementChild.textContent!==word)jab.lastElementChild.textContent=word}
 $('blast').hidden=!fist.got;if(fist.got)tile('blast',cue('blast','LT+X'),'Blast',{value:fist.wave>=1?'':Math.floor(fist.wave*100)+'%',meter:fist.wave,off:fist.wave<1})
 rounds(charge,weapons[gun].max,!!loading,dev.ammo?'∞':spares.spare(gun));$('mode').hidden=!!gun;$('mode').dataset.single=single;$('mode').children[1].textContent=single?'単':'連';tile('mode',pad.using&&!aiming?'':cue('mode','D-pad ↑'),single?'Single':'Rapid')
 tile('cloak',cue('cloak','↓'),'Cloak',{on:cloak.on});tile('frag',cue('frag','←'),'Frag',{value:pouch[0],off:!pouch[0]});tile('shock',cue('shock','→'),'Shock',{value:pouch[1],off:!pouch[1]})
 tally(floor===5||level.lab||!floor?[]:roll(),floor===5||level.lab||!floor?9:dt)
 $('hud').classList.toggle('cloaked',cloak.on);$('hud').classList.toggle('bare',bare());$('hud').classList.toggle('arriving',rack>RACK*.25)
 $('hint').textContent=noteLeft>0?note:arrival>0?tag(floor)+'  '+floors[floor].name+(level.lab?'':'  //  ')+(floor===5?'K-09 LOCATED':level.lab?'':'CHECKPOINT'):floor===5?(trap&&sprung?'VAULT SEALED  //  INTRUSION DETECTED':emp?'EMP  //  ALL SYSTEMS LOST':fight.phase==='quiet'?'No guards. No drones. Too quiet.':''):level.lab||floor?'':elapsed<5?'Recover K-09 from the 05F server vault':p.z>25&&p.z<38&&p.x>-7.33?'←  BACK ENTRANCE, blast doors    /    FRONT ENTRANCE, heavy guard  ↑':!charge?'Recharge':''
 {const g=danger(p),n=$('nade');n.hidden=!g;if(g){n.style.setProperty('--turn',(Math.atan2(g.x-p.x,p.z-g.z)+yaw)+'rad');n.lastElementChild.textContent='Grenade  '+Math.ceil(g.far)+' m'}}
 aim(hit>0);$('dot').style.opacity=aiming&&!(hit>0)?0:''
 quad.uniforms.depthFrame.value=rt.depthTexture;quad.uniforms.rush.value=rush;quad.uniforms.cloak.value=cloak.mix;quad.uniforms.aspect.value=cam.aspect
 quad.uniforms.film.value=0;quad.uniforms.slowMo.value=Math.max(reflex.mix,fist.mix);quad.uniforms.time.value=elapsed;quad.uniforms.damage.value=damage
 quad.uniforms.bokeh.value.y=0;quad.uniforms.lensAmt.value=lensAmt;quad.uniforms.flash.value=flashV;quad.uniforms.emp.value.set(emp?.35+.65*Math.exp(-emp*.8):numb*.7,emp?1.6*Math.exp(-emp*3.2):0);quad.uniforms.focus.value=T.MathUtils.damp(quad.uniforms.focus.value,aiming?1:0,8,dt)
 if(blind)return
 const sink=emp?.62*T.MathUtils.smoothstep(emp,.25,1.5):0;cam.position.y-=sink;if(sink)cam.rotation.z+=.1*sink;cam.updateMatrixWorld();if(floor)outlook(renderer,cam,cam.position)
 renderer.setRenderTarget(rt);renderer.render(level.world,cam);analyse(renderer,cam,rt,enemies,elapsed,pad,reflex.left);renderer.setRenderTarget(null);renderer.render(post,cam);cam.position.y+=sink
}
const lifts={load:(to,car)=>{const from=floor;enter(to,{car});if(car.kind==='tunnel')arrive();moved(from)},
 sound:(key,at,gain,rate)=>S.at(key,cam.position,yaw,at,gain,.06,rate),
 opened:c=>{beep(880,1320,.16);arrive();if(c.kind==='scan'&&!cloak.on){noiseAt(new V(c.x,1,c.z-c.spec.d),17,field());say('SCANNER  //  UNKNOWN PERSON')}else if(c.kind==='scan')say('SCANNER  //  NOBODY THERE')},
 scanned:()=>beep(300,1500,1.5,'sawtooth')}
// Throwing a relay: he takes the handle and pushes it home, and the floor wakes up.
let handle=null
// A relay thrown, a valve opened, a core gone or a copy made: what it opens and who it wakes
function thrown(r,loud=16){
 const g=level.grid,j=r.i;g.throw(r);S.overdrive(true)
 say(g.live?g.words.done:g.words.step+' '+g.on+' / '+g.total+'  //  '+g.words.open,4)
 if(loud)noiseAt(new V(r.x,1,r.z),loud,field())
 const cold=level.vented?.(j,enemies);if(cold)S.at('tankFlood',cam.position,yaw,r,.8)
 // The guns on the ceiling hung on that core
 if(r.core)for(const e of [...enemies])if(e.turret&&!e.boss&&e.hp&&Math.abs(e.p.z-r.e.p.z)<13)hurt(e,1e6)
 // The surge trips the vaults on the far side of the wall.
 const next=level.cabinets.filter(c=>!c.called&&c.z<r.z+(g.live?9:0)&&c.unit?.hp).sort((a,b)=>b.z-a.z).slice(0,2)
 next.forEach((c,i)=>{c.unit.wakeIn=1.6+i*1.1})
}
// A core shot to pieces is heard all over the floor
function coreGone(r){
 const at=new V(r.e.p.x,r.e.p.y,r.e.p.z);S.at('robotDie',cam.position,yaw,at,1);S.at('tankFlood',cam.position,yaw,at,.7);kick=Math.max(kick,1.2)
 blast(at);thrown(r,26)
}
function grid(dt,p,use,t){
 const g=level.grid,at=g.near(p)
 level.alive?.here(p)
 g.tick(dt,t,(event,door)=>{
 if(event==='start')S.at(door===g.vault?'blastDoor':'serviceDoor',cam.position,yaw,door===g.vault?door:p,door===g.vault?1:.8)
 else if(door===g.vault){say('LIFT VAULT OPEN',3);beep(520,1560,.3,'triangle')}
 level.changed()})
 if(handle){
 // Up to the handle, a grip, a hard pull down towards him, and let go.
 handle.t+=dt;const t=handle.t,soft=T.MathUtils.smoothstep,down=soft(t,.50,.84)**1.5;lift.busy=true;lift.press=.5*soft(t,0,.3)*(1-soft(t,1.12,1.5))||.001
 handle.r.pull(down);lift.grab={at:handle.r.grip,hold:soft(t,.08,.40)*(1-soft(t,1.06,1.36)),open:t<.26?1:t<.44?1-soft(t,.26,.44):soft(t,1.02,1.12),tilt:-2.08-.5*down};lift.facing=[handle.r.x+.1,1.60-.50*down,handle.r.z-.9]
 const k=1-Math.exp(-dt*7);p.x+=(handle.r.x+.20-p.x)*k;p.z+=(handle.r.z+.26-p.z)*k
 if(!handle.r.on&&!handle.r.live&&handle.t>.80){
 S.at('liftButton',cam.position,yaw,handle.r,1);kick=Math.max(kick,.9)
 if(handle.r.uplink){handle.r.start();say('COPYING  //  STAY INSIDE THE RING',3.4);noiseAt(new V(handle.r.x,1,handle.r.z),9,field())}
 else thrown(handle.r,handle.r.core?0:16)
 }
 if(handle.t>1.5){handle=null;lift.grab=null}
 }else if(at&&!lift.prompt){lift.prompt=g.words.take;if(use)handle={r:at,t:0}}
 const up=g.next
 if(up?.live){
  const near=up.copy(dt,p),pct=Math.floor(up.k*100);if(!near&&up.near!==false)say('TOO FAR  //  THE COPY HAS STOPPED',2.6)
  up.near=near;if(near&&Math.floor(up.k*11)!==up.beat){up.beat=Math.floor(up.k*11);beep(620+30*up.beat,900,.05,'sine')}
  if(pct>=100){up.near=up.beat=undefined;thrown(up,12)}
 }
}
// ---------------------------------------------------------------- developer mode (dev.js)
// The key, the View button and the mark on the screen: out of the game onto the page, and back again.
function toolbox(){
 if(!dev.on)return
 if(active){stop();panel('Developer')}else if($('panel').hidden)panel('Developer');else if(paused&&!$('dev').hidden)deploy(pad.using)
}
$('devTag').onclick=toolbox
let lent=false,readIn=0 // lent: the arm blast is his only while the switch is on
const bossTime=(boss,dt)=>boss.phase==='fight'?dt*(dev.freeze?.001:dev.bossSpeed):dt
function bend_(dt){
 drive.roof=(level.ceiling||13)-1.9
 if(dev.dashes)drive.charges=2
 if(dev.surge&&!surge.left)surge.charge=1
 if(dev.slow&&!reflex.left)reflex.cool=0
 if(dev.blast&&!unkitted()){if(!fist.got){gift();lent=true}fist.wave=1}else if(lent){lent=false;fist.got=false}
 if((readIn-=dt)<=0){readIn=.25;const el=$('devTag'),p=cam.position,awake=enemies.filter(e=>e.hp&&!e.dormant&&!e.held)
 el.hidden=!dev.on
 if(dev.on){const text=dev.read?'DEV   '+Math.round(1000/frameMs)+' fps   '+rt.width+' x '+Math.round(rt.height)+'\n'+tag(floor)+'   x '+p.x.toFixed(1)+'   z '+p.z.toFixed(1)+'   up '+drive.feet.toFixed(1)+'\n'+drive.speed.toFixed(1)+' m/s   '+awake.length+' enemies up, '+awake.filter(e=>e.memory>0||e.lock).length+' see you':'DEV';if(el.textContent!==text)el.textContent=text}}
}
// What the upgrades and the developer page make of his magazines.
function fit(){if(magazines(...[dev.rifle,dev.pistol,dev.uzi].map(n=>Math.round(n*perk.mags)))&&renderer&&level&&kitted==='own'){stock=weapons.map(w=>w.max);charge=stock[gun];loading=0}}
onBuy(()=>{fit();if(!active&&!paused)resetShield()})
onTune(()=>{
 fit()
 if(!dev.on&&!active&&!paused){runOver();if(staged||fallen||level)offers()}
})
function refill(){
 life=100;resetShield();stock=weapons.map(w=>w.max);charge=stock[gun];loading=0;spares.fill();pouch=[POUCH+perk.nades,POUCH+perk.nades];surge.charge=1;reflex.cool=0;if(fist.got)fist.wave=1
 return 'Health, shield, ammo, grenades and powers are full.'
}
function clearFloor(){
 let n=0
 for(const e of enemies){if(!e.hp||e.boss||e.held)continue;n++;if(e.dormant){e.hp=0;e.down=e.settle=1;e.g.visible=false}else hurt(e,1e6)}
 return n?n+' down.':'Nobody is left here.'
}
const ATTACKS=[['Main gun','gun'],['Claw','stomp'],['Rockets','rockets'],['Charge','charge'],['Leg sweep','sweep'],['Belly slam','slam'],['Arc','arc']]
const deeds=()=>[['Fill me up',refill],['Knock out everyone',clearFloor],...(floor===12&&iron?.phase==='fight'?[['Spider: knock down',()=>{iron.knock();deploy(pad.using)}],...ATTACKS.map(([name,order])=>['Spider: '+name,()=>{iron.order(order);deploy(pad.using)}])]:[]),...(chief?.phase==='fight'?chief.orders.map(([name,order])=>['Gunship: '+name,()=>{chief.order(order);deploy(pad.using)}]):[])]
// Every place in the game. A jump ends the run he is in.
function go(from){if(paused)stop('Aborted');deploy(pad.using,true,from)}
const places=()=>[['Street',{floor:0,life:100,gun:0}],['The fork',{floor:0,z:34,life:100,gun:0}],...[[6,'scan'],[7,'tunnel'],[1],[2],[3],[4],[5]].map(([n,kind='main'])=>[n===5?'Kurogane':floors[n].name,{floor:n,kind,life:100,gun:0}]),
 ...Object.keys(breakout.PLACES).map(at=>[at==='hangar'?'Iron spider':breakout.PLACES[at][2],escapeFrom(at)])].map(([name,from])=>[name,()=>go(from)])
let forked=false
// The laboratory: breakout.js runs the rooms, this lends it the hands, the noises and the way on.
let labPrompt='',numb=0
const bare=()=>!!level?.lab&&breakout.gear()==='none'
const unkitted=()=>!!level?.lab&&breakout.gear()!=='own'
const filming=()=>!!level?.lab&&!!breakout.scene()
// Puts the right guns in his hands: his own, the army's, or none.
let kitted='own'
function outfit(what){
 if(loot)loot.visible=false
 $('hud').classList.toggle('army',what==='army')
 if(what==='none'||what===kitted)return
 kitted=what;supply(what==='army');arms.issue(what==='army');gun=0;swap=loading=0;arms.show(0);stock=weapons.map(w=>w.max);charge=stock[0];spares.fill()
}
// The rifle and pistol the last man in the ward was carrying, lying where he fell
let loot
function leaveGuns(at){
 if(!loot){loot=dropped(neonEnvironment(renderer));glow(loot,0,.25,0,1.5,1,0xffb45a).material.opacity=.4}
 loot.position.set(at.x,0,at.z);level.root.add(loot);loot.visible=true
}
// A stun prod: the shield takes it, but his arms and legs go for a moment.
function zapped(e){
 if(drive.dash>0)return
 wound(16,e.p);numb=.6;kick=Math.max(kick,1.5);S.at('shock',cam.position,yaw,e.p,.7,.05);fork(temp.copy(e.p).setY(1.2).lerp(cam.position,.55),.5,0x7fdcff)
}
// The last picture: his hands are gone from it, he faces the city, and it stays behind the menu.
function farewell(){
 const [x,z,look,tilt]={15:[8.4,-57,.6,.03],18:[-.2,-45.6,0,.10],21:[0,-45,0,.10],22:[-1.4,-77.4,-.1,.06]}[floor]||[cam.position.x,cam.position.z,.6,.16]
 cam.position.set(x,floor>12?1.8:cam.position.y,z);cam.rotation.set(pitch=tilt,yaw=look,0);cam.updateMatrixWorld();rig.visible=false;quad.uniforms.damage.value=0
 renderer.setRenderTarget(rt);renderer.render(level.world,cam);renderer.setRenderTarget(null);renderer.render(post,cam);rig.visible=true
}
let stooped=false
function escape(dt,p,use,time,low){
 stooped=low
 if(use&&/^Punch/.test(labPrompt)&&!fist.act)punch(),use=false
 numb=Math.max(0,numb-dt)
 labPrompt=breakout.tick(dt,p,{use,hit:fist.act==='jab'&&fist.t+frameTime>=.08,time,low,say,life,enemies,p,player:p,clear,move,hidden:cloak.on||dev.unseen,zap:zapped,drop:leaveGuns,hurt,arm:outfit,
 sound:(key,at,gain,rate)=>S.at(key,cam.position,yaw,at,gain,.03,rate),yaw,kick:k=>{kick=Math.max(kick,k)},gift(){lent=false;gift()},going:[...joy,pad.x,pad.z].some(v=>Math.abs(v)>.4)||['forward','back','left','right'].some(k=>held(keys,k)),pip:(f,k)=>beep(f,f,.09+.05*k,'sine'),teach:()=>say('ARM BLAST  ['+(pad.using?'LT + X':matchMedia('(pointer:coarse)').matches?'BLAST button':keyOf('blast'))+']  //  Throws back everyone near you',6),
 moving:Math.hypot(drive.vx,drive.vz)>.6,leave:(to,way)=>ascend(to,way),walker:iron,boss:chief,meet(){chief.come();nameBoss(chief.kanji,chief.name)},wound,fill:refill,shake:v=>{jolting=v},descend:descends,next:!!floors[floor+1],film:perform,credits,end:(words,stay,last='You are out')=>{if(!stay)breakout.forget();parting=words;farewell();stop(last);if(last==='The end')grade(6)}})
}
// Which way next, for the line at the top of the screen.
function goal(p,ex,ez){
 // The laboratory gives places just short of a door, so the way there bends round the corners until he is at it
 if(level.lab){const [x,z,label]=breakout.goal(p),d=Math.hypot(x-p.x,z-p.z);return [...(floor>10||d<2.6||filming()?[x,z]:toward(p,{x,z})),label,d]}
 if(floor===5)return fight.phase==='fight'?[fight.k.p.x,fight.k.p.z,NAME]:fight.phase==='storm'?[level.gates[0].x,level.gates[0].z,'SECURITY INBOUND']:[ex,ez,'05F  /  Recover K-09']
 const c=inCar(p)
 if(c&&!c.arrive&&c.kind!=='tunnel')return [c.x,c.z-c.spec.d,c.kind==='scan'?'Security scan':'Press the button']
 if(!floor){
 if(p.x<-9.2&&p.z<35)return p.z>25&&p.x>-11.8?[-14.4,30,'Turn into the alley']:[level.doors.at.x,-6,level.doors.shut?'Blast the doors open':'Goods bay']
 return p.z>36?waypoint(p):[0,-6,'Front entrance']
 }
 const g=level.grid,e=level.exits[0]
 if(g){
 if(level.stairs?.room(p))return [level.stairs.x,level.stairs.top-.6,'Stairs to '+tag(Math.min(5,floor+2))]
 if(!g.live){const r=g.next;if(r.live)return [r.cx,r.cz,'Copying  '+Math.floor(r.k*100)+' %'+(r.near===false?'  /  GO BACK':''),Math.hypot(r.cx-p.x,r.cz-p.z)];return [...toward(p,r),g.words.goal+' '+(g.on+1)+' / '+g.total,Math.hypot(r.x-p.x,r.z-p.z)]}
 return [...toward(p,{x:e.x,z:e.z+2}),tag(floor)+'  /  Lift to '+tag(e.to)+'   •   Side door: stairs to '+tag(Math.min(5,floor+2)),Math.hypot(e.x-p.x,e.z-p.z)]
 }
 return [e.x,e.z,tag(floor)+'  /  '+(e.kind==='service'?'Service lift':'Lift')+' to '+tag(e.to)]
}
// The next corner on the way there, looked up a few times a second.
let bend=null,bendIn=0
function toward(p,at){
 if((bendIn-=frameTime)<=0||!bend){bendIn=.25;const way=level.route(p,at);bend=way?.find(q=>Math.hypot(q.x-p.x,q.z-p.z)>1.6)||at}
 return [bend.x,bend.z]
}
function nameBoss(kanji,name){$('boss').firstElementChild.innerHTML='<b lang="ja">'+kanji+'</b><em>'+name+'</em>';$('boss').hidden=false}
let told=''
function bossBar(fight){
 const el=$('boss');if(el.hidden)return
 const w=fight.phase==='fight'&&fight.tell?.(),q=$('tell'),name=w?w[0]:'';if(name!==told){told=name;q.hidden=!w;if(w){q.firstElementChild.textContent=w[0];q.children[1].textContent=w[1];q.style.setProperty('--tone','#'+w[2].toString(16).padStart(6,'0'))}}if(w)q.lastElementChild.style.transform='scaleX('+w[3].toFixed(3)+')'
 el.style.setProperty('--hp',fight.hp()*100+'%');el.style.setProperty('--guard',fight.shield()*100+'%');el.dataset.stage=fight.stage;el.classList.toggle('beaten',fight.phase!=='fight')
}
// Has anyone made him out? Shown under the goal so he can choose his moment.
let watch='',hunted=false
function watched(){
 let top=0
 if(floor!==5)for(const e of enemies)if(e.hp&&e.g.visible&&!e.dormant)top=Math.max(top,e.callIn>0?3:e.lock||e.memory>0?4:e.duty?e.heard||e.heat>.3?2:1:1)
 hunted=top>2
 const now=['','unseen','wary','calling','hunted'][top]
 if(now!==watch){watch=now;const el=$('seen');el.className=now;el.textContent={'':'',unseen:'Unseen',wary:'They noticed something',calling:'Seen  /  Calling it in',hunted:'Spotted'}[now]}
}
const roll=()=>{
 const left=k=>enemies.filter(e=>e.hp&&!e.dormant&&k(e)).length
 return [[left(e=>!e.drone&&!e.turret&&!e.android&&!e.foe),'soldier'],[left(e=>e.foe),'specialist'],[left(e=>e.android),'robot'],[left(e=>e.drone),'drone'],[left(e=>e.turret&&!e.boss),'turret']]
}
const listen=now=>{poll(now,active,()=>stop(),()=>$('start').click(),reload,pulse,slow,aimed=>aimed&&anyoneNear(brawl())?armBlast():(fist.near||fist.act)&&punch());if(pad.view&&dev.on)toolbox()}
let last=performance.now(),frozen=false
function loop(now){
 if(isLost())return
 const live=active||story.playing()||!!warm&&!warm.off&&!warm.ahead
 running(live)
 // No faster than the step allows, so the card gets a rest between frames
 if(q().fps&&now-last<1000/q().fps-3){requestAnimationFrame(loop);return}
 const ms=now-last,dt=Math.max(.0001,Math.min(.08,ms/1000));last=now
 if(story.playing()){if(!frozen){if(story.rolling())keepPace(dt,ms);story.tick(dt)}inStory=true;S.storyMix(true)}
 else{if(inStory){swallowPad();inStory=false;S.storyMix(false);if(!active)S.menuAmbience()}listen(now)}
 if(active){if(!frozen){keepPace(dt,ms);update(Math.min(.08,dt*dev.time))}}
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
