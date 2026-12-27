// The music. Every level has two versions of one piece that run side by side in step: a quiet one for while nobody
// knows he is there and a full one for the fight. Bosses have a piece each. Only what is playing is
// kept unpacked; what comes next waits as the small file it was fetched as.
// bars: how much of the file is music, in bars of four; bpm sets where the loop comes round.
const PIECES={
 street:{lead:'music-build',fight:'music'},
 sanei:{calm:'nf-sanei-calm',fight:'nf-sanei-fight',bpm:126,bars:40},
 breakout:{calm:'nf-breakout-calm',fight:'nf-breakout-fight',bpm:132,bars:40},
 under:{calm:'nf-under-calm',fight:'nf-under-fight',bpm:120,bars:40},
 train:{calm:'nf-train-calm',fight:'nf-train-fight',bpm:140,bars:48},
 spire:{calm:'nf-spire-calm',fight:'nf-spire-fight',bpm:128,bars:40},
 kurogane:{fight:'nf-kurogane',bpm:150,bars:48},
 spider:{fight:'nf-spider',bpm:110,bars:36},
 karasu:{fight:'nf-karasu',bpm:160,bars:52},
 copies:{fight:'nf-copies',bpm:124,bars:40},
 mikage:{fight:'nf-mikage',bpm:138,bars:48}
}
const LEVELS=[[0,'street'],[1,'sanei'],[8,'breakout'],[13,'under'],[16,'train'],[19,'spire']]
const BOSSES={5:'kurogane',12:'spider',17:'karasu',21:'copies',22:'mikage'}
export const levelPiece=floor=>LEVELS.findLast(l=>l[0]<=floor)[1]
export const bossPiece=floor=>BOSSES[floor]

export function makeScore(ctx,dest,version){
 const kept=new Map()
 let playing=null,asked='',heat=0,cool=0
 // A piece that will not load leaves the last one playing.
 const fetchOne=async name=>{const r=await fetch('audio/'+name+'.mp3'+version);if(!r.ok)throw Error(r.status);return r.arrayBuffer()}
 const unpack=async files=>{if(files)return Object.fromEntries(await Promise.all(Object.entries(files).map(async([k,f])=>[k,await ctx.decodeAudioData(f.slice(0))])))}
 function load(name){
  if(!kept.has(name)){
   const p=PIECES[name],parts=['lead','calm','fight'].filter(k=>p[k])
   kept.set(name,Promise.all(parts.map(k=>fetchOne(p[k]))).then(all=>Object.fromEntries(all.map((b,i)=>[parts[i],b]))).catch(e=>{console.warn('Music unavailable',name,e.message);kept.delete(name);return null}))
  }
  return kept.get(name)
 }
 function trim(...keep){for(const name of kept.keys())if(!keep.includes(name))kept.delete(name)}
 function end(it,secs){if(!it)return;const t=ctx.currentTime;it.bus.gain.cancelScheduledValues(t);it.bus.gain.setTargetAtTime(0,t,secs/3);for(const s of it.from)try{s.stop(t+secs*2)}catch{}}
 function begin(name,b,secs){
  const p=PIECES[name],t=ctx.currentTime+.06,bus=ctx.createGain(),tone=ctx.createBiquadFilter(),it={name,bus,tone,from:[],calm:null,fight:null}
  tone.type='lowpass';tone.frequency.value=18000;tone.connect(bus).connect(dest);bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(1,t+secs)
  const long=p.bars&&p.bars*240/p.bpm
  const start=(buffer,at,loop)=>{
   const s=ctx.createBufferSource(),g=ctx.createGain();s.buffer=buffer;s.connect(g).connect(tone)
   // Safari leaves the 25 ms of nothing in that every MP3 starts with.
   const from=long&&buffer.duration>long+.02?1105/44100:0
   if(loop){s.loop=true;s.loopStart=from;s.loopEnd=long?Math.min(from+long,buffer.duration):buffer.duration}
   s.start(at,from);it.from.push(s);return g
  }
  if(b.lead)start(b.lead,t,false)
  if(b.calm)it.calm=start(b.calm,t,true)
  it.fight=start(b.fight,t+(b.lead?.duration||0),true)
  return it
 }
 // How much of the fight is let through. A piece with one version is held back behind a filter instead.
 function mix(it,k,rate){
  const t=ctx.currentTime
  if(it.calm){it.calm.gain.setTargetAtTime(Math.cos(k*Math.PI/2),t,rate);it.fight.gain.setTargetAtTime(Math.sin(k*Math.PI/2),t,rate)}
  else{it.fight.gain.setTargetAtTime(.62+.38*k,t,rate);it.tone.frequency.setTargetAtTime(500*36**k,t,rate)}
 }
 async function play(name,secs=1.6,again=false){
  if(asked===name&&!again)return
  if(asked!==name)heat=cool=0
  asked=name;const b=await unpack(await load(name))
  if(!b||asked!==name){if(!b&&asked===name)asked=playing?.name||'';return}
  end(playing,secs);playing=begin(name,b,playing?secs:.05);mix(playing,heat,.02)
 }
 return{
  play,load,
  restart(){if(asked)play(asked,.4,true)},
  // next: what he will hear after this, fetched ahead of time
  ahead(next){if(next&&!kept.has(next)&&playing?.name===asked){trim(asked,next);load(next)}},
  // on: somebody is after him. It comes up at once and only dies away when he has been left alone for a while.
  tense(on,dt){
   cool=on?5:Math.max(0,cool-dt);const want=on||cool>0?1:0
   if(want!==heat){heat=want;if(playing)mix(playing,heat,want?.35:1.6)}
  },
  get now(){return{name:playing?.name,asked,heat,kept:[...kept.keys()]}}
 }
}
