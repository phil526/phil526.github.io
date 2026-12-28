// A floor he has left keeps its models and pictures on the graphics card until something lets them
// go. Over a whole climb that piled up (178 pictures on the street, 577 by floor 22) until a weaker
// card gave up and the picture was lost. So when he arrives somewhere new, whatever the place he
// left used and the new one does not is handed back. Nothing is thrown away on this side: if he ever
// goes back, three.js sends it to the card again the first time it is drawn.

// What a material shows: its maps, and pictures handed to its shader as uniforms.
function pictures(m,into){
 for(const v of Object.values(m))if(v?.isTexture)into.add(v)
 if(m.uniforms)for(const u of Object.values(m.uniforms)){const v=u?.value;if(v?.isTexture)into.add(v);else if(Array.isArray(v))for(const w of v)if(w?.isTexture)into.add(w)}
}
function gather(root,shapes,maps,mirrors){
 if(!root)return
 if(root.isScene){for(const v of [root.background,root.environment])if(v?.isTexture)maps.add(v)}
 root.traverse(o=>{
 if(o.geometry)shapes.add(o.geometry)
 if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material])pictures(m,maps)
 if(o.getRenderTarget)mirrors.add(o.getRenderTarget())
 })
}
// left: the level he has just left. keep: everything still in use (the new level, the lens).
export function freeFloor(left,keep){
 const shapes=new Set(),maps=new Set(),mirrors=new Set(),kept={shapes:new Set(),maps:new Set(),mirrors:new Set()}
 for(const k of keep)gather(k,kept.shapes,kept.maps,kept.mirrors)
 gather(left.world,shapes,maps,mirrors)
 let n=0
 for(const g of shapes)if(!kept.shapes.has(g)){g.dispose();n++}
 // A picture something draws into belongs to that thing and goes with it, below.
 for(const t of maps)if(!kept.maps.has(t)&&!t.isRenderTargetTexture){t.dispose();n++}
 for(const r of mirrors)if(!kept.mirrors.has(r)){r.dispose();n++}
 return n
}
