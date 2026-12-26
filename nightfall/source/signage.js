import * as T from 'three'
import {plain} from './quality'

// Everything printed in the building: the stickers, notices and floor paint, and the lit signs.
// Two hundred small marks share one sheet, drawn in units of 256 to a picture.
export const STICKERS=['hazard','bolt','arrow','bio','stripes','code','exit','keep','grille','crack','badge','floor1','poster1','poster2','fire','drip',
 'one','two','three','four','notice','evac','wiring','labels','flow','goggles','breakers','plate','frost','rust','notes','laser']
export const CELLS=[4,8]
const LATIN="'Barlow Condensed','Arial Narrow',sans-serif",HEAVY="Anton,Impact,sans-serif",MONO="'IBM Plex Mono',monospace",YELLOW='#e6ae1e',BLACK='#14120d',RED='#c2261a',PAPER='#e8eaea',INK='#15181a'
let seed=1
const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647
// Half the size for tablets and for whoever has chosen lighter graphics.
const fine=()=>plain||matchMedia('(pointer:coarse)').matches?.5:1
let sheet
export function stickerMap(){
 if(sheet)return sheet
 const S=512*fine(),c=document.createElement('canvas');c.width=S*CELLS[0];c.height=S*CELLS[1]
 const g=c.getContext('2d')
 const text=(s,x,y,size,color,font=LATIN,weight=600,align='center',max=236)=>{g.fillStyle=color;g.font=`${weight} ${size}px ${font}`;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y,max)}
 // Small print: lines of made-up type, too small to read from where he stands but sharp when he leans in.
 const WORDS='access only trained staff report any fault to sector control before entry keep doors closed during operation do not remove cover inspect seals each shift see manual section seven wear protection at all times sanei laboratories'.split(' ')
 const print=(x,y,w,lines,size,color)=>{g.fillStyle=color;g.font=`500 ${size}px ${MONO}`;g.textAlign='left';g.textBaseline='middle';for(let i=0;i<lines;i++){let s='';while(g.measureText(s).width<w*(i===lines-1?.45:.8))s+=WORDS[Math.floor(rnd()*WORDS.length)]+' ';g.fillText(s.trim(),x,y+i*size*1.45,w)}}
 const bars=(x,y,w,h,color)=>{g.fillStyle=color;for(let a=x;a<x+w;){const b=1+Math.floor(rnd()*3.4);g.fillRect(a,y,Math.min(b,x+w-a),h);a+=b+1+Math.floor(rnd()*2.4)}}
 const round=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)}
 const screw=(x,y,r=5)=>{g.fillStyle='#8d9496';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#33383a';g.lineWidth=1.4;g.beginPath();g.moveTo(x-r*.7,y-r*.4);g.lineTo(x+r*.7,y+r*.4);g.stroke()}
 // Handled: scratches and chipped edges cut out of the print.
 const wear=(n,x=8,y=8,w=240,h=240)=>{g.globalCompositeOperation='destination-out';for(let i=0;i<n;i++){const a=x+rnd()*w,b=y+rnd()*h,l=6+rnd()*34,t=rnd()*6.3;g.strokeStyle=`rgba(0,0,0,${.25+rnd()*.6})`;g.lineWidth=.4+rnd()*1.1;g.beginPath();g.moveTo(a,b);g.lineTo(a+Math.cos(t)*l,b+Math.sin(t)*l);g.stroke()}
 for(let i=0;i<n*3;i++){const side=Math.floor(rnd()*4),u=rnd();g.fillStyle=`rgba(0,0,0,${.4+rnd()*.6})`;g.beginPath();g.ellipse(side<2?x+side*w:x+u*w,side<2?y+u*h:y+(side-2)*h,1+rnd()*4,1+rnd()*3,rnd()*3,0,7);g.fill()}g.globalCompositeOperation='source-over'}
 const cell=(name,draw)=>{const i=STICKERS.indexOf(name);seed=i*7919+13;g.save();g.translate(i%CELLS[0]*S,Math.floor(i/CELLS[0])*S);g.scale(S/256,S/256);g.beginPath();g.rect(2,2,252,252);g.clip();draw();g.restore()}
 const triangle=(x,y,r,mark)=>{const p=(k)=>{g.beginPath();for(let i=0;i<3;i++){const a=-Math.PI/2+i*2.0944;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r*k,y+Math.sin(a)*r*k)}g.closePath()};g.lineJoin='round';p(1);g.fillStyle=g.strokeStyle=BLACK;g.lineWidth=r*.16;g.stroke();g.fill();p(.80);g.fillStyle=g.strokeStyle=YELLOW;g.lineWidth=r*.05;g.fill();mark(x,y+r*.10,r)}
 const bang=(x,y,r)=>{g.fillStyle=BLACK;round(x-r*.065,y-r*.40,r*.13,r*.40,r*.05);g.fill();g.beginPath();g.arc(x,y+r*.17,r*.08,0,7);g.fill()}
 const flash=(x,y,r)=>{g.fillStyle=BLACK;g.beginPath();g.moveTo(x+r*.10,y-r*.46);g.lineTo(x-r*.20,y-r*.02);g.lineTo(x-r*.02,y-r*.02);g.lineTo(x-r*.12,y+r*.30);g.lineTo(x+r*.22,y-r*.14);g.lineTo(x+r*.04,y-r*.14);g.closePath();g.fill()}
 const beam=(x,y,r)=>{g.strokeStyle=BLACK;g.lineWidth=r*.05;for(let i=0;i<12;i++){const a=i*.5236;g.beginPath();g.moveTo(x-r*.12,y);g.lineTo(x-r*.12+Math.cos(a)*r*.24,y+Math.sin(a)*r*.24);g.stroke()}g.beginPath();g.moveTo(x-r*.12,y);g.lineTo(x+r*.42,y);g.stroke();g.fillStyle=BLACK;g.beginPath();g.arc(x-r*.12,y,r*.09,0,7);g.fill()}
 const warning=(mark,jp,en)=>{triangle(128,104,104,mark);g.fillStyle=YELLOW;g.fillRect(14,172,228,64);g.fillStyle=BLACK;g.fillRect(18,176,62,56);text(jp,49,204,27,YELLOW,LATIN,600,'center',56);text(en,160,193,27,BLACK,LATIN,600,'center',150);print(88,212,146,2,7.5,BLACK);wear(7,14,14,228,222)}
 cell('hazard',()=>warning(bang,'危険','DANGER'));cell('bolt',()=>warning(flash,'高電圧','6 600 VOLTS'));cell('laser',()=>warning(beam,'光線','CLASS 4 LASER'))
 cell('arrow',()=>{for(const [y,a] of [[58,1],[128,.75],[198,.5]]){g.globalAlpha=a;g.fillStyle='#e9eeee';g.beginPath();g.moveTo(46,y+36);g.lineTo(128,y-24);g.lineTo(210,y+36);g.lineTo(210,y+14);g.lineTo(128,y-46);g.lineTo(46,y+14);g.closePath();g.fill()}g.globalAlpha=1;wear(26,40,10,176,230)})
 cell('bio',()=>{g.fillStyle=YELLOW;round(12,12,232,232,10);g.fill();g.strokeStyle=BLACK;g.lineWidth=4;round(20,20,216,216,6);g.stroke();g.lineWidth=13;for(let k=0;k<3;k++){const a=-Math.PI/2+k*2.094;g.beginPath();g.arc(128+36*Math.cos(a),106+36*Math.sin(a),33,a+.7,a+5.6);g.stroke()}g.lineWidth=7;g.beginPath();g.arc(128,106,17,0,7);g.stroke();g.fillStyle=BLACK;g.fillRect(28,186,200,42);text('生物災害  BIOHAZARD',128,200,22,YELLOW,LATIN,600,'center',190);print(36,217,184,1,8,YELLOW);wear(8,12,12,232,232)})
 cell('stripes',()=>{g.save();g.beginPath();g.rect(0,80,256,96);g.clip();g.fillStyle='#e0a91c';g.fillRect(0,80,256,96);g.fillStyle='#14130f';for(let i=-1;i<6;i++){g.beginPath();g.moveTo(i*51.2,176);g.lineTo(i*51.2+25.6,176);g.lineTo(i*51.2+73.6,80);g.lineTo(i*51.2+48,80);g.fill()}g.restore();wear(30,0,80,256,96)})
 cell('code',()=>{g.fillStyle=PAPER;round(14,46,228,164,6);g.fill();text('SANEI KK',22,62,17,INK,LATIN,600,'left');text('09',232,64,24,INK,HEAVY,400,'right');bars(24,78,208,66,INK);text('SNI-2099-K / 09-4471-B',128,156,14,INK,MONO,500);g.fillRect(24,166,208,1.4);print(24,176,140,3,7.4,INK);for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(rnd()>.45||i%7===0||j===0){g.fillStyle=INK;g.fillRect(198+i*4.2,170+j*4.2,4.3,4.3)}wear(5,14,46,228,164)})
 cell('exit',()=>{g.fillStyle='#07513a';round(6,58,244,140,8);g.fill();g.fillStyle='#0c9860';round(11,63,234,130,5);g.fill();
 // The running man through his door
 g.fillStyle='#eafff4';g.fillRect(166,76,62,104);g.fillStyle='#0c9860';g.beginPath();g.arc(187,96,8,0,7);g.fill();g.strokeStyle='#0c9860';g.lineCap='round';g.lineWidth=11;for(const l of [[[189,110],[183,136]],[[189,112],[172,120],[168,108]],[[190,112],[204,124],[214,116]],[[183,136],[200,148],[196,172]],[[183,136],[174,156],[154,160]]]){g.beginPath();l.forEach((p,i)=>g[i?'lineTo':'moveTo'](...p));g.stroke();g.lineWidth=8}g.lineCap='butt'
 text('非常口',84,104,42,'#eafff4',LATIN,600,'center',140);text('EXIT',62,152,42,'#eafff4',LATIN,600,'center',90);g.beginPath();g.moveTo(106,144);g.lineTo(128,144);g.lineTo(128,134);g.lineTo(150,152);g.lineTo(128,170);g.lineTo(128,160);g.lineTo(106,160);g.fill();wear(5,6,58,244,140)})
 cell('keep',()=>{g.fillStyle=PAPER;round(10,8,236,240,8);g.fill();g.strokeStyle='#9aa0a2';g.lineWidth=2;round(14,12,228,232,6);g.stroke();g.fillStyle=RED;g.fillRect(18,16,220,60);text('立入禁止',128,47,44,'#fff',LATIN,600,'center',200);
 g.strokeStyle=RED;g.lineWidth=9;g.beginPath();g.arc(62,126,32,0,7);g.stroke();g.fillStyle=INK;g.beginPath();g.arc(62,108,7,0,7);g.fill();round(53,117,18,30,6);g.fill();g.beginPath();g.moveTo(40,104);g.lineTo(84,148);g.stroke();
 text('AUTHORISED',170,102,27,INK,LATIN,600,'center',128);text('PERSONNEL ONLY',170,126,20,INK,LATIN,600,'center',128);g.fillStyle=INK;g.fillRect(108,140,124,18);text('LEVEL 4 CLEARANCE',170,149.5,14,PAPER,LATIN,600,'center',118);print(24,176,208,4,8.4,'#3b4144');g.fillStyle='#c9cdce';g.fillRect(18,224,220,1.5);text('SANEI SECURITY  三栄警備',24,234,11,'#5b6164',LATIN,600,'left');bars(180,228,52,11,INK);for(const x of [22,234])for(const y of [20,236])screw(x,y,3.4);wear(7,10,8,236,240)})
 cell('grille',()=>{g.fillStyle='#0a0c0ed8';g.fillRect(8,8,240,240);g.fillStyle='#3a4045';for(let i=0;i<18;i++)g.fillRect(14,14+i*13,228,5)})
 cell('crack',()=>{g.lineCap='round';for(let k=0;k<7;k++){let x=128,y=128,a=k*.9;for(let i=0;i<14;i++){a+=Math.sin(k*7+i*3)*.45+(rnd()-.5)*.7;const nx=x+Math.cos(a)*9,ny=y+Math.sin(a)*9,w=2.6*(1-i/15);g.strokeStyle='#e9ecec30';g.lineWidth=w+1.6;g.beginPath();g.moveTo(x+1.2,y+1.2);g.lineTo(nx+1.2,ny+1.2);g.stroke();g.strokeStyle='#16191ccc';g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(nx,ny);g.stroke();if(rnd()>.6){g.lineWidth=w*.5;g.beginPath();g.moveTo(nx,ny);g.lineTo(nx+(rnd()-.5)*34,ny+(rnd()-.5)*34);g.stroke()}x=nx;y=ny}}})
 cell('badge',()=>{g.strokeStyle='#d8dede';g.lineJoin='miter';g.lineWidth=9;const tri=(k,y)=>{g.beginPath();g.moveTo(128,y-80*k);g.lineTo(128+88*k,y+72*k);g.lineTo(128-88*k,y+72*k);g.closePath();g.stroke()};tri(1,104);g.lineWidth=6;tri(.52,118);g.lineWidth=3;tri(.18,124);text('三栄',128,196,26,'#d8dede');g.fillStyle='#d8dede';g.fillRect(60,210,136,2);text('SANEI LABORATORIES',128,224,20,'#d8dede');text('EST. 2061  NEO TOKYO',128,241,10,'#d8dede',MONO,500);wear(9)})
 cell('floor1',()=>{g.strokeStyle='#dfe4e4';g.lineWidth=6;g.strokeRect(16,16,224,224);g.lineWidth=2;g.strokeRect(26,26,204,204);text('B-07',128,102,92,'#dfe4e4',HEAVY,400);g.fillStyle='#dfe4e4';g.fillRect(34,158,188,34);text('区画  SECTOR',128,176,26,'#5a6062');text('NO STANDING  KEEP CLEAR',128,210,15,'#dfe4e4');wear(44,16,16,224,224)})
 cell('poster1',()=>{const b=g.createLinearGradient(0,0,0,256);b.addColorStop(0,'#103748');b.addColorStop(.6,'#0a202b');b.addColorStop(1,'#050d12');g.fillStyle=b;g.fillRect(20,4,216,248);const r=g.createRadialGradient(128,96,4,128,96,92);r.addColorStop(0,'#5fe6ff66');r.addColorStop(1,'#5fe6ff00');g.fillStyle=r;g.fillRect(20,4,216,190);
 g.lineWidth=2;for(let i=0;i<34;i++){const y=22+i*4.6,x=Math.sin(i*.26)*40,q=Math.cos(i*.26);g.strokeStyle=`rgba(${q>0?'160,240,255':'70,160,190'},.8)`;g.beginPath();g.moveTo(128-x,y);g.lineTo(128+x,y);g.stroke();g.fillStyle='#d8fbff';g.beginPath();g.arc(128-x,y,2.6+q,0,7);g.arc(128+x,y,2.6-q,0,7);g.fill()}
 text('BEYOND',128,190,40,'#e6fbff',HEAVY,400,'center',200);text('HUMAN',128,214,20,'#e6fbff');text('三栄研究所  人の先へ',128,232,14,'#5fe6ff');print(34,244,188,1,6.5,'#7fb8c6');wear(4,20,4,216,248)})
 cell('poster2',()=>{g.fillStyle='#dcdfda';g.fillRect(20,4,216,248);g.fillStyle=RED;g.beginPath();g.arc(128,86,62,0,7);g.fill();for(let i=0;i<9;i++){g.fillStyle='#dcdfda';g.fillRect(60,96+i*6,136,1+i*.45)}
 // A hard hat in front of the sun
 g.fillStyle=INK;g.beginPath();g.arc(128,96,34,Math.PI,0);g.fill();round(84,94,88,9,4);g.fill();g.fillStyle='#dcdfda';g.fillRect(124,66,8,26);text('SAFETY',128,170,50,INK,HEAVY,400,'center',200);text('BEGINS WITH YOU',128,200,22,INK,LATIN,600,'center',196);text('安全第一',128,222,20,RED);print(34,240,188,1,6.5,'#565c5e');wear(5,20,4,216,248)})
 cell('fire',()=>{g.fillStyle='#8f170e';round(44,6,168,244,8);g.fill();g.fillStyle=RED;round(49,11,158,234,6);g.fill();text('消火器',128,40,42,'#fff',LATIN,600,'center',140);g.fillStyle='#fff';round(112,96,32,88,10);g.fill();g.fillRect(120,80,16,18);g.fillRect(108,76,44,8);g.strokeStyle='#fff';g.lineWidth=6;g.beginPath();g.moveTo(112,82);g.quadraticCurveTo(84,96,88,140);g.stroke();g.fillStyle=RED;g.fillRect(116,122,24,26);text('FIRE',128,208,40,'#fff');text('EXTINGUISHER',128,233,17,'#fff');wear(6,44,6,168,244)})
 cell('drip',()=>{for(let i=0;i<34;i++){const x=10+rnd()*236,l=40+rnd()*200,w=1+rnd()*rnd()*12,b=g.createLinearGradient(0,0,0,l);b.addColorStop(0,`rgba(28,25,20,${.10+rnd()*.34})`);b.addColorStop(.7,`rgba(40,30,18,${rnd()*.2})`);b.addColorStop(1,'rgba(28,26,23,0)');g.fillStyle=b;g.fillRect(x,0,w,l)}})
 const JP=['製造','冷却','機械','神経'];['one','two','three','four'].forEach((name,i)=>cell(name,()=>{const ink='#dfe4e4';text('0'+(i+1),112,116,226,ink,HEAVY,400,'center',210);g.save();g.translate(228,24);g.rotate(Math.PI/2);text(JP[i]+'  SECTOR',0,0,24,ink,LATIN,600,'left',150);g.restore();g.fillStyle=ink;g.fillRect(14,226,228,3);text('SANEI LABORATORIES',14,241,16,ink,LATIN,600,'left');bars(186,233,56,15,ink);wear(40,8,8,240,240)}))
 cell('notice',()=>{g.fillStyle=PAPER;g.fillRect(28,6,200,244);g.fillStyle='#1d5f8f';g.fillRect(28,6,200,38);text('作業手順  PROCEDURE',128,26,23,'#fff',LATIN,600,'center',190);for(let i=0;i<5;i++){const y=56+i*36;g.fillStyle='#1d5f8f';g.beginPath();g.arc(48,y+12,11,0,7);g.fill();text(''+(i+1),48,y+13,16,'#fff');print(66,y+4,152,3,7,INK)}g.fillStyle='#d5dadb';g.fillRect(36,236,184,1.4);text('REV 14  /  2099.03',38,243,8,'#565c5e',MONO,500,'left');wear(3,28,6,200,244)})
 cell('evac',()=>{g.fillStyle=PAPER;round(6,34,244,188,5);g.fill();g.fillStyle='#0c9860';g.fillRect(6,34,244,28);text('避難経路図  EVACUATION PLAN',128,49,19,'#fff',LATIN,600,'center',234);g.strokeStyle=INK;g.lineWidth=2;g.strokeRect(18,72,220,122);for(let i=1;i<7;i++){for(const y of [72,154]){g.beginPath();g.moveTo(18+i*31.4,y);g.lineTo(18+i*31.4,y+40);g.stroke()}}for(const y of [112,154])for(let i=0;i<7;i++){g.beginPath();g.moveTo(18+i*31.4,y);g.lineTo(18+i*31.4+19,y);g.stroke()}g.strokeStyle='#0c9860';g.lineWidth=4;g.setLineDash([8,5]);g.beginPath();g.moveTo(40,133);g.lineTo(222,133);g.stroke();g.setLineDash([]);g.fillStyle='#0c9860';g.beginPath();g.moveTo(236,133);g.lineTo(220,124);g.lineTo(220,142);g.fill();g.fillStyle=RED;g.beginPath();g.arc(84,133,6,0,7);g.fill();text('YOU ARE HERE  現在地',18,206,13,RED,LATIN,600,'left');print(130,204,108,2,6,'#444a4c');for(const x of [14,242])for(const y of [42,214])screw(x,y,3);wear(3,6,34,244,188)})
 cell('wiring',()=>{g.fillStyle='#10242c';g.fillRect(8,20,240,216);g.strokeStyle='#8fd8e4';g.lineWidth=1.3;g.strokeRect(14,26,228,204);for(let i=0;i<15;i++){let x=24+Math.floor(rnd()*13)*16,y=38+Math.floor(rnd()*11)*16;g.beginPath();g.moveTo(x,y);for(let j=0;j<4;j++){if(j%2)x=Math.min(232,Math.max(24,x+(Math.floor(rnd()*7)-3)*16));else y=Math.min(214,Math.max(38,y+(Math.floor(rnd()*7)-3)*16));g.lineTo(x,y)}g.stroke();g.strokeRect(x-6,y-4,12,8)}g.fillStyle='#10242c';g.fillRect(150,196,92,34);g.strokeRect(150,196,92,34);text('PANEL 7-B',155,206,12,'#8fd8e4',LATIN,600,'left');text('SHEET 4 / 9',155,220,10,'#8fd8e4',MONO,500,'left')})
 cell('labels',()=>{const l=(x,y,w,h,bg,fg,s)=>{g.fillStyle=bg;round(x,y,w,h,4);g.fill();g.strokeStyle=fg;g.lineWidth=1.6;round(x+4,y+4,w-8,h-8,3);g.stroke();text(s,x+w/2,y+h*.38,h*.34,fg,LATIN,600,'center',w-16);print(x+9,y+h*.68,w-18,1,h*.13,fg)};l(8,10,150,58,YELLOW,BLACK,'CAUTION  HOT');l(166,10,82,58,PAPER,RED,'NO 切');l(8,78,96,84,RED,'#fff','LOCK OUT');l(112,78,136,40,'#1d5f8f','#fff','GROUND  接地');l(112,124,136,38,PAPER,INK,'230 V  50 Hz');l(8,172,240,70,YELLOW,BLACK,'巻込注意  KEEP HANDS CLEAR');wear(12)})
 cell('flow',()=>{g.fillStyle='#1c7a8c';g.fillRect(0,96,256,64);g.fillStyle=PAPER;g.beginPath();g.moveTo(250,128);g.lineTo(218,104);g.lineTo(218,118);g.lineTo(186,118);g.lineTo(186,138);g.lineTo(218,138);g.lineTo(218,152);g.fill();text('液体窒素  LN₂',10,129,34,PAPER,LATIN,600,'left',170);wear(12,0,96,256,64)})
 cell('goggles',()=>{g.fillStyle='#1d5f8f';round(10,10,236,236,10);g.fill();for(const [i,x] of [[0,70],[1,186]]){g.fillStyle='#fff';g.beginPath();g.arc(x,78,46,0,7);g.fill();g.fillStyle='#1d5f8f';if(!i){round(x-32,64,28,22,8);g.fill();round(x+4,64,28,22,8);g.fill();g.fillRect(x-40,72,80,5)}else{for(let k=0;k<4;k++){round(x-19+k*9,46+Math.abs(k-1.6)*5,7.6,36,4);g.fill()}round(x-19,72,35,34,7);g.fill();g.save();g.translate(x+17,84);g.rotate(.6);round(-4,-16,9,28,4);g.fill();g.restore()}}text('保護具着用',128,154,34,'#fff',LATIN,600,'center',210);text('EYES AND HANDS',128,184,28,'#fff',LATIN,600,'center',210);print(30,208,196,3,8,'#cfe4f2');wear(6,10,10,236,236)})
 cell('breakers',()=>{g.fillStyle='#2b3237';g.fillRect(10,6,236,244);g.fillStyle='#3b444a';g.fillRect(16,12,224,232);for(let r=0;r<4;r++)for(let i=0;i<6;i++){const x=26+i*35,y=22+r*52,on=rnd()>.25;g.fillStyle='#14181b';round(x,y,28,40,3);g.fill();g.fillStyle='#0a0c0e';g.fillRect(x+8,y+8,12,24);g.fillStyle=on?'#c9cfd2':RED;round(x+9,on?y+9:y+20,10,11,2);g.fill();g.fillStyle=on?'#58f0a0':'#ff5030';g.fillRect(x+3,y+3,4,3);text('Q'+(r*6+i+1),x+14,y+46,8,'#b8c0c4',MONO,500)}for(const x of [14,242])for(const y of [10,246])screw(x,y,3)})
 cell('plate',()=>{const b=g.createLinearGradient(0,60,256,200);b.addColorStop(0,'#aab1b4');b.addColorStop(.45,'#d9dddd');b.addColorStop(1,'#858d91');g.fillStyle=b;round(10,54,236,148,8);g.fill();g.strokeStyle='#30363a';g.lineWidth=1.6;round(17,61,222,134,5);g.stroke();text('△ 三栄重工  SANEI HEAVY IND.',26,76,18,'#23282b',LATIN,600,'left',204);['TYPE','SERIAL','RATING','MASS'].forEach((s,i)=>{const y=98+i*20;text(s,26,y,12,'#23282b',LATIN,600,'left');g.strokeRect(76,y-8,108,16);text(['HVAC-9 / 340','2099-07741','6.6 kV  40 A','1 240 kg'][i],80,y,11,'#23282b',MONO,500,'left',100)});g.beginPath();g.arc(212,128,17,0,7);g.stroke();text('検',212,129,19,'#23282b');for(const x of [20,236])for(const y of [64,192])screw(x,y,4)})
 cell('frost',()=>{g.fillStyle='#dff2f526';g.fillRect(0,112,256,32);g.fillStyle='#e8f8fb5c';for(let i=0;i<64;i++)g.fillRect(i*4,112,1.6,3+(i%8?0:4));g.fillRect(0,143,256,.8);g.fillStyle='#eefafc8c';g.beginPath();g.moveTo(16,118);g.lineTo(27,137);g.lineTo(5,137);g.fill();text('三栄研究所  SANEI LABORATORIES',34,129,12,'#eefafca0',LATIN,600,'left',150);print(196,125,54,2,4.6,'#eefafc80')})
 cell('rust',()=>{for(let i=0;i<9;i++){const x=20+rnd()*216,y=10+rnd()*60,l=60+rnd()*150,w=3+rnd()*9,b=g.createLinearGradient(0,y,0,y+l);b.addColorStop(0,'rgba(120,56,20,.75)');b.addColorStop(.3,'rgba(96,44,18,.4)');b.addColorStop(1,'rgba(80,40,20,0)');g.fillStyle=b;g.beginPath();g.moveTo(x-w*.4,y);g.lineTo(x+w*.4,y);g.lineTo(x+w*.7,y+l);g.lineTo(x-w*.6,y+l);g.fill();g.fillStyle='rgba(64,30,14,.9)';g.beginPath();g.arc(x,y,w*.5,0,7);g.fill()}})
 cell('notes',()=>{for(const [x,y,w,h,a,col] of [[24,24,96,128,-.05,'#e9e9df'],[132,16,92,70,.06,'#f0dc7a'],[128,104,104,132,.03,'#e3e8ea'],[34,166,82,74,-.09,'#f3b7a2']]){g.save();g.translate(x+w/2,y+h/2);g.rotate(a);g.fillStyle='#0005';g.fillRect(-w/2+3,-h/2+4,w,h);g.fillStyle=col;g.fillRect(-w/2,-h/2,w,h);g.strokeStyle='#23407a';g.lineWidth=1.2;for(let i=0;i<h/11-2;i++){let q=-w/2+8;g.beginPath();g.moveTo(q,-h/2+14+i*11);const end=w/2-10-rnd()*w*.4;while(q<end){q+=3;g.lineTo(q,-h/2+14+i*11+(rnd()-.5)*5)}g.stroke()}g.fillStyle='#d8d2b088';g.fillRect(-14,-h/2-5,28,11);g.restore()}})
 sheet=new T.CanvasTexture(c);sheet.colorSpace=T.SRGBColorSpace;sheet.anisotropy=8;return sheet
}

// ---------------------------------------------------------------- lit signs
// A sign is a shallow steel box with a printed, back-lit face: the name, a header with the maker's
// mark, small print and a barcode. The faces of one floor are planes; their boxes are one draw call.
const hex=c=>'#'+c.toString(16).padStart(6,'0')
export function face(label,color,w,h){
 const W=(w/h>4?1536:w>1.4?1280:768)*fine(),H=Math.max(96,Math.round(W*h/w)),canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
 const g=canvas.getContext('2d'),c=typeof color==='string'?color:hex(color),pale=hex(new T.Color(c).lerp(new T.Color(0xffffff),.62).getHex())
 seed=[...label].reduce((a,q)=>a*31+q.charCodeAt(0)|0,7)&0x7ffffff||5
 const u=H/100
 let b=g.createLinearGradient(0,0,0,H);b.addColorStop(0,'#0b151b');b.addColorStop(.5,'#0f1e26');b.addColorStop(1,'#070d11');g.fillStyle=b;g.fillRect(0,0,W,H)
 // Light spilling through the diffuser, and its fine dot screen
 b=g.createRadialGradient(W/2,H/2,H*.1,W/2,H/2,W*.55);b.addColorStop(0,c+'3c');b.addColorStop(1,c+'00');g.fillStyle=b;g.fillRect(0,0,W,H)
 g.fillStyle='#0003';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,1.4)
 g.strokeStyle=g.fillStyle=c;g.lineWidth=Math.max(2,u*2);const m=u*5,k=u*13
 g.beginPath();g.moveTo(m+k,m);g.lineTo(W-m,m);g.lineTo(W-m,H-m-k);g.lineTo(W-m-k,H-m);g.lineTo(m,H-m);g.lineTo(m,m+k);g.closePath();g.stroke()
 g.beginPath();g.moveTo(m,m);g.lineTo(m+k*.62,m);g.lineTo(m,m+k*.62);g.fill();g.beginPath();g.moveTo(W-m,H-m);g.lineTo(W-m-k*.62,H-m);g.lineTo(W-m,H-m-k*.62);g.fill()
 const wide=W/H,strip=wide>2.4;let left=m+u*10,right=W-m-u*10
 if(wide>3){// the mark in its own field at the left, hazard ticks at the right
 const s=H-2*m-u*8,x=m+u*4+k*.3;g.globalAlpha=.16;g.fillRect(x,m+u*4,s,s);g.globalAlpha=1;g.lineWidth=u*5;g.lineJoin='miter';for(const [q,t] of [[1,5],[.46,3.4]]){g.lineWidth=u*t;const cx=x+s/2,cy=m+u*4+s*(.56+.05*(1-q)),r=s*.38*q;g.beginPath();g.moveTo(cx,cy-r);g.lineTo(cx+r*.95,cy+r*.72);g.lineTo(cx-r*.95,cy+r*.72);g.closePath();g.stroke()}
 left=x+s+u*8;for(let i=0;i<4;i++){const q=W-m-u*(14+i*11);g.beginPath();g.moveTo(q,H-m-u*16);g.lineTo(q+u*5,H-m-u*16);g.lineTo(q-u*4+u*5,H-m-u*6);g.lineTo(q-u*4,H-m-u*6);g.fill()}
 }
 const mid=(left+right)/2,size=strip?62:56;g.textAlign='center';g.textBaseline='middle'
 g.font=`600 ${size*u}px ${LATIN}`;g.shadowColor=c;g.shadowBlur=u*16;g.fillStyle=pale;const y=strip?H*.46:H*.48,max=right-left;g.fillText(label,mid,y,max);g.shadowBlur=u*5;g.fillText(label,mid,y,max);g.shadowBlur=0
 // Small print under the name
 g.fillStyle=c;g.globalAlpha=.85;g.font=`500 ${8.4*u}px ${MONO}`;g.textAlign='left';const foot=H-m-u*10.5
 g.fillText('三栄研究所  SANEI LABORATORIES  /  '+(1000+Math.floor(rnd()*8999))+'-'+'ABCDEFGH'[Math.floor(rnd()*8)],left,foot,max*(wide>3?.66:.62))
 if(wide<=3)for(let a=0;a<max*.28;){const q=(1+Math.floor(rnd()*3))*u*.9;g.fillRect(right-max*.28+a,foot-u*5,q,u*9);a+=q+u*(1+rnd()*1.6)}
 g.globalAlpha=1;return canvas
}
let asked
const boxGeo=new T.BoxGeometry()
export function signs(root){
 const faces=[],bodies=[],o=new T.Object3D(),q=new T.Matrix4()
 return {
 add(x,y,z,w,h,label,color,ry=0){
 const map=new T.CanvasTexture(face(label,color,w,h));map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));panel.position.set(x+Math.sin(ry)*.055,y,z+Math.cos(ry)*.055);panel.rotation.y=ry;root.add(panel);faces.push([map,label,color,w,h])
 o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.set(1,1,1);o.updateMatrix();const at=o.matrix.clone(),t=Math.min(.05,h*.12)
 const put=(a,b,d,sx,sy,sz,c)=>bodies.push([at.clone().multiply(q.compose(new T.Vector3(a,b,d),new T.Quaternion(),new T.Vector3(sx,sy,sz))),c])
 put(0,0,.02,w+t*2,h+t*2,.06,0x2b3238);for(const s of [-1,1]){put(0,s*(h/2+t*.5),.05,w+t*2,t,.075,0x6c777e);put(s*(w/2+t*.5),0,.05,t,h,.075,0x6c777e);for(const e of [-1,1])put(s*(w/2+t*.5),e*(h/2+t*.5),.092,t*.5,t*.5,.012,0xb4bcc0)}
 // Brackets and the cable that feeds it
 for(const s of [-1,1])put(s*w*.3,h/2+t+.05,.0,.07,.12,.05,0x454f56);put(w*.42,h/2+t+.16,.0,.025,.34,.025,0x15181b)
 return panel
 },
 finish(){
 if(!bodies.length)return
 const m=new T.InstancedMesh(boxGeo,new T.MeshStandardMaterial({metalness:.55,roughness:.42}),bodies.length),tint=new T.Color();bodies.forEach(([a,c],i)=>{m.setMatrixAt(i,a);m.setColorAt(i,tint.set(c))});m.frustumCulled=false;root.add(m)
 // The printing is redrawn once if the game's own type arrives after the building does.
 if(typeof document!=='undefined'&&document.fonts&&!document.fonts.check(`600 40px ${LATIN.split(',')[0]}`)){asked??=document.fonts.load(`600 40px ${LATIN.split(',')[0]}`);asked.then(()=>{for(const [map,...a] of faces){map.image=face(...a);map.needsUpdate=true}}).catch(()=>{})}
 }}
}
