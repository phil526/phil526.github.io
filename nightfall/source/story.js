// Prelude cutscenes. The intro is one film that ends on the opening view of the
// street; the ending is painted stills with a slow push-in and subtitles.
// A / Enter / Space / click shows the next line; B / Esc / Start skips the whole scene.
import film from './story/intro.mp4'
import s06 from './story/s06.webp'
import s07 from './story/s07.webp'
import s08 from './story/s08.webp'
import s09 from './story/s09.webp'
import s10 from './story/s10.webp'

const CALLER='Unknown caller',HUNTER='The Hunter',BOSS='The Benefactor'
export const SCENES={
 // Subtitles are [from, to, speaker, text] in seconds of film time.
 intro:{film,subs:[
  [.5,2.5,CALLER,'Sanei Labs. Fifth floor vault.'],
  [2.9,4.3,CALLER,'One microchip.'],
  [4.5,7.4,CALLER,'Bring it to me, and name your price.'],
  [8.1,10.3,'','NEO TOKYO  //  2099'],
  [11,13.8,HUNTER,'One street. Five floors.'],
  [14.1,16,HUNTER,'Then I get paid.']]},
 ending:[
  {img:s06,from:'50% 50%',fx:'alarm',lines:[
   ['SANEI SECURITY','Vault sealed. Target contained. Drop the weapon.'],
   [HUNTER,'No guards on the top floor. No alarms. It was a setup.']]},
  {img:s07,from:'40% 45%',lines:[
   [BOSS,'You really are the best. That is exactly why I chose you.'],
   [HUNTER,'You. You hired me.'],
   [BOSS,'I never wanted the chip, hunter.']]},
  {img:s08,from:'50% 40%',lines:[
   [BOSS,'Goodnight.']],after:'shot'},
  {img:s09,from:'50% 50%',lines:[
   [BOSS,'Seal him. Keep the gene alive, whatever it takes.'],
   ['Lab technician','Subject stable. Beginning cryo-storage.']]},
  {card:'50 YEARS LATER',lines:[['','']],hold:3.2},
  {img:s10,from:'55% 45%',fx:'alarm',lines:[
   ['','MILITARY RESEARCH FACILITY  //  2149'],
   ['System','Subject K. Gene fusion with alien tissue: 61 percent. Vital signs rising.'],
   ['Lab technician','He is waking up. That is not possible.']]},
  {card:'NIGHTFALL',sub:'Prelude complete  //  To be continued',lines:[['','']],hold:5}
 ]
}

const css=`
#story{position:fixed;inset:0;z-index:20;background:#000;overflow:hidden;cursor:pointer;touch-action:none}
#story .img{position:absolute;inset:-2%;background:center/cover no-repeat;opacity:0;transform:scale(1);transition:opacity .9s ease,transform 14s linear}
#story .img.on{opacity:1;transform:scale(1.09)}
#story{transition:opacity .45s}
#story.leaving{opacity:0;pointer-events:none}
#story video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000}
#story.film .bar{transition:height 1.1s ease}
#story.film.open .bar{height:0}
#story .bar{position:absolute;left:0;right:0;height:11vh;background:#000;z-index:2}
#story .bar.t{top:0}#story .bar.b{bottom:0}
#story .alarm{position:absolute;inset:0;z-index:1;background:radial-gradient(ellipse at center,transparent 40%,#ff1a0a55);opacity:0;mix-blend-mode:screen;pointer-events:none}
#story .alarm.on{animation:storyAlarm 1.1s infinite}
@keyframes storyAlarm{50%{opacity:1}}
#story .flash{position:absolute;inset:0;z-index:4;background:#fff;opacity:0;pointer-events:none}
#story .sub{position:absolute;left:8vw;right:8vw;bottom:13.5vh;z-index:3;text-align:center;text-shadow:0 2px 8px #000,0 0 2px #000}
#story .who{font:500 clamp(11px,1vw,15px) 'IBM Plex Mono';color:var(--red);letter-spacing:.2em;min-height:1.3em}
#story .line{font:600 clamp(19px,2.2vw,36px)/1.25 'Barlow Condensed';letter-spacing:.05em;text-transform:none;color:#f2f2eb;margin-top:.3em;min-height:1.25em}
#story .card{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;opacity:0;transition:opacity 1.2s}
#story .card.on{opacity:1}
#story .card b{font:400 clamp(44px,8vw,130px)/1 Anton;letter-spacing:.04em;color:#eeeee7;width:auto;height:auto;background:none;box-shadow:none;transform:none;margin:0}
#story .card small{font:500 clamp(12px,1.2vw,18px) 'IBM Plex Mono';color:var(--red);letter-spacing:.25em;margin:1.4em 0 0}
#story .skip{position:absolute;right:3.6vw;top:3.4vh;z-index:5;padding:10px 0 10px 16px;font:500 11px 'IBM Plex Mono';letter-spacing:.14em;color:#ffffffa0}
`

let root,state=null
function el(tag,cls,parent){const e=document.createElement(tag);if(cls)e.className=cls;parent.appendChild(e);return e}
function build(){
 const style=document.createElement('style');style.textContent=css;document.head.appendChild(style)
 root=el('div','',document.body);root.id='story';root.hidden=true
 root.film=el('video','',root);root.film.playsInline=true;root.film.preload='auto';root.film.hidden=true
 root.film.setAttribute('playsinline','')
 root.imgs=[el('div','img',root),el('div','img',root)]
 root.alarm=el('div','alarm',root)
 el('div','bar t',root);el('div','bar b',root)
 const sub=el('div','sub',root);root.who=el('div','who',sub);root.line=el('div','line',sub)
 root.card=el('div','card',root);root.cardTitle=el('b','',root.card);root.cardSub=el('small','',root.card)
 root.flash=el('div','flash',root)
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
 root.classList.remove('leaving','open');root.classList.toggle('film',!!shots.film)
 if(shots.film){playFilm(shots,hooks);return}
 state={shots,hooks,shot:-1,line:0,t:0,lineT:0,flip:0,padPrev:[true,true,true,true]}
 root.hidden=false
 root.skip.textContent=document.documentElement.classList.contains('gamepad')?'A  NEXT     B  SKIP':matchMedia('(pointer:coarse)').matches?'SKIP  ›':'CLICK / ENTER  NEXT     ESC  SKIP'
 root.imgs.forEach(i=>{i.classList.remove('on');i.style.backgroundImage=''})
 root.card.classList.remove('on');root.alarm.classList.remove('on')
 shot(0)
}
export const playing=()=>!!state

// Fetch the film while the menu is up, so it starts at once.
export function preload(){if(!root)build();if(!root.film.src){root.film.src=film;root.film.load()}}
// hooks.ready() runs once the film is on screen, to set up the street behind it.
function playFilm(scene,hooks){
 state={film:scene,hooks,sub:null,stall:0,padPrev:[true,true,true,true],armed:0}
 root.hidden=false;root.who.textContent=root.line.textContent=''
 root.card.classList.remove('on');root.alarm.classList.remove('on')
 root.imgs.forEach(i=>i.classList.remove('on'))
 root.skip.textContent=document.documentElement.classList.contains('gamepad')?'A  /  B  SKIP':matchMedia('(pointer:coarse)').matches?'SKIP  ›':'ENTER  /  ESC  SKIP'
 const v=root.film
 preload();v.hidden=false;v.currentTime=0;v.muted=!hooks.volume;v.volume=hooks.volume||0
 v.onended=finish;v.onerror=finish
 // A controller press does not count as a tap in every browser: play silently then.
 v.play().catch(()=>{v.muted=true;v.play().catch(finish)})
 setTimeout(()=>{if(state?.film)hooks.ready?.()},450)
}
function tickFilm(dt){
 const v=root.film,t=v.currentTime,s=state.film.subs.find(q=>t>=q[0]&&t<q[1])||null
 if(s!==state.sub){state.sub=s;root.who.textContent=s?s[2]:'';root.line.textContent=s?s[3]:''}
 // The black bars open as he stands up in the street.
 root.classList.toggle('open',v.duration-t<1.5)
 // Give up on a film that cannot load rather than leave a black screen.
 state.stall=t===state.last&&!v.ended?state.stall+dt:0;state.last=t
 if(state.stall>9)finish()
}

function shot(i){
 const s=state.shots[i]
 if(!s){finish();return}
 state.shot=i;state.line=0;state.t=0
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
 state.lineDur=s.hold||Math.max(2.6,1.2+text.length*.055)
 if(text)state.hooks.sfx?.('tick')
}
function next(){
 if(!state)return
 const s=state.shots[state.shot]
 if(state.line+1<s.lines.length){state.line++;showLine();return}
 if(s.after==='shot'){
  state.hooks.sfx?.('shot')
  root.flash.style.transition='none';root.flash.style.opacity=1
  root.imgs.forEach(i=>i.classList.remove('on'))
  root.who.textContent=root.line.textContent=''
  requestAnimationFrame(()=>{root.flash.style.transition='opacity 1.6s';root.flash.style.opacity=0})
  const at=state.shot+1
  state.wait=1.8;state.waitShot=at
  return
 }
 shot(state.shot+1)
}
function finish(){
 if(!state)return
 const done=state.hooks.done
 if(state.film){
  const v=root.film
  v.onended=v.onerror=null;v.pause()
  root.classList.add('leaving');setTimeout(()=>{if(!state){root.hidden=true;v.hidden=true}},460)
 }else root.hidden=true
 state=null;root.alarm.classList.remove('on')
 done?.()
}
// Called every frame while playing: auto-advance and controller buttons.
export function tick(dt){
 if(!state)return
 if(state.film){tickFilm(dt);if(!state)return}
 else if(state.wait){
  state.wait-=dt
  if(state.wait<=0){state.wait=0;shot(state.waitShot)}
  return
 }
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
