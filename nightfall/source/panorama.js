import * as T from 'three'
import {koi,strand,share} from './skyway'
import {detailMaps,fogMap} from './surfaces'
import {downtown} from './downtown'
import {light} from './lost'
import advertURL from '../assets/advert-BbnsHMdX.webp'

// Neo Tokyo from the lifts: the whole city laid out below and climbing past the glass, drawn
// live from wherever he stands in the car. The ride runs up the outside of the building, from
// the street through the towers and the sky lanes; the last one breaks through the cloud into
// moonlight. Nothing here is near enough to touch, so it is all simple shapes and shaders: about
// twenty-five draw calls. downtown.js adds the signs, steam, rain, train and searchlights;
// lift.js cuts the finished picture into the panes.
// How high each level stands, in metres. The cloud lies between CLOUD[0] and CLOUD[1].
export const HEIGHT={1:54,2:102,3:152,4:206,5:372,6:7,7:-10}
const CLOUD=[236,274],SPAN=1500,PITCH=46,MOON=new T.Vector3(.86,.30,-.42).normalize()
const u={t:{value:0},moon:{value:MOON},bolt:{value:new T.Vector4(0,0,0,0)},fogmap:{value:fogMap()},relief:{value:detailMaps()}}
const AIR=`
 uniform float t;uniform vec3 moon;uniform vec4 bolt;uniform sampler2D fogmap;uniform highp sampler2DArray relief;
 float h1(float n){return fract(sin(n*91.345)*47453.3);}
 float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return v;}
 // What lights the smog over one part of the city: amber streets, and quarters of teal and rose.
 vec3 quarter(vec2 q){float k=texture2D(fogmap,q*.00085+.13).r,m=texture2D(fogmap,q*.0011+.61).r;return mix(mix(vec3(.30,.135,.060),vec3(.030,.170,.205),smoothstep(.44,.58,k)),vec3(.27,.050,.125),smoothstep(.54,.66,m)*.85);}
 // Smog that lies in the streets and drifts in banks between the towers, gathered in a few steps.
 vec4 smog(vec3 e,vec3 r,float far){
 float run=min(far,820.),through=1.;vec3 sum=vec3(0.);float last=0.;
 for(int i=1;i<=6;i++){float f=float(i)/6.,d=run*f*f,step_=d-last,m=(d+last)*.5;last=d;vec3 q=e+r*m;if(q.y>215.||q.y<-4.)continue;
 float n=texture2D(fogmap,q.xz*.0031+vec2(t*.0021,q.y*.0016)).r,w=texture2D(fogmap,q.xz*.0092+vec2(-t*.004,q.y*.006)).r;
 float low=exp(-max(0.,q.y)*.030)*(.35+1.3*n),bank=smoothstep(.46,.72,n*.7+w*.3)*(.35+.65*exp(-abs(q.y-74.)*.022))*smoothstep(215.,150.,q.y);
 float dens=(low*.0052+bank*.0072+.00055),k=exp(-dens*step_);vec3 lit=quarter(q.xz)*(.20+1.5*exp(-max(0.,q.y)*.021))+vec3(.030,.048,.066);
 sum+=through*(1.-k)*lit;through*=k;}
 return vec4(sum,through);}
 // The air between the eye and p: rain haze low down, lit by the streets, and one slab of cloud.
 vec3 air(vec3 c,vec3 p){
 vec3 e=cameraPosition,d=p-e;float far=length(d);vec3 r=d/far;
 float low=smoothstep(170.,-10.,mix(p.y,e.y,.35)),above=smoothstep(${CLOUD[0]}.,${CLOUD[1]}.,e.y);
 vec3 haze=mix(vec3(.012,.030,.046),vec3(.095,.046,.040),low)*mix(1.,.45,above);
 float thick=(1.-exp(-pow(far*mix(.00165,.0011,above),1.35)))*(1.-above*smoothstep(240.,300.,p.y)*.8);
 c=mix(c,haze,thick*.7);if(above<.98){vec4 g=smog(e,r,far);c=mix(c*g.a+g.rgb,c,above);}
 float a=clamp(e.y,${CLOUD[0]}.,${CLOUD[1]}.),b=clamp(p.y,${CLOUD[0]}.,${CLOUD[1]}.),run=abs(r.y)>.0008?abs(b-a)/abs(r.y):(e.y>${CLOUD[0]}.&&e.y<${CLOUD[1]}.?far:0.);run=min(run,far);
 float veil=0.;
 if(run>.01){
 // Where the eye first meets the cloud, and what the cloud looks like there
 float s=e.y>${CLOUD[1]}.?(${CLOUD[1]}.-e.y)/r.y:e.y<${CLOUD[0]}.?(${CLOUD[0]}.-e.y)/r.y:0.;vec3 q=e+r*s;vec2 w=q.xz*.0062+vec2(t*.010,t*.004);
 float f=fbm(w+fbm(w*1.7)*.55),inside=smoothstep(${CLOUD[0]-4}.,${CLOUD[0]+6}.,e.y)*smoothstep(${CLOUD[1]+4}.,${CLOUD[1]-6}.,e.y);
 float puff=smoothstep(.22,.78,f),k=1.-exp(-run*mix(.012+.13*puff,.09,inside));
 vec3 lit;
 if(e.y>${CLOUD[1]-8}.){// the top: silver from the moon, warm where the city shows through from below
 float g=fbm(w+moon.xz*.16+fbm(w*1.7)*.55),side=clamp((f-g)*3.4+.42,0.,1.);float warm=smoothstep(.42,.16,f)*(.5+.8*n2(q.xz*.011));
 lit=mix(vec3(.020,.030,.052),vec3(.36,.43,.55),side*side)+vec3(.62,.27,.16)*warm*.55+mix(vec3(.05,.35,.5),vec3(.6,.08,.2),step(.5,n2(q.xz*.0045+9.)))*warm*.35;
 float glint=pow(max(0.,dot(normalize(r*vec3(1.,.0,1.)),normalize(moon*vec3(1.,0.,1.)))),14.);lit+=vec3(.42,.48,.58)*glint*side*.9;
 }else lit=mix(vec3(.012,.022,.030),vec3(.105,.046,.038),puff*puff)*(.35+1.1*n2(q.xz*.004+3.));
 if(inside>0.){// in it: banks of vapour pour down past the glass, warm from the city below and pale above
 vec2 v=vec2(atan(r.x,-r.z)*.62,r.y*.55+e.y*.021);float v1=texture2D(fogmap,v+vec2(t*.006,0.)).r,v2=texture2D(fogmap,v*2.3+vec2(-t*.011,e.y*.030)).r;
 lit=mix(lit,mix(vec3(.115,.070,.064),vec3(.115,.145,.195),smoothstep(${CLOUD[0]}.,${CLOUD[1]-6}.,e.y+r.y*24.))*(.18+2.1*v1*(.35+v2)),inside);}
 float d2=length(q.xz-bolt.xy);lit+=vec3(.55,.68,1.)*bolt.w*(exp(-d2*d2/90000.)*.75+.07)*(.4+f);
 float gone=smoothstep(900.,3200.,s);lit=mix(lit,vec3(.045,.060,.095),gone);
 c=mix(c,lit,k);veil=k*step(e.y,236.);
 }else if(p.y>185.&&e.y<236.){// the ragged underside of it closes over the tops of the towers
 float f=fbm(p.xz*.0062+vec2(t*.010,t*.004));c=mix(c,mix(vec3(.012,.022,.030),vec3(.105,.046,.038),f*f)*(.35+1.1*n2(p.xz*.004+3.)),veil=smoothstep(.05,1.,(p.y-190.-22.*f)/46.*1.35));
 }
 // The rim of the city melts into one glow, on the ground and on the sky alike
 vec3 rim=mix(vec3(.098,.064,.062),vec3(.046,.050,.064),smoothstep(-.01,.12,r.y))*(.62+.8*texture2D(fogmap,vec2(atan(r.x,-r.z)*.35,r.y*.9+t*.001)).r);c=mix(c,rim,max(veil,smoothstep(500.,2300.,far))*smoothstep(.20,-.01,r.y)*(1.-smoothstep(230.,242.,e.y))*.92);
 return c;}
`
// Real surfaces from the shared detail maps, and the light that falls on anything outdoors.
const STUFF=`
 vec3 stuff(vec2 q,float layer,float k){vec3 a=texture(relief,vec3(q*k,layer)).rgb,b=texture(relief,vec3(q*k*.19+.37,3.)).rgb;return vec3((.35+1.25*a.b)*(.35+1.3*b.b)*(1.+(a.g-.5)*1.5+(b.r-.5)*.9))*.36;}
 vec3 wash(vec3 p,vec3 n,float k){float up=max(0.,p.y);vec3 street_=quarter(p.xz)*2.2+vec3(.30,.13,.05);return k*(street_*(.16+1.5*exp(-up*.034))*(1.-.45*n.y)+vec3(.085,.125,.165)*(.55+.45*n.y+.25*n.z)+vec3(.30,.36,.46)*max(0.,dot(n,moon))*smoothstep(60.,190.,up)*.55);}
`
const material=(vertex,fragment,o={},uniforms={})=>new T.ShaderMaterial({uniforms:{...u,...uniforms},vertexShader:vertex,fragmentShader:AIR+fragment,...o})
function build(){
 const world=new T.Scene(),o=new T.Object3D();let seed=5;const r=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=(a,b)=>a+(b-a)*r()
 // ---- Towers: a grid of blocks, tallest near the middle, stepped in as they rise. The near ones
 // are overgrown: rooms hung on their sides, bridges from block to block, ducts, tanks and parapets.
 const list=[],crowns=[],boards=[],bits=[],walls=[],vents=[]
 const bit=(x,y,z,w,h,l,kind)=>bits.push([x,y,z,w,h,l,kind])
 for(let i=-17;i<=17;i++)for(let j=-17;j<=17;j++){
 const x=i*PITCH,z=j*PITCH,d=Math.hypot(x,z);if(Math.abs(i)<1&&Math.abs(j)<1||d>SPAN*.55)continue
 const core=Math.exp(-((d-150)**2)/60000),wide=pick(24,33),deep=pick(24,33);let h=pick(22,60)+core*pick(20,125);if(r()>.93&&d>80)h=pick(250,345);if(d<60)h=Math.min(h,pick(28,46))
 if(Math.abs(i)<=1&&j<0&&j>-9||Math.abs(j)<1)h=Math.min(h,pick(16,34)) // long views left open
 const tone=r(),near=d<330;let y=0,w=wide,l=deep;const steps=h>70?3:h>40?2:1;for(let k=0;k<steps;k++){const top=h*(steps===1?1:[.58,.84,1][k+3-steps]);list.push([x,y,z,w,top-y,l,tone,r()])
 // A parapet round every roof, plant on it, and a belt course or two on the way up
 for(const [a,b,c,e] of [[x,z-l/2,w+1,.7],[x,z+l/2,w+1,.7],[x-w/2,z,.7,l+1],[x+w/2,z,.7,l+1]])bit(a,top-.5,b,c,1.7,e,0)
 if(near){
 for(let q=y+pick(14,24);q<top-8;q+=pick(18,34)){bit(x,q,z,w+1.1,pick(.8,2.2),l+1.1,0);if(r()>.6)walls.push([x,q-2,z,w,l,d,1])}
 const last=k===steps-1,inset=last?0:.36;for(let q=0;q<(d<200?9:5);q++){let a=pick(-.44,.44),b=pick(-.44,.44);if(!last){if(r()>.5)a=Math.sign(a)*pick(.42,.46);else b=Math.sign(b)*pick(.42,.46)}const s=pick(1.2,last?5:2.2),t=pick(.9,last?4.5:2.2);bit(x+a*w,top,z+b*l,s,t,pick(1.2,last?6:2.2),r()>.4?1:2)}
 if(r()>.35)vents.push([x+pick(-.36,.36)*w,top+1.5,z+pick(-.36,.36)*l,pick(.8,1.7)])
 }
 // Ducts and risers up the outside, and rooms added on wherever they would hold
 if(near&&top-y>12){for(let q=0;q<5;q++){const s=r()>.5?1:-1,a=pick(-.45,.45),t=pick(.5,1.7),from=y+pick(0,.4)*(top-y),to=pick(.35,1)*(top-from);if(r()>.5)bit(x+s*(w/2+t*.4),from,z+a*l,t,to,t,2);else bit(x+a*w,from,z+s*(l/2+t*.4),t,to,t,2)}
 for(let q=0;q<(d<230?4:2);q++){const s=r()>.5?1:-1,a=pick(-.3,.3),g=pick(3,8),tall=pick(5,17),out=pick(1.8,4.6),from=y+pick(.12,.82)*(top-y);if(r()>.5){list.push([x+s*(w/2+out/2-.1),from,z+a*l,out,tall,g,r(),.35+.25*r()]);bit(x+s*(w/2+out/2),from-.6,z+a*l,out+.5,.6,g+.6,0);bit(x+s*(w/2+out/2),from+tall,z+a*l,out+.5,.5,g+.6,0)}else{list.push([x+a*w,from,z+s*(l/2+out/2-.1),g,tall,out,r(),.35+.25*r()]);bit(x+a*w,from-.6,z+s*(l/2+out/2),g+.6,.6,out+.5,0);bit(x+a*w,from+tall,z+s*(l/2+out/2),g+.6,.5,out+.5,0)}}}
 y=top;w*=pick(.66,.86);l*=pick(.66,.86)}
 if(near&&h>44&&r()>.45&&Math.abs(i)>1&&Math.abs(j)>1){const q=pick(18,h*.5),s=i<0?1:-1;list.push([x+s*PITCH/2,q,z+pick(-6,6),PITCH-10,pick(4,8),pick(4,7),r(),.45]);bit(x+s*PITCH/2,q-.7,z,PITCH-14,.7,9,0)}
 if(d<430)for(let k=0;k<3;k++)walls.push([x,pick(.16,.52)*h,z,wide,deep,d,0])
 if(h>90||r()>.7)crowns.push([x,h,z,w,l])
 if(h>62&&d<430&&d>60&&r()>.62)boards.push([x,h,z,wide,deep,d])
 }
 const towers=new T.InstancedMesh(new T.BoxGeometry(1,1,1).translate(0,.5,0),material(`attribute vec2 tone;varying vec3 p,n,own;flat varying vec2 k;flat varying vec3 size;void main(){k=tone;size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));own=position*size;n=normal;vec4 q=instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,STUFF+`
 varying vec3 p,n,own;flat varying vec2 k;flat varying vec3 size;
 void main(){
 vec3 c;float s=k.x*97.+k.y*13.;vec3 paint=k.x<.24?vec3(.62,.60,.56):k.x<.46?vec3(.40,.47,.52):k.x<.68?vec3(.52,.42,.36):k.x<.85?vec3(.34,.42,.38):vec3(.30,.31,.35);
 if(n.y>.5){// roofs: patched felt, standing water that holds the sky, painted pads
 vec2 q=abs(own.xz)/size.xz*2.;vec3 m=stuff(own.xz,3.,.12)*vec3(.40,.42,.44);float pool=smoothstep(.52,.62,texture2D(fogmap,own.xz*.021+s).r);c=m*wash(p,n,1.)*(1.-.6*pool)+vec3(.030,.052,.070)*pool;
 float ring=abs(length(own.xz)-min(size.x,size.z)*.27);c+=vec3(1.,.30,.10)*smoothstep(.35,.15,ring)*step(.72,k.y)*step(14.,min(size.x,size.z))*.8;c+=vec3(1.,.62,.28)*step(.90,h2(floor(own.xz*.35)+s))*.35*(1.-step(.97,max(q.x,q.y)));}
 else if(n.y<-.5)c=paint*.03+vec3(.10,.05,.03);
 else{
 float along=abs(n.x)>.5?own.z:own.x,span=abs(n.x)>.5?size.z:size.x,up=p.y;int kind=int(floor(k.x*5.));
 vec2 cell=kind==0?vec2(1.5,3.6):kind==1?vec2(3.2,3.3):kind==2?vec2(6.,3.6):kind==3?vec2(2.4,3.2):vec2(1.1,7.2),g=vec2(along/cell.x,up/cell.y),id=floor(g),f=fract(g),fw=fwidth(g);
 float edge=smoothstep(0.,.8,span*.5-abs(along)),far_=smoothstep(.45,1.3,max(fw.x,fw.y));
 // Wall first: slabs, joints, soot under every sill, rust, long wet runs. It is lit from below,
 // by the sky, and by whatever sign hangs near.
 vec2 at=vec2(along,up);vec3 wall=stuff(at+s*7.,kind==0||kind==4?2.:3.,.16)*paint;
 vec2 slab_=vec2(kind==1?6.4:9.6,cell.y*3.),j=abs(fract(at/slab_)-.5)*slab_;float joint=smoothstep(.10,.03,slab_.x*.5-j.x)+smoothstep(.12,.04,slab_.y*.5-j.y);wall*=(.78+.44*h2(floor(at/slab_)+s))*(1.-.6*min(1.,joint)*(1.-far_));
 float soot=texture2D(fogmap,vec2(along*.045+s,up*.0035)).r,streak=texture2D(fogmap,vec2(along*.21+s,up*.010+.3)).r;wall*=mix(1.,.30,smoothstep(.46,.66,soot))*mix(1.,.55,smoothstep(.50,.64,streak));wall=mix(wall,vec3(.36,.15,.06)*wall.g*2.4,smoothstep(.60,.72,streak*.6+soot*.42)*.7);
 // Relief: piers, ledges with their shadow below, a plant floor every so often
 float pier=kind==2?smoothstep(.10,.06,min(f.x,1.-f.x)):kind==3?smoothstep(.14,.10,min(f.x,1.-f.x)):0.,ledge=smoothstep(.10,.05,f.y)*(kind==4?.3:1.),under=smoothstep(.62,1.,f.y)*(1.-pier);
 wall*=1.+(1.0*ledge+.7*pier-.62*under)*(1.-far_)*edge;
 float plant=step(mod(id.y+floor(k.y*29.),13.),.5);float louvre=step(.5,fract(up*2.6));
 vec3 lit_=wash(p,n,1.);
 // Whole bays that jut out, one side bright and the other in its own shade
 float bay=floor(along/(cell.x*4.)),proud=step(.62,h1(bay+s*5.))*step(size.x+size.z,200.),bx=fract(along/(cell.x*4.));wall*=1.+proud*(smoothstep(.10,.0,bx)*.9-smoothstep(.90,1.,bx)*.65)*(1.-far_);
 c=wall*lit_;
 // Windows: most of the city is asleep. A few floors work all night.
 float quarter_=h1(floor(up/(cell.y*5.))+s*3.7),busy=(kind==0?.30:kind==2?.42:.24)*(.35+1.3*quarter_),a=h2(id+s),row=h1(id.y+s*3.),on=step(1.-busy*(.45+1.1*row),a);on=max(on,step(.955,row));on*=1.-plant;
 vec4 hole=kind==1?vec4(.17,.83,.24,.76):kind==3?vec4(.22,.82,.20,.78):kind==2?vec4(.05,.95,.26,.78):vec4(.08,.94,.10,.84);vec2 m=smoothstep(hole.xz-fw,hole.xz+fw,f)*smoothstep(hole.yw+fw,hole.yw-fw,f);
 // Blind bays: lift shafts and risers with nothing but wall, a pipe or two and their brackets
 float blank=step(.80,h1(bay*3.1+s*7.))*step(.5,float(kind))*edge,pane_=m.x*m.y*(1.-plant*(1.-far_))*(1.-blank);
 float power=h2(id+s+21.);power=.16+1.5*power*power*power;
 vec3 warm=mix(vec3(1.,.52,.20),vec3(.62,.86,1.),step(kind==0||kind==2?.42:.86,h2(floor(id*vec2(.34,1.))*1.7+s+4.)));warm=mix(warm,vec3(1.,.16,.36),step(.972,h2(id+s*2.+8.)));
 // Up close: blinds let down to different heights, a mullion, desks and people dark against the light
 float drop=h2(id+s+31.),blind=step(1.-.75*drop*drop,f.y)*(.55+.45*step(.4,fract(f.y*14.))),desk=step(f.y,.16+.20*h2(vec2(floor(g.x*3.),id.y)+s)),man=step(.84,h2(id+s+51.))*smoothstep(.09,.07,abs(f.x-.3-.4*h1(id.x+s)))*step(f.y,.55);vec3 inside_=mix(warm*(.55+.75*f.y),warm*vec3(1.,.8,.6)*.55,step(.01,blind)*.8);inside_*=(1.-.72*max(desk,man))*(1.-.75*smoothstep(.030,.018,abs(f.x-.51)));
 vec3 r=normalize(p-cameraPosition),glint=quarter(p.xz+reflect(r,n).xz*160.)*(.25+.5*f.y)+vec3(.014,.026,.036);
 vec3 near_=mix(inside_,warm,far_)*on*power+glint*(1.-on)*(.55+.5*h2(id+s+77.)),mean=mix(vec3(1.,.55,.24),vec3(.66,.86,1.),kind==0||kind==2?.5:.12)*busy*.34*(.6+.8*row);
 vec2 lip=smoothstep(vec2(.055),vec2(.0),max(hole.xz-f,f-hole.yw))*(1.-m.x*m.y);c*=1.+(.55*lip.x*lip.y)*(1.-far_)*(1.-blank);
 float tube_=abs(fract(along*.62)-.5)/.62,pipe=smoothstep(.34,.28,tube_)*blank*step(.35,h1(floor(along*.62)+s));c=mix(c,vec3(.30,.29,.27)*mix(vec3(1.),vec3(1.2,.7,.45),step(.6,h1(floor(along*.62)+s*2.)))*lit_*(1.25*sqrt(max(0.,1.-tube_*tube_*9.)))*(.65+.7*step(.10,fract(up*.31))),pipe*(1.-far_));
 c=mix(c,near_,pane_*(1.-far_)*edge);c+=mean*far_*edge*.9*(1.-blank);
 // Things hung under the sills: cooling units with a grille, washing, a lamp left on
 float unit_=step(.66,h2(id+s+71.))*step(.12,f.x)*step(f.x,.46)*smoothstep(.0,.02,f.y)*step(f.y,.19)*(kind==4||kind==0?0.:1.)*(1.-blank);vec2 fan=vec2((f.x-.29)*cell.x,(f.y-.095)*cell.y);float grille=smoothstep(.26,.22,length(fan))*(.4+.6*step(.5,fract(length(fan)*14.)));c=mix(c,vec3(.34,.35,.34)*lit_*(1.-.8*grille)*(.6+.8*h2(id+s)),unit_*(1.-far_)*edge);
 c=mix(c,wall*lit_*(.35+.9*louvre)+vec3(1.,.36,.12)*(1.-louvre)*.16*(.4+h1(id.x+s)),plant*(1.-far_)*edge);
 // Tube light on some corners and crowns, with dead lengths and a bad ballast
 vec3 neon=k.x<.3?vec3(.10,.72,1.):k.x<.6?vec3(1.,.16,.30):k.x<.8?vec3(.95,.45,.12):vec3(.55,.25,1.);float dead=step(.30,h1(floor(up/7.)+s*9.)),bad=step(.93,h1(floor(up/7.)+s*3.));neon*=dead*(1.-bad*step(.5,h1(floor(t*11.)+s)));
 float off_=abs(span*.5-abs(along)-.5);if(k.y>.80)c+=neon*(smoothstep(.22+fwidth(along),.08,off_)*2.2+exp(-off_*.55)*.10*(.4+wall.g*3.));
 float b=size.y-own.y;if(k.y<.20)c+=neon*(smoothstep(.36+fwidth(up),.12,abs(b-3.2))*1.8+exp(-abs(b-3.2)*.35)*.12*(.4+wall.g*3.));
 }
 gl_FragColor=vec4(air(c,p),1.);}`),list.length)
 const tone=new Float32Array(list.length*2);list.forEach(([x,y,z,w,h,l,a,b],i)=>{o.position.set(x,y,z);o.scale.set(w,h,l);o.updateMatrix();towers.setMatrixAt(i,o.matrix);tone.set([a,b],i*2)});towers.geometry.setAttribute('tone',new T.InstancedBufferAttribute(tone,2));towers.frustumCulled=false;world.add(towers)
 // ---- The ground: streets full of light and traffic, the square he starts from
 const ground=new T.Mesh(new T.PlaneGeometry(7000,7000).rotateX(-Math.PI/2),material('varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`
 varying vec3 p;
 vec3 street(float across,float along,float s){// one street, seen from above
 float fw=fwidth(across)+.02,half_=6.5,x=abs(across),in_=smoothstep(half_+fw,half_-fw,x);float lane=floor(across/2.6),side=sign(across),v=side*(16.+7.*h1(lane+s)),q=along+t*v,id=floor(q/17.),f=fract(q/17.)*17.;float car=step(.32,h1(id*1.3+lane*7.+s))*smoothstep(1.3+fw,.3,abs(fract(across/2.6)-.5)*2.6);
 float head=exp(-f*.55)*step(f,9.),tail=exp(-(17.-f)*.9);vec3 c=(vec3(1.,.93,.78)*head*1.5+vec3(1.,.10,.04)*tail*1.6)*car;
 c+=vec3(1.,.46,.17)*(.10+.30*exp(-abs(x-half_)*.7));c+=mix(vec3(1.,.22,.35),vec3(.12,.70,1.),step(.5,h1(floor(along/11.)+s*3.+side)))*exp(-abs(x-half_-.9)*1.1)*(.35+.65*step(.4,h1(floor(along/5.)+s)))*.8;return c*max(in_,exp(-max(0.,x-half_)*.5));}
 void main(){vec2 g=p.xz/${PITCH}.+.5,id=floor(g),f=(fract(g)-.5)*${PITCH}.;float far_=length(p.xz);
 vec2 q=vec2(f.x-sign(f.x)*23.,f.y-sign(f.y)*23.);vec2 line=floor(g+.5);
 vec3 c=vec3(.016,.017,.020)*(.6+.8*n2(p.xz*.4));c+=street(q.x,p.z,line.x*3.1)+street(q.y,p.x,line.y*5.3+40.);
 // Past the modelled city the streets go on as a carpet of lights
 float out_=smoothstep(620.,900.,far_);vec2 w=p.xz*.05,wid=floor(w);float k=h2(wid),d=length(fract(w)-.5-(vec2(h2(wid+3.),h2(wid+7.))-.5)*.6);vec3 carpet=mix(vec3(1.,.55,.24),vec3(.55,.82,1.),step(.72,k))*(smoothstep(.34,.0,d)*step(.25,k)*1.1+.09)*(.35+1.1*n2(p.xz*.0021));c=mix(c,carpet,out_);
 // The square at the foot of the tower: rings of light round the lift shaft
 float a=length(p.xz);if(a<21.){float ring=0.;for(int i=1;i<5;i++)ring+=smoothstep(.35,.1,abs(a-float(i)*4.4));c=vec3(.030,.034,.040)*(.7+.6*step(.5,fract((p.x+p.z)*.25)))+vec3(.12,.62,.85)*ring*(.7+.3*sin(t*2.-a*.6));}
 gl_FragColor=vec4(air(c,p),1.);}`));ground.frustumCulled=false;world.add(ground)
 // ---- The sky: moon, stars, a mountain on the horizon, and the cloud from either side
 const dome=new T.Mesh(new T.SphereGeometry(5200,48,24),material('varying vec3 p;void main(){vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`
 varying vec3 p;
 void main(){vec3 r=normalize(p-cameraPosition);float h=r.y,az=atan(r.x,-r.z);
 vec3 c=mix(vec3(.050,.075,.115),vec3(.006,.011,.026),smoothstep(-.02,.45,h));c+=vec3(.20,.10,.07)*exp(-max(0.,h)*17.)*.55;
 vec2 st=vec2(az*62.,h*78.),id=floor(st);float k=h2(id),tw=.6+.4*sin(t*(1.+3.*h1(k*91.))+k*40.);c+=vec3(.85,.92,1.)*smoothstep(.16,.0,length(fract(st)-.5-(vec2(h2(id+2.),h2(id+5.))-.5)*.6))*step(.80,k)*tw*smoothstep(.02,.20,h)*(.35+1.3*h1(k*17.));
 c+=vec3(.10,.12,.20)*pow(fbm(vec2(az*2.4+h*3.,h*6.-az)*1.3),2.4)*smoothstep(.05,.4,h)*1.2;
 // The moon, low and very large, with its seas and a ring of lit air
 float m=dot(r,moon),disc=acos(clamp(m,-1.,1.));vec3 mx=normalize(cross(vec3(0.,1.,0.),moon)),my=cross(moon,mx);vec2 q=vec2(dot(r,mx),dot(r,my))/.088;float rr=length(q);
 c+=vec3(.30,.38,.52)*exp(-disc*7.)*.55+vec3(.5,.56,.66)*exp(-disc*26.)*.5;
 if(rr<1.02){float seas=fbm(q*2.1+4.),crater=fbm(q*7.+11.);vec3 face=vec3(.50,.485,.45)*(.50+.62*smoothstep(.62,.38,seas))*(.86+.28*crater)*(.70+.42*sqrt(max(0.,1.-rr*rr)));c=mix(c,face*1.35,smoothstep(1.015,.985,rr));}
 // Fuji far off on the other side, snow to its shoulders
 float fz=abs(mod(az+1.72+3.14159,6.28318)-3.14159),peak=.115*exp(-pow(fz*3.6,.92))-.012;peak=min(peak,.078+.003*sin(fz*160.));if(h<peak&&h>-.05){float snow=smoothstep(.034,.058,h+.010*n2(vec2(az*130.,h*40.))-.004*abs(sin(az*170.)));c=mix(vec3(.030,.042,.066),vec3(.30,.36,.47),snow*(.55+.45*step(0.,mod(az+1.72+3.14159,6.28318)-3.14159)));}
 gl_FragColor=vec4(air(c,p),1.);}`,{side:T.BackSide,depthWrite:false}));dome.renderOrder=-1;dome.frustumCulled=false;world.add(dome)
 // ---- Aircraft lamps and cars in the lanes. Each knows its lane; the card moves them.
 const N=2600,at=new Float32Array(N*3),way=new Float32Array(N*4),hue=new Float32Array(N*3)
 for(let i=0;i<N;i++){const x=r()>.5,line=(Math.floor(pick(-13,13))+.5)*PITCH,layer=Math.floor(r()*6),high=26+layer*27+pick(-3,3),dir=r()>.5?1:-1,off=dir*(3+layer*.8),a=r()>.5;at.set(x?[pick(-700,700),high,line+off]:[line+off,high,pick(-700,700)],i*3);way.set([x?1:0,dir*pick(17,42),pick(3.4,6),r()],i*4);hue.set(a?[1.5,.20,.08]:r()>.85?[.25,1.1,1.5]:[1.4,1.35,1.2],i*3)}
 const lane=new T.BufferGeometry();lane.setAttribute('position',new T.BufferAttribute(at,3));lane.setAttribute('way',new T.BufferAttribute(way,4));lane.setAttribute('color',new T.BufferAttribute(hue,3))
 const lamps=new T.Points(lane,material(`attribute vec4 way;attribute vec3 color;varying vec3 p,c;uniform float t;uniform float tall;void main(){vec3 q=position;float go=t*way.y;if(way.x>.5)q.x=mod(q.x+go+700.,1400.)-700.;else q.z=mod(q.z+go+700.,1400.)-700.;q.y+=sin(t*.6+way.w*40.)*.6;p=q;float clear_=smoothstep(9.,16.,length(q.xz));c=color*clear_;vec4 e=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*e;gl_PointSize=clamp(tall*way.z*.30/-e.z,1.6,46.);}`.replace('attribute vec3 color;',''),`
 varying vec3 p,c;void main(){float d=length(gl_PointCoord-.5)*2.;float k=exp(-d*d*5.)+.8*smoothstep(.34,.10,d);vec3 l=air(c,p),black=air(vec3(0.),p);gl_FragColor=vec4(max(vec3(0.),l-black)*k*smoothstep(1.,.8,d),1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true},{tall:{value:700}}));lamps.frustumCulled=false;world.add(lamps)
 // Real cars in the nearest lanes, low black wedges with their lamps on
 const wedge=new T.BoxGeometry(2.1,.8,4.6,2,2,4);{const p=wedge.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),z=p.getZ(i);if(y>.1){p.setX(i,p.getX(i)*.7);p.setZ(i,z*.58)}}wedge.computeVertexNormals()}
 const near=[];for(let i=0;i<120;i++){const x=i%3===0,dir=i%2?1:-1,s=i%4<2?1:-1;near.push(x?[pick(-700,700),pick(20,190),s*(23+dir*4),1,dir*pick(20,34)]:[s*(23+dir*4+(i%5>2?PITCH:0)),pick(20,190),pick(-700,700),0,dir*pick(20,34)])}
 const fly=new Float32Array(near.length*2),cars=new T.InstancedMesh(wedge,material('attribute vec2 way;varying vec3 p,n,own;uniform float t;void main(){own=position;vec3 q=instanceMatrix[3].xyz,l=position;float go=t*way.y,s=sign(way.y);n=normal;l.z*=s;n.z*=s;if(way.x>.5){l=l.zyx;n=n.zyx;q.x=mod(q.x+go+700.,1400.)-700.;}else q.z=mod(q.z+go+700.,1400.)-700.;q+=l*1.25;p=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}',`
 varying vec3 p,n,own;void main(){vec3 r=normalize(p-cameraPosition),m=normalize(n);float rim=pow(1.-abs(dot(m,r)),2.);vec3 c=vec3(.010,.012,.016)+vec3(.16,.22,.30)*rim*.5+vec3(.45,.20,.10)*max(0.,-m.y)*.35;
 c+=vec3(1.9,1.8,1.6)*step(2.1,own.z)*step(.45,abs(own.x))+vec3(2.2,.12,.05)*step(own.z,-2.1)*step(abs(own.y),.22);c+=vec3(.10,.8,1.1)*smoothstep(.10,.03,abs(own.y+.06))*step(.95,abs(own.x))*1.2;c+=vec3(.35,.8,1.5)*step(own.y,-.38)*smoothstep(.55,.2,abs(abs(own.z)-1.5))*smoothstep(.5,.1,abs(abs(own.x)-.7));gl_FragColor=vec4(air(c,p),1.);}`),near.length)
 near.forEach(([x,y,z,a,v],i)=>{o.position.set(x,y,z);o.scale.setScalar(1);o.updateMatrix();cars.setMatrixAt(i,o.matrix);fly.set([a,v],i*2)});wedge.setAttribute('way',new T.InstancedBufferAttribute(fly,2));cars.frustumCulled=false;world.add(cars)
 // ---- Everything bolted on: parapets and belts, plant, ducts and tanks
 const bolted=new T.InstancedMesh(new T.BoxGeometry(1,1,1).translate(0,.5,0),material('attribute float kind;varying vec3 p,n,own;flat varying float k,s;void main(){k=kind;vec3 z=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));s=fract(dot(instanceMatrix[3].xyz,vec3(.137,.071,.113)));own=position*z;n=normal;vec4 q=instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',STUFF+`
 varying vec3 p,n,own;flat varying float k,s;void main(){vec2 at=abs(n.y)>.5?own.xz:abs(n.x)>.5?own.zy:own.xy;vec3 m=stuff(at*2.+s*40.,k<.5?3.:2.,.3)*(k<.5?vec3(.40,.40,.39):mix(vec3(.30,.33,.35),vec3(.42,.26,.16),step(.7,s)));
 float fw=fwidth(at.y),rib=k>1.5?.55+.45*smoothstep(.16-fw,.16+fw,abs(fract(at.y*.42)-.5))*(.6+.6*sqrt(abs(sin(at.x*2.6)))):k>.5?.45+.55*step(.35,fract(at.y*2.3)):1.;vec3 c=m*rib*wash(p,n,n.y>.5?1.35:1.);
 if(k>.5&&k<1.5)c+=vec3(.2,1.,.5)*step(.93,s)*step(length(at-vec2(0.,.7)),.13)*3.;gl_FragColor=vec4(air(c,p),1.);}`),bits.length),what=new Float32Array(bits.length)
 bits.forEach(([x,y,z,w,h,l,k],i)=>{o.position.set(x,y,z);o.scale.set(w,h,l);o.updateMatrix();bolted.setMatrixAt(i,o.matrix);what[i]=k});bolted.geometry.setAttribute('kind',new T.InstancedBufferAttribute(what,1));bolted.frustumCulled=false;world.add(bolted)
 // ---- Masts with red lamps on the roofs
 const mast=new T.InstancedMesh(new T.CylinderGeometry(.18,.5,1,5).translate(0,.5,0),material('varying vec3 p;varying float y,k;void main(){y=position.y;vec4 q=instanceMatrix*vec4(position,1.);k=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}','varying vec3 p;varying float y,k;void main(){vec3 c=vec3(.02,.024,.03);c+=vec3(3.2,.12,.05)*step(.94,y)*step(.5,fract(t*.55+k));gl_FragColor=vec4(air(c,p),1.);}'),crowns.length);crowns.forEach(([x,h,z],i)=>{o.position.set(x,h,z);const k=8+((i*7)%5)*4;o.scale.set(2,k,2);o.updateMatrix();mast.setMatrixAt(i,o.matrix)});mast.frustumCulled=false;world.add(mast)
 // ---- Screens hung on the towers, facing the lift
 const advert=new T.TextureLoader().load(advertURL);advert.colorSpace=T.SRGBColorSpace
 const picture=(m,k)=>material('varying vec2 v;varying vec3 p;void main(){v=uv;vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`uniform sampler2D map;varying vec2 v;varying vec3 p;void main(){vec3 c=texture2D(map,v).rgb*1.5;float slip=step(.986,h2(vec2(floor(v.y*24.),floor(t*9.))));c*=(.86+.14*sin(v.y*420.))*(1.-.5*slip);${k?'c=mix(c,vec3(dot(c,vec3(.4)))*vec3(.35,1.15,1.35),.8);':''}c+=vec3(.5,.9,1.)*.16*smoothstep(.06,.0,abs(fract(v.y-t*.13)-.5));gl_FragColor=vec4(air(c,p),1.);}`,{},{map:{value:m}})
 const show=[picture(advert,0),picture(advert,1)];boards.sort((a,b)=>a[5]-b[5]);boards.slice(0,8).forEach(([x,h,z,w,l],i)=>{const m=new T.Mesh(new T.PlaneGeometry(20,30),show[i%2]);const side=Math.abs(x)>Math.abs(z);m.position.set(side?x-Math.sign(x)*(w/2+.6):x,Math.min(h-18,60+(i*37)%90),side?z:z-Math.sign(z)*(l/2+.6));m.rotation.y=side?-Math.sign(x)*Math.PI/2:z>0?Math.PI:0;world.add(m)})
 // ---- Two airships: one in the rain over the lanes, one in the moonlight above it
 const hull=new T.LatheGeometry([[0,-46],[3,-44],[7,-36],[10,-22],[11.4,-4],[11,14],[8.6,30],[5,41],[1.6,46],[0,46.4]].map(([a,b])=>new T.Vector2(a,b)),40).rotateX(Math.PI/2)
 const skin=material('varying vec3 p,n,own;void main(){own=position;n=mat3(modelMatrix)*normal;vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`
 varying vec3 p,n,own;void main(){vec3 m=normalize(n),r=normalize(p-cameraPosition);float rib=smoothstep(.10,.0,abs(fract(own.z*.2)-.5))*.5,up=smoothstep(200.,290.,p.y);vec3 c=vec3(.034,.040,.048)*(.8+rib);c+=vec3(.55,.62,.74)*pow(max(0.,dot(m,moon)),1.2)*up*.55;c+=vec3(.55,.24,.12)*max(0.,-m.y)*(1.-up)*.30;c+=vec3(.12,.30,.42)*pow(1.-abs(dot(m,r)),2.5)*.6;
 c+=vec3(.2,.85,1.2)*smoothstep(.22,.08,abs(own.y+1.))*step(abs(own.z),30.)*1.3;c+=vec3(1.3,.95,.6)*step(own.y,-10.2)*step(abs(own.z),14.)*step(.35,fract(own.z*.6));gl_FragColor=vec4(air(c,p),1.);}`)
 const ship=k=>{const g=new T.Group();g.add(new T.Mesh(hull,skin));for(const s of [-1,1]){const m=new T.Mesh(new T.PlaneGeometry(13,17),show[k]);m.position.set(s*12.1,2,4);m.rotation.set(0,s*Math.PI/2,0);g.add(m);const f=new T.Mesh(new T.BoxGeometry(.5,9,11),skin);f.position.set(s*5,0,-41);f.rotation.z=s*.9;g.add(f)}const f=new T.Mesh(new T.BoxGeometry(.5,12,11),skin);f.position.set(0,6,-41);g.add(f);world.add(g);return g},low=ship(0),high=ship(1)
 // ---- Light standing in the air: Sanei's strand, and the koi
 const helix=strand();helix.scale.setScalar(2.4);helix.position.set(150,112,-104);world.add(helix)
 const fish=koi();fish.scale.setScalar(15);world.add(fish)
 // ---- What the car runs in: four rails, and a frame every fourteen metres going by the glass
 const part=[],K=13;const bar=(x,y,z,a,b,c,l=0)=>part.push([x,y,z,a,b,c,l]);for(const x of [-3.35,3.35])for(const z of [-2.75,2.75])bar(x,190,z,.26,440,.26);for(let y=K;y<405;y+=K){for(const x of [-3.35,3.35]){bar(x,y,0,.30,.34,5.6);bar(x*1.05,y-.26,0,.05,.06,4.6,1)}for(const z of [-2.75,2.75])bar(0,y,z,6.8,.34,.30)}
 const frame=new T.InstancedMesh(new T.BoxGeometry(1,1,1),material('attribute float lit;varying vec3 p,n;varying float l;void main(){l=lit;n=normal;vec4 q=instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}','varying vec3 p,n;varying float l;void main(){vec3 c=vec3(.030,.034,.040)*(.6+.5*abs(n.x)+.4*max(0.,n.y))+vec3(.35,.18,.10)*max(0.,-n.y)*.12;if(l>.5)c=mix(vec3(1.5,.25,.10),vec3(.25,1.2,1.5),step(120.,p.y));gl_FragColor=vec4(air(c,p),1.);}'),part.length),lit=new Float32Array(part.length)
 part.forEach(([x,y,z,a,b,c,l],i)=>{o.position.set(x,y,z);o.scale.set(a,b,c);o.updateMatrix();frame.setMatrixAt(i,o.matrix);lit[i]=l});frame.geometry.setAttribute('lit',new T.InstancedBufferAttribute(lit,1));frame.frustumCulled=false;world.add(frame)
 const live=downtown({world,material,pick,r,walls,vents,PITCH,STUFF})
 return {world,dome,lamps,helix,fish,low,high,frame,live}
}
let city,view
const eyes=()=>{view??=new T.WebGLRenderTarget(4,4,{samples:light()?0:4,type:T.HalfFloatType});return view}
// The city, for getting it ready ahead of the first ride.
export function foresee(){city??=build();return [city.world,eye,eyes()]}
const eye=new T.PerspectiveCamera(),size=new T.Vector2(),shift=new T.Matrix4()
// Draws what is outside a car standing at (x, z) in the level when it is `high` metres up.
// base: how high that level's own floor already stands in the scene.
export function lookOut(renderer,cam,x,z,high,t,base=0){
 city??=build();eyes()
 renderer.getDrawingBufferSize(size);const k=Math.min(1,(light()?800:1280)/size.x),w=Math.round(size.x*k),h=Math.round(size.y*k);if(view.width!==w||view.height!==h)view.setSize(w,h)
 eye.fov=cam.fov;eye.aspect=cam.aspect;eye.near=.35;eye.far=6000;eye.updateProjectionMatrix();cam.updateWorldMatrix(true,false);eye.matrixAutoUpdate=false;eye.matrix.multiplyMatrices(shift.makeTranslation(-x,high-base,-z),cam.matrixWorld);eye.matrixWorldNeedsUpdate=true;eye.updateMatrixWorld(true)
 const {dome,lamps,helix,fish,low,high:up,world,frame,live}=city,over=high>(CLOUD[0]+CLOUD[1])/2;u.t.value=t;share.clock.value=t;lamps.material.uniforms.tall.value=h/Math.tan(cam.fov*Math.PI/360);frame.visible=high>4;live(t,over)
 dome.position.set(0,high,0);helix.turn(t);helix.visible=!over
 // The koi swims among the towers, and up through the cloud once he is over it
 const a=t*.11;if(over){fish.position.set(78+16*Math.sin(a*1.7),318+20*Math.sin(t*.35),-46+30*Math.cos(a*1.3));fish.rotation.set(.1,-2.2+.5*Math.sin(a*2.),.30*Math.cos(t*.35))}else{fish.position.set(-92-14*Math.sin(a),84+5*Math.sin(t*.5),-34+44*Math.cos(a*1.4));fish.rotation.set(0,-.9+.4*Math.sin(a*1.4),.08*Math.sin(t*.7))}
 low.position.set(118,132,60-((t*5.5)%300)+60);low.rotation.y=Math.PI;up.position.set(-170,338,120-((t*4)%340));up.rotation.y=Math.PI
 // Lightning somewhere in the cloud every few seconds
 const n=Math.floor(t/3.7),f=t/3.7-n,s=Math.abs(Math.sin(n*91.7))*6.28;u.bolt.value.set(Math.cos(s)*420,Math.sin(s)*420,0,f<.02?1:f<.045?.2:f<.07?.9:.8*Math.exp(-(f-.07)*26))
 const old=renderer.getRenderTarget(),shadows=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(view);renderer.render(world,eye);renderer.setRenderTarget(old);renderer.shadowMap.autoUpdate=shadows
 return view.texture
}
