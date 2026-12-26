import {listKeys,leaveKeys} from './keybinds'
// Standard Gamepad API layout. Keep analog values independent of other inputs.
function stick(x=0,y=0){
 const radius=Math.hypot(x,y)
 if(radius<=.17)return [0,0]
 const scale=(Math.min(radius,1)-.17)/(.83*radius)
 return [x*scale,y*scale]
}
export const pad={x:0,z:0,turn:0,tilt:0,fire:false,focus:false,sprint:false,using:false}
let running=false,index=null,previous=[],direction=0,repeatAt=0,swallow=false
// Ignore buttons still held from a cutscene skip so they don't act in the game.
export function swallowPad(){swallow=true}
const $=id=>document.getElementById(id)
function mode(on){
 if(pad.using===on)return
 leaveKeys()
 pad.using=on
 document.documentElement.classList.toggle('gamepad',on)
 document.querySelector('#start small').textContent=on?'A / ×':'ENTER ↵'
 if(!on){listKeys();return}
 $('info').innerHTML=['Move|Left stick','Look|Right stick','Run|Click L3','Overdrive, when charged|Click R3','Punch close by, press on to kick and slash|X / Square','Dash|LB / L1','Jump, boost in the air|A / Cross','Fire|RT / R2','Swap weapon|Y / Triangle','Frag grenade|D-pad ←','Shock grenade|D-pad →','Cloak on / off|D-pad ↓','Aim|LT / L2','Rapid fire / single shots|LT + D-pad ↑','Charged shot, on single|Hold RT','Crouch, slide at a run|B / Circle','Lean|LT + D-pad ← / →','Threat pulse|D-pad ↑','Bullet time|RB / R1','Recharge|X / Square','Use, lift button|A / Cross','Pause|Menu / Options','Developer menu, while it is on|View / Share','Select|A / Cross','Back|B / Circle'].map(s=>'<label>'+s.replace('|','<span>')+'</span></label>').join('')
}
for(const type of ['keydown','pointerdown'])window.addEventListener(type,()=>mode(false))
function items(){
 return [...document.querySelectorAll('main button, main input, footer button')].filter(el=>el.offsetWidth)
}
export function poll(now,active,pause,resume,reload,pulse,slow,punch){
 let pads=[]
 try{pads=Array.from((globalThis.TrocaderoPad?.read() ?? navigator.getGamepads?.())||[]).filter(g=>g?.connected)}catch{}
 const current=pads.find(g=>g.index===index)
 if(!current&&index!==null){
 if(active&&pad.using)pause()
 mode(false);previous=[];direction=0;index=null
 }
 const g=current||pads[0]
 const [x,z]=stick(...(g?.axes||[]))
 const [turn,tilt]=stick(...(g?.axes.slice(2)||[]))
 const down=g?.buttons.map(b=>b.pressed||b.value>.35)||[]
 if(swallow){swallow=false;previous=down.map(()=>true)}
 const pressed=i=>down[i]&&!previous[i]
 const select=pressed(0),back=pressed(1),start=pressed(9),refill=pressed(2),scan=pressed(12),bullet=pressed(5),pressed4=pressed(4),view=pressed(8)
 // One click of the stick starts a sprint; easing off the stick ends it.
 if(pressed(10))running=true
 if(z>-.35)running=false
 const input=x||z||turn||tilt||down.some(Boolean)
 // Down the sight the D-pad leans and sets rapid fire or single shots; otherwise it throws and scans.
 const lean=!!down[6]
 pad.stance=active?(back?0:lean&&pressed(14)?-1:lean&&pressed(15)?1:undefined):undefined
 Object.assign(pad,{swap:active&&pressed(3),cloak:active&&pressed(13),frag:active&&!lean&&pressed(14),shock:active&&!lean&&pressed(15),surge:active&&pressed(11),mode:active&&lean&&scan})
 previous=down
 Object.assign(pad,{x,z,turn,tilt,take:select,view,fire:!!down[7],focus:!!down[6],jump:active&&select,dash:active&&pressed4,sprint:running})
 if(!g)return
 index=g.index
 if(!document.hasFocus())return
 if(input)mode(true)
 if(active){
 direction=0
 if(start)pause()
 else if(bullet)slow()
 else if(scan&&!lean)pulse()
 else if(refill)punch(lean)||reload()
 return
 }
 if(!pad.using)return
 const menu=items()
 let item=menu.includes(document.activeElement)?document.activeElement:menu[0]
 if(!item)return
 const dir=down[12]||z<-.5?-1:down[13]||z>.5?1:down[14]||x<-.5?-2:down[15]||x>.5?2:0
 if(dir&&(dir!==direction||now>=repeatAt)){
 repeatAt=now+(dir===direction?140:380)
 if(Math.abs(dir)===2&&item.type==='range'){
 item.value=Number(item.value)+Math.sign(dir)*(item.dataset.step||1)
 item.dispatchEvent(new Event('input'))
 }else{
 item=menu[(menu.indexOf(item)+Math.sign(dir)+menu.length)%menu.length]
 }
 }
 direction=dir
 item.focus()
 if(back&&!$('panel').hidden){$('back').click();if($('panel').hidden)$('start').focus()}
 else if(start&&$('panel').hidden||select&&item.id==='start')resume()
 else if(select&&item.type!=='range'){item.click();if(!item.offsetWidth)items()[0]?.focus()}
}
