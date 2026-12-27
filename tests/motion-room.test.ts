import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import {MotionRooms} from '../server/motion-rooms.mjs';

test('motion QR room joins over WebSocket and relays only direction input to its host',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));
 server.on('upgrade',(req,socket,head)=>{if(new URL(req.url??'','http://localhost').pathname==='/api/boardverse/motion/socket')rooms.attach(req,socket,head)});
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
 const address=server.address();assert.ok(address&&typeof address!=='string');const origin='http://127.0.0.1:'+address.port;
 const post=async<T,>(path:string,body:unknown)=>{const response=await fetch(origin+'/api/boardverse/motion/'+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(response.status,200);return await response.json() as T};
 const open=(room:{code:string;token:string},role:'host'|'controller')=>new WebSocket('ws://127.0.0.1:'+address.port+'/api/boardverse/motion/socket?code='+room.code+'&token='+room.token+'&role='+role);
 const waitForMessage=(socket:WebSocket,match:(value:any)=>boolean)=>new Promise<any>((resolve,reject)=>{const timeout=setTimeout(()=>reject(new Error('Timed out waiting for motion room message')),1500);const onMessage=(event:MessageEvent)=>{const value=JSON.parse(String(event.data));if(match(value)){clearTimeout(timeout);socket.removeEventListener('message',onMessage);resolve(value)}};socket.addEventListener('message',onMessage)});
 const opened=(socket:WebSocket)=>new Promise<void>((resolve,reject)=>{socket.addEventListener('open',()=>resolve(),{once:true});socket.addEventListener('error',()=>reject(new Error('WebSocket did not open')),{once:true})});
 let host:WebSocket|undefined,controller:WebSocket|undefined;
 try{
  const room=await post<{code:string;token:string}>('create',{});
  const joined=await post<{code:string;token:string}>('join',{code:room.code});
  host=open(room,'host');await opened(host);
  const controllerState=waitForMessage(host,v=>v.type==='controller'&&v.online===1);
  controller=open(joined,'controller');await opened(controller);await controllerState;
  const motion=waitForMessage(host,v=>v.type==='motion');
  controller.send(JSON.stringify({type:'motion',seq:7,x:1,y:0,z:0,speed:.8,direction:'right',slash:true,pitch:64,seat:'spoofed'}));
  const event=await motion;assert.equal(event.direction,'right');assert.equal(event.seq,7);assert.equal(event.x,1);assert.equal(event.slash,true);assert.equal(event.pitch,64);assert.equal(event.seat,'phone-1');
  const cue=waitForMessage(controller,v=>v.type==='cue');host.send(JSON.stringify({type:'cue',mode:'saber',level:4,direction:'left',holdBeats:6,instrument:'Kendang',beat:14}));
  const cueEvent=await cue;assert.deepEqual(cueEvent,{type:'cue',mode:'saber',level:4,direction:'left',holdBeats:6,instrument:'Kendang',beat:14,id:2});
  const badCue=waitForMessage(controller,v=>v.type==='cue');host.send(JSON.stringify({type:'cue',mode:'invalid',direction:'bad',holdBeats:20,instrument:'x'.repeat(100),beat:9999}));
  const bounded=await badCue;assert.equal(bounded.mode,'rhythm');assert.equal(bounded.direction,'up');assert.equal(bounded.holdBeats,0);assert.equal(bounded.instrument.length,40);assert.equal(bounded.beat,1000);
  const closed=await post<{ok:boolean}>('close',{...room,role:'host'});assert.equal(closed.ok,true);
 }finally{host?.close();controller?.close();await new Promise<void>(resolve=>server.close(()=>resolve()))}
});

test('motion phone and host have an authenticated HTTP relay fallback when WebSocket is unavailable',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));const address=server.address();assert.ok(address&&typeof address!=='string');const origin='http://127.0.0.1:'+address.port;
 const post=async<T,>(route:string,body:unknown)=>{const response=await fetch(origin+'/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(response.status,200);return await response.json() as T};
 try{const host=await post<{code:string;token:string}>('create',{}),controller=await post<{code:string;token:string}>('join',{code:host.code});const sent=await post<{ok:boolean}>('motion',{...controller,role:'controller',type:'motion',seq:3,direction:'up',x:0,y:1,speed:.8,slash:false});assert.equal(sent.ok,true);const hostPoll=await post<{online:number;events:Array<any>}>('poll',{...host,role:'host',after:0});assert.equal(hostPoll.online,1);assert.equal(hostPoll.events[0].direction,'up');await post('cue',{...host,role:'host',type:'cue',mode:'saber',level:2,direction:'left',holdBeats:2});const phonePoll=await post<{events:Array<any>}>('poll',{...controller,role:'controller',after:1});assert.equal(phonePoll.events[0].type,'cue');assert.equal(phonePoll.events[0].holdBeats,2);assert.equal((await post<{events:Array<any>}>('poll',{...controller,role:'controller',after:1})).events.length,1)}finally{await new Promise<void>(resolve=>server.close(()=>resolve()))}
});

test('multi-phone Angklung relay assigns independent server seats and permits only the eight pitches',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));
 const address=server.address();assert.ok(address&&typeof address!=='string');const origin='http://127.0.0.1:'+address.port;
 const post=async(route:string,body:unknown)=>{const res=await fetch(origin+'/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(res.status,200);return res.json() as Promise<any>};
 try{const host=await post('create',{}),a=await post('join',{code:host.code}),b=await post('join',{code:host.code});
  await post('motion',{...a,role:'controller',pitch:60,seat:'fake',direction:'left',speed:1});
  await post('motion',{...b,role:'controller',pitch:72,seat:'fake',direction:'right',speed:1});
  await post('motion',{...a,role:'controller',pitch:61,direction:'left',speed:1});
  const result=await post('poll',{...host,role:'host',after:0});
  assert.deepEqual(result.events.map((e:any)=>[e.seat,e.pitch]),[['phone-1',60],['phone-2',72],['phone-1',null]]);
 }finally{await new Promise<void>(resolve=>server.close(()=>resolve()))}
});


test('sports phone press, heartbeat and release retain separate authenticated gesture edges',async()=>{
 const rooms=new MotionRooms(),api=rooms.middleware(),server=http.createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));
 await new Promise<void>(resolve=>server.listen(0,'127.0.0.1',resolve));const addr=server.address();assert.ok(addr&&typeof addr!=='string');
 const post=async(route:string,body:unknown)=>{const res=await fetch('http://127.0.0.1:'+addr.port+'/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(res.status,200);return res.json() as Promise<any>};
 try{const host=await post('create',{}),phone=await post('join',{code:host.code});
  for(const [seq,direction,held] of [[1,'tap','tap'],[2,null,'tap'],[3,'tap',null]])await post('motion',{...phone,role:'controller',seq,direction,held,x:.3,y:-.4,valid:true});
  const data=await post('poll',{...host,role:'host',after:0});assert.deepEqual(data.events.map((e:any)=>[e.seq,e.direction,e.held,e.seat]),[[1,'tap','tap','phone-1'],[2,null,'tap','phone-1'],[3,'tap',null,'phone-1']]);
 }finally{await new Promise<void>(resolve=>server.close(()=>resolve()))}
});
