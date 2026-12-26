// The buttons on a touch screen: where each one sits and how big it is. Two sliders set the size
// of the joystick and of everything else. Bigger ones need room, so the layout is worked out here
// rather than in the style sheet: a handful of arrangements are tried in turn, and the first in
// which nothing touches anything else is used. A slider stops at the largest size that still fits.
import {keep,recall} from './settings'
const $=id=>document.getElementById(id),{min,max,hypot,round,atan2,cos,sin,PI}=Math,clamp=(v,a,b)=>min(b,max(a,v))
export const touch=matchMedia('(pointer:coarse)')
const LEAST=.6,STEP=.05,GAP=2
const ROUND={move:30,fire:30,sight:26,swap:24,leap:26,burst:26,reload:18,duck:14,leftLean:21,rightLean:21}
const NAMES={cloak:'Cloak',shock:'Shock',frag:'Frag',mode:'Rapid',blast:'Blast',surge:'Overdrive',scan:'Pulse',slow:'Slow',punch:'Punch'}
// Widest each word gets, in ems
const WIDE={cloak:6.6,shock:8.1,frag:7.4,mode:7.6,blast:9.2}

// Everything is bigger on a tablet, where the thumb has further to reach.
const base=H=>clamp(H*.135,66,108),hand=H=>clamp(H/620,1,1.22)
// how: 'column' abilities down the right side, 'row' along the top, 'top' beside the pause button,
// 'grid' two by two for a phone held upright. j: size of the joystick, u: of the buttons.
function lay(W,H,j,asked,how){
 const u=asked*hand(H)
 const r={},put=(id,x,y,w,h=w)=>{r[id]=[x,y,w,h]},right=W*.92,foot=H*.82,upright=how==='grid'
 const d=base(H)*j;put('move',W*.08-clamp((d-66)*.25,0,W*.045),foot-d,d)
 const lean=min(H*(H<=390?.55:.58),foot-d-10)-44*u;put('leftLean',W*.04,lean,44*u);put('duck',W*.04+48*u,lean,44*u);put('rightLean',W*.04+96*u,lean,44*u)
 put('fire',right-66*u,foot-66*u,66*u);put('sight',right-134*u,foot-60*u,54*u);put('leap',right-54*u,foot-134*u,54*u);put('burst',right-134*u,foot-128*u,54*u)
 if(upright){put('swap',right-54*u,foot-196*u,54*u);put('reload',right-129*u,foot-186*u,44*u)}
 else{
  put('swap',right-214*u,foot-54*u,54*u)
  if(how==='column')put('reload',W*.96-44*u,max(H*.61-44*u,H*.26+250*u),44*u);else put('reload',right-209*u,foot-118*u,44*u)
 }
 // Abilities, from the right edge
 const f=clamp(W*.0092,10,15)*u,tall=44*u,word=(id,x,y)=>{put(id,x-WIDE[id]*f,y,WIDE[id]*f,tall);return x-WIDE[id]*f-8}
 if(how==='column')['cloak','shock','frag','mode','blast'].forEach((id,i)=>word(id,W*.96,H*.26+i*50*u))
 else{
  if(upright){const y=max(H*.1+52,H*.2);word('shock',word('cloak',W*.96,y),y);word('frag',word('mode',W*.96,y+50*u),y+50*u)}
  else{const [px,py]=corner(W,H),y=how==='top'?py:H*.24;let x=how==='top'?px-8:W*.96;for(const id of ['cloak','shock','frag','mode'])x=word(id,x,y)}
  put('blast',W*.04,lean-tall-8,WIDE.blast*f,tall)
 }
 // The meters in the middle grow half as fast, and edge away from the right thumb
 const c=u<1?max(.8,u):1+(u-1)*.5,small=W<=570,g=(small?10:clamp(W*.01,11,16))*c,mid=W/2-(how==='top'||upright?max(0,u-1)*W*.16:0),h=44*c,row=H*.965-h
 const s=(small?9.6:10)*g,b=(small?9.2:9.6)*g,w=(small?11.4:H<=430?13:17.2)*g
 put('scan',mid-.0045*W-s,row,s,h);put('slow',mid+.0045*W,row,b,h);put('surge',mid-w/2,row-h-6,w,h)
 const p=clamp(W*.0115,12,19)*u;put('punch',W/2-3.2*p,min(H*.58,row-h-14-56*u,upright?lean-56*u-8:H),6.4*p,56*u)
 return {r,f,g,p,u:asked,j,round:u}
}
const METERS=['scan','slow','surge']
// The pause button, as style.css draws it
const corner=(W,H)=>{const w=max(46,56*clamp(min(W/1600,H/900),.5,1.5));return [W*.97-w,max(12,H*.049),w,max(44,w*.93)]}
function fits({r},W,H){
 const all=Object.entries({...r,pause:corner(W,H)})
 return all.every(([a,[x,y,w,h]],i)=>x>=4&&y>=4&&x+w<=W-4&&all.slice(i+1).every(([b,[X,Y,w2,h2]])=>{
  if(METERS.includes(a)&&METERS.includes(b))return true
  if(ROUND[a]&&ROUND[b])return hypot(x+w/2-X-w2/2,y+h/2-Y-h2/2)>=(w+w2)/2+GAP
  return x+w+GAP<=X||X+w2+GAP<=x||y+h+GAP<=Y||Y+h2+GAP<=y
 }))
}
export function plan(W,H,j,u){
 for(const how of H>560?['column','row','top','grid']:['row','top','grid']){const l=lay(W,H,j,u,how);if(fits(l,W,H))return l}
}
// What was asked for, or as near as this screen allows: the larger of the two gives way first.
export function settle(W,H,j,u){
 for(;;){const l=plan(W,H,j,u);if(l)return l;if(j<=LEAST&&u<=LEAST)return lay(W,H,LEAST,LEAST,'row');if(u>=j)u=max(LEAST,u-STEP);else j=max(LEAST,j-STEP)}
}

const wants=()=>[$('stickSize').value/100,$('buttonSize').value/100]
let now={j:1,u:1}
// Moving. The joystick follows the thumb any way at all; the joypad has eight directions, and pressing an
// arrow goes that way. Both are measured from the middle, so the first touch already counts. A thumb that
// comes down beside it rather than on it brings it along. Pushed past the ring, either one runs.
let kind=recall('moving')==='pad'?'pad':'stick',from=null
const mid=()=>{const [x,y,w]=now.r.move;return [x+w/2,y+w/2,w/2]}
export function nearStick(x,y){const [X,Y,r]=mid();return x<max(innerWidth*.3,X+r*1.6)&&y>Y-r*2.4}
export function grip(x,y){
 const [X,Y,r]=mid(),far=hypot(x-X,y-Y)>r*1.12;from=far?[max(r*.6,x),min(innerHeight-r*.6,y)]:[X,Y]
 $('move').style.translate=far?`${from[0]-X}px ${from[1]-Y}px`:'';$('move').classList.add('held');return steer(x,y)
}
export function steer(x,y){
 const r=mid()[2],full=r*1.05;let dx=(x-from[0])/full,dy=(y-from[1])/full,d=hypot(dx,dy);const s=$('move').style
 let way='';if(d<.16){dx=dy=0}
 else if(kind==='pad'){const h=round(atan2(dy,dx)/(PI/4))*PI/4,k=d>1.45?1.5:1;dx=cos(h)*k;dy=sin(h)*k;way=(dy<-.3?'u':dy>.3?'d':'')+(dx<-.3?'l':dx>.3?'r':'')}
 const k=min(1,d)/max(d,.001);s.setProperty('--x',(x-from[0])*(d>.16?k:1)+'px');s.setProperty('--y',(y-from[1])*(d>.16?k:1)+'px')
 $('move').dataset.way=way;$('move').classList.toggle('run',d>1.45);return [dx,dy]
}
export function letGo(){from=null;const m=$('move');m.classList.remove('held','run');m.dataset.way='';m.style.translate='';m.style.setProperty('--x','0px');m.style.setProperty('--y','0px')}
function moving(k){kind=k;document.documentElement.classList.toggle('dpad',k==='pad');for(const b of $('moving').querySelectorAll('button'))b.setAttribute('aria-pressed',b.value===k)}
$('moving').onclick=e=>{const b=e.target.closest('button');if(b){moving(b.value);keep('moving',b.value)}}
function arrange(){
 if(!touch.matches)return
 const W=innerWidth,H=innerHeight;now=settle(W,H,...wants())
 for(const [id,[x,y,w,h]] of Object.entries(now.r)){
  const s=$(id).style,word=!ROUND[id];s.top=y+'px';s.bottom='auto';s.height=h+'px'
  if(WIDE[id]||id==='scan'||id==='slow')s.width=w+'px'
  if(word){s.fontSize=(METERS.includes(id)?now.g:id==='punch'?now.p*1.35:now.f)+'px'
   // Words change, so hold the edge or the middle that should stay still
   if(id==='surge'||id==='punch'){s.left=x+w/2+'px';s.minWidth=w+'px'}
   else if(id==='slow'||id==='blast'&&x<W/2){s.left=x+'px';s.right='auto'}
   else{s.right=W-x-w+'px';s.left='auto'}
  }else{s.left=x+'px';s.right='auto';s.width=w+'px';s.fontSize=(id==='move'?w*.4545:ROUND[id]*now.round)+'px'}
 }
 $('hud').style.setProperty('--clear',H-now.r.surge[1]+10+'px')
 if(!$('ghosts').hidden)ghosts()
}
// The sliders' page shows every button where it will be, at its real size.
function ghosts(){
 $('ghosts').replaceChildren(...Object.entries(now.r).filter(([id])=>id!=='punch'&&id!=='blast').map(([id,[x,y,w,h]])=>{
  const e=document.createElement('div'),size=id==='move'?w*.4545:ROUND[id]?ROUND[id]*now.round:METERS.includes(id)?now.g:now.f
  e.className=(ROUND[id]?'round ':'')+id;if(ROUND[id])e.innerHTML=$(id).innerHTML;else{const k=$(id).querySelector('.k').cloneNode(true),w=document.createElement('em');w.textContent=NAMES[id];e.append(k,w)};e.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;font-size:${size}px`;return e
 }))
}
export function sizing(on){$('ghosts').hidden=!on;document.body.classList.toggle('sizing',on);$('sizeNote').textContent='';if(on)arrange()}
// Ahead of the listener that saves it: hold the slider at the largest size that fits.
$('sizes').addEventListener('input',e=>{
 if(!touch.matches||e.target.type!=='range')return
 const i=e.target,stick=i.id==='stickSize',asked=+i.value,fit=v=>plan(innerWidth,innerHeight,...(stick?[v/100,now.u]:[now.j,v/100]))
 let v=asked;while(v>+i.min&&!fit(v))v-=5
 i.value=v;$('sizeNote').textContent=v<asked?'That is as big as this screen allows.':''
},true)
$('sizes').addEventListener('input',arrange)
$('sameSizes').onclick=()=>{for(const id of ['stickSize','buttonSize']){$(id).value=100;$(id).dispatchEvent(new Event('input',{bubbles:true}))}}
moving(kind);addEventListener('resize',arrange);visualViewport?.addEventListener('resize',arrange);touch.addEventListener('change',arrange);arrange()
