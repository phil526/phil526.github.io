import * as T from 'three'

// Raindrops on the bodycam housing. Each drop is stamped into a small
// canvas as an encoded normal (R = x slope, G = y slope, A = coverage),
// so the post pass can refract the frame through it like a real lens bead.
const W=384,H=216
const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H
const g=canvas.getContext('2d')
export const lensMap=new T.CanvasTexture(canvas)
lensMap.minFilter=lensMap.magFilter=T.LinearFilter;lensMap.generateMipmaps=false

function stamp(size){
 const c=document.createElement('canvas');c.width=c.height=size
 const x=c.getContext('2d'),img=x.createImageData(size,size),r=size/2
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){
 const dx=(i+.5-r)/r,dy=(j+.5-r)/r*1.08,d=dx*dx+dy*dy,k=(j*size+i)*4
 if(d>=1){img.data[k+3]=0;continue}
 // A bead is flatter on top and heavier at the bottom.
 const h=Math.sqrt(1-d),sx=dx/(h+.25),sy=dy/(h+.25)
 img.data[k]=128+Math.max(-127,Math.min(127,sx*72))
 img.data[k+1]=128+Math.max(-127,Math.min(127,sy*72))
 img.data[k+2]=Math.min(255,255*Math.pow(1-d,.35))
 img.data[k+3]=255*Math.min(1,(1-d)*9)
 }
 x.putImageData(img,0,0);return c
}
const bead=stamp(48),dot=stamp(12)
const drops=[],trails=[]
let wipe=-1,amount=1,clock=0
function spawn(big){
 drops.push({x:Math.random()*W,y:Math.random()*H*(big?.75:1),r:big?2.6+Math.random()*3.6:.8+Math.random()*1.4,v:0,stick:Math.random()*4,age:0})
}
for(let i=0;i<46;i++)spawn(i<9)
export function wipeLens(){if(wipe<0)wipe=0}
// wet: 1 outside in the rain, 0 indoors (drops slowly evaporate).
export function updateLens(dt,wet,speed=0){
 clock+=dt
 amount+=(wet-amount)*Math.min(1,dt*(wet?.6:.08))
 if(wet&&drops.length<110&&Math.random()<dt*(5+speed*2))spawn(Math.random()<.18)
 g.globalCompositeOperation='source-over'
 g.fillStyle='rgb(128,128,0)';g.globalAlpha=1;g.clearRect(0,0,W,H)
 for(let i=trails.length;i--;){
 const t=trails[i];t.life-=dt*.12
 if(t.life<=0){trails.splice(i,1);continue}
 g.globalAlpha=Math.min(1,t.life*1.5)*amount
 g.drawImage(dot,t.x-t.r,t.y-t.r,t.r*2,t.r*2)
 }
 for(let i=drops.length;i--;){
 const d=drops[i];d.age+=dt
 // Heavy drops break free and run down, leaving a trail of beads.
 if(d.r>3.9&&(d.stick-=dt)<0){
 d.v=Math.min(60,d.v+dt*(18+d.r*3));d.y+=d.v*dt;d.x+=Math.sin(d.y*.09+d.r)*dt*7
 if(Math.random()<dt*14)trails.push({x:d.x+(Math.random()-.5)*d.r*.4,y:d.y-d.r*.9,r:.7+Math.random()*1.3,life:1})
 d.r-=dt*.25
 if(Math.random()<dt*.8)d.stick=.3+Math.random()*1.5,d.v=0
 }
 if(d.y>H+12||d.r<.8||(!wet&&Math.random()<dt*.05)){drops.splice(i,1);continue}
 g.globalAlpha=amount*Math.min(1,d.age*3)
 g.drawImage(d.r>2.6?bead:dot,d.x-d.r,d.y-d.r*1.1,d.r*2,d.r*2.2)
 }
 if(wipe>=0){
 wipe+=dt*2.6
 const edge=wipe*W*1.3-W*.15
 g.globalAlpha=1;g.clearRect(0,0,Math.max(0,edge),H)
 for(let i=drops.length;i--;)if(drops[i].x<edge)drops.splice(i,1)
 for(let i=trails.length;i--;)if(trails[i].x<edge)trails.splice(i,1)
 if(wipe>1)wipe=-1
 }
 lensMap.needsUpdate=true
 return amount
}
