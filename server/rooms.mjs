import {randomBytes,randomInt,timingSafeEqual} from 'node:crypto';
const token=()=>randomBytes(24).toString('hex');
const fail=(message,status=400)=>{const e=new Error(message);e.status=status;throw e};
const safeEq=(a,b)=>typeof a==='string'&&typeof b==='string'&&/^[a-f0-9]{48}$/.test(a)&&a.length===b.length&&timingSafeEqual(Buffer.from(a),Buffer.from(b));
const validAction=a=>{if(!a||typeof a!=='object')return false;switch(a.type){
case 'move':return Number.isInteger(a.piece)&&a.piece>=0&&a.piece<4;
case 'buy':return typeof a.accept==='boolean';
case 'ack':return a.keep===undefined||typeof a.keep==='boolean';
case 'access':return Number.isInteger(a.tile)&&a.tile>=0&&a.tile<40;
case 'jail':return ['pay','card'].includes(a.method);
case 'asset':return Number.isInteger(a.tile)&&a.tile>=0&&a.tile<40&&['build','sellBuilding','sell','mortgage','redeem'].includes(a.operation);
case 'bid':return Number.isSafeInteger(a.amount)&&a.amount>=0&&a.amount<=100000000;
case 'bankrupt':return true;
case 'redeemCard':return ['chance','fund'].includes(a.deck);
default:return false}};
const clone=v=>JSON.parse(JSON.stringify(v));
export class Rooms{
 rooms=new Map();
 constructor(now=()=>Date.now()){this.now=now}
 clean(){for(const [key,r] of this.rooms)if(this.now()-r.last>1000*60*60*6)this.rooms.delete(key)}
 create({mode,players}){this.clean();if(this.rooms.size>=100)fail('Server penuh',503);if(!['shared','personal'].includes(mode)||!Array.isArray(players)||players.length<2||players.length>6||players.some(p=>typeof p!=='string'||p.length>25))fail('Ruangan tidak valid');let code;do{code=String(randomInt(100000,1000000))}while(this.rooms.has(code));const host=token(),r={code,host,mode,players:[...players],clients:new Map(),snapshot:null,revision:0,queue:[],seq:0,last:this.now(),hostSeen:this.now()};this.rooms.set(code,r);return {code,token:host,mode}}
 get(code){this.clean();const r=this.rooms.get(String(code));if(!r)fail('Ruangan tidak ditemukan',404);return r}
 inspect(code){const r=this.get(code);return {code:r.code,mode:r.mode,players:r.players.map((name,id)=>({id,name,claimed:[...r.clients.values()].some(c=>c.seat===id)})),sharedTaken:[...r.clients.values()].some(c=>c.seat===-1)}}
 join({code,seat}){const r=this.get(code);if(r.mode==='shared')seat=-1;if(!Number.isInteger(seat)||r.mode==='personal'&&(seat<0||seat>=r.players.length)||[...r.clients.values()].some(c=>c.seat===seat))fail('Posisi sudah digunakan atau tidak valid',409);const key=token();r.clients.set(key,{seat,seen:this.now(),lastCommand:0});r.last=this.now();return {code:r.code,token:key,mode:r.mode,seat}}
 auth(r,key){if(safeEq(key,r.host))return {host:true};const c=r.clients.get(key);if(!c)fail('Akses ruangan tidak valid',403);c.seen=this.now();return c}
 poll({code,token:key,snapshot,after=0}){const r=this.get(code),c=this.auth(r,key);r.last=this.now();if(c.host){r.hostSeen=this.now();if(snapshot!==undefined){if(!snapshot||typeof snapshot!=='object'||!snapshot.state||snapshot.state.players?.length!==r.players.length)fail('Snapshot tidak valid');r.snapshot=clone(snapshot);r.revision++}r.queue=r.queue.filter(q=>q.id>after&&this.now()-q.time<10000);return {commands:r.queue,clients:[...r.clients.values()].map(x=>({seat:x.seat,online:this.now()-x.seen<5000})),revision:r.revision}}const seat=c.seat===-1?(r.snapshot?.receipt?.actor??(r.snapshot?.state?.phase==='auction'?r.snapshot.state.auction.bidder:r.snapshot?.state?.active??0)):c.seat;return {snapshot:after===r.revision?undefined:this.visible(r.snapshot,seat,c.seat===-1),revision:r.revision,seat,hostOnline:this.now()-r.hostSeen<5000}}
 visible(snapshot,seat,shared){if(!snapshot)return null;const s=clone(snapshot);for(const state of [s.state,s.visual].filter(Boolean)){delete state.decks;delete state.transactions;for(const p of state.players){if(p.id!==seat){delete p.wallet;delete p.held;}}if(state.active!==seat)delete state.card}if(s.receipt&&s.receipt.actor!==seat)delete s.receipt;return s}
 command({code,token:key,command}){const r=this.get(code),c=this.auth(r,key);if(c.host)fail('Controller diperlukan',403);if(!r.snapshot||this.now()-r.hostSeen>=5000)fail('Layar utama terputus',409);const s=r.snapshot,seat=c.seat===-1?(s.receipt?.actor??(s.state.phase==='auction'?s.state.auction.bidder:s.state.active)):c.seat;
  if(!command||!['shake','roll','action','payment'].includes(command.kind))fail('Perintah tidak dikenal');
  if(command.kind==='shake'){if(command.epoch!==s.epoch||command.turn!==s.state.turn||command.phase!==s.state.phase||s.busy||!s.ready||s.state.phase!=='roll'||seat!==s.state.active||s.state.players[seat]?.bot||r.queue.some(q=>q.kind!=='shake'&&q.seat===seat))fail('Bukan giliran Anda',409);const power=Number(command.power);if(!Number.isFinite(power)||power<0||power>1)fail('Gerakan tidak valid');if(this.now()-c.lastCommand<100)return {ok:true};c.lastCommand=this.now();r.queue=r.queue.filter(q=>!(q.kind==='shake'&&q.seat===seat));}
  else if(command.kind==='payment'){if(!s.receipt||seat!==s.receipt.actor||command.id!==s.receipt.id||!Array.isArray(command.notes)||command.notes.length!==7||command.notes.some((n,i)=>!Number.isSafeInteger(n)||n<0||n>(s.receipt.wallet[i]??0))||(s.receipt.debit&&command.notes.reduce((total,n,i)=>total+n*[500,100,50,20,10,5,1][i],0)<s.receipt.amount))fail('Pembayaran tidak valid',409)}
  else{if(s.busy||!s.ready||seat!==(s.state.phase==='auction'?s.state.auction.bidder:s.state.active)||s.state.players[seat]?.bot)fail('Bukan giliran Anda',409);if(command.kind==='roll'&&(s.state.phase!=='roll'||(command.method!==undefined&&!['tap','sensor','manual'].includes(command.method))))fail('Tidak dapat melempar',409);if(command.kind==='action'&&!validAction(command.action))fail('Aksi tidak valid');if(command.turn!==s.state.turn||command.phase!==s.state.phase||command.epoch!==s.epoch)fail('Giliran berubah, coba kembali',409);if(r.queue.some(q=>q.kind!=='shake'&&q.seat===seat))fail('Perintah sedang diproses',409)}
  if(command.kind==='payment'&&r.queue.some(q=>q.kind==='payment'&&q.seat===seat))fail('Pembayaran sedang diproses',409);if(r.queue.length>=60)fail('Antrean penuh',429);r.queue.push({...command,seat,id:++r.seq,time:this.now(),paymentId:command.kind==='payment'?command.id:undefined});return {ok:true}}
 disconnect({code,token:key,seat}){const r=this.get(code),c=this.auth(r,key);if(c.host){for(const [k,v] of r.clients)if(v.seat===seat)r.clients.delete(k);r.queue=r.queue.filter(q=>q.seat!==seat)}else{r.clients.delete(key);r.queue=r.queue.filter(q=>q.seat!==c.seat)}return {ok:true}}
 close({code,token:key}){const r=this.get(code);if(!safeEq(key,r.host))fail('Hanya host',403);this.rooms.delete(r.code);return {ok:true}}
}
export function roomMiddleware(rooms=new Rooms()){
 return async(req,res,next)=>{const path=(req.url??'').split('?')[0];if(!path.startsWith('/api/boardverse/'))return next();const send=(status,value)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value))};try{if(req.method!=='POST')return send(405,{error:'Method not allowed'});if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host&&new URL(req.headers.origin).host!==req.headers['x-forwarded-host'])return send(403,{error:'Origin mismatch'});let data='';for await(const chunk of req){data+=chunk;if(data.length>260000)fail('Payload terlalu besar',413)}const b=JSON.parse(data||'{}');const type=path.slice('/api/boardverse/'.length);if(!['create','inspect','join','poll','command','disconnect','close'].includes(type))return send(404,{error:'Endpoint tidak ditemukan'});send(200,type==='inspect'?rooms.inspect(b.code):rooms[type](b))}catch(e){send(e.status??400,{error:e.status?e.message:'Permintaan tidak valid'})}};
}
