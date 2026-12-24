import * as T from 'three'
import {neonEnvironment,screen,kit,rb,cyl,cap,bar,cyberArm,materials} from './rifle'

// ONI-6 hand cannon (concept "pistol A"): an energy revolver with a glowing
// orange-to-cyan coil along the barrel, six lit chambers and a slotted
// compensator. Slow, loud and heavy.
export function pistol(rig,renderer){
 const env=neonEnvironment(renderer),M=materials(env),k=kit(),{add}=k
 // Frame, rear housing with vents, top strap
 add('metal',rb(.06,.075,.1,.01),0,.058,.14);add('metal',rb(.05,.05,.05,.008),0,.055,.19,.35)
 add('metal',rb(.05,.02,.29,.005),0,.108,.03);add('metal',rb(.052,.022,.17,.006),0,.003,.05)
 add('dark',rb(.062,.012,.09,.003),0,.028,.14)
 for(const s of [-1,1]){
 for(let i=0;i<4;i++)add('dark',rb(.004,.026,.005,.001),s*.03,.07,.115+i*.012,.4)
 add('edge',rb(.006,.012,.034,.003),s*.031,.04,.12)
 for(let r=0;r<2;r++)for(let c=0;c<3;c++)add('lit',rb(.003,.004,.004,.001),s*.031,.014-r*.007,.12+c*.008)
 add('edge',cyl(.009,.009,.012,14),s*.026,-.002,-.02,0,Math.PI/2);add('dark',cyl(.004,.004,.014,6),s*.027,-.002,-.02,0,Math.PI/2)
 }
 // Barrel shroud with a window for the coil, under-lug and rails
 add('metal',rb(.056,.02,.27,.005),0,.092,-.16);add('metal',rb(.056,.018,.27,.005),0,.036,-.16)
 add('metal',rb(.056,.05,.05,.006),0,.064,-.045);add('metal',rb(.056,.05,.04,.006),0,.064,-.275)
 add('dark',rb(.036,.04,.24,.003),0,.064,-.16)
 add('metal',rb(.05,.044,.25,.007),0,.008,-.165);add('dark',rb(.03,.008,.2,.002),0,-.018,-.17)
 for(let i=0;i<11;i++)add('edge',rb(.03,.008,.007,.0015),0,-.019,-.085-i*.0175)
 for(let i=0;i<24;i++)add('edge',rb(.022,.007,.006,.0015),0,.121,.09-i*.0165)
 for(const s of [-1,1]){
 for(let i=0;i<5;i++)add('dark',rb(.004,.022,.006,.001),s*.0255,.01,-.2-i*.016,.5)
 for(let i=0;i<4;i++)add('dark',rb(.004,.006,.026,.002),s*.0283,.093,-.075-i*.05)
 add('edge',cyl(.005,.005,.09,10),s*.022,.036,-.05)
 }
 // Compensator: big slotted octagon and a deep bore
 add('metal',cyl(.041,.041,.1,8),0,.058,-.345,0,0,Math.PI/8);add('edge',cyl(.043,.043,.006,8),0,.058,-.297,0,0,Math.PI/8)
 for(let i=0;i<3;i++)add('dark',rb(.056,.03,.009,.001),0,.088,-.325-i*.021)
 add('dark',cyl(.021,.021,.006,18),0,.058,-.396);add('edge',cyl(.027,.024,.01,18,true),0,.058,-.396)
 // Holo sight on the strap
 add('metal',rb(.034,.012,.06,.003),0,.127,.05);add('metal',rb(.036,.022,.022,.003),0,.138,.072)
 for(const s of [-1,1])add('metal',rb(.005,.044,.03,.002),s*.0205,.152,.036,-.12);add('metal',rb(.046,.006,.03,.002),0,.176,.034)
 add('glass',new T.PlaneGeometry(.036,.038),0,.153,.026)
 // Guard, trigger and grip
 bar(k,'metal',[0,-.008,.062],[0,-.044,.072],.012,.007);bar(k,'metal',[0,-.044,.072],[0,-.046,.115],.012,.007);bar(k,'metal',[0,-.046,.115],[0,-.02,.135],.012,.007)
 add('edge',rb(.006,.026,.006,.002),0,-.016,.098,.35)
 add('poly',rb(.04,.13,.054,.014),0,-.06,.17,-.36);for(let i=0;i<7;i++)add('dark',rb(.042,.003,.03,.001),0,-.02-i*.014,.187+i*.005,-.36)
 add('metal',rb(.044,.014,.06,.004),0,-.122,.194,-.36);add('cyan',rb(.03,.003,.004,.001),0,-.12,.225,-.36)
 // Right hand round the grip
 add('glove',rb(.056,.075,.062,.02),.008,-.055,.188,-.36)
 for(let i=0;i<3;i++){
 add('glove',cap(.0115,.014),.012,-.05-i*.024,.143+i*.009,0,0,Math.PI/2+.25);add('skin',cap(.0092,.013),-.018,-.053-i*.024,.142+i*.009,0,0,Math.PI/2+.4)
 add('knuckle',cap(.0112,.012),.026,-.048-i*.024,.15+i*.008,0,0,Math.PI/2)
 }
 add('glove',cap(.011,.02),.02,-.016,.116,1.3,0,.1);add('skin',cap(.0096,.012),.013,-.018,.099,1.3,0,.2)
 add('glove',cap(.012,.024),-.026,.006,.155,1.25,0,.2)
 cyberArm(k,[.022,-.1,.225],[.15,-.24,.55],.031,.046,-1)
 // Left hand wraps the right
 add('glove',rb(.034,.078,.07,.016),-.032,-.062,.158,-.3,0,.25)
 for(let i=0;i<4;i++){add('glove',cap(.0108,.02),-.008,-.044-i*.021,.122+i*.007,0,0,Math.PI/2-.12);add('skin',cap(.0088,.013),.018,-.041-i*.021,.122+i*.007,0,0,Math.PI/2-.3)}
 cyberArm(k,[-.048,-.095,.19],[-.24,-.27,.42],.03,.045,1)
 k.build(rig,M)
 // Energy coil: eleven turns from hot orange to cyan
 const coil=[],hot=new T.Color(0xff5a18),cold=new T.Color(0x45e6ff)
 for(let i=0;i<13;i++){
 const m=new T.Mesh(new T.TorusGeometry(.0165,.0034,8,20),new T.MeshBasicMaterial());m.position.set(0,.064,-.082-i*.0132);m.userData.c=cold.clone().lerp(hot,i/12);rig.add(m);coil.push(m)
 }
 const core=new T.Mesh(new T.CylinderGeometry(.007,.007,.19,10).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:0xeafcff}));core.position.set(0,.064,-.16);rig.add(core)
 // Six-chamber drum
 const drum=new T.Group();drum.position.set(0,.055,.045);rig.add(drum)
 const d=kit();d.add('metal',cyl(.043,.043,.084,24),0,0,0);d.add('edge',cyl(.0445,.0445,.006,24),0,0,.034);d.add('edge',cyl(.0445,.0445,.006,24),0,0,-.034)
 for(let i=0;i<6;i++){const a=i*Math.PI/3;d.add('dark',cyl(.0125,.0125,.088,12),Math.cos(a)*.026,Math.sin(a)*.026,0);d.add('dark',rb(.014,.006,.05,.002),Math.cos(a+Math.PI/6)*.043,Math.sin(a+Math.PI/6)*.043,0,0,0,a+Math.PI/6+Math.PI/2)}
 d.build(drum,M)
 const off=new T.MeshBasicMaterial({color:0x10262b}),cells=[]
 for(let i=0;i<6;i++){const a=i*Math.PI/3,m=new T.Mesh(rb(.012,.005,.04,.002),M.cyan);m.position.set(Math.cos(a)*.0425,Math.sin(a)*.0425,0);m.rotation.z=a+Math.PI/2;drum.add(m);cells.push(m)}
 const [tex,paint]=screen(96,96,(g,w,h,n,loading)=>{
 g.fillStyle='#04141a';g.fillRect(0,0,w,h);g.strokeStyle='#2bbcd8';g.lineWidth=3;g.strokeRect(3,3,w-6,h-6)
 for(let i=0;i<6;i++){g.fillStyle=!loading&&i<n?(n<2?'#ff5a30':'#7ff4ff'):'#123038';g.fillRect(12+i*12.4,80-i*9-12,9,12+i*9)}
 g.fillStyle='#aef8ff';g.font='bold 30px monospace';g.fillText(loading?'--':n,12,36)
 })
 const face=new T.Mesh(new T.PlaneGeometry(.036,.036),new T.MeshBasicMaterial({map:tex}));face.position.set(0,.062,.2175);face.rotation.x=-.24;rig.add(face)
 const dot=new T.Mesh(new T.CircleGeometry(.0026,14),new T.MeshBasicMaterial({color:0xff3018,transparent:true,blending:T.AdditiveBlending,depthWrite:false,depthTest:false}));dot.position.set(0,.153,.027);dot.renderOrder=5;rig.add(dot)
 let last,spin=0
 return {muzzle:new T.Vector3(0,.058,-.42),update(n,loading,kick,remaining,slow,t){
 const target=(6-n)*Math.PI/3;spin+=(target-spin)*.22;drum.rotation.z=loading?spin+remaining*14:spin
 drum.position.x=loading?-.05*Math.sin(Math.min(1,remaining)*Math.PI):0
 const glowK=.55+.9*Math.min(1.6,kick)+.18*Math.sin(t*7)
 coil.forEach((m,i)=>m.material.color.copy(m.userData.c).multiplyScalar(glowK*(loading?.4+.6*(1-remaining):1)*(1+.35*Math.sin(t*9-i*.7))))
 const id=n+100*Number(loading);if(id!==last){paint(n,loading);last=id;cells.forEach((m,i)=>m.material=!loading&&i<n?M.cyan:off)}
 }}
}
