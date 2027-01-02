import {randomBytes,randomInt} from 'node:crypto';
const token=()=>randomBytes(24).toString('hex');
const fail=(status,message)=>Object.assign(Error(message),{status});
const buttons=new Set(['up','down','left','right','a','b','x','y','l','r','menu','home']);
export class ConsoleRooms{
 rooms=new Map();
 handle(action,p,now=Date.now()){
  for(const [code,r] of this.rooms)if(now-r.seen>4*60*60*1000)this.rooms.delete(code);
  if(action==='create'){if(this.rooms.size>=500)throw fail(503,'Too many rooms');let code;do{code=String(randomInt(100000,1000000))}while(this.rooms.has(code));const r={code,token:token(),seen:now,seats:[],events:[],seq:0,route:'',title:'Playverse',game:'home'};this.rooms.set(code,r);return{code,token:r.token}}
  const r=this.rooms.get(String(p.code));if(!r)throw fail(404,'Room unavailable');
  if(action==='join'){const existing=r.seats.find(x=>x.token===p.token);if(existing){existing.seen=now;return{code:r.code,token:existing.token,seat:existing.seat}}const i=Array.from({length:4},(_,i)=>i).find(i=>!r.seats.some(x=>x.seat===i));if(i===undefined)throw fail(409,'Four controllers already paired');const s={seat:i,token:token(),seen:now,last:0};r.seats.push(s);return{code:r.code,token:s.token,seat:i}}
  const host=p.token===r.token,s=r.seats.find(s=>s.token===p.token);if(!host&&!s)throw fail(403,'Invalid controller');
  if(host)r.seen=now;else s.seen=now;
  if(action==='host'){if(!host)throw fail(403,'Display only');const route=typeof p.route==='string'&&/^\?(?:motion=\d{6}&game=[a-z-]+|classic=\d{6}|join=\d{6})$/.test(p.route)?p.route:'';r.route=route;r.title=String(p.title??'Playverse').slice(0,80);r.game=String(p.game??'home').slice(0,40);return{events:r.events.filter(e=>e.seq>(Number(p.after)||0)&&now-e.at<700),seats:r.seats.map(s=>({seat:s.seat,online:now-s.seen<2200}))}}
  if(action==='poll'){if(host)throw fail(403,'Controller only');return{route:r.route,title:r.title,game:r.game,seat:s.seat,online:now-r.seen<2200}}
  if(action==='input'){if(host||!buttons.has(p.button)||typeof p.down!=='boolean')throw fail(400,'Invalid input');if(s.seat!==0&&r.game!=='fighter')throw fail(403,'Host navigation only');s.last=now;r.events.push({seq:++r.seq,seat:s.seat,button:p.button,down:p.down,at:now});if(r.events.length>180)r.events.shift();return{ok:true}}
  if(action==='close'){if(!host)throw fail(403,'Display only');this.rooms.delete(r.code);return{ok:true}}
  throw fail(404,'Unknown action')
 }
 middleware(){return(req,res,next)=>{const m=/^\/api\/boardverse\/console\/([a-z]+)$/.exec(new URL(req.url,'http://localhost').pathname);if(!m)return next();if(req.method!=='POST'){res.writeHead(405);return res.end()}let raw='';req.on('data',c=>{raw+=c;if(raw.length>8192)req.destroy()});req.on('end',()=>{try{const data=this.handle(m[1],JSON.parse(raw));res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data))}catch(e){res.writeHead(e.status||400,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({error:e.message}))}})}}
}
