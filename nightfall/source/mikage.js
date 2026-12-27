import * as T from 'three'
import {V} from './city'
import {tailors} from './troops'
import {trail} from './machines'
import {drive} from './drive'
import {burst,fork,puff} from './sparks'
import {flare,scorch} from './shots'
import {marks} from './duel'
import {body,telling} from './copies'

// The last fight: MIKAGE, who owned Sanei, sold the hunter and has lived on his gene ever since.
//  1  the man: everything the hunter can do, with a red blade, and at a third and two thirds of his health
//     two pictures of himself made of light (one hit and they are gone).
//  2  the growth takes him up: carried on four roots, striking with two more. Twice he goes to the plinth to
//     feed, and nothing hurts him until the hearts that feed him are shot; then he comes down hard.
//  3  it lets him go: on his feet again, in the dark, faster and with nothing left to hide behind.
// The model is his own body with Kurogane's clips (tools/make_mikage.mjs).
export const NAME='MIKAGE',KANJI='御影'
const RED=0xff4a30,GREEN=0x59ffb0,HP=[150,180,100],TOTAL=430
const MOVES=[['shoot','lunge','blast','cut','ghost'],[],['lunge','cut','lunge','ghost','cut','lunge','blast']]
const GROWN=['stab','sweep','roots','stab','slam','roots','sweep','slam']
const TELLS={stab:['ROOT STRIKE','Keep moving. It stabs where you stand',0x59ffb0],sweep:['SWEEP','Jump it, dash through it, or get far away',0xffd257],roots:['ROOTS','Step out from between the lines',0x7fffa8],slam:['FALLS ON YOU','Out of the ring, then jump the wave',0xff6a4a],feed:['FEEDING','Nothing hurts him. Shoot the glowing hearts',0x59ffb0]}
const {damp,clamp,lerp,smoothstep}=T.MathUtils,angle=x=>Math.atan2(Math.sin(x),Math.cos(x)),a=new V(),b=new V(),c=new V(),d_=new V(),up=new V(0,1,0),rand=k=>(Math.random()-.5)*k
// ---------------------------------------------------------------- how he looks
const maps=import.meta.glob('./models/troops/owner_*.webp',{query:'?url',import:'default',eager:true}),pictures={},tl=new T.TextureLoader()
const load=(n,srgb)=>{if(!pictures[n]){const t=pictures[n]=tl.load(maps[`./models/troops/owner_${n}.webp`]);t.flipY=false;t.anisotropy=4;if(srgb)t.colorSpace=T.SRGBColorSpace}return pictures[n]}
// grown: how far the growth is into him; age: his hundred and four years coming back; melt: dust
tailors.mikage=()=>{
 const own={t:{value:0},ghost:{value:0},melt:{value:0},burn:{value:1},old:{value:0},hurt:{value:0},grown:{value:0},age:{value:0}}
 const dress=(m,kind)=>{m.customProgramCacheKey=()=>'mikage'+kind;m.transparent=true;m.onBeforeCompile=s=>{Object.assign(s.uniforms,own)
  s.vertexShader='varying vec3 own;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n own=position*.0001125;')
  s.fragmentShader=`varying vec3 own;uniform float t,ghost,melt,burn,old,hurt,grown,age;
  float wob(vec3 p){return sin(p.x*17.+sin(p.y*13.)*1.7)*sin(p.y*19.+sin(p.z*11.)*1.9)*.5+.25*sin(p.z*41.+p.x*37.)*sin(p.y*43.);}\n`+s.fragmentShader
  .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
  float left_=wob(own*1.9)*.5+.62-own.y*.12;if(melt>0.&&left_<melt*1.35)discard;`)
  .replace('#include <color_fragment>',`#include <color_fragment>
  {float grey=dot(diffuseColor.rgb,vec3(.4,.45,.15));${kind==='hair'?'diffuseColor.rgb=mix(vec3(.11,.085,.075)*(.5+grey*2.2),vec3(.66,.66,.64)*(.35+grey*2.4),age);':kind==='skin'?`float line=1.-smoothstep(0.,.05,abs(sin(own.y*340.+6.*sin(own.x*46.)+3.*sin(own.x*150.))));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.92,.88,.82)*grey*1.12*(1.-.42*line),age*.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.95,.82)*grey,grown*.35);`:'diffuseColor.rgb*=1.-.35*grown*smoothstep(.2,.7,wob(own*2.));'}}`)
  .replace('#include <opaque_fragment>',`
  {vec3 eye=normalize(vViewPosition),upw=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float rim=pow(1.-abs(dot(normal,eye)),2.8);
  outgoingLight+=diffuseColor.rgb*vec3(.20,.22,.23)*(.55+.5*dot(normal,upw))+mix(vec3(.30,.09,.06),vec3(.10,.40,.24),grown)*rim*(.35+.65*max(0.,dot(normal,upw)+.3))*(1.-age*.6);
  float v=1.-smoothstep(0.,${kind==='skin'?'.10':'.06'},abs(wob(own*${kind==='skin'?'3.1':'1.5'})));float beat=.55+.45*sin(t*3.1-own.y*7.);
  outgoingLight+=vec3(.10,1.,.50)*v*beat*burn*${kind==='skin'?'(.05+.8*grown)':kind==='hair'?'0.':'.62*grown'}*(1.-age);
  outgoingLight+=vec3(1.,.8,.7)*hurt*rim;if(melt>0.)outgoingLight+=vec3(1.,.62,.28)*(1.-smoothstep(0.,.10,left_-melt*1.35))*1.1;
  outgoingLight=mix(outgoingLight,vec3(.42,.12,.08)*rim*1.7,ghost);diffuseColor.a=mix(1.,.05+.55*rim,ghost);}
  #include <opaque_fragment>`)};return m}
 const full=(part,o,kind)=>{const orm=load(part+'_orm');return dress(new T.MeshStandardMaterial({map:load(part+'_base',true),normalMap:load(part+'_normal'),normalScale:new T.Vector2(1.05,1.05),aoMap:orm,roughnessMap:orm,metalnessMap:orm,roughness:1,metalness:1,...o}),kind)}
 const out={p_body:full('body',{envMapIntensity:.9},'skin'),p_gear:full('gear',{envMapIntensity:1.2},'suit'),p_hair:dress(new T.MeshStandardMaterial({map:load('hair',true),alphaTest:.42,side:T.DoubleSide,roughness:.46}),'hair'),
  led:new T.MeshBasicMaterial({color:0xff2418,transparent:true}),p_eyes:new T.MeshBasicMaterial({color:0xff3020,transparent:true})}
 out.all=Object.values(out);out.own=own;return out
}
// ---------------------------------------------------------------- roots that move
// N of them in one draw: each a curve through four places, thick at the first of them.
function roots(root,N){
 const tube=new T.CylinderGeometry(1,1,1,8,26,true).translate(0,.5,0),g=new T.InstancedBufferGeometry();g.index=tube.index;g.setAttribute('position',tube.attributes.position);g.instanceCount=N
 const at=[0,1,2,3].map(i=>{const q=new T.InstancedBufferAttribute(new Float32Array(N*3),3);q.setUsage(T.DynamicDrawUsage);g.setAttribute('a'+i,q);return q}),size=new T.InstancedBufferAttribute(new Float32Array(N*3),3);g.setAttribute('size',size)
 const u={t:{value:0},on:{value:1},fogColor:{value:new T.Color()},fogDensity:{value:.012}},m=new T.Mesh(g,new T.ShaderMaterial({uniforms:u,
  vertexShader:`attribute vec3 a0,a1,a2,a3,size;varying vec3 n,e;varying float r,y;void main(){float u=position.y,k=1.-u;vec3 c=k*k*k*a0+3.*k*k*u*a1+3.*k*u*u*a2+u*u*u*a3,d=normalize(k*k*(a1-a0)+2.*k*u*(a2-a1)+u*u*(a3-a2)+vec3(1e-4)),s=normalize(cross(d,vec3(.31,.17,.93))),q=cross(s,d);
   r=u*size.z;float w=mix(size.x,size.y,pow(u,.75))*(1.+.16*sin(r*9.+size.x*70.)+.08*sin(r*23.));vec3 o=s*position.x+q*position.z;vec4 v=modelViewMatrix*vec4(c+o*w,1.);n=normalMatrix*o;e=-v.xyz;y=o.y;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform float t,on,fogDensity;uniform vec3 fogColor;varying vec3 n,e;varying float r,y;void main(){vec3 N=normalize(n),E=normalize(e);float f=max(0.,dot(N,E)),rim=pow(1.-f,2.4),wet=pow(max(0.,dot(N,normalize(E+vec3(.2,.8,.3)))),36.),go=pow(.5+.5*sin(r*2.2-t*7.),8.),seam=smoothstep(.88,1.,sin(N.x*5.+N.y*4.+r*5.+sin(r*8.3+N.z*3.)*1.6));
   vec3 c=vec3(.022,.032,.028)*(.8+.2*sin(r*17.))*(.85+.5*y)+vec3(.10,.17,.14)*rim*.6+vec3(.5,.62,.58)*wet*.55+vec3(.10,.95,.45)*on*(seam*(.16+.9*go)+go*(.24+.45*rim));c=mix(c,vec3(.05,.045,.04)+rim*.03,(1.-on)*.8);float q=length(e)*fogDensity;gl_FragColor=vec4(mix(fogColor,c,exp(-q*q)),1.);
   #include <colorspace_fragment>
  }`}));m.frustumCulled=false;m.visible=false;root.add(m)
 return {mesh:m,u,set(i,p0,p1,p2,p3,r0,r1){[p0,p1,p2,p3].forEach((p,j)=>at[j].setXYZ(i,p.x,p.y,p.z));size.setXYZ(i,r0,r1,p0.distanceTo(p3)*1.3)},send(){for(const q of at)q.needsUpdate=true;size.needsUpdate=true}}
}
// ----------------------------------------------------------------
// level: plinth [x, z], grow (its hearts: part 1 feeds him first, part 2 second), mood(n)
export function mikage(level,ctx,env){
 const root=level.root,[px,pz]=level.plinth,fight={lead:null,old:null,solo:false,fell(){}};let phase='quiet',stage=0,split=0,t=0
 const look=['1.,.10,.05','1.,.70,.55'],me=body(level,ctx,0,fight,{actor:'mikage',name:NAME,color:RED,edge:0xff9a80,ribbon:look,harm:1.15,pace:()=>stage===2?1.3:1.14,moves:()=>MOVES[stage],fall:fell,bare:()=>phase!=='fight'||stage===1})
 const shades=[1,2].map(i=>body(level,ctx,i%2,fight,{actor:'mikage',name:NAME,color:RED,edge:0xff9a80,ribbon:look,harm:.45,pace:()=>1,moves:()=>['shoot','lunge','cut'],fall:e=>gone(e),pale:.34}))
 const {k,e,st}=me,g=level.grow,arms=roots(root,6),fx=marks(root),lanes=[fx,marks(root),marks(root)].map(m=>m.line)
 for(const m of lanes)m.material.color.setHex(GREEN);fx.ring.material.color.setHex(GREEN);fx.wave.material.color.setHex(0x9fffd0)
 // Spikes: three rows of them that come up through the floor
 const LONG=12,spikes=new T.InstancedMesh(new T.ConeGeometry(.24,1.9,7).translate(0,.8,0),new T.MeshStandardMaterial({color:0x14201b,roughness:.35,metalness:.1,emissive:0x05301d}),3*LONG),o=new T.Object3D();spikes.frustumCulled=false;spikes.visible=false;root.add(spikes)
 const spike=(i,x,z,h,q)=>{o.position.set(x,-1.9+1.9*h,z);o.rotation.set(.35*Math.sin(i*7.3),i*2.4,.35*Math.cos(i*5.1));o.scale.set(1,.7+.5*q,1);o.updateMatrix();spikes.setMatrixAt(i,o.matrix)}
 // ---------------------------------------------------------------- the first and the last of it
 function gone(x){const s=shades.find(q=>q.e===x);if(!s||!s.k.g.visible)return;s.clear();for(let i=0;i<5;i++)puff(a.set(x.p.x+rand(.6),.5+Math.random()*1.2,x.p.z+rand(.6)),.5,.6,0x7a2a20);burst(a.set(x.p.x,1.2,x.p.z),up,24,5,0xff7a5a);ctx.sound('cloak',x.p,.8,1.4)}
 function mirror(){
  split++;ctx.say('THREE OF HIM  //  TWO ARE ONLY LIGHT',3);ctx.sound('cloak',k.p,1.3);const h=Math.atan2(ctx.player.x-k.p.x,ctx.player.z-k.p.z)
  shades.forEach((s,i)=>{const w=h+(i?-1:1)*Math.PI/2;a.set(k.p.x+Math.sin(w)*3.4,0,k.p.z+Math.cos(w)*3.4);if(!ctx.free(a))a.set(k.p.x+Math.sin(w)*1.2,0,k.p.z+Math.cos(w)*1.2);s.k.p.copy(a);s.k.g.rotation.y=k.g.rotation.y;s.begin(1);s.left=15;for(let j=0;j<4;j++)puff(b.set(a.x+rand(.6),.6+Math.random(),a.z+rand(.6)),.5,.6,0x7a2a20)})
 }
 function fell(){
  for(const s of shades)gone(s.e);k.p.y=0;k.play('kneel',{fade:.3});burst(a.set(k.p.x,1.1,k.p.z),up,40,5,0xff8a6a);ctx.kick(1.4)
  if(stage===0){phase='rise';t=0;ctx.say('IT HEARS HIM',2.4);ctx.sound('walkerGroan',k.p,.9,.8)}else{phase='down';ctx.slow(.9,.2);ctx.say('MIKAGE IS ON HIS KNEES',3.2);ctx.sound('wallSlam',k.p,.7,.7)}
 }
 // ---------------------------------------------------------------- carried by the growth
 const w={act:'idle',t:0,left:0,step:0,hover:0,fed:0,hit:false,n:0,circle:1,spin:0,cool:0},from=new V(),to=new V(),spot=new V(),base=new V(),tips=[new V(),new V()],goals=[new V(),new V()]
 const feet=[.75,-.75,2.35,-2.35].map(q=>({q,p:new V(),a:new V(),b:new V(),t:1}));let wave=null,rows=null,reach=1
 const go=(n,left,clip,opt)=>{w.act=n;w.t=0;w.left=left;w.hit=false;if(clip)k.play(clip,opt)},quiet=()=>{for(const m of lanes)m.visible=false;fx.ring.visible=false}
 const hurtBy=(damage,at,push=5)=>{if(drive.dash>0){ctx.say('EVADED',.8);return false}ctx.wound(damage,at);ctx.kick(1.7);const x=ctx.player.x-at.x,z=ctx.player.z-at.z,l=Math.hypot(x,z)||1;ctx.knock(x/l*push,z/l*push);ctx.sound('wallSlam',at,.8);return true}
 // The nearest ground to q that he can stand on
 const ground=q=>{if(ctx.free(q))return q;const h=Math.atan2(ctx.player.x-q.x,ctx.player.z-q.z);for(let far=.4;far<4.5;far+=.4)for(let i=0;i<12;i++){const w=h+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/6;c.set(q.x+Math.sin(w)*far,q.y,q.z+Math.cos(w)*far);if(ctx.free(c))return q.copy(c)}return q}
 function choose(p){
  if(!w.fed||w.fed===1&&e.hp<=HP[1]*.5){feed();return}
  const n=Math.hypot(p.x-k.p.x,p.z-k.p.z)>12.5?'slam':GROWN[w.step++%GROWN.length];quiet()
  if(n==='stab'){w.n=3;aim(p)}
  else if(n==='sweep'){go('sweep',.95,'heavy',{fade:.2,once:true,again:true,rate:.8});ctx.sound('punchCharge',k.p,1);w.spin=k.g.rotation.y+Math.PI}
  else if(n==='roots'){go('roots',1.0,'shoot',{fade:.2});rows=null;const h=Math.atan2(p.x-k.p.x,p.z-k.p.z);lanes.forEach((m,i)=>{m.userData.h=h+[-.42,0,.42][i]});ctx.sound('walkerGroan',k.p,.7,1.3)}
  else{from.copy(k.p);ground(to.set(p.x,0,p.z));go('slam',1.05+Math.min(.5,from.distanceTo(to)*.018),'lunge',{fade:.2,rate:.5});ctx.sound('punchCharge',k.p,1.1)}
 }
 function aim(p){go('stab',w.n===3?.78:.52,'slashA',{fade:.12,once:true,again:true,rate:.8});spot.set(p.x+drive.vx*.12,0,p.z+drive.vz*.12);w.arm=w.n%2}
 const FOOD=[1,2],part=()=>FOOD[Math.max(0,w.fed-1)]
 function feed(){w.fed++;quiet();for(const h of g.list)if(h.e.part===part()){h.e.asleep=false}g.want[part()]=1;from.copy(k.p);go('feed',99,'talk',{fade:.3});w.cool=2.4;ctx.say('HE IS FEEDING  //  SHOOT THE GLOWING HEARTS',4);ctx.sound('walkerGroan',k.p,1,.8)}
 function crash(){g.want[part()]=0;from.copy(k.p);ground(to.copy(k.p));go('crash',5.2,'stunned',{fade:.15});ctx.sound('wallSlam',k.p,1.3);ctx.kick(1.8);ctx.quake(1);ctx.life(20);ctx.say('HE IS DOWN  //  HIT HIM NOW',3)}
 function harm(amount,kind){
  if(phase!=='fight'||!e.hp)return 0
  if(w.act==='feed'){burst(a.set(k.p.x+rand(.6),k.p.y+1+rand(.6),k.p.z+.4),up,5,3,0x9fffd8);if(w.cool2<=0){w.cool2=3;ctx.say('NOTHING GETS THROUGH  //  THE HEARTS ARE FEEDING HIM',2.4)}return 0}
  e.flinch=.12;if(k.coat)k.coat.own.hurt.value=1;e.stun=0;if(kind==='heavy')amount*=2;if(kind==='blast')amount*=1.4;if(w.act==='crash')amount*=1.5;if(ctx.player.distanceTo(k.p)>22)amount*=.4
  e.hp=Math.max(w.fed<2?HP[1]*.45:0,e.hp-amount);if(!e.hp)drop();return amount
 }
 // It lets go of him
 function drop(){quiet();fx.wave.visible=false;wave=rows=null;spikes.visible=false;phase='fall';t=0;g.want.fill(0);from.copy(k.p);ground(to.copy(k.p));k.play('stunned',{fade:.2});ctx.slow(1.1,.18);ctx.say('IT LETS HIM GO',3);ctx.sound('walkerGroan',k.p,1.2,.6);ctx.kick(2);for(let i=0;i<10;i++)fork(a.set(k.p.x+rand(2),k.p.y+Math.random()*2,k.p.z+rand(2)),1.2,0x59ffb0)}
 const man={take:e.take,open:e.open,shove:e.shove},ray=new T.Ray(),near=new V(),low=new V(),high=new V()
 e.take=(n,q)=>stage===1?harm(n,q):phase==='fight'?man.take(n,q):0
 e.open=()=>phase==='fight'&&(stage===1?w.act!=='feed'&&w.act!=='slam':man.open())
 e.shove=(way,how)=>{if(stage!==1)return man.shove(way,how);if(!e.open())return;harm(12,'punch');ctx.move(k.p,way.x*.9,way.z*.9)}
 const probe=(o_,d)=>{ray.set(o_,d);const q=ray.distanceSqToSegment(low.set(k.p.x,k.p.y+.15,k.p.z),high.set(k.p.x,k.p.y+1.75,k.p.z),near);if(q>.36)return null;return {dist:near.distanceTo(o_),point:near.clone()}}
 function strike(p){
  const far=Math.hypot(p.x-spot.x,p.z-spot.z);ctx.sound('wallSlam',spot,.8,1.2);burst(a.set(spot.x,.1,spot.z),up,18,5,0x9fffc8);scorch(a,up,.9);for(let i=0;i<3;i++)puff(b.set(spot.x+rand(.6),.2,spot.z+rand(.6)),.5,.7,0x2a3a33);ctx.kick(.5);if(far<1.25)hurtBy(28,spot)
 }
 function run(dt,p,time){
  const d=Math.hypot(p.x-k.p.x,p.z-k.p.z);w.t+=dt;w.cool2=(w.cool2||0)-dt;const {act,left}=w,u=Math.min(1,w.t/left);let high_=1.15+.10*Math.sin(time*1.7)
  const face=r=>{k.g.rotation.y+=angle(Math.atan2(p.x-k.p.x,p.z-k.p.z)-k.g.rotation.y)*(1-Math.exp(-dt*r))}
  if(act==='idle'){
   face(6);const h=k.g.rotation.y,v=2.6*w.circle,q=clamp((d-6.2)*.8,-2.4,d>11?7.5:3.6),x=(Math.cos(h)*v+Math.sin(h)*q)*dt,z=(-Math.sin(h)*v+Math.cos(h)*q)*dt;a.copy(k.p);ctx.move(k.p,x,z);if(Math.hypot(a.x-k.p.x,a.z-k.p.z)<Math.hypot(x,z)*.4)w.circle*=-1
   if(w.t>left)choose(p)
  }else if(act==='rest'){face(3);high_=.62;if(w.t>left){w.circle=Math.random()<.5?1:-1;go('idle',.9+Math.random()*.7,'idle',{fade:.4})}}
  else if(act==='stab'){
   face(9);fx.ring.visible=!w.hit;fx.ring.position.set(spot.x,.03,spot.z);fx.ring.scale.setScalar(1.25+.6*(1-u));fx.ring.material.opacity=.35+.55*u;if(!w.hit&&w.t<left*.55)spot.lerp(a.set(p.x,0,p.z),1-Math.exp(-dt*7))
   if(!w.hit&&w.t>left){w.hit=true;strike(p)}if(w.t>left+.22){if(--w.n>0)aim(p);else{fx.ring.visible=false;go('rest',1.5,'idle',{fade:.3})}}
  }else if(act==='sweep'){
   if(w.t<left){face(5);high_=.8;fx.ring.visible=true;fx.ring.position.set(k.p.x,.03,k.p.z);fx.ring.scale.setScalar(6.4);fx.ring.material.opacity=.25+.6*u}
   else{const was=w.spin;w.spin+=dt*Math.PI*2/.72;if(!w.swung){w.swung=true;ctx.sound('dash',k.p,1.2,.7);ctx.kick(.5)}const h=Math.atan2(p.x-k.p.x,p.z-k.p.z);let q=angle(h-was);if(q<0)q+=Math.PI*2;if(!w.hit&&d<6.7&&q<=w.spin-was){w.hit=true;if(drive.feet<.32)hurtBy(30,k.p,7);else ctx.say('CLEARED IT',.8)}
    a.set(k.p.x+Math.sin(w.spin)*6.2,.4,k.p.z+Math.cos(w.spin)*6.2);trail(b.set(k.p.x+Math.sin(was)*6.2,.4,k.p.z+Math.cos(was)*6.2),a,0x3fe0a0,.08,.08,.3);if(w.t>left+.74){fx.ring.visible=w.swung=false;go('rest',1.6,'idle',{fade:.3})}}
  }else if(act==='roots'){
   if(w.t<left){face(4);lanes.forEach(m=>{m.visible=true;m.position.set(k.p.x,.03,k.p.z);m.rotation.y=m.userData.h;m.scale.set(1.3,1,13.5);m.material.opacity=.16+.42*u})}
   else if(!rows){rows={t:0,x:k.p.x,z:k.p.z,h:lanes.map(m=>m.userData.h),hit:false};for(const m of lanes)m.visible=false;ctx.sound('wallSlam',k.p,1,.8);ctx.kick(1);ctx.quake(.5)}else if(w.t>left+1.1)go('rest',1.3,'idle',{fade:.3})
  }else if(act==='slam'){
   if(w.t<.5){face(8);high_=.5;ground(to.lerp(a.set(p.x,0,p.z),1-Math.exp(-dt*6)))}else{const q=clamp((w.t-.5)/(left-.5),0,1);k.p.x=lerp(from.x,to.x,q*q*(3-2*q));k.p.z=lerp(from.z,to.z,q*q*(3-2*q));k.p.y=1.1*(1-q)+4.4*4*q*(1-q);high_=null}
   if(w.t<.5)from.copy(k.p);fx.ring.visible=true;fx.ring.position.set(to.x,.03,to.z);fx.ring.scale.setScalar(2.7);fx.ring.material.opacity=.3+.6*u
   if(w.t>=left){k.p.y=.1;fx.ring.visible=false;ctx.sound('frag',k.p,.9);ctx.kick(2.2);ctx.quake(.8);burst(a.set(k.p.x,.2,k.p.z),up,44,7,0x9fffc8);scorch(a,up,1.8);flare(a.clone().setY(.8),130,GREEN,5,16);if(Math.hypot(p.x-k.p.x,p.z-k.p.z)<2.6)hurtBy(38,k.p,8);wave={x:k.p.x,z:k.p.z,r:.8,hit:false};go('rest',1.9,'stunned',{fade:.2})}
  }else if(act==='feed'){
   const q=smoothstep(w.t,0,1.5);k.p.x=lerp(from.x,px,q);k.p.z=lerp(from.z,pz,q);high_=2.0+.15*Math.sin(time*1.3);face(5);for(const h of g.list)if(h.e.part===part()&&h.e.hp&&Math.random()<dt*7)fork(a.copy(h.e.p).lerp(b.set(k.p.x,k.p.y+1.2,k.p.z),Math.random()),.9,0x59ffb0)
   // From up there it still reaches for him
   w.cool-=dt;if(w.cool<.7&&!w.poke){w.poke=true;spot.set(p.x,0,p.z);w.arm=1-(w.arm||0)}
   if(w.poke){fx.ring.visible=true;fx.ring.position.set(spot.x,.03,spot.z);fx.ring.scale.setScalar(1.25+.8*Math.max(0,w.cool));fx.ring.material.opacity=.8-Math.max(0,w.cool)*.6;if(w.cool<=0){strike(p);w.cool=2.5;w.poke=false;fx.ring.visible=false;w.lash=.25}}
   if(w.t>1.5&&g.dead(part())){w.poke=false;quiet();crash()}
  }else if(act==='crash'){high_=.05;const q=Math.min(1,w.t/.35);k.p.x=lerp(from.x,to.x,q);k.p.z=lerp(from.z,to.z,q);if(w.t>left)go('rest',.5,'idle',{fade:.4})}
  w.lash=(w.lash||0)-dt
  if(high_!=null)k.p.y=damp(k.p.y,high_,act==='crash'?14:5,dt)
  if(wave){wave.r+=8.5*dt;const far=Math.hypot(p.x-wave.x,p.z-wave.z);if(!wave.hit&&Math.abs(far-wave.r)<.5){wave.hit=true;if(drive.feet<.32&&!(drive.dash>0))hurtBy(24,b.set(wave.x,0,wave.z));else ctx.say('CLEARED IT',.8)}fx.wave.visible=wave.r<10;fx.wave.position.set(wave.x,.02,wave.z);fx.wave.scale.set(wave.r,1,wave.r);fx.wave.material.opacity=.75*(1-wave.r/10);if(wave.r>10)wave=null}else fx.wave.visible=false
  if(rows){rows.t+=dt;spikes.visible=true;for(let i=0;i<3;i++)for(let j=0;j<LONG;j++){const q=rows.t-j*.035,h=q<0?0:Math.min(1,q/.07)*(1-smoothstep(q,.55,.95)),r=1.6+j*1.05;spike(i*LONG+j,rows.x+Math.sin(rows.h[i])*r,rows.z+Math.cos(rows.h[i])*r,h,Math.abs(Math.sin(j*3.7+i)));if(!rows.hit&&q>0&&q<.3){const x=rows.x+Math.sin(rows.h[i])*r,z=rows.z+Math.cos(rows.h[i])*r;if(Math.hypot(p.x-x,p.z-z)<.85){rows.hit=true;hurtBy(30,b.set(x,0,z),4)}}}spikes.instanceMatrix.needsUpdate=true;if(rows.t>1.5){rows=null;spikes.visible=false}}
 }
 // Where the roots that carry him stand, and what the two at his shoulders are doing
 function carry(dt,time,grow=1){
  const h=k.g.rotation.y,fx_=Math.sin(h),fz=Math.cos(h);base.set(k.p.x-fx_*.14,k.p.y+1.22,k.p.z-fz*.14);reach=grow;arms.mesh.visible=grow>.01;arms.u.t.value=time
  feet.forEach((f,i)=>{const q=h+f.q,r=1.75+(w.act==='crash'?.8:0);a.set(k.p.x+Math.sin(q)*r,0,k.p.z+Math.cos(q)*r);const air=k.p.y>1.9;if(air){f.p.lerp(a.setY(k.p.y-1.2),1-Math.exp(-dt*9));f.t=1}
   else{if(f.t>=1&&(Math.hypot(a.x-f.p.x,a.z-f.p.z)>1.05||f.p.y>.02)&&feet[i^1].t>=1){f.t=0;f.a.copy(f.p);f.b.copy(a).addScaledVector(b.copy(a).sub(f.p).setY(0).normalize(),.45)}if(f.t<1){f.t=Math.min(1,f.t+dt/.2);f.p.lerpVectors(f.a,f.b,f.t);f.p.y=.55*Math.sin(Math.PI*f.t)+f.a.y*(1-f.t);if(f.t>=1){f.p.y=0;if(Math.random()<.5)ctx.sound('clank',f.p,.16,.6);puff(b.set(f.p.x,.06,f.p.z),.25,.4,0x2a322e)}}}
   b.set(base.x+Math.sin(q)*.95,base.y+1.15,base.z+Math.cos(q)*.95);c.set(f.p.x+Math.sin(q)*.35,f.p.y+1.5,f.p.z+Math.cos(q)*.35);const s=1-grow;arms.set(i,base,b.lerp(base,s),c.lerp(base,s),d_.copy(f.p).lerp(base,s),.17,.045)})
  tips.forEach((q,i)=>{const s=i?-1:1,mine=w.arm===i,sw=time*1.3+i*2;let rate=5
   goals[i].set(base.x+fz*s*1.5+fx_*(.5+.3*Math.sin(sw)),base.y+1.1+.35*Math.sin(sw*1.3),base.z-fx_*s*1.5+fz*(.5+.3*Math.sin(sw)))
   const down=w.act==='stab'&&mine&&w.hit||w.act==='feed'&&w.lash>0&&mine,wind=w.act==='stab'&&mine&&!w.hit||w.act==='feed'&&w.poke&&mine
   if(down){goals[i].set(spot.x,.05,spot.z);rate=40}else if(wind){goals[i].set(base.x+fx_*1.2+fz*s*.5,base.y+2.1,base.z+fz*1.2-fx_*s*.5);rate=8}
   else if(w.act==='sweep'&&i===0){const far=w.t>w.left?6.2:2.4;goals[i].set(k.p.x+Math.sin(w.spin)*far,w.t>w.left?.4:1.6,k.p.z+Math.cos(w.spin)*far);rate=w.t>w.left?60:7}
   else if(w.act==='crash'){goals[i].set(base.x+fz*s*2.2,.06,base.z-fx_*s*2.2);rate=8}
   q.lerp(goals[i],1-Math.exp(-dt*rate));const long=down||w.act==='sweep'&&i===0&&w.t>w.left,u=1-grow
   b.set(base.x+fz*s*.5,base.y+(long?.7:1.3),base.z-fx_*s*.5);c.lerpVectors(base,q,.62);c.y=long&&w.act==='sweep'?.9:Math.max(q.y+.9,c.y+.8);arms.set(4+i,base,b.lerp(base,u),c.lerp(base,u),d_.copy(q).lerp(base,u),.15,.03)})
  arms.send()
 }
 const at=[px,pz],stand=()=>{k.g.visible=true;k.p.set(at[0],0,at[1]+1.6);k.g.rotation.y=0}
 const api={e,k,two:[me,...shades],name:NAME,kanji:KANJI,w,get phase(){return phase},get stage(){return stage},get act(){return stage===1&&phase==='fight'?w.act:st.act},get down(){return phase==='down'||phase==='over'},shield:()=>0,
  hp:()=>(phase==='ready'?TOTAL:phase==='rise'?HP[1]+HP[2]:phase==='fall'?HP[2]:e.hp+HP.slice(stage+1).reduce((n,q)=>n+q,0))/TOTAL,
  tell(){if(phase!=='fight')return null;if(stage!==1)return telling([me,...shades]);const n=w.act;return TELLS[n]&&!(w.t>w.left)?[...TELLS[n],n==='feed'?1:Math.min(1,w.t/w.left)]:null},
  order(n){if(stage===1){w.step=GROWN.indexOf(n);choose(ctx.player)}},
  // He waits by the plinth
  ready(){if(phase!=='quiet')return;phase='ready';stand();me.hold();k.play('idle',{fade:0})},
  come(){phase='fight';stage=split=0;stand();level.mood(0);me.begin(HP[0])},
  // u: how far the growth has him, 0 to 1. For the film that shows it.
  lift(u,dt,time){k.g.visible=true;phase='rise';stage=1;k.p.set(px,lerp(.1,1.5,smoothstep(u,.35,1)),pz+.0);if(k.coat)k.coat.own.grown.value=u;level.mood(Math.min(1,u*1.4));if(u<.05)feet.forEach(f=>{f.p.set(px+Math.sin(f.q)*1.6,0,pz+Math.cos(f.q)*1.6);f.t=1});carry(dt,time,smoothstep(u,.05,.7))},
  rise(){phase='fight';stage=1;me.hold();e.hp=e.max=HP[1];e.stun=0;Object.assign(w,{step:0,fed:0,cool2:0,poke:false,swung:false});k.p.set(px,1.5,pz);if(k.coat)k.coat.own.grown.value=1;level.mood(1);e.probe=probe;if(!ctx.enemies.includes(e))ctx.enemies.push(e);feet.forEach(f=>{f.p.set(px+Math.sin(f.q)*1.6,0,pz+Math.cos(f.q)*1.6);f.t=1});go('idle',1.2,'idle',{fade:.3})},
  over(){phase='over';k.g.visible=false;arms.mesh.visible=false},
  clear(){phase='quiet';stage=0;for(const m of [me,...shades])m.clear();e.probe=undefined;arms.mesh.visible=spikes.visible=fx.wave.visible=false;wave=rows=null;quiet();if(k.coat)for(const n of ['grown','age','melt'])k.coat.own[n].value=0;for(const h of g.list)h.e.asleep=h.e.part>0},
  tick(dt,p,time){
   if(phase==='quiet'||phase==='over')return
   for(const m of api.two)if(m.k.coat&&env&&!m.k.coat.lit){m.k.coat.lit=true;for(const q of m.k.coat.all)if(q.isMeshStandardMaterial){q.envMap=env;q.needsUpdate=true}}
   if(phase==='fight'&&stage===1)run(dt,p,time)
   if(phase==='fall'){t+=dt;arms.u.on.value=Math.max(0,1-t/1.2);k.p.y=Math.max(0,from.y*(1-(t/.55)**2));k.p.x=lerp(from.x,to.x,Math.min(1,t/.5));k.p.z=lerp(from.z,to.z,Math.min(1,t/.5));if(t>2.6){phase='fight';stage=2;fight.old=e;arms.mesh.visible=false;arms.u.on.value=1;e.probe=undefined;level.mood(2);ctx.life(40);ctx.say('NOTHING LEFT TO HIDE BEHIND',3);k.p.y=0;me.begin(HP[2])}}
   if(phase==='fight'&&stage===0&&(split===0&&e.hp<=HP[0]*.66||split===1&&e.hp<=HP[0]*.33))mirror()
   for(const s of shades)if(s.k.g.visible){s.tick(dt,p,time);if((s.left-=dt)<0)gone(s.e)}
   if(stage===1&&(phase==='fight'||phase==='fall'))carry(dt,time,phase==='fall'?Math.max(0,1-smoothstep(t,.9,2.4)):1)
   me.tick(dt,p,time);if(stage===1)k.shade.visible=false;if(k.coat)k.coat.own.grown.value=damp(k.coat.own.grown.value,stage===1?1:stage===2?.45:0,2,dt)
  }}
 if(phase==='quiet')api.clear();return api
}
