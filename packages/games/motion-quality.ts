import type {V2} from './motion-v067';
/** Preserve the interval between samples in an HTTP polling batch. Server timestamps
 * are wall-clock milliseconds, mapped to the host's monotonic input clock. */
export function relaySampleTime(serverTime:unknown,wallNow:number,monotonicNow:number,maxAge=500):number|null{
 if(typeof serverTime!=='number'||![serverTime,wallNow,monotonicNow,maxAge].every(Number.isFinite))return null;
 const age=wallNow-serverTime;
 if(age>maxAge||age<-1000)return null;
 return monotonicNow-Math.max(0,age);
}
/** Small jitter is damped; a deliberate gesture follows quickly. Never connect a
 * tracked stroke across a long gap, hidden tab or newly acquired hand. */
export class AdaptiveHandFilter{
 private last:V2|null=null;private at=-Infinity;
 reset(){this.last=null;this.at=-Infinity}
 sample(p:V2,now:number):V2|null{
  if(![p.x,p.y,now].every(Number.isFinite)){this.reset();return null}
  const next={x:Math.max(-1,Math.min(1,p.x)),y:Math.max(-1,Math.min(1,p.y))};
  if(now<=this.at)return this.last;
  const dt=now-this.at;this.at=now;
  if(!this.last||dt>180){this.last=next;return next}
  const distance=Math.hypot(next.x-this.last.x,next.y-this.last.y),tau=distance>.18?14:distance>.065?31:72,alpha=1-Math.exp(-dt/tau);
  this.last={x:this.last.x+(next.x-this.last.x)*alpha,y:this.last.y+(next.y-this.last.y)*alpha};return this.last;
 }
}
