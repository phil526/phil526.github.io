import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {sculpt} from './machines'
import {plain} from './quality'

// What stands about in a hospital that is also a prison: drips, trolleys, operating lamps, a surgeon with
// four arms and no body, microscopes, curtains. Each thing is drawn once and set down as often as wanted; all
// of a floor's things go to the card as two pieces, one lit by the room and one that glows.
const pale=0xd9dfdf,mid=0x8b969c,dark=0x2a3036,ink=0x14181b,teal=0x3f7f84,brass=0xb08a3c,red=0xa83222,aqua=0x8ff0ff,amber=0xffb85a,green=0x7dffbe
const up=Math.PI/2
const wheels=(rod,ball,r,n=4)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n+.4;ball(ink,.032,Math.sin(a)*r,.032,Math.cos(a)*r)}}
const THINGS={
 // A drip: five legs, a pole, two hooks and a bag on each
 drip({rod,box,ball,hose,cap}){for(let i=0;i<5;i++){const a=i*Math.PI*.4;box(mid,.03,.03,.3,Math.sin(a)*.15,.07,Math.cos(a)*.15);ball(ink,.03,Math.sin(a)*.28,.03,Math.cos(a)*.28)}rod(pale,.013,1.9,0,1.02,0);box(mid,.34,.014,.014,0,1.96,0)
  for(const s of [-1,1]){box(s>0?0xb9e4dc:0xe8d7a8,.11,.20,.035,s*.15,1.80,0,0,0,true);rod(pale,.012,.04,s*.15,1.68,0);hose(pale,.004,[[s*.15,1.66,0],[s*.13,1.4,.03],[s*.05,1.25,.06]])}box(dark,.13,.2,.10,0,1.18,.05);box(aqua,.09,.06,.004,0,1.22,.102,0,0,true);box(green,.05,.012,.004,0,1.15,.102,0,0,true)},
 // Bedside monitor on an arm, a heartbeat on its screen
 monitor({rod,box,ball,hose}){for(let i=0;i<4;i++){const a=i*up+.78;box(mid,.035,.03,.28,Math.sin(a)*.14,.07,Math.cos(a)*.14);ball(ink,.03,Math.sin(a)*.27,.03,Math.cos(a)*.27)}rod(pale,.02,1.3,0,.7,0);box(dark,.46,.34,.07,0,1.5,.02);box(0x06242a,.41,.29,.004,0,1.5,.057,0,0,true)
  let x=-.19;for(const h of [0,0,.02,-.02,.11,-.07,0,0,0,.02,-.02,.11,-.07,0])box(green,.024,.008+Math.abs(h),.004,x+=.026,1.55+h/2,.061,0,0,true);for(const [y,c] of [[1.47,aqua],[1.42,amber]])for(let i=0;i<9;i++)box(c,.03,.006,.004,-.17+i*.042,y+.008*Math.sin(i*1.9),.061,0,0,true);box(pale,.36,.03,.2,0,1.02,.06);hose(ink,.007,[[.1,1.36,0],[.2,1.15,.1],[.12,.9,.02],[.02,.6,.03]])},
 // Steel trolley with the instruments laid out on green cloth
 trolley({rod,box,ball}){for(const x of [-.36,.36])for(const z of [-.22,.22]){rod(mid,.014,.86,x,.49,z);ball(ink,.035,x,.035,z)}box(pale,.80,.018,.50,0,.90,0);box(mid,.80,.018,.50,0,.42,0);for(const z of [-.25,.25])box(mid,.80,.035,.012,0,.925,z);box(teal,.62,.008,.38,0,.914,0)
  for(let i=0;i<8;i++){box(0xe6ecee,.012,.006,.15+.03*(i%3),-.25+i*.066,.923,.02*(i%2));if(i%2)box(mid,.022,.010,.05,-.25+i*.066,.924,.08)}box(dark,.18,.10,.14,-.2,.48,0);box(red,.14,.12,.16,.16,.49,0);rod(0xc8e4e4,.045,.09,.29,.965,-.13)},
 stool({rod,ball,cone,box}){for(let i=0;i<5;i++){const a=i*Math.PI*.4;box(mid,.03,.025,.24,Math.sin(a)*.12,.07,Math.cos(a)*.12);ball(ink,.03,Math.sin(a)*.24,.03,Math.cos(a)*.24)}rod(pale,.025,.42,0,.29,0);cone(ink,.19,.17,.07,0,.54,0)},
 // Operating table: a column, a jointed top and the arm rests
 table({box,rod,wedge}){box(mid,.62,.16,.95,0,.08,0);wedge(dark,.36,.5,.30,.34,.62,0,.42,0);box(pale,.16,.34,.24,0,.62,0);for(const [z,l,r] of [[-.72,.62,0],[-.02,.74,0],[.70,.66,-.06]]){box(mid,.56,.05,l,0,.82,z,r);box(dark,.54,.08,l-.02,0,.885,z,r)}for(const s of [-1,1]){box(dark,.36,.05,.13,s*.44,.86,.42);box(mid,.03,.03,1.5,s*.30,.80,0);box(aqua,.004,.02,.7,s*.316,.80,0,0,0,true)}},
 // Somebody under a sheet. It hangs from the nose, the hands and the feet.
 covered({cap,ball,box}){const c=0xc9d3d0;cap(c,.19,.95,0,.98,.02,1.15,.62,up);cap(c,.20,.42,0,1.01,.30,1.1,.62,up);ball(c,.125,0,1.06,.82,1,1,1.1);for(const s of [-1,1]){cap(c,.085,.62,s*.10,.98,-.52,1.05,.8,up);ball(c,.075,s*.10,1.07,-.90,.8,1.25,.7);cap(c,.06,.42,s*.27,.96,.18,1,.8,up)}box(c,.62,.20,1.9,0,.86,-.02);box(teal,.625,.03,.22,0,.965,.44)},
 // Ceiling lamp with two heads on jointed arms. Its foot is the ceiling, at y 0.
 lamp({rod,cone,box,ball,ring}){rod(pale,.17,.05,0,-.03,0);rod(mid,.045,.9,0,-.48,0);ball(pale,.09,0,-.95,0);for(const [s,r,h,z] of [[1,.46,-1.62,.10],[-1,.34,-1.38,-.32]]){box(pale,.98,.07,.08,s*.5,-.97,z*.4,0,s*.03);ball(pale,.07,s*.98,-1.0,z*.4);rod(mid,.03,-h-1.02,s*.98,(h-1.0)/2,z*.4);const x=s*.72;box(mid,.32,.05,.05,s*.84,h+.05,z*.5);cone(pale,r*.72,r,.10,x,h,z*.6,0,0,false,30);ring(mid,r,.016,x,h-.05,z*.6,up)
  for(let i=0;i<7;i++){const a=i*1.0472,q=i<6?r*.60:0;rod(0xfffbea,r*.20,.012,x+Math.sin(a)*q,h-.055,z*.6+Math.cos(a)*q,0,0,true)}rod(mid,.022,.16,x,h-.12,z*.6)}},
 // The surgeon: a carriage in the ceiling and four arms folded over the table, foot at y 0
 surgeon({box,rod,ball,cone,hose,wedge}){box(pale,.62,.22,.62,0,-.11,0);box(dark,.42,.30,.42,0,-.34,0);box(red,.30,.04,.012,0,-.30,.212,0,0,true)
  for(let i=0;i<4;i++){const a=i*up+.78,s=Math.sin(a),c=Math.cos(a),k=[.0,.12,-.08,.05][i],e=[s*.86,-.72+k,c*.86],w=[s*.62,-1.30+k,c*.62],t=[s*.20,-1.78+k*.5,c*.20];const arm=(p,q,r,col)=>{hose(col,r,[p,[(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2],q])}
  arm([s*.26,-.42,c*.26],e,.062,pale);ball(dark,.090,...e);arm(e,w,.048,pale);ball(dark,.070,...w);arm(w,t,.030,mid);ball(dark,.036,...t);arm(t,[t[0]*.6,t[1]-.16,t[2]*.6],.009,0xe6ecee);ball(i%2?aqua:amber,.014,t[0]*.8,t[1]-.07,t[2]*.8);hose(ink,.012,[[s*.2,-.4,c*.2],[s*.6,-.35,c*.6],[s*.95,-.75,c*.95],[s*.72,-1.25,c*.72]]);rod(brass,.096,.03,e[0],e[1],e[2])}},
 // Gas machine: vaporisers, a bellows in a glass, hoses to the table
 gas({box,rod,ball,hose,cone}){box(pale,.62,.74,.5,0,.52,0);for(let i=0;i<3;i++){box(mid,.56,.17,.02,0,.30+i*.21,.255);box(dark,.18,.02,.03,0,.34+i*.21,.27)}box(pale,.66,.04,.54,0,.91,0);box(dark,.48,.34,.06,.02,1.52,-.06);box(0x06242a,.43,.29,.004,.02,1.52,-.028,0,0,true);for(let r=0;r<3;r++)for(let i=0;i<10;i++)box([green,aqua,amber][r],.032,.007+.03*(i%4===1),.004,-.17+i*.042,1.60-r*.08,-.024,0,0,true)
  rod(mid,.03,.5,.02,1.16,-.12);for(const [x,c] of [[-.2,0xb7472a],[-.06,0xd9a21c],[.08,0x3f6ec0]]){rod(c,.05,.13,x,1.0,.1);rod(ink,.04,.03,x,1.08,.1)}cone(0xbfe0e2,.075,.075,.2,.22,1.03,.1);for(let i=0;i<5;i++)rod(ink,.06,.012,.22,.96+i*.03,.1);hose(0x9fd4e0,.018,[[.2,.95,.24],[.5,1.0,.4],[.9,1.15,.35],[1.2,1.0,.2]]);hose(0x9fd4e0,.018,[[.26,.95,.24],[.55,.92,.45],[.9,1.05,.42],[1.2,.96,.24]]);for(const s of [-1,1]){rod(s>0?0x2c4f8a:0xe4e8e6,.07,.75,s*.2,.45,-.34);ball(ink,.05,s*.2,.86,-.34)}for(const x of [-.26,.26])for(const z of [-.2,.2])ball(ink,.05,x,.05,z)},
 microscope({box,rod,cone,ball}){box(dark,.20,.04,.28,0,.02,0);box(pale,.07,.32,.08,0,.19,-.09);box(pale,.09,.07,.24,0,.35,-.01);rod(dark,.028,.10,0,.27,.07);cone(mid,.012,.022,.06,0,.20,.07);box(dark,.15,.014,.15,0,.15,.06);for(const s of [-1,1])rod(ink,.018,.11,s*.034,.43,-.10,-.6);box(aqua,.05,.006,.05,0,.162,.07,0,0,true);rod(mid,.03,.02,.05,.13,-.09,0,up)},
 // Tubes in a rack, some of them lit from below
 tubes({box,rod}){box(mid,.30,.015,.12,0,.10,0);box(mid,.30,.02,.12,0,.01,0);for(let i=0;i<8;i++)for(const z of [-.03,.03]){const lit=(i*5+(z>0?2:0))%7<3;rod(lit?[green,amber,aqua][i%3]:0xc8d6d6,.011,.12,-.13+i*.037,.085,z,0,0,lit)}for(const s of [-1,1])box(mid,.012,.12,.12,s*.15,.06,0)},
 centrifuge({box,rod,ring}){box(pale,.44,.26,.46,0,.13,0);rod(dark,.17,.03,0,.27,0);ring(mid,.17,.012,0,.285,0,up);rod(0x9fd4e0,.05,.03,0,.29,0);box(ink,.24,.06,.01,0,.12,.232);box(aqua,.1,.025,.004,-.04,.12,.239,0,0,true);box(red,.03,.025,.004,.07,.12,.239,0,0,true)},
 // Cold flask on wheels, breathing at the lid
 dewar({rod,cone,ball,ring,box}){rod(pale,.27,.62,0,.44,0);cone(pale,.12,.27,.12,0,.81,0);rod(mid,.11,.07,0,.90,0);ring(mid,.27,.014,0,.60,0,up);ring(mid,.27,.014,0,.25,0,up);ring(mid,.05,.012,0,.99,0);box(0x2c6fb0,.16,.16,.01,0,.46,.268);wheels(rod,ball,.24,5);ring(dark,.29,.02,0,.09,0,up)},
 bottles({rod,ball,box}){for(const [x,c] of [[-.24,0x2c6f4a],[0,0xe4e8e6],[.24,0x30343a]]){rod(c,.105,1.25,x,.65,0);ball(c,.105,x,1.27,0);rod(brass,.03,.10,x,1.41,0);box(mid,.10,.02,.03,x,1.46,0)}box(mid,.78,.05,.05,0,.95,.10);box(mid,.78,.05,.05,0,.95,-.12)},
 // The scanner: a ring he could stand in, and the sled that goes through it
 scanner({box,ring,rod,cone,wedge}){cone(pale,1.16,1.16,.86,0,1.24,0,up,0,true,44);ring(pale,.98,.20,0,1.24,.40);ring(pale,.98,.20,0,1.24,-.40);for(let i=0;i<26;i++){const a=i*Math.PI/13;box(0xf2f6f6,.21,.03,.92,Math.sin(a)*.80,1.24+Math.cos(a)*.80,0,0,-a)}ring(aqua,.80,.012,0,1.24,.56,0,0,Math.PI*2,true);ring(aqua,.80,.012,0,1.24,-.56,0,0,Math.PI*2,true);box(pale,1.7,.34,.94,0,.17,0);box(dark,1.72,.05,.96,0,.36,0)
  box(mid,.42,.62,1.5,0,.31,1.5);box(pale,.56,.10,2.5,0,.72,1.05);box(dark,.48,.05,2.3,0,.79,1.05);for(const s of [-1,1])box(s>0?green:aqua,.10,.03,.01,s*.62,1.95,.605,0,0,true)},
 sink({box,rod,hose}){box(0xc3cacd,1.5,.32,.52,0,.88,0);box(0x4d565b,1.36,.02,.38,0,1.035,.02);box(mid,1.5,.5,.05,0,1.28,-.25);for(const s of [-.4,.4]){hose(0xe6ecee,.018,[[s,1.18,-.2],[s,1.42,-.16],[s,1.44,.02],[s,1.34,.06]]);box(aqua,.05,.03,.01,s+.14,1.34,-.22,0,0,true);box(red,.09,.14,.08,s+.28,1.32,-.18)}for(const s of [-.6,.6])box(mid,.06,.72,.06,s,.36,-.15)},
 chair({box,rod,hose,ball}){const c=dark;box(c,.44,.05,.44,0,.52,0);box(c,.44,.52,.04,0,.86,-.22,-.12);for(const s of [-1,1]){box(mid,.03,.03,.46,s*.24,.68,.02);box(ink,.05,.03,.28,s*.24,.70,.04);for(let i=0;i<2;i++)rod(ink,.30-.21*i,.03,s*.29,i?.09:.30,i?.30:-.08,0,up);box(mid,.10,.02,.16,s*.11,.10,.42)}}
}
const made={}
function geometry(name){
 if(made[name])return made[name]
 const g=new T.Group();sculpt(g,THINGS[name]);return made[name]=g.children.map(m=>[m.geometry,m.material])
}
// A curtain on a rail, gathered in folds; w wide and h tall, its top at y 0.
function cloth(w,h,color,seed){
 const n=plain?26:44,g=new T.PlaneGeometry(w,h,n,3).translate(0,-h/2,0),p=g.attributes.position
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),k=.35+.65*Math.min(1,-y/h*1.6);p.setZ(i,(.055*Math.sin(x*15+seed)+.03*Math.sin(x*6.3+seed*2.1+y*.8))*k)}
 g.computeVertexNormals();const c=new T.Color(color),a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const s=.80+.24*Math.sin(p.getX(i)*15+seed);a.set([c.r*s,c.g*s,c.b*s],i*3)}
 g.setAttribute('color',new T.BufferAttribute(a,3));const back=g.clone();back.index.array.reverse();const m=back.attributes.normal.array;for(let i=0;i<m.length;i++)m[i]*=-1
 return [g,back].map(q=>{const o=q.toNonIndexed();o.deleteAttribute('uv');return o})
}
export function fittings(root){
 const bins=new Map(),o=new T.Object3D(),keep=(geo,mat,copy=true)=>{if(!bins.has(mat))bins.set(mat,[]);bins.get(mat).push((copy?geo.clone():geo).applyMatrix4(o.matrix))}
 const put=(name,x,z,ry=0,y=0,s=1)=>{o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(s);o.updateMatrix();for(const [g,m] of geometry(name))keep(g,m)}
 // Hung from y; ry 0 runs along x
 const curtain=(x,y,z,w,h,ry=0,color=0x7fb0ae)=>{const shell=geometry('drip')[0][1];o.position.set(x,y,z);o.rotation.set(0,ry,0);o.scale.setScalar(1);o.updateMatrix();for(const g of cloth(w,h,color,x*3+z))keep(g,shell,false)}
 return {put,curtain,finish(){for(const [m,list] of bins){const mesh=new T.Mesh(mergeGeometries(list),m);mesh.matrixAutoUpdate=false;root.add(mesh)}bins.clear()}}
}
// ---------------------------------------------------------------- films and scans
// Pictures the doctors look at: bones on a light box, slices of a head, bands in a gel, cells under glass.
export const FILMS=['chest','skull','arm','head','gel','cells','spine','gene']
let sheet
function films(){
 if(sheet)return sheet
 const S=plain?256:512,c=document.createElement('canvas');c.width=S*4;c.height=S*2;const g=c.getContext('2d');let seed=5;const r=()=>(seed=(seed*16807)%2147483647)/2147483647
 const cell=(name,draw)=>{const i=FILMS.indexOf(name);g.save();g.translate(i%4*S,Math.floor(i/4)*S);g.scale(S/256,S/256);g.beginPath();g.rect(1,1,254,254);g.clip();draw();g.restore()}
 const film=(a='#0a1a24',b='#16384a')=>{const q=g.createRadialGradient(128,120,10,128,128,180);q.addColorStop(0,b);q.addColorStop(1,a);g.fillStyle=q;g.fillRect(0,0,256,256)}
 const bone=(pts,w,k=.75)=>{g.lineCap=g.lineJoin='round';for(const [m,a] of [[1.9,.10],[1.35,.22],[1,k*.55],[.55,k*.5]]){g.strokeStyle=`rgba(214,240,250,${a})`;g.lineWidth=w*m;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()}}
 const curve=(x0,y0,cx,cy,x1,y1,w,k)=>{const p=[];for(let i=0;i<=14;i++){const t=i/14,u=1-t;p.push([u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1])}bone(p,w,k)}
 const note=(s,x=14,y=242)=>{g.fillStyle='#cfeaf2';g.font="600 13px 'IBM Plex Mono',monospace";g.textAlign='left';g.fillText(s,x,y)}
 const haze=(x,y,a,b,k)=>{const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(190,226,240,${k})`);q.addColorStop(1,'rgba(190,226,240,0)');g.save();g.translate(x,y);g.scale(a,b);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
 cell('chest',()=>{film();haze(128,130,120,130,.35);g.fillStyle='rgba(4,12,18,.62)';for(const s of [-1,1]){g.beginPath();g.ellipse(128+s*46,122,34,70,s*-.10,0,7);g.fill()}for(let i=0;i<9;i++)for(const s of [-1,1])curve(128+s*7,48+i*18,128+s*(74+i*2),34+i*18,128+s*(66+i*3),82+i*17,6,.55);for(let i=0;i<13;i++)bone([[122,30+i*17],[134,30+i*17]],11,.7);for(const s of [-1,1])curve(128+s*8,44,128+s*48,24,128+s*92,40,8,.85);haze(142,150,34,40,.55);
  // What fifty years of them have put in him
  g.strokeStyle='#ffffff';g.lineWidth=2.4;g.beginPath();g.arc(112,132,13,0,7);g.stroke();for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.moveTo(112+13*Math.cos(a),132+13*Math.sin(a));g.lineTo(112+24*Math.cos(a),132+24*Math.sin(a));g.stroke()}note('SUBJECT K   CHEST AP')})
 cell('skull',()=>{film();haze(120,104,92,92,.6);g.strokeStyle='rgba(226,246,252,.85)';g.lineWidth=5;g.beginPath();g.ellipse(120,96,74,68,0,2.5,6.9);g.stroke();curve(178,110,190,150,168,172,6);curve(168,172,120,214,92,178,8);curve(92,178,80,150,72,140,6);g.fillStyle='rgba(4,12,18,.75)';g.beginPath();g.ellipse(170,112,17,15,0,0,7);g.fill();g.beginPath();g.ellipse(186,140,7,11,.3,0,7);g.fill();for(let i=0;i<9;i++){bone([[126+i*6,160],[126+i*6,170]],4.4,.9);bone([[126+i*6,174],[126+i*6,184]],4,.8)}for(let i=0;i<4;i++)bone([[86-i*3,182+i*17],[100-i*3,184+i*17]],12,.6);note('SKULL  LATERAL')})
 cell('arm',()=>{film();haze(128,128,60,130,.32);bone([[104,6],[112,96]],17);bone([[116,102],[104,196]],9);bone([[130,100],[134,196]],11);g.strokeStyle='#ffffff';g.fillStyle='#f4fdff';for(const y of [104,150,194]){g.lineWidth=4;g.beginPath();g.ellipse(122,y,24,7,0,0,7);g.stroke()}for(let i=0;i<7;i++){g.lineWidth=1.6;g.beginPath();g.moveTo(100+i*7,106);g.lineTo(104+i*5,192);g.stroke()}g.fillRect(108,122,28,16);for(let f=0;f<5;f++){const a=-1.0+f*.36;let x=108+f*8,y=204;for(let j=0;j<3;j++){const l=17-j*3,nx=x+Math.sin(a*.6)*l,ny=y+Math.cos(a*.5)*l;bone([[x,y],[nx,ny]],5.4-j,.95);x=nx+Math.sin(a*.6)*3;y=ny+3}}note('R ARM  /  IMPLANT 09')})
 cell('head',()=>{g.fillStyle='#03080b';g.fillRect(0,0,256,256);for(let k=0;k<9;k++){const x=44+k%3*84,y=44+Math.floor(k/3)*78,w=20+14*Math.sin((k+1.2)*.32);haze(x,y,w+7,w+10,.6);g.strokeStyle='rgba(230,248,252,.9)';g.lineWidth=2.6;g.beginPath();g.ellipse(x,y,w+3,w+7,0,0,7);g.stroke();for(let i=0;i<26;i++){const a=r()*6.28,q=Math.sqrt(r())*w*.9;g.strokeStyle=`rgba(${r()>.5?'235,250,255':'20,40,50'},.5)`;g.lineWidth=1.6;g.beginPath();g.arc(x+Math.cos(a)*q,y+Math.sin(a)*q*1.15,3+r()*4,a,a+2.4);g.stroke()}if(k===4||k===5){const q=g.createRadialGradient(x+6,y-4,0,x+6,y-4,14);q.addColorStop(0,'rgba(190,110,255,.95)');q.addColorStop(1,'rgba(150,70,255,0)');g.fillStyle=q;g.fillRect(x-14,y-24,40,40)}}note('AXIAL  T2')})
 cell('gel',()=>{const q=g.createLinearGradient(0,0,0,256);q.addColorStop(0,'#2a1140');q.addColorStop(1,'#12061f');g.fillStyle=q;g.fillRect(0,0,256,256);for(let l=0;l<9;l++){const x=16+l*26;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(x,14,18,6);for(let i=0;i<9;i++){const same=l>5,y=34+(same?[8,22,60,74,110,128,160,170,182][i]:r()*180),h=2+r()*5,b=.35+.65*r();g.fillStyle=`rgba(${same?'255,170,240':'214,120,255'},${b})`;g.shadowColor='#d070ff';g.shadowBlur=8;g.fillRect(x,y,18,h)}}g.shadowBlur=0;note('LOCUS K-61')})
 cell('cells',()=>{film('#04140f','#0c3a2c');for(let i=0;i<46;i++){const x=r()*256,y=r()*232,s=9+r()*15,q=g.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,'rgba(200,255,226,.55)');q.addColorStop(.3,'rgba(60,220,150,.30)');q.addColorStop(.85,'rgba(60,220,150,.16)');q.addColorStop(1,'rgba(160,255,210,.7)');g.fillStyle=q;g.beginPath();g.ellipse(x,y,s,s*(.7+.3*r()),r()*3,0,7);g.fill();g.fillStyle=i%6?'rgba(10,50,40,.8)':'rgba(190,90,255,.95)';g.beginPath();g.arc(x+2,y,s*.28,0,7);g.fill()}g.strokeStyle='#dfffee';g.lineWidth=2;g.beginPath();g.moveTo(190,226);g.lineTo(240,226);g.stroke();note('DIVIDING  /  20 µm')})
 cell('spine',()=>{film();haze(120,128,74,140,.3);for(let i=0;i<14;i++){const x=124+20*Math.sin(i*.42),y=16+i*17;bone([[x-9,y],[x+9,y]],13,.75);bone([[x+14,y+2],[x+34,y+10]],4,.5)}g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(let i=0;i<14;i++)g.lineTo(140+20*Math.sin(i*.42),16+i*17);g.stroke();for(let i=0;i<7;i++){g.beginPath();g.arc(140+20*Math.sin(i*.84),16+i*34,4.5,0,7);g.fillStyle='#fff';g.fill()}note('SPINE  /  7 PORTS')})
 cell('gene',()=>{film('#020a0f','#0a2b38');g.lineWidth=3;for(let i=0;i<34;i++){const y=14+i*6.6,a=i*.36,x=Math.sin(a)*56,q=Math.cos(a);g.strokeStyle=i>20&&i<27?'#ff9a4a':`rgba(${q>0?'150,240,255':'60,140,170'},.85)`;g.beginPath();g.moveTo(96-x,y);g.lineTo(96+x,y);g.stroke();for(const s of [-1,1]){g.fillStyle=s*q>0?'#e4fcff':'#4f9fb4';g.beginPath();g.arc(96+s*x,y,5,0,7);g.fill()}}g.fillStyle='#ff9a4a';g.font='400 40px Anton,Impact,sans-serif';g.fillText('61%',172,166);g.fillStyle='#9fe6f5';g.font="500 10px 'IBM Plex Mono',monospace";for(let i=0;i<9;i++)g.fillText(['ACTIVE','K-SEQ','XENO +','STABLE','4471-B','HOST OK','DRIFT 2','BIND 09','WAKING'][i],172,40+i*13)})
 sheet=new T.CanvasTexture(c);sheet.colorSpace=T.SRGBColorSpace;sheet.anisotropy=4;return sheet
}
// Back-lit films. list: [name, x, y, z, w, h, ry, rx]. One draw for the floor; a bright line crawls down each.
export function scans(root,updates,list){
 const geo=new T.PlaneGeometry(1,1),o=new T.Object3D(),m=new T.ShaderMaterial({uniforms:{map:{value:films()},t:{value:0}},polygonOffset:true,polygonOffsetFactor:-2,
  vertexShader:'attribute float cell;varying vec2 v,q;varying float s;void main(){q=uv;s=cell;v=(uv*.985+.0075+vec2(mod(cell,4.),1.-floor(cell/4.)))/vec2(4.,2.);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D map;uniform float t;varying vec2 v,q;varying float s;void main(){vec3 c=texture2D(map,v).rgb;float y=fract(q.y+t*.11+s*.37);c*=1.02+.30*exp(-y*34.);float e=min(min(q.x,1.-q.x),min(q.y,1.-q.y));c=mix(vec3(.75,.92,1.)*.9,c*1.25+.02,smoothstep(.0,.022,e));gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  }`}),mesh=new T.InstancedMesh(geo,m,list.length)
 geo.setAttribute('cell',new T.InstancedBufferAttribute(new Float32Array(list.map(l=>FILMS.indexOf(l[0]))),1))
 list.forEach(([,x,y,z,w,h,ry=0,rx=0],i)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,0,'YXZ');o.scale.set(w,h,1);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)})
 mesh.frustumCulled=false;root.add(mesh);updates.push(t=>{m.uniforms.t.value=t})
}
