import * as T from 'three'
import {brisk} from './quality'

// Hands everything a place needs to the graphics card a little at a time, behind a short loading
// screen: first the shaders, which browsers build in the background, then the pictures. Thrown at
// the card all in the first few frames of play, it can lock up long enough for the browser to
// give up on the picture altogether.
const later=ms=>new Promise(r=>setTimeout(r,ms))
const within=(work,ms)=>Promise.race([work,later(ms)])
// Builds the shaders of a scene as drawn into `target`, a few at a time: dozens at once can hold a
// small card up for so long that the browser takes it for dead. Calling it again only adds what is new.
// part: only what is in here, lit the way it will be in `world`.
const BATCH=brisk?18:6
export async function shaders(renderer,world,eye,target,part=world){
 const kinds=new Map();part.traverse(o=>{for(const m of o.material?[o.material].flat():[]){const k=[m.uuid,!!o.isInstancedMesh,!!o.instanceColor,!!o.isSkinnedMesh,!!o.morphTargetInfluences,!!o.receiveShadow,Object.keys(o.geometry?.attributes||{}).length].join();if(!kinds.has(k))kinds.set(k,o)}})
 const list=[...new Set(kinds.values())],end=performance.now()+90000
 for(let i=0;i<list.length&&performance.now()<end&&!renderer.getContext().isContextLost();i+=BATCH){
 const some=list.slice(i,i+BATCH),old=renderer.getRenderTarget(),built=renderer.info.programs.length;renderer.setRenderTarget(target)
 let work;try{work=renderer.compileAsync({traverse:f=>some.forEach(f),traverseVisible(){}},eye,world)}catch(e){console.error(e)}
 renderer.setRenderTarget(old)
 if(renderer.info.programs.length>built)await within(Promise.resolve(work).catch(()=>{}),30000)
 }
}
// Resolves once the card has finished everything it was given, or after four seconds.
export async function idle(renderer){
 const gl=renderer.getContext(),end=performance.now()+4000,mark=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush()
 do await later(12);while(mark&&!gl.isContextLost()&&performance.now()<end&&gl.clientWaitSync(mark,0,0)===gl.TIMEOUT_EXPIRED)
 if(mark)gl.deleteSync(mark)
}
function pictures(renderer,world){
 const out=new Set(),add=v=>{if(v?.isTexture&&!v.isRenderTargetTexture&&!v.isVideoTexture&&(v.image?.width||v.isCompressedTexture)&&renderer.properties.get(v).__version!==v.version)out.add(v)}
 world.traverse(o=>{for(const m of o.material?[o.material].flat():[]){Object.values(m).forEach(add);for(const u of Object.values(m.uniforms||{}))add(u?.value)}})
 return [...out]
}
// Everything a scene needs, ready to draw. progress goes from 0 to 1.
// rest: milliseconds to wait between pictures, for when something is already playing.
export async function ready(renderer,places,progress=()=>{},rest=0){
 let done=0;const step=()=>progress(Math.min(1,++done/(places.length*2)))
 for(const place of places){await shaders(renderer,...place);step()}
 for(const [world,,,part=world] of places){
 let sent=0
 for(const t of pictures(renderer,part)){
 renderer.initTexture(t);sent+=t.image.width*t.image.height*(t.image.depth||1)
 // about one 2048 px picture a frame
 if(sent>2e6||rest){sent=0;await idle(renderer);if(rest)await later(rest)}
 }
 step();await idle(renderer)
 }
}
