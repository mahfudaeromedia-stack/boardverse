// Stage 04B — deterministic arcade combat layer. No rendering or network dependencies.
export const ELEMENTS=Object.freeze({
 inferno:{name:'Inferno',skill:'Flame Burst',guardian:'Flame Dragon',cost:40,duration:5,cooldown:10,color:0xff793b},
 tempest:{name:'Tempest',skill:'Cyclone Rush',guardian:'Storm Eagle',cost:35,duration:4,cooldown:9,color:0x53e3df},
 volt:{name:'Volt',skill:'Thunder Strike',guardian:'Thunder Panther',cost:45,duration:3,cooldown:11,color:0xb088ff},
 titan:{name:'Titan',skill:'Fortress Guard',guardian:'Earth Colossus',cost:30,duration:5,cooldown:10,color:0xffcc77},
 glacier:{name:'Glacier',skill:'Frost Field',guardian:'Frost Wolf',cost:40,duration:4,cooldown:10,color:0x85dfff},
 eclipse:{name:'Eclipse',skill:'Gravity Pull',guardian:'Void Serpent',cost:50,duration:3.5,cooldown:12,color:0xad7bff}
});
const clamp=(v,l,h)=>Math.min(h,Math.max(l,v));
export const remainingSpin=p=>p.active?clamp(Math.abs(p.omega)/p.initialOmega,0,1):0;
export function makeRules(n,options={}){
 const mode=options.mode==='elemental'?'elemental':'classic',team=options.format==='team';
 if(team&&n!==4)throw Error('Team battle requires four players');
 return {mode,format:team?'team':n===2?'duel':n===3?'triple':'royale',timeLimit:clamp(Number(options.timeLimit)||120,15,120)};
}
export function initCombat(p,c,rules){
 p.element=ELEMENTS[c.element]?c.element:'inferno';p.team=rules.format==='team'?p.id%2:p.id;p.initialOmega=Math.abs(p.omega);p.charge=0;p.cooldownUntil=0;p.skill=null;p.skillCount=0;p.reaction=null;p.hitCooldown={};
}
export function isOpponent(a,b){return a.team!==b.team}
export function skillActive(p,key){return p.active&&p.skill?.element===key?p.skill.power:0}
export function beginSkill(s,id,ultimate=false,emit=()=>{}){
 const p=s.players[id];if(!p||!p.active||s.done||s.resultLocked||s.rules.mode!=='elemental'||s.time<p.cooldownUntil||p.skill)return false;
 const def=ELEMENTS[p.element],cost=ultimate?100:def.cost;if(p.charge+1e-8<cost)return false;
 const power=ultimate?1.85:1;
 p.charge=clamp(p.charge-cost,0,100);p.cooldownUntil=s.time+def.cooldown*(ultimate?1.3:1);p.skill={element:p.element,power,ultimate,until:s.time+def.duration*(ultimate?1.25:1)};p.skillCount++;
 // Elemental energy is a deliberate arcade resource, not simulated mechanical spin.
 // Each cast produces a distinct bounded response immediately; no teleport or fake physical hit.
 const speed=Math.hypot(p.vx,p.vy),heading=speed>1e-6?Math.atan2(p.vy,p.vx):p.precession;
 if(p.element==='volt'||p.element==='tempest'){
  const boost=(p.element==='volt'?46:30)*power;
  p.vx+=Math.cos(heading)*boost;p.vy+=Math.sin(heading)*boost;
 }
 emit({kind:'skill',id:p.id,element:p.element,name:def.skill,guardian:def.guardian,ultimate,cost,x:p.x,y:p.y,strength:power,until:p.skill.until});
 const range={inferno:14,tempest:11,volt:0,titan:9,glacier:12,eclipse:16}[p.element];
 for(const q of s.players){
  if(!q.active||!isOpponent(p,q))continue;
  const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
  if(d>range*(ultimate?1.35:1)||d<1e-6)continue;
  const nx=dx/d,ny=dy/d,f=.45+.55*(1-d/(range*(ultimate?1.35:1))),guard=1-.45*skillActive(q,'titan');
  let kick=0,tx=0,loss=0,drag=1;
  switch(p.element){
   case 'inferno':kick=52;loss=.065;break;
   case 'tempest':kick=21;tx=28;loss=.025;break;
   case 'titan':kick=38;loss=.015;break;
   case 'glacier':drag=.45;loss=.075;break;
   case 'eclipse':kick=-37;loss=.025;break;
  }
  q.vx=q.vx*drag+(nx*kick-ny*tx)*f*power*guard;
  q.vy=q.vy*drag+(ny*kick+nx*tx)*f*power*guard;
  q.omega*=Math.max(.75,1-loss*f*power*guard);
  applyReaction(s,p,q,f*power,emit);
 }
 return true;
}
export function applyReaction(s,p,q,power,emit){
 if(s.rules.mode!=='elemental'||s.resultLocked||!p.active||!q.active||!isOpponent(p,q))return false;
 const kind=p.element,duration={inferno:.84,tempest:1.15,volt:.65,titan:.62,glacier:1.7,eclipse:1.3}[kind],dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1;
 q.reaction={kind,source:p.id,start:s.time,until:s.time+duration,power:clamp(power,.25,1.85),nx:dx/d,ny:dy/d};
 emit({kind:'skillHit',id:p.id,target:q.id,element:kind,x:q.x,y:q.y,sourceX:p.x,sourceY:p.y,strength:power,ultimate:!!p.skill?.ultimate,until:q.reaction.until});
 return true;
}
export function elementalContact(s,a,b,emit){
 if(s.rules.mode!=='elemental'||s.resultLocked||!isOpponent(a,b))return;
 for(const [p,q] of [[a,b],[b,a]]){if(!p.skill||!['inferno','volt','titan'].includes(p.element)||s.time<(p.hitCooldown[q.id]||0))continue;
  p.hitCooldown[q.id]=s.time+1.0;applyReaction(s,p,q,p.skill.power,emit);
  // Distinct follow-through on real contact. Energy accounted as an arcade skill, not another collision.
  const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy)||1,boost=(p.element==='volt'?21:p.element==='inferno'?27:17)*p.skill.power;
  q.vx+=dx/d*boost;q.vy+=dy/d*boost;q.omega*=1-.035*p.skill.power;
 }
}
export function reactionModifier(s,p,dt){
 const r=p.reaction;if(!r||!p.active||s.resultLocked)return;
 if(s.time>=r.until){p.reaction=null;return}
 const age=s.time-r.start,f= Math.max(0,1-age/(r.until-r.start)),q=s.players[r.source];
 const dx=q&&q.active?q.x-p.x:0,dy=q&&q.active?q.y-p.y:0,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,boost=r.power*f;
 switch(r.kind){
  case 'inferno':p.vx+=r.nx*35*boost*dt;p.vy+=r.ny*35*boost*dt;p.omega*=Math.exp(-.023*boost*dt);break;
  case 'tempest':p.vx+=(ux*14-uy*75)*boost*dt;p.vy+=(uy*14+ux*75)*boost*dt;break;
  case 'volt':p.vx+=r.nx*28*boost*dt;p.vy+=r.ny*28*boost*dt;p.omega*=Math.exp(-.08*boost*dt);break;
  case 'titan':p.vx+=r.nx*23*boost*dt;p.vy+=r.ny*23*boost*dt;break;
  case 'glacier':p.vx*=Math.exp(-1.8*boost*dt);p.vy*=Math.exp(-1.8*boost*dt);p.omega*=Math.exp(-.11*boost*dt);break;
  case 'eclipse':p.vx+=(ux*64-uy*17)*boost*dt;p.vy+=(uy*64+ux*17)*boost*dt;break;
 }
}
export function updateCombat(s,dt,emit){
 for(const p of s.players){
  if(p.reaction&&(!p.active||s.resultLocked||s.time>=p.reaction.until))p.reaction=null;
  if(p.skill&&(!p.active||s.time>=p.skill.until||s.resultLocked)){emit({kind:'skillEnd',id:p.id,element:p.skill.element});p.skill=null}
  if(s.rules.mode==='elemental'&&p.active&&!s.resultLocked)p.charge=clamp(p.charge+5.0*dt,0,100);
 }
 if(s.rules.mode!=='elemental'||s.resultLocked)return;
 for(const p of s.players)reactionModifier(s,p,dt);
 // Late-game near-field elemental pressure: explicitly arcade-only, finite and spin-funded.
 // Never counts as a physical hit; the next actual contact is still resolved by the original solver.
 const live=s.players.filter(p=>p.active);
 s.clashPressure??={};s.clashCooldown??={};
 for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){
  const a=live[i],b=live[j];if(!isOpponent(a,b))continue;
  const key=a.id+':'+b.id,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
  const near=d<a.radius+b.radius+1.6&&Math.max(Math.hypot(a.vx,a.vy),Math.hypot(b.vx,b.vy))<12&&Math.max(Math.abs(a.omega),Math.abs(b.omega))<65;
  s.clashPressure[key]=near?(s.clashPressure[key]||0)+dt:0;
  if(s.clashPressure[key]<.55||s.time<(s.clashCooldown[key]||0))continue;
  const nx=d>1e-6?dx/d:1,ny=d>1e-6?dy/d:0;
  const inv=1/a.mass+1/b.mass,available=.5*(a.inertia*a.omega*a.omega+b.inertia*b.omega*b.omega)*.065;
  const rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;const impulse=Math.min(37/inv,(Math.sqrt(rel*rel+2*available*inv)-rel)/inv),cost=Math.max(0,impulse*rel+.5*impulse*impulse*inv);
  const total=.5*(a.inertia*a.omega*a.omega+b.inertia*b.omega*b.omega);
  if(impulse<=0||total<=0)continue;
  const ratio=Math.sqrt(Math.max(0,1-cost/total));
  a.vx-=nx*impulse/a.mass;a.vy-=ny*impulse/a.mass;b.vx+=nx*impulse/b.mass;b.vy+=ny*impulse/b.mass;
  a.omega*=ratio*.985;b.omega*=ratio*.985;
  s.clashPressure[key]=0;s.clashCooldown[key]=s.time+2.1;
  emit({kind:'surge',a:a.id,b:b.id,element:a.element,x:(a.x+b.x)/2,y:(a.y+b.y)/2,strength:.85});
 }
}
export function chargeHit(s,a,b,strength){
 if(s.rules.mode!=='elemental'||s.resultLocked||!isOpponent(a,b))return;
 const gain=2+strength*3;a.charge=clamp(a.charge+gain,0,100);b.charge=clamp(b.charge+gain,0,100);
}
export function controlElemental(s,id,action,x=0,y=0,emit=()=>{}){
 const p=s.players[id];if(s.rules.mode!=='elemental'||s.done||s.resultLocked||!p?.active)return false;
 if(action==='steer'){if(!Number.isFinite(x)||!Number.isFinite(y))return false;const n=Math.max(1,Math.hypot(x,y));p.steer={x:x/n,y:y/n,until:s.time+.25};return true}
 if(action==='boost'&&p.charge>=25&&s.time>=(p.boostUntil??0)&&Math.abs(p.omega)<p.initialOmega*.98){p.charge-=25;p.boostUntil=s.time+2.5;p.omega=Math.sign(p.omega)*Math.min(p.initialOmega,Math.abs(p.omega)+p.initialOmega*.22);emit({kind:'boost',id,element:p.element,x:p.x,y:p.y,strength:.7});return true}
 return false;
}
export function motionModifiers(s,p){
 if(s.rules.mode!=='elemental'||s.resultLocked)return {drive:1,friction:1,ax:0,ay:0};
 let frost=0,ax=0,ay=0;if(p.steer&&s.time<p.steer.until){ax=82*p.steer.x;ay=82*p.steer.y;}
 for(const q of s.players){
  if(!q.active||!isOpponent(p,q))continue;
  const dx=q.x-p.x,dy=q.y-p.y,d=Math.hypot(dx,dy);
  if(d<12&&d>1e-5){frost=Math.max(frost,skillActive(q,'glacier')*(1-d/12));}
  if(d<15&&d>1e-5){const a=skillActive(q,'eclipse')*84*(1-d/15);ax+=a*dx/d;ay+=a*dy/d;}
 }
 const m=Math.hypot(ax,ay);if(m>95){ax*=95/m;ay*=95/m;}
 return {drive:1+1.35*skillActive(p,'tempest')+.35*skillActive(p,'volt'),friction:1+3.0*frost,ax,ay};
}
export function contactModifiers(s,a,b){
 if(s.rules.mode!=='elemental'||s.resultLocked||!isOpponent(a,b))return {strike:1,guardA:1,guardB:1,restitution:0};
 const attack=p=>Math.max(1.2*skillActive(p,'inferno'),.85*skillActive(p,'volt'));
 const ta=skillActive(a,'titan'),tb=skillActive(b,'titan');
 return {strike:1+Math.max(attack(a)*(1-.35*tb),attack(b)*(1-.35*ta)),guardA:Math.max(.42,1-.38*ta),guardB:Math.max(.42,1-.38*tb),restitution:-.12*Math.max(ta,tb)};
}
export function decideRound(s){
 const alive=s.players.filter(p=>p.active),groups=[...new Set(alive.map(p=>p.team))],timed=s.time>=s.rules.timeLimit;
 if(groups.length>1&&!timed)return null;
 if(groups.length===0)return {winner:null,winnerTeam:null,reason:'draw'};
 if(groups.length===1){
  const winner=alive.sort((a,b)=>remainingSpin(b)-remainingSpin(a)||a.id-b.id)[0];
  return {winner:winner.id,winnerTeam:winner.team,reason:s.rules.format==='triple'||s.rules.format==='royale'?'survivor':s.players.some(p=>p.out)?'knockout':'spin'};
 }
 const scores=groups.map(team=>({team,score:s.players.filter(p=>p.team===team).reduce((v,p)=>v+remainingSpin(p),0)})).sort((a,b)=>b.score-a.score);
 if(Math.abs(scores[0].score-scores[1].score)<.001)return {winner:null,winnerTeam:null,reason:'time'};
 const winner=alive.filter(p=>p.team===scores[0].team).sort((a,b)=>remainingSpin(b)-remainingSpin(a)||a.id-b.id)[0];
 return {winner:winner.id,winnerTeam:winner.team,reason:'time'};
}
export function createSeries(rules,rounds=1){
 if(![1,3,5].includes(rounds))throw Error('Unsupported series length');
 return {rules,rounds,target:(rounds+1)/2,played:0,scores:{},history:[],done:false,winnerTeam:null};
}
export function recordRound(series,s){
 if(!s.resultLocked||series.done||series.history.some(x=>x.match===s))return false;
 series.played++;const k=s.winnerTeam;if(k!==null)series.scores[k]=(series.scores[k]||0)+1;
 series.history.push({match:s,winnerTeam:k,reason:s.reason});
 // Quick can end drawn; drawn rounds in longer series do not award a win.
 if(series.rounds===1||(k!==null&&series.scores[k]>=series.target)){series.done=true;series.winnerTeam=k;}
 return true;
}
