import * as T from 'three'
import {keep,recall} from './settings'

// How much picture the graphics card is asked for. Settings has Automatic, Lowest, Low, Medium and
// High. Automatic goes by the name of the card and by what happened before: if the picture was
// lost, or the page vanished in the middle of play, the next visit starts one step lower.
const $=id=>document.getElementById(id),RUN='nightfall.running'
//  wide, film: width in pixels of the game's own picture and of the opening. out: widest the
//  finished picture may be. fps: most frames in a second, 0 for as many as the screen shows.
//  smooth, view: samples along the edges in the opening, and in the city beyond a window.
//  window: every how many frames the city beyond his window is drawn, 0 for a photograph of it.
//  shadow: size of the shadows in the opening. pictures: longest side of a texture.
//  mirror: width of what wet and polished floors reflect, and every how many frames it is drawn.
//  polish: whether floors indoors mirror anything at all.
//  blur: samples in the film's lens. crowd: people drawn in the street at once.
const STEPS=[
 {name:'Lowest',wide:800,film:800,out:1024,fps:30,smooth:0,window:0,view:480,viewSmooth:0,shadow:0,pictures:512,mirror:192,every:2,polish:false,blur:6,crowd:5},
 {name:'Low',wide:1024,film:1024,out:1366,fps:60,smooth:0,window:2,view:640,viewSmooth:0,shadow:512,pictures:1024,mirror:288,every:2,polish:true,blur:10,crowd:8},
 {name:'Medium',wide:1280,film:1440,out:1920,fps:60,smooth:0,window:1,view:960,viewSmooth:0,shadow:512,pictures:1024,mirror:512,every:1,blur:18,polish:true,crowd:13},
 {name:'High',wide:1440,film:1920,out:9999,fps:0,smooth:4,window:1,view:1280,viewSmooth:4,shadow:1024,pictures:4096,mirror:832,every:1,blur:30,polish:true,crowd:13}]

function cardName(){
 try{
 const gl=document.createElement('canvas').getContext('webgl2',{powerPreference:'high-performance'});if(!gl)return ''
 const ext=gl.getExtension('WEBGL_debug_renderer_info'),name=String(gl.getParameter(ext?ext.UNMASKED_RENDERER_WEBGL:gl.RENDERER))
 gl.getExtension('WEBGL_lose_context')?.loseContext();return name
 }catch{return ''}
}
// A card nobody has heard of starts on Low: too plain can be put right in Settings, a crash cannot.
export function guess(name,agent=navigator.userAgent){
 if(/swiftshader|basic render|llvmpipe|software/i.test(name))return 0
 if(/xbox/i.test(agent))return 2
 if(/RTX\s*[345]0[6-9]0|RX\s*(6[7-9]|7[7-9]|90)\d\d\b/i.test(name))return 3
 if(/RTX\s*(A?\d{4})|GTX\s*(10[78]0|16[56]0)|RX\s*(5[67]|6[56]|76)\d\d\b|Apple M\d/i.test(name))return 2
 return 1
}
const asked=new URLSearchParams(location.search).get('quality'),card=cardName()
let most=recall('ceiling');if(!Number.isInteger(most)||most<0||most>3)most=3
// Until 28 Dec the floors he had left were never let go, so the card filled up the longer he played
// and every lost picture pushed Automatic down a step for good. Each device gets one fresh start.
if(recall('fresh')!==1){most=3;keep('ceiling',most);keep('fresh',1)}
// He was playing and the page went without saying goodbye: the browser or the whole card came down.
let crashed=false
// The old "Lighter graphics" box: ticked by hand, or by the game after it had lost the picture
if(recall('prefs')?.light)lower(1)
try{const was=JSON.parse(localStorage.getItem(RUN));localStorage.removeItem(RUN);if(was&&Number.isInteger(was.step)){crashed=true;lower(was.step)}}catch{}
export const vanished=crashed
function chosen(){
 if(asked!==null&&STEPS[asked])return +asked
 const pick=+$('graphics').value;return pick?pick-1:Math.min(most,guess(card))
}
// What was loaded with the page stays as it was; the rest follows the setting at once.
const loaded=chosen()
let step=loaded
export const q=()=>STEPS[step]
export const start=STEPS[loaded]
export const plain=loaded<2
// iPads, iPhones and Macs build many shaders side by side without trouble
export const brisk=/apple/i.test(card)
// Machines that are better off with the opening as a video than drawing it live: the lower levels, the
// Xbox, and iPads and iPhones, where the film and the street together were more than a tab may hold.
export const filmed=/[?&]film=video/.test(location.search)||!/[?&]film=live/.test(location.search)&&(loaded<2||/xbox/i.test(navigator.userAgent)||brisk&&navigator.maxTouchPoints>1)
export const current=()=>step
// Remembers that this step was too much for the card, and leaves it to Automatic from here on.
export function lower(from=step){
 most=Math.max(0,Math.min(most,from-1));keep('ceiling',most)
 const prefs={...recall('prefs'),graphics:0};delete prefs.light;keep('prefs',prefs);$('graphics').value=0
}
const words=()=>{const pick=+$('graphics').value;$('graphics').parentElement.querySelector('output').textContent=pick?STEPS[pick-1].name:'Auto: '+STEPS[chosen()].name;$('graphicsNote').hidden=chosen()===loaded}
words()
export function onChange(tell){$('graphics').addEventListener('input',()=>{step=chosen();words();tell()})}

// While he plays, a note on this device says so. It goes when the page is left the ordinary way.
let playing=false
const note=()=>{try{if(playing&&!document.hidden)localStorage.setItem(RUN,JSON.stringify({step}));else localStorage.removeItem(RUN)}catch{}}
export function running(on){if(on===playing)return;playing=on;note()}
addEventListener('pagehide',()=>{playing=false;note()});document.addEventListener('visibilitychange',note)

// Pictures larger than the step allows are made smaller before they ever reach the card.
export const fit=(w,h)=>{const most=start.pictures;return Math.min(1,most/Math.max(w,h))}
const CLOSE=/\/(gun|pistol|smg|arms|hunter|face)_/,CROWD=/\/(mori|ishii|voss|tanaka|okoro)_body_(normal|orm)/
function shrink(t,url){
 const i=t.image,k=Math.min(1,Math.max(start.pictures/(CROWD.test(url)&&start.pictures<=1024?2:1),CLOSE.test(url)?1024:0)/Math.max(i.width,i.height));if(k>=1)return
 const c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k)
 const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);t.image=c
}
const load=T.TextureLoader.prototype.load
T.TextureLoader.prototype.load=function(url,done,progress,fail){return load.call(this,url,t=>{shrink(t,String(url));done?.(t)},progress,fail)}

// Floors that mirror the room draw all of it a second time. Lower steps do that smaller, and only
// every other frame.
export function mirror(floor){
 const draw=floor.onBeforeRender,w=Math.min(floor.getRenderTarget().width,start.mirror);let n=0
 floor.getRenderTarget().setSize(w,Math.round(w*.58))
 if(start.every>1)floor.onBeforeRender=function(...a){if(n++%start.every===0)draw.apply(this,a)}
 return floor
}
