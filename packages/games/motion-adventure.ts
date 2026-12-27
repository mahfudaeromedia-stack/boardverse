import {compileScore,PPQ,type ScoreNote,type TimedNote} from './score-v070';
import type {PerformanceTrack,PerformanceCue} from './performance-v070';
export type AdventureId='punch'|'racer'|'shuttle'|'drum';
export const adventureNames:Record<AdventureId,string>={punch:'Punch Rush',racer:'Island Racer',shuttle:'Shuttle Clash',drum:'Drum Nation'};
export const isAdventure=(v:unknown):v is AdventureId=>typeof v==='string'&&Object.prototype.hasOwnProperty.call(adventureNames,v);
export const adventureHints:Record<AdventureId,string>={punch:'Aim at the glowing training pad and make a short controlled hand movement. On phone, tilt and tap. Strike each pad once.',racer:'Steer with small left and right tilts, or move your hand across the camera. Follow the road and avoid barriers.',shuttle:'Aim the racket, then make a gentle upward sweep as the shuttle reaches the return zone. Ten serves.',drum:'Choose a drum and tap in time as its cue reaches the strike line. Each drum makes its own sound.'};
export type Aim={x:number;y:number};
const clip=(v:number,min=-1,max=1)=>Math.max(min,Math.min(max,v));
export const validAim=(a:Aim)=>[a.x,a.y].every(v=>Number.isFinite(v)&&Math.abs(v)<=1);
export const ADVENTURE_DT=1/120;
type Base={time:number;score:number;hits:number;misses:number;phase:'play'|'done';message:string};
export type Punch=Base&{game:'punch';index:number;streak:number;lastStrike:number};
export const punchPads=[{x:-.57,y:-.47},{x:.57,y:-.47},{x:-.57,y:.47},{x:.57,y:.47},{x:0,y:0}];
const sequence=[0,3,1,2,4,1,0,2,3,4,0,1,3,2,4,2,0,3,1,4,3,0,2,1];
export const punchTarget=(index:number)=>punchPads[sequence[index%sequence.length]];
export const PUNCH_WINDOW=1.20;
export const newPunch=():Punch=>({game:'punch',time:0,score:0,hits:0,misses:0,phase:'play',message:'Strike the glowing pad',index:0,streak:0,lastStrike:-1});
const nextPunch=(s:Punch,hit:boolean):Punch=>{const index=s.index+1;return {...s,index,phase:index>=sequence.length?'done':'play',hits:s.hits+Number(hit),misses:s.misses+Number(!hit),streak:hit?s.streak+1:0,score:s.score+(hit?100+Math.min(8,s.streak)*10:0),message:hit?'Clean hit!':'Missed pad'}};
export function punchStep(s:Punch):Punch{if(s.phase==='done')return s;const next={...s,time:s.time+ADVENTURE_DT};return next.time>=(s.index+1)*PUNCH_WINDOW?nextPunch(next,false):next}
export function punchHit(s:Punch,a:Aim):Punch{
 if(s.phase==='done'||!validAim(a)||s.time-s.lastStrike<.23)return s;const t=punchTarget(s.index);const next={...s,lastStrike:s.time};
 // A completed pad waits for the next scheduled window; spam cannot advance the sequence.
 if(s.time<s.index*PUNCH_WINDOW)return next;
 return Math.hypot(a.x-t.x,a.y-t.y)<.37?nextPunch(next,true):{...next,streak:0,message:'Aim at the lit pad'};
}
export const TRACK_LENGTH=460;
export const roadCenter=(d:number)=>2.4*Math.sin(d/34)+1.4*Math.sin(d/17);
export const barriers=Array.from({length:13},(_,i)=>({at:42+i*31,lane:[-1.65,1.65,0,1.65,-1.65,0][i%6]}));
export type Racer=Base&{game:'racer';distance:number;x:number;speed:number;steer:number;gate:number;damage:number;offRoad:boolean;lastCrash:number};
export const newRacer=():Racer=>({game:'racer',time:0,score:0,hits:0,misses:0,phase:'play',message:'Follow the road',distance:0,x:0,speed:0,steer:0,gate:0,damage:0,offRoad:false,lastCrash:-10});
export function raceStep(s:Racer,steer:number):Racer{
 if(s.phase==='done')return s;const h=ADVENTURE_DT,time=s.time+h,dir=Number.isFinite(steer)?clip(steer):0,x=clip(s.x+dir*4.6*h,-9,9),offRoad=Math.abs(x-roadCenter(s.distance))>2.8;
 let speed=clip(s.speed+(offRoad?-9:7.2)*h,offRoad?5:0,offRoad?7:20),distance=Math.min(TRACK_LENGTH,s.distance+speed*h),gate=s.gate,damage=s.damage,hits=s.hits,misses=s.misses,lastCrash=s.lastCrash,message=offRoad?'Return to the road':'On track';
 while(gate<barriers.length&&distance>=barriers[gate].at){const b=barriers[gate++];if(Math.abs(x-roadCenter(b.at)-b.lane)<.91){speed*=.45;damage++;misses++;lastCrash=time;message='Barrier hit'}else{hits++;message='Clear!'}}
 const done=distance>=TRACK_LENGTH||time>=65;return {...s,time,distance,x,speed,steer:dir,gate,damage,hits,misses,lastCrash,offRoad,phase:done?'done':'play',score:Math.max(0,Math.floor(distance*2)+hits*30-damage*60),message:done?(distance>=TRACK_LENGTH?'Finish line!':'Time limit'):message};
}
export type Shuttle=Base&{game:'shuttle';serve:number;flight:number;returned:boolean;returnAim:Aim|null;lastHit:number};
export const SHUTTLE_FLIGHT=1.8;
export const shuttleLanes=[-.7,.45,0,.75,-.45,.2,-.65,.65,0,-.2];
export const newShuttle=():Shuttle=>({game:'shuttle',time:0,score:0,hits:0,misses:0,phase:'play',message:'Watch the incoming shuttle',serve:0,flight:0,returned:false,returnAim:null,lastHit:-1});
export function shuttlePose(s:Shuttle){const t=s.returned?clip((s.time-s.lastHit)/.8,0,1):clip(s.flight/SHUTTLE_FLIGHT,0,1),x=shuttleLanes[s.serve%10];return s.returned?{x:x+(s.returnAim?.x??0)*t,y:1.4+Math.sin(t*Math.PI)*2,z:1-13*t}:{x:x*2*t,y:1.4+Math.sin(t*Math.PI)*2,z:-13+14*t}}
export function shuttleHit(s:Shuttle,a:Aim):Shuttle{
 if(s.phase==='done'||s.returned||!validAim(a)||s.time-s.lastHit<.3)return s;
 if(s.flight<1.40||s.flight>1.83||Math.abs(a.x-shuttleLanes[s.serve])>.38)return {...s,lastHit:s.time,message:'Wait for the return zone'};
 const accuracy=Math.abs(a.x-shuttleLanes[s.serve]);return {...s,returned:true,returnAim:a,lastHit:s.time,hits:s.hits+1,score:s.score+(accuracy<.17&&Math.abs(s.flight-1.65)<.15?100:70),message:'Returned!'};
}
export function shuttleStep(s:Shuttle):Shuttle{
 if(s.phase==='done')return s;const time=s.time+ADVENTURE_DT,flight=s.flight+ADVENTURE_DT;
 if((s.returned&&time-s.lastHit>=.8)||(!s.returned&&flight>=SHUTTLE_FLIGHT+.15)){const serve=s.serve+1;return {...s,time,serve,flight:0,returned:false,returnAim:null,misses:s.misses+Number(!s.returned),phase:serve>=10?'done':'play',message:s.returned?'Next serve':'Missed return'}}
 return {...s,time,flight};
}
export type DrumLane=0|1|2|3;
export const drumNames=['Kick','Snare','Hi-hat','Tom'] as const;
const drumInstruments=['kick','snare','hat','tom'] as const;
const drumDirections=['left','down','up','right'] as const;
export const drumLane=(x:number):DrumLane=>clip(Math.floor((x+1)*2),0,3) as DrumLane;
export function drumTrack(level:1|2|3|4=1):PerformanceTrack{
 const notes:ScoreNote[]=[],p=PPQ,lead=4*p,bpm=[92,104,116,128][level-1],roots=[45,48,43,50,45,53,43,48],bars=12;
 const add=(tick:number,length:number,pitch:number,velocity:number,part:'backing'|'player',instrument:string,lane?:ScoreNote['lane'])=>notes.push({id:'d'+notes.length,tick,length,pitch,velocity,part,instrument,lane});
 for(let i=0;i<4;i++)add(i*p,90,i===0?76:67,.4,'backing','pluck');
 for(let bar=0;bar<bars;bar++){
  const start=lead+bar*4*p,root=roots[bar%roots.length];
  for(const [i,offset] of [12,19,24].entries())add(start+i*24,4*p-100-i*24,root+offset,.23,'backing','pad');
  for(let b=0;b<4;b++)add(start+b*p,Math.floor(p*.55),root+(b===2?7:0),.36,'backing','bass');
  const pattern:([number,DrumLane])[]=level===1?[[0,0],[1,1],[2,2],[3,3]]:level===2?[[0,0],[.5,2],[1,1],[2,0],[2.5,2],[3,3]]:level===3?[[0,0],[.5,2],[1,1],[1.5,2],[2,0],[2.5,3],[3,1],[3.5,2]]:[[0,0],[.5,2],[.75,3],[1,1],[1.5,2],[2,0],[2.5,3],[3,1],[3.5,2]];
  for(const [beat,lane] of pattern){const tick=start+Math.round(beat*p);add(tick,Math.round(p*.18),[36,38,42,45][lane],.85,'player',drumInstruments[lane],drumDirections[lane]);}
 }
 const score=compileScore({title:'Island Pulse',tempos:[{tick:0,bpm}],endTick:lead+(bars*4+1)*p,notes});
 const cues=score.cues.map((note,id):PerformanceCue=>({id,note,pitch:note.pitch,at:note.at,end:note.at,direction:note.lane!,accent:1,lane:drumInstruments.indexOf(note.instrument as typeof drumInstruments[number]),difficulty:level}));
 return {title:score.title,score,cues,duration:score.duration};
}
export type DrumState=Base&{game:'drum';judged:Record<number,'perfect'|'good'|'miss'>;combo:number;best:number;lastLane:DrumLane|null;lastAt:number};
export const newDrum=():DrumState=>({game:'drum',time:0,score:0,hits:0,misses:0,phase:'play',message:'Listen to the count-in',judged:{},combo:0,best:0,lastLane:null,lastAt:-1});
export function drumAdvance(s:DrumState,track:PerformanceTrack,time:number):DrumState{
 if(s.phase==='done'||!Number.isFinite(time)||time<s.time)return s;let next={...s,time,judged:{...s.judged}};
 for(const c of track.cues)if(c.at+.19<time&&!next.judged[c.id]){next.judged[c.id]='miss';next.misses++;next.combo=0;next.message='Miss'}
 if(time>=track.duration)next.phase='done';return next;
}
export function drumHit(s:DrumState,track:PerformanceTrack,lane:DrumLane,time:number):{state:DrumState;note:TimedNote|null}{
 if(s.phase==='done'||!Number.isFinite(time)||time<s.time-.06||time-s.lastAt<.075||![0,1,2,3].includes(lane))return {state:s,note:null};
 const now=drumAdvance(s,track,Math.max(time,s.time)),c=track.cues.filter(c=>c.lane===lane&&!now.judged[c.id]&&Math.abs(c.at-time)<=.19).sort((a,b)=>Math.abs(a.at-time)-Math.abs(b.at-time))[0];
 // Every actual drum strike sounds, including offbeat strokes; only timed strikes score.
 const note:TimedNote={id:'strike-'+time+'-'+lane,tick:0,length:90,part:'player',instrument:drumInstruments[lane],pitch:[36,38,42,45][lane],velocity:.85,at:time,end:time+.16};
 if(!c)return {state:{...now,lastLane:lane,lastAt:time,message:'Off beat'},note};
 const perfect=Math.abs(c.at-time)<=.085,combo=now.combo+1;return {state:{...now,judged:{...now.judged,[c.id]:perfect?'perfect':'good'},score:now.score+(perfect?100:65),hits:now.hits+1,combo,best:Math.max(now.best,combo),lastLane:lane,lastAt:time,message:perfect?'Perfect':'Good'},note};
}
export type AdventureState=Punch|Racer|Shuttle|DrumState;
export const newAdventure=(g:AdventureId):AdventureState=>g==='punch'?newPunch():g==='racer'?newRacer():g==='shuttle'?newShuttle():newDrum();
/** Short movement detection; no movement on stale or reacquired tracking. */
export class AdventureStroke{
 private prev:{aim:Aim;at:number}|null=null;private last=-Infinity;
 reset(){this.prev=null;this.last=-Infinity}
 sample(game:AdventureId,aim:Aim,at:number,valid:boolean):Aim|null{
  if(!valid||!validAim(aim)||!Number.isFinite(at)){this.reset();return null}
  const p=this.prev;if(!p||at-p.at>270||at<=p.at){this.prev={aim,at};return null}
  if(at-p.at<65)return null;
  const dx=aim.x-p.aim.x,dy=aim.y-p.aim.y,t=at-p.at;
  if(t>210){this.prev={aim,at};return null}
  const good=game==='punch'?Math.hypot(dx,dy)>.28:game==='shuttle'?dy<-.26&&Math.abs(dy)>Math.abs(dx)*1.15:game==='drum'?dy>.25&&Math.abs(dy)>Math.abs(dx)*1.05:false;
  if(good&&at-this.last>=240){this.prev={aim,at};this.last=at;return aim}
  if(t>130)this.prev={aim,at};return null;
 }
}
