export type BeatTrack='pulse'|'arcade';
const bpm:Record<BeatTrack,number>={pulse:132,arcade:144};
const scale=[0,3,5,7,10,12,15,17];
export class MotionBeat{
 private context:AudioContext|null=null;private timer:ReturnType<typeof setInterval>|null=null;private next=0;private step=0;private track:BeatTrack='pulse';private level=.45;private beatHandler:(beat:number)=>void=()=>{};
 start(track:BeatTrack,level:number,onBeat:(beat:number)=>void){this.stop();this.track=track;this.level=level;this.beatHandler=onBeat;const Ctx=window.AudioContext;if(!Ctx)return;this.context??=new Ctx();void this.context.resume();this.next=this.context.currentTime+.08;this.step=0;this.timer=setInterval(()=>this.schedule(),22)}
 stop(){if(this.timer)clearInterval(this.timer);this.timer=null}
 setLevel(value:number){this.level=value}
 private schedule(){const ctx=this.context;if(!ctx||ctx.state!=='running')return;const spacing=60/bpm[this.track]/4;while(this.next<ctx.currentTime+.09){const step=this.step%32,t=this.next;this.kick(t,step%4===0?1:.55);if(step%8===4)this.snare(t);if(step%2===0)this.hat(t,step%4===2?.48:.28);if(step%8===0)this.beatHandler(Math.floor(this.step/8));if(step%4===0)this.bass(t,step);if(step%2===0&&step%8!==6)this.lead(t,step);this.next+=spacing;this.step++}}
 private tone(freq:number,at:number,duration:number,volume:number,type:OscillatorType='sine',endFreq=freq){const ctx=this.context;if(!ctx||this.level<=0)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(freq,at);if(endFreq!==freq)o.frequency.exponentialRampToValueAtTime(Math.max(20,endFreq),at+duration);g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.0001,volume*this.level),at+.008);g.gain.exponentialRampToValueAtTime(.0001,at+duration);o.connect(g);g.connect(ctx.destination);o.start(at);o.stop(at+duration+.01)}
 private kick(t:number,amount:number){this.tone(115,t,.13,.32*amount,'sine',42)}
 private snare(t:number){this.noise(t,.09,.11)}
 private hat(t:number,amount:number){this.noise(t,.025,.035*amount)}
 private noise(t:number,duration:number,volume:number){const ctx=this.context;if(!ctx)return;const n=Math.max(1,Math.floor(ctx.sampleRate*duration)),b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=b;filter.type='highpass';filter.frequency.value=1200;gain.gain.setValueAtTime(volume*this.level,t);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);source.connect(filter);filter.connect(gain);gain.connect(ctx.destination);source.start(t)}
 private bass(t:number,step:number){const root=this.track==='pulse'?55:49;const note=[0,0,7,0,10,0,7,0][Math.floor(step/4)%8];this.tone(root*Math.pow(2,note/12),t,.16,.2,'sawtooth')}
 private lead(t:number,step:number){const phrase=[0,2,4,2,5,4,2,7,4,2,0,2,5,7,5,4],note=phrase[(step/2)%phrase.length]??0,root=this.track==='pulse'?440:392;this.tone(root*Math.pow(2,scale[note%scale.length]/12),t,.09,.085,'triangle')}
}
