import * as T from 'three'

// The oxygen mask he wakes up in, seen from inside his own face: the rim and the clear shell at the
// bottom of his view, the hose going up past his cheek, and what he breathes out. Four draws and the
// bubbles, and only while he is in the tank.
const N=54
function ring(){
 const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d')
 const r=g.createRadialGradient(32,32,16,32,32,31);r.addColorStop(0,'rgba(190,255,232,.05)');r.addColorStop(.72,'rgba(200,255,236,.22)');r.addColorStop(.9,'rgba(240,255,250,.95)');r.addColorStop(1,'rgba(220,255,244,0)')
 g.fillStyle=r;g.fillRect(0,0,64,64);g.fillStyle='rgba(255,255,255,.95)';g.beginPath();g.ellipse(23,21,6,4,-.7,0,7);g.fill()
 return new T.CanvasTexture(c)
}
function ribs(){const c=document.createElement('canvas');c.width=4;c.height=32;const g=c.getContext('2d'),r=g.createLinearGradient(0,0,0,32);r.addColorStop(0,'#1a2022');r.addColorStop(.5,'#8d9a9a');r.addColorStop(1,'#1a2022');g.fillStyle=r;g.fillRect(0,0,4,32);const t=new T.CanvasTexture(c);t.wrapT=T.RepeatWrapping;t.rotation=Math.PI/2;t.wrapS=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return t}
export function breather(holder,env){
 const g=new T.Group();g.visible=false;holder.add(g)
 const rubber=new T.MeshStandardMaterial({color:0x23292b,roughness:.62,metalness:.1,envMap:env,envMapIntensity:1.5}),steel=new T.MeshStandardMaterial({color:0xaab6b8,roughness:.28,metalness:.95,envMap:env,envMapIntensity:2})
 const mesh=(geo,mat,x=0,y=0,z=0,parent=g)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.frustumCulled=false;parent.add(o);return o}
 // Rim over the bridge of the nose, wider at the cheeks
 const path=new T.CatmullRomCurve3([[-.112,-.19,-.235],[-.098,-.128,-.262],[-.052,-.096,-.288],[0,-.084,-.300],[.052,-.096,-.288],[.098,-.128,-.262],[.112,-.19,-.235]].map(p=>new T.Vector3(...p)))
 mesh(new T.TubeGeometry(path,40,.0078,8),rubber)
 const shell=mesh(new T.SphereGeometry(1,28,14,0,Math.PI*2,0,Math.PI*.5).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0x9fd8cc,roughness:.12,metalness:0,envMap:env,envMapIntensity:2.6,transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide}),0,-.175,-.262);shell.scale.set(.096,.082,.112);shell.renderOrder=2
 // The valve on the front and one at each side, where the bubbles come from
 const valves=new T.InstancedMesh(new T.CylinderGeometry(.023,.026,.022,20).rotateX(Math.PI/2),steel,3),o=new T.Object3D();[[0,-.158,-.382,0,1],[-.082,-.150,-.318,.85,.62],[.082,-.150,-.318,-.85,.62]].forEach(([x,y,z,ry,s],i)=>{o.position.set(x,y,z);o.rotation.set(-.35,ry,0);o.scale.setScalar(s);o.updateMatrix();valves.setMatrixAt(i,o.matrix)});valves.frustumCulled=false;g.add(valves)
 const skin=ribs();skin.repeat.set(1,46)
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.016,-.166,-.392],[.07,-.182,-.43],[.17,-.165,-.44],[.27,-.09,-.43],[.335,.05,-.44],[.36,.22,-.47],[.36,.42,-.50]].map(p=>new T.Vector3(...p))),56,.0150,9),new T.MeshStandardMaterial({map:skin,color:0xb8c4c4,roughness:.5,metalness:.15,envMap:env,envMapIntensity:1.3}))
 // Bubbles. They leave with each breath out and run up past his eyes.
 const pos=new Float32Array(N*3).fill(9),size=new Float32Array(N),list=Array.from({length:N},()=>({life:0,x:0,y:0,z:0,s:0,w:0}))
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('size',new T.BufferAttribute(size,1))
 const dots=new T.Points(geo,new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,uniforms:{map:{value:ring()},tall:{value:900}},vertexShader:'attribute float size;uniform float tall;varying float a;void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(96.,size*tall/-p.z);a=smoothstep(0.,.0006,size);}',fragmentShader:'uniform sampler2D map;varying float a;void main(){gl_FragColor=texture2D(map,gl_PointCoord)*vec4(1.,1.,1.,a);}'}))
 dots.frustumCulled=false;dots.renderOrder=7;dots.visible=false;holder.add(dots);const buffer=new T.Vector2()
 dots.onBeforeRender=r=>{r.getDrawingBufferSize(buffer);dots.material.uniforms.tall.value=(r.getRenderTarget()?.height||buffer.y)*1.07}
 let next=0,due=0
 const puffOut=(x,y,z,spread,s)=>{const b=list[next=(next+1)%N];b.life=1;b.x=x+(Math.random()-.5)*spread;b.y=y+(Math.random()-.5)*spread*.5;b.z=z-Math.random()*.10;b.s=s*(.5+Math.random()*Math.random()*1.9);b.w=Math.random()*7;b.v=.17+Math.random()*.16}
 return {
 // film: act and t of the waking scene, blow, wet (how much water is left, 0 to 1), off (how far the mask has come away)
 tick(dt,t,film){
 g.visible=!!film&&film.off<1;dots.visible=!!film&&film.wet>.02;if(!film)return
 g.position.set(-.05*film.off,-.62*film.off*film.off+.0022*Math.sin(t*1.7),.04*film.off);g.rotation.set(.9*film.off,0,-.7*film.off)
 if(!dots.visible)return
 // Four and a half seconds to a breath, and quicker once he is afraid
 const beat=film.t>8?2.6:4.4,out=(t%beat)/beat;due-=dt
 if(film.act==='under'&&out>.45&&out<.82&&due<=0){due=.028;for(const e of [-1,1])puffOut(e*.088,-.135,-.33,.035,.0085)}
 if(film.burst){for(let i=0;i<14;i++)puffOut((Math.random()-.5)*.3,-.05,-.56,.16,.0075);film.burst=false}
 list.forEach((b,i)=>{if(b.life>0){b.life-=dt*.42;b.y+=dt*b.v*(1+b.s*60);b.x+=dt*(.045*Math.sin(b.w+t*5)+Math.sign(b.x)*.035);if(b.y>.36||b.life<=0)b.life=0}
 pos[i*3]=b.x;pos[i*3+1]=b.y;pos[i*3+2]=b.z;size[i]=b.life>0?b.s*film.wet:0})
 geo.attributes.position.needsUpdate=geo.attributes.size.needsUpdate=true
 }}
}
