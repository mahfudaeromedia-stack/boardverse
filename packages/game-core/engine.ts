import {recordFinance} from './financial';
import {startingWallet} from './wallet';
import {initProperty,propertyAction} from './property';
import {type Action,type Config,type State,type Player,type Color} from './types';
import {ladders,snakes,safe,propertyTiles,playerSeat} from '../games/boards';
const palette:Color[]=['red','blue','green','gold'];
export function createGame(config:Config):State{
 const max=config.game==='ludo'?4:6;
 if(!Number.isInteger(config.players)||config.players<2||config.players>max)throw new Error('Invalid player count');
 const names=['Anda','Raka','Maya','Bima','Sari','Leo'];
 const players:Player[]=Array.from({length:config.players},(_,id)=>({id,name:config.mode==='local'?'Pemain '+(id+1):names[id],color:palette[id%4],bot:config.mode==='ai'&&id>0,pieces:config.game==='ludo'?[-1,-1,-1,-1]:[0],cash:config.game==='property'?1500:2400,cycles:0}));
 if(config.game==='property'){config={...config,layoutVersion:2};const used=new Set<number>();for(const p of players){const profile=config.profiles?.[p.id];p.name=profile?.name.trim().slice(0,25)||p.name;p.token=profile&&Number.isInteger(profile.token)&&profile.token>=0&&profile.token<=5?profile.token:p.id as import('./types').TokenId;let color=profile?.color??p.id;if(!Number.isInteger(color)||color<0||color>5||used.has(color))color=[0,1,2,3,4,5].find(c=>!used.has(c))!;used.add(color);p.paletteIndex=color;p.wallet=startingWallet()}}
 const s:State={version:1,config,players,active:0,phase:'roll',dice:[],extra:false,sixes:0,owners:{},pending:null,winner:null,log:['Permainan dimulai'],turn:1};return config.game==='property'?initProperty(s):s;
}
export const sum=(a:number[])=>a.reduce((s,n)=>s+n,0);
export const diceCount=(state:State)=>state.config.game==='property'?2:1;
export function randomDice(s:State){const a=new Uint32Array(1);return Array.from({length:diceCount(s)},()=>{do{crypto.getRandomValues(a)}while(a[0]>=4294967292);return a[0]%6+1})}
export function legalMoves(s:State):number[]{if(s.config.game!=='ludo'||s.phase!=='select')return [];const d=sum(s.dice);return s.players[s.active].pieces.flatMap((p,i)=>p<0?(d===6?[i]:[]):p<56&&p+d<=56?[i]:[])}
function note(s:State,msg:string){s.log=[msg,...s.log].slice(0,100)}
function end(s:State){if(s.winner!==null){s.phase='done';return}if(!s.extra){s.active=(s.active+1)%s.players.length;s.sixes=0;s.turn++}s.extra=false;s.pending=null;s.phase='roll'}
function win(s:State,p:Player){s.winner=p.id;note(s,p.name+' menang!');end(s)}
export function applyAction(state:State,action:Action):State{
 if(state.phase==='done')return state;
 if(state.config.game==='property'){const next=propertyAction(state,action);if(next!==state)recordFinance(state,next);return next}
 const s:State=structuredClone(state);const stats=(s.statistics??={})[s.active]??=((s.statistics??={})[s.active]={rolls:0,snakes:0,ladders:0,captures:0,launches:0});const p=s.players[s.active];const g=s.config.game;
 if(action.type==='roll'){
  if(s.phase!=='roll'||action.dice.length!==diceCount(s)||action.dice.some(n=>!Number.isInteger(n)||n<1||n>6))return state;
  stats.rolls++;s.dice=action.dice;const d=sum(s.dice);s.extra=g==='property'?d===12:d===6;note(s,p.name+' melempar '+s.dice.join(' + '));
  if(g==='ludo'){s.sixes=d===6?s.sixes+1:0;if(s.sixes===3){s.extra=false;note(s,'Tiga kali enam: giliran berakhir');end(s);return s} s.phase='select';if(!legalMoves(s).length){note(s,'Tidak ada langkah sah');end(s)}return s}
  if(g==='snakes'){const next=p.pieces[0]+d;if(next<=100){p.pieces[0]=next;const target=ladders[next]??snakes[next];if(target){if(target>next)stats.ladders++;else stats.snakes++;p.pieces[0]=target;note(s,(target>next?'Tangga ':'Ular ')+next+' → '+target)}}else note(s,'Harus tepat di petak akhir');if(p.pieces[0]===100)win(s,p);else end(s);return s}
  return state;
 }
 if(action.type==='move'){
  if(!legalMoves(s).includes(action.piece))return state;
  const old=p.pieces[action.piece],next=old<0?0:old+sum(s.dice);p.pieces[action.piece]=next;if(old<0)stats.launches++;
  if(next<=50){const global=(playerSeat(s.players.length,p.id)*13+next)%52;if(!safe.has(global)){for(const other of s.players){if(other.id===p.id)continue;other.pieces=other.pieces.map(v=>{if(v>=0&&v<=50&&(playerSeat(s.players.length,other.id)*13+v)%52===global){stats.captures++;return -1}return v})}}}
  if(p.pieces.every(n=>n===56))win(s,p);else end(s);return s
 }
 return state;
}
