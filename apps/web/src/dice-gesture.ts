/** One commit per armed gesture. State is tied to the host action epoch. */
export class DiceGesture{
 private active:{kind:'sensor'|'manual';epoch:number;started:number;last:number;hits:number}|null=null;
 arm(kind:'sensor'|'manual',epoch:number,now:number){this.active={kind,epoch,started:now,last:now,hits:0}}
 motion(epoch:number,now:number,power:number){const a=this.active;if(!a||a.kind!=='sensor'||a.epoch!==epoch||power<.22)return false;if(a.hits===0||now-a.last>=75)a.hits++;a.last=now;return true}
 quiet(epoch:number,now:number){const a=this.active;if(!a||a.kind!=='sensor'||a.epoch!==epoch||a.hits<2||now-a.last<650)return false;this.active=null;return true}
 release(epoch:number){const a=this.active;if(!a||a.kind!=='manual'||a.epoch!==epoch)return false;this.active=null;return true}
 cancel(){this.active=null}
 get kind(){return this.active?.kind??null}
 get epoch(){return this.active?.epoch}
}
