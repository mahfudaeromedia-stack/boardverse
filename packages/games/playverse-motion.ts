import {motionTracks,type MotionCue,type MotionDirection,type MotionGameId,type MotionLevel,type MotionGrade} from './motion';
export const gameNames:Record<MotionGameId,string>={rhythm:'Rhythm Quest',saber:'Starblade',angklung:'Angklung Orchestra'};
export const directionOrder:MotionDirection[]=['left','down','up','right'];
export const cueColors:Record<MotionDirection,string>={left:'#dc54e7',down:'#37baff',up:'#83f158',right:'#ffc745'};
export const arrows:Record<MotionDirection,string>={left:'←',right:'→',up:'↑',down:'↓'};
// Phase offsets measured from spectral flux of the existing twelve local recordings.
// Charts are intentionally authored to the existing music grid; audio playback is the master clock.
const phases:Record<MotionGameId,number[]>={rhythm:[-.022,.245,-.029,.175],saber:[-.020,-.022,-.023,-.025],angklung:[-.022,.025,-.026,-.025]};
const patterns:Record<MotionGameId,MotionDirection[]>={rhythm:['left','right','up','down','right','left','down','up','left','up','right','down'],saber:['left','up','right','down','left','down','right','up'],angklung:['left','right','up','down','left','right','down','up']};
const steps=[4,3,2,2],windows=[430,360,310,260];
export function playverseChart(mode:MotionGameId,level:MotionLevel,duration=60,song:MotionLevel=level):MotionCue[]{
 const bpm=motionTracks[mode][song].bpm,unit=60/bpm,phase=phases[mode][song-1],cues:MotionCue[]=[];
 let beat=4,index=0;
 while(beat*unit+phase<duration-1){
  const direction=patterns[mode][index%patterns[mode].length];
  const holdBeats:MotionCue['holdBeats']=mode!=='saber'&&index%5===3?level<=2?2:level===3?4:6:0;
  const at=beat*unit+phase;
  if(at+holdBeats*unit>duration-.6)break;
  cues.push({id:index,beat,at,direction,holdBeats,instrument:mode==='angklung'?'Angklung': '',inputWindowMs:windows[level-1]});
  beat+=Math.max(steps[level-1],holdBeats+2);index++;
 }
 return cues;
}
export type Gesture={x:number;y:number;direction:MotionDirection|null;held:MotionDirection|null;swing:boolean;shake:boolean;at:number};
export const neutralGesture:Gesture={x:0,y:0,direction:null,held:null,swing:false,shake:false,at:0};
export const clamp=(x:number)=>Math.max(-1,Math.min(1,x));
export function directionOf(x:number,y:number,threshold=.28):MotionDirection|null{
 if(!Number.isFinite(x)||!Number.isFinite(y)||Math.max(Math.abs(x),Math.abs(y))<threshold)return null;
 if(Math.min(Math.abs(x),Math.abs(y))>Math.max(Math.abs(x),Math.abs(y))*.72)return null;
 return Math.abs(x)>Math.abs(y)?x<0?'left':'right':y<0?'up':'down';
}
// Canonical axes: positive X right, positive Y down in the screen coordinate system.
export class GestureClassifier{
 private prior?:{x:number;y:number;t:number};
 private zone:MotionDirection|null=null;private armed=true;private lastSwing=-Infinity;private lastShake=-Infinity;private sign=0;private lastSignAt=-Infinity;private lastReversal=-Infinity;
 reset(){this.prior=undefined;this.zone=null;this.armed=true;this.lastSwing=-Infinity;this.lastShake=-Infinity;this.sign=0;this.lastSignAt=-Infinity;this.lastReversal=-Infinity}
 sample(x:number,y:number,t:number,mode:MotionGameId):Gesture{
  x=clamp(x);y=clamp(y);
  const prior=this.prior;this.prior={x,y,t};
  let held:MotionDirection|null=null;const magnitude=Math.max(Math.abs(x),Math.abs(y));
  let direction:MotionDirection|null=null,swing=false,shake=false;
  if(mode==='rhythm'){
   if(magnitude<.16){this.zone=null;this.armed=true}
   const candidate=directionOf(x,y,.30);
   if(this.armed&&candidate){this.zone=candidate;this.armed=false;direction=candidate}
   // Maintain the initially accepted direction only while that axis stays engaged.
   if(this.zone==='left'&&x<-.19||this.zone==='right'&&x>.19||this.zone==='up'&&y<-.19||this.zone==='down'&&y>.19)held=this.zone;
  }
  if(prior&&t>prior.t&&t-prior.t<500){
   const dt=Math.max(12,t-prior.t),dx=x-prior.x,dy=y-prior.y,velocity=Math.hypot(dx,dy)*1000/dt;
   if(mode==='saber'&&velocity>1.8&&Math.hypot(dx,dy)>.055&&t-this.lastSwing>180){direction=directionOf(dx,dy,.045);swing=direction!==null;if(swing)this.lastSwing=t}
   if(mode==='angklung'&&Math.abs(dx)>Math.abs(dy)*.6&&Math.abs(dx)*1000/dt>1.05){
    const sign=Math.sign(dx);if(this.sign&&sign!==this.sign&&t-this.lastSignAt<650&&t-this.lastReversal>65){this.lastReversal=t;this.lastShake=t;direction=sign<0?'left':'right'}this.sign=sign;this.lastSignAt=t;
   }
  }
  if(mode==='angklung')shake=t-this.lastShake<430;
  return {x,y,direction,held:mode==='rhythm'?held:null,swing,shake,at:t};
 }
}
export type Judgement={cue:MotionCue;grade:MotionGrade;time:number};
export class MotionRound{
 readonly outcomes=new Map<number,Judgement>();score=0;combo=0;bestCombo=0;private holds=new Map<number,{started:number;last:number;covered:number;gap:number}>();private prev:Gesture=neutralGesture;
 constructor(readonly mode:MotionGameId,readonly cues:MotionCue[],readonly bpm:number){}
 private finish(cue:MotionCue,grade:MotionGrade,time:number){if(this.outcomes.has(cue.id))return;this.outcomes.set(cue.id,{cue,grade,time});if(grade==='miss')this.combo=0;else{this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo);this.score+=(grade==='perfect'?160:100)+Math.min(100,(this.combo-1)*4)+(cue.holdBeats?80:0)}}
 get accuracy(){return this.cues.length?Math.round([...this.outcomes.values()].reduce((a,v)=>a+(v.grade==='perfect'?1:v.grade==='good'?.7:0),0)/this.cues.length*100):0}
 advance(time:number,input:Gesture,now=performance.now()){
  const fresh=now-input.at<350;
  const event=fresh&&input.at!==this.prev.at?input.direction:null;
  this.prev=input;
  for(const cue of this.cues){
   if(this.outcomes.has(cue.id))continue;
   const offset=time-cue.at,window=cue.inputWindowMs/1000,end=cue.at+cue.holdBeats*60/this.bpm;
   if(offset< -window)continue; // preview never consumes a cue
   const match=this.mode==='angklung'?fresh&&input.shake:this.mode==='saber'?fresh&&input.swing&&event===cue.direction:fresh&&((cue.holdBeats?input.held:event)===cue.direction);
   if(cue.holdBeats){
    let h=this.holds.get(cue.id);
    if(!h&&match&&offset<=window){h={started:time,last:time,covered:0,gap:0};this.holds.set(cue.id,h)}
    if(h){const dt=Math.min(.12,Math.max(0,time-h.last));h.last=time;if(time>=cue.at&&time<=end+.1){if(match){h.covered+=dt;h.gap=0}else h.gap+=dt}if(h.gap>.28){this.finish(cue,'miss',time);continue}if(time>=end){const ratio=h.covered/(end-cue.at);this.finish(cue,ratio>=.82?(Math.abs(h.started-cue.at)<=.18?'perfect':'good'):'miss',time);continue}}
    if(time>end+window)this.finish(cue,'miss',time);
   }else if(match&&Math.abs(offset)<=window){this.finish(cue,Math.abs(offset)<=Math.min(.19,window*.5)?'perfect':'good',time);break}
   else if(offset>window)this.finish(cue,'miss',time);
  }
 }
 finalize(time:number){for(const cue of this.cues)if(!this.outcomes.has(cue.id))this.finish(cue,'miss',time)}
}
export type AxisPoint={x:number;y:number};
export type AxisMapping={xx:number;xy:number;yx:number;yy:number};
export function angleDelta(a:number,b:number){return ((a-b+540)%360)-180}
export function mapFromSamples(left:AxisPoint,right:AxisPoint,up:AxisPoint,down:AxisPoint):AxisMapping|null{
 const hx=(right.x-left.x)/2,hy=(right.y-left.y)/2,vx=(down.x-up.x)/2,vy=(down.y-up.y)/2,det=hx*vy-hy*vx;
 if(Math.hypot(hx,hy)<8||Math.hypot(vx,vy)<8||Math.abs(det)<Math.hypot(hx,hy)*Math.hypot(vx,vy)*.35)return null;
 return {xx:vy/det,xy:-vx/det,yx:-hy/det,yy:hx/det};
}
export function applyAxisMapping(point:AxisPoint,m:AxisMapping|null):AxisPoint{return m?{x:point.x*m.xx+point.y*m.xy,y:point.x*m.yx+point.y*m.yy}:{x:point.x/25,y:point.y/25}}
