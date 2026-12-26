// Developer mode: switches and sliders that bend the game while it runs, buttons that make something
// happen now, and a way straight to any place in it. Everything the rest of the game reads is in `dev`;
// with the mode off each value there is the normal one, so nothing changes for anybody else.
import {fill} from './hud'
const KEY='nightfall.dev'
const $=id=>document.getElementById(id)
// name in the game, words, normal value, and for a slider: from, to, step, unit. '%' is read as a fraction.
const P='%',GROUPS=[
 ['Me',[
 ['god','No damage',false],['unseen','Enemies never see me',false],['harm','Damage I take',100,0,400,10,P],
 ['speed','Moving speed',100,50,300,10,P],['jump','Jump height',100,50,400,10,P],['gravity','Gravity',100,20,200,10,P],
 ['dash','Dash speed',100,50,250,10,P],['dashes','Endless dashes',false],['ghost','Walk through walls',false]]],
 ['Powers',[
 ['surge','Overdrive always ready',false],['slow','Bullet time always ready',false],['blast','Arm blast always ready',false],['nades','Endless grenades',false]]],
 ['Guns',[
 ['ammo','Endless ammo',false],['auto','Pistol fires while held',false],
 ['rifle','Rifle magazine',36,1,99,1],['uzi','Uzi magazine',45,1,99,1],['pistol','Pistol magazine',7,1,99,1],
 ['damage','Damage I do',100,10,1000,10,P],['rate','Firing speed',100,30,400,10,P],['reload','Recharge speed',100,50,500,10,P],
 ['recoil','Recoil',100,0,300,10,P],['wide','Aim help',100,20,500,10,P]]],
 ['Enemies',[
 ['freeze','Freeze them',false],['foeHealth','Health',100,10,500,10,P],['foeSpeed','Speed',100,20,250,10,P],
 ['foeAim','Aim',100,20,400,10,P],['bolt','Bullet speed',100,20,300,10,P]]],
 ['Bosses',[
 ['bossHealth','Boss health',100,10,500,10,P],['bossSpeed','Boss speed',100,20,200,10,P]]],
 ['World',[
 ['time','Game speed',100,10,200,5,P],['fov','Field of view',77,55,110,1,'°'],['clean','Clear screen, for filming',false],['read','Show readings',false]]]]
const ROWS=GROUPS.flatMap(g=>g[1]),used=r=>v=>r[6]===P?v/100:v
const clamp=(r,v)=>typeof r[2]==='boolean'?!!v:Math.min(r[4],Math.max(r[3],+v))
export const dev={on:false}
let set={},told=()=>{}
try{
 const k=JSON.parse(localStorage.getItem(KEY));if(k?.v===1){dev.on=!!k.on;for(const r of ROWS)if(typeof k.set?.[r[0]]===typeof r[2]&&k.set[r[0]]===k.set[r[0]])set[r[0]]=clamp(r,k.set[r[0]])}
}catch{}
const now=r=>r[0] in set?set[r[0]]:r[2]
function settle(save=true){
 for(const r of ROWS)dev[r[0]]=used(r)(dev.on?now(r):r[2])
 document.documentElement.classList.toggle('clean',dev.clean)
 for(const r of ROWS){
 const i=$('dev-'+r[0]),v=now(r);if(typeof r[2]==='boolean')i.checked=v;else{i.value=v;i.nextElementSibling.textContent=v+(r[6]||'');fill(i)}
 i.parentElement.classList.toggle('mine',v!==r[2])
 }
 $('devOn').checked=dev.on;$('devRows').classList.toggle('idle',!dev.on)
 if(save){try{localStorage.setItem(KEY,JSON.stringify({v:1,on:dev.on,set}))}catch{}}
 told()
}
// Anything touched on the page switches the mode on.
export function developer(on=true){if(dev.on===on)return;dev.on=on;settle()}

// ---------------------------------------------------------------- his real progress
// Checkpoints go through here. In a run where developer mode has been on they are kept to one side, for that
// run only, and the ones he earned are left as they were.
const aside=new Map()
let bent=false
export const saves={
 get(k){if(aside.has(k))return aside.get(k);try{return localStorage.getItem(k)}catch{return null}},
 set(k,v){if(!dev.on&&!bent)try{localStorage.setItem(k,v);aside.delete(k);return}catch{}aside.set(k,v)},
 remove(k){if(!dev.on&&!bent)try{localStorage.removeItem(k);aside.delete(k);return}catch{}aside.set(k,null)}}
// He starts or goes on playing; a run is over.
export function running(){if(dev.on)bent=true}
export function over(){if(!dev.on){if(bent)aside.clear();bent=false}}

// ---------------------------------------------------------------- the page
const box=$('dev'),row=r=>typeof r[2]==='boolean'?`<label>${r[1]}<input type="checkbox" id="dev-${r[0]}"></label>`:
 `<label>${r[1]}<input type="range" min="${r[3]}" max="${r[4]}" step="${r[5]}" data-step="${r[5]*(r[6]===P&&r[4]>400?5:r[5]===1&&r[4]>90?2:1)}" id="dev-${r[0]}"><output></output></label>`
box.innerHTML='<button id="devGo" hidden>Resume</button><label>Developer mode<input type="checkbox" id="devOn"></label><p id="devNote" aria-live="polite"></p><div id="devNow"></div><div id="devJump"></div><div id="devRows">'+
 GROUPS.map(([name,rows])=>`<h3>${name}</h3>`+rows.map(row).join('')).join('')+'</div><button id="devCopy">Copy my changes</button><button id="devPlain">Everything back to normal</button>'
const HELP='While this is on, checkpoints are not saved, so your own progress stays as it is.'
const note=(text=HELP)=>{$('devNote').textContent=text}
for(const r of ROWS)$('dev-'+r[0]).addEventListener('input',e=>{const i=e.target,v=typeof r[2]==='boolean'?i.checked:clamp(r,i.value);if(v===r[2])delete set[r[0]];else set[r[0]]=v;dev.on=true;note();settle()})
$('devOn').addEventListener('input',e=>{developer(e.target.checked);note()})
$('devPlain').onclick=()=>{set={};dev.on=false;settle();note('Everything is back to normal and developer mode is off.')}
$('devCopy').onclick=()=>{
 const mine=ROWS.filter(r=>now(r)!==r[2]).map(r=>r[1]+': '+(now(r)===true?'on':now(r)+(r[6]||'')+' (normal '+r[2]+(r[6]||'')+')'))
 if(!mine.length){note('Nothing is changed yet.');return}
 const text='Nightfall, developer mode\n'+mine.join('\n');note(text)
 navigator.clipboard?.writeText(text).then(()=>note('Copied:\n'+mine.join('\n'))).catch(()=>{})
}
const buttons=(at,title,list)=>{
 const el=$(at);el.replaceChildren();if(!list?.length)return
 const h=document.createElement('h3');h.textContent=title;const g=document.createElement('div');g.className='grid';el.append(h,g)
 for(const [name,act] of list){const b=document.createElement('button');b.textContent=name;b.onclick=()=>{developer();const said=act();if(said)note(said)};g.append(b)}
}
// Called as the page opens. here: what can be done to the place he is in; there: every place he can go.
export function open({paused,here,there}){
 $('devGo').hidden=!paused;note();buttons('devNow','Now',here);buttons('devJump','Go to',there)
}
export const onTune=f=>{told=f;settle(false)}
