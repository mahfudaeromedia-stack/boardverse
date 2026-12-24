import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Rooms} from '../server/rooms.mjs';
import {createGame,applyAction} from '../packages/game-core/engine';
import {payWallet,walletValue,startingWallet} from '../packages/game-core/wallet';
import {roomQR} from '../apps/web/src/qr';

const fixture=(mode='personal')=>{
 let time=100000;const rooms=new Rooms(()=>time);
 const host=rooms.create({mode,players:['Pemain 1','Pemain 2']});
 const state=createGame({game:'property',theme:'indonesia',players:2,mode:'local',view:'3D',purchaseCycles:1,payment:'manual'});
 const snapshot={state,epoch:1,busy:false,ready:true,rolling:false,receipt:null};
 const publish=(s:any=snapshot,after=0)=>rooms.poll({...host,snapshot:s,after});
 publish();
 const a=rooms.join({code:host.code,seat:0}),b=mode==='personal'?rooms.join({code:host.code,seat:1}):null;
 const cmd=(c:any,kind:string,extra:any={})=>rooms.command({...c,command:{kind,turn:state.turn,phase:state.phase,epoch:1,...extra}});
 return {rooms,host,state,snapshot,publish,a,b,cmd,advance:(n:number)=>{time+=n}};
};
test('personal room isolates credentials, claimed seats, rooms and private bank data',()=>{
 const {rooms,host,a,b,state,snapshot,publish}=fixture();assert.match(host.code,/^\d{6}$/);assert.notEqual(host.token,a.token);assert.throws(()=>rooms.join({code:host.code,seat:0}));assert.throws(()=>rooms.poll({...a,token:'bad'}));state.players[0].held=['chance'];state.players[1].held=['fund'];state.card={deck:'chance',index:1};publish(snapshot);
 const s=rooms.poll({...a}).snapshot;assert.deepEqual(s.state.players[0].wallet,startingWallet());assert.equal(s.state.players[1].wallet,undefined);assert.equal(s.state.players[1].held,undefined);assert.equal(s.state.decks,undefined);assert.equal(rooms.poll({...b!}).snapshot.state.card,undefined);assert.equal(rooms.inspect(host.code).players.every(p=>p.claimed),true);
 const other=rooms.create({mode:'personal',players:['X','Y']});assert.throws(()=>rooms.poll({code:other.code,token:a.token}));
});
test('controller can only submit legal intent for current seat and epoch; host determines actual roll',()=>{
 const {rooms,host,a,b,state,snapshot,publish,cmd}=fixture();assert.throws(()=>cmd(b,'roll'));assert.throws(()=>cmd(a,'roll',{epoch:0}));assert.throws(()=>cmd(a,'action',{action:{type:'roll',dice:[6,6]}}));assert.throws(()=>cmd(a,'action',{action:{type:'move',piece:99}}));assert.throws(()=>cmd(a,'action',{action:{type:'trade',tile:1,to:1,price:0,accept:true}}));
 assert.deepEqual(cmd(a,'roll'),{ok:true});assert.throws(()=>cmd(a,'roll'));const q=rooms.poll(host).commands;assert.equal(q.length,1);assert.equal(q[0].seat,0);assert.equal(q[0].action,undefined);const next=applyAction(state,{type:'roll',dice:[1,2]});publish({...snapshot,state:next,epoch:2},q[0].id);assert.equal(rooms.poll(host).commands.length,0);assert.throws(()=>cmd(a,'roll'));
});
test('shake power and ready/busy constraints; only latest shake event retained',()=>{
 const {rooms,host,a,b,snapshot,publish,cmd,advance}=fixture();assert.throws(()=>cmd(b,'shake',{power:.5}));assert.throws(()=>cmd(a,'shake',{power:2}));cmd(a,'shake',{power:.3});advance(150);cmd(a,'shake',{power:.7});const q=rooms.poll(host).commands;assert.equal(q.length,1);assert.equal(q[0].power,.7);publish({...snapshot,busy:true},q[0].id);assert.throws(()=>cmd(a,'roll'));
});
test('manual remote payment request is private, validates amounts and available notes; bank makes change',()=>{
 const {rooms,host,a,b,snapshot,publish,cmd}=fixture();publish({...snapshot,busy:true,receipt:{id:'r:0',actor:0,amount:50,reason:'Pajak',wallet:startingWallet(),manual:true,debit:true}});assert.equal(rooms.poll({...b!}).snapshot.receipt,undefined);assert.equal(rooms.poll(a).snapshot.receipt.amount,50);
 assert.throws(()=>cmd(b,'payment',{id:'r:0',notes:[0,0,1,0,0,0,0]}));assert.throws(()=>cmd(a,'payment',{id:'old',notes:[0,0,1,0,0,0,0]}));assert.throws(()=>cmd(a,'payment',{id:'r:0',notes:[3,0,0,0,0,0,0]}));assert.throws(()=>cmd(a,'payment',{id:'r:0',notes:[0,0,0,0,0,0,1]}));
 const notes=[0,1,0,0,0,0,0];cmd(a,'payment',{id:'r:0',notes});const q=rooms.poll(host).commands[0];assert.equal(q.paymentId,'r:0');assert.equal(walletValue(payWallet(startingWallet(),50,q.notes)),1450);assert.throws(()=>cmd(a,'payment',{id:'r:0',notes}));
});
test('shared controller follows turn, receipt actor, reconnects and can be revoked',()=>{
 const {rooms,host,a,state,snapshot,publish,advance}=fixture('shared');assert.equal(a.seat,-1);assert.throws(()=>rooms.join({code:host.code,seat:1}));assert.equal(rooms.poll(a).seat,0);state.active=1;publish(snapshot);assert.equal(rooms.poll(a).seat,1);advance(5100);assert.equal(rooms.poll(a).hostOnline,false);assert.throws(()=>rooms.command({...a,command:{kind:'roll'}}));publish(snapshot);assert.equal(rooms.poll(a).hostOnline,true);rooms.disconnect({...host,seat:-1});assert.throws(()=>rooms.poll(a));rooms.join({code:host.code,seat:0});rooms.close(host);assert.throws(()=>rooms.inspect(host.code));
});
test('QR Model 2 finder/alignment patterns and data differ for each room',()=>{
 const m=roomQR('https://boardverse.example/?join=123456');assert.equal(m.length,41);assert.ok(m.every(row=>row.length===41));
 for(const [cx,cy] of [[3,3],[37,3],[3,37]])for(let y=-3;y<=3;y++)for(let x=-3;x<=3;x++)assert.equal(m[cy+y][cx+x],Math.max(Math.abs(x),Math.abs(y))!==2);
 assert.equal(m[34][34],true);assert.equal(m[33][33],false);assert.equal(m[32][32],true);assert.notDeepEqual(m,roomQR('https://boardverse.example/?join=123457'));assert.throws(()=>roomQR('x'.repeat(135)));
});
test('wallet and receipt use body portals, fixed stacking, tender selection and manual default',()=>{
 const bank=readFileSync('apps/web/src/BankUI.tsx','utf8'),css=readFileSync('apps/web/src/style.css','utf8'),main=readFileSync('apps/web/src/main.tsx','utf8');
 assert.equal((bank.match(/document\.body\)/g)||[]).length,2);assert.match(css,/\.wallet-backdrop,\.room-shade\{position:fixed;inset:0;z-index:70/);assert.match(css,/\.bank-modal\{position:fixed;z-index:72/);assert.match(bank,/onDrop=/);assert.match(bank,/Pilih otomatis/);assert.match(main,/useState<'manual'\|'auto'>\('manual'\)/);
});
