// The furthest point reached, kept on this device: where he was, how he got
// there and what he was holding. Clearing it means the next run starts fresh.
import {saves} from './dev'
const KEY='nightfall.checkpoint'
export const save=data=>saves.set(KEY,JSON.stringify({v:1,...data}))
export function load(){
 try{const c=JSON.parse(saves.get(KEY));if(c?.v===1&&c.floor>=0&&c.floor<8)return c}catch{}
 return null
}
export const clear=()=>saves.remove(KEY)
