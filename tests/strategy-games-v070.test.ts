import test from 'node:test';
import assert from 'node:assert/strict';
import {newDam,damMoves,damPlay,newChess,chessMoves,chessPlay,chessKey,inCheck,type ChessState,type Piece,type Side} from '../packages/games/strategy-games';
import {newCarrom,carromAim,carromLaunch,carromStep,carromPhysics,settleCarrom,carromCount,type CarromState} from '../packages/games/carrom';
import {prepareTower,TowerEngine} from '../packages/games/tower-balance';
const sq=(s:string)=>(8-Number(s[1]))*8+s.charCodeAt(0)-97;
const move=(s:ChessState,from:string,to:string,p?:'q'|'r'|'b'|'n')=>{const n=chessPlay(s,sq(from),sq(to),p);assert.notEqual(n,s,from+'-'+to);return n};
function position(pieces:Record<string,string>,turn:Side=0,rights=0):ChessState{
 const board:(Piece|null)[]=Array(64).fill(null);
 for(const [cell,p] of Object.entries(pieces))board[sq(cell)]={side:p[0]===p[0].toUpperCase()?0:1,kind:p.toLowerCase() as Piece['kind']};
 const s={...newChess(),board,turn,rights,history:{}};s.history={[chessKey(s)]:1};return s
}
test('Dam board starts with 12 pieces per side and only linked intersections allow moves',()=>{
 const s=newDam();assert.equal(s.board.filter(p=>p===0).length,12);assert.equal(s.board.filter(p=>p===1).length,12);assert.ok(damMoves(s).length>0);
 const board=newDam().board.map(()=>null) as (Side|null)[];board[6]=0;board[24]=1;const x={...s,board};assert.ok(damMoves(x).some(m=>m.to===12));
 board[6]=null;board[7]=0;const y={...s,board};assert.ok(!damMoves(y).some(m=>m.to===13))
});
test('Dam compulsory capture and chain jumps keep the same active player until capture ends',()=>{
 const s=newDam(),board=Array<Side|null>(25).fill(null);board[0]=0;board[6]=1;board[18]=1;board[20]=0;
 let x={...s,board};assert.deepEqual(damMoves(x),[{from:0,to:12,capture:6}]);assert.equal(damPlay(x,20,21),x);
 x=damPlay(x,0,12);assert.equal(x.forced,12);assert.equal(x.turn,0);x=damPlay(x,12,24);assert.equal(x.winner,0);assert.equal(x.board.filter(p=>p===1).length,0)
});
test('Chess initial legal move counts match published basic perft totals 20, 400, 8902',()=>{
 const s=newChess();const perft=(x:ChessState,d:number):number=>d===0?1:chessMoves(x).reduce((n,m)=>n+perft(chessPlay(x,m.from,m.to,m.promotion),d-1),0);
 assert.equal(perft(s,1),20);assert.equal(perft(s,2),400);assert.equal(perft(s,3),8902)
});
test('Chess checkmate is detected, illegal king exposure and king captures are never allowed',()=>{
 let s=newChess();s=move(s,'f2','f3');s=move(s,'e7','e5');s=move(s,'g2','g4');s=move(s,'d8','h4');assert.equal(s.result,'checkmate');assert.equal(s.winner,1);assert.ok(inCheck(s));assert.equal(chessMoves(s).length,0);
 const p=position({e1:'K',e2:'R',e8:'r',a8:'k'});assert.equal(chessPlay(p,sq('e2'),sq('d2')),p)
});
test('Chess supports both castlings; disallows attacked transit or lost rights',()=>{
 const s=position({e1:'K',a1:'R',h1:'R',e8:'k'},0,3);
 assert.ok(chessMoves(s).some(m=>m.castle==='queen'));assert.ok(chessMoves(s).some(m=>m.castle==='king'));
 const k=move(s,'e1','g1');assert.equal(k.board[sq('f1')]?.kind,'r');assert.equal(k.board[sq('h1')],null);assert.equal(k.rights&3,0);
 const p=position({e1:'K',a1:'R',h1:'R',e8:'k',f8:'r'},0,3);assert.ok(!chessMoves(p).some(m=>m.castle==='king'));assert.ok(chessMoves(p).some(m=>m.castle==='queen'))
});
test('Chess en passant works only immediately and is rejected if the pawn exposes its king',()=>{
 let s=newChess();s=move(s,'e2','e4');s=move(s,'a7','a6');s=move(s,'e4','e5');s=move(s,'d7','d5');assert.ok(chessMoves(s).some(m=>m.ep===sq('d5')));s=move(s,'e5','d6');assert.equal(s.board[sq('d5')],null);assert.equal(s.board[sq('d6')]?.kind,'p');
 const p=position({e1:'K',e5:'P',d5:'p',e8:'r',a8:'k'});p.ep=sq('d6');assert.ok(!chessMoves(p).some(m=>m.ep!==undefined));assert.equal(chessKey(p),chessKey({...p,ep:null}))
});
test('Chess promotion offers all four pieces and underpromotion is preserved',()=>{
 const s=position({e1:'K',a7:'P',h8:'k',h7:'p'});assert.deepEqual(chessMoves(s).filter(m=>m.from===sq('a7')&&m.to===sq('a8')).map(m=>m.promotion).sort(),['b','n','q','r']);assert.equal(chessPlay(s,sq('a7'),sq('a8')),s);assert.equal(move(s,'a7','a8','n').board[sq('a8')]?.kind,'n')
});
test('Chess repetition, stalemate, insufficient material and fifty-move draws',()=>{
 let s=newChess();for(let i=0;i<2;i++){s=move(s,'g1','f3');s=move(s,'g8','f6');s=move(s,'f3','g1');s=move(s,'f6','g8')}assert.equal(s.result,'draw');assert.equal(s.reason,'Threefold repetition');
 const st=position({c6:'K',c7:'Q',a8:'k'});assert.equal(move(st,'c7','b6').result,'stalemate');
 const low=position({e1:'K',a1:'R',a2:'b',h8:'k'},1);assert.equal(move(low,'a2','b3').result,'playing');
 const capture=position({e1:'K',h8:'k',e2:'b'});assert.equal(move(capture,'e1','e2').reason,'Insufficient material');
 const h=position({e1:'K',a1:'R',h8:'k'});h.halfmove=99;assert.equal(move(h,'a1','a2').reason,'50-move rule')
});
test('Carrom starts with 9 coins of each color plus queen and striker; aiming and shot are guarded',()=>{
 const s=newCarrom();assert.equal(s.discs.length,20);assert.equal(s.discs.filter(b=>b.color==='white').length,9);assert.equal(s.discs.filter(b=>b.color==='black').length,9);assert.equal(carromAim(s,.8),s);assert.equal(carromLaunch(s,86,1),s);
 let x=carromLaunch(carromAim(s,.2),-15,1);for(let i=0;i<1200&&x.phase==='rolling';i++)x=carromStep(x);assert.notEqual(x.phase,'rolling');assert.equal(x.shots,1);assert.ok(x.discs.every(b=>Number.isFinite(b.x)&&Number.isFinite(b.y)))
});
test('Carrom a real aimed opening shot pockets a white coin and retains the active turn',()=>{
 let s=carromLaunch(carromAim(newCarrom(),-.6),20,1);for(let i=0;i<1200&&s.phase==='rolling';i++)s=carromStep(s);
 assert.equal(s.phase,'aim');assert.equal(carromCount(s,0),1);assert.equal(s.turn,0);assert.equal(s.message,'Good shot — play again')
});
test('Carrom wall bounce and corner pockets are actual physics outcomes',()=>{
 const s=newCarrom(),b=s.discs[0];b.x=.89;b.y=0;b.vx=3;const [w]=carromPhysics([b]);assert.ok(w.vx<0);assert.ok(w.x<=1-b.r);
 const [p]=carromPhysics([{...b,x:.85,y:.85,vx:0,vy:0}]);assert.equal(p.out,true)
});
function syntheticShot(s:CarromState,ids:number[]){const x=carromLaunch(s,0,.8);return settleCarrom({...x,discs:x.discs.map(b=>ids.includes(b.id)?{...b,out:true}:b)})}
test('Carrom queen cover, striker foul, turn and winner are adjudicated after a shot',()=>{
 let s=newCarrom();const whites=s.discs.filter(b=>b.color==='white').map(b=>b.id);
 s=syntheticShot(s,[1]);assert.equal(s.pending,0);assert.equal(s.turn,0);
 s=syntheticShot(s,[whites[0]]);assert.equal(s.queen,0);assert.equal(s.pending,null);assert.equal(carromCount(s,0),1);
 s=syntheticShot(s,[0]);assert.equal(s.turn,1);assert.equal(carromCount(s,0),0);
 let r=syntheticShot(newCarrom(),[1]);r=syntheticShot(r,[]);assert.equal(r.pending,null);assert.equal(r.discs.find(b=>b.id===1)?.out,false);assert.equal(r.turn,1);
 let q=syntheticShot(newCarrom(),whites);assert.equal(q.phase,'done');assert.equal(q.winner,0)
});
test('Tower uses actual Rapier bodies, rejects upper-tier pulls, survives a legal move and gives loss on collapse',async()=>{
 await prepareTower();const safe=new TowerEngine();
 try{const before=safe.snapshot();assert.equal(before.blocks.length,24);assert.equal(before.eligible.length,18);assert.equal(safe.begin(23),false);assert.equal(safe.begin(0),true);assert.equal(safe.begin(1),false);
 for(let i=0;i<400&&safe.snapshot().phase!=='ready'&&safe.snapshot().phase!=='done';i++)safe.step();const after=safe.snapshot();assert.equal(after.phase,'ready');assert.equal(after.moves,1);assert.equal(after.turn,1);assert.equal(after.blocks.length,24);assert.equal(after.blocks.find(b=>b.id===0)?.layer,8);assert.ok(after.blocks.every(b=>Number.isFinite(b.y)))
 }finally{safe.free()}
 const risky=new TowerEngine();try{assert.equal(risky.begin(10),true);for(let i=0;i<800&&risky.snapshot().phase!=='ready'&&risky.snapshot().phase!=='done';i++)risky.step();assert.equal(risky.snapshot().phase,'done');assert.equal(risky.snapshot().loser,0);assert.equal(risky.snapshot().moves,0)}finally{risky.free()}
});
