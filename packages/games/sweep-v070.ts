import type {MotionDirection} from './motion';
import type {V2} from './motion-v067';
export type SweepSample = V2 & {at:number;valid:boolean};
export type Sweep = {direction:MotionDirection;from:V2;to:V2;at:number;distance:number};
/** Time-aware normalized movement, independent from static tilt/pose classification.
 * A physical phone supplies a virtual orientation pointer, never absolute 6-DoF position.
 */
export class SweepTracker {
 private last:SweepSample|null=null;
 private from:SweepSample|null=null;
 private direction:MotionDirection|null=null;
 private emitted=false;
 private travel=0;
 private current:V2|null=null;
 constructor(private readonly minimum=.27,private readonly maxGap=180){}
 get activeDirection(){return this.emitted?this.direction:null}
 reset(){this.last=null;this.from=null;this.direction=null;this.emitted=false;this.travel=0;this.current=null}
 sample(raw:SweepSample):{position:V2|null;sweep:Sweep|null}{
  if(!raw.valid||![raw.x,raw.y,raw.at].every(Number.isFinite)){this.reset();return {position:null,sweep:null}}
  const p={...raw,x:Math.max(-1,Math.min(1,raw.x)),y:Math.max(-1,Math.min(1,raw.y))};
  const prev=this.last;
  if(prev&&p.at<=prev.at)return {position:this.current,sweep:null};
  if(!prev||p.at-prev.at>this.maxGap){this.reset();this.last=p;this.current={x:p.x,y:p.y};return {position:this.current,sweep:null}}
  const dt=p.at-prev.at,dx=p.x-prev.x,dy=p.y-prev.y,len=Math.hypot(dx,dy),dominant=Math.max(Math.abs(dx),Math.abs(dy));
  // Discontinuous jumps are a tracking reset, never a synthetic swing.
  if(len>Math.max(.65,dt*.018)){this.reset();this.last=p;this.current={x:p.x,y:p.y};return {position:this.current,sweep:null}}
  const a=1-Math.exp(-dt/25);
  this.current={x:this.current!.x+(p.x-this.current!.x)*a,y:this.current!.y+(p.y-this.current!.y)*a};
  this.last=p;
  if(len<.013||len/dt<.001){if(this.from&&p.at-this.from.at>240){this.from=null;this.direction=null;this.travel=0;this.emitted=false}return {position:this.current,sweep:null}}
  if(Math.min(Math.abs(dx),Math.abs(dy))>dominant*.60){this.from=null;this.direction=null;this.travel=0;this.emitted=false;return {position:this.current,sweep:null}}
  const d= Math.abs(dx)>Math.abs(dy)?(dx<0?'left':'right'):(dy<0?'up':'down');
  if(d!==this.direction||!this.from||(!this.emitted&&p.at-this.from.at>240)){this.direction=d;this.from=prev;this.travel=0;this.emitted=false}
  this.travel+=dominant;
  const displacement=d==='left'||d==='right'?Math.abs(p.x-this.from.x):Math.abs(p.y-this.from.y);
  if(!this.emitted&&this.travel>=this.minimum&&displacement>=this.minimum&&displacement/(p.at-this.from.at)>=.0016){
   this.emitted=true;return {position:this.current,sweep:{direction:d,from:{x:this.from.x,y:this.from.y},to:{x:p.x,y:p.y},at:p.at,distance:displacement}};
  }
  return {position:this.current,sweep:null};
 }
}
