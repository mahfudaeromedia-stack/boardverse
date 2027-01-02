import {randomBytes,randomInt} from 'node:crypto';
const GAMES={congklak:[2],checkers:[2],domino:[2,3,4],labyrinth:[1],bekel:[1],gasing:[2],marbles:[1],engklek:[1],dam:[2],chess:[2],carrom:[2],tower:[2]};
const token=()=>randomBytes(24).toString('hex');
const fail=(message,status=400)=>{throw Object.assign(new Error(message),{status})};
const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data))};
const validId=x=>typeof x==='string'&&/^[a-zA-Z0-9_.:-]{1,64}$/.test(x);
const short=(x,n=100)=>typeof x==='string'?x.slice(0,n):'';
const online=(s,now)=>!!s&&now-s.last<7000;
function sanitizeView(v){
 if(!v||typeof v!=='object')return null;
 const fields=Array.isArray(v.fields)?v.fields.slice(0,4).flatMap(f=>validId(f.id)&&[f.min,f.max,f.step,f.value].every(Number.isFinite)&&f.min<=f.value&&f.value<=f.max&&f.step>0&&f.max-f.min<=1000?[{id:f.id,label:short(f.label),min:f.min,max:f.max,step:f.step,value:f.value}]:[]):[];
 const buttons=Array.isArray(v.buttons)?v.buttons.slice(0,160).flatMap(b=>validId(b.id)?[{id:b.id,label:short(b.label),disabled:b.disabled===true,selected:b.selected===true,tone:['light','dark','accent'].includes(b.tone)?b.tone:undefined}]:[]):[];
 return {message:short(v.message,160),columns:Number.isInteger(v.columns)?Math.min(8,Math.max(1,v.columns)):2,buttons,fields};
}
export class ClassicRooms{
 constructor(clock=Date.now){this.clock=clock;this.rooms=new Map()}
 clean(){const now=this.clock();for(const [c,r] of this.rooms)if(now-r.hostLast>30*60*1000)this.rooms.delete(c)}
 get(code){this.clean();const r=this.rooms.get(String(code));if(!r)fail('Room expired or not found',404);return r}
 create(data){this.clean();if(this.rooms.size>=100)fail('Server full',503);const count=data.names?.length;if(!GAMES[data.game]?.includes(count))fail('Invalid game or player count');let code;do{code=String(randomInt(100000,1000000))}while(this.rooms.has(code));const r={code,game:data.game,names:data.names.map((n,i)=>short(n,20).trim()||'Player '+(i+1)),host:token(),hostLast:this.clock(),slots:Array(count).fill(null),started:false,revision:0,views:Array(count).fill(null),pending:null,seq:0};this.rooms.set(code,r);return {code,token:r.host}}
 info(r){return {game:r.game,names:r.names,connected:r.slots.map(s=>online(s,this.clock())),started:r.started,hostOnline:this.clock()-r.hostLast<7000}}
 handle(route,d){
  if(route==='create')return this.create(d);
  const r=this.get(d.code),now=this.clock();
  if(route==='info')return this.info(r);
  if(route==='join'){const i=d.seat;if(!Number.isInteger(i)||i<0||i>=r.slots.length)fail('Invalid player');const existing=r.slots[i];if(existing&&existing.token===d.token){existing.last=now;return {code:r.code,token:existing.token,seat:i}}if(online(existing,now))fail('Player already connected',409);const t=token();r.slots[i]={token:t,last:now};return {code:r.code,token:t,seat:i}}
  const host=typeof d.token==='string'&&d.token===r.host;
  if(host){
   r.hostLast=now;
   if(route==='close'){this.rooms.delete(r.code);return {ok:true}}
   if(route==='start'){if(!r.slots.every(s=>online(s,now)))fail('Connect every player first',409);r.started=true;return {ok:true}}
   if(route==='sync'){
    if(d.ack===r.pending?.id)r.pending=null;
    if(Number.isSafeInteger(d.revision)&&d.revision>=r.revision&&Array.isArray(d.views)&&d.views.length===r.names.length){r.revision=d.revision;r.views=d.views.map(sanitizeView)}
    if(r.pending&&now-r.pending.time>4000)r.pending=null;
    return {...this.info(r),pending:r.pending};
   }
   fail('Host route not allowed',403)
  }
  const seat=r.slots.findIndex(s=>s&&s.token===d.token);if(seat<0)fail('Invalid controller',403);
  r.slots[seat].last=now;
  if(route==='leave'){r.slots[seat]=null;if(r.pending?.seat===seat)r.pending=null;return {ok:true}}
  if(route==='poll')return {...this.info(r),seat,revision:r.revision,view:r.started?r.views[seat]:null,pending:r.pending?.seat===seat};
  if(route==='action'){
   if(!r.started||now-r.hostLast>=7000||d.revision!==r.revision||r.pending)fail('Wait for the current move or refresh',409);
   const view=r.views[seat],b=view?.buttons.find(b=>b.id===d.action&&!b.disabled);if(!b)fail('Action is not available to this player',403);
   const values={};for(const f of view.fields){const value=d.values?.[f.id];if(!Number.isFinite(value)||value<f.min-1e-8||value>f.max+1e-8)fail('Invalid control value');values[f.id]=Math.max(f.min,Math.min(f.max,value))}
   r.pending={id:++r.seq,seat,revision:r.revision,action:b.id,values,time:now};return {ok:true}
  }
  fail('Route not allowed',403)
 }
 middleware(){return async(req,res,next)=>{const prefix='/api/boardverse/classic/',path=(req.url||'').split('?')[0];if(!path.startsWith(prefix))return next();try{
  if(req.method!=='POST')return json(res,405,{error:'Method not allowed'});
  if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host&&new URL(req.headers.origin).host!==req.headers['x-forwarded-host'])return json(res,403,{error:'Origin mismatch'});
  let body='';for await(const chunk of req){body+=chunk;if(body.length>90000)fail('Request too large',413)}
  return json(res,200,this.handle(path.slice(prefix.length),JSON.parse(body||'{}')));
 }catch(e){return json(res,e.status??400,{error:e.status?e.message:'Invalid request'})}}}
}
