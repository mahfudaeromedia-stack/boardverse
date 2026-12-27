import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,applyAction} from '../packages/game-core/engine';
import {holdings,financialRanking,financialReport} from '../packages/game-core/financial';
import {landingEffects,transactionEffect} from '../packages/game-core/classic-events';
import {GestureClassifier,directionOf,MotionRound,neutralGesture} from '../packages/games/playverse-motion';
import {labChart} from '../packages/games/lab-chart';
import {propertyTiles} from '../packages/games/boards';
import type {Config} from '../packages/game-core/types';
const config:Config={game:'property',theme:'indonesia',players:3,mode:'local',view:'2D',purchaseCycles:0,rules:'basic'};
test('per-action receipts remain separate from persistent ledger, acquisitions are capital',()=>{
 let s=createGame(config);const price=propertyTiles(config.theme)[1].price!;
 s.phase='buy';s.pending=1;s=applyAction(s,{type:'buy',accept:true});
 assert.equal(s.ledger?.length,1);assert.equal(s.transactions?.length,1);assert.equal(financialReport(s,0).capitalOut,price);assert.equal(financialReport(s,0).profit,0);
 s.active=0;s.phase='roll';s.players[0].pieces[0]=39;s=applyAction(s,{type:'roll',dice:[1,1]});
 assert.equal(s.ledger?.length,2);assert.equal(s.transactions?.length,1);assert.equal(financialReport(s,0).startIncome,200);assert.equal(holdings(s,0).netWorth,1700);
 s.phase='roll';s=applyAction(s,{type:'finish'});assert.equal(s.ledger?.length,2);assert.equal(s.finishReason,'early');assert.equal(s.rankings?.[0],0);
});
test('mortgage reduces book assets; solvent player ranks before eliminated even at lower worth',()=>{
 const s=createGame({...config,rules:'advanced'});s.owners[1]=0;s.mortgages![1]=true;
 const price=propertyTiles(config.theme)[1].price!;
 assert.equal(holdings(s,0).debt,Math.floor(price/2));
 s.players[0].bankrupt=true;s.players[1].bankrupt=true;s.eliminations=[0,1];
 assert.deepEqual(financialRanking(s),[2,1,0]);
});
test('old saves report incomplete ledger, not invented past cashflow',()=>{
 let s=createGame(config);delete s.ledger;delete s.ledgerComplete;delete s.openingWorth;
 s=applyAction(s,{type:'finish'});assert.equal(financialReport(s,0).complete,false);
});
test('neutral gate rejects ambiguous diagonal and a second direction before release',()=>{
 const g=new GestureClassifier();assert.equal(directionOf(.6,.6),null);assert.equal(g.sample(-.8,0,20,'rhythm').direction,'left');assert.equal(g.sample(-.6,-.9,40,'rhythm').direction,null);assert.equal(g.sample(0,-.9,60,'rhythm').held,null);assert.equal(g.sample(0,0,80,'rhythm').held,null);assert.equal(g.sample(0,-.8,100,'rhythm').direction,'up');
});
test('immediate distinct audio events for board state and transitions',()=>{
 let s=createGame({...config,game:'ludo',theme:'royal'});s.phase='select';s.dice=[6];const n=applyAction(s,{type:'move',piece:0});assert.deepEqual(landingEffects(s,{type:'move',piece:0},n),['launch']);
 assert.equal(transactionEffect({from:0,to:null,amount:100,reason:'Pembangunan rumah'}),'build');
 assert.equal(transactionEffect({from:0,to:null,amount:50,reason:'Pembayaran Pajak'}),'penalty');
 const p=createGame(config);const q=structuredClone(p);q.card={deck:'chance',index:3};assert.deepEqual(landingEffects(p,{type:'roll',dice:[1,2]},q),['chance']);
});
test('lab phrase timings match measured transients and holds do not overlap',()=>{
 for(const mode of ['rhythm','saber','angklung'] as const){const c=labChart(mode);assert.equal(c[0].at,1.973);assert.ok(c.every((cue,i)=>!i||cue.at>c[i-1].at+c[i-1].holdBeats*.5));assert.equal(c.some(c=>c.holdBeats>0),mode!=='saber')}
 const r=new MotionRound('rhythm',labChart('rhythm'),120);r.advance(1.973,{...neutralGesture,direction:'left',held:'left',at:1973},1973);assert.equal(r.score,160)
});
import {mapFromSamples,applyAxisMapping,angleDelta} from '../packages/games/playverse-motion';
test('guided axis mapping corrects rotated phone axes and rejects degenerate calibration',()=>{
 const m=mapFromSamples({x:0,y:-20},{x:0,y:20},{x:20,y:0},{x:-20,y:0});
 assert.ok(m);const l=applyAxisMapping({x:0,y:-20},m);assert.equal(directionOf(l.x,l.y),'left');
 const u=applyAxisMapping({x:20,y:0},m);assert.equal(directionOf(u.x,u.y),'up');assert.equal(angleDelta(-179,179),2);
 assert.equal(mapFromSamples({x:-20,y:0},{x:20,y:0},{x:-20,y:0},{x:20,y:0}),null);
});
