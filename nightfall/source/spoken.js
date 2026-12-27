// What is said out loud after the opening, by whom. A recording is public/audio/nv-<who>-<number>.mp3, numbered in
// the order the lines stand here, so new ones go at the end of their list. The words are the ones the game shows:
// whatever puts a line on the screen has it spoken as well (sayLine in sound.js). spoken.json has the seconds each
// recording lasts, written by tools/pack_voices.sh.
import SECONDS from './spoken.json'
export const SPOKEN={
 hunter:['No guards. No alarms. I should have known.','So you are the one who does not give names.','I know this room.','You were older, last time.','I only came for the blood.',
  'The street you walked down last night. Fifty years ago.','Lanterns. People live down here.','A market. Fifty years of people nobody came back for.','The noodle stall. Somebody still keeps a candle here.',
  'The gene is in the front car. Through them, or over them.','The hatch. My blood is under it.','Fifty years of my blood, in a jar. It knows me.','The tower is still running on me. There will be a switch.','Nobody built this part.',
  'They have made something with it. It is alive.','It is the thing from the vessel. It has grown through the whole tower.','The heart of it. Four smaller ones are keeping it alive.','It has sealed the door. Those hearts are feeding it.',
  'They are me. All of them.','There is nobody else like me. There never should have been.','Neo Tokyo. Fifty years older. I never saw it from up here.','He kept everything. The chip, my gun, his swordsman’s blade.','And a bowl from the stall. He never knew whose it was.',
  'There is nobody left to hold it.','You had fifty years of them. They were mine.','You told me what you came for was in my blood.','So did I.','Goodnight.','That was me.','It has been fifty years.','On my way down.'],
 mikage:['That will do. Hold your fire.','Nobody has ever put Kurogane on his knees.','My people only make the calls. I own Sanei. All of it.','The chip was bait, hunter. The tower was the test.','What I came for is in your blood.','Goodnight.',
  'Fifty years, and you came up my own private line. Welcome home.','Do you know what your blood is worth? This is what it is worth. Look up.','It feels that, you know. So do I.','It fell out of the sky before you were born. It would grow in nothing we had.','Then we gave it you.','Get him away from it!','You have no idea what you have just cost me.',
  'A gene is only a recipe. I have had fifty years to practise.','Most never wake up. The ones who did are waiting for you.','Number forty. Say hello to your father.','Come up, then. We should do this face to face.',
  'I had it built again, stone for stone. It is the best night I ever had.','Look at you. Not a day.','Fifty years. Every morning, a little of you, and I am forty again.','Sit down. The world is ours. Your blood and my name.','Then come and take it. I have had fifty years to learn your tricks.',
  'Not again. Not in this room.','It always wanted one of us. It can have me.','Do you see? This is what you were for.','Hold your fire.','I am a hundred and four. I only ever wanted one more day.','Wait. Wait. I can make you anything you like.','Seal him. Keep the gene alive, whatever it takes.'],
 hana:['My father kept your picture by the bowls. He said you would come back.','He sold noodles on this street. I was seven, the night you went up that tower.','The man who sent you there owns everything over our heads now. MIKAGE.','He is a hundred and four and looks forty. That is your blood in him.','Tonight a train takes him more of it. It goes through the old station and never stops.','The signal levers down there still work. Make it stop.',
  'Is everyone breathing? Then get up, all of you.','The gate is open. Finish it this time.','The lights on the tower went out. All the way up. Was that you?','There is a bowl getting cold down here.','So we kept it warm. Come home.'],
 boy:['It is him! The man in the picture! Hana!','Hunters! They are coming through the roof!'],
 driver:['Do not shoot! I only drive it.','It never stops at his tower. It goes under, and nobody comes back up.','He is at the top. He is always at the top.','The red lever. Pull it and hold on.'],
 kurogane:['They sent for me to find out what you can do.','So show me. All of it.'],
 technician:['Subject stable. Beginning cryo-storage.','He is waking up. That is not possible.'],
 system:['Subject K. Gene fusion with alien tissue: 61 percent. Vital signs rising.'],
 radio:['Man down! Find him!','He is out. Take him alive.','Prods only. I want him breathing.','He is armed. Shields up, close in.','We cannot hold him. Kill him.','Seal it. Nobody leaves this room.','He is on the apron. Hunters, bring him back.','He went down the shaft. Lights on. Find him.','There! In the water! Drop on him!','Down the ropes! Go, go!','He is protecting them. Good. Second team, drop.',
  'Train is nine minutes out. Keep the platform clear.','Who touched that signal? Get down there!','Signal at danger. Brakes! Brakes!','He is on the train! Barracks car!','Lounge! Do not mind the windows!','Wake the units. All of them.','He is on the roof. Shake him off.','KARASU is with you. Clear the roof.','He has the gene! Engine crew, stop him!','The lobby! He is cutting it back! All teams!','Laboratory nine! Wake the units!',
  'Vault sealed. Target contained.','Hunter is down. His arm is dead.','All units. All units. Who is giving the orders?','Nobody is.']
}
const LINES=new Map(),HIS=new Map()
for(const [who,list] of Object.entries(SPOKEN))list.forEach((text,i)=>(who==='hunter'?HIS:LINES).set(text,'nv-'+who+'-'+String(i+1).padStart(2,'0')))
// The recording of what stands on the screen, with or without a name in front. Nothing if it is not spoken. One line
// is said by two people, so the films name the speaker.
export const recordingOf=(text,who='')=>{
 const line=text.replace(/^[A-Z]+ {2}\/\/ {2}/,''),key=who==='The Hunter'?HIS.get(line):LINES.get(line)||HIS.get(line)
 return SECONDS[key]?key:''
}
export const lasts=(text,who)=>SECONDS[recordingOf(text,who)]||0
// The tower's last room needs the first few, everything after the laboratory the rest.
export const neededOn=floor=>Object.keys(SECONDS).filter(k=>floor>=8||(floor>=4&&(/kurogane|technician|system/.test(k)||/(hunter-0[12]|mikage-(0[1-6]|29)|radio-2[34])$/.test(k))||k==='nv-radio-01'))
