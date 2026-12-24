import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:640,height:400}})
 p.on('pageerror',console.error)
 await p.addInitScript(()=>{
 window.g={index:0,connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
 navigator.getGamepads=()=>[g]
 })
 await p.goto('http://localhost:3000')
 await p.waitForSelector('#start')
 const tick=(i,pressed)=>p.evaluate(([i,pressed])=>new Promise(resolve=>{
 g.buttons[i].pressed=pressed
 requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))
 }),[i,pressed])
 const tap=async i=>{await tick(i,true);await tick(i,false)}
 await tap(13);await tap(0)
 assert.match(await p.innerText('#info'),/RIGHT STICK/i)
 await tap(1);await tap(13);await tap(13);await tap(0);await tap(13);await tap(15)
 assert.equal(await p.inputValue('#stickSpeed'),'6')
 await tap(1);await tap(0)
 assert(await p.isVisible('#story')) // contract cutscene plays first
 await tap(1)
 assert(await p.isVisible('#hud'))
 await tap(1);assert.match(await p.innerText('#stance'),/CROUCHED/i)
 await tap(14);assert.match(await p.innerText('#stance'),/LEAN/i)
 await tap(15);assert.equal(await p.getAttribute('#rightLean','aria-pressed'),'true')
 await tap(15);await tap(1);assert.equal(await p.innerText('#stance'),'')
 await tap(5);assert.match(await p.innerText('#slow'),/SLOW/i)
 await tap(4)
 assert(await p.isVisible('#intel'))
 assert.match(await p.innerText('#scan'),/LB \/ L1/i)
 await p.evaluate(()=>g.axes=[0,-1,.6,0])
 await tick(6,true);await tap(7)
 assert.doesNotMatch(await p.innerText('#ammo'),/^18/)
 await tap(2);assert.match(await p.innerText('#ammo'),/recharging/i)
 await tap(9);assert(await p.isVisible('#quit'))
 await tap(9);assert(await p.isVisible('#hud'))
 await p.evaluate(()=>g.connected=false)
 await p.waitForSelector('#quit',{timeout:5000})
 console.log('Controller checks passed')
}finally{await browser.close()}
