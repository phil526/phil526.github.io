import * as S from './sound'

// What the doctors say, and to whom. Each line is a recording in public/audio (lab-<key>.mp3), how long it
// lasts and the words for the screen. The names are the ones on their badges.
const NAMES={mori:'DR MORI',ishii:'DR ISHII',voss:'DR VOSS',tanaka:'DR TANAKA',okoro:'DR OKORO'}
export const SAID={
 okoro1:[2.9,'Doctor Mori. His heart rate is climbing.'],okoro2:[2,'Doctor... look at his arm.'],okoro3:[1.7,'Did anyone lock the theatre?'],okoro4:[2,'That is the eleventh this year.'],okoro5:[3.9,'Easy. Easy! I am a doctor. Look, no weapon.'],okoro6:[1.8,'He is here! Everyone out!'],okoro7:[6.1,'Subject K. Day eighteen thousand, two hundred and sixty. No change.'],okoro8:[3,'These readings are wrong. They have to be wrong!'],
 ishii1:[4.4,'That is not possible. He has been under for fifty years.'],ishii2:[3.9,'The gene is awake as well. Sixty-one per cent, and rising.'],ishii3:[2.2,'Seal the door! Seal the door!'],ishii4:[3.7,'There is no lock that stops him. You saw his arm.'],ishii5:[3.4,'Every copy we grow from him dies inside a week.'],ishii6:[3,'Then why did we let him sleep for fifty years?'],ishii7:[2.8,'Please. I only read the numbers.'],ishii8:[1.8,'It is him! He is out!'],ishii9:[3.5,'Same as yesterday. Same as every day.'],ishii10:[2.6,'Get back! Get back from the glass!'],
 mori1:[3.4,'And yet, he is looking straight at you.'],mori2:[2.1,'Drain the tank. Slowly.'],mori3:[4.5,'Subject K. Can you hear me? Do not try to move.'],mori4:[2.2,'Call the guard! I want him alive!'],mori5:[3.8,'Because the Source does not want a copy. It wants him.'],mori6:[3.2,'We did not let him sleep. We were afraid of him.'],mori7:[4,'We kept you alive. Fifty years, we kept you alive.'],
 tanaka1:[3.7,'They told us Subject K was only a training story.'],tanaka2:[3.5,'Professor... I do not think this alarm is a drill.'],tanaka3:[2.6,'Take the stairs! Just go! Please!'],tanaka4:[1.7,'It is him! It is him!'],
 voss1:[4,'A training story does not have a blood type. Keep working.'],voss2:[2.7,'The chairman only counts the ones that live.'],voss3:[2.4,'Please. I have a family.']}
export const fetchLines=()=>S.fetchVoices(Object.keys(SAID))
// How far the mouth opens, 30 times a second, when the recording is not there to go by.
const guess=(text,seconds)=>Array.from({length:Math.ceil(seconds*30)},(_,i)=>Math.max(0,.45*Math.sin(i*.42)+.28*Math.sin(i*.93+text.length)))
// Someone says a line. Returns how long it takes. tone: how much of it gets through, in hertz, when there is glass or water between.
export function speak(key,w,{p,yaw,say,tone=0,gain=1}){
 const [seconds,text]=SAID[key],heard=S.voice(key,p,yaw,w.p,{tone,gain})
 w.say?.(heard||guess(text,seconds));say(NAMES[key.replace(/\d+/,'')]+'  //  '+text,seconds+.5);return seconds
}
