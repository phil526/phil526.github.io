import * as T from 'three'
import {V,glow} from './city'

const graphite=0x222831,shell=0xb2b4ad,ink=0x0a1016
export function monitor(color,n){
 const canvas=document.createElement('canvas')
 canvas.width=512;canvas.height=256
 const g=canvas.getContext('2d'),c='#'+color.toString(16).padStart(6,'0')
 g.fillStyle='#041117';g.fillRect(0,0,512,256)
 g.fillStyle=c;g.fillRect(0,0,512,5)
 g.font='bold 21px monospace';g.fillText('▲ SANEI    /   NODE   0'+n,18,34)
 g.font='13px monospace'
 for(let i=0;i<10;i++){
 g.fillStyle=i%3?'#95c9d2':c
 g.fillText((1000+i*123).toString(16).toUpperCase()+'  '+['SPECTRUM','LINK','SYNCH','BIOMETRIC'][i%4],18,64+18*i)
 g.fillRect(175,56+18*i,12+(i*73)%89,6)
 }
 g.strokeStyle=c;g.lineWidth=3
 for(let r=16;r<=80;r+=16){
 g.beginPath();g.arc(385,132,r,r*.062,r*.062+4.8);g.stroke()
 }
 for(let j=0;j<30;j++)g.fillRect(296+j*6,238,4,-4-(j*13)%18)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshBasicMaterial({map})
}
function shadowTexture(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=128
 const g=canvas.getContext('2d')
 g.filter='blur(10px)';g.fillRect(16,22,96,84)
 return new T.CanvasTexture(canvas)
}
const shadow=new T.MeshBasicMaterial({map:shadowTexture(),transparent:true,depthWrite:false,opacity:.82})
export function workstations(root,walls,n,color,block){
 const panel=monitor(color,n)
 function collider(x,y,z,w,h,d){
 walls.push(new T.Box3(new V(x-w/2,y,z-d/2),new V(x+w/2,y+h,z+d/2)))
 }
 function desk(x,z,s,screened){
 const put=(a,y,b,w,h,d,c,tex=-1,on=false)=>block(x+s*a,y,z+b,w,h,d,c,tex,on)
 collider(x,0,z,2.32,1.02,1.14)
 put(0,.48,0,2.21,.96,1.04,shell,5)
 put(0,.98,0,2.38,.1,1.16,graphite)
 put(0,1.036,0,2.37,.022,1.14,shell)
 put(0,.098,0,2.29,.14,1.1,ink)
 for(let i=0;i<3;i++){
 put(.68,.29+.247*i,.53,.71,.226,.04,graphite)
 put(.68,.33+.247*i,.56,.29,.028,.027,shell)
 }
 for(let i=0;i<8;i++)put(-.75,.23+i*.058,.531,.49,.024,.024,ink)
 put(-.78,.83,.54,.31,.037,.029,color,-1,true)
 put(-.16,1.18,-.2,.067,.27,.085,graphite)
 put(-.16,1.07,-.2,.49,.049,.23,graphite)
 put(-.16,1.495,-.2,1.14,.601,.095,ink)
 collider(x-s*.16,1.19,z-.2,1.14,.6,.1)
 const display=new T.Mesh(new T.PlaneGeometry(1.078,.536),panel)
 display.position.set(x-s*.16,1.498,z-.149);root.add(display)
 put(-.16,1.07,.23,.79,.046,.26,ink)
 for(let k=0;k<5;k++)put(-.16,1.097,.14+.042*k,.74,.01,.028,0x555e65)
 put(.43,1.081,.24,.114,.069,.157,graphite)
 for(let i=0;i<4;i++)put(.85,1.21,-.26+i*.097,.26,.33,.076,i%2?shell:graphite)
 if(screened){
 put(0,1.41,-.538,2.32,1.02,.107,shell,4)
 put(0,1.92,-.538,2.33,.033,.112,color,-1,true)
 collider(x,.94,z-.538,2.32,1,.13)
 }
 const shade=new T.Mesh(new T.PlaneGeometry(3.48,2.31),shadow)
 shade.rotation.x=-Math.PI/2;shade.position.set(x,.024,z);root.add(shade)
 block(x,3.91,z,2.61,.129,.43,graphite)
 block(x,3.83,z,2.46,.028,.29,0xdbefff,-1,true)
 glow(root,x,3.79,z,3.18,.79,0xc6ecff).material.opacity=.33
 }
 if(n){
 for(let s of [-1,1]){
 desk(s*5.94,2.16+s*.41*(n%3-1),s,(n+s)%3!==0)
 desk(s*5.94,-2.19+s*.55,s,n%2===0||s===1)
 }
 }else{
 desk(8.75,-10,1,true);desk(6.89,-13.54,1,false)
 for(let s of [-1,1]){
 desk(s*9.08,-20.12,s,true);desk(s*8.87,-23.35,s,false)
 desk(s*9.16,-30.46,s,true);desk(s*8.86,-36.64,s,true)
 }
 }
}
