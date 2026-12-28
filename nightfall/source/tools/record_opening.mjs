// Records the opening film, as the game draws it, into public/opening/opening.mp4, and the sounds it
// makes along the way into opening.json (reel.js plays both on iPads, the Xbox and the low graphics levels,
// so those never draw the film live). With `npm run dev` running:
//   CHROMIUM_PATH=/path/to/chromium node tools/record_opening.mjs film 0 400     frames 0-399 (run several side by side)
//   CHROMIUM_PATH=... node tools/record_opening.mjs listen                         the sounds and the length, quickly
//   node tools/record_opening.mjs encode                                          joins them into opening.mp4 + opening.json
// Software graphics take about 3 s a frame; three parts side by side film the whole thing in under an hour.
import {mkdirSync,writeFileSync,readFileSync,readdirSync,existsSync} from 'fs'
import {execFileSync} from 'child_process'
const FPS=24,W=1280,H=720,[mode,from=0,to=1e9]=process.argv.slice(2)
const url=process.env.URL_||'http://127.0.0.1:3000/?debug&quality=2&film=live'
const out=new URL('../public/opening/',import.meta.url).pathname,frames='/tmp/nightfall-opening'
mkdirSync(frames,{recursive:true});mkdirSync(out,{recursive:true})
if(mode==='film'||mode==='listen'){
 const {chromium}=await import('playwright')
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']})
 // Listening draws each frame at a postage stamp's size, which costs next to nothing
 const page=await browser.newPage({viewport:mode==='listen'?{width:192,height:108}:{width:W,height:H}})
 page.on('pageerror',e=>console.log('[pageerror]',e.message))
 await page.addInitScript(()=>{window.__frame=-1;window.__heard=[];window.__tape=(...a)=>{if(window.__frame>=0)window.__heard.push([window.__frame,...a])}})
 await page.goto(url)
 await page.waitForFunction(()=>window.__nf?.warm,null,{timeout:180000})
 await page.click('#start')
 await page.addStyleTag({content:'#story .skip{display:none!important}#corner{display:none!important}'})
 // The titles cover the loading. Once the film rolls the game's own clock stops and it goes a frame at a time.
 await page.waitForFunction(()=>{if(!window.__nf.story.rolling())return false;window.__nf.freeze(true);return true},null,{timeout:600000,polling:50})
 // Up to the first frame of this part without drawing
 for(let k=0;k<+from;k+=24)await page.evaluate(n=>window.__nf.film(1/24,n),Math.min(24,+from-k))
 let n=+from;const t0=Date.now(),heard=[]
 // listen: only the sounds, every frame stepped without drawing
 if(mode==='listen'){await page.evaluate(()=>{window.__frame=0});while(await page.evaluate(()=>{window.__nf.film(1/24);window.__frame++;return window.__nf.story.playing()}))n++;writeFileSync(`${frames}/sounds.json`,JSON.stringify({end:n,heard:await page.evaluate(()=>window.__heard)}));await browser.close();process.exit()}
 while(n<+to){
  const going=await page.evaluate(([n,dt])=>{window.__frame=n;window.__nf.film(dt);return window.__nf.story.playing()},[n,1/FPS])
  if(!going)break
  await page.screenshot({path:`${frames}/${String(n).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})
  if(++n%24===0)console.log(from+':',n,((Date.now()-t0)/(n-from)).toFixed(0),'ms a frame')
 }
 writeFileSync(`${frames}/heard-${from}.json`,JSON.stringify({from:+from,to:n,ended:n<+to,heard:await page.evaluate(()=>window.__heard)}))
 await browser.close()
}else if(mode==='encode'){
 const {end,heard}=JSON.parse(readFileSync(frames+'/sounds.json'))
 for(let i=0;i<end;i++)if(!existsSync(`${frames}/${String(i).padStart(5,'0')}.jpg`))throw new Error('frame '+i+' missing')
 // The film's first frame is drawn by the game's own clock just before it stops, so its sound is put back by hand
 if(!heard.some(([f,k,a])=>f<24&&k==='scene'&&a==='fly'))heard.unshift([0,'scene','fly',5.6])
 const events=heard.filter(([f])=>f<end).map(([f,...a])=>[+(f/FPS).toFixed(3),...a]).sort((a,b)=>a[0]-b[0])
 writeFileSync(new URL('../opening.json',import.meta.url).pathname,JSON.stringify({fps:FPS,length:+(end/FPS).toFixed(3),events}))
 execFileSync('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',`${frames}/%05d.jpg`,'-frames:v',String(end),'-c:v','libx264','-preset','slow','-crf','27','-maxrate','3M','-bufsize','6M','-pix_fmt','yuv420p','-movflags','+faststart','-an',out+'opening.mp4'])
 console.log('opening.mp4:',end,'frames,',events.length,'sounds')
}
