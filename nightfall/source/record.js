// How he did: counted while he plays, read by the rank at the end of a level.
const fresh=()=>({time:0,shots:0,hits:0,weak:0,kills:0,fists:0,silent:0,wounds:0,struck:0,taken:0,alarms:0,falls:0,style:0})
export const record=fresh()
export const wipe=(saved={})=>Object.assign(record,fresh(),saved)
