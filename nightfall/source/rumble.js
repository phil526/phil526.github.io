// The controller's motors. A knock is a strong slow shake, a weak quick one and, on an Xbox pad, the triggers
// as well; a harder one takes over from a softer one that is still going. Quiet without a pad in his hands.
import {pad} from './controller'
const box=document.getElementById('rumble')
let till=0,force=0
export function buzz(strong,weak,ms,trigger=0){
 if(!pad.using||!box.checked)return
 const now=performance.now(),k=Math.max(strong,weak,trigger);if(now<till&&k<force*.8)return
 let g=null;try{g=[...navigator.getGamepads()].find(g=>g?.connected&&(g.index===pad.index||pad.index==null))}catch{}
 const m=g?.vibrationActuator;if(!m?.playEffect)return
 till=now+ms;force=k
 const o={startDelay:0,duration:ms,strongMagnitude:Math.min(1,strong),weakMagnitude:Math.min(1,weak)}
 const triggers=trigger&&(m.effects?.includes?.('trigger-rumble')??m.canPlayEffectType?.('trigger-rumble'))
 try{Promise.resolve(m.playEffect(triggers?'trigger-rumble':'dual-rumble',triggers?{...o,rightTrigger:Math.min(1,trigger)}:o)).catch(()=>{})}catch{}
}
export function still(){till=0;try{for(const g of navigator.getGamepads())g?.vibrationActuator?.reset?.()?.catch?.(()=>{})}catch{}}
