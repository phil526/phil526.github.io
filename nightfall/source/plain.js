import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// What the laboratory's soldiers carry: an ordinary army carbine and sidearm, black polymer and worn
// steel, nothing lit but the sight. Drawn on the same measurements as the hunter's own guns so his
// hands, reloads and aim fit them: the bore is at y .062, the sight window at SIGHT, -z is forward.
const poly=0x24272a,rubber=0x15171a,steel=0x5d646a,worn=0x8b9298,dark=0x101214,olive=0x4a4d3c,brass=0xb98a3c
let look
function material(env){
 if(look)return look
 look=new T.MeshStandardMaterial({vertexColors:true,metalness:.55,roughness:.46,envMap:env,envMapIntensity:1.5})
 // A fine grain in the finish, and edges rubbed bright where hands and slings have been
 look.onBeforeCompile=s=>{
 s.vertexShader='varying vec3 at;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n at=position;')
 s.fragmentShader='varying vec3 at;\nfloat grain(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}\n'+s.fragmentShader.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 float g=grain(floor(at*1900.)),long_=grain(floor(vec3(at.x*900.,at.y*900.,at.z*60.)));roughnessFactor+=.16*(g-.5)+.12*(long_-.5);diffuseColor.rgb*=.86+.22*g;
 float edge=smoothstep(.02,.16,length(fwidth(normalize(vNormal))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.45,.47),edge*.35);roughnessFactor=mix(roughnessFactor,.28,edge*.4);`)
 }
 return look
}
function maker(env){
 const parts=[]
 const add=(g,color,m)=>{g=g.index?g.toNonIndexed():g;if(m)g.applyMatrix4(m);g.deleteAttribute('uv');const c=new T.Color(color),a=new Float32Array(g.attributes.position.count*3);for(let i=0;i<a.length;i+=3)c.toArray(a,i);g.setAttribute('color',new T.BufferAttribute(a,3));parts.push(g)}
 const euler=new T.Euler(),place=(x,y,z,rx=0,ry=0,rz=0)=>new T.Matrix4().makeRotationFromEuler(euler.set(rx,ry,rz)).setPosition(x,y,z)
 return {
 box:(c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*.22),c,place(x,y,z,rx,ry,rz)),
 // A tube along the gun, from z0 to z1
 rod:(c,x,y,z0,z1,r,r1=r,seg=22)=>add(new T.CylinderGeometry(r1,r,Math.abs(z1-z0),seg).rotateX(-Math.PI/2),c,place(x,y,(z0+z1)/2)),
 pin:(c,x,y,z,r,l)=>add(new T.CylinderGeometry(r,r,l,14).rotateZ(Math.PI/2),c,place(x,y,z)),
 // A side view cut from plate: [z,y] corners, w wide
 plate:(c,pts,w,x=0,b=.0022)=>{const s=new T.Shape(pts.map(([z,y])=>new T.Vector2(-z,y)));const g=new T.ExtrudeGeometry(s,{depth:Math.max(.0004,w-2*b),bevelThickness:b,bevelSize:b,bevelOffset:-b,bevelSegments:2,steps:1}).translate(0,0,-w/2+b).rotateY(Math.PI/2);add(g,c,place(x,0,0))},
 done(parent){const m=new T.Mesh(mergeGeometries(parts),material(env));m.frustumCulled=false;parent.add(m);return m}
 }
}
export function carbine(parent,mag,bolt,env){
 const out=[],k=maker(env),{box,rod,pin,plate}=k
 // receiver, upper and lower
 plate(poly,[[-.125,.040],[-.125,.090],[-.118,.098],[.196,.098],[.205,.088],[.205,.046],[.196,.040]],.046);plate(poly,[[-.098,.040],[-.100,-.040],[-.092,-.048],[-.004,-.050],[.004,-.036],[.012,-.010],[.112,-.010],[.170,-.004],[.200,.018],[.205,.040]],.042)
 plate(dark,[[-.070,.056],[-.070,.084],[.030,.084],[.030,.056]],.050);plate(steel,[[-.062,.060],[-.062,.080],[.022,.080],[.022,.060]],.0524)
 for(const [z,y] of [[-.088,.030],[.150,.022],[.196,.030],[.030,.004]])pin(worn,0,y,z,.0042,.0452)
 pin(steel,-.024,.014,.124,.0085,.004);box(steel,-.0275,.016,.133,.003,.006,.022,.2);box(steel,-.026,.030,.004,.006,.030,.012);box(olive,-.0236,.018,.055,.0012,.013,.046)
 // rail with teeth, handguard with slots, barrel, brake
 box(dark,0,.103,.04,.020,.010,.32);for(let i=0;i<30;i++)box(poly,0,.1095,.190-i*.0205,.0215,.0062,.0118)
 plate(poly,[[-.430,.034],[-.430,.092],[-.420,.100],[-.128,.100],[-.128,.030],[-.420,.028]],.050);box(dark,0,.103,-.275,.020,.010,.30)
 for(const s of [-1,1])for(let i=0;i<6;i++){plate(dark,[[-.150-i*.046,.050],[-.158-i*.046,.078],[-.186-i*.046,.078],[-.178-i*.046,.050]],.0032,s*.0252,.0008);pin(worn,s*.0252,.0385,-.150-i*.046,.0024,.002)}
 for(let i=0;i<7;i++)box(dark,0,.0275,-.150-i*.042,.030,.0040,.022)
 rod(steel,0,.062,-.43,-.62,.0098);rod(steel,0,.062,-.455,-.485,.0165);box(steel,0,.092,-.470,.010,.050,.014);rod(dark,0,.062,-.618,-.700,.0142,.0132)
 for(let i=0;i<3;i++)for(const s of [-1,1])box(rubber,s*.012,.064,-.636-i*.019,.008,.010,.008)
 // sling loop, light on the right shoulder of the handguard
 rod(dark,.034,.086,-.345,-.430,.0125,.0145);rod(worn,.034,.086,-.4305,-.434,.0135,.0135);box(poly,.028,.084,-.372,.012,.020,.030);box(dark,-.0285,.060,-.405,.006,.012,.014)
 // trigger guard, grip, buffer tube and stock, foregrip
 plate(steel,[[.004,-.010],[.010,-.050],[.020,-.058],[.086,-.058],[.108,-.034],[.110,-.012],[.101,-.012],[.095,-.030],[.080,-.0505],[.024,-.0505],[.017,-.044],[.013,-.010]],.014)
 plate(rubber,[[.100,-.006],[.146,-.006],[.156,-.030],[.166,-.060],[.182,-.128],[.176,-.140],[.140,-.150],[.130,-.142],[.124,-.105],[.113,-.078],[.110,-.052],[.101,-.030]],.036,0,.006)
 for(let i=0;i<9;i++)for(const s of [-1,1])box(poly,s*.0178,-.050-i*.0092,.138+i*.0022,.0022,.0040,.030,-.22)
 rod(steel,0,.062,.200,.400,.0150);for(let i=0;i<5;i++)rod(dark,0,.062,.222+i*.030,.230+i*.030,.0162)
 plate(poly,[[.268,.084],[.440,.092],[.448,.070],[.448,-.066],[.424,-.074],[.386,-.020],[.300,.030],[.268,.040]],.034,0,.004);plate(rubber,[[.448,.094],[.464,.090],[.468,.010],[.464,-.070],[.448,-.072]],.038,0,.003);plate(dark,[[.310,.050],[.310,.070],[.410,.074],[.410,.030],[.350,.034]],.0352)
 box(poly,0,.008,-.226,.034,.016,.056);plate(rubber,[[-.246,.004],[-.206,.004],[-.198,-.100],[-.204,-.110],[-.230,-.110],[-.236,-.100]],.034,0,.006);for(let i=0;i<7;i++)box(poly,0,-.018-i*.0125,-.2225+i*.0012,.0352,.0036,.036)
 // red dot sight round the window
 box(poly,0,.1185,-.030,.030,.014,.066);for(const s of [-1,1])box(poly,s*.0312,.1655,-.030,.0062,.054,.052);box(poly,0,.1925,-.030,.068,.0064,.052);box(poly,0,.1395,-.030,.068,.0066,.052);box(poly,0,.129,-.030,.040,.014,.050);pin(steel,.036,.150,-.030,.0085,.010);box(dark,.0,.1275,.006,.024,.010,.010)
 // folded iron sights
 box(steel,0,.1145,.170,.018,.008,.026);box(steel,0,.1145,-.400,.018,.008,.026)
 out.push(k.done(parent))
 const m=maker(env);m.plate(olive,[[-.092,-.020],[-.012,-.022],[-.016,-.110],[-.030,-.198],[-.110,-.186],[-.098,-.108]],.024,0,.003);for(let i=0;i<4;i++)for(const s of [-1,1])m.box(poly,s*.0118,-.075-i*.030,-.056-i*.0035-(i>1?(i-1)*.004:0),.0016,.0048,.066,.08+i*.03);m.plate(dark,[[-.113,-.184],[-.027,-.197],[-.029,-.206],[-.115,-.193]],.028,0,.002);out.push(m.done(mag))
 const b=maker(env);b.box(worn,0,.090,.178,.044,.008,.016);b.box(steel,0,.090,.150,.016,.008,.050);b.box(worn,.0268,.070,-.024,.004,.014,.060);out.push(b.done(bolt))
 return out
}
export function sidearm(parent,env,mag){
 const k=maker(env),{box,rod,pin,plate}=k
 // slide with cuts fore and aft, barrel, frame with a light rail
 plate(steel,[[-.170,.040],[-.174,.082],[-.166,.090],[.150,.090],[.158,.082],[.158,.040]],.034,0,.003);for(const s of [-1,1]){for(let i=0;i<7;i++)box(dark,s*.0168,.066,.084+i*.0095,.0022,.036,.0040,-.18);for(let i=0;i<5;i++)box(dark,s*.0168,.066,-.104-i*.0095,.0022,.034,.0040,-.18)}
 plate(dark,[[-.030,.060],[-.030,.092],[.032,.092],[.032,.060]],.0362,0,.001);rod(worn,0,.062,-.168,-.190,.0098);rod(dark,0,.062,-.1895,-.1905,.0068)
 plate(poly,[[-.160,.012],[-.160,.040],[.156,.040],[.160,.024],[.150,.004],[.066,-.002],[-.010,.002],[-.020,.010]],.032);for(let i=0;i<4;i++)box(dark,0,.012,-.140+i*.020,.0335,.0060,.010)
 plate(poly,[[-.006,.002],[.004,-.044],[.016,-.054],[.080,-.054],[.104,-.030],[.106,-.006],[.097,-.006],[.091,-.026],[.076,-.0465],[.022,-.0465],[.013,-.038],[.004,.004]],.014)
 plate(rubber,[[.090,.004],[.152,.004],[.160,-.012],[.156,-.030],[.168,-.062],[.188,-.132],[.182,-.144],[.140,-.154],[.128,-.146],[.124,-.105],[.113,-.078],[.110,-.052],[.098,-.030]],.034,0,.006)
 for(let i=0;i<9;i++)for(const s of [-1,1])box(poly,s*.0170,-.046-i*.0098,.136+i*.0026,.0020,.0040,.030,-.24)
 plate(steel,[[.126,-.148],[.188,-.134],[.192,-.142],[.130,-.157]],.032);plate(steel,[[.058,-.006],[.068,-.008],[.066,-.028],[.057,-.042],[.051,-.043],[.055,-.026]],.008,0,.001);box(steel,-.0178,.030,.092,.004,.008,.026);box(worn,-.0178,.024,.030,.003,.006,.034);for(const z of [.020,.128])pin(worn,0,.018,z,.0032,.0332)
 // small open sight round the window, and the plate that lifts it
 plate(poly,[[-.040,.088],[-.036,.112],[.030,.112],[.052,.100],[.056,.088]],.030);box(poly,0,.120,-.012,.026,.018,.040)
 for(const s of [-1,1])box(poly,s*.0285,.1665,-.012,.0064,.056,.022);box(poly,0,.1940,-.012,.0630,.0066,.022);box(poly,0,.1395,-.012,.0630,.0068,.030)
 if(!mag)return [k.done(parent)]
 const m=maker(env);m.plate(steel,[[.128,-.050],[.152,-.050],[.176,-.134],[.146,-.142]],.022);m.plate(dark,[[.126,-.150],[.188,-.136],[.192,-.146],[.130,-.161]],.034);return [k.done(parent),m.done(mag)]
}
// One lying on the floor, with a light over it so it is not missed.
export function dropped(env){
 const g=new T.Group(),gun=new T.Group(),side=new T.Group();carbine(gun,gun,gun,env);sidearm(side,env)
 gun.rotation.set(0,.7,Math.PI/2);gun.position.set(0,.05,0);side.rotation.set(0,-1.2,-Math.PI/2);side.position.set(.35,.04,.32);g.add(gun,side);return g
}
