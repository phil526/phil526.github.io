// How hard it is: Easy, Normal or Hard, kept with the other settings. Read `mode` wherever it matters.
import {recall,keep} from './settings'
const LEVELS=[
 // men: how many of the guards are on duty   bite: what their shots do to him   aim: how straight they shoot
 // wits: how quickly they make him out, react and call   frag: seconds between their grenades
 // hp: how much armour they wear   burst: rounds in one go   tempo: how soon they shoot again   wait, rate: how long his shield takes to start and how fast it fills
 // guns: how many soldiers may be firing in the same half second
 // pack: how many may cross between cover together   ammo: how much is lying about
 {name:'Easy',jp:'易',men:.6,bite:.75,aim:.7,wits:.7,frag:0,pack:1,guns:2,ammo:1.6,boss:.75,hp:1,burst:2,tempo:.9,wait:2.6,rate:42,score:.8},
 {name:'Normal',jp:'普',men:.72,bite:1.7,aim:1.15,wits:1,frag:15,pack:2,guns:2,ammo:1,boss:1,hp:1.5,burst:3,tempo:1.35,wait:3.4,rate:30,score:1},
 {name:'Hard',jp:'難',men:.85,bite:2.3,aim:1.5,wits:1.4,frag:8,pack:3,guns:4,ammo:.65,boss:1.35,hp:1.7,burst:4,tempo:1.7,wait:4.2,rate:22,score:1.35}]
export const mode={}
export function setMode(n,save=true){const l=LEVELS[n]?n:1;Object.assign(mode,LEVELS[l],{level:l});if(save)keep('mode',l)}
export const nextMode=()=>setMode((mode.level+1)%LEVELS.length)
setMode(recall('mode')??1,false)
