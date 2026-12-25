// The furthest point reached, kept on this device: where he was, how he got
// there and what he was holding. Clearing it means the next run starts fresh.
const KEY='nightfall.checkpoint'
let kept=null
export function save(data){kept={v:1,...data};try{localStorage.setItem(KEY,JSON.stringify(kept))}catch{}}
export function load(){
 if(kept)return kept
 try{const c=JSON.parse(localStorage.getItem(KEY));if(c?.v===1&&c.floor>=0&&c.floor<8)return kept=c}catch{}
 return null
}
export function clear(){kept=null;try{localStorage.removeItem(KEY)}catch{}}
