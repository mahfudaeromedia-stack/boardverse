// Pure rules, shared by the tabletop UI and deterministic tests.
import {strategyNames,type StrategyGame} from './strategy-games';
import {heritageNames,type HeritageGame} from './heritage-games';
export type ExpansionGame='congklak'|'checkers'|'domino'|'labyrinth'|HeritageGame|StrategyGame;
export const expansionNames:Record<ExpansionGame,string>={congklak:'Congklak',checkers:'Checkers',domino:'Domino',labyrinth:'Labyrinth',...heritageNames,...strategyNames};
type Seat=0|1;
const other=(s:Seat):Seat=>s===0?1:0;
export type Congklak={pits:number[];turn:Seat;done:boolean;last:number;trail:number[];forced:number|null;capture:number|null};
export const newCongklak=():Congklak=>({pits:Array.from({length:16},(_,i)=>i===7||i===15?0:7),turn:0,done:false,last:-1,trail:[],forced:null,capture:null});
const store=(s:Seat)=>s*8+7;
const own=(i:number,s:Seat)=>i>=s*8&&i<s*8+7;
export function congklakChoices(s:Congklak):number[]{
 if(s.done)return [];if(s.capture!==null)return [14-s.capture];if(s.forced!==null)return [s.forced];
 return s.pits.flatMap((p,i)=>p>0&&own(i,s.turn)?[i]:[]);
}
export type CongklakMotion={from:number;to:number;count:number;kind:'sow'|'capture'|'sweep'};
export function congklakMotion(s:Congklak,index:number){
 const moves:CongklakMotion[]=[];if(!congklakChoices(s).includes(index))return {next:s,moves};
 const pits=[...s.pits],trail:number[]=[];let i=index,turn=s.turn,forced:number|null=null,capture:number|null=null;
 const transfer=(from:number,to:number,kind:'capture'|'sweep')=>{const count=pits[from];if(!count)return;moves.push({from,to,count,kind});pits[from]=0;pits[to]+=count};
 if(s.capture!==null){transfer(s.capture,store(s.turn),'capture');transfer(index,store(s.turn),'capture');i=s.capture;turn=other(s.turn)}
 else{
  let hand=pits[index],previous=index;pits[index]=0;
  while(hand){i=(i+1)%16;if(i===store(other(s.turn)))continue;moves.push({from:previous,to:i,count:1,kind:'sow'});pits[i]++;hand--;trail.push(i);previous=i;}
  if(i===store(s.turn))turn=s.turn;
  else if(pits[i]>1){forced=i;turn=s.turn}
  else if(own(i,s.turn)&&pits[14-i]>0){capture=i;turn=s.turn}
  else turn=other(s.turn);
 }
 // Do not prematurely finish during a forced continuation or manual capture.
 const done=forced===null&&capture===null&&([0,1] as Seat[]).some(p=>!pits.some((n,j)=>own(j,p)&&n>0));
 if(done)for(const p of [0,1] as Seat[])for(let j=p*8;j<p*8+7;j++)transfer(j,store(p),'sweep');
 return {next:{pits,turn,done,last:i,trail,forced,capture},moves};
}
export function sow(s:Congklak,index:number):Congklak{return congklakMotion(s,index).next}
export type Checker={seat:Seat;king:boolean};
export type Checkers={board:(Checker|null)[];turn:Seat;forced:number|null;winner:Seat|null;draw:boolean;quiet:number};
export type CheckerMove={from:number;to:number;capture?:number};
export function newCheckers():Checkers{return{board:Array.from({length:64},(_,i)=>((Math.floor(i/8)+i%8)%2===1&&(i<24||i>=40)?{seat:(i<24?1:0) as Seat,king:false}:null)),turn:0,forced:null,winner:null,draw:false,quiet:0}}
function pieceMoves(s:Checkers,from:number):CheckerMove[]{
 const p=s.board[from];if(!p||p.seat!==s.turn)return[];
 const row=Math.floor(from/8),col=from%8,out:CheckerMove[]=[];
 for(const dy of(p.king?[-1,1]:[p.seat===0?-1:1]))for(const dx of[-1,1]){
  const r=row+dy,c=col+dx;if(r<0||r>7||c<0||c>7)continue;const j=r*8+c;
  if(!s.board[j])out.push({from,to:j});else if(s.board[j]!.seat!==p.seat){const rr=r+dy,cc=c+dx;if(rr>=0&&rr<8&&cc>=0&&cc<8&&!s.board[rr*8+cc])out.push({from,to:rr*8+cc,capture:j})}
 }return out
}
export function checkerMoves(s:Checkers):CheckerMove[]{
 if(s.winner!==null||s.draw)return[];
 const all=s.forced!==null?pieceMoves(s,s.forced).filter(m=>m.capture!==undefined):s.board.flatMap((_,i)=>pieceMoves(s,i));
 const captures=all.filter(m=>m.capture!==undefined);return captures.length?captures:all
}
export function moveChecker(s:Checkers,from:number,to:number):Checkers{
 const m=checkerMoves(s).find(m=>m.from===from&&m.to===to);if(!m)return s;
 const board=[...s.board],p=board[from]!,promote=!p.king&&(p.seat===0?to<8:to>=56);
 board[from]=null;board[to]={...p,king:p.king||promote};if(m.capture!==undefined)board[m.capture]=null;
 const quiet=m.capture!==undefined||!p.king?0:s.quiet+1;
 const next:Checkers={board,turn:s.turn,forced:null,winner:null,draw:false,quiet};
 if(m.capture!==undefined&&!promote&&pieceMoves(next,to).some(m=>m.capture!==undefined))return{...next,forced:to};
 next.turn=other(s.turn);if(!checkerMoves(next).length)next.winner=s.turn;else if(quiet>=80)next.draw=true;return next
}
export type Tile={id:string;a:number;b:number};
export type Domino={hands:Tile[][];stock:Tile[];line:Tile[];turn:number;passes:number;done:boolean;winners:number[]};
function seeded(seed:number){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
export function newDomino(players=2,seed=Date.now()):Domino{
 if(!Number.isInteger(players)||players<2||players>4)throw Error('2–4 players');
 const deck:Tile[]=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)deck.push({id:a+'-'+b,a,b});
 const random=seeded(seed);for(let i=deck.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 const hands=Array.from({length:players},()=>deck.splice(0,players===4?5:7));return {hands,stock:deck,line:[],turn:0,passes:0,done:false,winners:[]}
}
export type End='left'|'right';
export function dominoEnds(s:Domino,t:Tile):End[]{
 if(s.done||!s.hands[s.turn].some(x=>x.id===t.id))return[];
 if(!s.line.length)return['right'];const l=s.line[0].a,r=s.line.at(-1)!.b;
 return [...(t.a===l||t.b===l?['left' as const]:[]),...(t.a===r||t.b===r?['right' as const]:[])]
}
export function dominoPlay(s:Domino,id:string,end:End):Domino{
 const t=s.hands[s.turn].find(x=>x.id===id);if(!t||!dominoEnds(s,t).includes(end))return s;
 const line=[...s.line];if(!line.length)line.push(t);else if(end==='left')line.unshift(t.b===line[0].a?t:{...t,a:t.b,b:t.a});else line.push(t.a===line.at(-1)!.b?t:{...t,a:t.b,b:t.a});
 const hands=s.hands.map((h,i)=>i===s.turn?h.filter(v=>v.id!==id):h),done=!hands[s.turn].length;
 return {...s,hands,line,passes:0,done,winners:done?[s.turn]:[],turn:done?s.turn:(s.turn+1)%hands.length}
}
export const dominoPips=(h:Tile[])=>h.reduce((n,t)=>n+t.a+t.b,0);
export function dominoDrawOrPass(s:Domino):Domino{
 if(s.done||s.hands[s.turn].some(t=>dominoEnds(s,t).length))return s;
 if(s.stock.length){const [t,...stock]=s.stock;return {...s,stock,hands:s.hands.map((h,i)=>i===s.turn?[...h,t]:h)}}
 const passes=s.passes+1,done=passes===s.hands.length,low=Math.min(...s.hands.map(dominoPips));
 return {...s,passes,done,winners:done?s.hands.flatMap((h,i)=>dominoPips(h)===low?[i]:[]):[],turn:done?s.turn:(s.turn+1)%s.hands.length}
}
export type Direction='up'|'right'|'down'|'left';
const directions:Direction[]=['up','right','down','left'];
export type Maze={size:number;walls:number[];position:number;goal:number;moves:number;seed:number};
function neighbor(i:number,size:number,d:number){const r=Math.floor(i/size),c=i%size;return d===0?(r?i-size:-1):d===1?(c<size-1?i+1:-1):d===2?(r<size-1?i+size:-1):(c?i-1:-1)}
export function newMaze(size=11,seed=Date.now()):Maze{
 if(!Number.isInteger(size)||size<5||size>25)throw Error('Maze size 5–25');
 const walls=Array<number>(size*size).fill(15),seen=new Set([0]),stack=[0],rng=seeded(seed);
 while(stack.length){const i=stack.at(-1)!,choices=directions.map((_,d)=>({d,j:neighbor(i,size,d)})).filter(v=>v.j>=0&&!seen.has(v.j));if(!choices.length){stack.pop();continue}const {d,j}=choices[Math.floor(rng()*choices.length)];walls[i]&=~(1<<d);walls[j]&=~(1<<((d+2)%4));seen.add(j);stack.push(j)}
 return {size,walls,position:0,goal:size*size-1,moves:0,seed}
}
export function mazeStep(s:Maze,direction:Direction):Maze{const d=directions.indexOf(direction);if(d<0||s.position===s.goal||(s.walls[s.position]&(1<<d)))return s;const j=neighbor(s.position,s.size,d);return j<0?s:{...s,position:j,moves:s.moves+1}}
