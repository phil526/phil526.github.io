// Which key, mouse button or wheel does what. The Controls panel lists every action;
// press one, then the new key. A key already in use changes places with the old one, so
// nothing is ever left without a key.
import {recall,keep} from './settings'
const $=id=>document.getElementById(id)
// name, what the panel calls it, key to start with; the last mark is for keys that are held down
const ACTIONS=[
 ['forward','Forward','KeyW',1],['back','Back','KeyS',1],['left','Left','KeyA',1],['right','Right','KeyD',1],
 ['run','Run','ShiftLeft',1],['jump','Jump, boost in the air','Space'],['dash','Dash','KeyF'],['crouch','Crouch, slide at a run','KeyC'],
 ['leanLeft','Lean left','KeyZ',1],['leanRight','Lean right','KeyX',1],
 ['fire','Fire','Mouse0',1],['aim','Aim','Mouse2',1],['reload','Recharge','KeyR'],['mode','Rapid fire / single shots','KeyN'],
 ['swap','Swap weapon','Wheel'],['rifle','Rifle','Digit1'],['cannon','Hand cannon','Digit2'],['smg','Submachine gun','Digit3'],
 ['frag','Frag grenade','KeyG'],['shock','Shock grenade','KeyH'],['punch','Punch, then kick and slash','KeyV'],
 ['blast','Arm blast, once the Source has given it','Digit4'],['surge','Overdrive, when charged','Tab'],['cloak','Cloak on / off','KeyT'],['pulse','Threat pulse','KeyQ'],['slow','Bullet time','KeyB'],
 ['use','Use, lift button','KeyE',1],['wipe','Wipe lens','KeyL'],['dev','Developer menu, while it is on','Backquote'],['pause','Pause (Esc always works)','KeyP']]
const TITLE=Object.fromEntries(ACTIONS.map(([a,t])=>[a,t.split(/,| \(/)[0]])),HOLD=new Set(ACTIONS.filter(a=>a[3]).map(a=>a[0]))
const fresh=()=>Object.fromEntries(ACTIONS.map(([a,,key])=>[a,key]))
// Browsers act on these themselves: Ctrl and W, held to crouch and walk, would close the tab.
const TAKEN=/^(Control|Alt|Meta|OS|F\d|ContextMenu|PrintScreen|Escape|$)/
const same=code=>code==='ShiftRight'?'ShiftLeft':code==='NumpadEnter'?'Enter':code
let binds=fresh(),byKey={},letters=null,waiting=null,swallow=false
const index=()=>{byKey=Object.fromEntries(Object.entries(binds).map(([a,k])=>[k,a]))}
{const own=recall('keys')
 if(own&&typeof own==='object'){
 const next={...binds};for(const a in next)if(typeof own[a]==='string')next[a]=own[a]
 // An action newer than his saved keys may find its key taken: give it a free one
 for(const a of ['smg','blast','dev'])if(typeof own[a]!=='string'&&Object.entries(next).some(([b,k])=>b!==a&&k===next[a]))next[a]=['Digit3','Digit4','Digit5','Digit6','Digit7','KeyU','KeyI','KeyO','KeyJ','KeyK'].find(k=>!Object.values(next).includes(k))
 const all=Object.values(next);if(new Set(all).size===all.length&&!all.some(k=>TAKEN.test(k))&&![...HOLD].some(a=>next[a]==='Wheel'))binds=next
 }
}
index()
export const action=code=>byKey[same(code)]
export const held=(keys,a)=>keys[binds[a]]||binds[a]==='ShiftLeft'&&keys.ShiftRight?1:0

const WORDS={Mouse0:'Left click',Mouse1:'Middle click',Mouse2:'Right click',Mouse3:'Mouse back',Mouse4:'Mouse forward',Wheel:'Mouse wheel',ShiftLeft:'Shift',CapsLock:'Caps lock',ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:';',Quote:"'",Backquote:'`',Backslash:'\\',IntlBackslash:'\\',Comma:',',Period:'.',Slash:'/',PageUp:'Page up',PageDown:'Page down'}
const name=code=>WORDS[code]&&!/^(Minus|Equal|Bracket|Semi|Quote|Back|Intl|Comma|Period|Slash)/.test(code)?WORDS[code]:(l=>l&&l.length===1?l.toUpperCase():l)(letters?.get(code))||WORDS[code]||code.replace(/^(Key|Digit)/,'').replace('Numpad','Num ').replace('Mouse','Mouse ')
// What to call an action's key on the screen, in capitals like the rest of it
export const tag=a=>name(binds[a]).toUpperCase()

// On a touch screen the list starts with the buttons on the glass
const TOUCH='<h3>Touch</h3>'+['Move, push all the way to run|move','Look around|Swipe','Fire|fire','Aim down the sight|sight','Jump, boost in the air|leap','Dash|burst','Crouch, slide at a run|duck','Lean|leftLean rightLean','Swap weapon|swap','Recharge|reload'].map(l=>l.split('|')).map(([a,b])=>`<label class="glass">${a}<span>${b.replace(/\w+/g,id=>$(id)?.innerHTML||id)}</span></label>`).join('')+'<h3>Keyboard</h3>'
const note=(text='')=>{$('keyNote').textContent=text||(matchMedia('(pointer:coarse)').matches?'Playing with a keyboard? Press an action to change its key.':'Press an action to change its key.')}
export function listKeys(){
 const row=([a,title])=>`<label>${title}<button class="key${waiting===a?' waiting':''}" data-act="${a}" aria-label="${title}: ${waiting===a?'press a key':name(binds[a]).replace('"','')}"></button></label>`
 const touch=matchMedia('(pointer:coarse)').matches
 $('info').innerHTML=(touch?TOUCH:'')+ACTIONS.map(row).join('')+'<label>Look<span>Mouse / arrows</span></label><label>Charged shot, on single<span>Hold fire</span></label>'
 for(const b of $('info').querySelectorAll('.key'))b.textContent=waiting===b.dataset.act?'Press a key':name(binds[b.dataset.act])
}
function wait(a){
 waiting=a;listKeys()
 if(a)note(TITLE[a]+': press a key, a mouse button or turn the wheel. Esc cancels.')
}
export function leaveKeys(){if(waiting){wait(null);note()}}
function assign(code){
 const a=waiting,old=binds[a],other=action(code);code=same(code)
 let said=''
 if(TAKEN.test(code)){note('The browser keeps that key for itself. Try another.');return}
 if(code==='Wheel'&&HOLD.has(a)){note(TITLE[a]+' has to be held down, so the wheel cannot do it. Try another.');return}
 if(other&&other!==a){
 if(old==='Wheel'&&HOLD.has(other)){note(name(code)+' is '+TITLE[other]+', which cannot move to the wheel. Try another.');return}
 binds[other]=old;said=' '+TITLE[other]+' is now '+name(old)+'.'
 }
 binds[a]=code;index();keep('keys',binds);wait(null);note(TITLE[a]+' is now '+name(code)+'.'+said)
 $('info').querySelector(`[data-act="${a}"]`)?.focus({preventScroll:true})
}
$('info').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)wait(b.dataset.act)})
$('freshKeys').onclick=()=>{binds=fresh();index();keep('keys',binds);waiting=null;listKeys();note('Every key is back to how it started.')}
// While a key is being chosen nothing else hears the keyboard or the mouse.
const stop=e=>{e.preventDefault();e.stopImmediatePropagation()}
addEventListener('keydown',e=>{if(!waiting)return;stop(e);if(e.repeat)return;if(e.code==='Escape')leaveKeys();else assign(e.code)},true)
addEventListener('pointerdown',e=>{if(waiting&&e.pointerType==='touch')leaveKeys()},true)
addEventListener('mousedown',e=>{if(!waiting){swallow=false;return}stop(e);swallow=true;assign('Mouse'+e.button)},true)
addEventListener('wheel',e=>{if(!waiting)return;stop(e);if(Math.abs(e.deltaY)>4)assign('Wheel')},{capture:true,passive:false})
for(const type of ['mouseup','click','auxclick','contextmenu'])addEventListener(type,e=>{if(!swallow)return;stop(e);if(type==='mouseup')setTimeout(()=>{swallow=false},60)},true)
addEventListener('blur',leaveKeys)
listKeys();note()
// Names as they are printed on the player's own keyboard, where the browser can tell
navigator.keyboard?.getLayoutMap?.().then(map=>{letters=map;if($('info').querySelector('.key'))listKeys()}).catch(()=>{})
