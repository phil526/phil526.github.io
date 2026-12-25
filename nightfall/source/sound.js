// Recorded sound: gunshots from The Dons of London, ElevenLabs rain, thunder,
// a driving synth score that builds into the fight, metal drone clanks and metallic robot hits and failures. Files live in public/audio
// (copied to ../audio by the build) and are fetched once on first use.
const V='?v=1'
const FILES={
 carbine:['carbine1','carbine2','carbine3'],carbineStreet:['carbine-street'],carbineRoom:['carbine-room'],
 guard:['guard1','guard2','guard3'],guardFar:['guard-far'],
 droneGun:['drone-gun1','drone-gun2'],droneGunFar:['drone-gun-far'],
 reload:['reload'],reloadDone:['reload-done'],dry:['dry'],
 thunder:['thunder1','thunder2'],rain:['rain'],music:['music'],musicBuild:['music-build'],
 rattle:['drone-rattle'],clank:['drone-clank1','drone-clank2','drone-clank3','drone-clank4'],
 glass:['glass'],cock:['cock'],android:['android'],cannon:['cannon'],dash:['dash'],shieldBreak:['shield-break'],turret:['turret'],frag:['frag'],shock:['shock'],cloak:['cloak'],
 droneHit:['drone-hit1','drone-hit2','drone-hit3','drone-hit4'],crash:['drone-crash1','drone-crash2'],
 droneFail:['drone-fail1','drone-fail2','drone-fail3'],
 robotHit:['robot-hit1','robot-hit2','robot-hit3','robot-hit4'],robotDie:['robot-die1','robot-die2','robot-die3']
}
const buf={},turn={}
let ctx,out,fx,musicGain,rainGain,rainTone,musicTone
export const ready=name=>!!buf[name]?.length
export function startSound(audio,master,musicLevel){
 if(ctx)return
 ctx=audio
 // Shots get a gentle limiter so a burst plus a nearby guard never clips.
 const limit=ctx.createDynamicsCompressor()
 limit.threshold.value=-8;limit.knee.value=8;limit.ratio.value=6;limit.attack.value=.002;limit.release.value=.2
 out=master;fx=ctx.createGain();fx.connect(limit).connect(out)
 rainTone=ctx.createBiquadFilter();rainTone.type='lowpass';rainTone.frequency.value=18000
 rainGain=ctx.createGain();rainGain.gain.value=0;rainTone.connect(rainGain).connect(out)
 musicTone=ctx.createBiquadFilter();musicTone.type='lowpass';musicTone.frequency.value=18000
 musicGain=ctx.createGain();musicGain.gain.value=0;musicTone.connect(musicGain).connect(out)
 setMusic(musicLevel)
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
 if(key==='music'||key==='musicBuild')restartMusic()
 })()
 }
}
let musicLevel=.4,score=[]
export function setMusic(level){musicLevel=level}
// The score plays its build-up once, then loops the full-energy section.
// Called again on each fresh deployment so every run starts with the build.
export function restartMusic(){
 if(!ctx||!buf.music?.length||!buf.musicBuild?.length)return
 for(const s of score)try{s.stop()}catch{}
 const t=ctx.currentTime+.05,build=ctx.createBufferSource(),body=ctx.createBufferSource()
 build.buffer=buf.musicBuild[0];body.buffer=buf.music[0];body.loop=true
 build.connect(musicTone);body.connect(musicTone)
 build.start(t);body.start(t+build.buffer.duration)
 score=[build,body]
}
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
export function enemyShot(drone,p,yaw,q,heard){
 const {d,pan}=place(p,yaw,q),far=d>16
 const muffle=heard?1:.45,level=(drone?.5:.58)*muffle/(1+d*.085)
 const key=drone?(far?'droneGunFar':'droneGun'):(far?'guardFar':'guard')
 return play(key,{gain:level,pan,rate:(drone?1.12:1)*jitter(),tone:heard?16000/(1+d*.05):1400})
}
// A sound in the world, by name.
export function at(key,p,yaw,q,gain=.7,fall=.06){
 const {d,pan}=place(p,yaw,q)
 return play(key,{gain:gain/(1+d*fall),pan,rate:jitter(),tone:17000/(1+d*.04)})
}
export const cannon=()=>play('cannon',{gain:.95,rate:jitter()})
export const dash=()=>play('dash',{gain:.42,rate:.92+Math.random()*.2})
export const cock=()=>play('cock',{gain:.7})
export const shieldBreak=()=>play('shieldBreak',{gain:.6})
export const cloak=on=>play('cloak',{gain:.6,rate:on?1:1.35})
// The parts of a reload, each struck as the hand gets there.
const HANDLE={magOut:['reload',.6,1],magIn:['reloadDone',.75,.86],slap:['reloadDone',.5,.62],bolt:['reloadDone',.7,1.22],cells:['reload',.45,1.5]}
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
// Each live drone carries a rattling loop and knocks out random metal clanks.
const hums=new Map()
export function droneNoise(e,p,yaw,dt,live){
 if(!ctx||!buf.rattle?.length)return
 let h=hums.get(e)
 if(!live){if(h){h.g.gain.setTargetAtTime(0,ctx.currentTime,.08);h.on=false}return}
 if(!h){
 const s=ctx.createBufferSource(),g=ctx.createGain(),pn=ctx.createStereoPanner()
 s.buffer=buf.rattle[0];s.loop=true;s.playbackRate.value=.92+Math.random()*.18
 g.gain.value=0;s.connect(g).connect(pn).connect(fx)
 s.start(ctx.currentTime,Math.random()*buf.rattle[0].duration)
 h={s,g,pn,next:Math.random()*1.5,on:true};hums.set(e,h)
 }
 const {d,pan}=place(p,yaw,e.p)
 h.on=true
 h.g.gain.setTargetAtTime(.36/(1+d*.22),ctx.currentTime,.1)
 h.pn.pan.setTargetAtTime(pan,ctx.currentTime,.05)
 if((h.next-=dt)<0&&d<22){
 h.next=.55+Math.random()*1.7
 play('clank',{gain:.4/(1+d*.16),pan,rate:.9+Math.random()*.25})
 }
}
export function quietDrones(){if(ctx)for(const h of hums.values())h.g.gain.setTargetAtTime(0,ctx.currentTime,.05)}
export function resetDrones(){for(const h of hums.values()){try{h.s.stop()}catch{}}hums.clear()}
// Rain is loud on the street, a muffled patter inside the lab. The score
// stays quiet underneath and closes in a little indoors.
// Story scenes have their own sound, so the score and rain drop right back.
let inStory=false
export function storyMix(on){
 if(on===inStory||!ctx||!rainGain)return
 inStory=on
 if(on){const t=ctx.currentTime;musicGain.gain.setTargetAtTime(.06*musicLevel,t,.3);rainGain.gain.setTargetAtTime(.1,t,.3)}
}
export function ambience(outdoors,floor,slow){
 if(!ctx||!rainGain||inStory)return
 const t=ctx.currentTime
 rainGain.gain.setTargetAtTime(outdoors?.5:floor?.07:.16,t,.6)
 rainTone.frequency.setTargetAtTime(outdoors?(slow?2400:18000):floor?700:1300,t,.4)
 musicGain.gain.setTargetAtTime(.42*musicLevel*(outdoors?1:.85),t,.8)
 musicTone.frequency.setTargetAtTime(slow?1800:outdoors?18000:5200,t,.5)
}
export function menuAmbience(){
 if(!ctx||!rainGain||inStory)return
 const t=ctx.currentTime
 rainGain.gain.setTargetAtTime(.22,t,.6);rainTone.frequency.setTargetAtTime(3000,t,.4)
 musicGain.gain.setTargetAtTime(.42*musicLevel,t,.8);musicTone.frequency.setTargetAtTime(18000,t,.5)
}
