import {BackingScheduler,ScoreTransport,midiHz,type TimedNote} from '../../../packages/games/score-v070';
import type {PerformanceSound,PerformanceTrack} from '../../../packages/games/performance-v070';
import {SampleInstrument} from './sample-instrument-v070';
type Voice={sources:AudioScheduledSourceNode[];gain:GainNode;extra:AudioNode[];ends:number};
export class PerformanceAudio {
 readonly transport:ScoreTransport;private scheduler:BackingScheduler;private output:GainNode;private player:GainNode;private effects:GainNode;private master:DynamicsCompressorNode;private timer:number|undefined;private voices=new Map<string,Voice>();private bamboo:SampleInstrument|null=null;private noise:AudioBuffer;
 constructor(readonly context:AudioContext,readonly track:PerformanceTrack){
  this.transport=new ScoreTransport(track.duration,()=>context.currentTime);this.scheduler=new BackingScheduler(track.score,this.transport);
  this.master=context.createDynamicsCompressor();this.master.threshold.value=-12;this.master.knee.value=12;this.master.ratio.value=4;this.master.attack.value=.004;this.master.release.value=.15;this.master.connect(context.destination);
  this.output=context.createGain();this.output.gain.value=.35;this.output.connect(this.master);
  this.player=context.createGain();this.player.gain.value=.65;this.player.connect(this.master);this.effects=context.createGain();this.effects.gain.value=.65;this.effects.connect(this.master);
  this.noise=context.createBuffer(1,Math.ceil(context.sampleRate*.4),context.sampleRate);
  const n=this.noise.getChannelData(0);let seed=14327;for(let i=0;i<n.length;i++){seed=(Math.imul(1664525,seed)+1013904223)|0;n[i]=(seed/2147483648)}
 }
 async prepare(bamboo:boolean){
  if(!bamboo)return;
  const response=await fetch('/audio/instruments/angklung-sustain.json');if(!response.ok)throw Error('Instrument metadata unavailable');
  const meta=await response.json(),sample=await fetch(meta.file);if(!sample.ok)throw Error('Bamboo sample unavailable');
  const buffer=await this.context.decodeAudioData(await sample.arrayBuffer());
  this.bamboo=new SampleInstrument(this.context,{buffer,rootPitch:meta.rootPitch,loopStart:meta.loopStart,loopEnd:Math.min(meta.loopEnd,buffer.duration)},this.player);
 }
 volume(music:number,instrument:number,effects:number){this.output.gain.setTargetAtTime(Math.max(0,Math.min(1,music))*.65,this.context.currentTime,.02);this.player.gain.setTargetAtTime(Math.max(0,Math.min(1,instrument))*.8,this.context.currentTime,.02);this.effects.gain.setTargetAtTime(Math.max(0,Math.min(1,effects))*.8,this.context.currentTime,.02)}
 start(){this.transport.start();this.scheduler.reset();this.run()}
 private run(){if(this.timer!==undefined)window.clearInterval(this.timer);this.queue();this.timer=window.setInterval(()=>this.queue(),25)}
 private queue(){const now=this.context.currentTime;this.scheduler.schedule(now,(n,at)=>this.play(n,at,false,false));for(const [id,v] of this.voices)if(v.ends<now-.15){v.gain.disconnect();v.sources.forEach(s=>s.disconnect());v.extra.forEach(n=>n.disconnect());this.voices.delete(id)}}
 pause(){this.transport.pause();this.stopVoices()}
 resume(){if(this.transport.playing)return;this.transport.resume();this.scheduler.reset();const position=this.transport.time;for(const n of this.track.score.backing)if(n.at<position&&n.end>position&&(n.instrument==='pad'||n.instrument==='bass'))this.play({...n,at:position},this.transport.audioAt(position),false,false);this.run()}
 dispose(){this.transport.stop();this.stopVoices();this.bamboo?.dispose();this.output.disconnect();this.player.disconnect();this.effects.disconnect();this.master.disconnect()}
 private stopVoices(){if(this.timer!==undefined)window.clearInterval(this.timer);this.timer=undefined;for(const id of [...this.voices.keys()])this.release(id);this.bamboo?.stop()}
 private release(id:string){
  const v=this.voices.get(id);if(!v)return;this.voices.delete(id);
  const at=this.context.currentTime;try{v.gain.gain.cancelAndHoldAtTime(at);v.gain.gain.linearRampToValueAtTime(0,at+.035)}catch{}
  for(const s of v.sources){try{s.stop(at+.05)}catch{}}
  window.setTimeout(()=>{v.gain.disconnect();v.sources.forEach(s=>s.disconnect());v.extra.forEach(n=>n.disconnect())},80);
 }
 sound(e:PerformanceSound){
  if(!this.transport.playing)return;
  if(e.type==='bamboo'){this.bamboo?.action(e.action);return}
  if(e.type==='release'){this.release('player-'+e.id);return}
  if(e.type==='cut'){this.percussion('cut',this.context.currentTime,.13,.55,this.effects,'cut-'+this.context.currentTime);return}
  this.play(e.note,Math.max(this.context.currentTime,this.transport.audioAt(e.note.at)),true,e.hold);
 }
 private percussion(kind:string,at:number,length:number,velocity:number,bus:AudioNode,id:string){
  const ctx=this.context,g=ctx.createGain();g.connect(bus);const sources:AudioScheduledSourceNode[]=[],extra:AudioNode[]=[];
  const level=velocity*((kind==='kick'||kind==='tom')?.30:kind==='cut'?.12:.075);
  if(kind==='kick'||kind==='tom'){const o=ctx.createOscillator();o.frequency.setValueAtTime(kind==='tom'?220:117,at);o.frequency.exponentialRampToValueAtTime(kind==='tom'?105:42,at+length);o.connect(g);o.start(at);o.stop(at+length);sources.push(o)}
  else{const b=ctx.createBufferSource(),f=ctx.createBiquadFilter();b.buffer=this.noise;f.type=kind==='hat'?'highpass':'bandpass';f.frequency.value=kind==='hat'?6500:kind==='snare'?1650:2400;b.connect(f);f.connect(g);extra.push(f);b.start(at);b.stop(at+length);sources.push(b)}
  g.gain.setValueAtTime(level,at);g.gain.exponentialRampToValueAtTime(.0001,at+length);
  this.voices.set(id,{sources,gain:g,extra,ends:at+length});
 }
 private play(note:TimedNote,at:number,player:boolean,hold:boolean){
  const ctx=this.context,id=(player?'player-':'back-')+note.id,bus=player?this.player:this.output;this.release(id);
  const length=Math.max(.07,hold?this.transport.audioAt(note.end)-at:note.end-note.at);
  if(['kick','snare','hat','tom'].includes(note.instrument)){this.percussion(note.instrument,at,Math.min(.28,length),note.velocity,bus,id);return}
  const g=ctx.createGain(),filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=note.instrument==='bass'?720:note.instrument==='pad'?1550:2700;filter.Q.value=.7;g.connect(filter);filter.connect(bus);
  const sources:AudioScheduledSourceNode[]=[],extra:AudioNode[]=[filter],pitch=midiHz(note.pitch);
  const layers=note.instrument==='pad'?[[1,'triangle',.7],[1.003,'sine',.3]]:note.instrument==='bass'?[[1,'triangle',.85],[2,'sine',.15]]:note.instrument==='pluck'?[[1,'sine',.72],[2.01,'sine',.28]]:[[1,'triangle',.72],[2,'sine',.20],[3,'sine',.08]];
  for(const [ratio,type,weight] of layers){const o=ctx.createOscillator(),mix=ctx.createGain();o.type=type as OscillatorType;o.frequency.value=pitch*Number(ratio);mix.gain.value=Number(weight);o.connect(mix);mix.connect(g);extra.push(mix);o.start(at);o.stop(at+length+.13);sources.push(o)}
  const gain=note.velocity*(player?.22:note.instrument==='pad'?.095:note.instrument==='bass'?.19:.15);
  g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(Math.max(.0002,gain),at+(note.instrument==='pad'?.08:.012));
  if(!hold){g.gain.exponentialRampToValueAtTime(Math.max(.0001,gain*.45),at+length*.8+.015);g.gain.exponentialRampToValueAtTime(.0001,at+length+.10)}
  else{g.gain.setValueAtTime(gain,at+length);g.gain.exponentialRampToValueAtTime(.0001,at+length+.10)}
  this.voices.set(id,{sources,gain:g,extra,ends:at+length+.13});
 }
}
