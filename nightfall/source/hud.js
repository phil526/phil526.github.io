// What the display says: small writers that touch the page only when something has changed.
const $=id=>document.getElementById(id)
const said=new Map()
const tell=(key,value,write)=>{if(said.get(key)!==value){said.set(key,value);write(value)}}
const text=(el,value)=>{if(el.textContent!==value)el.textContent=value}
// Signs in the world are painted with these too, so have them ready before the first one is drawn.
for(const face of ['400 40px Anton','600 40px "Barlow Condensed"','500 16px "IBM Plex Mono"'])document.fonts?.load(face).catch(()=>{})

// ---------------------------------------------------------------- menus
// The heading is cut in two by a sword stroke, so it is drawn twice: the lower half from data-t.
const MARKS={Nightfall:'夜幕',Paused:'停止','Signal lost':'断絶',Aborted:'中止','Prelude complete':'完了','You are out':'脱出',Controls:'操作',Settings:'設定',Developer:'開発','Touch controls':'調整',Chapters:'章',Upgrades:'改造','Level complete':'評価'}
export function title(words){
 const h=document.querySelector('h1');h.firstElementChild.textContent=h.dataset.t=words;h.style.setProperty('--fit',Math.min(1,9.4/words.length));$('city').firstElementChild.textContent=MARKS[words]||'夜幕'
}
export function pageTitle(words=''){const h=document.querySelector('h2');h.textContent=words;h.dataset.j=MARKS[words]||''}
export function label(id,words,more='',mark){
 const b=$(id);b.querySelector('.w').textContent=words;b.querySelector('small').textContent=more;const k=b.querySelector('.k');k.hidden=(words+more).length>19;if(mark)k.textContent=mark
}
export function brief(words=''){$('brief').textContent=words;$('brief').hidden=!words}
// Every row stands a little to the left of the one above it, along the slope of the panel.
export function steps(){[...document.querySelectorAll('nav button')].filter(b=>!b.hidden).forEach((b,i)=>b.style.setProperty('--i',i))}
export const fill=i=>i.style.setProperty('--p',(i.value-i.min)/(i.max-i.min))
addEventListener('input',e=>{if(e.target.type==='range')fill(e.target)},true)

// ---------------------------------------------------------------- in play
const SHORT={'MOUSE WHEEL':'WHEEL','LEFT CLICK':'LMB','RIGHT CLICK':'RMB','MIDDLE CLICK':'MMB','MOUSE BACK':'M4','MOUSE FORWARD':'M5','CAPS LOCK':'CAPS','PAGE UP':'PGUP','PAGE DOWN':'PGDN'}
const short=key=>SHORT[key]||key
// An ability: its sign, one value that matters now, and its name. Without a count the value is the key.
export function tile(id,key,name,{value='',meter=-1,on=false,off=false}={}){
 const el=$(id);key=short(key)
 tell(id,[key,name,value,on,off].join('|'),()=>{
  text(el.children[1],String(value===''?key:value));text(el.children[2],(value===''||!key?'':key+' ')+name)
  el.classList.toggle('on',on);el.classList.toggle('off',off);el.classList.toggle('long',el.children[1].textContent.length>3)
 })
 if(meter>=0)tell(id+'%',Math.round(meter*100),v=>el.style.setProperty('--meter',v+'%'))
}
export function vitals(life,shield,dashes){
 tell('life',Math.ceil(life),v=>{$('hp').firstElementChild.textContent=v;$('hp').style.setProperty('--life',Math.max(0,Math.min(1,v/100)));$('hp').classList.toggle('low',v<=35)})
 tell('shield',Math.round(shield),v=>{$('shield').style.setProperty('--shield',v+'%');$('shield').classList.toggle('empty',v<=0)})
 tell('dashes',dashes,v=>{$('dashes').dataset.n=v})
}
export function rounds(left,max,loading,spare){
 tell('rounds',left+'/'+max+'/'+spare+loading,()=>{
  const el=$('ammo'),[n,of]=el.children;el.classList.toggle('loading',loading);el.classList.toggle('low',!loading&&left<=max*.2)
  n.textContent=loading?'Recharging':left;of.textContent=loading?'':'/'+spare;el.classList.toggle('last',spare===0);el.style.setProperty('--n',loading?0:left);el.style.setProperty('--max',max)
 })
}
export function aim(threat){tell('aim',threat,v=>$('dot').classList.toggle('hit',v))}
// Where to go: the words, how far, and which way round. angle 0 is straight ahead, plus is to the right.
export function task(words,metres,angle){
 const a=Math.atan2(Math.sin(angle),Math.cos(angle)),side=a>0?'right':'left',far=Math.abs(a)
 tell('task',words,v=>{$('goal').firstElementChild.textContent=v})
 tell('way',metres+' m, '+(far<.5?'ahead':far<1.9?'to your '+side:far>2.75?'behind you':'behind you to the '+side),v=>{$('goal').querySelector('em').textContent=v})
 tell('turn',Math.round(a/.13)*.13,v=>{$('goal').querySelector('svg').style.transform='rotate('+v.toFixed(2)+'rad)'})
}
// Who is left on the floor: shown when it changes, then out of the way again.
let since=0,crowd=''
export function tally(parts,dt){
 const words=parts.filter(p=>p[0]).map(([n,one])=>n+' '+one+(n>1?'s':'')).join(',  ')
 if(words!==crowd){crowd=words;since=5;$('tally').textContent=words?words+' left':'Floor clear'}
 since-=dt;tell('tally',since>0,v=>{$('tally').hidden=!v})
}
export function forget(){crowd='';since=0;said.delete('tally')}
