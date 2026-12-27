// The story in seven chapters: how he did in each, which floors he may go back to, and the two pages that show it.
import {saves} from './dev'
import {floors} from './tower'
import {record,wipe} from './record'
import {mode} from './mode'
import {earn,money,bank} from './gear'
const shots=import.meta.glob('./chapters/*.webp',{eager:true,import:'default'})
const KEY='nightfall.chapters',RUN='nightfall.run',$=id=>document.getElementById(id)
// name, kanji, floors in the order he meets them, picture
export const CHAPTERS=[['Shinjuku, 2099','新宿',[0,6,7]],['Sanei tower','三栄',[1,2,3,4,5]],['Lab breakout','脱出',[8,9,10,11,12]],['The old street','旧新宿',[13,14,15]],['The night train','夜行列車',[16,17,18]],['The spire','尖塔',[19,20,21]],['The owner','御影',[22]]]
export const chapterOf=n=>CHAPTERS.findIndex(c=>c[2].includes(n))
// Seconds a good run takes on each floor
const PAR={0:80,6:100,7:60,1:110,2:110,3:120,4:120,5:170,8:150,9:75,10:85,11:130,12:190,13:90,14:110,15:110,16:90,17:170,18:90,19:120,20:120,21:150,22:260}
let kept={best:{},seen:[]}
try{const k=JSON.parse(saves.get(KEY));if(k?.v===1)kept={best:k.best||{},seen:Array.isArray(k.seen)?k.seen:[]}}catch{}
const keep=()=>saves.set(KEY,JSON.stringify({v:1,...kept}))
export const best=i=>kept.best[i]
export const reached=n=>n===0||n===8||kept.seen.includes(n)
// Somebody who has played before these pages were here has been everywhere up to his checkpoint.
export function been(tower,lab){
 const all=CHAPTERS.flatMap(c=>c[2]),upTo=n=>all.slice(0,all.indexOf(n)+1)
 const add=[...(tower?upTo(tower):[]),...(lab>8?upTo(lab):[])].filter(n=>!kept.seen.includes(n));if(add.length){kept.seen.push(...add);keep()}
}
// ---------------------------------------------------------------- the run he is on
let run={chapter:-1,floors:[]}
// quiet: the street is only being made ready behind the menu, so what is kept stays as it is.
export function start(n,again,quiet){
 const c=chapterOf(n);let old=null
 if(again)try{const k=JSON.parse(saves.get(RUN));if(k?.v===1&&k.chapter===c)old=k}catch{}
 run={chapter:c,floors:old?.floors||[]};wipe(old?.record);if(quiet)run.floors.push(n);else visit(n)
}
export function visit(n){if(!run.floors.includes(n))run.floors.push(n);if(!kept.seen.includes(n)){kept.seen.push(n);keep()}note()}
export const note=()=>{saves.set(RUN,JSON.stringify({v:1,...run,record}));bank()}
const clamp=v=>Math.max(0,Math.min(100,v))
export function judge(){
 const r=record,n=Math.max(1,run.floors.length),par=run.floors.reduce((s,f)=>s+PAR[f],0),k=Math.max(1,r.kills)
 const speed=clamp(100*par/Math.max(1,r.time)),aim=clamp(r.shots?130*r.hits/r.shots+70*r.weak/k:r.kills?90:0),guard=clamp(100-r.wounds*.35-r.falls*22),style=clamp((r.silent*22+r.fists*8+r.weak*5)/n+(r.alarms?Math.max(0,24-8*r.alarms/n):40))
 const score=(speed+aim+guard+style)/4*[.94,1,1.08][mode.level],rank=score>=82?'S':score>=66?'A':score>=49?'B':score>=33?'C':'D'
 return {rank,score,speed,aim,guard,style}
}
const clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
// Writes the page for the chapter he has just finished and pays him for it.
export function verdict(i){
 const g=judge(),r=record,had=kept.best[i],first=!had||g.score>had.score,pay={S:2600,A:1700,B:1100,C:700,D:400}[g.rank]*mode.score*(had?.5:1),got=earn(pay)
 if(first){kept.best[i]={rank:g.rank,score:Math.round(g.score),time:Math.round(r.time)};keep()}
 const row=(name,v,words)=>`<li><b>${name}</b><i style="--v:${Math.round(v)}%"></i><span>${words}</span></li>`,many=(n,one)=>n+' '+one+(n===1?'':'s')
 $('rank').innerHTML=`<div id="grade"><strong>${g.rank}</strong><p><b>${CHAPTERS[i][0]}</b><span>${had?(first?'New best':'Best so far: '+had.rank):'First time through'}</span><em>Bounty ${money(got)}</em></p></div><ul>`+
  row('Speed',g.speed,clock(r.time))+row('Aim',g.aim,Math.round(100*r.hits/Math.max(1,r.shots))+'%, '+many(r.weak,'clean hit'))+row('Untouched',g.guard,Math.round(r.wounds)+' health lost'+(r.falls?', down '+many(r.falls,'time'):''))+row('Style',g.style,r.silent+' silent'+', '+r.fists+' by hand, '+many(r.alarms,'alarm'))+'</ul><button id="rankGear">Upgrades</button>'
 return g.rank
}
// ---------------------------------------------------------------- the page with all of them
export function list(play){
 const box=$('acts');box.innerHTML=''
 CHAPTERS.forEach(([name,jp,on],i)=>{
  const open=on.filter(reached),b=kept.best[i],el=document.createElement('section');el.className=open.length?'':'shut'
  el.innerHTML=`<img alt="" src="${shots[`./chapters/${i+1}.webp`]}" loading="lazy" width="320" height="180"><div><h4><small>${i+1}</small>${name}<span class="k" lang="ja" aria-hidden="true">${jp}</span></h4><p></p></div><strong>${b?.rank||''}</strong>`
  const p=el.querySelector('p');if(!open.length)p.textContent='Not reached yet'
  for(const n of open){const q=document.createElement('button');q.textContent=floors[n].name;q.onclick=()=>play(n);p.append(q)}
  box.append(el)
 })
}
