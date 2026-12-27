// What a hit looks like: ticks round the sights for a touch, a small gold star for a weak point, red
// ticks for a kill, and a word beside them for the ones worth a word. The page is only touched on a hit.
const el=document.getElementById('mark'),word=el.lastElementChild
const RANK={hit:0,weak:1,kill:2,prime:3},WORDS={head:'Headshot',core:'Reactor',eye:'Optic'}
let now=-1,till=0,saidTill=0
// kind: 'hit', 'weak' (weak point, still up), 'kill', 'prime' (killed on the weak point).
export function mark(kind,part='',time=performance.now()){
 if(time<till&&RANK[kind]<now)return
 now=RANK[kind];till=time+(now>1?260:90)
 el.className='';void el.offsetWidth;el.className=kind+' go'
 const words=kind==='prime'?WORDS[part]:'';if(words||time>saidTill){word.textContent=words||'';if(words)saidTill=time+900}
}
export const praise=words=>{word.textContent=words;saidTill=performance.now()+1100;el.className='';void el.offsetWidth;el.className='prime go'}
