import {keep,recall} from './settings'
// Lighter graphics can be picked in Settings and are switched on by a loss.

// If the browser takes the picture away (the graphics card stalled, ran out of memory or its
// driver restarted) the page would stay white. Say so, keep the checkpoint, and come back with
// lighter graphics. The small print names the card and the place, for finding out why.
const $=id=>document.getElementById(id),KEY='nightfall.lost'
const read=()=>{try{return JSON.parse(sessionStorage.getItem(KEY))||{}}catch{return {}}}
const before=read()
// True on the page load straight after a loss.
export const back=!!before.back
if(back)try{sessionStorage.setItem(KEY,JSON.stringify({...before,back:false}))}catch{}
export const light=()=>$('light').checked
let gone=false
export const isLost=()=>gone
export function watch(renderer,{where,hush}){
 const gl=renderer.getContext(),name=gl.getExtension('WEBGL_debug_renderer_info')
 const card=String(gl.getParameter(name?name.UNMASKED_RENDERER_WEBGL:gl.RENDERER)).replace(/^ANGLE \(|\)$/g,'').replace(/\(0x[^)]*\)|vs_\S+|ps_\S+/g,'').replace(/\s+/g,' ')
 renderer.domElement.addEventListener('webglcontextlost',e=>{
 e.preventDefault();if(gone)return;gone=true
 const info=renderer.info,times=(before.times||0)+1,line=[card,where(),info.programs?.length+' shaders',info.memory.textures+' pictures',innerWidth+' × '+innerHeight,light()?'lighter':'full'].join('  /  ')
 hush()
 keep('prefs',{...recall('prefs'),light:true})
 try{sessionStorage.setItem(KEY,JSON.stringify({times,back:true,line}))}catch{}
 $('lost').hidden=false;$('lostWhy').textContent=line
 const again=()=>location.reload()
 $('reconnect').onclick=again;$('reconnect').focus()
 // By itself the first time; after that he decides
 const pads=()=>{let g=[];try{g=[...navigator.getGamepads()]}catch{}if(g.some(g=>g?.buttons[0]?.pressed))again();else requestAnimationFrame(pads)};setTimeout(pads,1200)
 if(times<2){let left=6;const count=()=>{$('reconnect').lastElementChild.textContent=left||'';if(left--)setTimeout(count,1000);else again()};count()}
 })
}
