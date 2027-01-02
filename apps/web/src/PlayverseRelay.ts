import {useEffect,useRef,useState} from 'react';
export type Room={code:string;token:string;seat?:string};
export async function roomApi<R>(route:string,payload:unknown):Promise<R>{
 const response=await fetch('/api/boardverse/motion/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(4500)});
 if(!response.headers.get('content-type')?.includes('application/json'))throw Error('Motion server unavailable. Use the Node server / Codespaces URL, not a static-only deployment.');
 const data=await response.json();if(!response.ok)throw Error(data.error??'Connection failed');return data
}
const urlFor=(room:Room,role:string)=>{const u=new URL('/api/boardverse/motion/socket',location.href);u.protocol=location.protocol==='https:'?'wss:':'ws:';u.searchParams.set('code',room.code);u.searchParams.set('token',room.token);u.searchParams.set('role',role);return u.href};
export function useMotionRelay(role:'host'|'controller',enabled:boolean,code:string,onEvent:(data:any)=>void){
 const [room,setRoom]=useState<Room|null>(null),[online,setOnline]=useState(false),[status,setStatus]=useState('Not connected');
 const ref=useRef<{room:Room;ws:WebSocket|null;polling:boolean;alive:boolean;sendBusy:boolean;queued:any[]}|null>(null),cb=useRef(onEvent);cb.current=onEvent;
 useEffect(()=>{if(!enabled)return;let alive=true,timer=0,after=0,lastEvent=0;setOnline(false);setRoom(null);setStatus('Connecting…');
 const receive=(data:any)=>{if(typeof data.id==='number'){if(data.id<=lastEvent)return;lastEvent=data.id;after=Math.max(after,data.id)}cb.current(data)};
 void roomApi<Room>(role==='host'?'create':'join',role==='host'?{}:{code}).then(r=>{
  if(!alive){void roomApi(role==='host'?'close':'leave',{...r,role}).catch(()=>{});return}
  setRoom(r);const state={room:r,ws:null as WebSocket|null,polling:false,alive:true,sendBusy:false,queued:[] as any[]};ref.current=state;
  const poll=()=>{if(!alive||state.polling)return;state.polling=true;setStatus('Connected via relay');const loop=async()=>{if(!alive)return;try{const d=await roomApi<{online:number;events:any[]}>('poll',{...r,role,after});if(!alive)return;setOnline(role==='host'?d.online>0:true);for(const event of d.events){after=Math.max(after,event.id??0);receive(event)}timer=window.setTimeout(loop,55)}catch{if(alive){setOnline(false);setStatus('Reconnecting…');timer=window.setTimeout(loop,350)}}};void loop()};
  try{const ws=new WebSocket(urlFor(r,role));state.ws=ws;ws.onopen=()=>{if(!alive)return;setStatus('Connected');if(role==='controller')setOnline(true)};ws.onmessage=e=>{if(!alive)return;try{const d=JSON.parse(e.data);if(d.type==='controller'&&role==='host')setOnline(d.online>0);receive(d)}catch{}};ws.onclose=()=>{if(alive){setOnline(false);poll()}};ws.onerror=poll}catch{poll()}
 }).catch(e=>{if(alive)setStatus(e instanceof Error?e.message:'Connection failed')});
 return()=>{alive=false;window.clearTimeout(timer);const state=ref.current;if(state){state.alive=false;state.ws?.close();void roomApi(role==='host'?'close':'leave',{...state.room,role}).catch(()=>{});ref.current=null}setRoom(null);setOnline(false)}
 },[role,enabled,code]);
 const send=(value:any)=>{
  const s=ref.current;if(!s||!s.alive)return;
  if(s.ws?.readyState===WebSocket.OPEN&&!s.polling){s.ws.send(JSON.stringify(value));return}
  if(value.type==='spin-action'){
   // Preserve launcher and skill edges on HTTP fallback; heartbeats are coalesced.
   if(value.action==='steer')s.queued=s.queued.filter(e=>e.action!=='steer');
   if(s.queued.length>=12)s.queued=s.queued.filter(e=>e.action!=='heartbeat'&&e.action!=='steer').slice(-10);
   if(value.action==='heartbeat'&&s.queued.some(e=>e.action==='heartbeat'))return;
   s.queued.push(value);if(s.sendBusy)return;
   const pump=()=>{if(!s.alive||!s.queued.length){s.sendBusy=false;return}const v=s.queued.shift();s.sendBusy=true;void roomApi('spin-action',{...s.room,role,...v}).catch(()=>{}).finally(pump)};pump();return;
  }
  if(value.type==='motion'){
   // Do not discard a gesture edge because one polling transport request is still in flight.
   // Continuous samples may be coalesced; keep a bounded FIFO of directional events.
   value={...value,queuedAt:performance.now()};
   if(s.sendBusy){s.queued=s.queued.filter(e=>performance.now()-e.queuedAt<220);if(value.direction||value.slash){if(s.queued.length>=8)s.queued.shift();s.queued.push(value)}else{const last=s.queued.at(-1);if(last&&!last.direction&&!last.slash)s.queued[s.queued.length-1]=value;else if(s.queued.length<8)s.queued.push(value)}return}
   const pump=(v:any)=>{if(!s.alive)return;s.sendBusy=true;void roomApi('motion',{...s.room,role,...v}).catch(()=>{}).finally(()=>{s.sendBusy=false;s.queued=s.queued.filter(e=>performance.now()-e.queuedAt<220);const next=s.queued.shift();if(next)pump(next)})};pump(value);return
  }
  void roomApi(value.type,{...s.room,role,...value}).catch(()=>{})
 };
 return {room,online,status,send};
}
