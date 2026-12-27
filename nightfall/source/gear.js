// Bounty money and what it buys. Everyone he brings down has a price on his head: more for a clean shot, twice
// for one nobody heard, and more on a harder setting. He spends it on the arm, the guns and himself, from the
// menu or between levels, and keeps what he has bought for good. The rest of the game reads `perk`.
import {saves} from './dev'
import {mode} from './mode'
const KEY='nightfall.gear',$=id=>document.getElementById(id)
// id, name, what it does at each of its three steps, price of the first
const P=(...n)=>n.map(v=>v+'%')
export const GEAR=[
 ['Arm','腕',[
  ['charge','Fast charge','The punch charges {} faster.',P(25,50,80),350],
  ['reach','Long reach','He catches people {} further off.',['0.6 m','1.2 m','1.8 m'],300],
  ['drain','Drain','Everyone he brings down by hand gives back {} health.',[8,15,24],400],
  ['wave','Wide blast','The arm blast reaches {} further and comes back sooner.',['1 m','2 m','3 m'],350]]],
 ['Guns','銃',[
  ['mags','Deep magazines','Every magazine holds {} more.',P(15,30,50),400],
  ['hot','Hot loads','Every round does {} more damage.',P(8,16,25),500],
  ['hush','Silencer','Shots are heard {} less far off.',P(25,45,65),300],
  ['hands','Quick hands','He reloads {} faster.',P(20,40,65),300],
  ['pouch','Big pouches','He carries {} more spare rounds, and more grenades.',P(25,50,80),350]]],
 ['Body','体',[
  ['shield','Second skin','The shield holds {} more.',P(20,40,65),450],
  ['steps','Soft steps','They take {} longer to notice him, and hear his running less.',P(20,45,80),300],
  ['ghost','Dead air','In the cloak, whatever he does is heard {} less far off.',P(35,65,90),300],
  ['nerve','Long moment','Bullet time lasts {} longer.',P(25,50,80),350],
  ['legs','Spring legs','Dashes come back {} sooner.',P(25,50,80),300]]]]
const ALL=GEAR.flatMap(g=>g[2]),STEP=[1,2,3.5]
export const purse={yen:0,own:{}}
// What the rest of the game multiplies by. All ones with nothing bought.
export const perk={}
function work(){
 const n=id=>purse.own[id]||0,at=(id,...v)=>[0,...v][n(id)]
 Object.assign(perk,{charge:1+at('charge',.25,.5,.8),reach:at('reach',.6,1.2,1.8),drain:at('drain',8,15,24),wave:at('wave',1,2,3),mags:1+at('mags',.15,.3,.5),hot:1+at('hot',.08,.16,.25),hush:1-at('hush',.25,.45,.65),hands:1+at('hands',.2,.4,.65),pouch:1+at('pouch',.25,.5,.8),nades:n('pouch'),shield:100+at('shield',20,40,65),steps:1/(1+at('steps',.2,.45,.8)),ghost:1-at('ghost',.35,.65,.9),nerve:1+at('nerve',.25,.5,.8),legs:1+at('legs',.25,.5,.8)})
}
try{const k=JSON.parse(saves.get(KEY));if(k?.v===1){purse.yen=Math.max(0,+k.yen||0);for(const [id] of ALL)if([1,2,3].includes(k.own?.[id]))purse.own[id]=k.own[id]}}catch{}
work()
const keep=()=>saves.set(KEY,JSON.stringify({v:1,...purse}))
export const price=id=>{const g=ALL.find(g=>g[0]===id),n=purse.own[id]||0;return n>2?0:Math.round(g[4]*STEP[n]/50)*50}
export const affords=()=>ALL.some(([id])=>price(id)&&price(id)<=purse.yen)
export const money=n=>'¥'+Math.round(n).toLocaleString('en-GB')
let told=()=>{},gained=0,shown=0,dirty=0
export const onBuy=f=>{told=f}
// ---------------------------------------------------------------- earning
const HEAD={boss:1500,android:60,turret:50,drone:35,man:45}
export function bounty(e,part,kind){
 if(e.extra)return 0
 let n=HEAD[e.boss?'boss':e.turret?'turret':e.drone?'drone':e.android?'android':'man']
 if(e.foe)n=e.kind.pay
 if(!e.boss){if(kind==='silent')n*=2;else if(part)n*=1.5}
 return earn(n*mode.score)
}
export function earn(n){n=Math.round(n/5)*5;purse.yen+=n;gained+=n;shown=2.6;dirty=1.5;return n}
// The count in play: what he has, and what he just got.
export function counter(dt){
 if(dirty&&(dirty=Math.max(0,dirty-dt))===0)keep()
 const el=$('yen');if(shown<=0)return
 shown-=dt;el.hidden=shown<=0;const text=money(purse.yen)+'|+'+gained
 if(shown<=0)gained=0;else if(el.dataset.t!==text){el.dataset.t=text;el.firstElementChild.textContent=money(purse.yen);el.lastElementChild.textContent='+'+gained;el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
}
export const bank=()=>{if(dirty){dirty=0;keep()}}
// ---------------------------------------------------------------- the page
let sound=()=>{}
export function shop(play){
 if(play)sound=play
 const box=$('gear');if(!box.childElementCount){
  box.innerHTML='<p id="wallet"><b></b><span>Bounty</span></p><p id="gearNote" aria-live="polite"></p>'+GEAR.map(([name,jp,rows])=>`<h3>${name}<span class="k" lang="ja" aria-hidden="true">${jp}</span></h3>`+rows.map(([id,words])=>`<button data-id="${id}"><span>${words}</span><i></i><i></i><i></i><b></b></button>`).join('')).join('')
  for(const b of box.querySelectorAll('button')){b.onclick=()=>buy(b.dataset.id);b.onfocus=b.onpointerenter=()=>tell(b.dataset.id)}
 }
 $('gearNote').textContent='Bring people down to earn. Clean shots pay half as much again, silent ones double.'
 paint()
}
function tell(id){const [,name,says,by]=ALL.find(g=>g[0]===id),n=purse.own[id]||0;$('gearNote').textContent=(n>2?name+', finished: ':'')+says.replace('{}',by[Math.min(n,2)])}
function paint(){
 $('wallet').firstElementChild.textContent=money(purse.yen)
 for(const b of $('gear').querySelectorAll('button')){const id=b.dataset.id,n=purse.own[id]||0,cost=price(id);[...b.querySelectorAll('i')].forEach((i,k)=>i.classList.toggle('on',k<n));b.lastElementChild.textContent=cost?money(cost):'Full';b.classList.toggle('dear',!!cost&&cost>purse.yen);b.classList.toggle('full',!cost)}
}
function buy(id){
 const cost=price(id);tell(id)
 if(!cost||cost>purse.yen){if(cost)$('gearNote').textContent+='  You need '+money(cost-purse.yen)+' more.';sound(false);return}
 purse.yen-=cost;purse.own[id]=(purse.own[id]||0)+1;work();keep();sound(true);told();paint()
 const name=ALL.find(g=>g[0]===id)[1];$('gearNote').textContent=name+' '+['','I','II','III'][purse.own[id]]+' fitted.'
}
