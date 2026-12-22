import {type Action,type Config,type State,type Player,type Color} from './types';
import {ladders,snakes,safe,propertyTiles,playerSeat} from '../games/boards';
const palette:Color[]=['red','blue','green','gold'];
export function createGame(config:Config):State{
 const max=config.game==='ludo'?4:6;
 if(!Number.isInteger(config.players)||config.players<2||config.players>max)throw new Error('Invalid player count');
 const names=['You','Raka','Maya','Bima','Sari','Leo'];
 const players:Player[]=Array.from({length:config.players},(_,id)=>({id,name:config.mode==='local'?'Player '+(id+1):names[id],color:palette[id%4],bot:config.mode==='ai'&&id>0,pieces:config.game==='ludo'?[-1,-1,-1,-1]:[0],cash:2400,cycles:0}));
 return {version:1,config,players,active:0,phase:'roll',dice:[],extra:false,sixes:0,owners:{},pending:null,winner:null,log:['Match started'],turn:1};
}
export const sum=(a:number[])=>a.reduce((s,n)=>s+n,0);
export const diceCount=(state:State)=>state.config.game==='property'?2:1;
export function randomDice(s:State){const a=new Uint32Array(1);return Array.from({length:diceCount(s)},()=>{do{crypto.getRandomValues(a)}while(a[0]>=4294967292);return a[0]%6+1})}
export function legalMoves(s:State):number[]{if(s.config.game!=='ludo'||s.phase!=='select')return [];const d=sum(s.dice);return s.players[s.active].pieces.flatMap((p,i)=>p<0?(d===6?[i]:[]):p<56&&p+d<=56?[i]:[])}
function note(s:State,msg:string){s.log=[msg,...s.log].slice(0,100)}
function end(s:State){if(s.winner!==null){s.phase='done';return}if(!s.extra){s.active=(s.active+1)%s.players.length;s.sixes=0;s.turn++}s.extra=false;s.pending=null;s.phase='roll'}
function win(s:State,p:Player){s.winner=p.id;note(s,p.name+' wins!');end(s)}
export function applyAction(state:State,action:Action):State{
 if(state.phase==='done')return state;
 const s:State=structuredClone(state);const p=s.players[s.active];const g=s.config.game;
 if(action.type==='roll'){
  if(s.phase!=='roll'||action.dice.length!==diceCount(s)||action.dice.some(n=>!Number.isInteger(n)||n<1||n>6))return state;
  s.dice=action.dice;const d=sum(s.dice);s.extra=g==='property'?d===12:d===6;note(s,p.name+' rolled '+s.dice.join(' + '));
  if(g==='ludo'){s.sixes=d===6?s.sixes+1:0;if(s.sixes===3){s.extra=false;note(s,'Third six: turn ends');end(s);return s} s.phase='select';if(!legalMoves(s).length){note(s,'No legal move');end(s)}return s}
  if(g==='snakes'){const next=p.pieces[0]+d;if(next<=100){p.pieces[0]=next;const target=ladders[next]??snakes[next];if(target){p.pieces[0]=target;note(s,(target>next?'Ladder ':'Snake ')+next+' → '+target)}}else note(s,'Exact finish required');if(p.pieces[0]===100)win(s,p);else end(s);return s}
  const old=p.pieces[0],next=old+d;p.pieces[0]=next%40;if(next>=40){p.cash+=200;p.cycles++;note(s,p.name+' completed a cycle (+200 CR)')}
  const tile=propertyTiles(s.config.theme)[p.pieces[0]];const owner=s.owners[p.pieces[0]];
  if(tile.kind==='property'&&owner===undefined&&p.cycles>=s.config.purchaseCycles&&p.cash>=tile.price!){s.phase='buy';s.pending=p.pieces[0];return s}
  if(owner!==undefined&&owner!==p.id){const rent=Math.min(p.cash,Math.round(tile.price!*.12));p.cash-=rent;s.players[owner].cash+=rent;note(s,p.name+' paid '+rent+' CR rent')}
  if(tile.kind==='tax'){const fee=Math.min(p.cash,100);p.cash-=fee;note(s,'Tax: '+fee+' CR')}
  if(tile.kind==='hub'){p.cash+=80;note(s,'Business Hub: +80 CR')}
  if(tile.kind==='chance'||tile.kind==='fund'){note(s,'Card deck planned for JOB 03')}
  if(tile.kind==='detention')note(s,'Detention rules planned for JOB 03');
  end(s);return s;
 }
 if(action.type==='move'){
  if(!legalMoves(s).includes(action.piece))return state;
  const old=p.pieces[action.piece],next=old<0?0:old+sum(s.dice);p.pieces[action.piece]=next;
  if(next<=50){const global=(playerSeat(s.players.length,p.id)*13+next)%52;if(!safe.has(global)){for(const other of s.players){if(other.id===p.id)continue;other.pieces=other.pieces.map(v=>v>=0&&v<=50&&(playerSeat(s.players.length,other.id)*13+v)%52===global?-1:v)}}}
  if(p.pieces.every(n=>n===56))win(s,p);else end(s);return s
 }
 if(action.type==='buy'&&s.phase==='buy'&&s.pending!==null){
  const price=propertyTiles(s.config.theme)[s.pending].price!;
  if(action.accept&&p.cash>=price&&s.owners[s.pending]===undefined){p.cash-=price;s.owners[s.pending]=p.id;note(s,p.name+' purchased property for '+price+' CR')}
  end(s);return s
 }
 return state;
}
