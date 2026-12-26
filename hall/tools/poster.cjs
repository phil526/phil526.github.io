// renders the boot stills to hall/poster/ (run after any visible change to the hall; needs the site served on :8080)
// door = first visit (start of the walk-in), in = already seen; -l landscape (lens 62), -p portrait (lens 78, so 1199 wide)
// usage: node poster.cjs [-l|-p]
const {chromium}=require('playwright');
const ONLY=process.argv[2]; const shots0=[['door-l',2400,1000,'__hall.intro()'],['in-l',2400,1000,'__hall.pose(0, -0.6, 0, 0)'],['door-p',1199,1200,'__hall.intro()'],['in-p',1199,1200,'__hall.pose(0, -0.6, 0, 0)']];
const shots=ONLY?shots0.filter(s=>s[0].endsWith(ONLY)):shots0;
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
for (const [name,W,H,code] of shots){
  const portrait = name.endsWith('-p');
  const c=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:1});
  const p=await c.newPage(); p.on('pageerror',e=>console.log('PAGEERR',e.message));
  await p.goto('http://localhost:8080/?hallcapture&q=mid',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.__hall,null,{timeout:180000});
  await p.evaluate(()=>__hall.ready()); await p.waitForTimeout(3000);
  await p.evaluate(()=>{__hall.manual(true); __hall.bakeEnv();});
  await p.waitForTimeout(500);
  await p.evaluate(code+'; __hall.advance(0.0001, 3)');
  const data = await p.evaluate(()=>document.querySelector('.h-cv').toDataURL('image/webp', 0.8));
  require('fs').writeFileSync(`${__dirname}/../poster/${name}.webp`, Buffer.from(data.split(',')[1],'base64'));
  console.log(name, await p.evaluate(()=>[document.querySelector('.h-cv').width,document.querySelector('.h-cv').height]));
  await c.close();
}
await b.close();})();
