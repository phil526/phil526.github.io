import * as T from 'three'
import {V,glow} from './city'
import {kit,steel,ink,STEEL,RAW,PAINT,TILE,CORRUGATED,PLATE,SLAB,PANELS,DECK} from './kit'
import {plot,cell,front,door,finish,steps,crate} from './facility'
import {residents} from './people'
import {relay} from './grid'
import {floorVault} from './vaults'
import {pictures,cloths,rays,koi} from './dressing'

// Level three, the dry part of it: the market that people who were left below have made in the old
// goods bay, and the station over it that the night train goes through without stopping.
const seeded=n=>()=>(n=(n*16807)%2147483647)/2147483647
const WARM=0xff9a48,PAPER=0xffd9a0
// Round things: paper lanterns, pots, bowls, fruit. Two shapes, lit or not, drawn all at once.
const ball=new T.SphereGeometry(.5,14,10),drum=new T.CylinderGeometry(.5,.5,1,18)
function rounds(root){
 const kinds={ball:[ball,new T.MeshStandardMaterial({roughness:.6}),[]],drum:[drum,new T.MeshStandardMaterial({roughness:.38,metalness:.35}),[]],glow:[ball,new T.MeshBasicMaterial(),[]]},o=new T.Object3D(),c=new T.Color()
 return {add(kind,x,y,z,w,h,d,color){o.position.set(x,y,z);o.scale.set(w,h,d);o.updateMatrix();kinds[kind][2].push([o.matrix.clone(),color])},
 finish(){for(const [g,m,list] of Object.values(kinds)){if(!list.length)continue;const q=new T.InstancedMesh(g,m,list.length);list.forEach(([a,b],i)=>{q.setMatrixAt(i,a);q.setColorAt(i,c.set(b))});q.frustumCulled=false;root.add(q)}}}
}
function doorsReset(l){for(const d of l.doors)d.reset()}
// A paper lantern on its wire
function lantern(s,x,y,z,c=WARM,size=.28,halo=true){const {block,lamp}=s.k;s.round.add('glow',x,y,z,size*1.12,size*1.3,size*1.12,c);for(const q of [-.3,0,.3])s.round.add('drum',x,y+q*size,z,size*(q?.93:1.14),.008,size*(q?.93:1.14),0x3a1c0c);block(x,y+size*.62,z,size*.5,.03,size*.5,ink);block(x,y-size*.62,z,size*.5,.03,size*.5,ink);if(halo)glow(s.root,x,y,z,size*7,size*6,c).material.opacity=.26}
// ---------------------------------------------------------------- 14: the lower market
export function buildMarket(n,f,helpers){
 const A={z0:0,z1:-15,w:9.6,h:4.2,tubes:[0],tone:[1,.70,.40],k:.42},B={z0:-15,z1:-62,w:36,h:11,tubes:[-9,9],tone:[1,.66,.38],k:.30},C={z0:-62,z1:-80,w:6,h:4.6,tubes:[0],tone:[.70,.92,1],k:.5,climb:[1,5]}
 // Where the stalls are lit from. The walls behind them glow with it.
 const fires=[[-11,2.4,-22],[11,2.4,-24],[-11,2.4,-33],[0,2.6,-32.2],[11,2.4,-36],[-11,2.4,-46],[11,2.4,-49],[0,2.6,-54]]
 const s=plot(f,[A,B,C],{dim:.60,skins:true,fog:0x1c1510,density:.013,sky:0xffd8ac,ground:0x3a2c20,
 lights:[[0,3,-6,0xffb060,30,14],...fires.map(([x,y,z],i)=>[x*.8,y+.9,z,[0xff9a4a,0xffc070,0xff8a50][i%3],44,17]),[0,4,-66,0x9fd8ff,26,14]],
 more:'float wetAt(vec3 p){return smoothstep(.56,.70,texture2D(cloud,p.xz*.045+.2).r)*.8;}',
 extra:`if(p.z<-15.&&p.z>-62.){${fires.map(([x,y,z])=>`{vec3 d=vec3(${x.toFixed(1)},${y.toFixed(1)},${z.toFixed(1)})-p;float r=length(d);e+=vec3(1.,.52,.20)*(max(0.,dot(n,d/r))*.9+.22)*5.2/(r*r+5.);}`).join('')}e*=mix(1.,.45,smoothstep(4.5,10.,p.y));}`})
 s.sign=helpers.sign;s.round=rounds(s.root);const {k,root,round}=s,{block,lamp,wall,cover,shade,sticker}=k,r=seeded(77),put=s.stock.put
 cell(s,{...A,rough:true,ground:SLAB,lamp:0x3a2414,paint:{wall:0x9c8f80,floor:0xa09a90,roof:0x544c44}})
 cell(s,{...B,rough:true,ground:SLAB,sides:PANELS,roof:DECK,lamp:0x241a12,bare:[-1,1],paint:{wall:0x8f8a80,floor:0xa8a098,roof:0x6a625a}})
 cell(s,{...C,rough:true,lamp:0xcfeaff,paint:{wall:0x8d9296,floor:0x7f8488}});steps(k,-62,-80,5.6,5,30)
 block(0,2.1,.1,9.8,4.2,.3,0x8c8276,{coat:RAW});wall(-5,5,0,5,0,.4);block(0,1.5,-.08,4.2,3,.1,0x2a2420,{coat:PLATE});s.sign(0,3.3,-.1,3.4,.5,'旧搬入口  THE OLD GOODS BAY',0xffb060,Math.PI)
 // ---- the way in: washing, sandbags, somebody's bicycle, pictures the children drew
 for(const [x,z,w] of [[-3,-5.4,2.4],[3,-9.6,2.4]]){for(let j=0;j<3;j++)for(let i=0;i<4-j;i++)block(x-w/2+.35+i*.6+j*.3,.16+j*.28,z,.58,.27,.5,[0x8a7a5c,0x7a6b50][(i+j)%2],{coat:RAW,ry:(r()-.5)*.2});wall(x-w/2,x+w/2,0,.95,z-.3,z+.3);shade(x,z,w,.8)}
 for(let i=0;i<9;i++){const z=-2.4-i*1.35;lantern(s,(i%2?1.6:-1.6),3.3+.12*Math.sin(i*2),z,i%3?WARM:PAPER,.24,i%2===0);block(0,3.62,z,9.4,.015,.015,ink)}
 for(let i=0;i<7;i++){const z=-3+-i*1.5;block(i%2?-3.4:3.5,2.7,z,.03,.8+.3*r(),.7,[0x6f8a96,0xa8523c,0xc8b48a,0x4f6a5c][i%4],{coat:RAW,rz:(r()-.5)*.1})}
 for(const e of [-1,1])for(let i=0;i<5;i++)sticker(['notes','poster1','poster2','notes'][i%4],e*4.78,1.5+.3*(i%2),-3.4-i*2.1,.8,.9,-e*Math.PI/2)
 put('jerry_can',-4.2,-7.2,.4);put('jerry_can',-4.2,-7.6,-.1);put('cardboard_box',4.1,-3.2,.2);put('plastic_tote',4.2,-6.6,Math.PI/2);put('oil_drum',-4.2,-11.8);put('wooden_crate',4.1,-13,.1,0,.9)
 front(s,-15,18.2,11,{w:4.2,h:3.4,color:0x857d72,label:'横丁  THE LOWER MARKET',tone:0xffb060,rough:true})
 // ---- the hall. Shacks stacked against both walls, two high, each somebody's home.
 const SHOPS=[[1,-1,'bar',4.7,2.2,1.55,1.15],[4,-1,'drinks',4.6,1.95,1.25,1.25],[6,1,'bar',4.7,2.2,1.55,1.1],[2,1,'arms',2.5,1.8,1.6,1.1],[0,1,'drinks',4.6,1.95,1.25,1.25],[6,-1,'bodies',3.0,1.85,1.5,1.0],[3,1,'shop',4.8,1.75,1.45,.95]]
 const TIN=[0x8a5a48,0x5c7c86,0x7f8a6a,0x9a7a4a,0x6a6f78]
 for(const e of [-1,1])for(let i=0;i<8;i++){const z=-18.6-i*5.55;for(let j=0;j<2;j++){
  const w=2.6-j*.3+r()*.4,x=e*(17.8-w/2),y=j*3.15+(j?.15:0),h=3+r()*.2,c=TIN[Math.floor(r()*5)],l=5.1-r()*.5,face=x-e*(w/2+.02);block(x,y+h/2,z,w,h,l,c,{coat:CORRUGATED});block(x-e*.2,y+h+.06,z,w+.7,.1,l+.2,0x54504a,{coat:CORRUGATED,rz:e*.06})
  // A window with somebody's lamp behind it, a door, a blanket for a curtain
  if(!j&&SHOPS.some(o=>o[0]===i&&o[1]===e)){r();r();r();r();continue}
  const lit=r()<.7,wc=[0xffb868,0xffd9a0,0xff8a4a,0x9fd8c8][Math.floor(r()*4)];block(face,y+1.75,z-1.1,.06,1.1,1.3,0x3a2e24,{coat:RAW});if(lit)lamp(face-e*.03,y+1.75,z-1.1,.02,.92,1.12,new T.Color(wc).multiplyScalar(.62).getHex());block(face-e*.05,y+1.75,z-1.1,.03,1.0,.05,0x2a2018);block(face-e*.05,y+1.75,z-1.1,.03,.05,1.2,0x2a2018)
  block(face-e*.02,y+1.05,z+.9,.08,2.1,.95,0x4a3a2c,{coat:RAW});if(r()<.5)block(face-e*.08,y+1.3,z+.9,.03,1.6,1.0,[0xa8523c,0x4f6a7c,0xc8b48a][Math.floor(r()*3)],{coat:RAW})
  if(j){block(face-e*.45,y-.02,z,.95,.08,l,0x4f4a42,{coat:STEEL});for(let q=0;q<5;q++)block(face-e*.88,y+.5,z-l/2+.2+q*(l-.4)/4,.04,1,.04,steel);block(face-e*.88,y+1,z,.05,.05,l,steel);if(i%3===1)for(let q=0;q<9;q++)block(face-e*1.0,.34*q+.2,z+l/2-.3,.06,.05,.6,steel)}
  if(r()<.5)lantern(s,face-e*.5,y+2.6,z+.3,r()<.7?WARM:PAPER,.26)
  else if(r()<.6)s.sign(face-e*.06,y+2.7,z+.9,1.5,.34,['床屋  BARBER','修理  REPAIRS','薬  MEDICINE','酒  SAKE','歯  TEETH','電池  CELLS'][Math.floor(r()*6)],[0xffb060,0xff6a4a,0x7fe0d0][Math.floor(r()*3)],-e*Math.PI/2)}
  wall(e*14.9,e*18.2,0,8,z-2.8,z+2.8)}
 // Wires, washing and lanterns from side to side
 for(let i=0;i<11;i++){const z=-18-i*4,y=6.3+.5*Math.sin(i*1.7);for(let q=0;q<12;q++){const a=-14+q*2.55,yy=y-1.3*Math.sin(Math.PI*(q+.5)/12);block(a,yy,z,2.6,.02,.02,ink,{rz:.24*-Math.cos(Math.PI*(q+.5)/12)});if((q+i)%3===0)lantern(s,a,yy-.3,z,(q+i)%2?WARM:PAPER,.30,q%2===0);else if((q*i)%5===2)block(a,yy-.5,z,.8,.9,.02,[0xa8523c,0x6f8a96,0xc8b48a,0x54705a][(q+i)%4],{coat:RAW,ry:.1})}}
 // Stalls: a counter, four posts, an awning, what they sell
 const GOODS=[[0xb84a2a,0xd88a3a,0x7a9a3a],[0xc8c0a8,0x8a7a5a,0x5a4a3a],[0x4a7a8a,0x9ab4b8,0x2a4a5a],[0x9a3a4a,0xc87a5a,0xe0c080]]
 const stall=(x,z,w,d,i,label,tone=0xffb060)=>{cover(x,z,w,d,.95,0x5a4636,{coat:RAW});block(x,.98,z,w+.14,.06,d+.14,0x7a6248,{coat:RAW});for(const a of [-1,1])for(const b of [-1,1])block(x+a*(w/2),1.45,z+b*(d/2),.07,2.9,.07,0x3a2c20,{coat:RAW});const c=[0xa8402c,0x3f6a72,0xb8863a,0x5a6a48][i%4];for(let q=0;q<6;q++)block(x-w/2-.2+(q+.5)*(w+.4)/6,2.82,z,(w+.4)/6-.02,.05,d+1.1,q%2?c:0xc8bda4,{coat:RAW,rx:.12});for(let q=0;q<Math.round(w*4);q++){const g=GOODS[i%4][Math.floor(r()*3)],h=.10+r()*.22;if(i%4===0||i%4===3)for(let a=0;a<5;a++){const e=.10+r()*.05;round.add('ball',x-w/2+.2+r()*(w-.4),1.01+e*.45,z-d/2+.2+r()*(d-.4),e,e,e,g)}else block(x-w/2+.2+r()*(w-.4),1.01+h/2,z-d/2+.2+r()*(d-.4),.14+r()*.2,h,.14+r()*.18,g,{coat:RAW,ry:r()*3})}lantern(s,x-w/2+.2,2.4,z+d/2+.2,WARM,.26);lantern(s,x+w/2-.2,2.4,z+d/2+.2,PAPER,.26,false);if(label)s.sign(x,2.55,z+d/2+.62,Math.min(2.2,w),.42,label,tone)}
 stall(-7.6,-23,3,1.5,0,'野菜  GREENS');stall(7.4,-24.5,3,1.5,1,'部品  PARTS',0x7fe0d0);stall(-7.8,-33.5,3,1.5,2,'魚  FISH');stall(7.8,-41,3,1.5,3,'薬草  HERBS');stall(-7.4,-46.5,3,1.5,1,'電池  CELLS',0x7fe0d0);stall(7.2,-52.5,3,1.5,0,'茶  TEA')
 // Hana's counter, right in the middle, where the way through has to go round it
 {const x=0,z=-34;for(const [a,b,w,d] of [[0,1.6,5,.8],[-2.3,0,.6,2.6],[2.3,0,.6,2.6]]){cover(x+a,z+b,w,d,1.05,0x6a3f2a,{coat:RAW});block(x+a,1.08,z+b,w+.12,.07,d+.14,0x9a6a42,{coat:RAW})}for(const a of [-2.5,2.5])for(const b of [-1.4,2])block(a,1.6,z+b,.12,3.2,.12,0x4a2e1e,{coat:RAW});block(0,3.25,z+.4,6,.12,4.6,0x3a2418,{coat:RAW});block(0,3.42,z+.4,4.6,.24,3.4,0x4a2e1e,{coat:RAW})
 for(let i=0;i<7;i++)block(-2.1+i*.7,2.85,z+2.5,.62,.62,.03,0x8a2a20,{coat:RAW,rx:(i%2-.5)*.06});for(const a of [-2.8,2.8])lantern(s,a,2.5,z+2.7,0xff6a3a,.42);s.sign(0,3.85,z+2.5,4.6,.8,'ラーメン  HANA',0xffa050)
 for(const a of [-1.55,1.3]){round.add('drum',a,1.30,z+1.52,.50,.42,.50,0x6f7a7e);round.add('drum',a,1.5,z+1.52,.54,.03,.54,0x9aa4a8);round.add('glow',a,1.515,z+1.52,.44,.02,.44,0xffb070);for(const e of [-1,1])block(a+e*.3,1.4,z+1.52,.1,.03,.16,ink,{coat:STEEL});glow(root,a,1.75,z+1.5,.8,.9,0xffd0a0).material.opacity=.16}for(let i=0;i<5;i++){round.add('ball',-1.9+i*.95,1.18,z+1.88,.24,.20,.24,0xe8e0d0);round.add('drum',-1.9+i*.95,1.25,z+1.88,.215,.08,.215,0xd8c4a0);round.add('glow',-1.9+i*.95,1.292,z+1.88,.18,.006,.18,0x8a4a1c);for(const e of [-.02,.02])block(-1.9+i*.95+e,1.31,z+1.88,.012,.012,.34,0x3a2214,{coat:RAW,ry:.5})}for(let i=0;i<4;i++){round.add('drum',-1.8+i*1.2,.34,z+2.75,.07,.68,.07,0x4a5359);round.add('drum',-1.8+i*1.2,.02,z+2.75,.38,.04,.38,0x4a5359);round.add('drum',-1.8+i*1.2,.70,z+2.75,.42,.08,.42,0x8a2a20)}wall(-2.2,2.2,0,.7,z+2.55,z+2.95)
 // Her father's picture, with a candle
 block(-2.3,1.42,z-.4,.05,.5,.4,0x241a12,{coat:RAW,rz:-.12});sticker('poster2',-2.265,1.42,z-.4,.34,.42,Math.PI/2);lamp(-2.2,1.2,z-.02,.05,.14,.05,0xffd9a0)}
 // Plants under violet lamps; the water they catch from the lid; a fire in a drum
 for(const [x,z] of [[-2.6,-49.5],[2.6,-49.5]]){cover(x,z,1,4.6,.7,0x5c6a6a,{coat:PLATE});for(let i=0;i<16;i++){const a=x-.28+(i%2)*.56,b=z-2.05+i*.273;for(let j=0;j<6;j++)block(a+(r()-.5)*.24,.84+r()*.14,b+(r()-.5)*.2,.05+r()*.05,.2+r()*.24,.012,[0x3f7a3a,0x2f5f34,0x6a9a4a][(i+j)%3],{coat:RAW,ry:j*1.05+r(),rx:.35+r()*.5});if(i%3===0)round.add('ball',a,.86,b+.1,.07,.07,.07,0xc8402a)};block(x,2.3,z,.14,.08,4.6,steel);lamp(x,2.24,z,.10,.03,4.4,0xc070ff);for(const b of [-1,1])block(x,1.5,z+b*2.2,.05,1.7,.05,steel)}
 for(const [x,z] of [[-3.8,-20.2],[4.2,-31]]){put('oil_drum',x,z);lamp(x,.9,z,.4,.05,.4,0xff7a20);glow(root,x,1.15,z,1.7,1.7,0xff7a28).material.opacity=.5}
 for(const a of [['wooden_crate',-12.8,-27.6,.2],['wooden_crate',-12.6,-27.5,.5,1.01,.8],['cardboard_box',-12.6,-29,.1],['cable_reel',12.4,-30.4,.4],['oil_drum',12.8,-44],['oil_drum',12.2,-44.7,1],['plastic_tote',-12.4,-40.2,1.5],['plastic_tote',-12.4,-40.2,1.4,.25],['hand_truck',12.6,-19.6,-1.2],['wheelchair',-12.4,-51.8,1.2],['tool_chest',12.8,-33.6,-Math.PI/2],['step_ladder',-12.6,-56,1.3],['storage_rack',10,-61,Math.PI],['cardboard_box',9.3,-61,Math.PI,.64,.9],['plastic_tote',10.4,-61,Math.PI,1.22],['jerry_can',10.6,-61,Math.PI,.05],['wooden_crate',-9.6,-59.6,.1],['wooden_crate',-8.4,-59.8,.4],['gas_cylinder',4.6,-20.6,.3]])put(...a)
 // ---- what fifty years of living here have added. Shops cut into the lower shacks, cloth hung from wall to wall
 // against the drips, somewhere to sit and eat, and the old advertisement nobody could switch off.
 const show=pictures(root),cloth=cloths(root),L=(i,e)=>[e*14.74,-18.6-i*5.55,-e*Math.PI/2]
 for(const [i,e,name,w,h,y,b] of SHOPS){const [x,z,ry]=L(i,e);block(x-e*.05,y,z,.16,h+.2,w+.2,0x2a2018,{coat:RAW});show.add(name,x-e*.15,y,z,w,h,ry,b);block(x-e*.55,y+h/2+.22,z,1.0,.05,w+.4,0x6a4a34,{coat:CORRUGATED,rz:-e*.16});if(name==='bar'){block(x-e*.7,.92,z,.5,.06,w-.3,0x7a4a2c,{coat:RAW});cover(x-e*.7,z,.34,w-.5,.9,0x4a2e1e,{coat:RAW});for(let q=0;q<4;q++){round.add('drum',x-e*1.45,.30,z-1.5+q,.07,.6,.07,0x4a5359);round.add('drum',x-e*1.45,.62,z-1.5+q,.40,.08,.40,0x8a2a20)}}}
 // Upright signs that stick out over the way, both sides of them painted
 for(const [i,e,name,y,w,h] of [[0,-1,'ramen',5.1,.9,3.0],[2,-1,'gyoza',4.9,.95,2.7],[3,-1,'konbini',5.0,1.0,1.3],[5,-1,'menu',4.8,1.0,2.8],[7,-1,'clinic',5.2,1.0,1.5],[1,1,'gyoza',5.0,.95,2.7],[2,1,'clinic',5.4,1.0,1.5],[4,1,'ramen',5.1,.9,3.0],[5,1,'atm',4.8,.9,1.5],[7,1,'menu',4.9,1.0,2.8]]){const x=e*13.7,z=-18.6-i*5.55+2.3;block(x,y,z,w+.12,h+.12,.14,0x1c1612,{coat:STEEL});for(const f_ of [0,Math.PI])show.add(name,x,y,z+(f_?-1:1)*.08,w,h,f_,1.5);for(const a of [-.35,.35])block(x+e*.9,y+a*h,z,1.1,.05,.05,steel)}
 show.add('girl',-4.76,2.0,-4.2,1.2,2.3,Math.PI/2,1.1);show.add('city',4.76,2.0,-7.4,1.2,2.3,-Math.PI/2,1.1);for(const e of [-1,1]){show.add('girl',e*8.6,2.3,-61.74,1.3,2.5,0,1);show.add('city',e*7.0,2.3,-61.74,1.3,2.5,0,1)}
 {const C=[0x7a2f22,0x2f5560,0x8a6a34,0x4a5a3a,0x6a4a5c,0x9a8a6a];let q=0;for(const [a,b,w,g] of [[[-14.6,6.1,-21],[-6.4,4.2,-22.4],3.4,.7],[[14.6,6.2,-25],[5.6,4.3,-24.2],3.2,.6],[[-14.6,6,-33],[-6.2,4.4,-33.4],3.6,.7],[[14.6,6.2,-40.4],[6,4.3,-41],3.4,.7],[[-14.6,6.1,-46],[-5.8,4.2,-46.4],3.4,.6],[[14.6,6,-52],[5.6,4.3,-52.4],3.2,.6],[[-7,7.4,-18.4],[7,7.2,-19.6],2.4,1.3],[[-9,8,-27.2],[-1,7.6,-29.4],2.8,.9],[[9,8.1,-45.4],[-1,7.8,-47.6],3,1.2],[[-10,7.9,-55.4],[4,7.6,-56.4],2.8,1.3]]){cloth.add(a,b,w,g,C[q%6],{stripe:q%3===1?.45:0,seed:q+3});q++}
  for(const [x,z,w,l,c] of [[-7.6,-28.6,3.4,2.6,0x6a2a22],[7.6,-34.6,3.2,2.6,0x2f4a52],[-7.4,-40.4,3.4,2.8,0x7a5a2c],[7.4,-47,3.2,2.4,0x54303c],[0,-24.4,2.2,4.6,0x5a2c22],[0,-44.4,2.2,4.2,0x35503f]]){block(x,.012,z,w,.02,l,c,{coat:RAW});for(const a of [-1,1]){block(x+a*(w/2-.12),.024,z,.08,.006,l-.2,0xc8a868,{coat:RAW});block(x,.024,z+a*(l/2-.12),w-.2,.006,.08,0xc8a868,{coat:RAW})}}}
 // Low tables with a lamp, bowls and cushions
 for(const [x,z] of [[-7.6,-28.6],[7.6,-34.6],[-7.4,-40.4],[7.4,-47]]){cover(x,z,1.5,.9,.42,0x5a3a26,{coat:RAW});block(x,.45,z,1.6,.05,1.0,0x8a5c3a,{coat:RAW});for(const [a,b,c] of [[-1.15,0,0xa8523c],[1.15,0,0x4f6a7c],[-.4,.85,0xc8a05a],[.45,-.85,0x6a7a4a]])block(x+a,.07,z+b,.52,.12,.5,c,{coat:RAW,ry:a+b});for(const [a,b] of [[-.45,.18],[.4,-.2],[.1,.24]]){round.add('drum',x+a,.51,z+b,.17,.07,.17,0xd8c4a0);round.add('glow',x+a,.546,z+b,.14,.006,.14,0x8a4a1c)}round.add('glow',x-.05,.60,z-.05,.13,.22,.13,0xffb868);glow(root,x,.72,z,1.5,1.2,WARM).material.opacity=.22}
 // Pipes, cables and a fan or two along the shacks, where the wires come down
 for(const e of [-1,1])for(let i=0;i<7;i++){const z=-21.4-i*5.55;for(const [a,c] of [[0,0x7f8b90],[.12,0x9a3324],[.2,ink]])block(e*(15.4-a),3.6,z+a,.07,7.2,.07,c,{coat:STEEL});block(e*15.2,2.0+(i%3)*.5,z,.24,.5,.36,0x59646b,{coat:STEEL});lamp(e*15.07,2.1+(i%3)*.5,z+.08,.02,.05,.05,i%2?0x5dffb0:0xff4a2a)}
 // Daylight they have never seen comes down two shafts from the city, with whatever drips through it
 rays(root,k.updates,[[-4.2,10.8,-38.6,2.6,10.6,0x9fd0ff,.16],[5.4,10.8,-57.4,2.4,10.6,0x9fd0ff,.14],[-10.4,10.8,-24.6,1.8,9.4,0xffc890,.10]])
 koi(root,k.updates,0,7.0,-34.4,13,5.8);show.finish();cloth.finish()
 let puffs=0;k.updates.push(t=>{if(t<puffs)return;puffs=t+.16;const q=[[-1.55,1.7,-32.4],[1.3,1.7,-32.4],[-14.0,1.4,-24.2],[14,1.4,-51.9],[-7.6,1.2,-33.5]][Math.floor(Math.random()*5)];s.fog.puff(q[0],q[1],q[2],{vy:.75,life:2.2,size:.95,color:0x9a7a5c,wide:.12})})
 // ---- the way up, shut with a gate of their own making
 front(s,-62,18.2,11,{w:4,h:3.4,color:0x857d72,label:'旧新宿駅  OLD STATION ▲',tone:0x9fd8ff,rough:true});const gate=door(s,0,-62,4,3.4,{locked:true,color:0x8a6a4a})
 s.beacons.push([-9,6,-61.7,0,1.5],[9,6,-61.7,0,1.5],[-9,6,-15.3,Math.PI,1.5],[9,6,-15.3,Math.PI,1.5])
 const H=(x,z)=>[x,z],folk=residents(root,[
  {id:'boy',who:'student',size:.80,x:.4,z:-11.4,look:.1,clip:'lean',hide:H(2.2,-36)},
  {id:'hana',who:'grandma',y:.16,x:-.1,z:-33.1,look:0,clip:'idle',hide:H(-.8,-34.6)},
  {who:'vendor',x:1.3,z:-33.6,look:.1,clip:'cook',hide:H(1.4,-35)},
  {who:'chromearm',x:-6.2,z:-25,look:Math.PI+.2,clip:'talk',hide:H(-12.8,-30.8)},{who:'grandma',x:-7.8,z:-21.4,look:Math.PI,clip:'listen',hide:H(-12.9,-24)},
  {who:'netrunner',x:6.6,z:-26.1,look:Math.PI,clip:'phone',hide:H(12.6,-26)},{who:'bruiser',x:12.2,z:-22.6,look:-1.2,clip:'smoke',hide:H(13.6,-21.4)},
  {who:'courier',x:3.6,z:-41.6,look:2,clip:'idle',beat:[[3.6,-44],[-4.4,-44],[-4.6,-27.4],[4.4,-28.2]],hide:H(4.2,-57.4)},
  {who:'officeworker',x:-7.2,z:-35.2,look:0,clip:'talk',hide:H(-13,-35)},{who:'clubber',x:8.4,z:-42.8,look:0,clip:'listen',hide:H(13,-42)},
  {who:'visor',x:-6.4,z:-48,look:0,clip:'lookUp',hide:H(-13,-48)},{who:'chromearm',x:3.2,z:-54.8,look:1.4,clip:'lean',hide:H(5.4,-58.6)}])
 round.finish()
 const l=finish(s,f,n,{ceiling:11,hall:13,climb:[-62,-80,5],start:{'':[0,-2,0],gate:[0,-56,0]},leave:-79,to:n+1,shine:[35,46,.45,0,-38.5],rainTime:helpers.rainTime,sight:44,extra:{gates:{gate},folk,cabinets:f.vaults.map(([x,z])=>floorVault(k,x,z))}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);folk.reset()}
 return l
}
// ---------------------------------------------------------------- the night train
// One carriage of it, 18.6 m long, standing on the rails at x with its middle at z. Black armour, a slit
// of red light, his name. nose: the engine, with the plough at its far end.
export const CAR=19.4
export function carriage(k,x,z,{nose=false,side=1,doors=[]}={}){
 const {block,lamp}=k,L=CAR-.8,A=0x1b2126,B=0x2c343a,C=0x3b454c,P={coat:PLATE},S={coat:STEEL}
 block(x,1.95,z,3.2,2.9,L,A,P);block(x,.42,z,2.9,.35,L-.4,ink,S);block(x,3.52,z,2.7,.3,L-.2,B,P);block(x,3.74,z,1.7,.18,L-1.2,ink,S)
 for(const e of [-1,1]){const X=x+e*1.6
  block(X+e*.05,.98,z,.12,.9,L-.1,B,P);block(X-e*.13,3.36,z,.34,.34,L,B,{...P,rz:e*.78});lamp(X+e*.075,1.50,z,.02,.035,L-.5,0xff2418);lamp(X+e*.02,2.62,z,.02,.10,L-3.4,0x7a1810)
  for(let i=0;i<9;i++){const q=z-L/2+1+i*(L-2)/8;block(X+e*.07,2.12,q,.10,2.2,.22,C,S);block(X+e*.10,.98,q,.10,.94,.30,C,S);for(const y of [.62,1.32,3.0])block(X+e*.155,y,q,.02,.05,.05,0x8b969c,S)}
  for(const d of doors){block(X+e*.06,1.66,z+d,.16,2.3,1.9,0x434f57,P);for(const b of [-1,1]){block(X+e*.11,1.66,z+d+b*1.0,.2,2.44,.14,0xb8862a,S)}block(X+e*.11,2.88,z+d,.2,.14,2.14,0xb8862a,S);lamp(X+e*.16,2.98,z+d,.03,.05,1.3,0xff4a30);block(X+e*.15,1.66,z+d,.02,2.2,.04,ink,S)}
  for(const q of [-6.4,-4.4,4.4,6.4]){block(x+e*1.05,.36,z+q,.24,.72,.72,0x4a5359,S);block(x+e*1.05,.36,z+q,.24,.72,.72,0x4a5359,{...S,rx:.785});block(x+e*1.2,.36,z+q,.1,.24,.24,0x8b969c,S)}for(const q of [-5.4,5.4])block(x+e*1.28,.52,z+q,.16,.34,3.2,C,S)
 }
 for(const q of [-5.6,-1.8,2.2,6]){block(x,3.96,z+q,1.2,.34,1.7,C,S);for(let i=0;i<5;i++)block(x,4.14,z+q-.6+i*.3,1.1,.05,.08,ink,S)}
 for(const e of [-1,1])block(x,1.5,z+e*(L/2+.3),1.7,2.4,.7,ink,{coat:RAW})
 if(nose){const n=z-L/2;for(let i=0;i<6;i++)block(x,1.6,n-.45-i*.5,3.2-i*.34,2.9-i*.42,.52,i%2?B:A,P);for(const e of [-1,1]){block(x+e*.86,.72,n-1.9,.24,1.1,3.4,0xb8862a,{...P,ry:e*.42});for(const y of [1.7,2.2]){lamp(x+e*(.95-(y-1.7)*.3),y,n-1.5-(y>2?-.5:0),.42,.16,.5,0xf4fbff)}}block(x,.5,n-3.3,.4,.8,.4,C,S)}
}
// ---------------------------------------------------------------- 15: old Shinjuku station
const TRACK=-6.95,FROM=170
export function buildStation(n,f,helpers){
 const A={z0:0,z1:-28,w:36,h:5.2,tubes:[-10,0,10],tone:[.72,.92,.95],k:.30},B={z0:-28,z1:-104,x:4,w:20,h:9,tubes:[-3,5],tone:[.70,.90,1],k:.30}
 const drums=[[-8,-6],[9,-24]],s=plot(f,[A,B],{dim:.58,skins:true,fog:0x10181c,density:.014,sky:0xd2f0ff,ground:0x283036,
 lights:[[-8,2.2,-6,0xff8a40,40,14],[0,3.8,-14,0xcfeaff,30,15],[8,3.4,-24,0xff9a58,36,14],[-4,4.4,-40,0x9fdcff,44,18],[6,4.4,-56,0xff6a48,40,17],[-3,4.4,-72,0x9fdcff,44,18],[3,4.4,-92,0xff5a3c,44,18]],
 more:'float wetAt(vec3 p){return smoothstep(.50,.66,texture2D(cloud,p.xz*.05+.6).r)*.9;}',
 extra:drums.map(([x,z])=>`{vec3 d=vec3(${x.toFixed(1)},1.3,${z.toFixed(1)})-p;float r=length(d);e+=vec3(1.,.46,.16)*(max(0.,dot(n,d/r))*.9+.2)*4.6/(r*r+4.);}`).join('')+
 // Somebody left the lamps over the ends on; between them it goes dark and comes back
 'e*=mix(1.,.62+.38*sin(p.z*.31),.7);if(p.x<-6.5&&p.z<-28.)e*=.55;'})
 s.sign=helpers.sign;const {k,root}=s,{block,lamp,wall,cover,shade,sticker}=k,r=seeded(153),put=s.stock.put
 cell(s,{...A,rough:true,clinic:true,lamp:0x8fb0b8,ground:SLAB,paint:{wall:0x9aa4a4,tile:0xaab8b0,floor:0x8f9698,roof:0x4e575b,band:0x9a5a24}})
 cell(s,{...B,rough:true,ground:SLAB,roof:DECK,lamp:0x8fb0b8,bare:[-1],gaps:{[-1]:[[-66,75.8,9]]},paint:{wall:0x8a9496,floor:0x8f9698,roof:0x5a6468,dado:0x4f6a6c}})
 s.areas[s.areas.length-1][0]=-4.5
 block(0,2.6,.1,36.4,5.2,.3,0x7f888a,{coat:RAW});wall(-18,18,0,6,0,.4);block(0,1.6,-.08,3.4,3.2,.1,0x2a2f33,{coat:PLATE});s.sign(0,3.5,-.1,3,.5,'闇市  THE LOWER MARKET',0xffb060,Math.PI)
 // ---- the hall: ticket gates with the shutters torn out, columns, what fifty years did
 for(let i=-6;i<=6;i++){const x=i*2.5,z=-13;if(Math.abs(i)===4){for(const q of [-.55,.2,.9])block(x,.6+q*.5,z+q,2.2,.7,.6,0x6f7679,{coat:RAW,ry:q,rx:q*.4});wall(x-1.2,x+1.2,0,1.3,z-1,z+1.3);continue}cover(x,z,.42,2.0,1.02,0x8d989c,{coat:STEEL});block(x,1.04,z,.46,.06,2.04,0x5a666c,{coat:STEEL});for(const e of [-1,1])lamp(x,1.08,z+e*.7,.2,.02,.16,(i*3+e)%4===0?0x5dffb0:0x5a1a12);block(x,.62,z+1.01,.3,.5,.02,ink);sticker('arrow',x,.62,z+1.03,.26,.26);if(r()<.5)block(x+.55,.75,z,.7,.55,.04,0x9a3a2a,{coat:PAINT,ry:.4})}
 for(const x of [-12.5,-5,5,12.5])for(const z of [-7.4,-20.4]){const c=0xa9b6ae;cover(x,z,1.1,1.1,5.2,c,{coat:TILE});block(x,.2,z,1.24,.4,1.24,0x59646b,{coat:STEEL});block(x,2.4,z,1.16,.08,1.16,0x9a5a24,{coat:STEEL});for(const f_ of [0,Math.PI])sticker(['poster1','notice','poster2','keep'][Math.floor(r()*4)],x,1.55,z+(f_?-1:1)*.565,.76,.96,f_)}
 // The board that still thinks it is that night. One line of it is alive.
 block(0,4.15,-16.6,9,1.7,.3,0x14191c,{coat:STEEL});for(const e of [-1,1])block(e*3.6,5,-16.6,.1,.6,.1,steel);s.sign(0,4.62,-16.42,8.4,.42,'発車案内  DEPARTURES  2099',0x6f8a90);s.sign(0,4.12,-16.42,8.4,.42,'10番線  00:00  御影 MIKAGE  //  通過 DOES NOT STOP',0xff5a3a);s.sign(0,3.66,-16.42,8.4,.30,'―  ―  ―  運休 NO SERVICE  ―  ―  ―',0x3f5054)
 for(const e of [-1,1]){for(let i=0;i<3;i++){const z=-3.4-i*3.1,x=e*17.3;cover(x,z,1.2,2.3,2.1,[0x9a3a30,0x3a5f8a,0xb8a070][i],{coat:PAINT});const live=e>0&&i===1;for(let q=0;q<4;q++)(live?lamp:block)(x-e*.62,1.72-q*.28,z,.02,.2,1.7,live?0xbfe9ff:0x20282c);sticker('crack',x-e*.63,1.3,z,1.6,1.2,-e*Math.PI/2)}
  // Shutters of the shops, half down
  for(let i=0;i<3;i++){const z=-16.6-i*4,x=e*17.86;block(x,1.5,z,.16,3,3.4,0x4f5a60,{coat:CORRUGATED});s.sign(x-e*.12,3.35,z,3,.5,['きっぷ TICKETS','駅弁 BENTO','本 BOOKS','靴 SHOES','花 FLOWERS','時計 CLOCKS'][i+(e>0?3:0)],0x6f8a90,-e*Math.PI/2);if(r()<.6)sticker('drip',x-e*.09,2,z,2,1.8,-e*Math.PI/2)}}
 // Roots down through the roof, and the rubble that came with them
 for(const [x,z] of [[-14.4,-24.6],[13.6,-10.6]]){for(let i=0;i<16;i++){const a=r()*6.28,l=1.4+r()*3;block(x+Math.cos(a)*r()*1.4,5.2-l/2,z+Math.sin(a)*r()*1.4,.05+r()*.07,l,.05+r()*.07,[0x3a3226,0x2f3a24][i%2],{coat:RAW,rx:(r()-.5)*.4,rz:(r()-.5)*.4})}for(let i=0;i<9;i++)block(x+(r()-.5)*3,.2+r()*.3,z+(r()-.5)*2.6,.6+r()*.9,.4+r()*.5,.5+r()*.8,0x7a8284,{coat:RAW,ry:r()*3,rx:r()*.6});wall(x-1.4,x+1.4,0,.9,z-1.2,z+1.2);for(let i=0;i<12;i++)block(x+(r()-.5)*3.4,.6+r()*.3,z+(r()-.5)*3,.5,.04,.3,[0x3f6a34,0x55803f][i%2],{coat:RAW,ry:r()*3,rx:r()})}
 for(const [x,z] of drums){put('oil_drum',x,z);lamp(x,.9,z,.4,.05,.4,0xff7a20);glow(root,x,1.2,z,1.9,1.9,0xff7a28).material.opacity=.55}
 for(const a of [['cardboard_box',-9.6,-5.2,.3],['cardboard_box',-9.4,-6.9,1.2],['wooden_crate',10.6,-22.8,.3],['wooden_crate',10.7,-22.9,.6,1.01,.8],['jerry_can',7.8,-23,.2],['hand_truck',-15.6,-14.8,.4],['wheelchair',3.2,-22.8,2.4],['gas_cylinder',-8.4,-26.6,0],['cable_reel',-10,-26.4,.8]])put(...a)
 front(s,-28,18.2,9,{x:4,w:9,h:3.6,color:0x7f8a8c,label:'10番線  PLATFORM 10',back:'出口  EXIT',tone:0xff7a4a,rough:true})
 // ---- the platform. x -4.5 is its edge; the rails run on the left of it, the whole way.
 const Z0=-28,Z1=-104,M=(Z0+Z1)/2,L=Z0-Z1
 block(-10,-1.3,M,9.4,.2,L+12,0x3a4146,{coat:RAW});block(-5.05,-.62,M,.3,1.2,L,0x7a8386,{coat:RAW});block(-5.2,-.04,M,.7,.08,L,0xb0b8b8,{coat:RAW});block(-14.6,3.8,M,.4,10.4,L+12,0x6f797c,{coat:RAW});block(-14.38,1.9,M,.06,3.4,L,0x9fb0a8,{coat:TILE});block(-10.2,9.1,M,9.2,.2,L+12,0x3a4448,{coat:DECK})
 for(const x of [TRACK-1.05,TRACK+1.05])block(x,-1.02,M,.12,.2,L+90,0xaab4b8,{coat:STEEL});for(let i=0;i<64;i++)block(TRACK,-1.16,Z0+6-i*1.4,2.9,.12,.34,0x4a3f34,{coat:RAW})
 for(let i=0;i<8;i++){const z=Z0-4-i*9.6;s.sign(-14.3,2.2,z,2.6,.9,'新宿  SHINJUKU',i%3===1?0xbfe9ff:0x4f6468,Math.PI/2);block(-14.2,4.6,z+4.8,.6,9.4,.8,0x7f8a8c,{coat:RAW});}
 for(let i=0;i<38;i++)sticker('stripes',-4.15,.013,Z0-1-i*2,1.98,.34,Math.PI/2,true)
 // Tunnel mouths at both ends
 for(const [z,e] of [[Z0+.4,1],[Z1-.4,-1]]){block(-9.7,7.1,z,9.8,4,.6,0x6a7477,{coat:RAW});block(-12.4,1.9,z,4.2,6.6,.6,0x6a7477,{coat:RAW});block(TRACK,2,e>0?Z0-.24:z-3,4.6,7,.02,0x030506,{coat:RAW})}
 // Pillars, benches, a kiosk, the old gates along the edge that he can get behind
 for(let i=0;i<7;i++){const z=-35-i*10.6;for(const x of [-1.2,9.4]){cover(x,z,.8,.8,9,0x8f9c9c,{coat:TILE});block(x,.3,z,.92,.6,.92,0xb8862a,{coat:STEEL});block(x,8.3,z,2.6,.4,.6,0x59646b,{coat:STEEL});if(i%2===(x>0?1:0))s.sign(x,2.7,z+.43,1.5,.42,'10',0xffb060)}}
 for(let i=0;i<12;i++){const z=-32-i*6;if(i%4===2||r()<.25)continue;cover(-3.9,z,.16,3.6,1.15,0x8b979b,{coat:STEEL});block(-3.9,1.2,z,.22,.1,3.7,0x5a666c,{coat:STEEL});lamp(-3.8,1.02,z,.02,.03,3.4,i%3?0x7a2418:0xff5a3c)}
 for(const [x,z] of [[4,-33.6],[4,-63],[4,-84]]){cover(x,z,3.2,.6,.46,0x9a5a24,{coat:PAINT});block(x,.78,z,3.2,.5,.08,0x9a5a24,{coat:PAINT});wall(x-1.6,x+1.6,0,1.0,z-.1,z+.1)}
 for(const [x,z,w,d,h] of [[5,-41,3.2,1.8,2.5],[1.6,-57,2.6,1.5,1.2],[6.8,-68,2.2,1.4,1.1],[11.6,-51,2.4,1.6,1.5],[2.2,-78,2.4,1.4,1.2],[8.2,-81,2.2,1.5,1.2],[-1.8,-49,1.8,1.4,1.1]])crate(k,x,z,w,d,h,[0x4f6656,0x5f5a4a,0x55636a][Math.round(w*5)%3])
 for(const a of [['tool_chest',12.8,-38,-Math.PI/2],['oil_drum',12.6,-60],['oil_drum',12.9,-61,1],['cable_reel',12.2,-74,.3],['step_ladder',12.8,-88,.4],['plastic_tote',4.4,-41,.2,2.5],['gas_cylinder',10.8,-95,.3],['wooden_crate',12.2,-98,.4]])put(...a)
 block(4,4.5,Z1-.1,20.4,9.2,.3,0x7f8a8c,{coat:RAW});wall(-6,14.4,0,9,Z1-.4,Z1+.1);s.sign(4,3.4,Z1+.1,6,.8,'立入禁止  NO WAY THROUGH',0xff5a3c)
 // ---- what is still lit, and what has grown. The machines on the old line of current never went off.
 const show=pictures(root),cloth=cloths(root,[.7,.95,1.1])
 for(const [x,z,ry,name,w,b] of [[-17.2,-24.6,Math.PI/2,'drinks',4.6,1.3],[13.62,-44.4,-Math.PI/2,'drinks',4.6,1.35],[13.62,-79,-Math.PI/2,'drinks',4.6,1.35],[13.62,-65,-Math.PI/2,'shop',6.6,1.0]]){const e=x<0?-1:1,h=name==='shop'?2.4:1.98,d=name==='shop'?.1:.75;if(d>.5)cover(x+e*.1-e*d/2,z,d,w,h,0x3a4248,{coat:PAINT});else block(x+e*.12,h/2+.05,z,.2,h+.3,w+.3,0x2a3136,{coat:STEEL});show.add(name,x+e*.1-e*(d+.03),h/2+.02,z,w,h-.04,ry,b);if(d>.5)glow(root,x-e*1.5,1.1,z,4.6,3.4,0x9fd0ff).material.opacity=.16}
 // Light boxes over the rails: the last things anybody was sold
 for(let i=0;i<7;i++){const z=Z0-8.8-i*9.6,name=['girl','arms','city','bodies','neon','girl','city'][i],w={neon:5.4,bodies:3.6,arms:3.2}[name]||1.7,h={neon:1.0,bodies:2.1,arms:2.2}[name]||2.6;block(-14.24,2.3,z,.14,h+.16,w+.16,0x20272b,{coat:STEEL});show.add(name,-14.15,2.3,z,w,h,Math.PI/2,i===2||i===5?.35:1.3)}
 for(const [x,z] of [[-1.2,-45.6],[9.4,-56.2],[-1.2,-66.8],[9.4,-77.4],[-1.2,-88]])for(const f_ of [0,1])show.add(['girl','city'][f_],x+(f_?-.42:.42),1.75,z,.7,1.35,f_?-Math.PI/2:Math.PI/2,.9)
 // Gantries over the platform: the line's number, a stopped clock, speakers, hanging cable
 for(let i=0;i<6;i++){const z=-38-i*11.4;block(4,5.6,z,19.4,.16,.16,steel,{coat:STEEL});for(const x of [-3,2,6.4,11.6])block(x,7.3,z,.05,3.4,.05,steel);for(const x of [-2.4,8.2]){block(x,5.3,z,.5,.34,.36,0x7f8b90,{coat:STEEL});block(x,5.3,z+.19,.4,.24,.02,ink)}
  if(i%2){block(2.8,4.9,z,4.6,.86,.16,0x14191c,{coat:STEEL});s.sign(2.8,4.9,z+.1,4.4,.66,['10番線  御影線  MIKAGE LINE','23:51  通過列車  STAND BACK','新宿  SHINJUKU  •  深淵 ABYSS'][i>>1],[0xffb060,0xff5a3a,0x7fe0ff][i>>1])}
  else{block(4.4,4.95,z,.9,.9,.2,0x2a3136,{coat:STEEL});for(const e of [-1,1]){lamp(4.4,4.95,z+e*.11,.74,.74,.01,0x8fb0b0);block(4.4-.08,5.02,z+e*.125,.04,.32,.01,ink,{rz:.6});block(4.4+.05,4.9,z+e*.125,.03,.24,.01,ink,{rz:-1.9})}}}
 for(let i=0;i<7;i++){const z=-32-i*10.6;for(let q=0;q<9;q++){const x=-1.2+(q+.5)*10.6/9;block(x,7.7-1.0*Math.sin(Math.PI*(q+.5)/9),z,1.25,.05,.05,ink,{rz:-Math.cos(Math.PI*(q+.5)/9)*.34})}}
 // The roof has given way in two places. City light, water and green come through
 const holes=[[7.6,-61.4],[1.2,-93.4]];for(const [x,z] of holes){block(x,8.88,z,3.6,.1,3.2,0x9fc8e0);for(let i=0;i<14;i++){const a=r()*6.28,d=1.4+r()*1.4;block(x+Math.cos(a)*d,8.5-r()*.8,z+Math.sin(a)*d,.05+r()*.04,1+r()*2.6,.05,[0x4a4034,0x3a4a2c][i%2],{coat:RAW,rx:(r()-.5)*.5,rz:(r()-.5)*.5})}
  for(let i=0;i<11;i++)block(x+(r()-.5)*3.4,.12+r()*.2,z+(r()-.5)*2.8,.4+r()*.8,.24+r()*.3,.4+r()*.7,0x7a8486,{coat:RAW,ry:r()*3,rx:r()*.4});wall(x-1.1,x+1.1,0,.5,z-.9,z+.9)
  for(let i=0;i<46;i++){const a=r()*6.28,d=r()*2.4;block(x+Math.cos(a)*d,.30+r()*.35,z+Math.sin(a)*d,.05+r()*.06,.35+r()*.55,.014,[0x4f8a3a,0x3a6a34,0x79a84a][i%3],{coat:RAW,ry:r()*3,rx:(r()-.5)*.9})}}
 rays(root,k.updates,[...holes.map(([x,z])=>[x,8.8,z,3.4,8.7,0xa8dcff,.26]),[-14.4,5.1,-24.6,2.2,5,0xa8dcff,.2],[13.6,5.1,-10.6,2.2,5,0xa8dcff,.2]])
 // People slept here once: tarpaulins between the pillars, mattresses, a line of washing
 for(const [a,b,w,g,c] of [[[-1.2,2.7,-35],[3.2,1.9,-36.6],2.6,.3,0x35566a],[[9.4,2.9,-88],[13.6,2.1,-87],3,.35,0x6a4a34],[[9.4,2.8,-35],[13.7,2.2,-34],2.8,.3,0x4a5a3c]])cloth.add(a,b,w,g,c,{seed:7+w*3})
 for(const [x,z,c] of [[1.2,-36,0x6a7a86],[11.8,-86.8,0x8a5a4a],[11.9,-34.2,0x7a7a5a]]){block(x,.1,z,1.0,.18,2.0,c,{coat:RAW,ry:.1});block(x-.05,.24,z-.7,.6,.12,.4,0xb8b0a0,{coat:RAW,ry:.2})}
 for(let i=0;i<26;i++){const x=-2+r()*15,z=-30-r()*72;block(x,.012,z,.2+r()*.3,.012,.16+r()*.24,[0xb8b4a4,0x8a9296,0x9a7a5a][i%3],{coat:RAW,ry:r()*3})}
 show.finish();cloth.finish()
 let drip=0;k.updates.push(t=>{if(t<drip)return;drip=t+.5;const [x,z]=holes[Math.random()*2|0];s.fog.puff(x,.5,z,{vy:.12,life:4,size:2.2,color:0x7f9aa8,wide:1.4})})
 // ---- two signal cabinets. Both to danger, and even his train has to stop.
 for(const [x,z] of [[10.4,-46.4],[3,-72.4]]){block(x,1.7,z-.5,3,3.4,1,0x4a5a5e,{coat:PLATE});wall(x-1.5,x+1.5,0,3.4,z-1,z)}
 const relays=[[10.4,-46.4],[3,-72.4]].map(([x,z],i)=>relay(k,s.sign,x,z,i,2,f.color))
 const grid={quiet:true,relays,total:2,on:0,open:true,vault:null,get live(){return grid.on>=2},get next(){return relays.find(q=>!q.on)},reset(){grid.on=0;relays.forEach(q=>q.set(false))},throw(q){q.set(true);grid.on++},near:p=>relays.find(q=>!q.on&&Math.hypot(p.x-q.x,p.z-q.z)<1.7),update(){},tick(dt,t){relays.forEach(q=>q.tick(dt,t))}}
 // Signals hang over the platform: white until he pulls the levers
 const eyes=[];for(const z of [-46,-72,-94]){block(-3,7.2,z,.12,3.4,.12,steel);block(-3,5.4,z,.6,1.3,.3,ink,{coat:STEEL});const m=new T.MeshBasicMaterial({color:0x5dffb0}),q=new T.Mesh(new T.CircleGeometry(.17,20),m);q.position.set(-3,5.6,z+.17);root.add(q);eyes.push(m)}
 // ---- the train, four carriages of it, waiting in the dark behind him
 const g=new T.Group();root.add(g);const q=kit(g,{material:k.material});for(let i=0;i<4;i++)carriage(q,TRACK,-39-i*CAR,{nose:false,doors:[-6.2,6.2]});carriage(q,TRACK,-39-4*CAR,{nose:true});q.finish()
 const beam=[-.9,.9].map(e=>{const h=glow(g,TRACK+e,1.9,-39-4*CAR-CAR/2-2.4,7,7,0xdff2ff);h.material.opacity=.8;return h}),lamp3=new T.PointLight(0xdff2ff,0,40,1.4);root.add(lamp3)
 // The way in: one door that opens for him
 const inside=new T.Mesh(new T.PlaneGeometry(1.9,2.3),new T.MeshBasicMaterial({color:0xffb090}));inside.rotation.y=Math.PI/2;const DOOR=-39-2*CAR-6.2;inside.position.set(TRACK+1.80,1.66,DOOR);inside.visible=false;g.add(inside);const spill=glow(g,TRACK+2.2,1.7,DOOR,4,3.4,0xff8a60);spill.material.opacity=0
 const train={t:-1,door:DOOR,speed:0,at:FROM,open:0,ready:false,
 reset(){train.t=-1;train.at=FROM;train.open=0;train.ready=false;g.visible=false;inside.visible=false;spill.material.opacity=0;lamp3.intensity=0;eyes.forEach(m=>m.color.setHex(0x5dffb0))},
 call(){if(train.t<0){train.t=0;g.visible=true}},
 // Comes out of the tunnel at speed with its brakes on: 9 s, then the door
 tick(dt){if(train.t<0)return;const was=train.at;train.t+=dt;const u=Math.min(1,train.t/9);train.at=FROM*Math.pow(1-u,2.1);train.speed=(was-train.at)/Math.max(dt,.001);g.position.z=train.at;const front=-39-4*CAR-12+train.at;lamp3.position.set(-5.2,2.2,Math.max(front-3,-104));lamp3.intensity=front>-110?90:0
  if(u===1){train.open=Math.min(1,train.open+dt/.8);inside.visible=train.open>.2;spill.material.opacity=.5*train.open;train.ready=train.open===1}}}
 train.reset()
 s.beacons.push([13.8,5.6,-40,-Math.PI/2,1.3],[13.8,5.6,-64,-Math.PI/2,1.3],[13.8,5.6,-88,-Math.PI/2,1.3],[-17.8,3.9,-12,Math.PI/2,1.2],[17.8,3.9,-12,-Math.PI/2,1.2])
 const l=finish(s,f,n,{ceiling:9,hall:9,start:{'':[0,-2,0],platform:[4,-31,0]},to:n+1,shine:[36,28,.5,0,-14],rainTime:helpers.rainTime,sight:62,extra:{grid,train,signal(){eyes.forEach(m=>m.color.setHex(0xff3418))},cabinets:f.vaults.map(([x,z])=>floorVault(k,x,z))}})
 const reset=l.reset;l.reset=function(){reset.call(l);doorsReset(l);train.reset()}
 return l
}
