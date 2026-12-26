// writes the pre-baked surface maps to hall/tex/ (run after changing surfaces.js)
const {chromium}=require('playwright'); const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await (await b.newContext({viewport:{width:800,height:450}})).newPage();
await p.goto('http://localhost:8080/?hallbake&q=low',{waitUntil:'domcontentloaded'});
await p.waitForFunction(()=>window.__bake&&Object.keys(window.__bake).length>=7,null,{timeout:180000});
const out=await p.evaluate(()=>Object.fromEntries(Object.entries(window.__bake).map(([k,c])=>[k,c.toDataURL('image/webp',/N$|D$/.test(k)?0.92:0.88)])));
for (const [k,u] of Object.entries(out)){const buf=Buffer.from(u.split(',')[1],'base64');fs.writeFileSync(`${__dirname}/../tex/${k}.webp`,buf);console.log(k,buf.length);}
await b.close();})();
