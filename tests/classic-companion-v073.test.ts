import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {ClassicRooms} from '../server/classic-rooms.mjs';
import {classicSeatViews,classicActionAllowed,type ClassicView} from '../packages/games/classic-controller';
import {readFileSync} from 'node:fs';
const view:ClassicView={message:'Your turn',buttons:[{id:'move',label:'Move'},{id:'no',label:'Unavailable',disabled:true}]};
const error=(fn:()=>unknown,status:number)=>assert.throws(fn,(e:any)=>e.status===status);
test('classic room rules: twelve valid game formats, independent rooms, start gate',()=>{
 const rooms=new ClassicRooms();
 const games={congklak:2,checkers:2,domino:4,labyrinth:1,bekel:1,gasing:2,marbles:1,engklek:1,dam:2,chess:2,carrom:2,tower:2};
 const codes=new Set();
 for(const [game,n] of Object.entries(games)){
  const c=rooms.handle('create',{game,names:Array.from({length:n},(_,i)=>'P'+i)});
  assert.ok(!codes.has(c.code));codes.add(c.code);
  error(()=>rooms.handle('start',c),409);
  for(let i=0;i<n;i++)rooms.handle('join',{code:c.code,seat:i});
  assert.ok(rooms.handle('start',c).ok);
 }
 error(()=>rooms.handle('create',{game:'congklak',names:['Solo']}),400);
});
test('authenticated seat, turn, stale revision, duplicate, disabled button and bounded values',()=>{
 const rooms=new ClassicRooms(),host=rooms.handle('create',{game:'carrom',names:['A','B']});
 const a=rooms.handle('join',{code:host.code,seat:0}),b=rooms.handle('join',{code:host.code,seat:1});
 error(()=>rooms.handle('join',{code:host.code,seat:0}),409);
 error(()=>rooms.handle('start',a),403);rooms.handle('start',host);
 const aim={...view,fields:[{id:'power',label:'Power',min:.15,max:1,step:.01,value:.75}]};
 rooms.handle('sync',{...host,revision:1,views:classicSeatViews(2,0,aim)});
 const action={revision:1,action:'move',values:{power:.7}};
 error(()=>rooms.handle('action',{...b,...action}),403);
 error(()=>rooms.handle('action',{...a,...action,action:'no'}),403);
 error(()=>rooms.handle('action',{...a,...action,revision:0}),409);
 error(()=>rooms.handle('action',{...a,...action,values:{power:1.01}}),400);
 rooms.handle('action',{...a,...action,seat:1});
 error(()=>rooms.handle('action',{...a,...action}),409);
 const pending=rooms.handle('sync',{...host,revision:1,views:classicSeatViews(2,0,aim)}).pending;
 assert.equal(pending.seat,0);assert.equal(pending.values.power,.7);
 assert.equal(rooms.handle('sync',{...host,revision:2,views:classicSeatViews(2,1,aim),ack:pending.id}).pending,null);
 error(()=>rooms.handle('action',{...a,...action,revision:2}),403);
 assert.ok(rooms.handle('action',{...b,...action,revision:2}).ok);
});
test('private domino hands: poll only signed seat, public info no hand or tokens',()=>{
 const rooms=new ClassicRooms(),h=rooms.handle('create',{game:'domino',names:['A','B','C']});
 const seats=[0,1,2].map(seat=>rooms.handle('join',{code:h.code,seat}));rooms.handle('start',h);
 const views=seats.map((_,i)=>({message:'Hand',buttons:[{id:'tile:'+i,label:'SecretTile'+i,disabled:i!==0}]}));
 rooms.handle('sync',{...h,revision:7,views});
 for(let i=0;i<3;i++){
  const data=JSON.stringify(rooms.handle('poll',{...seats[i],seat:(i+1)%3}));assert.ok(data.includes('SecretTile'+i));for(let j=0;j<3;j++)if(j!==i)assert.ok(!data.includes('SecretTile'+j));
 }
 const info=JSON.stringify(rooms.handle('info',{code:h.code}));assert.ok(!info.includes('SecretTile'));assert.ok(!info.includes(h.token));assert.ok(!info.includes(seats[0].token));
 error(()=>rooms.handle('sync',{...seats[0],revision:100,views}),403);
});
test('room expiry and reconnection do not allow a stale phone to impersonate a replacement',()=>{
 let now=10000;const rooms=new ClassicRooms(()=>now),h=rooms.handle('create',{game:'labyrinth',names:['A']});
 const a=rooms.handle('join',{code:h.code,seat:0});rooms.handle('start',h);
 now+=8000;assert.equal(rooms.handle('info',h).connected[0],false);
 const b=rooms.handle('join',{code:h.code,seat:0});assert.notEqual(b.token,a.token);
 error(()=>rooms.handle('poll',a),403);
 assert.equal(rooms.handle('join',{...b,seat:0}).token,b.token);
 rooms.handle('close',h);error(()=>rooms.handle('info',h),404);
});
test('game-side guard validates independent of server, including selection and numeric inputs',()=>{
 const views=classicSeatViews(2,1,{...view,fields:[{id:'power',min:.2,max:1,step:.01,value:.5,label:'Power'}]});
 const a={id:1,seat:1,revision:1,action:'move',values:{power:.4}};
 assert.ok(classicActionAllowed(views,a));
 assert.ok(!classicActionAllowed(views,{...a,seat:0}));
 assert.ok(!classicActionAllowed(views,{...a,action:'no'}));
 assert.ok(!classicActionAllowed(views,{...a,values:{power:NaN}}));
});
test('production HTTP room API: 2 real controller connections, state and action delivery',async()=>{
 const rooms=new ClassicRooms(),server=createServer((req,res)=>rooms.middleware()(req,res,()=>res.writeHead(404).end()));
 await new Promise<void>(r=>server.listen(0,'127.0.0.1',r));
 try{
  const addr=server.address();assert.ok(addr&&typeof addr==='object');
  const post=async(route:string,body:unknown,status=200)=>{const r=await fetch('http://127.0.0.1:'+addr.port+'/api/boardverse/classic/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(r.status,status);return r.json() as any};
  const h=await post('create',{game:'congklak',names:['A','B']});
  const a=await post('join',{code:h.code,seat:0}),b=await post('join',{code:h.code,seat:1});
  await post('start',h);await post('sync',{...h,revision:1,views:classicSeatViews(2,0,view)});
  assert.equal((await post('poll',a)).view.buttons[0].id,'move');assert.equal((await post('poll',b)).view.buttons.length,0);
  await post('action',{...a,revision:1,action:'move',values:{}});
  const p=(await post('sync',{...h,revision:1,views:classicSeatViews(2,0,view)})).pending;
  assert.equal(p.seat,0);
  await post('sync',{...h,revision:2,views:classicSeatViews(2,1,view),ack:p.id});
  assert.equal((await post('poll',b)).revision,2);
 }finally{await new Promise<void>(r=>server.close(()=>r()))}
});
test('all twelve game components register an explicit controller adapter and production routing exists',()=>{
 const read=(p:string)=>readFileSync(p,'utf8');
 for(const file of ['ClassicExpansion','HeritageGames','StrategyGames']){
  const source=read('apps/web/src/'+file+'.tsx');assert.equal((source.match(/useClassicInput\(/g)||[]).length,4,file);
 }
 assert.match(read('apps/web/src/main.tsx'),/query.has\('classic'\)\?<ClassicController/);
 assert.match(read('apps/web/src/ClassicExpansion.tsx'),/!remote&&!s.done&&<div className="domino-tray"/);
 assert.match(read('server/start.mjs'),/classicApi\(req,res/);
});

import {newCongklak,congklakMotion,congklakChoices} from '../packages/games/classic-expansion';
test('host relay executes successive legal Congklak moves using real authoritative game rules',()=>{
 const r=new ClassicRooms(),h=r.handle('create',{game:'congklak',names:['A','B']});
 const seats=[0,1].map(seat=>r.handle('join',{code:h.code,seat}));r.handle('start',h);
 let s=newCongklak(),revision=1,ack=0;
 const views=()=>classicSeatViews(2,s.turn,{message:'Choose a pit',buttons:Array.from({length:16},(_,i)=>({id:'pit:'+i,label:String(s.pits[i]),disabled:!congklakChoices(s).includes(i)}))});
 for(let i=0;i<6&&!s.done;i++){
  const v=views();r.handle('sync',{...h,revision,views:v,ack});
  const seat=s.turn,action=v[seat]!.buttons.find(b=>!b.disabled)!.id;
  r.handle('action',{...seats[seat],revision,action,values:{}});
  const move=r.handle('sync',{...h,revision,views:v,ack}).pending;
  assert.ok(classicActionAllowed(v,move));const next=congklakMotion(s,Number(move.action.split(':')[1])).next;
  assert.notEqual(next,s);assert.equal(next.pits.reduce((a,b)=>a+b,0),98);ack=move.id;s=next;revision++;
 }
 assert.ok(ack>=4);
});
