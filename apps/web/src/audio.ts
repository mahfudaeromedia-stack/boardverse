import {sportWave,type SportEffect} from '../../../packages/engines/sport-sfx';
import type {DiceImpactKind} from '../../../packages/engines/dice-tray';
import {GalacticLoop} from './seamless-loop';
import type {ThemeId} from '../../../packages/game-core/types';
export type AudioLevels={master:number;music:number;ambient:number;sfx:number;victory:number};
export const defaults={master:1,music:.35,ambient:.22,sfx:.65,victory:.8};
export function readAudio():AudioLevels{const d={...defaults};try{const v=JSON.parse(localStorage.getItem('bv-audio')||'{}');for(const k of Object.keys(d) as (keyof AudioLevels)[])if(typeof v[k]==='number'&&Number.isFinite(v[k]))d[k]=Math.max(0,Math.min(1,v[k]))}catch{}return d}
const musicFor=(t:ThemeId)=>t==='royal'||t==='classic-ludo'?'kingdom':t==='galactic'?'space':t==='jungle'||t==='classic-snakes'||t==='dragon'?'jungle':'property-lounge';
const ambientFor=(t:ThemeId)=>t==='galactic'?'spaceambient':['royal','dragon','jungle'].includes(t)?'forest':['world','metro','indonesia'].includes(t)?'cityambient':'room';
export const effects=['dice','step','six','ladder','snake','launch','capture','chance','fund','payment','income','penalty','build','jail','release','bankrupt','finish','victory'] as const;
export type Effect=typeof effects[number];
const patterns:Record<string,{hz:number[];length:number;type:OscillatorType;noise?:boolean}>={six:{hz:[440,660],length:.21,type:'sine'},step:{hz:[180],length:.07,type:'triangle',noise:true},ladder:{hz:[350,440,554,698,880],length:1.65,type:'sine'},snake:{hz:[520,390,270,160],length:1.65,type:'triangle',noise:true},launch:{hz:[420,660,880],length:.35,type:'triangle'},capture:{hz:[130,77],length:.32,type:'triangle',noise:true},chance:{hz:[410,610,490],length:.42,type:'sine',noise:true},fund:{hz:[350,470,700],length:.48,type:'triangle'},payment:{hz:[820,440],length:.28,type:'triangle'},income:{hz:[550,825,1100],length:.32,type:'sine'},penalty:{hz:[220,147],length:.45,type:'triangle'},build:{hz:[180,200,240,440],length:.6,type:'triangle',noise:true},jail:{hz:[95,64],length:.55,type:'square',noise:true},release:{hz:[260,540,780],length:.38,type:'triangle'},bankrupt:{hz:[330,220,110],length:.75,type:'triangle'},finish:{hz:[440,550,660,880],length:.7,type:'sine'}};
class GameAudio{
 private seedBuffer?:AudioBuffer;
 private sportBuffers=new Map<SportEffect,AudioBuffer>();private sportTimes=new Map<SportEffect,number>();
 private levels=readAudio();private unlocked=false;private theme:ThemeId='royal';private enabled=false;private musicOverride?:string;private tracks=new Map<string,HTMLAudioElement>();private loops:{music?:HTMLAudioElement;ambient?:HTMLAudioElement}={};private ctx?:AudioContext;private duck=false;private duckTimer=0;private victoryTrack?:HTMLAudioElement;private generated=new Map<string,AudioBuffer>();private loading=false;private galactic=new GalacticLoop();private galacticLoading=false;private impactBuffers=new Map<DiceImpactKind,AudioBuffer>();private lastImpact:Record<DiceImpactKind,number>={wall:-Infinity,floor:-Infinity,dice:-Infinity};
 unlock=()=>{this.unlocked=true;try{this.ctx??=new AudioContext();void this.ctx.resume().then(()=>this.sync()).catch(()=>{});if(!this.loading){this.loading=true;for(const name of ['snake','launch','capture','chance','build','jail','finish'])void fetch('/audio/events/'+name+'.mp3').then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>this.ctx!.decodeAudioData(b)).then(b=>this.generated.set(name,b)).catch(()=>{})}}catch{}this.sync()};
 setTheme(t:ThemeId,enabled:boolean,musicOverride?:string){this.musicOverride=musicOverride;this.theme=t;this.enabled=enabled;if(!enabled)this.stopVictory();this.sync()}
 stopVictory(){this.victoryTrack?.pause();this.victoryTrack=undefined;this.duck=false;clearTimeout(this.duckTimer);this.sync()}
 setLevels(v:AudioLevels){this.levels=v;try{localStorage.setItem('bv-audio',JSON.stringify(v))}catch{}this.sync()}
 private track(name:string){let a=this.tracks.get(name);if(!a){a=new Audio('/audio/'+name+'.mp3');a.preload='auto';this.tracks.set(name,a)}return a}
 sync=()=>{const dedicated=this.enabled&&this.theme==='galactic'&&!this.musicOverride&&!!this.ctx&&!this.galactic.failed;if(this.ctx){if(dedicated&&this.unlocked&&!this.galacticLoading){this.galacticLoading=true;void this.galactic.load(this.ctx).then(()=>this.sync())}this.galactic.sync(this.ctx,dedicated&&this.unlocked&&!document.hidden&&this.levels.master*this.levels.music>0,this.levels.master*this.levels.music*(this.duck?.24:1))}for(const k of ['music','ambient'] as const){const name=k==='music'?(this.musicOverride??musicFor(this.theme)):ambientFor(this.theme),next=this.enabled&&!(k==='music'&&dedicated)?this.track(name):undefined,old=this.loops[k];if(old&&old!==next)old.pause();this.loops[k]=next;if(next){next.loop=true;next.volume=this.levels.master*this.levels[k]*(this.duck?.24:1);if(this.unlocked&&!document.hidden&&next.volume>0){if(next.paused)void next.play().catch(()=>{})}else next.pause()}}if(this.victoryTrack)this.victoryTrack.volume=this.levels.master*this.levels.victory};
 /** Short resonant, non-musical plastic/wood contact, triggered only by measured collisions. */
 impact(kind:DiceImpactKind,strength:number){
  if(!this.unlocked||document.hidden||!Number.isFinite(strength)||strength<.06)return;
  const a=this.ctx,volume=this.levels.master*this.levels.sfx;if(!a||a.state!=='running'||!volume)return;
  if(a.currentTime-this.lastImpact[kind]<.055)return;this.lastImpact[kind]=a.currentTime;
  let buffer=this.impactBuffers.get(kind);
  if(!buffer){
   const length=kind==='floor'?.09:.075,rate=a.sampleRate,n=Math.floor(rate*length);buffer=a.createBuffer(1,n,rate);const data=buffer.getChannelData(0);let seed=821,low=0;
   const modes=kind==='wall'?[480,980,1880,3270]:kind==='dice'?[960,1880,3250,4900]:[220,670,1240,2370];
   for(let i=0;i<n;i++){const t=i/rate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const white=seed/2147483648-1;low=.73*low+.27*white;let sample=(white-low)*Math.exp(-t*(kind==='floor'?94:140))*.43;
    for(let k=0;k<modes.length;k++)sample+=Math.sin(2*Math.PI*modes[k]*t)*Math.exp(-t*(78+k*39))*(.31/(1+k*.6));
    data[i]=sample*Math.min(1,i/9)*Math.min(1,(n-i)/50)
   }this.impactBuffers.set(kind,buffer)
  }
  const source=a.createBufferSource(),gain=a.createGain();source.buffer=buffer;source.playbackRate.value=.93+Math.random()*.14;gain.gain.value=volume*(.12+.65*Math.min(1,strength));source.connect(gain);gain.connect(a.destination);source.start()
 }
 seedContact(strength=.4){
  const c=this.ctx,v=this.levels.master*this.levels.sfx;if(!this.unlocked||!c||c.state!=='running'||!v||document.hidden)return;
  if(!this.seedBuffer){const n=Math.round(c.sampleRate*.14),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);let seed=8829,low=0;for(let j=0;j<n;j++){const t=j/c.sampleRate;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const white=seed/2147483648-1;low+=.30*(white-low);d[j]=Math.min(1,t/.0015)*(.46*(white-low)*Math.exp(-t*150)+(.70*Math.sin(2*Math.PI*390*t)+.25*Math.sin(2*Math.PI*920*t))*Math.exp(-t*58));}this.seedBuffer=b}
  const src=c.createBufferSource(),g=c.createGain();src.buffer=this.seedBuffer;src.playbackRate.value=.92+Math.random()*.20;g.gain.value=v*(.22+.48*strength);src.connect(g).connect(c.destination);src.onended=()=>{src.disconnect();g.disconnect()};src.start()
 }
 sport(kind:SportEffect,power=.75){
  const c=this.ctx,volume=this.levels.master*this.levels.sfx;if(!this.unlocked||!c||c.state!=='running'||!volume||document.hidden||!Number.isFinite(power))return;
  if(c.currentTime-(this.sportTimes.get(kind)??-10)<.07)return;this.sportTimes.set(kind,c.currentTime);
  let b=this.sportBuffers.get(kind);if(!b){const samples=sportWave(kind,c.sampleRate);b=c.createBuffer(1,samples.length,c.sampleRate);b.getChannelData(0).set(samples);this.sportBuffers.set(kind,b)}
  const src=c.createBufferSource(),g=c.createGain();src.buffer=b;src.playbackRate.value=.95+Math.random()*.1;g.gain.value=volume*(.22+.58*Math.max(0,Math.min(1,power)));src.connect(g);g.connect(c.destination);src.onended=()=>{src.disconnect();g.disconnect()};src.start();
 }
 play(kind:Effect,preview=false){if(!this.unlocked||(!this.enabled&&!preview)||document.hidden)return;const volume=this.levels.master*(kind==='victory'?this.levels.victory:this.levels.sfx);if(!volume)return;
  if(kind==='dice'||kind==='victory'){const victoryName=['royal','classic-ludo','galactic'].includes(this.theme)?'victory-ludo':['jungle','classic-snakes','dragon'].includes(this.theme)?'victory-snakes':'victory-property';const a=this.track(kind==='victory'?victoryName:kind);a.loop=false;a.volume=volume*.85;a.currentTime=0;if(kind==='victory'){this.victoryTrack=a;this.duck=true;this.sync();clearTimeout(this.duckTimer);a.onended=()=>this.stopVictory();this.duckTimer=window.setTimeout(()=>this.stopVictory(),16000)}void a.play().catch(()=>{});return}
  const decoded=this.generated.get(kind);if(decoded&&this.ctx?.state==='running'){const source=this.ctx.createBufferSource(),gain=this.ctx.createGain();source.buffer=decoded;gain.gain.value=volume;source.connect(gain);gain.connect(this.ctx.destination);source.start();return}
  const p=patterns[kind];if(!p)return;
  try{const a=this.ctx;if(!a)return;if(a.state!=='running')void a.resume();const start=a.currentTime;
   const part=p.length/p.hz.length;
   p.hz.forEach((hz,i)=>{const o=a.createOscillator(),g=a.createGain(),t=start+i*part;o.type=p.type;o.frequency.setValueAtTime(hz,t);if(kind==='snake')o.frequency.exponentialRampToValueAtTime(hz*.7,t+part);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(volume*.17,t+.009);g.gain.exponentialRampToValueAtTime(.001,t+part);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+part+.01)});
   if(p.noise){const n=a.createBuffer(1,Math.floor(a.sampleRate*p.length),a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=n;f.type='bandpass';f.frequency.value=kind==='snake'?2200:950;g.gain.value=volume*(kind==='snake'?.17:.13);src.connect(f);f.connect(g);g.connect(a.destination);src.start(start)}
  }catch{}
 }
}
export const gameAudio=new GameAudio();
