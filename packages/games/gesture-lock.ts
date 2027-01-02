export type GestureMode='pinch'|'grip'|'dwell';
/** Target acquired with relaxed open hand, locked BEFORE the close transition. */
export class GestureTargetLock{
 target=-1;private since=0;private armed=false;private done=false;private freeze=-1;private mode:GestureMode|null=null;
 reset(){this.target=-1;this.since=0;this.armed=false;this.done=false;this.freeze=-1}
 sample(idx:number,closure:number,now:number,mode:GestureMode,enabled=true):{target:number;pick:number|null}{
  if(mode!==this.mode){this.reset();this.mode=mode}
  if(!enabled||!Number.isFinite(closure)||!Number.isFinite(now)){this.reset();return{target:-1,pick:null}}
  if(mode==='dwell'){if(idx!==this.target){this.target=idx;this.since=now;this.done=false}if(idx>=0&&!this.done&&now-this.since>=850){this.done=true;return{target:idx,pick:idx}}return{target:idx,pick:null}}
  if(closure>.62){if(this.done||this.freeze!==-1){this.done=false;this.freeze=-1;this.target=-1;this.armed=false}if(idx!==this.target){this.target=idx;this.since=now;this.armed=false}if(idx>=0&&now-this.since>=140)this.armed=true;return{target:this.target,pick:null}}
  if(this.armed&&!this.done&&this.freeze<0)this.freeze=this.target;
  if(closure<.34&&this.freeze>=0&&!this.done){this.done=true;return{target:this.freeze,pick:this.freeze}}
  return{target:this.freeze>=0?this.freeze:this.target,pick:null}
 }
}
