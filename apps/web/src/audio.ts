import type {ThemeId} from '../../../packages/game-core/types';
export type AudioLevels={music:number;ambient:number;sfx:number};
export function readAudio():AudioLevels{const defaults={music:.35,ambient:.22,sfx:.65};try{const v=JSON.parse(localStorage.getItem('bv-audio')||'{}');for(const key of Object.keys(defaults) as (keyof AudioLevels)[])if(typeof v[key]==='number'&&Number.isFinite(v[key]))defaults[key]=Math.max(0,Math.min(1,v[key]))}catch{}return defaults}
const musicFor=(t:ThemeId)=>t==='royal'||t==='dragon'?'kingdom':t==='galactic'?'space':t==='jungle'?'jungle':'city';
const ambientFor=(t:ThemeId)=>t==='galactic'?'spaceambient':['royal','dragon','jungle'].includes(t)?'forest':['world','metro','indonesia'].includes(t)?'cityambient':'room';
class GameAudio{
 private levels=readAudio();private unlocked=false;private theme:ThemeId='royal';private enabled=false;private tracks=new Map<string,HTMLAudioElement>();private loops:{music?:HTMLAudioElement;ambient?:HTMLAudioElement}={};private ctx?:AudioContext;
 unlock=()=>{this.unlocked=true;this.sync();try{this.ctx??=new AudioContext();void this.ctx.resume().catch(()=>{})}catch{}};
 setTheme(t:ThemeId,enabled:boolean){this.theme=t;this.enabled=enabled;this.sync()}
 setLevels(v:AudioLevels){this.levels=v;try{localStorage.setItem('bv-audio',JSON.stringify(v))}catch{}this.sync()}
 private track(name:string){let a=this.tracks.get(name);if(!a){a=new Audio('/audio/'+name+'.mp3');a.preload='none';this.tracks.set(name,a)}return a}
 sync=()=>{for(const k of ['music','ambient'] as const){const name=k==='music'?musicFor(this.theme):ambientFor(this.theme),next=name&&this.enabled?this.track(name):undefined,old=this.loops[k];if(old&&old!==next)old.pause();this.loops[k]=next||undefined;if(next){next.loop=true;next.volume=this.levels[k];if(this.unlocked&&!document.hidden&&this.levels[k]>0){if(next.paused)void next.play().catch(()=>{})}else next.pause()}}};
 play(kind:string){if(!this.unlocked||!this.enabled||document.hidden||!this.levels.sfx)return;
  if(kind==='dice'||kind==='victory'){const a=this.track(kind);a.loop=false;a.volume=this.levels.sfx*.8;a.currentTime=0;void a.play().catch(()=>{});return}
  try{const a=this.ctx;if(!a||a.state!=='running')return;const o=a.createOscillator(),g=a.createGain(),start=a.currentTime,len=kind==='capture'?.36:kind==='ladder'||kind==='snake'?.25:.11;const f=kind==='capture'?150:kind==='ladder'?330:kind==='snake'?220:kind==='payment'?750:440;const target=kind==='ladder'?650:kind==='payment'?1100:f*.45;o.type=kind==='capture'?'triangle':'sine';o.frequency.setValueAtTime(f,start);o.frequency.exponentialRampToValueAtTime(target,start+len);g.gain.setValueAtTime(.001,start);g.gain.linearRampToValueAtTime(this.levels.sfx*.12,start+.015);g.gain.exponentialRampToValueAtTime(.001,start+len);o.connect(g);g.connect(a.destination);o.start();o.stop(start+len)}catch{}
 }
}
export const gameAudio=new GameAudio();
