// Mouse settings and keys: set in the menu, kept over a reload, and obeyed in play.
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const url=process.env.URL_||'http://127.0.0.1:3000/?debug'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
try{
 const p=await browser.newPage({viewport:{width:640,height:400}}),errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto(url);await p.waitForSelector('#start')
 const slide=(id,v)=>p.evaluate(([id,v])=>{const i=document.getElementById(id);i.value=v;i.dispatchEvent(new Event('input'))},[id,v])
 const key=async a=>(await p.innerText(`[data-act=${a}]`)).toUpperCase(),note=()=>p.innerText('#keyNote'),pick=a=>p.click(`[data-act=${a}]`)
 await p.click('#settings');await slide('speed',2.4);await slide('aimSpeed',100);await p.check('#invert');await slide('music',2)
 await p.click('#keys')
 await pick('dash');await p.keyboard.press('v');assert.equal(await key('dash'),'V');assert.equal(await key('punch'),'F') // they change places
 await pick('dash');await p.keyboard.press('Control');assert.match(await note(),/browser keeps/);await p.keyboard.press('Escape');assert.equal(await key('dash'),'V');assert(await p.isVisible('#info'))
 await pick('forward');await p.mouse.wheel(0,120);assert.match(await note(),/held down/);await p.keyboard.press('ArrowUp');assert.equal(await key('forward'),'↑')
 await pick('swap');await p.keyboard.press('a');assert.match(await note(),/cannot move to the wheel/);await p.keyboard.press('Escape')
 await pick('crouch');await p.mouse.click(300,200,{button:'middle'});assert.equal(await key('crouch'),'MIDDLE CLICK')
 await pick('fire');await p.keyboard.press('Enter');assert.equal(await key('fire'),'ENTER')
 await pick('surge');await p.mouse.wheel(0,120);assert.equal(await key('surge'),'MOUSE WHEEL');assert.equal(await key('swap'),'TAB')
 await pick('use');await p.mouse.click(300,200);assert.equal(await key('use'),'LEFT CLICK')
 await p.reload();await p.waitForSelector('#start')
 assert.equal(await p.inputValue('#speed'),'2.4');assert(await p.isChecked('#invert'));assert.equal(await p.inputValue('#music'),'2')
 const play=async()=>{await p.click('#start',{noWaitAfter:true,timeout:60000});await p.waitForTimeout(1500);await p.keyboard.press('Escape');await p.waitForFunction(()=>window.__nf?.cam&&__nf.state.active,null,{timeout:90000})
 await p.evaluate(()=>{__nf.freeze(true);__nf.enter(1);for(const e of __nf.enemies){e.hp=0;e.g.visible=false}__nf.teleport(0,25,0,0);__nf.tick(.04,60,false)})}
 const go=(n=1)=>p.evaluate(n=>__nf.tick(.04,n,false),n),state=()=>p.evaluate(()=>{const {gun,charge,drive}=__nf.state;return {gun,charge,drive,x:__nf.cam.position.x,z:__nf.cam.position.z,pitch:__nf.cam.rotation.x}})
 const move=(x,y)=>p.evaluate(([x,y])=>onpointermove({pointerId:1,pointerType:'mouse',movementX:x,movementY:y}),[x,y]),view=()=>p.evaluate(()=>{const m=__nf.cam.matrixWorld.elements;return [Math.atan2(m[8],m[10]),Math.asin(-m[9])]})
 const swing=async(x,y)=>{await go(2);const a=await view();await move(x,y);await go(2);const b=await view();return [b[0]-a[0],b[1]-a[1]]}
 const near=(a,b,what)=>assert(Math.abs(a-b)<.012,`${what}: ${a} for ${b}`)
 await play()
 near((await swing(100,0))[0],-100*.00043*2.4,'turn');near((await swing(0,60))[1],60*.00043*2.4,'inverted tilt')
 await p.mouse.move(300,200);let a=await state()
 await p.keyboard.down('ArrowUp');await go(12);await p.keyboard.up('ArrowUp');let b=await state();assert(Math.hypot(a.x-b.x,a.z-b.z)>.8,'walks on the new key')
 a=await state();await p.keyboard.down('w');await go(6);await p.keyboard.up('w');b=await state();assert(Math.hypot(a.x-b.x,a.z-b.z)<.5,'the old key is let go')
 await p.keyboard.press('v');assert((await state()).drive.charges<2,'dash');await go(30)
 a=await state();await p.keyboard.down('Enter');await go(8);await p.keyboard.up('Enter');assert((await state()).charge<a.charge,'fires on Enter')
 await p.mouse.down({button:'middle'});await p.mouse.up({button:'middle'});await go(2);assert.match(await p.innerText('#stance'),/crouched/i)
 await p.keyboard.press('Tab');await go(20);assert.equal((await state()).gun,1);assert.match(await p.innerText('#surge'),/^MOUSE WHEEL/)
 await p.evaluate(()=>{__nf.surge.charge=1});await p.mouse.wheel(0,120);await p.waitForTimeout(80);assert(await p.evaluate(()=>__nf.surge.left>0),'overdrive on the wheel')
 await p.keyboard.press('Escape');assert(await p.isVisible('#quit'))
 await p.click('#controls');await p.click('#freshKeys');assert.equal(await key('dash'),'F');assert.equal(await key('fire'),'LEFT CLICK')
 await p.click('#back');await p.click('#settings');await p.click('#plain');assert.equal(await p.inputValue('#speed'),'5');assert(!await p.isChecked('#invert'))
 // Aiming with one button held, the other still fires.
 await p.evaluate(()=>localStorage.setItem('nightfall.settings','{"v":1,"prefs":7,"keys":{"dash":"KeyW","fire":3}}'));await p.reload();await p.waitForSelector('#start');await p.click('#controls');assert.equal(await key('dash'),'F');await p.click('#back')
 await play();await p.mouse.move(300,200);await p.mouse.down({button:'right'});await go(8);a=await state();await p.mouse.down();await go(12);b=await state();assert(a.charge-b.charge>=3,'rapid fire while aiming: '+(a.charge-b.charge));await p.mouse.up();await go(4);a=await state();await go(8);assert.equal((await state()).charge,a.charge);await p.mouse.up({button:'right'})
 near((await swing(100,0))[0],-100*.00043*5,'turn')
 // Three guns on 1, 2 and 3; the wheel goes through them both ways. A key somebody already chose for something else stays his.
 for(const [k,g] of [['3',2],['2',1],['1',0]]){await p.keyboard.press(k);await go(20);assert.equal((await state()).gun,g)}
 await p.keyboard.press('3');await go(20);await p.mouse.down();await go(25);b=await state();await p.mouse.up();assert(b.charge>=29&&b.charge<=31,'15 shots a second: '+(45-b.charge));await p.keyboard.press('1');await go(20)
 await p.mouse.wheel(0,-120);await p.waitForTimeout(250);await go(20);const up=(await state()).gun;await p.mouse.wheel(0,120);await p.waitForTimeout(80);await go(20);assert.equal((await state()).gun,0);assert(up>0)
 await p.evaluate(()=>localStorage.setItem('nightfall.settings','{"v":1,"keys":{"dash":"Digit3"}}'));await p.reload();await p.waitForSelector('#start');await p.click('#controls');assert.equal(await key('dash'),'3');assert.notEqual(await key('smg'),'3')
 // The browser takes the picture away: it says so, keeps the checkpoint and comes back with lighter graphics.
 await p.click('#back');await p.click('#start',{noWaitAfter:true});await p.waitForTimeout(1500);await p.keyboard.press('Escape');await p.waitForSelector('#hud',{timeout:90000})
 const point=()=>p.evaluate(()=>localStorage.getItem('nightfall.checkpoint'));a=await point()
 await p.evaluate(()=>document.querySelector('body>canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());await p.waitForSelector('#lost');assert.match(await p.innerText('#lostWhy'),/shaders/)
 await Promise.all([p.waitForNavigation(),p.click('#reconnect')]);await p.waitForSelector('#start');await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('nightfall.settings')).ceiling),0);assert.match(await p.innerText('#brief'),/lighter/i);assert.equal(await point(),a);assert.equal(await key('dash'),'3')
 // A finger on the glass: the menus scroll wherever the swipe starts, and the two sizes hold, stop where nothing overlaps and last.
 await p.close()
 {const c=await browser.newContext({viewport:{width:844,height:390},hasTouch:true,isMobile:true}),t=await c.newPage();await t.goto('http://127.0.0.1:3000/?debug&quality=0');await t.waitForSelector('#start');const s=await c.newCDPSession(t)
 const swipe=async(x,y,to)=>{const send=(type,y)=>s.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});await send('touchStart',y);for(let i=1;i<=10;i++)await send('touchMove',y+(to-y)*i/10);await send('touchEnd');await t.waitForTimeout(300)}
 for(const page of ['controls','settings']){await t.tap('#'+page);const r=await t.evaluate(()=>{const r=document.querySelector('#scroll').getBoundingClientRect();return {x:r.left+40,y:r.bottom-30,to:r.top+20}});await swipe(r.x,r.y,r.to);assert(await t.evaluate(()=>document.querySelector('#scroll').scrollTop)>60,page+' scrolls');if(page==='controls')await t.tap('#back')}
 await t.evaluate(()=>document.querySelector('#touchPage').click());assert(await t.isVisible('#ghosts'))
 const size=(id,v)=>t.evaluate(([id,v])=>{const i=document.getElementById(id);i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));return +i.value},[id,v]);assert.equal(await size('stickSize',150),150);const big=await size('buttonSize',200);assert(big>110&&big<200)
 await t.reload();await t.waitForSelector('#start');assert.deepEqual(await t.evaluate(()=>[+stickSize.value,+buttonSize.value,Math.round(parseFloat(move.style.width))]),[150,big,99])
 // A second finger works while the first one holds the joystick, once per touch, and the tap on Pause never reaches the menu.
 await t.tap('#start',{noWaitAfter:true});await t.waitForTimeout(1500);await t.keyboard.press('Escape');await t.waitForSelector('#hud',{timeout:90000});await t.waitForTimeout(500)
 await t.evaluate(()=>{__nf.enter(2);__nf.freeze(true);__nf.tick(.05,45,true)});const pads=await t.evaluate(()=>{window.did=[];const o={};for(const b of document.querySelectorAll('#hud button')){if(!b.offsetWidth)continue;const r=b.getBoundingClientRect();o[b.id]={x:r.left+r.width/2,y:r.top+r.height/2,id:1};const f=b.onclick;if(f)b.onclick=e=>{did.push(b.id);return f.call(b,e)}}return o})
 const thumb={...pads.move,id:0},touch=(type,...touchPoints)=>s.send('Input.dispatchTouchEvent',{type,touchPoints}),both=['burst','leap','duck','sight','frag','swap'];
  // The thumb comes down on the drawing in the middle of the button: it still has to walk him forward and fire.
  const now=()=>t.evaluate(()=>[__nf.cam.position.z,__nf.state.charge]),step=n=>t.evaluate(n=>__nf.tick(.033,n,false),n)
  for(const way of ['stick','pad']){
   await t.evaluate(k=>document.querySelector(`#moving [value=${k}]`).click(),way);const [z,n]=await now();await touch('touchStart',{...pads.move,y:pads.move.y-22,id:0});await step(12);assert(z-(await now())[0]>.3,way+' walks forward')
   await touch('touchStart',{...pads.move,y:pads.move.y-22,id:0},pads.fire);await step(12);assert((await now())[1]<n,'fire button fires');await touch('touchEnd');await step(2)
  }
  await t.evaluate(()=>{__nf.do.life(100);__nf.do.rounds(36)})
  await touch('touchStart',thumb);thumb.y-=60;await touch('touchMove',thumb)
 for(const id of both){await touch('touchStart',thumb,pads[id]);await touch('touchEnd',pads[id]);await t.evaluate(()=>__nf.tick(.05,2,false))}
 assert.deepEqual(await t.evaluate(()=>did),both);assert(await t.evaluate(()=>+dashes.dataset.n)<2);await touch('touchEnd');await t.touchscreen.tap(pads.scan.x,pads.scan.y);assert.equal(await t.evaluate(()=>did.length),both.length+1)
 await t.touchscreen.tap(pads.pause.x,pads.pause.y);await t.waitForTimeout(300);assert(await t.evaluate(()=>hud.hidden&&panel.hidden));await c.close()}
 assert.deepEqual(errors,[]);console.log('Settings checks passed')
}finally{await browser.close()}
