import {sampleRateFor,type InstrumentAction} from '../../../packages/games/score-v070';
export type SampleDefinition={buffer:AudioBuffer;rootPitch:number;loopStart:number;loopEnd:number};
/** A real sampled sound, not a score-feedback oscillator. Must be supplied with a
 * verified pitched sample and a seamless sustain region; no silent fallback. */
export class SampleInstrument {
 private voices=new Map<string,{source:AudioBufferSourceNode;gain:GainNode;pitch:number}>();
 private output:GainNode;
 constructor(private context:BaseAudioContext,private sample:SampleDefinition,destination:AudioNode){
  if(!Number.isFinite(sample.rootPitch)||sample.loopStart<0||sample.loopEnd>sample.buffer.duration||sample.loopEnd-sample.loopStart<.08)throw Error('Invalid sustain sample');
  this.output=context.createGain();this.output.gain.value=.65;this.output.connect(destination);
 }
 volume(v:number){this.output.gain.setTargetAtTime(Math.max(0,Math.min(1,v)),this.context.currentTime,.02)}
 action(action:InstrumentAction,audioAt=this.context.currentTime){
  const now=Math.max(this.context.currentTime,audioAt);
  if(action.type==='release'){
   const voice=this.voices.get(action.seat);
   if(voice?.pitch===action.pitch)this.release(action.seat,now);
   return;
  }
  this.release(action.seat,now);
  const source=this.context.createBufferSource(),gain=this.context.createGain();
  source.buffer=this.sample.buffer;source.playbackRate.value=sampleRateFor(action.pitch,this.sample.rootPitch);
  source.loop=true;source.loopStart=this.sample.loopStart;source.loopEnd=this.sample.loopEnd;
  source.connect(gain);gain.connect(this.output);
  gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(.8,now+.025);
  source.onended=()=>{source.disconnect();gain.disconnect()};
  this.voices.set(action.seat,{source,gain,pitch:action.pitch});
  source.start(now);
 }
 private release(seat:string,at:number){
  const voice=this.voices.get(seat);if(!voice)return;
  this.voices.delete(seat);try{voice.gain.gain.cancelAndHoldAtTime(at)}catch{voice.gain.gain.cancelScheduledValues(at);voice.gain.gain.setValueAtTime(Math.max(0,voice.gain.gain.value),at)};
  voice.gain.gain.linearRampToValueAtTime(0,at+.065);voice.source.stop(at+.075);
 }
 stop(){for(const seat of [...this.voices.keys()])this.release(seat,this.context.currentTime)}
 dispose(){this.stop();this.output.disconnect()}
}
