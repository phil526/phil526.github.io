// Prelude cutscenes. The intro is played live by prologue.js and hands over to
// the street; the last fight's two scenes by finale.js;
// what follows the shot is painted stills with a slow push-in and subtitles.
// A / Enter / Space / click shows the next line; B / Esc / Start skips the whole scene.
import s09 from './story/s09.webp'
import s10 from './story/s10.webp'
import {sayLine,hushLine} from './sound'
import {lasts} from './spoken'

const BOSS='The Benefactor'
export const SCENES={
 ending:[
  {img:s09,from:'50% 50%',enter:'shot',lines:[
   [BOSS,'Seal him. Keep the gene alive, whatever it takes.'],
   ['Lab technician','Subject stable. Beginning cryo-storage.']]},
  {card:'50 YEARS LATER',lines:[['','']],hold:3.2},
  {img:s10,from:'55% 45%',fx:'alarm',lines:[
   ['','MILITARY RESEARCH FACILITY  //  2149'],
   ['System','Subject K. Gene fusion with alien tissue: 61 percent. Vital signs rising.'],
   ['Lab technician','He is waking up. That is not possible.']]},
  {card:'NIGHTFALL',sub:'Prelude complete',lines:[['','']],hold:5}
 ],
 // After the last scene of all
 credits:[
  {card:'NIGHTFALL',sub:'ナイトフォール',lines:[['','']],hold:5},
  {card:'2099 – 2149',sub:'One night, and fifty years',lines:[['','']],hold:4},
  {card:'THE HUNTER',sub:'Went down for noodles',lines:[['','']],hold:4},
  {card:'TROCADERO ARCADE',sub:'Everyday objects from the NVIDIA SimReady library, CC BY 4.0',lines:[['','']],hold:4.4},
  {card:'THE END',sub:'Thank you for playing',lines:[['','']],hold:5}
 ]
}

const css=`
#story{position:fixed;inset:0;z-index:20;background:#000;overflow:hidden;cursor:pointer;touch-action:none}
#story .img{position:absolute;inset:-2%;background:center/cover no-repeat;opacity:0;transform:scale(1);transition:opacity .9s ease,transform 14s linear}
#story .img.on{opacity:1;transform:scale(1.09)}
#story{transition:opacity .45s}
#story.leaving{opacity:0;pointer-events:none}
#story.film{background:none}
#story.reel{background:#000}#story .clip{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
#story .veil{position:absolute;inset:0;background:#000;opacity:0;pointer-events:none}
#story.film .bar{transition:height 1.1s ease}
#story.film.open .bar{height:0}
#story .bar{position:absolute;left:0;right:0;height:11vh;background:#000;z-index:2}
#story .bar.t{top:0}#story .bar.b{bottom:0}
#story .alarm{position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at center,transparent 40%,#ff1a0a55);opacity:0;mix-blend-mode:screen;pointer-events:none}
#story .alarm.on{animation:storyAlarm 1.1s infinite}
@keyframes storyAlarm{50%{opacity:1}}
#story .flash{position:absolute;inset:0;z-index:4;background:#fff;opacity:0;pointer-events:none}
#story .sub{position:absolute;left:8vw;right:8vw;bottom:13.5vh;z-index:3;text-align:center;text-shadow:0 2px 8px #000,0 0 2px #000}
#story .who{font:italic 700 clamp(14px,1.35vw,21px)/1.2 'Barlow Condensed';color:var(--soft);letter-spacing:.05em;text-transform:uppercase;min-height:1.3em}
#story .line{font:600 clamp(19px,2.2vw,36px)/1.25 'Barlow Condensed';letter-spacing:.02em;text-transform:none;color:#fff;margin-top:.15em;min-height:1.25em}
#story .card{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity 1.2s}
#story .card.on{opacity:1}
#story .card b{font:italic 700 clamp(48px,9.5vw,160px)/1 'Barlow Condensed';text-transform:uppercase;color:#fff}
#story .card.foe{align-items:flex-start;justify-content:flex-end;padding:0 0 21vh 7vw;transition:opacity .12s}#story .card.foe b{font-family:Kanji,'Noto Sans JP','Yu Gothic',sans-serif;font-style:normal;font-size:clamp(54px,10vw,170px);color:#ffe9e2;text-shadow:0 0 38px #ff2a18,0 0 4px #ff6a50}#story .card.foe small{color:#ffd9ce;text-shadow:0 0 14px #ff2a18;font-size:clamp(15px,2vw,32px);margin:.5em 0 0 .2em}
#story .card small{font:italic 500 clamp(15px,1.7vw,28px) 'Barlow Condensed';text-transform:uppercase;color:var(--soft);letter-spacing:.1em;margin:.8em 0 0}
#story .title{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;text-align:center;font:italic 700 clamp(22px,3vw,50px)/1.2 'Barlow Condensed';letter-spacing:.05em;text-transform:uppercase;color:#f4f2ea;text-shadow:0 2px 14px #000,0 0 3px #000;opacity:0;transition:opacity .5s}
#story .title.on{opacity:1}
#story .skip{position:absolute;right:3.6vw;top:3.4vh;z-index:5;padding:9px 22px;font:italic 700 clamp(13px,1.05vw,17px) 'Barlow Condensed';letter-spacing:.06em;color:#08090b;background:#ffffffd9;clip-path:polygon(12px 0,100% 0,calc(100% - 12px) 100%,0 100%)}
`

let root,state=null
function el(tag,cls,parent){const e=document.createElement(tag);if(cls)e.className=cls;parent.appendChild(e);return e}
function build(){
 const style=document.createElement('style');style.textContent=css;document.head.appendChild(style)
 root=el('div','',document.body);root.id='story';root.hidden=true
 root.veil=el('div','veil',root)
 root.imgs=[el('div','img',root),el('div','img',root)]
 root.alarm=el('div','alarm',root)
 el('div','bar t',root);el('div','bar b',root)
 const sub=el('div','sub',root);root.who=el('div','who',sub);root.line=el('div','line',sub)
 root.card=el('div','card',root);root.cardTitle=el('b','',root.card);root.cardSub=el('small','',root.card)
 root.lead=el('div','title',root);root.flash=el('div','flash',root)
 root.skip=el('div','skip',root)
 root.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.target===root.skip)finish();else if(!state?.film)next()})
 window.addEventListener('keydown',e=>{
  if(!state)return
  e.preventDefault();e.stopPropagation()
  if(e.repeat)return
  if(e.code==='Escape'||e.code==='KeyP'||(state.film&&(e.code==='Enter'||e.code==='Space')))finish()
  else if(!state.film)next()
 },true)
}

// Plays a scene by name. hooks: {sfx(kind), done()}
export function play(name,hooks){
 if(!root)build()
 const shots=SCENES[name]
 root.classList.remove('leaving','open','film');root.veil.style.opacity=0
 state={shots,hooks,shot:-1,line:0,t:0,lineT:0,flip:0,padPrev:[true,true,true,true]}
 root.hidden=false
 root.skip.textContent=document.documentElement.classList.contains('gamepad')?'A  NEXT     B  SKIP':matchMedia('(pointer:coarse)').matches?'SKIP  ›':'CLICK / ENTER  NEXT     ESC  SKIP'
 root.imgs.forEach(i=>{i.classList.remove('on');i.style.backgroundImage=''})
 root.card.classList.remove('on');root.alarm.classList.remove('on')
 shot(0)
}
export const playing=()=>!!state
// A live scene that has finished loading
export const rolling=()=>!!state?.go

// Plays a live scene over the game's own picture. scene: {length, subs, titles, tick(t,dt)};
// subtitles are [from, to, speaker, text] in seconds. hooks.ready() resolves once it can be
// played; until then the menu's picture drifts closer behind the titles, so there is no loading
// screen. hooks.done() runs at the end or when it is skipped.
export function playLive(scene,hooks){
 if(!root)build()
 state={film:scene,hooks,sub:null,t:0,padPrev:[true,true,true,true]}
 root.hidden=false;root.who.textContent=root.line.textContent=''
 root.classList.remove('leaving','open');root.classList.add('film')
 root.card.classList.remove('on');root.alarm.classList.remove('on')
 root.imgs.forEach(i=>i.classList.remove('on'));root.veil.style.opacity=0;root.lead.classList.remove('on')
 root.skip.textContent=document.documentElement.classList.contains('gamepad')?'A  /  B  SKIP':matchMedia('(pointer:coarse)').matches?'SKIP  ›':'ENTER  /  ESC  SKIP'
 // Whatever the menu had on (the dark of a paused game too) goes with it
 document.body.className=scene.titles?'titles':'filming'
 const mine=state;mine.wait=0
 // Let the menu start to fade before any heavy work.
 setTimeout(()=>{if(state!==mine)return;Promise.resolve().then(()=>hooks.ready(()=>state===mine)).then(()=>{mine.ready=true}).catch(e=>{console.error(e);if(state===mine)finish()})},60)
}
// The opening as a ready-made video, for the machines that should not draw it live. reel: the
// video's address and the sounds heard along the way ([seconds, 'scene' or 'say', ...]); hooks:
// heard(sound), tick(t,dt) and done(). The words and the black bars are in the picture.
export function playReel(reel,hooks){
 if(!root)build()
 const clip=document.createElement('video');clip.className='clip';clip.muted=true;clip.playsInline=true;clip.setAttribute('playsinline','');clip.preload='auto';clip.src=reel.src
 root.insertBefore(clip,root.firstChild)
 state={film:{clip,events:reel.events,length:reel.length},hooks,sub:null,t:0,next:0,waited:0,go:true,padPrev:[true,true,true,true]}
 root.hidden=false;root.who.textContent=root.line.textContent=''
 root.classList.remove('leaving');root.classList.add('film','open','reel')
 root.card.classList.remove('on');root.alarm.classList.remove('on')
 root.imgs.forEach(i=>i.classList.remove('on'));root.veil.style.opacity=0;root.lead.classList.remove('on')
 root.skip.textContent=document.documentElement.classList.contains('gamepad')?'A  /  B  SKIP':matchMedia('(pointer:coarse)').matches?'SKIP  ›':'ENTER  /  ESC  SKIP'
 document.body.className='filming'
 const mine=state;clip.onerror=()=>{if(state===mine)finish()}
 clip.play()?.catch(()=>{})
}
function tickReel(dt){
 const f=state.film,clip=f.clip,t=clip.currentTime
 // Nothing after a long wait (no network, a blocked video): straight into the game
 if(!t&&(state.waited+=dt)>20){finish();return}
 if(clip.paused&&!clip.ended&&t)clip.play()?.catch(()=>{})
 while(state.next<f.events.length&&f.events[state.next][0]<=t)state.hooks.heard?.(f.events[state.next++])
 state.hooks.tick?.(t,dt)
 if(clip.ended||t>=f.length-.03)finish()
}
// A scene that is put together behind the black says what it holds once it is ready.
export const subtitles=(subs,length)=>{if(state?.film)Object.assign(state.film,{subs,length})}
// A name across the picture while a film runs: the machine or the man, and how it is said.
export function card(title,sub){if(!root)return;root.card.classList.toggle('foe',!!title);root.card.classList.toggle('on',!!title);if(title){root.cardTitle.textContent=title;root.cardSub.textContent=sub}}
export const veil=k=>{if(root)root.veil.style.opacity=Math.max(0,Math.min(1,k))}
// One title after another for as long as it takes; the film cuts in between two of them.
const HOLD=2.3
function titles(dt){
 const s=state,list=s.film.titles||[],n=Math.floor(s.wait/HOLD);s.wait+=dt
 const part=s.wait/HOLD-n,words=n?list[n-1]:'';if(words&&root.lead.textContent!==words)root.lead.textContent=words
 root.lead.classList.toggle('on',!!words&&part>.06&&part<.76)
 if(s.ready&&s.wait>.45&&(!words||part>.95||part<.06)){root.lead.classList.remove('on');s.go=true;document.body.className='filming'}
}
// A film was timed to be read. A line whose recording takes longer than that stays until just before the next one,
// and where even that is too short the picture slows down until it has been said.
function speaking(subs,t){
 const i=subs.findIndex((q,n)=>t>=q[0]&&t<stays(subs,n));if(i<0)return null
 const q=subs[i],long=lasts(q[3],q[2]);return{q,pace:long?Math.min(1,(stays(subs,i)-q[0])/(long+.1)):1}
}
function stays(subs,i){const q=subs[i],long=lasts(q[3],q[2]);return long<=q[1]-q[0]?q[1]:Math.min(q[0]+long+.1,(subs[i+1]?.[0]??q[1]+.7)-.1)}
function tickFilm(dt){
 if(state.film.clip){tickReel(dt);return}
 if(!state.go){titles(dt);return}
 dt*=speaking(state.film.subs,state.t)?.pace??1;state.t+=dt
 const t=state.t,s=speaking(state.film.subs,t)?.q||null
 if(s!==state.sub){state.sub=s;root.who.textContent=s?s[2]:'';root.line.textContent=s?s[3]:'';if(s)sayLine(s[3],s[2])}
 // The black bars open as he stands in the street.
 root.classList.toggle('open',state.film.length-t<1.3)
 if(t>=state.film.length){finish();return}
 state.film.tick(t,dt)
}

function shot(i){
 const s=state.shots[i]
 if(!s){finish();return}
 state.shot=i;state.line=0;state.t=0
 if(s.enter==='shot'){
  state.hooks.sfx?.('shot');root.flash.style.transition='none';root.flash.style.opacity=1;void root.flash.offsetWidth
  root.flash.style.transition='opacity 2.2s ease-in';root.flash.style.opacity=0
 }
 const cur=root.imgs[state.flip],old=root.imgs[1-state.flip]
 old.classList.remove('on')
 if(s.img){
  state.flip=1-state.flip
  cur.style.transition='none';cur.classList.remove('on');cur.style.backgroundImage=`url(${s.img})`;cur.style.transformOrigin=s.from||'50% 50%'
  void cur.offsetWidth;cur.style.transition='';requestAnimationFrame(()=>cur.classList.add('on'))
 }
 root.alarm.classList.toggle('on',s.fx==='alarm')
 if(s.fx==='alarm')state.hooks.sfx?.('alarm')
 root.card.classList.toggle('on',!!s.card)
 root.cardTitle.textContent=s.card||'';root.cardSub.textContent=s.sub||''
 if(s.card)state.hooks.sfx?.('boom')
 showLine()
}
function showLine(){
 const s=state.shots[state.shot],[who,text]=s.lines[state.line]
 root.who.textContent=who;root.line.textContent=text;state.lineT=0
 state.lineDur=s.hold||Math.max(2.6,1.2+text.length*.055,lasts(text)+.6)
 sayLine(text)
 if(text)state.hooks.sfx?.('tick')
}
function next(){
 if(!state)return
 const s=state.shots[state.shot]
 if(state.line+1<s.lines.length){state.line++;showLine();return}
 shot(state.shot+1)
}
function finish(){
 hushLine()
 if(!state)return
 const done=state.hooks.done
 if(state.film?.clip){const clip=state.film.clip;setTimeout(()=>{clip.pause();clip.removeAttribute('src');clip.load();clip.remove();root.classList.remove('reel')},460)}
 if(state.film){
  // The last picture stays until the game takes over; without one the menu comes back
  if(!state.film.titles)document.body.className='play';else if(!state.go)document.body.className=''
  veil(0);root.lead.classList.remove('on')
  root.classList.add('leaving');setTimeout(()=>{if(!state)root.hidden=true},460)
 }else root.hidden=true
 state=null;root.alarm.classList.remove('on')
 done?.()
}
// Called every frame while playing: auto-advance and controller buttons.
export function tick(dt){
 if(!state)return
 if(state.film){tickFilm(dt);if(!state)return}
 if(!state.film){state.lineT+=dt;if(state.lineT>state.lineDur)next()}
 if(!state)return
 let g=null
 try{g=[...(globalThis.TrocaderoPad?.read()??navigator.getGamepads?.()??[])].find(p=>p?.connected)}catch{}
 if(g){
  const d=[0,1,9,2].map(i=>g.buttons[i]?.pressed)
  const hit=i=>d[i]&&!state.padPrev[i]
  if(hit(1)||hit(2)||(state.film&&hit(0))){state.padPrev=d;finish();return}
  if(hit(0)||hit(3))next()
  if(state)state.padPrev=d
 }
}
