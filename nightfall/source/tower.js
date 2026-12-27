import * as T from 'three'
import {glow} from './city'
import {sculpt} from './machines'
import {buildLabs,GROW} from './labs'
import {buildCryo,buildRange,buildLibrary} from './wings'
import {signs} from './signage'
import {buildSummit} from './summit'
import {buildFoyer,buildService} from './halls'
import {buildConfinement,buildGenes,buildTanks,buildSource,buildHangar} from './facility'
import {buildDrowned} from './oldtown'
import {buildMarket,buildStation} from './undertown'
import {buildCars,buildRoof,buildGeneCar} from './train'
import {gunship} from './gunship'
import {buildAtrium,buildGrown,buildNursery} from './spire'
import {copies} from './copies'
import {buildPenthouse} from './penthouse'
import {mikage} from './mikage'
import {roadX} from './route'
import panorama from '../assets/skyline-DIMqY45I.webp'

// A place in the old street: so far from the middle of the road, wherever that bends to at z
const on=(x,z,...rest)=>[roadX(z)+x,z,...rest]
// Every floor shares local coordinates with the camera and its actors: in from
// the lift at z 35, out by the lift or the stairs at z -35. 6 and 7 are the two
// ways in from the street. Guards are posts, see squad.js; other spawns are [x,z];
// islands are [x, z, width, depth, height, kind].
export const floors=[
 {name:'Shinjuku street',beatDrones:1,bots:[[2.06,3],[1.37,99],[-1.37,70],[1.37,48],[-1.37,22]],
 guards:[[-3.98,8.6,'talk'],[-3.16,10.2,'talk'],[4.05,2.4,'stand',null,0],[6.32,12,'walk',[[-7.6,13.6],[-7.03,22],[8.1,21.5]]],[-3.57,-3.6,'radio',null,.4],[-14.73,3.2,'walk',[[-14.23,20.5],[-14.83,11]]],[-14.1,-3.6,'rest',null,.2]]},
 {name:'Fabrication',jp:'製造',color:0xff9539,gates:[[1,-1],[3,1]],desks:[1,4,5],
  guards:[[-1.9,19,'talk'],[-.9,18,'talk'],[-9.9,9.8,'walk',[[-10.2,13],[-3.2,11]]],[3.1,-3,'radio',null,.3],[-2.4,-9.25,'walk',[[2.4,-10.25],[2.2,-18]]],[2.2,-22,'rest',null,-.3],[-1.6,-29.75,'stand',null,0],[1.8,-29.5,'stand',null,0]],
  bots:[[-1.4,23.75],[1.6,-13.75]],turrets:[[1.7,10.5],[-1.7,-16.25]],vaults:[[0,25.75],[-3.95,2.75],[2.6,-14.5],[-2.4,-25.25]],
  islands:[[-.2,21.75,2.6,1.1,1.05,'holo'],[-1.2,-13.25,2.3,.9],[1,-19.5,2.6,1.2,1.05,'holo'],[-.4,-27.25,2.5,.9]]},
 // 2 to 4 are places of their own (wings.js), written full size.
 {name:'Cryogenics',jp:'冷却',color:0x53eaff,build:buildCryo,foes:[['breaker',.6,-24]],
  guards:[[-5,20.9,'walk',[[4,20.9],[12,20.9]]],[13.4,16,'talk'],[14.4,15.6,'talk'],[-12,15.6,'radio',null,.4],[9.4,1,'walk',[[8.4,-6],[0,-9.6],[-8.6,-5.4],[-9.2,3],[0,9],[8.4,5.2]]],[-13.4,3,'rest',null,.4],[4,-11.4,'talk'],[5,-10.9,'talk'],[-16.8,-10.8,'stand',null,0],[-14.8,-26.4,'walk',[[-14.8,-17],[-9.8,-17.5],[-9.8,-26.2]]],[5.3,-24,'walk',[[5.3,-18],[.6,-17.6],[.6,-24]]],[-2.2,-31.6,'stand',null,0],[2.4,-31.8,'stand',null,0]],
  bots:[[0,20.8],[0,-27]],turrets:[[0,15.6],[13,-2],[-1,-15.6]],vaults:[[-17,20.8],[17.4,-2.8],[-13.6,8.4],[10.8,-19.6]]},
 {name:'Robotics',jp:'機械',color:0xff4437,build:buildRange,foes:[['sniper',-2,-25.4]],
 guards:[[-2.4,22.6,'talk'],[-1.4,22,'talk'],[-6.2,14.6,'walk',[[6,14.6],[10.6,18.6],[-4.6,20.6]]],[10.8,24.4,'radio',null,-.5],[-17.4,18,'rest',null,.4],[17.4,22,'walk',[[17.4,30],[17.4,14.6]]],[6.2,9.4,'radio',null,.2],[-6,4,'walk',[[-6,-9.4],[5.6,-10.4],[-6,-9.4]]],[11.8,-9.4,'stand',null,0],[17.4,-6,'walk',[[17.4,7],[17.4,-10]]],[-17.4,-2,'stand',null,.2],[-2,-15.6,'talk'],[-1,-16.2,'talk'],[4.6,-22.4,'walk',[[8,-17],[-1,-21.6]]],[-2,-31.6,'stand',null,0],[2.4,-31.8,'stand',null,0]],
  bots:[[0,17],[3,-20]],turrets:[[11,15],[-11,1],[8,-15]],vaults:[[6,23.2],[-11.6,24.4],[11.4,2.2],[-12,-3],[-2.6,-20.6],[6.4,-28.4]]},
 {name:'Neural link',jp:'神経',color:0xc27aff,build:buildLibrary,foes:[['blade',-4,-25]],
  guards:[[-12.4,27.7,'walk',[[8,27.7],[13,27.7]]],[8.6,23.1,'talk'],[9.6,22.7,'talk'],[-12,23.1,'stand',null,.2],[-2.6,17.2,'walk',[[12.4,17.2],[-6,17.2]]],[-8.4,3.4,'radio',null,.5],[1.4,8.4,'stand',null,.1],[8.8,4,'walk',[[8.6,-6],[0,-8.2],[-8.2,-6],[-8.6,1]]],[13.4,-4,'rest',null,-.4],[-14.4,-10.6,'talk'],[-13.4,-11.2,'talk'],[8.8,-17,'walk',[[8.8,-25.2],[-5.8,-25.4],[8.8,-25.2]]],[-10.4,-19,'walk',[[-10.4,-25.2],[-14.8,-25],[-14.8,-18]]],[-2,-31.6,'stand',null,0],[2.2,-31.8,'stand',null,0]],
  bots:[[0,23.2],[0,-12]],turrets:[[-4,18.9],[12,11],[-12,-11.6],[1,-16]],vaults:[[-8,27.8],[14.6,18],[-13.6,-2.6],[18,-9.6],[-5.8,-21.4],[1.2,-27.6]]},
 {name:'Summit vault',jp:'金庫',color:0x54ffca,exit:[0,-3.4],guards:[],bots:[]},
 {name:'Grand foyer',jp:'正面玄関',tag:'GF',color:0xff4a36,
 guards:[[-1.5,16.5,'stand',null,0],[2,16,'radio',null,0],[-9.9,14.5,'talk'],[-11.1,15.88,'talk'],[10.4,16.75,'walk',[[10.4,-3.75],[5.2,-2.5],[5.6,16.25]]],[-2.4,4.25,'rest',null,.2],[2.6,4,'stand',null,-.3],[-10.2,3.75,'walk',[[-10.4,-15],[-5.2,-15.5],[-5.4,2.5]]],[5.2,-8.25,'talk'],[6.6,-8.88,'talk'],[-3.4,-14.25,'walk',[[3.6,-14.25],[3.2,-23],[-3.6,-23.25]]],[10.6,-17.5,'radio',null,-.6],[-2.6,-28.25,'stand',null,0],[2.6,-28.5,'stand',null,0]],
 bots:[[-6,7.5],[6,-3.75],[0,-20]],turrets:[[-4.6,23.25],[4.6,23.25],[-4.6,-9.75],[4.6,-9.75]],vaults:[[-10.4,26],[10.4,26],[-9.6,-26.75],[9.6,-26.75]]},
 {name:'Goods bay',jp:'搬入口',tag:'B1',color:0xffb13c,
 guards:[[-1.2,7.75,'walk',[[1.2,-4.5],[-1.4,-14.5],[.6,4.5]]],[4.4,-8,'talk'],[5.4,-9,'talk'],[-1.6,-17.25,'rest',null,.2]],bots:[[1.4,-7.5]],turrets:[[0,-1.25]],vaults:[]},
 // Fifty years on. The laboratory he breaks out of, rooms drawn full size in facility.js; he comes in at z 0 and
 // goes towards -z. Guards marked 'held' wait out of sight until breakout.js sends them in.
 {name:'Confinement',jp:'隔離',tag:'−26 M',color:0x59ffb0,build:buildConfinement,ammo:1,guards:[[-12.4,-50,'held'],[-10.6,-50.4,'held'],[-11.5,-51,'held'],[-12.6,-51.4,'held'],[-10.4,-51.4,'held'],[6.7,-64.4,'held'],[8.3,-64.4,'held'],[6.7,-65.6,'held'],[8.3,-65.6,'held']],bots:[],turrets:[[0,-55.5,3.72]],vaults:[]},
 {name:'Gene lab',jp:'遺伝子',tag:'−18 M',color:0x7fd8ff,build:buildGenes,foes:[['husk',2,-55]],
 guards:[[-5,-16.8,'talk'],[-3.9,-17.2,'talk'],[10.6,-17.6,'walk',[[10.8,-6],[4,-8.8],[4.6,-17.2]]],[-6.6,-31.6,'walk',[[-11,-34],[-11,-26],[-3,-30]]],[2.4,-42.6,'stand',null,0],[1.6,-49.2,'talk'],[1.2,-50.4,'talk'],[9.6,-59.6,'stand',null,0]],bots:[[-6,-9],[6,-33]],turrets:[],vaults:[[-9,-25.6],[9.4,-35.4],[0,-37.4]]},
 {name:'Hall of tanks',jp:'保存',tag:'−14 M',color:0x3dffa0,build:buildTanks,foes:[['husk',3,-36],['husk',14,-48],['husk',22,-50]],
 guards:[[-1.4,-32.4,'walk',[[1.4,-32.4],[1,-40],[-1.4,-40]]],[1.2,-36,'radio',null,.3],[10,-26,'walk',[[10,-19.4],[5.4,-19.4],[5.4,-27]]],[6,-47.6,'stand',null,0],[24.6,-51.4,'stand',null,0]],bots:[[-5.4,-38.2],[-6,-45.4]],turrets:[],vaults:[]},
 {name:'The Source',jp:'源',tag:'−14 M',color:0xb47aff,build:buildSource,
 guards:[[-20,-8.4,'held'],[20,-8.4,'held'],[-20,-35.6,'held'],[20,-34.4,'held'],[-20,-34.4,'held']],bots:[[-3,-58],[3,-62],[0,-72]],turrets:[[-7,-16,5.05],[7,-16,5.05]],vaults:[[-11.5,-16.6],[11.5,-16.6],[-11.5,-27.6],[11.5,-27.6]]},
 {name:'Hangar',jp:'格納庫',tag:'STREET',color:0xffa94a,build:buildHangar,guards:[[-9,-27,'stand',null,.3],[9,-24,'radio',null,-.3]],bots:[],turrets:[],vaults:[]},
 // Down the shaft: what is left of the prelude's street, with the new city on top of it (oldtown.js, journey.js)
 {name:'The old street',jp:'旧新宿',tag:'−40 M',color:0x7fe0ff,build:buildDrowned,foes:[['sniper',3,34]],
 guards:[on(-1.2,93,'talk'),on(-.1,93.4,'talk'),on(5.4,87,'walk',[on(0,85),on(0,78),on(5.2,83)]),on(-1.4,69,'stand',null,.2),on(-5.6,66,'radio',null,.5),on(-4,52,'held'),on(3,50.6,'held'),on(-5,46,'held'),on(1.6,46,'held'),[-13.4,16,'walk',[[-15.4,16],[-15,9],[-13.4,9]]],[-14.6,3,'stand',null,0]],
 bots:[on(1,88),on(-2,72),on(2,54),on(-3,40)],turrets:[],vaults:[on(-1,42.6),on(-.4,31.4)]},
 {name:'The lower market',jp:'闇市',tag:'−41 M',color:0xffa050,build:buildMarket,
 guards:[[-4.6,-20,'held'],[4.6,-21.4,'held'],[-3.4,-24.6,'held'],[3.4,-26,'held'],[-5,-41,'held'],[5,-43,'held'],[-3.4,-52,'held'],[3.8,-47,'held'],[0,-44.6,'held']],bots:[],turrets:[],vaults:[]},
 {name:'Old Shinjuku station',jp:'旧新宿駅',tag:'−36 M',color:0xff6a48,build:buildStation,foes:[['sniper',2,-60]],
 guards:[[-2,-18.6,'talk'],[-1,-19,'talk'],[8,-9.6,'walk',[[8,-16],[14,-17],[14.6,-13.4]]],[-9,-22.6,'stand',null,0],[7,-37.6,'radio',null,.4],[1,-46,'walk',[[1,-53],[7,-53],[7.4,-46]]],[5,-60,'stand',null,0],[9,-70,'held'],[-1,-66,'held'],[8,-86,'held'],[1,-88,'held'],[-3,-90,'held']],bots:[[4,-52],[6,-76]],turrets:[],vaults:[[6,-90],[0,-83]]},
 // The night train (train.js): four carriages, along the roof under the gunship's guns, then the car with the gene
 {name:'The night train',jp:'夜行列車',tag:'160 KM/H',color:0xffb060,build:buildCars,foes:[['blade',0,-57]],
 guards:[[-.5,-12.4,'talk'],[.45,-12.9,'talk'],[.2,-18.6,'stand',null,.1],[1.0,-28.4,'rest',null,.3],[-.4,-34.4,'talk'],[.5,-34.9,'talk'],[.1,-43.8,'stand',null,0],[-.4,-54,'walk',[[.3,-54],[.3,-61],[-.4,-61]]],[.9,-67.8,'radio',null,.2],[-.5,-46.8,'held'],[.5,-46.8,'held'],[0,-74.2,'held'],[.5,-74.2,'held']],
 bots:[[0,-7.6],[0,-39]],turrets:[[-1.7,-95.6,2.95]],vaults:[[-1.2,-79.4],[1.2,-84.4],[-1.2,-84.4],[1.2,-90]]},
 {name:'The roof',jp:'屋上',tag:'160 KM/H',color:0xff5a3c,build:buildRoof,boss:gunship,
 guards:[[.6,-11.4,'stand',null,.1],[-1.2,-16,'radio',null,.3],[0,-30.2,'held'],[0,-30.2,'held'],[1.3,-36.8,'stand',null,0],[0,-52.6,'held'],[0,-52.6,'held'],[-.4,-58.8,'stand',null,0]],bots:[[2,-24],[-2,-45],[1,-55]],turrets:[],vaults:[]},
 {name:'The gene car',jp:'遺伝子車',tag:'160 KM/H',color:0x59ffb0,build:buildGeneCar,foes:[['blade',0,-30]],
 guards:[[-1.4,-11.6,'talk'],[-.6,-12,'talk'],[1.6,-18.4,'stand',null,.1],[0,-25.2,'held'],[.5,-25.2,'held'],[-.4,-34.4,'stand',null,0]],bots:[],turrets:[],vaults:[]},
 // The spire (spire.js, growth.js, copies.js): the hall at its foot, the laboratories it has grown over, the nursery
 {name:'The spire',jp:'尖塔',tag:'GF',color:0xff4a36,build:buildAtrium,foes:[['breaker',0,-52],['sniper',0,-60]],
 guards:[[-1,-12.6,'talk'],[.1,-13,'talk'],[-5.4,-18.4,'stand',null,.2],[6,-22,'radio',null,-.3],[12,-27,'walk',[[12,-40],[12,-52],[12,-33]]],[-12,-33,'walk',[[-12,-46],[-12,-22]]],[-2.4,-30.6,'talk'],[-1.3,-31,'talk'],[4.8,-48,'stand',null,.3],[-4.8,-52,'rest',null,-.2],[-1.6,-62.4,'stand',null,0],[1.6,-62.4,'stand',null,0],[-6,-56,'held'],[6,-56,'held'],[-3,-59,'held'],[3,-59,'held']],
 bots:[[-5,-27],[5,-44],[0,-58]],turrets:[[-8.0,-27,5.6],[8.0,-36,5.6]],vaults:[[-6,-34.6],[6,-41]]},
 {name:'The grown laboratories',jp:'培養室',tag:'31F',color:0x59ffb0,build:buildGrown,foes:[['husk',-3,-30],['husk',-4,-72],['husk',5,-72],['blade',0,-80]],
 guards:[[-4,-16.2,'talk'],[-2.9,-16.6,'talk'],[3.4,-21.4,'stand',null,.3],[-8.6,-21.6,'walk',[[-8.6,-26.6],[8.6,-26.6],[8.6,-21.4]]],[0,-30.6,'radio',null,.1],[7.6,-35.8,'stand',null,-.3],[-7.4,-35.6,'rest',null,.3],[-4,-61.6,'talk'],[-2.9,-62,'talk'],[8.6,-76,'walk',[[8.6,-86],[4,-86],[4,-82.6]]],[-8,-86.6,'stand',null,.2],[-5,-65,'held'],[5,-67,'held'],[-6,-79,'held'],[6,-82,'held'],[0,-85,'held']],
 bots:[[0,-22],[4,-66],[-5,-84]],turrets:[],vaults:[[-1.6,-35.4],[1.8,-25.4],[4.4,-63.4],[-8.6,-70],[7.6,-79.6]]},
 {name:'The nursery',jp:'苗床',tag:'52F',color:0x8fffd0,build:buildNursery,foes:[['husk',-2,-26],['husk',3,-32]],boss:copies,
 guards:[[-1.2,-15.2,'talk'],[-.1,-15.6,'talk'],[3.6,-20.6,'walk',[[3.6,-30],[2,-35],[-3.6,-30],[-3.6,-20]]],[-3.6,-31.2,'radio',null,.3],[2.4,-35.6,'stand',null,0]],bots:[[0,-24]],turrets:[],vaults:[]},
 {name:'The owner',jp:'御影',tag:'99F',color:0xff6a44,build:buildPenthouse,boss:mikage,guards:[],bots:[],turrets:[],vaults:[]}
]
// Every floor but the last is written on the plan its building is drawn from (see GROW in labs.js):
// here every place moves out with the walls. Two who talk stay as near each other as they were.
for(const f of [1,6,7].map(i=>floors[i])){
 const out=q=>{q[0]*=GROW};f.guards.forEach((g,i)=>{const pair=g[2]==='talk'&&f.guards[i-1]?.[2]==='talk';if(pair&&!f.guards[i-1].led){const lead=f.guards[i-1];g[0]=lead[0]+g[0]-lead[0]/GROW;g.led=true}else out(g);g[3]?.forEach(out)})
 for(const list of [f.bots,f.turrets,f.vaults,f.islands||[]])list.forEach(out);for(const q of f.islands||[]){q[2]*=1.35;q[3]*=1.15}
}
export const skyline=new T.TextureLoader().load(panorama)
skyline.colorSpace=T.SRGBColorSpace
const steel=0x242a30
// The night city behind rain-streaked glass.
function skyPane(rainTime){
 return new T.ShaderMaterial({uniforms:{sky:{value:skyline},t:rainTime,dawn:{value:0}},
 vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 v;uniform sampler2D sky;uniform float t,dawn;
 void main(){
 vec2 grid=v*vec2(164.,6.);
 float seed=fract(sin(floor(grid.x)*37.56)*893.03);
 grid.y+=t*(.35+seed*.88)+seed*9.;
 vec2 q=fract(grid)-.5;
 float drip=step(.47,seed)*(1.-smoothstep(.04,.2,abs(q.x)))*(1.-smoothstep(.005,.32,abs(q.y-.15)));
 vec3 city=texture2D(sky,v+drip*vec2(.003,-.007)).rgb;
 vec3 night=city*vec3(.35,.52,.64)+drip*vec3(.08,.13,.15),day=city*vec3(.62,.46,.42)+mix(vec3(1.,.50,.22),vec3(.30,.26,.42),smoothstep(.42,1.,v.y))*smoothstep(.25,.62,v.y)*.85;
 gl_FragColor=vec4(mix(night,day,dawn),1.);
 }`})
}
export function buildFloor(n){
 const rainTime={value:0},board=new T.Group(),print=signs(board),sign=print.add
 const level=(floors[n].build||(n===6?buildFoyer:n===7?buildService:n===5?buildSummit:buildLabs))(n,floors[n],{pane:skyPane(rainTime),rainTime,sign})
 print.finish();level.root.add(board);level.boss=floors[n].boss
 return level
}

// Sanei's hunter drone: a wedge of armour hung between two ducted fans, twin coil guns and a gimballed eye under
// the chin, a tail boom that trims it, and everything that feeds them in plain sight.
const pale=0xc9ced2,dark=0x20262b,ink=0x0d1013,mid=0x596268,brass=0x9c7434,rust=0xa3401a,amber=0xffb24e,hot=0xff4818,aqua=0x8ffcff
export function sentinel(){
 const g=new T.Group(),pods=[],up=Math.PI/2
 sculpt(g,({box,rod,ball,cone,ring,hose,wedge})=>{
 // Hull: a dark spine with pale armour laid over it in overlapping pieces
 wedge(dark,.40,.24,.26,.16,.66,0,0,.02);wedge(pale,.36,.12,.22,.07,.40,0,.125,.09,.10);wedge(pale,.30,.10,.34,.13,.24,0,.120,-.21,-.10);box(ink,.24,.012,.02,0,.178,-.085);box(rust,.050,.012,.30,.055,.168,.11,.10);box(ink,.016,.013,.30,.095,.166,.11,.10)
 for(const s of [-1,1]){
 wedge(pale,.11,.21,.06,.13,.42,s*.205,.005,.10,0,s*.16);wedge(mid,.05,.15,.03,.09,.26,s*.262,-.005,.06,0,s*.16);for(let i=0;i<5;i++)box(ink,.012,.090,.018,s*.281,0,-.03+i*.040,0,s*.16)
 box(pale,.14,.05,.24,s*.115,-.120,-.06,0,-s*.30);box(ink,.09,.014,.13,s*.125,-.147,-.06,0,-s*.30)
 rod(dark,.050,.20,s*.105,.02,-.34,up);cone(mid,.040,.056,.07,s*.105,.02,-.455,up);rod(ink,.043,.012,s*.105,.02,-.486,up);ring(hot,.034,.005,s*.105,.02,-.490,0,0,Math.PI*2,true);for(let i=0;i<4;i++)ring(mid,.052,.006,s*.105,.02,-.28-i*.032)
 // Arms out to the fans, with their rams and hoses
 box(dark,.20,.072,.13,s*.30,.052,-.02);box(pale,.15,.024,.15,s*.30,.095,-.02,0,-s*.05);box(rust,.024,.026,.152,s*.345,.0955,-.02,0,-s*.05);rod(mid,.017,.20,s*.30,-.028,.06,0,up-s*.30);rod(pale,.010,.12,s*.36,-.005,.06,0,up-s*.30)
 hose(rust,.012,[[s*.16,.13,-.12],[s*.25,.20,-.15],[s*.35,.15,-.12],[s*.40,.06,-.06]]);hose(ink,.011,[[s*.14,.13,-.16],[s*.25,.23,-.20],[s*.37,.17,-.17],[s*.42,.06,-.10]]);hose(ink,.009,[[s*.12,-.10,.10],[s*.24,-.16,.10],[s*.33,-.06,.06]])
 // Nose lamps, screws, steps of the chin
 rod(dark,.036,.05,s*.105,-.055,.345,up);rod(amber,.024,.006,s*.105,-.055,.372,up,0,true);for(const [x,y,z] of [[.10,.190,.02],[.10,.166,.20],[.13,.176,-.28]])rod(mid,.010,.012,s*x,y,z)
 rod(mid,.007,.24,s*.09,.255,-.24,-.22,-s*.10);ball(hot,.011,s*.103,.372,-.268)
 // Skids
 hose(dark,.014,[[s*.13,-.10,.16],[s*.20,-.24,.20],[s*.21,-.265,.02],[s*.20,-.24,-.20],[s*.13,-.10,-.18]]);box(ink,.030,.016,.16,s*.21,-.272,.0)
 }
 // Main eye: hood, stepped barrel, twelve lamps round the glass
 wedge(pale,.22,.05,.17,.03,.16,0,.092,.335,.10);cone(dark,.098,.115,.07,0,.005,.355,up);ring(mid,.094,.012,0,.005,.392);rod(ink,.082,.03,0,.005,.392,up);ring(pale,.060,.007,0,.005,.408);rod(hot,.044,.012,0,.005,.408,up,0,true)
 for(let i=0;i<12;i++){const a=i*Math.PI/6;rod(i%3?ink:amber,.0065,.008,Math.cos(a)*.079,.005+Math.sin(a)*.079,.409,up,0,!(i%3))}
 // Tail boom, fins and a running lamp
 box(dark,.075,.06,.34,0,.045,-.50);box(pale,.085,.026,.24,0,.082,-.50);for(let i=0;i<4;i++)box(mid,.082,.012,.014,0,.012,-.42-i*.05);wedge(pale,.018,.20,.012,.10,.17,0,.16,-.62,.30);wedge(rust,.020,.045,.014,.030,.10,0,.245,-.66,.30);for(const s of [-1,1])wedge(pale,.20,.016,.11,.012,.13,s*.10,.05,-.62,0,s*.12);ball(hot,.016,0,.055,-.685)
 // Belly: battery, cooling comb
 box(mid,.20,.055,.24,0,-.135,-.08);for(let i=0;i<6;i++)box(ink,.21,.026,.012,0,-.166,-.17+i*.036);box(aqua,.05,.008,.10,0,-.164,.055,0,0,true)
 })
 for(const s of [-1,1]){
 // A duct: lip, liner, grille, motor and vanes; the blades turn inside it
 const duct=new T.Group();duct.position.set(.565*s,.072,0);duct.rotation.x=up;g.add(duct)
 sculpt(duct,({ring,rod,box,cone,ball})=>{
 cone(pale,.262,.262,.105,0,0,0,up,0,true,34);cone(ink,.243,.243,.105,0,0,0,-up,Math.PI,true,34);ring(pale,.252,.017,0,0,-.052);ring(dark,.252,.015,0,0,.052);ring(rust,.2645,.006,0,0,-.022)
 for(const z of [-.056,.060]){for(const q of [.09,.165])ring(dark,q,.0042,0,0,z);for(let i=0;i<4;i++)box(dark,.49,.009,.007,0,0,z,0,i*Math.PI/4)}
 for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;box(dark,.030,.036,.075,Math.cos(a)*.267,Math.sin(a)*.267,0,0,a);rod(mid,.007,.012,Math.cos(a)*.284,Math.sin(a)*.284,0,0,a+up)}
 rod(mid,.052,.05,0,0,.040,up);cone(pale,.018,.048,.04,0,0,-.075,-up);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(brass,.012,.012,.036,Math.cos(a)*.046,Math.sin(a)*.046,.040,0,a)}
 box(s>0?aqua:hot,.012,.080,.026,s*.281,0,0,0,0,true)
 })
 const rotor=new T.Group();duct.add(rotor);pods.push(rotor)
 sculpt(rotor,({box,rod})=>{rod(mid,.046,.034,0,0,0,up);for(let i=0;i<5;i++){const a=i*Math.PI*.4;box(ink,.185,.036,.007,Math.cos(a)*.135,Math.sin(a)*.135,0,0,a);box(rust,.018,.037,.0075,Math.cos(a)*.215,Math.sin(a)*.215,0,0,a)}})
 }
 // Chin gimbal: the second eye with a coil gun either side
 const optic=new T.Group();g.add(optic);optic.position.set(0,-.205,.15)
 sculpt(optic,({box,rod,ball,cone,ring,hose,wedge})=>{
 rod(mid,.060,.05,0,.075,0);ball(dark,.092,0,0,0,1.1,.92,1);wedge(pale,.16,.10,.12,.06,.12,0,.040,.045,.12);rod(ink,.050,.06,0,-.012,.085,up);ring(mid,.049,.007,0,-.012,.114);rod(aqua,.030,.008,0,-.012,.114,up,0,true);rod(hot,.008,.008,.0,-.066,.082,up,0,true)
 for(const s of [-1,1]){
 rod(mid,.030,.05,s*.105,0,0,0,up);box(dark,.052,.078,.20,s*.150,0,.02);box(pale,.058,.030,.17,s*.150,.036,.02);box(rust,.060,.032,.022,s*.150,.036,.075);rod(ink,.014,.30,s*.150,-.006,.255,up)
 for(let i=0;i<5;i++)ring(i%2?brass:mid,.0195,.0062,s*.150,-.006,.135+i*.026);cone(mid,.024,.019,.045,s*.150,-.006,.385,up);rod(ink,.013,.004,s*.150,-.006,.409,up);for(const y of [-1,1])box(pale,.010,.007,.15,s*.150,-.006+y*.026,.20)
 box(amber,.004,.010,.10,s*.1775,.002,.02,0,0,true);hose(ink,.008,[[s*.150,-.03,-.07],[s*.120,-.085,-.09],[s*.05,-.07,-.06]])
 }
 })
 const aura=glow(g,0,.005,.45,.9,.9,0xff4518)
 return {g,p:g.position,drone:true,pods,aura,optic}
}
export function fly(e,p,t,dt,visible){
 if(!e.patrol)e.p.y=2.47+.29*Math.sin(2.95*t+e.phase)+.13*Math.cos(t*5+e.phase)
 e.optic.rotation.set(.21+.18*Math.cos(t*4),.56*Math.sin(t*3+e.phase),-e.bank)
 e.g.rotation.set(.135*Math.sin(t*3)+.26*Math.max(0,e.flinch/.16),Math.atan2(p.x-e.p.x,p.z-e.p.z),e.bank+.095*Math.sin(t*3+e.phase),'YXZ')
 e.pods.forEach((r,i)=>{r.parent.rotation.x=Math.PI/2+.16*Math.sin(t*5+i);r.rotation.z+=dt*(i?38:-38)})
 e.aura.material.color.set(e.flinch>0?0xffffff:0xff4214)
 e.aura.scale.setScalar(visible&&e.timer<.75?1.63:.57)
 e.flinch-=dt
}
