// Shared authored score, independent of graphics and particular audio rendering.
export const PPQ = 480;
export const bambooPitches = [60,62,64,65,67,69,71,72] as const;
export type BambooPitch = typeof bambooPitches[number];
export const bambooNames = ['C','D','E','F','G','A','B','C′'] as const;
export type Lane = 'left'|'right'|'up'|'down';
export type Tempo = {tick:number;bpm:number};
export type ScoreNote = {id:string;tick:number;length:number;pitch:number;velocity:number;part:'backing'|'player';instrument:string;lane?:Lane;seat?:string};
export type Score = {title:string;tempos:Tempo[];endTick:number;notes:ScoreNote[]};
export type TimedNote = ScoreNote & {at:number;end:number};
const finite = (n:number) => Number.isFinite(n);
const whole = (n:number) => Number.isSafeInteger(n)&&n>=0;
export function compileScore(score:Score) {
 if(!whole(score.endTick)||score.endTick===0||score.tempos[0]?.tick!==0)throw Error('Score requires positive length and initial tempo');
 let elapsed=0;
 const marks=score.tempos.map((t,i)=>{
  if(!whole(t.tick)||t.tick>=score.endTick||!finite(t.bpm)||t.bpm<20||t.bpm>400||(i>0&&t.tick<=score.tempos[i-1].tick))throw Error('Invalid tempo map');
  if(i)elapsed+=(t.tick-score.tempos[i-1].tick)*60/(PPQ*score.tempos[i-1].bpm);
  return {...t,seconds:elapsed};
 });
 const secondsAt=(tick:number)=>{
  if(!finite(tick)||tick<0||tick>score.endTick)throw Error('Tick outside score');
  let m=marks[0];for(const mark of marks){if(mark.tick>tick)break;m=mark;}
  return m.seconds+(tick-m.tick)*60/(PPQ*m.bpm);
 };
 const ids=new Set<string>();
 const notes:TimedNote[]=score.notes.map(n=>{
  if(!n.id||ids.has(n.id)||!whole(n.tick)||!whole(n.length)||!n.length||n.tick+n.length>score.endTick||!whole(n.pitch)||n.pitch>127||!finite(n.velocity)||n.velocity<=0||n.velocity>1)throw Error('Invalid score note: '+n.id);
  if(n.instrument==='angklung'&&!bambooPitches.includes(n.pitch as BambooPitch))throw Error('Invalid angklung pitch: '+n.pitch);
  ids.add(n.id);return {...n,at:secondsAt(n.tick),end:secondsAt(n.tick+n.length)};
 }).sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));
 return {title:score.title,duration:secondsAt(score.endTick),secondsAt,notes,backing:notes.filter(n=>n.part==='backing'),cues:notes.filter(n=>n.part==='player')};
}
export type CompiledScore = ReturnType<typeof compileScore>;
export const midiHz=(pitch:number)=>440*2**((pitch-69)/12);
export const sampleRateFor=(pitch:number,recordedPitch:number)=>2**((pitch-recordedPitch)/12);

/** Transport maps absolute Web Audio clock to score time. No frame-counter drift. */
export class ScoreTransport {
 private anchor=0;private position=0;private running=false;
 constructor(readonly duration:number,private readonly audioTime:()=>number){}
 get playing(){return this.running}
 get time(){return Math.max(0,Math.min(this.duration,this.position+(this.running?Math.max(0,this.audioTime()-this.anchor):0)))}
 audioAt(songTime:number){return this.anchor+songTime-this.position}
 start(at=0,lead=.12){this.position=Math.max(0,Math.min(this.duration,at));this.anchor=this.audioTime()+Math.max(0,lead);this.running=true}
 pause(){this.position=this.time;this.running=false}
 resume(lead=.10){if(!this.running)this.start(this.position,lead)}
 stop(){this.running=false;this.position=0}
}

/** Only accompaniment is eligible for automatic playback. A player's note is never queued here. */
export class BackingScheduler {
 private cursor=0;
 constructor(private readonly score:CompiledScore,private readonly transport:ScoreTransport){}
 reset(){this.cursor=this.score.backing.findIndex(n=>n.at>=this.transport.time-1e-6);if(this.cursor<0)this.cursor=this.score.backing.length}
 schedule(now:number,emit:(note:TimedNote,at:number)=>void,horizon=.12){
  if(!this.transport.playing)return;
  while(this.cursor<this.score.backing.length){
   const note=this.score.backing[this.cursor],at=this.transport.audioAt(note.at);
   if(at>now+horizon)break;
   this.cursor++;
   if(at>=now-.025)emit(note,Math.max(now,at));
  }
 }
}
export type InstrumentAction={type:'attack'|'release';seat:string;pitch:BambooPitch;at:number};
type InstrumentState={pitch:BambooPitch;active:boolean;lastShake:number};
/** Per-seat pitch selection and live shake gate. No auto-play on cue or score. */
export class AngklungInput {
 private seats=new Map<string,InstrumentState>();
 constructor(private readonly emit:(action:InstrumentAction)=>void,private readonly timeout=.32){}
 assign(seat:string,pitch:BambooPitch,at:number){
  if(!bambooPitches.includes(pitch))throw Error('Unknown bamboo pitch');
  const state=this.seats.get(seat);
  if(state?.pitch===pitch)return;
  if(state?.active)this.emit({type:'release',seat,pitch:state.pitch,at});
  this.seats.set(seat,{pitch,active:false,lastShake:-Infinity});
 }
 shake(seat:string,at:number){
  const state=this.seats.get(seat);if(!state||!finite(at)||at<=state.lastShake)return false;
  if(state.active&&at-state.lastShake>this.timeout){this.emit({type:'release',seat,pitch:state.pitch,at:state.lastShake+this.timeout});state.active=false}
  state.lastShake=at;
  if(!state.active){state.active=true;this.emit({type:'attack',seat,pitch:state.pitch,at})}
  return true;
 }
 tick(at:number){const expired=[...this.seats].filter(([,s])=>s.active&&at-s.lastShake>=this.timeout).sort((a,b)=>a[1].lastShake-b[1].lastShake);for(const [seat,s] of expired){s.active=false;this.emit({type:'release',seat,pitch:s.pitch,at:s.lastShake+this.timeout})}}
 disconnect(seat:string,at:number){const s=this.seats.get(seat);if(s?.active)this.emit({type:'release',seat,pitch:s.pitch,at});this.seats.delete(seat)}
 reset(at:number){for(const seat of this.seats.keys())this.disconnect(seat,at)}
}

/** A note is matched by identity, selected pitch, seat and timing, not arbitrary motion. */
export class NoteJudge {
 private readonly claimed = new Set<string>();
 constructor(private readonly score:CompiledScore,private readonly tolerance=.16){}
 hit(seat:string,pitch:number,at:number):TimedNote|null {
  const note=this.score.cues.filter(n=>!this.claimed.has(n.id)&&n.pitch===pitch&&(!n.seat||n.seat===seat)&&Math.abs(n.at-at)<=this.tolerance).sort((a,b)=>Math.abs(a.at-at)-Math.abs(b.at-at))[0];
  if(!note)return null;this.claimed.add(note.id);return note;
 }
}

export type JudgedNote={id:string;grade:'hit'|'miss';coverage:number;timingError?:number};
/** Continuous long-note coverage. Accepts real instrument-gate events; no points for
 * selecting a pitch, no awards merely because a visual cue reached the line. */
export class SustainedNoteJudge {
 private active=new Map<string,{pitch:number;at:number}>();
 private coverage=new Map<string,number>();private timing=new Map<string,number>();
 private readonly result=new Map<string,JudgedNote>();
 private last=0;
 constructor(private readonly score:CompiledScore,private readonly tolerance=.16){}
 get outcomes():ReadonlyMap<string,JudgedNote>{return this.result}
 private advance(at:number){
  if(!finite(at)||at<this.last)return;
  for(const n of this.score.cues){
   if(this.result.has(n.id))continue;
   if(n.end-n.at>.35){
    const matching=[...this.active].find(([seat,s])=>s.pitch===n.pitch&&(!n.seat||n.seat===seat)&&Math.abs(s.at-n.at)<=this.tolerance);
    if(matching&&!this.timing.has(n.id))this.timing.set(n.id,Math.abs(matching[1].at-n.at));
    const elapsed=matching?Math.max(0,Math.min(at,n.end)-Math.max(this.last,n.at)):0;
    const total=(this.coverage.get(n.id)??0)+elapsed;this.coverage.set(n.id,total);
    if(at>=n.end){const ratio=Math.min(1,total/(n.end-n.at));this.result.set(n.id,{id:n.id,grade:ratio>=.80?'hit':'miss',coverage:ratio,timingError:this.timing.get(n.id)})}
   }else if(at>n.at+this.tolerance)this.result.set(n.id,{id:n.id,grade:'miss',coverage:0});
  }this.last=at;
 }
 event(a:InstrumentAction){
  if(a.at<this.last){if(a.type==='release')this.active.delete(a.seat);return;}
  this.advance(a.at);
  if(a.type==='release'){this.active.delete(a.seat);return}
  this.active.set(a.seat,{pitch:a.pitch,at:a.at});
  const note=this.score.cues.filter(n=>n.end-n.at<=.35&&!this.result.has(n.id)&&n.pitch===a.pitch&&(!n.seat||n.seat===a.seat)&&Math.abs(n.at-a.at)<=this.tolerance).sort((a,b)=>Math.abs(a.at-a.at)-Math.abs(b.at-a.at))[0];
  if(note)this.result.set(note.id,{id:note.id,grade:'hit',coverage:1,timingError:Math.abs(a.at-note.at)});
 }
 tick(at:number){this.advance(at)}
}
