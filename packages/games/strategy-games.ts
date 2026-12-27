// Original local strategy game rules; deterministic, independent of UI.
export type StrategyGame='dam'|'chess'|'tower'|'carrom';
export const strategyNames:Record<StrategyGame,string>={dam:'Dam-Daman',chess:'Chess',tower:'Tower Balance',carrom:'Carrom'};
export type Side=0|1;
export const TOWER_DIMS={length:1.08,width:.348,height:.216};
const rival=(s:Side):Side=>s===0?1:0;
const inside=(r:number,c:number,n:number)=>r>=0&&r<n&&c>=0&&c<n;
// Dam-Daman family variant: 5×5 line board, no wings, all pieces move both ways.
export type DamMove={from:number;to:number;capture?:number};
export type DamState={board:(Side|null)[];turn:Side;forced:number|null;winner:Side|null;draw:boolean;quiet:number};
export const newDam=():DamState=>({board:Array.from({length:25},(_,i)=>i<12?1:i>12?0:null),turn:0,forced:null,winner:null,draw:false,quiet:0});
export function damMoves(s:DamState):DamMove[]{
 if(s.winner!==null||s.draw)return[];
 const moves:DamMove[]=[],captures:DamMove[]=[];
 for(let i=0;i<25;i++){if(s.board[i]!==s.turn||(s.forced!==null&&i!==s.forced))continue;
  const r=Math.floor(i/5),c=i%5;
  for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){
   if(!dr&&!dc||dr&&dc&&(r+c)%2!==0||!inside(r+dr,c+dc,5))continue;
   const next=(r+dr)*5+c+dc;
   if(s.board[next]===null&&s.forced===null)moves.push({from:i,to:next});
   else if(s.board[next]===rival(s.turn)&&inside(r+dr*2,c+dc*2,5)){
    const to=(r+dr*2)*5+c+dc*2;if(s.board[to]===null)captures.push({from:i,to,capture:next})
   }
  }
 }
 return captures.length?captures:moves
}
export function damPlay(s:DamState,from:number,to:number):DamState{
 const m=damMoves(s).find(m=>m.from===from&&m.to===to);if(!m)return s;
 const board=[...s.board];board[from]=null;board[to]=s.turn;
 if(m.capture!==undefined){board[m.capture]=null;const chain={...s,board,forced:to,quiet:0};if(damMoves(chain).length)return chain}
 const next:DamState={...s,board,turn:rival(s.turn),forced:null,quiet:m.capture===undefined?s.quiet+1:0};
 if(!damMoves(next).length)next.winner=s.turn;else if(next.quiet>=80)next.draw=true;
 return next
}
// Chess board: index 0=a8, 63=h1; white side 0.
export type PieceKind='p'|'n'|'b'|'r'|'q'|'k';
export type Piece={side:Side;kind:PieceKind};
export type Promotion='q'|'r'|'b'|'n';
export type ChessMove={from:number;to:number;promotion?:Promotion;ep?:number;castle?:'king'|'queen'};
export type ChessState={board:(Piece|null)[];turn:Side;rights:number;ep:number|null;halfmove:number;fullmove:number;history:Record<string,number>;result:'playing'|'checkmate'|'stalemate'|'draw';winner:Side|null;reason:string;last:ChessMove|null};
const home=(side:Side)=>side===0?56:0;
const kingBit=(s:Side)=>1<<(s*2),queenBit=(s:Side)=>2<<(s*2);
const back:PieceKind[]=['r','n','b','q','k','b','n','r'];
export function newChess():ChessState{
 const board:(Piece|null)[]=Array.from({length:64},(_,i)=>i<8?{side:1,kind:back[i]}:i<16?{side:1,kind:'p'}:i>=56?{side:0,kind:back[i-56]}:i>=48?{side:0,kind:'p'}:null);
 const s:ChessState={board,turn:0,rights:15,ep:null,halfmove:0,fullmove:1,history:{},result:'playing',winner:null,reason:'',last:null};s.history[chessKey(s)]=1;return s
}
const diagonal=[[1,1],[1,-1],[-1,1],[-1,-1]],straight=[[1,0],[-1,0],[0,1],[0,-1]],all=[...diagonal,...straight],knight=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
export function attacked(board:(Piece|null)[],target:number,by:Side):boolean{
 if(target<0)return false;
 const r=Math.floor(target/8),c=target%8;
 for(const dc of[-1,1]){const rr=r+(by===0?1:-1),cc=c+dc;if(inside(rr,cc,8)){const p=board[rr*8+cc];if(p?.side===by&&p.kind==='p')return true}}
 for(const [dr,dc] of knight)if(inside(r+dr,c+dc,8)){const p=board[(r+dr)*8+c+dc];if(p?.side===by&&p.kind==='n')return true}
 for(const [dr,dc] of all)for(let d=1;d<8;d++){
  const rr=r+dr*d,cc=c+dc*d;if(!inside(rr,cc,8))break;const p=board[rr*8+cc];if(!p)continue;
  if(p.side===by&&(p.kind==='q'||(dr&&dc?p.kind==='b':p.kind==='r')||d===1&&p.kind==='k'))return true;break
 }
 return false
}
export const inCheck=(s:ChessState,side=s.turn)=>attacked(s.board,s.board.findIndex(p=>p?.side===side&&p.kind==='k'),rival(side));
function pseudo(s:ChessState):ChessMove[]{
 const out:ChessMove[]=[],side=s.turn;
 for(let i=0;i<64;i++){
  const p=s.board[i];if(!p||p.side!==side)continue;const r=Math.floor(i/8),c=i%8;
  const emit=(to:number,extra:Partial<ChessMove>={})=>{if(p.kind==='p'&&(to<8||to>=56)){for(const promotion of ['q','r','b','n'] as Promotion[])out.push({from:i,to,promotion,...extra})}else out.push({from:i,to,...extra})};
  if(p.kind==='p'){
   const dr=side===0?-1:1,next=i+dr*8;
   if(next>=0&&next<64&&!s.board[next]){emit(next);const two=next+dr*8;if(r===(side===0?6:1)&&!s.board[two])emit(two)}
   for(const dc of[-1,1])if(inside(r+dr,c+dc,8)){const to=(r+dr)*8+c+dc,cap=s.board[to];if(cap&&cap.side!==side&&cap.kind!=='k')emit(to);else if(!cap&&to===s.ep){const ep=to-dr*8,v=s.board[ep];if(v?.side===rival(side)&&v.kind==='p')emit(to,{ep})}}
   continue
  }
  const dirs=p.kind==='n'?knight:p.kind==='b'?diagonal:p.kind==='r'?straight:all;
  for(const [dr,dc] of dirs)for(let d=1;d<=(p.kind==='k'||p.kind==='n'?1:7);d++){
   const rr=r+dr*d,cc=c+dc*d;if(!inside(rr,cc,8))break;const to=rr*8+cc,cap=s.board[to];if(!cap)emit(to);else{if(cap.side!==side&&cap.kind!=='k')emit(to);break}
  }
  if(p.kind==='k'&&i===home(side)+4&&!inCheck(s,side)){
   const h=home(side),rook=(n:number)=>s.board[h+n]?.side===side&&s.board[h+n]?.kind==='r';
   if(s.rights&kingBit(side)&&rook(7)&&!s.board[h+5]&&!s.board[h+6]&&!attacked(s.board,h+5,rival(side))&&!attacked(s.board,h+6,rival(side)))emit(h+6,{castle:'king'});
   if(s.rights&queenBit(side)&&rook(0)&&!s.board[h+1]&&!s.board[h+2]&&!s.board[h+3]&&!attacked(s.board,h+3,rival(side))&&!attacked(s.board,h+2,rival(side)))emit(h+2,{castle:'queen'});
  }
 }
 return out
}
function rawChess(s:ChessState,m:ChessMove):ChessState{
 const board=[...s.board],p=board[m.from]!,captured=board[m.to];let rights=s.rights;
 board[m.from]=null;board[m.to]=m.promotion?{side:p.side,kind:m.promotion}:p;if(m.ep!==undefined)board[m.ep]=null;
 if(m.castle){const h=home(p.side),from=h+(m.castle==='king'?7:0),to=h+(m.castle==='king'?5:3);board[to]=board[from];board[from]=null}
 if(p.kind==='k')rights&=~(kingBit(p.side)|queenBit(p.side));
 for(const side of [0,1] as Side[]){const h=home(side);if(m.from===h||m.to===h)rights&=~queenBit(side);if(m.from===h+7||m.to===h+7)rights&=~kingBit(side)}
 return{...s,board,rights,turn:rival(s.turn),ep:p.kind==='p'&&Math.abs(m.to-m.from)===16?(m.to+m.from)/2:null,halfmove:p.kind==='p'||captured||m.ep!==undefined?0:s.halfmove+1,fullmove:s.fullmove+(s.turn===1?1:0),last:m}
}
export function chessMoves(s:ChessState):ChessMove[]{return s.result==='playing'?pseudo(s).filter(m=>!inCheck(rawChess(s,m),s.turn)):[]}
export function chessKey(s:ChessState):string{
 const ep=s.ep!==null&&pseudo(s).some(m=>m.ep!==undefined&&!inCheck(rawChess(s,m),s.turn))?s.ep:'-';
 return s.board.map(p=>p?p.side===0?p.kind.toUpperCase():p.kind:'.').join('')+' '+s.turn+' '+s.rights+' '+ep
}
function insufficient(s:ChessState):boolean{
 const pieces=s.board.flatMap((p,i)=>p&&p.kind!=='k'?[{p,i}]:[]);
 if(!pieces.length)return true;if(pieces.length===1)return pieces[0].p.kind==='b'||pieces[0].p.kind==='n';
 return pieces.every(x=>x.p.kind==='b')&&pieces.every(x=>(Math.floor(x.i/8)+x.i%8)%2===(Math.floor(pieces[0].i/8)+pieces[0].i%8)%2)
}
export function chessPlay(s:ChessState,from:number,to:number,promotion?:Promotion):ChessState{
 const m=chessMoves(s).find(m=>m.from===from&&m.to===to&&m.promotion===promotion);if(!m)return s;
 const next=rawChess(s,m),key=chessKey(next),count=(s.history[key]??0)+1;next.history={...s.history,[key]:count};
 if(!chessMoves(next).length){next.result=inCheck(next)?'checkmate':'stalemate';next.reason=next.result;if(next.result==='checkmate')next.winner=s.turn}
 // Family UI automatically adjudicates claimable draws rather than waiting for a claim.
 else if(insufficient(next)||next.halfmove>=100||count>=3){next.result='draw';next.reason=insufficient(next)?'Insufficient material':count>=3?'Threefold repetition':'50-move rule'}
 return next
}
