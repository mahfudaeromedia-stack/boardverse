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
  controller.send(JSON.stringify({type:'motion',seq:7,x:1,y:0,z:0,speed:.8,direction:'right',slash:true}));
  const event=await motion;assert.equal(event.direction,'right');assert.equal(event.seq,7);assert.equal(event.x,1);assert.equal(event.slash,true);
  const cue=waitForMessage(controller,v=>v.type==='cue');host.send(JSON.stringify({type:'cue',mode:'saber',level:4,direction:'left',holdBeats:6,instrument:'Kendang',beat:14}));
  const cueEvent=await cue;assert.deepEqual(cueEvent,{type:'cue',mode:'saber',level:4,direction:'left',holdBeats:6,instrument:'Kendang',beat:14});
  const badCue=waitForMessage(controller,v=>v.type==='cue');host.send(JSON.stringify({type:'cue',mode:'invalid',direction:'bad',holdBeats:20,instrument:'x'.repeat(100),beat:9999}));
  const bounded=await badCue;assert.equal(bounded.mode,'rhythm');assert.equal(bounded.direction,'up');assert.equal(bounded.holdBeats,0);assert.equal(bounded.instrument.length,40);assert.equal(bounded.beat,1000);
  const closed=await post<{ok:boolean}>('close',{...room,role:'host'});assert.equal(closed.ok,true);
 }finally{host?.close();controller?.close();await new Promise<void>(resolve=>server.close(()=>resolve()))}
});
