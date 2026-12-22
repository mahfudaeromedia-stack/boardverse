/** A presentation clock: never catch up a stalled/hidden frame by skipping a move. */
export function advanceFrame(elapsed:number,delta:number,duration:number,maxFrame=40){
 return Math.min(duration,elapsed+Math.min(maxFrame,Math.max(0,delta)));
}
export function animateVisible(duration:number,draw:(fraction:number)=>void):Promise<void>{
 return new Promise(resolve=>{
  let elapsed=0,last:number|undefined;
  const frame=(now:number)=>{
   const dt=last===undefined?0:now-last;last=now;
   if(!document.hidden)elapsed=advanceFrame(elapsed,dt,duration);
   draw(duration<=0?1:elapsed/duration);
   if(elapsed>=duration)resolve();else requestAnimationFrame(frame);
  };requestAnimationFrame(frame);
 });
}
export const holdVisible=(ms:number)=>animateVisible(ms,()=>{});
export function smoothstep(t:number){return t*t*(3-2*t)}
