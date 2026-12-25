import * as T from 'three'
import {signFaces} from './skyway'

// What makes the city in the lift glass live: signs hung on the towers with their glow in the wet
// air, steam off the roofs and out of the streets, rain, a train on its beam, and searchlights.
// panorama.js builds the towers and hands over where things may hang. Everything moves in shaders.
const HUES=[[1,.16,.10],[1,.30,.10],[.10,.75,1],[1,.10,.20],[1,.16,.62],[1,.08,.12],[.16,1,.45],[1,.55,.14]] // the eight faces of signFaces, in order
export function downtown({world,material,pick,r,walls,vents,PITCH,STUFF}){
 const o=new T.Object3D(),add=m=>{m.frustumCulled=false;world.add(m);return m}
 const many=(geo,m,n,attrs)=>{const g=new T.InstancedBufferGeometry();g.index=geo.index;for(const k of ['position','uv','normal'])if(geo.attributes[k])g.setAttribute(k,geo.attributes[k]);for(const k in attrs)g.setAttribute(k,new T.InstancedBufferAttribute(attrs[k][0],attrs[k][1]));g.instanceCount=n;return add(new T.Mesh(g,m))}
 // ---- Signs. Blades stand out from the wall, the rest lie flat on it.
 const near=walls.filter(w=>w[5]>30).sort((a,b)=>a[5]-b[5]).slice(0,300),at=[],face=[],side=[],steam=[]
 for(const [x,y,z,w,l,,vent] of near){
 // Hang it on the side turned to the lift, or the one next to it
 let ew=Math.abs(x)>Math.abs(z);if(r()>.66)ew=!ew;const s=ew?-Math.sign(x||1):-Math.sign(z||1),wall=(ew?w:l)/2,a=pick(-.36,.36)*(ew?l:w)
 if(vent){steam.push([x+(ew?s*(wall+.6):a),y,z+(ew?a:s*(wall+.6)),pick(.7,1.3),ew?s:0,ew?0:s]);continue}
 const tall=pick(9,24),wide=tall*pick(.24,.30),blade=r()>.4,out=blade?wall+wide/2+.8:wall+.7
 at.push(x+(ew?s*out:a),Math.max(9,y),z+(ew?a:s*out),wide);face.push(Math.floor(r()*8),r(),tall,ew!==blade?1:0);side.push(ew?s:0,ew?0:s)
 }
 const n=at.length/4,signs=signFaces();signs.anisotropy=8
 const place=`attribute vec4 at,face;attribute vec2 side;varying vec2 v;varying vec3 p;flat varying vec4 f;void main(){v=uv;f=face;vec3 q=at.xyz,l=position;`
 const lots={at:[new Float32Array(at),4],face:[new Float32Array(face),4],side:[new Float32Array(side),2]}
 many(new T.PlaneGeometry(1,1),material(place+`vec3 a=f.w>.5?vec3(0.,0.,1.):vec3(1.,0.,0.);vec2 back=(cameraPosition-q).xz;float turn=f.w>.5?sign(back.x):-sign(back.y);q+=a*l.x*at.w*(f.w>.5?-turn:-turn)+vec3(0.,l.y*f.z,0.);p=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`
 uniform sampler2D map;varying vec2 v;varying vec3 p;flat varying vec4 f;void main(){vec3 c=texture2D(map,vec2((f.x+v.x)/8.,v.y)).rgb;c*=c;float bad=step(.86,f.y)*step(.55,h1(floor(t*13.)+f.y*90.)),half_=step(.93,f.y)*step(.5,v.y);c*=(1.55-1.25*bad)*(1.-.85*half_)*(.85+.3*n2(v*vec2(9.,40.)+f.y*9.));gl_FragColor=vec4(air(c,p),1.);}`,{side:T.DoubleSide},{map:{value:signs}}),n,lots)
 // Their glow, hung in the wet air in front of the wall and brighter where the smog is thick
 const hue=new Float32Array(n*3);for(let i=0;i<n;i++)hue.set(HUES[face[i*4]],i*3)
 many(new T.PlaneGeometry(1,1),material(place.replace('attribute vec2 side;','attribute vec2 side;attribute vec3 hue;varying vec3 h;')+`h=hue;q+=vec3(side.x,0.,side.y)*1.6;vec4 e=viewMatrix*vec4(q,1.);e.xy+=l.xy*vec2(at.w*2.4+f.z*.9,f.z*2.3);e.z+=2.;p=q;gl_Position=projectionMatrix*e;}`,`
 varying vec2 v;varying vec3 p,h;flat varying vec4 f;void main(){vec2 q=(v-.5)*2.;float d=length(q*vec2(1.,.92)),k=pow(max(0.,1.-d),2.4),w=texture2D(fogmap,p.xz*.013+q*.16+vec2(t*.006,-t*.012)).r;float bad=step(.86,f.y)*step(.55,h1(floor(t*13.)+f.y*90.));float far=length(p-cameraPosition);gl_FragColor=vec4(h*k*(.14+.62*w)*(1.-.8*bad)*exp(-far*.0042)*smoothstep(12.,55.,far),1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending}),n,{...lots,hue:[hue,3]})
 // ---- Steam: off the roofs, out of the plant floors, and up from the gratings in the streets
 for(const [x,y,z,k] of vents)steam.push([x,y,z,k,0,0])
 for(let i=0;i<46;i++){const a=(Math.floor(pick(-4,4))+.5)*PITCH+pick(-5,5),b=pick(-190,190);steam.push(r()>.5?[a,0,b,pick(1.4,2.4),0,0]:[b,0,a,pick(1.4,2.4),0,0])}
 steam.sort((a,b)=>Math.hypot(a[0],a[2])-Math.hypot(b[0],b[2]));const PUFFS=9,from=[],puff=[]
 for(const [x,y,z,k,a,b] of steam.slice(0,150)){const beat=pick(.10,.17),lag=r();for(let j=0;j<PUFFS;j++){from.push(x,y,z,k);puff.push((j+r()*.5)/PUFFS+lag,beat,a,b)}}
 many(new T.PlaneGeometry(1,1),material(`attribute vec4 from,puff;varying vec2 v;varying vec3 p;varying float a,k;uniform float t;void main(){v=uv;float age=fract(puff.x+t*puff.y);k=puff.x*17.;
 vec3 q=from.xyz+vec3(0.,(3.+age*21.)*age*from.w,0.)+vec3(puff.z,0.,puff.w)*(1.-pow(1.-age,3.))*5.*from.w+vec3(sin(t*.23+from.x)*.6+1.4,0.,cos(t*.19+from.z)*.6+.5)*age*age*8.;
 float size=(2.2+15.*pow(age,.75))*from.w,turn=k+age*(fract(k)-.5)*3.;vec2 l=position.xy*size;vec4 e=viewMatrix*vec4(q,1.);e.xy+=vec2(l.x*cos(turn)-l.y*sin(turn),l.x*sin(turn)+l.y*cos(turn));p=q;a=smoothstep(0.,.10,age)*pow(1.-age,1.35)*smoothstep(5.,14.,-e.z)*smoothstep(3.5,8.,length(q.xz));gl_Position=projectionMatrix*e;}`,`
 varying vec2 v;varying vec3 p;varying float a,k;void main(){vec2 q=v-.5;float n=texture2D(fogmap,v*.42+k).r,m=texture2D(fogmap,v*.95+k*1.7+vec2(0.,-t*.02)).r,d=length(q)*2.;float b=smoothstep(1.,.15,d+(.5-n)*1.5)*smoothstep(.22,.75,n*.6+m*.55)*a;if(b<.004)discard;
 vec3 lit=quarter(p.xz)*(1.1+2.2*exp(-p.y*.030))+vec3(.085,.110,.135);lit*=1.05+1.25*smoothstep(.2,.8,n+(.5-v.y)*.5);vec3 c=air(lit,p);gl_FragColor=vec4(c,min(.92,b*1.15));}`,{transparent:true,depthWrite:false}),from.length/4,{from:[new Float32Array(from),4],puff:[new Float32Array(puff),4]})
 // ---- Rain falling past the glass, a box of it carried along with the eye
 const R=1100,drop=new Float32Array(R*3);for(let i=0;i<R*3;i++)drop[i]=r()
 const rain=many(new T.PlaneGeometry(1,1),material(`attribute vec3 drop;varying vec2 v;varying vec3 p;varying float a;uniform float t;void main(){v=uv;vec3 box=vec3(64.,46.,64.),q=drop*box;q.y-=t*(27.+9.*drop.x);q=mod(q-cameraPosition,box)-box*.5+cameraPosition;float d=length(q.xz-cameraPosition.xz);q.xz+=position.x*(.012+.0009*d)*normalize(vec2(-(q.z-cameraPosition.z),q.x-cameraPosition.x));q.y+=position.y*(.9+drop.z*.9);q.x+=position.y*.10;a=smoothstep(3.8,6.,length(q.xz))*smoothstep(33.,12.,d);p=q;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,`varying vec2 v;varying vec3 p;varying float a;void main(){gl_FragColor=vec4((quarter(p.xz)*1.4+vec3(.16,.20,.24)),a*.34*smoothstep(0.,.5,v.y)*smoothstep(1.,.8,v.y));}`,{transparent:true,depthWrite:false}),R,{drop:[drop,3]})
 // ---- Searchlights on five roofs
 const cone=new T.CylinderGeometry(10,.6,230,20,1,true).translate(0,115,0),beam=material('varying vec3 p,n,own;void main(){own=position;n=mat3(modelMatrix)*normal;vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',`varying vec3 p,n,own;void main(){vec3 r=normalize(p-cameraPosition);float k=pow(abs(dot(normalize(n),r)),2.2)*exp(-own.y*.013)*(.35+1.1*texture2D(fogmap,p.xz*.006+vec2(0.,p.y*.006-t*.01)).r)*smoothstep(12.,40.,length(p-cameraPosition));gl_FragColor=vec4(vec3(.42,.62,.78)*k*.40*exp(-length(p-cameraPosition)*.0012),1.);}`,{transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide})
 const beams=[[-150,70,-190],[190,84,-120],[-230,60,130],[130,72,210],[60,58,-330]].map(([x,y,z])=>{const m=add(new T.Mesh(cone,beam));m.position.set(x,y,z);return m})
 // ---- The loop line: a beam on legs down the avenue, and a train every quarter of a minute
 const RAIL=[23,38],legs=[];for(let z=-690;z<=690;z+=PITCH)legs.push(z)
 const plain=(extra)=>material('varying vec3 p,n,own;void main(){own=position;n=mat3(modelMatrix)*normal;vec4 q=modelMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',STUFF+`varying vec3 p,n,own;void main(){vec2 at=abs(n.y)>.5?p.xz:abs(n.x)>.5?p.zy:p.xy;vec3 c=stuff(at,3.,.2)*vec3(.44,.45,.46)*wash(p,n,1.);${extra}gl_FragColor=vec4(air(c,p),1.);}`)
 const track=add(new T.Mesh(new T.BoxGeometry(3.4,1.6,1400),plain('c+=vec3(.12,.75,1.)*smoothstep(.10,.04,abs(own.y-.45))*step(.5,abs(n.x))*step(.25,fract(p.z*.05))*1.1;')));track.position.set(RAIL[0],RAIL[1],0)
 const leg=new T.InstancedMesh(new T.BoxGeometry(1.8,RAIL[1],1.8).translate(0,RAIL[1]/2,0),material('varying vec3 p,n;void main(){n=normal;vec4 q=instanceMatrix*vec4(position,1.);p=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',STUFF+'varying vec3 p,n;void main(){vec2 at=abs(n.x)>.5?p.zy:p.xy;gl_FragColor=vec4(air(stuff(at,3.,.2)*vec3(.42)*wash(p,n,1.),p),1.);}'),legs.length);legs.forEach((z,i)=>{o.position.set(RAIL[0],0,z);o.scale.set(1,1,1);o.updateMatrix();leg.setMatrixAt(i,o.matrix)});add(leg)
 const train=add(new T.Mesh(new T.BoxGeometry(3.2,3.3,118,1,1,1),plain(`float car=fract((own.z+59.)/19.667),nose=smoothstep(58.,59.,abs(own.z));c=vec3(.16,.18,.20)*wash(p,n,1.6);if(abs(n.x)>.5){float w=step(abs(own.y-.35),.62)*step(.05,car)*step(car,.95),f_=fract(own.z*.5);w*=step(.08,f_);float head=step(.45,h1(floor(own.z*1.1)))*step(own.y,.35+.25*h1(floor(own.z*1.1)+3.))*step(abs(fract(own.z*1.1)-.5),.33);c+=vec3(1.,.86,.62)*w*(1.35-1.1*head);c+=vec3(1.,.10,.08)*smoothstep(.12,.05,abs(own.y+.75));c*=.35+.65*smoothstep(.0,.02,min(car,1.-car));}if(abs(n.z)>.5)c+=mix(vec3(2.6,2.4,2.),vec3(2.2,.1,.05),step(own.z,0.))*step(abs(abs(own.x)-1.05),.28)*step(abs(own.y+.6),.18);`)));train.position.set(RAIL[0],RAIL[1]+2.7,0)
 return (t,over)=>{
 train.position.z=((t*62)%1000)-560;rain.visible=!over
 beams.forEach((m,i)=>{m.rotation.set(.42*Math.sin(t*(.13+i*.017)+i*2.1),0,.46*Math.cos(t*(.11+i*.013)+i*1.3))})
 }
}
