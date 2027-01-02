import test from 'node:test';
import assert from 'node:assert/strict';
import {newCongklak,congklakChoices,sow,newCheckers,checkerMoves,moveChecker,newDomino,dominoPlay,dominoEnds,dominoDrawOrPass,dominoPips,newMaze,mazeStep,type Checkers,type Direction} from '../packages/games/classic-expansion';
test('Congklak conserves 98 seeds, rejects opponent pits, and finishes a complete game',()=>{
 let s=newCongklak();assert.strictEqual(sow(s,8),s);assert.strictEqual(sow(s,7),s);let n=0;while(!s.done&&n++<5000){const chosen=congklakChoices(s)[0];const prev=s;s=sow(s,chosen);assert.notStrictEqual(s,prev);assert.equal(s.pits.reduce((a,b)=>a+b,0),98);assert.ok(s.trail.every(i=>i!==(prev.turn===0?15:7)))}assert.ok(s.done);assert.equal(s.pits[7]+s.pits[15],98);
});
test('Congklak own store grants another turn and landing on empty own pit captures opposite',()=>{
 assert.equal(sow(newCongklak(),0).turn,0);const s=newCongklak();s.pits.fill(0);s.pits[0]=1;s.pits[13]=5;s.pits[2]=1;s.pits[8]=1;const capture=sow(s,0);assert.equal(capture.capture,1);assert.deepEqual(congklakChoices(capture),[13]);assert.equal(capture.pits[1],1);const next=sow(capture,13);assert.equal(next.pits[7],6);assert.equal(next.pits[1],0);assert.equal(next.pits[13],0);assert.equal(next.turn,1);
});
test('Checkers starts with 12 pieces each, allows only diagonals, and rejects invalid moves',()=>{
 const s=newCheckers();assert.equal(s.board.filter(p=>p?.seat===0).length,12);assert.equal(s.board.filter(p=>p?.seat===1).length,12);assert.equal(checkerMoves(s).length,7);assert.strictEqual(moveChecker(s,40,32),s);
});
test('Checkers compulsory sequence, promotion and win',()=>{
 const s:Checkers={...newCheckers(),board:Array(64).fill(null)};s.board[40]={seat:0,king:false};s.board[49]={seat:0,king:false};s.board[33]={seat:1,king:false};s.board[19]={seat:1,king:false};assert.deepEqual(checkerMoves(s),[{from:40,to:26,capture:33}]);const next=moveChecker(s,40,26);assert.equal(next.forced,26);assert.equal(next.turn,0);assert.equal(moveChecker(next,26,12).winner,0);
 const c:Checkers={...newCheckers(),board:Array(64).fill(null)};c.board[17]={seat:0,king:false};c.board[10]={seat:1,king:false};c.board[21]={seat:1,king:false};const k=moveChecker(c,17,3);assert.equal(k.board[3]?.king,true);assert.equal(k.turn,1);assert.equal(k.forced,null)
});
test('Domino deal, legal ends and complete rounds conserve all 28 tiles',()=>{
 for(const players of [2,3,4])for(let seed=1;seed<12;seed++){let s=newDomino(players,seed),steps=0;assert.equal(new Set([...s.hands.flat(),...s.stock].map(t=>t.id)).size,28);assert.strictEqual(dominoDrawOrPass(s),s);while(!s.done&&steps++<200){const tile=s.hands[s.turn].find(t=>dominoEnds(s,t).length);s=tile?dominoPlay(s,tile.id,dominoEnds(s,tile)[0]):dominoDrawOrPass(s);assert.equal(s.line.length+s.stock.length+s.hands.flat().length,28);for(let j=1;j<s.line.length;j++)assert.equal(s.line[j-1].b,s.line[j].a)}assert.ok(s.done);assert.ok(s.winners.length>0);const low=Math.min(...s.hands.map(dominoPips));assert.ok(s.winners.every(i=>dominoPips(s.hands[i])===low))}
});
test('Labyrinth seeded maze is a connected tree, walls reciprocal, finish stops movement',()=>{
 const dirs:Direction[]=['up','right','down','left'];for(const size of [7,11,17]){const s=newMaze(size,42);assert.deepEqual(s.walls,newMaze(size,42).walls);const q=[s],seen=new Set([0]);let open=0;let final;
 while(q.length){const x=q.shift()!;if(x.position===x.goal)final=x;for(const [d,dir] of dirs.entries()){if(!(x.walls[x.position]&(1<<d))){open++;const j=x.position+[-size,1,size,-1][d];assert.equal(s.walls[j]&(1<<((d+2)%4)),0);if(!seen.has(j)){seen.add(j);q.push({...x,position:j})}}else assert.strictEqual(mazeStep(x,dir),x)}}
 assert.equal(seen.size,size*size);assert.equal(open/2,size*size-1);assert.ok(final);assert.strictEqual(mazeStep(final!,'up'),final);
 }
});

test('Congklak requires explicit pickup on an occupied opponent pit',()=>{const s=newCongklak();const next=sow(s,2);assert.equal(next.forced,9);assert.equal(next.turn,0);assert.deepEqual(congklakChoices(next),[9]);assert.equal(next.pits[9],8);assert.strictEqual(sow(next,0),next);assert.notStrictEqual(sow(next,9),next);});
