import * as T from 'three'
import {kit,white,bone,steel,ink,STEEL,PAINT} from './kit'
import {glow} from './city'

// Sanei keeps its androids under the floor. Each has an armoured hatch, flush with the
// tiles and ringed with warning stripes; when one is called the hatch parts, a white
// capsule comes up out of the shaft and its doors roll round to let the machine out. The
// empty capsule stays standing, good cover for either side.
const HATCH=1.66,R=.66,TALL=2.5,DEEP=2.75
const PART=.42,RISE=.95,ROLL=.42 // seconds: hatch, capsule, doors
export const OUT=PART+RISE+ROLL*.55 // when the android is free to step out
const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
// The shaft is painted on a flat square: each pixel looks down into a lit well.
const shaft=()=>new T.ShaderMaterial({uniforms:{open:{value:0},cap:{value:DEEP},accent:{value:new T.Color(0xff2a12)},time:{value:0}},
 vertexShader:'varying vec3 p,e;void main(){p=position;e=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform float open,cap,time;uniform vec3 accent;varying vec3 p,e;
 void main(){
 float h=${(HATCH/2).toFixed(3)};if(abs(p.x)>h*open)discard;
 vec3 d=normalize(p-e);vec3 q=p/h;
 float tx=((d.x>0.?h:-h)-p.x)/d.x,ty=((d.y>0.?h:-h)-p.y)/d.y,tz=cap/max(.001,-d.z),t=min(tz,min(tx,ty));
 vec3 at=p+d*t;float deep=-at.z;
 vec3 c;
 if(t==tz){float r=length(at.xy);c=vec3(.5,.53,.55)*(1.-.18*cap)*(.55+.45*step(.12,abs(r-.42)));c=mix(vec3(.03),c,step(r,.72));}
 else{
 float side=t==tx?at.y:at.x;float rib=step(.12,fract(deep*2.6)),post=step(.07,abs(abs(side)-h*.62));
 c=vec3(.10,.115,.125)*(.35+.65*rib)*(.5+.5*post)*exp(-deep*.35);
 float ring=smoothstep(.045,.0,abs(fract(deep*.9-.15)-.5)*1.1);c+=accent*ring*(1.1+.5*sin(time*11.))*exp(-deep*.25);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`})
let turning
export function floorVault(k,x,z){
 const {block,lamp,sticker}=k,h=HATCH/2
 // Let into the floor: a steel frame, light strips and painted warnings
 for(const s of [-1,1]){
 block(x+s*(h+.07),.012,z,.14,.03,HATCH+.28,steel);block(x,.012,z+s*(h+.07),HATCH+.28,.03,.14,steel)
 lamp(x+s*(h+.07),.03,z,.02,.006,HATCH-.1,0xff5a30);lamp(x,.03,z+s*(h+.07),HATCH-.1,.006,.02,0xff5a30)
 for(const q of [-1,1]){block(x+s*(h+.07),.022,z+q*(h+.07),.2,.04,.2,0x3b4248);lamp(x+s*(h+.07),.044,z+q*(h+.07),.07,.01,.07,0xffa030)}
 sticker('stripes',x+s*(h+.32),.013,z,HATCH,.36,Math.PI/2,true);sticker('stripes',x,.0135,z+s*(h+.32),HATCH+1,.36,0,true)
 }
 const g=new T.Group();g.position.set(x,0,z);k.root.add(g)
 const part=(parent=g)=>{const o=new T.Group();parent.add(o);const q=kit(o,{material:k.material,accent:0xff3a1c});return [o,q]}
 // Two hatch leaves, hinged at nothing: they draw back under the frame
 const leaves=[-1,1].map(s=>{
 const [o,q]=part();o.position.x=s*h
 q.block(-s*h/2,.014,0,h-.012,.026,HATCH-.02,0x767f85,{coat:STEEL});q.block(-s*.05,.02,0,.08,.03,HATCH-.04,ink,{coat:STEEL})
 for(const a of [-1,1]){q.block(-s*h*.55,.028,a*h*.55,.52,.012,.44,0x59636a,{coat:STEEL});q.sticker('stripes',-s*h*.55,.036,a*h*.55,.46,.2,0,true)}
 q.block(-s*h*.86,.03,0,.05,.024,.5,0x2a3036,{coat:STEEL});q.sticker('hazard',-s*h*.5,.03,0,.3,.3,0,true);q.finish();return o
 })
 const well=new T.Mesh(new T.PlaneGeometry(HATCH,HATCH),shaft());well.rotation.x=-Math.PI/2;well.position.y=.0145;well.visible=false;g.add(well)
 // The capsule: eight sides, five of them wall and three of them door
 const [pod,q]=part(),wide=2*R*Math.tan(Math.PI/8)+.012,at=(a,r=R)=>[Math.sin(a)*r,Math.cos(a)*r]
 for(let i=0;i<4;i++){const a=i*Math.PI/4;q.block(0,.08,0,wide,.16,2*R+.06,0x3a4248,{ry:a,coat:STEEL});q.block(0,TALL-.12,0,wide,.24,2*R+.08,white,{ry:a});q.block(0,TALL+.02,0,wide*.7,.06,2*R*.7,steel,{ry:a});q.lamp(0,.172,0,wide*.86,.01,2*R-.2,0x9fd8e4,{ry:a})}
 for(let i=2;i<=6;i++){
 const a=i*Math.PI/4,[px,pz]=at(a)
 q.block(px,1.25,pz,wide,2.2,.075,i%2?white:bone,{ry:a});q.block(px*1.05,1.62,pz*1.05,wide*.62,.86,.03,0xaab2b6,{ry:a});q.block(px*1.05,.62,pz*1.05,wide*.62,.5,.03,steel,{ry:a});for(let j=0;j<4;j++)q.block(px*1.08,.46+j*.1,pz*1.08,wide*.5,.03,.03,ink,{ry:a})
 q.block(px*.93,1.25,pz*.93,wide*.8,2.0,.02,0x20262b,{ry:a});const [lx,lz]=at(a+Math.PI/8,R*1.03);if(i<6){q.lamp(lx*.9,1.25,lz*.9,.03,1.9,.03,0xbfefff,{ry:a});q.lamp(lx*1.035,1.25,lz*1.035,.022,2.0,.022,0xff4a26,{ry:a})}
 }
 q.lamp(0,TALL-.25,0,.7,.02,.7,0xdffaff);q.sticker('code',at(Math.PI/2,R*1.09)[0],1.7,0,.3,.24,Math.PI/2);q.sticker('hazard',0,1.7,at(Math.PI,R*1.09)[1],.34,.34,Math.PI);q.finish()
 const lights=[];for(const a of [Math.PI/2,-Math.PI/2]){const m=new T.Mesh(turning??=new T.BoxGeometry(.1,.12,.1),new T.MeshBasicMaterial({color:0xff3a14}));m.position.set(Math.sin(a)*.3,TALL+.1,0);pod.add(m);lights.push(m)}
 const doors=[-1,1].map(s=>{
 const [o,d]=part(pod);for(const [a,w] of [[s*Math.PI/4,wide],[s*Math.PI/16,wide/2]]){const [px,pz]=at(a,R*(a*s>.5?1.03:1.055));d.block(px,1.25,pz,w,2.16,.06,white,{ry:a*s>.5?a:0});d.block(px*1.05,1.66,pz*1.05,w*.62,.5,.03,0x11171b,{ry:a*s>.5?a:0,coat:STEEL});d.lamp(px*1.068,1.4,pz*1.068,w*.6,.02,.02,0xff4a26,{ry:a*s>.5?a:0})}
 d.finish();return o
 })
 const aura=glow(pod,0,1.5,0,2.4,3,0x7fe4ff)
 const box=k.wall(x-.62,x+.62,0,TALL,z-.62,z+.62);box.capsule=true
 const v={x,z,box,aura,t:-1,called:false,yaw:0,lift:-DEEP,out:false}
 const solid=on=>{const y=on?0:-90;box.min.y=y;box.max.y=y+(on?TALL:1)}
 v.reset=()=>{Object.assign(v,{t:-1,called:false,lift:-DEEP,out:false});solid(false);show()}
 // Ask for it to come up; it waits until nobody is standing on the hatch.
 v.call=yaw=>{if(!v.called){v.called=true;v.yaw=Math.round(yaw/(Math.PI/4))*Math.PI/4}}
 function show(){
 const t=v.t,open=t<0?0:ease(t/PART),up=ease((t-PART*.7)/RISE),roll=ease((t-PART-RISE*.92)/ROLL)
 v.lift=-DEEP*(1-up)
 leaves.forEach(o=>{o.scale.x=Math.max(.03,1-open)})
 well.visible=t>=0&&up<.995;pod.visible=t>=0&&up>.03;pod.position.y=v.lift;pod.rotation.y=v.yaw
 well.material.uniforms.open.value=open;well.material.uniforms.cap.value=Math.max(.02,DEEP-.02-Math.max(0,v.lift+TALL+.0))
 // Its roof meets the floor before the walls do.
 if(v.lift+TALL>0)well.material.uniforms.cap.value=.02
 doors.forEach((o,i)=>o.rotation.y=(i?1:-1)*roll*Math.PI*.44)
 aura.material.opacity=t>PART?.32*(1-ease((t-3)/2)):0
 }
 // Returns 'up' as it breaks the surface and 'open' as the doors go.
 v.tick=(dt,time,p,crowd,puff)=>{
 if(!v.called||v.t>9)return null
 if(v.t<0){if(Math.hypot(p.x-x,p.z-z)<1.75||crowd.some(e=>e.hp&&!e.drone&&!e.turret&&!e.dormant&&Math.hypot(e.p.x-x,e.p.z-z)<1.5))return null;v.t=0;return 'part'}
 const was=v.t;v.t+=dt;show();well.material.uniforms.time.value=time
 const blink=v.t<3.2&&Math.sin(time*16)>0;lights.forEach(m=>m.material.color.setHex(blink?0xff5a1c:0x3a0d06))
 const hit=at=>was<at&&v.t>=at
 if(v.t<PART+RISE&&Math.random()<dt*26)puff?.(x+(Math.random()-.5)*1.5,.1,z+(Math.random()-.5)*1.5,{vy:.8,life:1.1,size:1,color:0x9aa9b2})
 // He is shouldered aside while it comes up.
 if(!v.out&&v.t>PART*.5){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz);if(d<1.12){const s=(1.12-d)/(d||1);p.x+=dx*s;p.z+=dz*s}}
 if(hit(PART+RISE)){for(let i=0;i<8;i++){const a=i*.785;puff?.(x+Math.sin(a)*.7,.3,z+Math.cos(a)*.7,{vx:Math.sin(a)*1.6,vz:Math.cos(a)*1.6,vy:.3,life:1.3,size:1.3,color:0xb9c8d0})}return 'open'}
 if(hit(PART*.95))return 'up'
 return null
 }
 // Once the machine is clear the capsule is a solid thing again.
 v.clear=()=>{if(!v.out){v.out=true;solid(true);return true}return false}
 v.reset();return v
}
