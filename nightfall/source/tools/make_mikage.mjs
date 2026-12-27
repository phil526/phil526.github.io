// Makes models/troops/mikage.glb: the owner as he fights. His own body and suit (owner.glb), slimmed to a third,
// with Kurogane's fighting clips moved on to his skeleton (the same 53 bones) next to his own five.
//   node make_mikage.mjs OUT.glb   (needs @gltf-transform/core, extensions, functions and meshoptimizer), then
//   gltfpack -i OUT.glb -o ../models/troops/mikage.glb -cc -kn -km -kv -vtf -vt 14 -af 20 -at 12 -ar 10
import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer'
import {dequantize,weld,simplifyPrimitive,prune} from '@gltf-transform/functions'
await MeshoptDecoder.ready;await MeshoptSimplifier.ready
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder})
const S=process.env.MODELS||new URL('../models/troops/',import.meta.url).pathname
const d=await io.read(S+'owner.glb'),k=await io.read(S+'kurogane.glb'),r=d.getRoot(),kn=k.getRoot().listNodes()
const names=Object.fromEntries(r.listNodes().map(n=>[n.getName(),n])),hip=n=>Math.hypot(...n.getTranslation()),tall=hip(names.pelvis)/hip(kn.find(n=>n.getName()==='pelvis'))
console.log('height against Kurogane',tall)
const buf=r.listBuffers()[0],has=new Set
for(const a of r.listAnimations()){const n=a.getName().split('|')[1];has.add(n);a.setName('mikage|'+n)}
for(const a of k.getRoot().listAnimations()){
 const nm=a.getName().split('|')[1];if(has.has(nm))continue
 const b=d.createAnimation('mikage|'+nm)
 for(const c of a.listChannels()){const t=names[c.getTargetNode().getName()];if(!t)continue;const s=c.getSampler(),path=c.getTargetPath()
  const cp=(ac,mul=1)=>{const n=ac.getCount(),z=ac.getElementSize(),arr=new Float32Array(n*z),e=[];for(let i=0;i<n;i++){ac.getElement(i,e);for(let j=0;j<z;j++)arr[i*z+j]=e[j]*mul}return d.createAccessor().setType(ac.getType()).setArray(arr).setBuffer(buf)}
  const q=d.createAnimationSampler().setInput(cp(s.getInput())).setOutput(cp(s.getOutput(),path==='translation'?tall:1)).setInterpolation(s.getInterpolation());b.addSampler(q);b.addChannel(d.createAnimationChannel().setTargetNode(t).setTargetPath(path).setSampler(q))}
}
for(const n of ['hilt','tip']){const o=kn.find(q=>q.getName()==='kurogane_'+n);names[o.getParentNode().getName()].addChild(d.createNode('mikage_'+n).setTranslation(o.getTranslation().map(v=>v*.8)).setRotation(o.getRotation()))}
for(const n of r.listNodes()){if(/^owner_(muzzle|aura)$/.test(n.getName()))n.setName(n.getName().replace('owner','mikage'));if(n.getName()==='owner')n.setName('mikage')}
await d.transform(dequantize(),weld())
const KEEP={p_body:.34,p_gear:.21,p_hair:.55,led:1};let sum=0
for(const m of r.listMeshes()){m.setWeights([]).setExtras({});if(!m.listPrimitives().length)m.dispose()}
for(const m of r.listMeshes())for(const p of m.listPrimitives()){const n=p.getMaterial().getName();simplifyPrimitive(p,{simplifier:MeshoptSimplifier,ratio:KEEP[n]??1,error:.02});sum+=p.getIndices().getCount()/3;console.log(n,p.getIndices().getCount()/3)}
for(const e of r.listExtensionsUsed())if(/meshopt/i.test(e.extensionName))e.dispose()
for(const n of r.listNodes())if(n.getSkin()&&!n.getMesh())n.dispose()
await d.transform(prune({keepAttributes:true,keepLeaves:true}))
console.log('triangles',sum);await io.write(process.argv[2],d)
