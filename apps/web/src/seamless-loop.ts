// The existing Galactic recording has a 9 s harmonic cycle, repeated from
// 0, 9 and 18 s. 3 -> 21 s repeats two complete cycles, without its unfinished tail.
export const galacticLoop={start:3,end:21,blend:.025} as const;
export function spliceLoopChannel(data:Float32Array,sampleRate:number,start:number,end:number,blend:number){
 const a=Math.round(start*sampleRate),b=Math.round(end*sampleRate),n=Math.min(Math.round(blend*sampleRate),data.length-b,b-a);
 for(let i=0;i<n;i++){const w=.5-.5*Math.cos(Math.PI*i/Math.max(1,n-1));data[a+i]=data[b+i]*(1-w)+data[a+i]*w}
}
export class GalacticLoop{
 private buffer?:AudioBuffer;private source?:AudioBufferSourceNode;private gain?:GainNode;private offset=0;private started=0;private loading?:Promise<void>;failed=false;
 load(ctx:AudioContext){return this.loading??=fetch('/audio/space.mp3').then(r=>{if(!r.ok)throw Error('Galactic track unavailable');return r.arrayBuffer()}).then(b=>ctx.decodeAudioData(b)).then(b=>{if(b.duration<galacticLoop.end+galacticLoop.blend)throw Error('Unexpected Galactic duration');for(let i=0;i<b.numberOfChannels;i++)spliceLoopChannel(b.getChannelData(i),b.sampleRate,galacticLoop.start,galacticLoop.end,galacticLoop.blend);this.buffer=b}).catch(()=>{this.failed=true})}
 get ready(){return !!this.buffer}
 sync(ctx:AudioContext,play:boolean,volume:number){
  if(!this.buffer||!play||ctx.state!=='running'){this.pause(ctx);return}
  if(!this.gain){this.gain=ctx.createGain();this.gain.connect(ctx.destination)}
  this.gain.gain.setTargetAtTime(volume,ctx.currentTime,.015);
  if(this.source)return;
  const src=ctx.createBufferSource();src.buffer=this.buffer;src.loop=true;src.loopStart=galacticLoop.start;src.loopEnd=galacticLoop.end;src.connect(this.gain);this.started=ctx.currentTime;src.start(0,this.offset);this.source=src;
 }
 pause(ctx:AudioContext){if(!this.source)return;const t=this.offset+Math.max(0,ctx.currentTime-this.started);this.offset=t<galacticLoop.end?t:galacticLoop.start+(t-galacticLoop.start)%(galacticLoop.end-galacticLoop.start);this.source.stop();this.source.disconnect();this.source=undefined}
}
