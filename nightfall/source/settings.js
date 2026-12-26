// The player's own settings, kept on this device apart from the checkpoint: every
// slider and tick box in the Settings panel, and the keys chosen in Controls.
import {fill} from './hud'
const KEY='nightfall.settings'
const $=id=>document.getElementById(id)
let kept={}
try{const s=JSON.parse(localStorage.getItem(KEY));if(s?.v===1)kept=s}catch{}
const write=()=>{try{localStorage.setItem(KEY,JSON.stringify({...kept,v:1}))}catch{}}
export const recall=name=>kept[name]
export function keep(name,value){kept[name]=value;write()}

const inputs=[...document.querySelectorAll('#sizes input,#prefs input')],tick=i=>i.type==='checkbox'
const show=i=>{if(i.type==='range')fill(i);const o=i.parentElement.querySelector('output');if(o)o.textContent=i.dataset.unit==='%'?i.value+'%':Number(i.value).toFixed(i.step.includes('.')?1:0)}
const saved=kept.prefs&&typeof kept.prefs==='object'?kept.prefs:{}
for(const i of inputs){
 const v=saved[i.id]
 if(tick(i)){if(typeof v==='boolean')i.checked=v}
 else if(Number.isFinite(v))i.value=v
 show(i)
 i.addEventListener('input',()=>{show(i);keep('prefs',Object.fromEntries(inputs.map(i=>[i.id,tick(i)?i.checked:Number(i.value)])))})
}
// On a touch screen the same slider sets how far a swipe turns the view.
if(matchMedia('(pointer:coarse)').matches)$('touchPage').hidden=false,$('prefs').querySelector('h3').textContent='Looking around',$('speed').parentElement.firstChild.data=matchMedia('(any-pointer:fine)').matches?'Mouse and swipe sensitivity':'Swipe sensitivity'
$('plain').onclick=()=>{for(const i of inputs){if(tick(i))i.checked=i.defaultChecked;else i.value=i.defaultValue;i.dispatchEvent(new Event('input',{bubbles:true}))}}

// How far the view turns for one count of the mouse, before invert.
export const turn=aiming=>.00043*$('speed').value*(aiming?$('aimSpeed').value/100:1)
export const flip=id=>$(id).checked?-1:1
// Holds the pointer. Raw input skips the acceleration the computer adds, where the browser can.
export function grab(){
 const ask=how=>{try{return Promise.resolve(document.body.requestPointerLock?.(how))}catch(e){return Promise.reject(e)}}
 ;($('raw').checked?ask({unadjustedMovement:true}).catch(()=>ask()):ask()).catch(()=>{})
}
