import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {MotionRooms} from '../server/motion-rooms.mjs';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
test('Spin Clash two independent seats, authenticated actions, clamped launch and authoritative round state',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));const addr=server.address();assert.ok(addr&&typeof addr!=='string');
 const post=async(route:string,body:unknown,status=200)=>{const res=await fetch('http://127.0.0.1:'+addr.port+'/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(res.status,status);return res.json() as Promise<any>};
 try{const h=await post('create',{}),a=await post('join',{code:h.code}),b=await post('join',{code:h.code});assert.notEqual(a.seat,b.seat);
 await post('spin-action',{...a,role:'controller',action:'claim',slot:0,seq:1,seat:b.seat});await post('spin-action',{...b,role:'controller',action:'claim',slot:1,seq:1});
 await post('spin-state',{...h,role:'host',roundId:7,armed:true,count:2,mode:'elemental',names:['Mama','Papa'],seats:[a.seat,b.seat],ready:[]});
 await post('spin-action',{...a,role:'controller',action:'launch',slot:0,seq:2,roundId:7,power:8,angle:-5});
 await post('spin-action',{...b,role:'controller',action:'launch',slot:1,seq:2,roundId:7,power:.75,angle:.2});
 const events=(await post('poll',{...h,role:'host',after:0})).events;assert.deepEqual(events.filter((v:any)=>v.type==='spin-action').map((v:any)=>[v.seat,v.slot,v.action]),[[a.seat,0,'claim'],[b.seat,1,'claim'],[a.seat,0,'launch'],[b.seat,1,'launch']]);assert.equal(events[3].power,1);assert.equal(events[3].angle,-35);assert.equal(events[3].roundId,7);
 await post('spin-state',{...a,role:'controller',count:4,armed:true},403);await post('spin-action',{...h,role:'host',action:'launch',slot:2},403);await post('spin-action',{...a,role:'controller',action:'launch',slot:9},403);
 await post('spin-state',{...h,role:'host',roundId:7,playing:true,count:2,mode:'elemental',seats:[a.seat,b.seat],ready:[0,1],players:[{id:0,charge:230,active:true,cost:40}]});
 const st=(await post('poll',{...b,role:'controller',after:0})).events.at(-1);assert.equal(st.type,'spin-state');assert.equal(st.roundId,7);assert.deepEqual(st.ready,[0,1]);assert.equal(st.players[0].charge,100);
 const named=(await post('poll',{...b,role:'controller',after:0})).events.find((v:any)=>v.type==='spin-state'&&v.armed);assert.deepEqual(named.names.slice(0,2),['Mama','Papa']);
 }finally{await new Promise<void>(resolve=>server.close(()=>resolve()))}
});
test('Spin Clash source packs both actual GLB models and imported Stage 4B quality checks',()=>{
 for(const name of ['Inferno_Fang_R01','Modular_Parts']){const file=readFileSync('assets/playverse/spin-clash/'+name+'.glb');assert.equal(file.subarray(0,4).toString(),'glTF');assert.equal(file.readUInt32LE(8),file.length)}
 for(const name of ['test','combat-test','vfx-test','quality-test']){const r=spawnSync(process.execPath,['apps/web/src/spin-clash/'+name+'.mjs'],{encoding:'utf8'});assert.equal(r.status,0,r.stdout+r.stderr)}
});
test('Spin Clash websocket relays both controller action and host state',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));server.on('upgrade',(req,socket,head)=>rooms.attach(req,socket,head));
 await new Promise<void>(r=>server.listen(0,'127.0.0.1',r));const addr=server.address();assert.ok(addr&&typeof addr!=='string');const origin='http://127.0.0.1:'+addr.port;
 const post=async(route:string,body:unknown)=>await (await fetch(origin+'/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})).json() as any;
 let h:WebSocket|undefined,p:WebSocket|undefined;
 const open=async(room:any,role:string)=>{const ws=new WebSocket(origin.replace('http','ws')+'/api/boardverse/motion/socket?code='+room.code+'&token='+room.token+'&role='+role);await new Promise<void>((r,j)=>{ws.addEventListener('open',()=>r(),{once:true});ws.addEventListener('error',j,{once:true})});return ws};
 const event=(ws:WebSocket,type:string)=>new Promise<any>((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('No '+type)),4000);const f=(e:MessageEvent)=>{const d=JSON.parse(String(e.data));if(d.type===type){clearTimeout(timeout);ws.removeEventListener('message',f);resolve(d)}};ws.addEventListener('message',f)});
 try{const host=await post('create',{}),phone=await post('join',{code:host.code});h=await open(host,'host');p=await open(phone,'controller');let got=event(h,'spin-action');p.send(JSON.stringify({type:'spin-action',slot:1,action:'launch',seq:1,power:.8,angle:.5,roundId:2}));assert.equal((await got).seat,phone.seat);got=event(p,'spin-state');h.send(JSON.stringify({type:'spin-state',stateSeq:2,roundId:2,count:2,armed:true,casting:false,seats:[null,phone.seat]}));const s=await got;assert.equal(s.stateSeq,2);assert.equal(s.armed,true);
 }finally{h?.close();p?.close();await new Promise<void>(r=>server.close(()=>r()))}
});
