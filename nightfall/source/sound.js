// Recorded sound: gunshots from The Dons of London, ElevenLabs rain, thunder,
// metal drone clanks, metallic robot hits and failures, and the HACHI-36 submachine gun. Files live in public/audio
// (copied to ../audio by the build) and are fetched once on first use.
import {makeScore,levelPiece,bossPiece} from './score'
import {recordingOf,neededOn} from './spoken'
const V='?v=7'
const FILES={
 carbine:['carbine1','carbine2','carbine3'],carbineStreet:['carbine-street'],carbineRoom:['carbine-room'],
 guard:['guard1','guard2','guard3'],guardFar:['guard-far'],
 droneGun:['drone-gun1','drone-gun2','drone-gun3'],droneGunFar:['drone-gun-far'],
 droidGun:['droid-gun1','droid-gun2','droid-gun3'],droidGunFar:['droid-gun-far1','droid-gun-far2'],droidCharge:['droid-charge1','droid-charge2'],
 sentryGun:['sentry-gun1','sentry-gun2','sentry-gun3'],sentryLock:['sentry-lock'],klaxon:['klaxon'],
 droidAlert:['droid-alert1','droid-alert2','droid-alert3','droid-alert4'],droidScan:['droid-scan1','droid-scan2'],droneAlert:['drone-alert1','drone-alert2','drone-alert3'],
 droidStep:['droid-step1','droid-step2','droid-step3','droid-step4'],droidSwing:['droid-swing1','droid-swing2'],
 reload:['reload'],reloadDone:['reload-done'],dry:['dry'],
 thunder:['thunder1','thunder2'],rain:['rain'],
 hover:['drone-hover'],clank:['drone-clank1','drone-clank2','drone-clank3','drone-clank4'],
 glass:['glass'],serviceDoor:['service-door'],serviceRide:['service-ride'],mainDoor:['main-door'],mainRide:['main-ride'],liftButton:['lift-button'],blastDoor:['blast-door'],overdrive:['overdrive'],overdriveOff:['overdrive-off'],caller1:['caller-1'],caller2:['caller-2'],caller3:['caller-3'],caller4:['caller-4'],caller5:['caller-5'],caller6:['caller-6'],hunter1:['hunter-1'],hunter2:['hunter-2'],hunter3:['hunter-3'],hunter4:['hunter-4'],cock:['cock'],android:['android'],cannon:['cannon'],dash:['dash'],shieldBreak:['shield-break'],frag:['frag'],shock:['shock'],cloak:['cloak'],
 tankHit:['tank-hit'],tankFlood:['tank-flood'],tankBreath:['tank-breath'],
 punchCharge:['punch-charge'],punchHit:['punch-hit'],kickHit:['kick-hit1','kick-hit2'],slash:['slash1','slash2'],slashHit:['slash-hit1','slash-hit2'],wallSlam:['wall-slam'],
 droneHit:['drone-hit1','drone-hit2','drone-hit3','drone-hit4'],crash:['drone-crash1','drone-crash2'],
 droneFail:['drone-fail1','drone-fail2','drone-fail3'],
 smg:['smg1','smg2','smg3','smg4'],smgTailStreet:['smg-tail-street1','smg-tail-street2'],smgTailRoom:['smg-tail-room1','smg-tail-room2'],
 walkerStep:['walker-step1','walker-step2','walker-step3'],walkerHorn:['walker-horn'],walkerSpin:['walker-spin'],walkerVent:['walker-vent'],walkerRocket:['walker-rocket'],walkerDie:['walker-die'],walkerBeep:['walker-beep'],walkerSlam:['walker-slam'],walkerGroan:['walker-groan'],walkerClamp:['walker-clamp'],walkerSweep:['walker-sweep'],walkerArc:['walker-arc'],
 smgOut:['smg-mag-out'],smgIn:['smg-mag-in'],smgBolt:['smg-bolt'],
 markHead:['mark-head'],markKill:['mark-kill'],takedown:['takedown'],ammo:['ammo'],unlock:['unlock'],rank:['rank'],hostile:['hostile'],
 sniperShot:['sniper-shot'],huskCry:['husk-cry'],huskStep:['husk-step'],
 robotHit:['robot-hit1','robot-hit2','robot-hit3','robot-hit4'],robotDie:['robot-die1','robot-die2','robot-die3']
}
const buf={},turn={}
let ctx,out,fx,musicGain,rainGain,rainRise,rainTone,musicTone
export const ready=name=>!!buf[name]?.length
export function startSound(audio,master,musicLevel){
 if(ctx)return
 ctx=audio
 // Shots get a gentle limiter so a burst plus a nearby guard never clips.
 const limit=ctx.createDynamicsCompressor()
 limit.threshold.value=-8;limit.knee.value=8;limit.ratio.value=6;limit.attack.value=.002;limit.release.value=.2
 out=master;fx=ctx.createGain();fx.connect(limit).connect(out)
 rainTone=ctx.createBiquadFilter();rainTone.type='lowpass';rainTone.frequency.value=18000
 rainGain=ctx.createGain();rainGain.gain.value=0;rainRise=ctx.createGain();rainRise.gain.value=0;rainTone.connect(rainGain).connect(rainRise).connect(out)
 musicTone=ctx.createBiquadFilter();musicTone.type='lowpass';musicTone.frequency.value=18000
 musicGain=ctx.createGain();musicGain.gain.value=0;musicTone.connect(musicGain).connect(out)
 setMusic(musicLevel);score=makeScore(ctx,musicTone,V);score.play(pieceOf||'street')
 // Each group starts as soon as it decodes, so the rain and gun are ready
 // before the larger music file has finished.
 for(const [key,names] of Object.entries(FILES)){
 buf[key]=[]
 ;(async()=>{
 for(const n of names)try{
 const r=await fetch('audio/'+n+'.mp3'+V)
 buf[key].push(await ctx.decodeAudioData(await r.arrayBuffer()))
 }catch(e){console.warn('Sound unavailable',n,e.message)}
 if(key==='rain')loop('rain',rainTone)
 })()
 }
}
let musicLevel=.4,score=null
export function setMusic(level){musicLevel=level}
// Lines spoken over the game, one at a time: fetched a floor ahead, decoded when they are wanted. The music and the shots make room.
const takes=new Map()
let speaker=null
export function fetchSpoken(floor){
 for(const key of neededOn(floor))if(!takes.has(key))takes.set(key,fetch('audio/'+key+'.mp3'+V).then(r=>r.ok?r.arrayBuffer():null).catch(()=>null))
}
export function hushLine(){if(speaker){const {s,g}=speaker;speaker=null;g.gain.setTargetAtTime(0,ctx.currentTime,.04);try{s?.stop(ctx.currentTime+.2)}catch{}}}
export async function sayLine(text,who){
 globalThis.__tape?.('say',text,who)
 const key=ctx&&recordingOf(text,who);if(!key)return
 hushLine();if(!takes.has(key))fetchSpoken(99)
 const mine=speaker={s:null,g:ctx.createGain()},raw=await takes.get(key);if(!raw||speaker!==mine)return
 const b=await ctx.decodeAudioData(raw.slice(0));if(speaker!==mine)return
 const s=mine.s=ctx.createBufferSource();s.buffer=b;mine.g.gain.value=1.25;s.connect(mine.g).connect(out);s.onended=()=>{if(speaker===mine)speaker=null};s.start()
}
const room=()=>speaker?.s?.55:1
// Which piece is playing is in score.js. Every fresh deployment starts it from the top.
export const restartMusic=()=>score?.restart()
// floor: where he is, boss: its own piece while it fights, tense: somebody is after him.
let pieceOf=''
export function music(floor,boss,tense,dt){
 if(!score)return
 const want=boss&&bossPiece(floor)||levelPiece(floor)
 if(want!==pieceOf){pieceOf=want;score.play(want,boss?.5:2.4)}
 score.tense(tense||!!boss,dt)
 const next=levelPiece(floor+1)
 score.ahead(!boss&&bossPiece(floor)||(next!==want?next:''))
}
export const playing=()=>({...score?.now,line:speaker?.s?'on':speaker?'soon':''})
function loop(key,dest){
 const b=buf[key]?.[0];if(!b)return
 const s=ctx.createBufferSource();s.buffer=b;s.loop=true;s.connect(dest);s.start()
 return s
}
function pick(key){
 const list=buf[key];if(!list?.length)return
 turn[key]=((turn[key]??-1)+1)%list.length
 return list[turn[key]]
}
// One-shot with level, pitch, stereo pan and a distance low-pass.
function play(key,{gain=1,rate=1,pan=0,tone=0,delay=0,dest=fx}={}){
 const b=pick(key);if(!b||!ctx)return false
 const s=ctx.createBufferSource(),g=ctx.createGain(),p=ctx.createStereoPanner()
 s.buffer=b;s.playbackRate.value=rate;g.gain.value=gain;p.pan.value=Math.max(-1,Math.min(1,pan))
 let node=s
 if(tone){const f=ctx.createBiquadFilter();f.type='lowpass';f.frequency.value=tone;s.connect(f);node=f}
 node.connect(g).connect(p).connect(dest)
 s.start(ctx.currentTime+delay)
 return true
}
// Where a sound sits relative to the player: distance and left/right.
function place(p,yaw,q){
 const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.001
 return {d,pan:(dx*Math.cos(yaw)-dz*Math.sin(yaw))/d*.85}
}
const jitter=()=>.96+Math.random()*.08
export function carbine(indoors){
 if(!play('carbine',{gain:.62,rate:jitter()}))return false
 play(indoors?'carbineRoom':'carbineStreet',{gain:indoors?.42:.5,rate:jitter(),delay:.012})
 return true
}
// HACHI-36 submachine gun, 15 shots a second: each shot is a short, light coil crack so a burst
// stays a run of separate shots; the street or room echo plays once when the trigger is let go.
export function smg(indoors){
 return !!play('smg',{gain:indoors?.5:.55,rate:.95+Math.random()*.1})
}
export function smgTail(indoors){
 return play(indoors?'smgTailRoom':'smgTailStreet',{gain:indoors?.55:.7,rate:jitter()})
}
// Who is shooting: a drone's coil gun, an android's energy rifle, a ceiling gun or a soldier's rifle.
const GUNS={drone:['droneGun','droneGunFar',.6],droid:['droidGun','droidGunFar',.72],sentry:['sentryGun','droidGunFar',.7],soldier:['guard','guardFar',.58]}
export function enemyShot(who,p,yaw,q,heard){
 const {d,pan}=place(p,yaw,q),[near,far,loud]=GUNS[who]
 return play(d>16?far:near,{gain:loud*(heard?1:.45)/(1+d*.075),pan,rate:jitter(),tone:heard?16000/(1+d*.05):1400})
}
// A sound in the world, by name.
export function at(key,p,yaw,q,gain=.7,fall=.06,rate=1){
 const {d,pan}=place(p,yaw,q)
 return play(key,{gain:gain/(1+d*fall),pan,rate:rate*jitter(),tone:17000/(1+d*.04)})
}
export const cannon=()=>play('cannon',{gain:.95,rate:jitter()})
// What he hit, told to him alone: a ring for a weak point, a low knock for a kill.
export const markHead=()=>play('markHead',{gain:.42,rate:.98+Math.random()*.04})
export const markKill=()=>play('markKill',{gain:.5,rate:jitter()})
export const own=(key,gain=.6)=>play(key,{gain})
export const dash=()=>play('dash',{gain:.42,rate:.92+Math.random()*.2})
// His own arm: straight down the middle, never panned.
export const arm=(key,gain)=>play(key,{gain,rate:jitter()})
export const cock=()=>play('cock',{gain:.7})
export const shieldBreak=()=>play('shieldBreak',{gain:.6})
export const overdrive=on=>play(on?'overdrive':'overdriveOff',{gain:on?.75:.5})
export const cloak=on=>play('cloak',{gain:.6,rate:on?1:1.35})
// The parts of a reload, each struck as the hand gets there.
const HANDLE={magOut:['reload',.6,1],magIn:['reloadDone',.75,.86],slap:['reloadDone',.5,.62],bolt:['reloadDone',.7,1.22],cells:['reload',.45,1.5],smgOut:['smgOut',.7,1],smgIn:['smgIn',.8,1],smgBolt:['smgBolt',.75,1]}
export const handle=cue=>{const [key,gain,rate]=HANDLE[cue];return play(key,{gain,rate:rate*(.97+Math.random()*.06)})}
export const dry=()=>play('dry',{gain:.5})
export function thunder(){return play('thunder',{gain:.95,rate:.94+Math.random()*.12})}
export function droneHit(p,yaw,q){
 const {d,pan}=place(p,yaw,q)
 return play('droneHit',{gain:.55/(1+d*.06),pan,rate:jitter()})
}
// The moment a drone is killed: short circuit, motor dying. droneCrash follows when it lands.
export function droneDie(p,yaw,q){
 const {d,pan}=place(p,yaw,q)
 return play('droneFail',{gain:.6/(1+d*.06),pan,rate:jitter(),tone:16000/(1+d*.04)})
}
// Armoured robots (guards, androids): metal clang with sparks, then servos failing and a collapse.
export function robotHit(p,yaw,q){
 const {d,pan}=place(p,yaw,q)
 return play('robotHit',{gain:.6/(1+d*.06),pan,rate:jitter()})
}
export function robotDie(p,yaw,q){
 const {d,pan}=place(p,yaw,q)
 return play('robotDie',{gain:.75/(1+d*.06),pan,rate:jitter(),tone:15000/(1+d*.04)})
}
export function droneCrash(p,yaw,q){
 const {d,pan}=place(p,yaw,q)
 return play('crash',{gain:.8/(1+d*.07),pan,rate:jitter(),tone:15000/(1+d*.04)})
}
// Each live drone carries the hover of its fans, which strain as it banks and climb in pitch once
// it has seen him; now and then its gimbal looks about.
const hums=new Map()
export function droneNoise(e,p,yaw,dt,live){
 if(!ctx||!buf.hover?.length)return
 let h=hums.get(e)
 if(!live){if(h){h.g.gain.setTargetAtTime(0,ctx.currentTime,.08);h.on=false}return}
 if(!h){
 const s=ctx.createBufferSource(),g=ctx.createGain(),pn=ctx.createStereoPanner()
 s.buffer=buf.hover[0];s.loop=true;s.playbackRate.value=1
 g.gain.value=0;s.connect(g).connect(pn).connect(fx)
 s.start(ctx.currentTime,Math.random()*buf.hover[0].duration)
 h={s,g,pn,base:.9+Math.random()*.16,next:1+Math.random()*4,on:true};hums.set(e,h)
 }
 const {d,pan}=place(p,yaw,e.p)
 h.on=true
 h.g.gain.setTargetAtTime((e.alert?.5:.36)/(1+d*.22),ctx.currentTime,.1)
 h.s.playbackRate.setTargetAtTime(h.base*(e.alert?1.22:1)*(1+Math.min(.12,Math.abs(e.bank||0)*.3)),ctx.currentTime,.12)
 h.pn.pan.setTargetAtTime(pan,ctx.currentTime,.05)
 if((h.next-=dt)<0&&d<22){
 h.next=5+Math.random()*7
 if(!e.alert)play('droidScan',{gain:.2/(1+d*.16),pan,rate:1.25+Math.random()*.2})
 }
}
// The klaxon sounds hard when the alarm is given and then sits back under the fight.
let siren=null
export function alarm(on){
 if(!ctx||!buf.klaxon?.length||!on&&!siren)return
 const t=ctx.currentTime
 if(on&&!siren){
 const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buf.klaxon[0];s.loop=true;s.connect(g).connect(out)
 g.gain.setValueAtTime(.34,t);g.gain.setTargetAtTime(.07,t+4.6,2.2);s.start();siren={s,g}
 }else if(!on){siren.g.gain.cancelScheduledValues(t);siren.g.gain.setTargetAtTime(0,t,.25);siren.s.stop(t+1.4);siren=null}
}
export function quietDrones(){alarm(false);if(ctx)for(const h of hums.values())h.g.gain.setTargetAtTime(0,ctx.currentTime,.05)}
export function resetDrones(){for(const h of hums.values()){try{h.s.stop()}catch{}}hums.clear()}
// Rain is loud on the street, a muffled patter inside the lab. The score
// stays quiet underneath and closes in a little indoors.
// The very first rain is let in from silence over a few seconds; nothing is heard of it before.
let raining=false
export function letRain(seconds){
 if(raining||!rainRise)return
 raining=true;const t=ctx.currentTime,g=rainRise.gain;g.setValueAtTime(0,t);g.linearRampToValueAtTime(.12,t+seconds*.4);g.linearRampToValueAtTime(1,t+seconds)
}
// Story scenes have their own sound, so the score and rain drop right back.
let inStory=false,told=-99
export function storyMix(on){
 if(on===inStory||!ctx||!rainGain)return
 inStory=on;told=ctx.currentTime
 if(on){const t=ctx.currentTime;musicGain.gain.setTargetAtTime(.06*musicLevel,t,.3);rainGain.gain.setTargetAtTime(.1,t,.3)}
}
// The opening scene. Every line in it is spoken: the hologram's edge on the caller's
// voice is already in his recordings, so they only need playing.
let humming=null
export function scene(kind,v){
 globalThis.__tape?.('scene',kind,v)
 if(!ctx)return
 const t=ctx.currentTime,line=(...n)=>{n.reduce((a,b)=>a.connect(b));return n[0]}
 const osc=(type,f,at=t)=>{const o=ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,at);o.start(at);return o},amp=k=>{const g=ctx.createGain();g.gain.value=k;return g}
 const filter=(type,f,q=1)=>{const b=ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
 if(kind==='spark')play('shock',{gain:.34*(v||1),rate:1.5+Math.random()*.5})
 else if(kind==='form'){play('cloak',{gain:.7,rate:.72});play('overdrive',{gain:.16,rate:.6})}
 else if(kind==='land'){play('mainRide',{gain:.75,rate:.8});play('dash',{gain:.3,rate:.5,delay:1.7})}
 else if(kind==='doors'){play('mainDoor',{gain:.8,rate:1.15});play('reload',{gain:.2,rate:.6})}
 else if(kind==='say')play(v,{gain:v[0]==='c'?1.15:1.1})
 else if(kind==='thunder')play('thunder',{gain:.5,rate:.8})
 else if(kind==='pass')play('dash',{gain:.10,rate:.34})
 else if(kind==='hum'){
 if(humming){humming.g.gain.setTargetAtTime(0,t,.05);for(const o of humming.o)o.stop(t+.4);humming=null}
 if(v){const g=amp(0),o=[osc('sine',110),osc('sine',220.6),osc('triangle',440.9)],f=filter('lowpass',620,.7);o.forEach(x=>x.connect(f));f.connect(g).connect(fx);g.gain.setTargetAtTime(.022,t,.6);humming={g,o}}
 }else if(kind==='fly'){
 const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
 const n=ctx.createBufferSource();n.buffer=b;n.loop=true;const f=filter('bandpass',420,.6),g=amp(0),e=osc('sawtooth',62),e2=osc('sawtooth',93.4),l=filter('lowpass',300,3),eg=amp(.1);n.connect(f).connect(g).connect(fx);e.connect(l);e2.connect(l);l.connect(eg).connect(g)
 f.frequency.linearRampToValueAtTime(900,t+v*.35);f.frequency.linearRampToValueAtTime(380,t+v);const soft=v<8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(soft?.10:.36,t+(soft?3.6:1.6));g.gain.setTargetAtTime(.0,t+v-.5,.4);n.start(t);for(const o of [n,e,e2])o.stop(t+v+1.2)
 }
}
export function ambience(outdoors,floor,slow){
 if(!ctx||!rainGain||inStory)return
 const t=ctx.currentTime;letRain(5)
 // Coming out of a story scene the street's rain closes in slowly
 rainGain.gain.setTargetAtTime(outdoors?.42:floor?.05:.16,t,outdoors&&t-told<12?3.5:.6)
 rainTone.frequency.setTargetAtTime(outdoors?(slow?2400:18000):floor?700:1300,t,.4)
 musicGain.gain.setTargetAtTime(.42*musicLevel*room(),t,speaker?.2:.8);fx.gain.setTargetAtTime(speaker?.s?.6:1,t,speaker?.05:.3)
 musicTone.frequency.setTargetAtTime(slow?1800:18000,t,.5)
}
// Wheels on the rails, 0 to 1, louder in the open: a low roar with two joints going by in every bar. Made once.
let rails=null
export function rumble(on,open){
 if(!ctx||!rails&&!on)return
 if(!rails){
  const rate=ctx.sampleRate,n=Math.round(rate*2.52),buf=ctx.createBuffer(1,n,rate),d=buf.getChannelData(0);let low=0,mid=0
  for(let i=0;i<n;i++){const t=i/rate,w=Math.random()*2-1;low+=(w-low)*.018;mid+=(w-mid)*.12;let v=low*3.4+mid*.10;for(const at of [.10,.24,1.36,1.50]){const s=t-at;if(s>0&&s<.2)v+=(Math.sin(s*2*Math.PI*(92-190*s))*.75+w*.32)*Math.exp(-s*34)}d[i]=v*.55}
  for(let i=0;i<900;i++){const k=i/900;d[n-900+i]=d[n-900+i]*(1-k)+d[0]*k}
  const src=ctx.createBufferSource(),tone=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=buf;src.loop=true;tone.type='lowpass';gain.gain.value=0;src.connect(tone).connect(gain).connect(fx);src.start();rails={src,tone,gain}
 }
 const t=ctx.currentTime;rails.gain.gain.setTargetAtTime(inStory?0:on*(open?.62:.40),t,.5);rails.tone.frequency.setTargetAtTime(open?3400:620,t,.4);rails.src.playbackRate.setTargetAtTime(.35+.65*on,t,.3)
}
export function menuAmbience(){
 rails?.gain.gain.setTargetAtTime(0,ctx.currentTime,.3)
 if(!ctx||!rainGain||inStory)return
 const t=ctx.currentTime
 rainGain.gain.setTargetAtTime(.22,t,.6);rainTone.frequency.setTargetAtTime(3000,t,.4)
 musicGain.gain.setTargetAtTime(.42*musicLevel,t,.8);musicTone.frequency.setTargetAtTime(18000,t,.5)
}
// What the doctors say. The recordings are fetched when he gets to the laboratory, not before.
const lines={}
// His own breath in the mask, for as long as he has it on.
let breathing=null
export function breathe(on){
 if(!!breathing===on||!ctx||on&&!buf.tankBreath?.length)return
 if(on){const g=ctx.createGain();g.gain.value=0;g.gain.setTargetAtTime(.5,ctx.currentTime,.6);g.connect(fx);breathing={g,s:loop('tankBreath',g)}}
 else{const {g,s}=breathing;breathing=null;g.gain.setTargetAtTime(0,ctx.currentTime,.06);s?.stop(ctx.currentTime+.4)}
}
// Whoever is in the middle of a line stops.
let talker=null
export function hush(){try{talker?.stop()}catch{}talker=null}
export function fetchVoices(names){
 if(!ctx)return
 for(const n of names)lines[n]??=(async()=>{
  const b=await ctx.decodeAudioData(await (await fetch('audio/lab-'+n+'.mp3'+V)).arrayBuffer()),d=b.getChannelData(0),step=Math.floor(b.sampleRate/30),loud=[]
  for(let i=0;i<d.length;i+=step){let s=0;for(let j=i;j<Math.min(d.length,i+step);j+=4)s+=d[j]*d[j];loud.push(Math.min(1,Math.sqrt(s*4/step)*4.2))}
  lines[n]={b,loud}
 })().catch(e=>{console.warn('Voice unavailable',n,e.message)})
}
// Plays one, from where the speaker stands. Returns how loud it is through its length, for the mouth.
export function voice(name,p,yaw,q,{gain=1,tone=0}={}){
 const l=lines[name];if(!ctx||!l?.b)return null
 const {d,pan}=place(p,yaw,q),s=ctx.createBufferSource(),g=ctx.createGain(),f=ctx.createBiquadFilter(),side=ctx.createStereoPanner()
 s.buffer=l.b;g.gain.value=1.5*gain/(1+d*.07);side.pan.value=pan*.8;f.type='lowpass';f.frequency.value=tone||17000/(1+d*.03);s.connect(f).connect(g).connect(side).connect(fx);s.start();talker=s;return l.loud
}
