import * as T from 'three'

// Hands everything a place needs to the graphics card a little at a time, behind a short loading
// screen: first the shaders, which browsers build in the background, then the pictures. Thrown at
// the card all in the first few frames of play, it can lock up long enough for the browser to
// give up on the picture altogether.
const later=ms=>new Promise(r=>setTimeout(r,ms))
const within=(work,ms)=>Promise.race([work,later(ms)])
// Starts on the shaders of a scene as drawn into `target`. Calling it again only adds what is new.
export function shaders(renderer,world,eye,target){
 const old=renderer.getRenderTarget();renderer.setRenderTarget(target)
 let work;try{work=renderer.compileAsync(world,eye)}catch(e){console.error(e);work=Promise.resolve()}
 renderer.setRenderTarget(old)
 return within(work.catch(()=>{}),25000)
}
function pictures(renderer,world){
 const out=new Set(),add=v=>{if(v?.isTexture&&!v.isRenderTargetTexture&&!v.isVideoTexture&&(v.image?.width||v.isCompressedTexture)&&renderer.properties.get(v).__version!==v.version)out.add(v)}
 world.traverse(o=>{for(const m of o.material?[o.material].flat():[]){Object.values(m).forEach(add);for(const u of Object.values(m.uniforms||{}))add(u?.value)}})
 return [...out]
}
// Everything a scene needs, ready to draw. progress goes from 0 to 1.
export async function ready(renderer,places,progress=()=>{}){
 let done=0;const step=()=>progress(Math.min(1,++done/(places.length*2)))
 await Promise.all(places.map(([world,eye,target])=>shaders(renderer,world,eye,target).then(step)))
 for(const [world] of places){
 let sent=0
 for(const t of pictures(renderer,world)){
 renderer.initTexture(t);sent+=t.image.width*t.image.height*(t.image.depth||1)
 // about one 2048 px picture a frame
 if(sent>4e6){sent=0;await later(16)}
 }
 step();await later(16)
 }
}
