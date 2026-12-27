import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';import {MeshoptDecoder,MeshoptSimplifier} from 'meshoptimizer'
import {dequantize,weld,simplifyPrimitive,prune} from '@gltf-transform/functions'
await MeshoptDecoder.ready;await MeshoptSimplifier.ready
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder})
const S=new URL('../models/',import.meta.url).pathname
const d=await io.read(S+'hero/hunter.glb'),k=await io.read(S+'troops/kurogane.glb'),r=d.getRoot()
const names=Object.fromEntries(r.listNodes().map(n=>[n.getName(),n]))
for(const n of k.getRoot().listNodes())if(/hilt|tip|muzzle/.test(n.getName()))console.log(n.getName(),n.getParentNode()?.getName(),n.getTranslation(),n.getRotation(),n.getScale())
// drop
for(const m of r.listMeshes())for(const p of m.listPrimitives()){const n=p.getMaterial().getName();if(/hair|brow|lash/.test(n))p.dispose()}
for(const a of r.listAnimations())a.dispose()
const buf=r.listBuffers()[0]
for(const a of k.getRoot().listAnimations()){const nm=a.getName().split('|')[1];const b=d.createAnimation('copy|'+nm);let miss=new Set
 for(const c of a.listChannels()){const t=names[c.getTargetNode().getName()];if(!t){miss.add(c.getTargetNode().getName());continue}const s=c.getSampler(),path=c.getTargetPath()
  const cp=(ac,mul=1)=>{const n=ac.getCount(),z=ac.getElementSize(),arr=new Float32Array(n*z),e=[];for(let i=0;i<n;i++){ac.getElement(i,e);for(let j=0;j<z;j++)arr[i*z+j]=e[j]*mul}return d.createAccessor().setType(ac.getType()).setArray(arr).setBuffer(buf)}
  const q=d.createAnimationSampler().setInput(cp(s.getInput())).setOutput(cp(s.getOutput(),path==='translation'?1.015/1.143:1)).setInterpolation(s.getInterpolation());b.addSampler(q);b.addChannel(d.createAnimationChannel().setTargetNode(t).setTargetPath(path).setSampler(q))}
 console.log(nm,b.listChannels().length,[...miss].join())}
for(const [n,k2] of [['hilt',.8],['tip',.82],['muzzle',.75]]){const o=k.getRoot().listNodes().find(q=>q.getName()==='kurogane_'+n);const q=d.createNode('copy_'+n).setTranslation(o.getTranslation().map(v=>v*k2)).setRotation(o.getRotation());names[o.getParentNode().getName()].addChild(q)}
await d.transform(dequantize(),weld())
const K={cloth:.30,gear:.20,metal:.26,led:.5,skin:.75,eyes:.35}
let sum=0;for(const m of r.listMeshes())m.setWeights([]).setExtras({});for(const m of r.listMeshes())if(!m.listPrimitives().length)m.dispose()
for(const m of r.listMeshes())for(const p of m.listPrimitives()){const n=p.getMaterial().getName().replace(/^p_|\.\d+$/g,'');for(const t of p.listTargets())p.removeTarget(t);simplifyPrimitive(p,{simplifier:MeshoptSimplifier,ratio:K[n]??1,error:.02});sum+=p.getIndices().getCount()/3;console.log(n,p.getIndices().getCount()/3)}
for(const n of r.listNodes())if(n.getName()==='hunter')n.setName('copy')
for(const e of r.listExtensionsUsed())if(/meshopt/i.test(e.extensionName))e.dispose()
for(const n of r.listNodes())if(n.getSkin()&&!n.getMesh())n.dispose()
await d.transform(prune({keepAttributes:true,keepLeaves:true}))
console.log('tris',sum);await io.write('copy_raw.glb',d)
