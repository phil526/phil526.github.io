import * as T from 'three'
import {koi,strand,share} from './skyway'
import advertURL from '../assets/advert-BbnsHMdX.webp'

// Neo Tokyo from the lifts: the whole city laid out below and climbing past the glass, drawn
// live from wherever he stands in the car. The ride runs up the outside of the building, from
// the street through the towers and the sky lanes; the last one breaks through the cloud into
// moonlight. Nothing here is near enough to touch, so it is all simple shapes and shaders: about
// fifteen draw calls. lift.js cuts it into the panes.
// How high each level stands, in metres. The cloud lies between CLOUD[0] and CLOUD[1].
export const HEIGHT={1:54,2:102,3:152,4:206,5:372,6:7,7:-10}
const CLOUD=[236,274],SPAN=1500,PITCH=46,MOON=new T.Vector3(.86,.30,-.42).normalize()
const u={t:{value:0},moon:{value:MOON},bolt:{value:new T.Vector4(0,0,0,0)}}
const AIR=`
 uniform float t;uniform vec3 moon;uniform vec4 bolt;
 float h1(float n){return fract(sin(n*91.345)*47453.3);}
 float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float fbm(vec2 p){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.;a*=.5;}return v;}
 // The air between the eye and p: rain haze low down, lit by the streets, and one slab of cloud.
 vec3 air(vec3 c,vec3 p){
 vec3 e=cameraPosition,d=p-e;float far=length(d);vec3 r=d/far;
 float low=smoothstep(170.,-10.,mix(p.y,e.y,.35)),above=smoothstep(${CLOUD[0]}.,${CLOUD[1]}.,e.y);
 vec3 haze=mix(vec3(.012,.030,.046),vec3(.095,.046,.040),low)*mix(1.,.45,above);
 float thick=(1.-exp(-pow(far*mix(.00165,.0011,above),1.35)))*(1.-above*smoothstep(240.,300.,p.y)*.8);
 c=mix(c,haze,thick);
 float a=clamp(e.y,${CLOUD[0]}.,${CLOUD[1]}.),b=clamp(p.y,${CLOUD[0]}.,${CLOUD[1]}.),run=abs(r.y)>.0008?abs(b-a)/abs(r.y):(e.y>${CLOUD[0]}.&&e.y<${CLOUD[1]}.?far:0.);run=min(run,far);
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
 lit=mix(lit,vec3(.10,.12,.15),inside);
 float d2=length(q.xz-bolt.xy);lit+=vec3(.55,.68,1.)*bolt.w*(exp(-d2*d2/90000.)*.75+.07)*(.4+f);
 float gone=smoothstep(900.,3200.,s);lit=mix(lit,vec3(.045,.060,.095),gone);
 c=mix(c,lit,k);
 }
 return c;}
`
const material=(vertex,fragment,o={},uniforms={})=>new T.ShaderMaterial({uniforms:{...u,...uniforms},vertexShader:vertex,fragmentShader:AIR+fragment,...o})
function build(){
 const world=new T.Scene(),o=new T.Object3D();let seed=5;const r=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=(a,b)=>a+(b-a)*r()
 // ---- Towers: a grid of blocks, tallest near the middle, stepped in as they rise
 const list=[],crowns=[],boards=[]
 for(let i=-17;i<=17;i++)for(let j=-17;j<=17;j++){
 const x=i*PITCH,z=j*PITCH,d=Math.hypot(x,z);if(Math.abs(i)<1&&Math.abs(j)<1||d>SPAN*.55)continue
 const core=Math.exp(-((d-150)**2)/60000),wide=pick(24,33),deep=pick(24,33);let h=pick(22,60)+core*pick(20,125);if(r()>.93&&d>80)h=pick(250,345);if(d<60)h=Math.min(h,pick(28,46))
 if(Math.abs(i)<=1&&j<0&&j>-9||Math.abs(j)<1)h=Math.min(h,pick(16,34)) // long views left open
 const tone=r();let y=0,w=wide,l=deep;const steps=h>70?3:h>40?2:1;for(let k=0;k<steps;k++){const top=h*(steps===1?1:[.58,.84,1][k+3-steps]);list.push([x,y,z,w,top-y,l,tone,r()]);y=top;w*=pick(.66,.86);l*=pick(.66,.86)}
 if(h>90||r()>.7)crowns.push([x,h,z,w,l])
 if(h>62&&d<430&&d>60&&r()>.62)boards.push([x,h,z,wide,deep,d])
 }
 const towers=new T.InstancedMesh(new T.BoxGeometry(1,1,1).translate(0,.5,0),material(`attribute vec2 tone;varying vec3 p,n,own;flat varying vec2 k;flat varying vec3 size;void main(){k=tone;size=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));own=position*size;n=normal;vec4 q=instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,`
 varying vec3 p,n,own;flat varying vec2 k;flat varying vec3 size;
 void main(){
 vec3 c;float s=k.x*97.+k.y*13.;
 if(n.y>.5){vec2 q=abs(own.xz)/size.xz*2.;c=vec3(.012,.015,.019)*(.6+.8*n2(own.xz*.7+s));float e=max(q.x,q.y);c+=vec3(.10,.42,.55)*smoothstep(.93,.96,e)*step(.55,k.y)*.8;c+=vec3(.35,.22,.10)*step(.86,h2(floor(own.xz*.35)+s))*.5;}
 else{
 float along=abs(n.x)>.5?own.z:own.x,span=abs(n.x)>.5?size.z:size.x,up=p.y;int kind=int(floor(k.x*5.));
 vec2 cell=kind==0?vec2(1.5,3.6):kind==1?vec2(3.2,3.3):kind==2?vec2(6.,3.6):kind==3?vec2(2.4,3.2):vec2(1.1,7.2),g=vec2(along/cell.x,up/cell.y),id=floor(g),f=fract(g),fw=fwidth(g);
 float edge=smoothstep(0.,.8,span*.5-abs(along));
 float busy=kind==0?.42:kind==2?.62:.34,a=h2(id+s),row=h1(id.y+s*3.),on=step(1.-busy*(.45+1.1*row),a);on=max(on,step(.93,row));
 vec2 m=smoothstep(vec2(.08)-fw,vec2(.08)+fw,f)*smoothstep(vec2(.94,.80)+fw,vec2(.94,.80)-fw,f);float pane_=m.x*m.y,far_=smoothstep(.45,1.3,max(fw.x,fw.y));
 vec3 warm=mix(vec3(1.,.58,.25),vec3(.70,.90,1.),step(kind==0||kind==2?.35:.80,h2(id*1.7+s+4.)));warm=mix(warm,vec3(1.,.18,.42),step(.965,h2(id+s*2.+8.)));
 // Up close: blinds let down to different heights, a mullion, desks and people dark against the light
 float drop=h2(id+s+31.),blind=step(1.-.75*drop*drop,f.y)*(.55+.45*step(.4,fract(f.y*14.))),desk=step(f.y,.16+.20*h2(vec2(floor(g.x*3.),id.y)+s)),man=step(.84,h2(id+s+51.))*smoothstep(.09,.07,abs(f.x-.3-.4*h1(id.x+s)))*step(f.y,.55);vec3 inside_=mix(warm*(.55+.75*f.y),warm*vec3(1.,.8,.6)*.55,step(.01,blind)*.8);inside_*=(1.-.72*max(desk,man))*(1.-.75*smoothstep(.030,.018,abs(f.x-.51)));
 vec3 near_=mix(inside_,warm,far_)*on*pane_*(.45+.9*h2(id+s+21.))+vec3(.012,.022,.030)*(1.-on)*pane_*(.6+f.y),mean=mix(vec3(1.,.62,.32),vec3(.74,.88,1.),kind==0||kind==2?.6:.2)*busy*.40*(.7+.6*row);
 float slab=smoothstep(.05,.0,abs(f.y-.0))+smoothstep(.95,1.,f.y),fin=kind==0||kind==3?smoothstep(.07,.03,min(f.x,1.-f.x)):0.,unit_=step(.80,h2(id+s+71.))*step(.10,f.x)*step(f.x,.42)*step(f.y,.10);
 c=vec3(.012,.015,.020)*(.7+.6*n2(vec2(along,up)*.21+s))*(1.+(1.3*slab+1.5*fin+2.*unit_)*(1.-far_)*edge)+mix(near_,mean,far_)*edge*.95;
 // Light run up the corners, bands round the top, and rain-dark ribs between the bays
 if(k.y>.62){vec3 neon=k.x<.3?vec3(.10,.72,1.):k.x<.6?vec3(1.,.16,.30):k.x<.8?vec3(.95,.45,.12):vec3(.55,.25,1.);float strip=smoothstep(.55+fwidth(along),.25,abs(span*.5-abs(along)-.5));c+=neon*strip*1.7;}
 if(k.y<.30){float b=size.y-own.y;vec3 neon=k.x<.5?vec3(.12,.80,1.):vec3(1.,.30,.14);c+=neon*(smoothstep(.7,.3,abs(b-2.2))+.7*smoothstep(.5,.2,abs(b-4.6)))*1.4;}
 c+=vec3(1.,.40,.16)*exp(-up*.055)*.11*(.6+.8*n2(vec2(along*.3,s)));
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
 return {world,dome,lamps,helix,fish,low,high,frame}
}
let city,view
const eye=new T.PerspectiveCamera(),size=new T.Vector2(),shift=new T.Matrix4()
// Draws what is outside a car standing at (x, z) in the level when it is `high` metres up.
// base: how high that level's own floor already stands in the scene.
export function lookOut(renderer,cam,x,z,high,t,base=0){
 city??=build();view??=new T.WebGLRenderTarget(4,4,{samples:4,type:T.HalfFloatType})
 renderer.getDrawingBufferSize(size);const k=Math.min(1,1280/size.x),w=Math.round(size.x*k),h=Math.round(size.y*k);if(view.width!==w||view.height!==h)view.setSize(w,h)
 eye.fov=cam.fov;eye.aspect=cam.aspect;eye.near=.35;eye.far=6000;eye.updateProjectionMatrix();cam.updateWorldMatrix(true,false);eye.matrixAutoUpdate=false;eye.matrix.multiplyMatrices(shift.makeTranslation(-x,high-base,-z),cam.matrixWorld);eye.matrixWorldNeedsUpdate=true;eye.updateMatrixWorld(true)
 const {dome,lamps,helix,fish,low,high:up,world,frame}=city,over=high>(CLOUD[0]+CLOUD[1])/2;u.t.value=t;share.clock.value=t;lamps.material.uniforms.tall.value=h/Math.tan(cam.fov*Math.PI/360);frame.visible=high>4
 dome.position.set(0,high,0);helix.turn(t);helix.visible=!over
 // The koi swims among the towers, and up through the cloud once he is over it
 const a=t*.11;if(over){fish.position.set(78+16*Math.sin(a*1.7),318+20*Math.sin(t*.35),-46+30*Math.cos(a*1.3));fish.rotation.set(.1,-2.2+.5*Math.sin(a*2.),.30*Math.cos(t*.35))}else{fish.position.set(-92-14*Math.sin(a),84+5*Math.sin(t*.5),-34+44*Math.cos(a*1.4));fish.rotation.set(0,-.9+.4*Math.sin(a*1.4),.08*Math.sin(t*.7))}
 low.position.set(118,132,60-((t*5.5)%300)+60);low.rotation.y=Math.PI;up.position.set(-170,338,120-((t*4)%340));up.rotation.y=Math.PI
 // Lightning somewhere in the cloud every few seconds
 const n=Math.floor(t/3.7),f=t/3.7-n,s=Math.abs(Math.sin(n*91.7))*6.28;u.bolt.value.set(Math.cos(s)*420,Math.sin(s)*420,0,f<.02?1:f<.045?.2:f<.07?.9:.8*Math.exp(-(f-.07)*26))
 const old=renderer.getRenderTarget(),shadows=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(view);renderer.render(world,eye);renderer.setRenderTarget(old);renderer.shadowMap.autoUpdate=shadows
 return view.texture
}
