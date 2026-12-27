import type {MotionDirection,MotionGameId,MotionLevel} from './motion';
export type V2={x:number;y:number}; export type V3=V2&{z:number};
export type Landmark=V3;
export type LiveInput=V2&{at:number;valid:boolean;edge:MotionDirection|null;held:MotionDirection|null;shake:boolean;fingers?:number};
export const emptyInput:LiveInput={x:0,y:0,at:0,valid:false,edge:null,held:null,shake:false};
export const clamp=(x:number,lo=-1,hi=1)=>Math.max(lo,Math.min(hi,x));
export const dirs:MotionDirection[]=['left','right','up','down'];
export const dirOf=(x:number,y:number,min=.06):MotionDirection|null=>{const a=Math.abs(x),b=Math.abs(y);if(Math.max(a,b)<min||Math.min(a,b)>Math.max(a,b)*.78)return null;return a>b?(x<0?'left':'right'):(y<0?'up':'down')};
export const fingerPose:Record<MotionDirection,number>={left:1,right:2,up:5,down:0};
const d=(a:V3,b:V3)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
function angle(a:V3,b:V3,c:V3){const x={x:a.x-b.x,y:a.y-b.y,z:a.z-b.z},y={x:c.x-b.x,y:c.y-b.y,z:c.z-b.z};return Math.acos(clamp((x.x*y.x+x.y*y.y+x.z*y.z)/(Math.hypot(x.x,x.y,x.z)*Math.hypot(y.x,y.y,y.z)||1)))}
export function recognizeFingers(p:Landmark[]):{count:number;direction:MotionDirection|null}{
 if(p.length<21||p.some(v=>![v.x,v.y,v.z].every(Number.isFinite)))return {count:-1,direction:null};
 const palm=Math.max(.00001,d(p[0],p[9])),thumb=angle(p[1],p[2],p[3])>2.35&&angle(p[2],p[3],p[4])>2.40&&d(p[4],p[9])>palm*.90&&d(p[4],p[5])>palm*.55;
 const f=[5,9,13,17].map(i=>angle(p[i],p[i+1],p[i+2])>2.45&&angle(p[i+1],p[i+2],p[i+3])>2.25&&d(p[i+3],p[0])>d(p[i+1],p[0])*1.10);
 const count=f.filter(Boolean).length+Number(thumb);
 const direction=count===0?'down':count===5?'up':!thumb&&f[0]&&count===1?'left':!thumb&&f[0]&&f[1]&&count===2?'right':null;
 return {count,direction};
}
export class StablePose{
 private candidate:MotionDirection|null=null;private since=0;private current:MotionDirection|null=null;
 reset(){this.candidate=null;this.current=null;this.since=0}
 sample(p:MotionDirection|null,t:number):{edge:MotionDirection|null;held:MotionDirection|null}{
  if(p!==this.candidate){this.candidate=p;this.since=t}
  const stable=t-this.since>=(p===null?100:140);
  let edge:MotionDirection|null=null;
  if(stable&&this.current!==p){this.current=p;edge=p}
  // During transition, do not extend a hold from the old hand pose.
  return {edge,held:p===this.current?this.current:null};
 }
}
export type Quaternion={x:number;y:number;z:number;w:number};
const multiply=(a:Quaternion,b:Quaternion):Quaternion=>({x:a.w*b.x+a.x*b.w+a.y*b.z-a.z*b.y,y:a.w*b.y-a.x*b.z+a.y*b.w+a.z*b.x,z:a.w*b.z+a.x*b.y-a.y*b.x+a.z*b.w,w:a.w*b.w-a.x*b.x-a.y*b.y-a.z*b.z});
const conjugate=(a:Quaternion):Quaternion=>({x:-a.x,y:-a.y,z:-a.z,w:a.w});
const qa=(axis:'x'|'y'|'z',rad:number):Quaternion=>({x:axis==='x'?Math.sin(rad/2):0,y:axis==='y'?Math.sin(rad/2):0,z:axis==='z'?Math.sin(rad/2):0,w:Math.cos(rad/2)});
export function orientationQuaternion(alpha:number,beta:number,gamma:number,screen=0){const r=Math.PI/180;return multiply(multiply(multiply(qa('z',alpha*r),qa('x',beta*r)),qa('y',gamma*r)),qa('z',-screen*r))}
export function relativeRotation(q:Quaternion,neutral:Quaternion):V3{
 let v=multiply(conjugate(neutral),q);if(v.w<0)v={x:-v.x,y:-v.y,z:-v.z,w:-v.w};
 const n=Math.hypot(v.x,v.y,v.z),a=n<1e-7?2:2*Math.atan2(n,v.w)/n;
 return {x:v.x*a,y:v.y*a,z:v.z*a};
}
export type CalibrationAxes={h:V3;v:V3};
const dot=(a:V3,b:V3)=>a.x*b.x+a.y*b.y+a.z*b.z;
const sub=(a:V3,b:V3):V3=>({x:a.x-b.x,y:a.y-b.y,z:a.z-b.z});
export function fitAxes(samples:V3[]):CalibrationAxes|null{
 if(samples.length!==4)return null;
 const h=sub(samples[1],samples[0]),v=sub(samples[3],samples[2]);for(const a of [h,v]){a.x/=2;a.y/=2;a.z/=2}
 const hh=dot(h,h),vv=dot(v,v),hv=dot(h,v);
 return hh>.012&&vv>.012&&hh*vv-hv*hv>hh*vv*.2?{h,v}:null;
}
export function mapRotation(r:V3,axes:CalibrationAxes|null):V2{
 if(!axes)return {x:clamp(r.y/.47),y:clamp(r.x/.47)};
 const {h,v}=axes,hh=dot(h,h),vv=dot(v,v),hv=dot(h,v),det=hh*vv-hv*hv;
 return {x:clamp((dot(r,h)*vv-dot(r,v)*hv)/det),y:clamp((dot(r,v)*hh-dot(r,h)*hv)/det)};
}
export class TiltInput{
 private armed=true;private direction:MotionDirection|null=null;
 reset(){this.armed=true;this.direction=null}
 sample(p:V2,t:number):LiveInput{
  let edge:MotionDirection|null=null;
  if(Math.max(Math.abs(p.x),Math.abs(p.y))<.15){this.armed=true;this.direction=null}
  const direction=dirOf(p.x,p.y,.28);if(this.armed&&direction){this.armed=false;this.direction=direction;edge=direction}
  const held=this.direction===dirOf(p.x,p.y,.17)?this.direction:null;
  return {...p,at:t,valid:true,edge,held,shake:false}
 }
}
export class ShakeInput{
 private lastSign=0;private lastChange=-Infinity;private lastShake=-Infinity;
 reset(){this.lastSign=0;this.lastChange=-Infinity;this.lastShake=-Infinity}
 sample(x:number,y:number,t:number,threshold=1.25):LiveInput{
  const sign=Math.abs(x)>threshold?Math.sign(x):0;let edge:MotionDirection|null=null;
  if(sign&&sign!==this.lastSign){if(this.lastSign&&t-this.lastChange>=55&&t-this.lastChange<=650){edge=sign>0?'right':'left';this.lastShake=t}this.lastSign=sign;this.lastChange=t}
  return {x:clamp(x/(threshold*3)),y:clamp(y/(threshold*3)),at:t,valid:true,edge,held:null,shake:t-this.lastShake<350}
 }
}
export type AuthoredCue={id:number;at:number;end:number;direction:MotionDirection;accent:number;lane:number;difficulty:MotionLevel};
export type MotionTrack={title:string;src:string;duration:number;cues:AuthoredCue[]};
export type V067Grade='perfect'|'good'|'miss';
export type V067Outcome={cue:AuthoredCue;grade:V067Grade;at:number};
export const bladeGrip=(p:V2):V3=>({x:clamp(p.x)*2.17,y:-clamp(p.y)*1.32+.05,z:.06});
export const cubeCenter=(cue:AuthoredCue,time:number):V3=>{
 const x=cue.direction==='left'?-.82:cue.direction==='right'?.82:cue.lane*.35;
 const y=cue.direction==='up'?.55:cue.direction==='down'?-.50:cue.lane*.32;
 return {x,y,z:(time-cue.at)*6.6};
};
export const halfCube=.29;
type Blade={grip:V3;tip:V3};
export function bladeFor(p:V2,vector:V2={x:0,y:-1}):Blade{
 const g=bladeGrip(p),n=Math.hypot(vector.x,vector.y)||1;
 return {grip:g,tip:{x:g.x+vector.x/n*.93,y:g.y-vector.y/n*.93,z:g.z-.13}};
}
const lerp=(a:V3,b:V3,t:number):V3=>({x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t});
export function segmentBox(a:V3,b:V3,c:V3,half=halfCube){
 let lo=0,hi=1;
 for(const axis of ['x','y','z'] as const){const v=b[axis]-a[axis],min=c[axis]-half,max=c[axis]+half;
  if(Math.abs(v)<1e-9){if(a[axis]<min||a[axis]>max)return false;continue}
  const l=(min-a[axis])/v,h=(max-a[axis])/v;lo=Math.max(lo,Math.min(l,h));hi=Math.min(hi,Math.max(l,h));if(lo>hi)return false;
 }return true;
}
// Exact same virtual blade endpoints used by renderer. Test the sweep in the moving cube frame.
export function sweptCube(a:Blade,b:Blade,cue:AuthoredCue,t0:number,t1:number):boolean{
 for(let i=0;i<=12;i++){const t=i/12,center=cubeCenter(cue,t0+(t1-t0)*t);if(segmentBox(lerp(a.grip,b.grip,t),lerp(a.tip,b.tip,t),center,halfCube+.065))return true}
 return false;
}
export function selectChart(track:MotionTrack,level:MotionLevel,mode:MotionGameId){
 const minSpace=[.70,.52,.37,.29][level-1],out:AuthoredCue[]=[];
 for(const cue of track.cues){if(cue.difficulty>level)continue;const last=out.at(-1);if(last&&cue.at<(Math.max(last.at,last.end)+minSpace))continue;out.push({...cue,end:mode==='saber'?cue.at:cue.end})}
 return out;
}
export class GameplayRound{
 readonly outcomes=new Map<number,V067Outcome>();score=0;combo=0;bestCombo=0;blade=bladeFor({x:0,y:0});private old:LiveInput=emptyInput;private oldTime=0;private vector:V2={x:0,y:-1};private holds=new Map<number,{started:number;covered:number;gap:number;last:number}>();private lastTick=0;private lastCut=-100;private current:LiveInput=emptyInput;
 constructor(readonly mode:MotionGameId,readonly cues:AuthoredCue[],readonly level:MotionLevel){}
 get accuracy(){return this.cues.length?Math.round([...this.outcomes.values()].reduce((n,o)=>n+(o.grade==='perfect'?1:o.grade==='good'?.72:0),0)/this.cues.length*100):0}
 private hit(c:AuthoredCue,g:V067Grade,t:number){if(this.outcomes.has(c.id))return;this.outcomes.set(c.id,{cue:c,grade:g,at:t});if(g==='miss')this.combo=0;else{this.combo++;this.bestCombo=Math.max(this.bestCombo,this.combo);this.score+=(g==='perfect'?160:100)+(c.end>c.at?80:0)+Math.min(this.combo-1,25)*4}}
 window(){return [.34,.28,.23,.19][this.level-1]}
 input(p:LiveInput,time:number){
  const previous=this.old,prevTime=this.oldTime;this.old=p;this.oldTime=time;this.current=p;
  if(!p.valid){return}
  if(this.mode==='saber'){
   const delta={x:p.x-previous.x,y:p.y-previous.y},dt=(p.at-previous.at)/1000,len=Math.hypot(delta.x,delta.y);
   const continuing=previous.valid&&dt>0&&dt<.22;
   if(continuing&&len>.014){const n=Math.hypot(delta.x,delta.y);this.vector={x:delta.x/n,y:delta.y/n}}
   const before=this.blade,after=bladeFor(p,this.vector);this.blade=after;
   if(!continuing||len<.025||len/Math.max(.012,dt)<.48||time-this.lastCut<.12)return;
   const direction=dirOf(delta.x,delta.y,.025);if(!direction)return;
   for(const c of this.cues){if(this.outcomes.has(c.id)||c.direction!==direction||Math.abs(time-c.at)>this.window())continue;
    if(sweptCube(before,after,c,Math.max(prevTime,time-.2),time)){this.hit(c,Math.abs(time-c.at)<.13?'perfect':'good',time);this.lastCut=time;break}
   }return;
  }
  if(!p.edge)return;
  for(const c of this.cues){if(this.outcomes.has(c.id)||this.holds.has(c.id)||Math.abs(time-c.at)>this.window())continue;
   if(this.mode==='rhythm'?p.edge!==c.direction:!p.shake)continue;
   if(c.end>c.at)this.holds.set(c.id,{started:time,covered:0,gap:0,last:time});else this.hit(c,Math.abs(time-c.at)<.14?'perfect':'good',time);break;
  }
 }
 resetInput(){this.old=emptyInput;this.current=emptyInput;this.lastTick=0}
 tick(time:number,now:number){
  const fresh=this.current.valid&&now-this.current.at<350;
  for(const c of this.cues){if(this.outcomes.has(c.id))continue;
   const hold=this.holds.get(c.id);
   if(hold){const dt=Math.min(.12,Math.max(0,Math.min(time,c.end)-Math.max(hold.last,c.at)));hold.last=time;
    const match=fresh&&(this.mode==='rhythm'?this.current.held===c.direction:this.current.shake);
    if(match){hold.covered+=dt;hold.gap=0}else hold.gap+=dt;
    if(hold.gap>.27){this.hit(c,'miss',time);continue}
    if(time>=c.end){this.hit(c,hold.covered>=.78*(c.end-c.at)?(Math.abs(hold.started-c.at)<.14?'perfect':'good'):'miss',time)}
   }else if(time>c.at+this.window())this.hit(c,'miss',time);
  }this.lastTick=time;
 }
 finish(time:number){for(const c of this.cues)if(!this.outcomes.has(c.id))this.hit(c,'miss',time)}
}
