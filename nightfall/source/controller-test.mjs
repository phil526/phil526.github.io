import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:640,height:400}})
 p.on('pageerror',console.error)
 await p.addInitScript(()=>{
 window.g={index:0,connected:true,axes:[0,0,0,0],buttons:Array.from({length:17},()=>({pressed:false,value:0}))}
 navigator.getGamepads=()=>[g]
 })
 await p.goto('http://127.0.0.1:3000/?debug')
 await p.waitForSelector('#start')
 const tick=(i,pressed)=>p.evaluate(([i,pressed])=>new Promise(resolve=>{
 g.buttons[i].pressed=pressed
 requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))
 }),[i,pressed])
 const tap=async i=>{await tick(i,true);await tick(i,false)}
 const reach=async id=>{for(let i=0;i<14&&await p.evaluate(()=>document.activeElement.id)!==id;i++)await tap(13)}
 await reach('controls');await tap(0)
 assert.match(await p.innerText('#info'),/RIGHT STICK/i)
 await tap(1);await reach('settings');await tap(0)
 await reach('speed');await tap(15);assert.equal(await p.inputValue('#speed'),'5.5')
 await reach('stickSpeed');await tap(15);assert.equal(await p.inputValue('#stickSpeed'),'6')
 await reach('stickInvert');await tap(0);assert(await p.isChecked('#stickInvert'));await tap(0)
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('nightfall.settings')).prefs.stickSpeed),6)
 await tap(1);await tap(0)
 assert(await p.isVisible('#story')) // contract cutscene plays first
 await tap(1)
 await p.waitForSelector('#hud',{timeout:60000})
 // Stand on an empty floor, past the cocking pose, and try every button.
 await p.evaluate(()=>{__nf.enter(1);for(const e of __nf.enemies.slice(1)){e.hp=0;e.g.visible=false}__nf.teleport(0,25,Math.PI/2,0);__nf.tick(.04,60,false)})
 const go=n=>p.evaluate(n=>__nf.tick(.04,n,false),n),state=()=>p.evaluate(()=>{const {gun,charge,pouch,cloak,drive}=__nf.state;return {gun,charge,pouch:[...pouch],cloak,drive}})
 await tap(3);await go(14);assert.equal((await state()).gun,1)
 await tap(7);assert.equal((await state()).charge,6);await go(30)
 await tap(2);assert.match(await p.innerText('#ammo'),/recharging/i);await go(60);assert.equal((await state()).charge,7)
 await tap(14);await go(25);await tap(15);await go(25);assert.deepEqual((await state()).pouch,[3,3])
 await tap(13);assert.equal((await state()).cloak,true);await tap(13);assert.equal((await state()).cloak,false)
 await tap(4);assert((await state()).drive.charges<2);await go(30)
 await tap(0);assert((await state()).drive.air);await go(40)
 await p.evaluate(()=>{for(const e of __nf.enemies){e.hp=0;e.g.visible=false}})
 await p.evaluate(()=>{__nf.teleport(2.4,31,0,0);g.axes=[0,-1,0,0]});await tick(10,true);await tick(10,false);await go(3)
 assert((await state()).drive.speed>7.5) // sprinting
 await tap(1);assert((await state()).drive.slide>0)
 await p.evaluate(()=>g.axes=[0,0,0,0]);await go(40)
 await tap(1);assert.match(await p.innerText('#stance'),/CROUCHED/i)
 await tick(6,true);await tap(14);assert.match(await p.innerText('#stance'),/LEAN/i);await tick(6,false)
 // The submachine gun: 45 rounds, held down it empties fast; Y again comes back round to the rifle.
 for(let i=0;i<3&&(await state()).gun!==2;i++){await tap(3);await go(20)}
 assert.equal((await state()).gun,2);assert.equal((await state()).charge,45);await tick(7,true);await go(25);await tick(7,false);const spray=45-(await state()).charge;assert(spray>=13&&spray<=24,'keeps firing: '+spray)
 await go(4);const rest=(await state()).charge;await go(10);assert.equal((await state()).charge,rest,'stops with the trigger');await tap(2);await go(60);assert.equal((await state()).charge,45)
 // The rifle: rapid fire down the sight, single shots once the selector is set with D-pad up.
 const left=async()=>(await state()).charge
 await p.evaluate(()=>{for(const e of __nf.enemies){e.hp=0;e.g.visible=false}});for(let i=0;i<3&&(await state()).gun;i++){await tap(3);await go(20)};assert.equal((await state()).gun,0)
 await tap(2);await go(60);await tick(6,true);await go(6);const full=await left();await tick(7,true);await go(15);const auto=full-await left();await tick(7,false);assert(auto>=3,'rapid fire '+auto)
 await tap(12);assert.match(await p.innerText('#mode'),/SINGLE/i);assert(!await p.isVisible('#intel'));await go(8)
 const before=await left();await tick(7,true);await go(8);assert.equal(before-await left(),1,'one shot a pull');await tick(7,false);await go(4)
 await tap(12);assert.match(await p.innerText('#mode'),/RAPID/i);await tick(6,false);await go(4)
 await tap(5);assert.match(await p.innerText('#slow'),/SLOW/i)
 await tap(12);assert(await p.isVisible('#intel'))
 // X throws the charged punch when somebody is close, and he ends up on the floor by the wall.
 await p.evaluate(()=>{__nf.enter(1);__nf.tick(.04,60,false);const e=__nf.enemies.find(e=>e.duty);for(const o of __nf.enemies)if(o!==e){o.hp=0;o.g.visible=false};e.p.set(-3.4,0,26.5);__nf.teleport(-1.4,28,.93,0);e.memory=5;__nf.tick(.02,2,false);window.foe=e});assert(await p.isVisible('#punch'))
 await tap(2);await go(8);assert(await p.evaluate(()=>!!__nf.fist.act&&foe.hp>0));await go(60);assert(await p.evaluate(()=>foe.hp===0&&!foe.thrown&&foe.p.y===0&&Math.hypot(foe.p.x+3.4,foe.p.z-26.5)>1));assert(!await p.isVisible('#punch'))
 await go(700);await tap(11);assert(await p.evaluate(()=>__nf.surge.left>0)) // overdrive on R3
 await tap(9);assert(await p.isVisible('#quit'))
 await tap(9);assert(await p.isVisible('#hud'))
 // Going down offers the last checkpoint first, then the very beginning.
 const fall=async()=>{await p.evaluate(()=>{for(let i=0;i<9;i++)__nf.do.wound(60)});await p.waitForFunction(()=>document.body.className==='over');await p.waitForTimeout(500)}
 await p.evaluate(()=>__nf.checkpoint.save({floor:2,kind:'main',gun:0,life:90}))
 await fall();assert.match(await p.innerText('#start'),/checkpoint/i);await tap(0);assert.equal(await p.evaluate(()=>__nf.floor),2);await p.waitForSelector('#hud',{timeout:60000})
 await fall();await tap(13);await tap(0);assert.equal(await p.evaluate(()=>__nf.floor),0);await p.waitForSelector('#hud',{timeout:60000})
 // Developer mode: switched on from the pause menu, then the View button goes there and back.
 await p.evaluate(()=>{g.axes=[0,0,0,0];__nf.enter(1);__nf.tick(.04,60,false)});await tap(8);assert(await p.evaluate(()=>__nf.state.active),'View does nothing while it is off')
 await tap(9);await reach('developer');await tap(0);assert.equal(await p.innerText('h2'),'DEVELOPER')
 await p.focus('#dev-speed');await tap(15);assert.equal(await p.inputValue('#dev-speed'),'110');assert(await p.isChecked('#devOn'))
 await tap(8);assert(await p.evaluate(()=>__nf.state.active));await tap(8);assert(await p.isVisible('#dev'));await tap(1);assert(await p.isVisible('#home'))
 await p.evaluate(()=>devPlain.click());assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('nightfall.dev')).on),false)
 await p.evaluate(()=>g.connected=false)
 await p.waitForSelector('#quit',{timeout:5000})
 console.log('Controller checks passed')
}finally{await browser.close()}
