import type {MotionDirection,MotionGameId,MotionLevel} from './motion';
import {bladeFor,sweptCube,emptyInput,dirs,dirOf,type AuthoredCue,type LiveInput,type V067Outcome} from './motion-v067';
import {PPQ,compileScore,bambooPitches,AngklungInput,SustainedNoteJudge,type ScoreNote,type CompiledScore,type BambooPitch,type InstrumentAction,type TimedNote} from './score-v070';
import {SweepTracker,slashVector,type SlashDirection} from './sweep-v070';

// Original game-specific musical phrases, not extracted from another work.
// Backing, pitch and cue timing are authored together in integer musical ticks.
const styles={
 rhythm:{title:'Prism Avenue',bpm:112,roots:[48,45,53,43,48,45,50,43],chords:[[60,64,67,71],[57,60,64,67],[57,60,65,69],[55,59,62,67],[60,64,67,71],[57,60,64,67],[57,62,65,69],[55,59,62,67]],melody:[[67,69,72,71],[64,67,69,72],[69,67,65,64],[62,67,71,67],[72,71,69,67],[64,69,67,64],[65,69,74,72],[71,67,62,60]]},
 saber:{title:'Orbital Break',bpm:128,roots:[38,34,41,36,38,34,41,43],chords:[[53,57,62],[53,58,62],[53,57,60],[55,60,64],[53,57,62],[53,58,62],[53,57,60],[55,58,62]],melody:[[62,65,69,65],[58,62,65,62],[60,65,69,72],[64,67,72,67],[69,65,62,65],[70,65,62,58],[69,72,65,60],[67,62,65,62]]},
 angklung:{title:'Bamboo Morning',bpm:92,roots:[48,43,45,41,48,45,41,43],chords:[[48,55,64],[43,50,59],[45,52,60],[41,48,57],[48,55,64],[45,52,60],[41,48,57],[43,50,59]],melody:[[60,64,62,67],[67,71,69,65],[69,72,67,64],[65,64,62,60],[60,62,64,67],[69,67,64,62],[65,69,72,71],[67,65,62,60]]}
} as const;
export type PerformanceCue=AuthoredCue&{note:TimedNote;pitch:number;slashDirection?:SlashDirection};
export type PerformanceTrack={title:string;duration:number;score:CompiledScore;cues:PerformanceCue[];directional?:boolean};
export function makePerformance(mode:MotionGameId,level:MotionLevel,practice=false):PerformanceTrack{
 const style=styles[mode],P=PPQ,lead=4*P,bars=practice?4:16,notes:ScoreNote[]=[];
 const add=(tick:number,length:number,pitch:number,velocity:number,part:'backing'|'player',instrument:string,lane?:MotionDirection)=>notes.push({id:'n'+notes.length,tick,length,pitch,velocity,part,instrument,lane});
 let previousLane:MotionDirection|null=null;
 for(let beat=0;beat<4;beat++)add(beat*P,90,beat===0?72:67,.45,'backing','pluck');
 for(let bar=0;bar<bars;bar++){
  const idx=bar%8,base=lead+bar*4*P,root=style.roots[idx],chord=style.chords[idx],melody=style.melody[idx];
  // Layered harmony, moving bass and syncopated percussion; no player melody in backing.
  chord.forEach((pitch,j)=>add(base+j*30,4*P-j*30-90,pitch,bar%8<4?.20:.30,'backing','pad'));
  if(bar%8>=2)for(let k=0;k<4;k++)add(base+k*P+P*.75|0,Math.floor(P*.18),chord[(k+bar)%chord.length]+12,.24,'backing','pluck');
  for(let b=0;b<4;b++){
   add(base+b*P,(mode==='saber'? .58:.77)*P|0,root+(b===2?7:b===3&&bar%4===3?12:0),b===0?.66:.48,'backing','bass');
   if(bar>=8&&bar<12&&b%2===1)add(base+b*P+P/2,180,root+12,.35,'backing','bass');
   if(b===0||b===2||mode==='saber')add(base+b*P,100,36,b===0?.86:.65,'backing','kick');
   if(b%2===1)add(base+b*P,120,38,.53,'backing','snare');
   if(bar%4===3&&b===3){add(base+b*P+P/2,70,38,.44,'backing','snare');add(base+b*P+P*.75|0,70,38,.37,'backing','snare')}
   for(let h=0;h<2;h++)add(base+b*P+h*P/2,58,42,h?.23:.33,'backing','hat');
   if((bar>=8||bar%4===2||bar%4===3)&&b%2===0)add(base+b*P+P/2,Math.floor(P*.35),chord[(bar+b)%chord.length]+12,.29,'backing','pluck');
  }
  let slots=(mode==='angklung'?[ [0,2],[0,1.5,3],[0,1,2,3],[0,1,2,2.75,3.5] ][level-1]:
   [[0,2],[0,1,2,3],[0,.75,1.5,2.25,3],[0,.5,1,1.5,2,2.5,3,3.5]][level-1]);
  // Every difficulty retains authored long phrases: a sustained two-beat note followed by the level's closing pattern.
  if(mode!=='saber'&&level>1&&bar%4===1)slots=[0,...slots.filter(beat=>beat>=2)];
  for(let k=0;k<slots.length;k++){
   const beat=slots[k],tick=base+Math.round(beat*P),space=(slots[k+1]??4)-beat;
   const sustain=mode!=='saber'&&space>=1.5&&((bar+k)%3===1||practice&&k===0);
   const length=sustain?Math.floor(P*(space-.22)):Math.min(Math.floor(P*.32),Math.floor(P*space*.55));
   const pitch=mode==='angklung'&&practice?bambooPitches[(bar*slots.length+k)%8]:melody[k%melody.length];
   // Alternate directions without an impossible repeat during a sustained input.
   let lane=dirs[(bar+k+(bar%2?1:0))%4];if(lane===previousLane)lane=dirs[(dirs.indexOf(lane)+1)%4];previousLane=lane;
   add(tick,length,pitch,.78,'player',mode==='saber'?'cut':mode==='angklung'?'angklung':'lead',lane);
   // Each cue has a synchronized audible accompaniment onset; never a copy of the player melody.
   add(tick,mode==='saber'?150:72,mode==='saber'?pitch:42,.4,'backing',mode==='saber'?'pluck':'hat');
  }
 }
 const endTick=lead+bars*4*P+P,score=compileScore({title:practice?'Practice · '+style.title:style.title,tempos:[{tick:0,bpm:style.bpm}],endTick,notes});
 const cues=score.cues.map((note,id):PerformanceCue=>({id,at:note.at,end:mode==='saber'||note.end-note.at<.36?note.at:note.end,direction:note.lane!,accent:1,lane:mode==='angklung'?bambooPitches.indexOf(note.pitch as BambooPitch):0,difficulty:level,pitch:note.pitch,note,slashDirection:mode==='saber'&&level>=3&&id%3===2?(['up-left','down-right','up-right','down-left'] as const)[Math.floor(id/3)%4]:undefined}));
 return {title:score.title,score,cues,duration:score.duration,directional:mode==='saber'};
}
export type PerformanceSound=
 |{type:'note';note:TimedNote;hold:boolean;time:number}
 |{type:'release';id:string;time:number}
 |{type:'bamboo';action:InstrumentAction}
 |{type:'cut';time:number};
type ActiveHold={cue:PerformanceCue;started:number;covered:number;last:number;gap:number;voice:boolean};
export class PerformanceRound{
 readonly outcomes=new Map<number,V067Outcome>();score=0;combo=0;bestCombo=0;blade=bladeFor({x:0,y:0});
 readonly activePitches=new Set<number>();private activeSeats=new Map<string,number>();private tracker:SweepTracker;lastSlash:{direction:SlashDirection;time:number}|null=null;private current:LiveInput=emptyInput;
 private strokeUsed=false;private previousTime=0;private lastTime=0;private previousPosition={x:0,y:0};private bladeVector={x:0,y:-1};private hold:ActiveHold|null=null;
 private judge:SustainedNoteJudge;private shake:AngklungInput;
 readonly cues:PerformanceCue[];
 constructor(readonly mode:MotionGameId,readonly track:PerformanceTrack,readonly level:MotionLevel,private sound:(event:PerformanceSound)=>void){
  this.tracker=new SweepTracker(.22,180,!!track.directional&&level>=3);this.cues=track.cues;this.judge=new SustainedNoteJudge(track.score,this.window());
  this.shake=new AngklungInput(action=>{this.judge.event(action);if(action.type==='attack')this.activeSeats.set(action.seat,action.pitch);else this.activeSeats.delete(action.seat);this.activePitches.clear();this.activeSeats.forEach(p=>this.activePitches.add(p));this.sound({type:'bamboo',action})});
 }
 get accuracy(){return this.cues.length?Math.round([...this.outcomes.values()].reduce((n,o)=>n+(o.grade==='perfect'?1:o.grade==='good'?.72:0),0)/this.cues.length*100):0}
 window(){return [.30,.25,.20,.17][this.level-1]}
 private result(c:PerformanceCue,grade:'perfect'|'good'|'miss',at:number){
  if(this.outcomes.has(c.id))return;
  this.outcomes.set(c.id,{cue:c,grade,at});if(grade==='miss'){this.combo=0;return}
  this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo);this.score+=(grade==='perfect'?160:100)+(c.end>c.at?80:0)+Math.min(this.combo-1,25)*4;
 }
 input(p:LiveInput,time:number,seat='local',pitch:BambooPitch=60){
  time=Math.max(this.lastTime,Math.min(this.track.duration,time));
  // Per-seat instrument voices are never selected by the chart automatically.
  if(this.mode==='angklung'){
   if(!p.valid){this.shake.disconnect(seat,time);return}
   this.shake.assign(seat,pitch,time);
   if(p.shake&&p.edge)this.shake.shake(seat,time);
   return;
  }
  const prior=this.current;if(this.mode==='rhythm')this.advanceHold(time,p.at,prior);this.current=p;
  if(this.mode==='saber'){
   const prev=this.previousTime;this.previousTime=time;
   const result=this.tracker.sample(p);
   if(!result.position)return;
   if(this.track.directional){
    if(!result.sweep)return;
    const direction=result.sweep.direction;this.lastSlash={direction,time};const vector=slashVector(direction);this.blade=bladeFor({x:vector.x*.48,y:vector.y*.48},vector);
    const c=this.cues.filter(c=>!this.outcomes.has(c.id)&&(c.slashDirection??c.direction)===direction&&Math.abs(time-c.at)<=this.window()).sort((a,b)=>Math.abs(time-a.at)-Math.abs(time-b.at))[0];
    if(c){this.result(c,Math.abs(time-c.at)<.14?'perfect':'good',time);this.sound({type:'cut',time})}return;
   }
   const position=result.position,oldBlade=this.blade,dx=position.x-this.previousPosition.x,dy=position.y-this.previousPosition.y,n=Math.hypot(dx,dy);
   if(prior.valid&&n>.012)this.bladeVector={x:dx/n,y:dy/n};
   this.previousPosition=position;this.blade=bladeFor(position,this.bladeVector);
   if(result.sweep)this.strokeUsed=false;
   const direction=this.tracker.activeDirection;
   if(!direction||this.strokeUsed||(!result.sweep&&(n<.015||dirOf(dx,dy,.015)!==direction)))return;
   const before=result.sweep?bladeFor(result.sweep.from,{x:result.sweep.to.x-result.sweep.from.x,y:result.sweep.to.y-result.sweep.from.y}):oldBlade,after=this.blade;
   for(const c of this.cues){
    if(this.outcomes.has(c.id)||c.direction!==direction||Math.abs(time-c.at)>this.window())continue;
    if(sweptCube(before,after,c,Math.max(0,Math.min(prev,time),time-.24),time)){
     this.strokeUsed=true;this.result(c,Math.abs(time-c.at)<.14?'perfect':'good',time);this.sound({type:'cut',time});break;
    }
   }return;
  }
  if(this.hold){const h=this.hold;if(!p.valid||p.held!==h.cue.direction){if(h.voice){this.sound({type:'release',id:h.cue.note.id,time});h.voice=false}}return}
  if(!p.valid||!p.edge)return;
  const c=this.cues.filter(c=>!this.outcomes.has(c.id)&&c.direction===p.edge&&Math.abs(time-c.at)<=this.window()).sort((a,b)=>Math.abs(time-a.at)-Math.abs(time-b.at))[0];
  if(!c)return;
  if(c.end>c.at){this.hold={cue:c,started:time,covered:0,last:time,gap:0,voice:true};this.sound({type:'note',note:c.note,hold:true,time})}
  else{this.result(c,Math.abs(time-c.at)<.14?'perfect':'good',time);this.sound({type:'note',note:c.note,hold:false,time})}
 }
 selectPitch(seat:string,pitch:BambooPitch,time:number){if(this.mode==='angklung')this.shake.assign(seat,pitch,Math.max(this.lastTime,time))}
 resetInput(time=this.lastTime){
  this.tracker.reset();this.strokeUsed=false;this.current=emptyInput;this.previousTime=time;
  this.shake.reset(time);
  if(this.hold){this.sound({type:'release',id:this.hold.cue.note.id,time});this.hold.voice=false;this.hold.last=time}
 }
 private advanceHold(time:number,now:number,sample:LiveInput){
  if(this.hold){
   const h=this.hold,c=h.cue,dt=Math.max(0,Math.min(time,c.end)-Math.max(h.last,c.at));h.last=time;
   const match=sample.valid&&now-sample.at<300&&sample.held===c.direction;
   if(match){h.covered+=dt;h.gap=0;if(!h.voice&&time<c.end){h.voice=true;this.sound({type:'note',note:c.note,hold:true,time})}}
   else{h.gap+=dt;if(h.voice){this.sound({type:'release',id:c.note.id,time});h.voice=false}}
   if(h.gap>.23||time>=c.end){if(h.voice)this.sound({type:'release',id:c.note.id,time});this.result(c,h.covered>=.80*(c.end-c.at)?(Math.abs(h.started-c.at)<.14?'perfect':'good'):'miss',time);this.hold=null}
  }
 }
 tick(time:number,now:number){
  time=Math.max(this.lastTime,Math.min(this.track.duration,time));this.lastTime=time;
  if(this.mode==='angklung'){
   this.shake.tick(time);this.judge.tick(time);
   for(const c of this.cues){const outcome=this.judge.outcomes.get(c.note.id);if(outcome)this.result(c,outcome.grade==='miss'?'miss':outcome.coverage>=.95&&(outcome.timingError??0)<.14?'perfect':'good',time)}
   return;
  }
  this.advanceHold(time,now,this.current);
  for(const c of this.cues)if(!this.outcomes.has(c.id)&&this.hold?.cue.id!==c.id&&time>c.at+this.window())this.result(c,'miss',time);
 }
 finish(time:number){this.resetInput(time);for(const c of this.cues)if(!this.outcomes.has(c.id))this.result(c,'miss',time);this.hold=null}
}
