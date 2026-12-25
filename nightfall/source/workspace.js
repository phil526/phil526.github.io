import * as T from 'three'

// What every monitor in the tower shows.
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
