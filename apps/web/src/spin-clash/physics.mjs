// Fixed-step tabletop simulation in cm, seconds and grams.
// Planar contact solver with spin and approximate gyroscopic lean; not full 3D rigid-body dynamics.
import {R,ARENAS,gateAt,slope} from './arena.mjs';
import {outlines,assemble} from './components.mjs';
import {controlElemental,makeRules,initCombat,beginSkill,updateCombat,chargeHit,motionModifiers,contactModifiers,elementalContact,decideRound} from './combat.mjs';
export {R};
export const DT=1/240;
export const TYPES={
 attack:{mass:54,radius:4.45,inertia:500,traction:.85,spinDrag:.050,restitution:.68,lean:.16},
 defense:{mass:70,radius:4.45,inertia:650,traction:.55,spinDrag:.040,restitution:.38,lean:.11},
 stamina:{mass:58,radius:4.45,inertia:690,traction:.35,spinDrag:.026,restitution:.42,lean:.09},
 balance:{mass:61,radius:4.45,inertia:570,traction:.60,spinDrag:.038,restitution:.51,lean:.13}
};
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
const hypot=Math.hypot;
export function reach(theta,angle,ring="tri"){const OUTLINE=outlines[ring]||outlines.tri,n=OUTLINE.length,t=((angle+theta)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)*n/(2*Math.PI),i=Math.floor(t),j=(i+1)%n,f=t-i;return {radius:OUTLINE[i][0]*(1-f)+OUTLINE[j][0]*f,part:OUTLINE[f<.5?i:j][1]}}
// Convex support of the authored ring outline, plus a bounded allowance for lean.
const supportTables=Object.fromEntries(Object.entries(outlines).map(([key,pts])=>[key,Array.from({length:360},(_,i)=>Math.max(...pts.map(([r],j)=>r*Math.cos(j*2*Math.PI/pts.length-i*Math.PI/180))))]));
export function contactSupport(p,angle){
 const table=supportTables[p.ring]??supportTables.tri,t=((angle+p.theta)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)*180/Math.PI,i=Math.floor(t);
 const tilt=p.stopped?.72:Math.hypot(p.tiltX||0,p.tiltY||0);
 return Math.max(table[i],table[(i+1)%360])+Math.min(.95,1.4*Math.abs(Math.sin(tilt)))+.035;
}
export function isGate(angle,arena='knockout'){return gateAt(arena,angle)}
export function createMatch(configs,arena='gravity',options={}){
 if(!ARENAS[arena])throw Error('Unknown arena');
 if(configs.length<2||configs.length>4)throw Error('2–4 launchers required');
 const rules=makeRules(configs.length,options);
 return {arena,rules,time:0,done:false,resultLocked:false,resultTime:null,winner:null,winnerTeam:null,reason:null,events:[],count:0,contactTimes:{},kickTimes:{},players:configs.map((c,i)=>{
  const a=2*Math.PI*i/configs.length+.34,angle=a+Math.PI+(Number(c.angle)||0)*Math.PI/180,type=TYPES[c.type]?c.type:'attack',p=assemble({...c,type}),power=clamp(Number(c.power)||.65,.15,1);
  const player={id:i,type,...p,x:15*cos(a),y:15*sin(a),vx:(20+40*power)*(arena==="knockout"?.84:arena==="chaos"?.90:1)*cos(angle),vy:(20+40*power)*(arena==="knockout"?.84:arena==="chaos"?.90:1)*sin(angle),omega:(52+97*power)*(c.spin==="ccw"?1:c.spin==="cw"?-1:i%2?-1:1),theta:a,precession:a+Math.PI*.35,tiltX:0,tiltY:0,active:true,out:false,stopped:false,contacts:0,eliminatedAt:null};initCombat(player,c,rules);return player;
 })};
}
const cos=Math.cos,sin=Math.sin;
export function energy(p){return .5*p.mass*(p.vx*p.vx+p.vy*p.vy)+.5*p.inertia*p.omega*p.omega}
function event(s,e){s.count++;if(e.kind==='impact'){e.pose=s.players.map(p=>({id:p.id,x:p.x,y:p.y,theta:p.theta,tiltX:p.tiltX,tiltY:p.tiltY,active:p.active,out:p.out,stopped:p.stopped,omega:p.omega}));s.lastImpact={...e,time:s.time,seq:s.count}}s.events.push({...e,time:s.time,seq:s.count});if(s.events.length>192)s.events.shift()}
function eliminate(s,p,kind){p.active=false;p.eliminatedAt=s.time;p[kind]=true;event(s,{kind,id:p.id,x:p.x,y:p.y,strength:0})}
export function elementalControl(s,id,action,x,y){return controlElemental(s,id,action,x,y,e=>event(s,e))}
export function activateSkill(s,id,ultimate=false){return beginSkill(s,id,ultimate,e=>event(s,e))}
export function step(s,dt=DT){
 if(s.done)return;
 s.time+=dt;updateCombat(s,dt,e=>event(s,e));
 for(const p of s.players){
  if(!p.active)continue;
  const speed=hypot(p.vx,p.vy),r=hypot(p.x,p.y);
  // Concave bowl potential, friction and spin-driven tip drift. Spin-driven drift is a tuned approximation.
  const profile=ARENAS[s.arena],g=slope(s.arena,p.x,p.y),mod=motionModifiers(s,p);
  // Project gravity onto the height-field tangent; tip coupling is a tuned approximation.
  const grav=445/(1+g.x*g.x+g.z*g.z),ax=-grav*g.x,ay=-grav*g.z,drag=(.18+.32*p.traction)*profile.friction*mod.friction;
  p.vx+=(ax+mod.ax)*dt;p.vy+=(ay+mod.ay)*dt;
  const f=Math.max(0,1-drag*.72*dt-(speed>0?.8*dt/speed:0));p.vx*=f;p.vy*=f;
  // Slow precession of the tilted tip, not the very fast spin angle. It transfers
  // remaining spin energy into a moving contact patch; no homing or automatic boosts.
  const spinEnergy=.5*p.inertia*p.omega*p.omega;
  p.precession+=Math.sign(p.omega)*(1.1+.013*Math.abs(p.omega))*dt;
  const drive=mod.drive*(.30+p.traction*.70)*Math.min(94,Math.max(0,Math.abs(p.omega)-8)*.92)*(s.arena==="gravity"?1:s.arena==="cyclone"?1.15:.65);
  const dvx=cos(p.precession)*drive*dt,dvy=sin(p.precession)*drive*dt;
  const work=Math.max(0,.5*p.mass*((p.vx+dvx)**2+(p.vy+dvy)**2-p.vx*p.vx-p.vy*p.vy));
  const available=spinEnergy*.015;const scale=work*1.45>available&&work>0?available/(work*1.45):1;
  const before=.5*p.mass*(p.vx*p.vx+p.vy*p.vy);p.vx+=dvx*scale;p.vy+=dvy*scale;
  const debit=Math.max(0,.5*p.mass*(p.vx*p.vx+p.vy*p.vy)-before)*1.45;
  p.omega=Math.sign(p.omega)*Math.sqrt(Math.max(0,2*(spinEnergy-debit)/p.inertia));
  const sign=Math.sign(p.omega);p.omega=sign*Math.max(0,Math.abs(p.omega)*Math.exp(-p.spinDrag*.82*dt)-.28*dt);
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.theta=(p.theta+p.omega*dt)%(2*Math.PI);
  const lean=clamp(p.lean*(85/(Math.abs(p.omega)+25)),.035,.40);
  p.tiltX+=(clamp(-p.vy*.005+sin(s.time*5+p.id)*lean,-.42,.42)-p.tiltX)*Math.min(1,dt*8);
  p.tiltY+=(clamp(p.vx*.005+cos(s.time*5+p.id)*lean,-.42,.42)-p.tiltY)*Math.min(1,dt*8);
  if(Math.abs(p.omega)<5.5){p.omega=0;p.vx=0;p.vy=0;eliminate(s,p,'stopped')}
 }
 // Multiple solver passes resolve simultaneous contacts. Impulse applies only to approaching bodies.
 for(let pass=0;pass<5;pass++)for(let i=0;i<s.players.length;i++)for(let j=i+1;j<s.players.length;j++){
  const a=s.players[i],b=s.players[j];if(a.out||b.out||(!a.active&&!b.active))continue;
  const dx=b.x-a.x,dy=b.y-a.y,d=hypot(dx,dy);
  if(d>a.radius+b.radius+2.4)continue;
  const angle=Math.atan2(dy,dx),ra=reach(a.theta,angle,a.ring),rb=reach(b.theta,angle+Math.PI,b.ring),min=contactSupport(a,angle)+contactSupport(b,angle+Math.PI);
  if(d>=min)continue;
  const nx=d>1e-7?dx/d:1,ny=d>1e-7?dy/d:0,tx=-ny,ty=nx;
  const ia=a.active?1/a.mass:0,ib=b.active?1/b.mass:0,inv=ia+ib;
  const correction=Math.max(0,min-d-.002)*.92/inv;
  a.x-=nx*correction*ia;a.y-=ny*correction*ia;b.x+=nx*correction*ib;b.y+=ny*correction*ib;
  const rvx=b.vx-a.vx,rvy=b.vy-a.vy,normal=rvx*nx+rvy*ny;
  if(normal>1.5)continue;
  const cm=contactModifiers(s,a,b),e=clamp((a.restitution+b.restitution)/2+cm.restitution,0,.9);let J=Math.max(0,-(1+e)*normal/inv);
  const key=a.id+':'+b.id;
  // Arcade lobe strike proxy: rotating rims can deliver an extra separating
  // impulse when physically in contact. It is paid for from their spin reserves.
  // Pair cooldown prevents solver passes or compression chatter becoming new hits.
  let powered=0;
  const ea=.5*a.inertia*a.omega*a.omega,eb=.5*b.inertia*b.omega*b.omega;
  if(pass===0&&s.time-(s.kickTimes[key]??-10)>.32&&Math.min(Math.abs(a.omega),Math.abs(b.omega))>8){
   const separation=Math.max(0,normal+J*inv),reserve=(ea+eb)*.018*cm.strike,desired=Math.min(62,Math.max(15,Math.abs(a.omega+b.omega)*.08+(Math.abs(a.omega)+Math.abs(b.omega))*.27));
   const maxJ=(Math.sqrt(separation*separation+2*inv*reserve/1.65)-separation)/inv;
   const extra=Math.min(desired*cm.strike*(s.arena==="gravity"?1:s.arena==="cyclone"?.75:.24)/inv,maxJ);
   if(extra>0){const cost=(extra*separation+.5*extra*extra*inv)*1.65;
    const ratio=Math.max(0,1-cost/(ea+eb));
    a.omega*=Math.sqrt(ratio);b.omega*=Math.sqrt(ratio);J+=extra;powered=extra*inv;s.kickTimes[key]=s.time}
  }
  if(J<=0)continue;
  // Tangential slip at rims couples translational and rotational energy.
  const slip=rvx*tx+rvy*ty-b.omega*rb.radius-a.omega*ra.radius;
  const effective=inv+ra.radius*ra.radius/a.inertia+rb.radius*rb.radius/b.inertia;
  const jt=clamp(-slip/effective,-J*.095,J*.095);
  a.vx-=(J*nx+jt*tx)*ia;a.vy-=(J*ny+jt*ty)*ia;
  b.vx+=(J*nx+jt*tx)*ib;b.vy+=(J*ny+jt*ty)*ib;
  if(a.active)a.omega-=ra.radius*jt/a.inertia;if(b.active)b.omega-=rb.radius*jt/b.inertia;
  const loss=clamp(Math.abs(normal)/1500,0,.065);a.omega*=1-loss*cm.guardA;b.omega*=1-loss*cm.guardB;
  if(Math.abs(normal)+powered>7&&s.time-(s.contactTimes[key]??-10)>.31){a.contacts++;b.contacts++;if(a.active&&b.active)chargeHit(s,a,b,clamp((Math.abs(normal)+powered)/95,.08,1));s.contactTimes[key]=s.time;event(s,{kind:'impact',a:a.id,b:b.id,x:(a.x+nx*ra.radius+b.x-nx*rb.radius)/2,y:(a.y+ny*ra.radius+b.y-ny*rb.radius)/2,partA:ra.part,partB:rb.part,ax:a.x+nx*ra.radius,ay:a.y+ny*ra.radius,bx:b.x-nx*rb.radius,by:b.y-ny*rb.radius,nx,ny,strength:clamp((Math.abs(normal)+powered)/95,.08,1),powered:powered>0,elemental:cm.strike>1});if(a.active&&b.active)elementalContact(s,a,b,e=>event(s,e))}
 }
 for(const p of s.players){
  if(!p.active)continue;
  const r=hypot(p.x,p.y),nx=p.x/(r||1),ny=p.y/(r||1),angle=Math.atan2(p.y,p.x);
  if(isGate(angle,s.arena)){
   if(r>R+p.radius*.45){eliminate(s,p,'out');continue}
  }else if(r>R-p.radius){
   p.x=nx*(R-p.radius);p.y=ny*(R-p.radius);
   const v=p.vx*nx+p.vy*ny;
   if(v>0){p.vx-=(1+ARENAS[s.arena].wall)*v*nx;p.vy-=(1+ARENAS[s.arena].wall)*v*ny;p.omega*=1-clamp(v/280,.004,.09);if(v>2)event(s,{kind:'wall',id:p.id,x:p.x+nx*p.radius,y:p.y+ny*p.radius,nx:-nx,ny:-ny,strength:clamp(v/65,.04,1)})}
  }
 }
 // Final positional pass after wall clamping prevents visible interpenetration at the wall.
 for(let pass=0;pass<5;pass++)for(let i=0;i<s.players.length;i++)for(let j=i+1;j<s.players.length;j++){
  const a=s.players[i],b=s.players[j];if(a.out||b.out||(!a.active&&!b.active))continue;const dx=b.x-a.x,dy=b.y-a.y,d=hypot(dx,dy),angle=Math.atan2(dy,dx),nx=d>1e-7?dx/d:1,ny=d>1e-7?dy/d:0;
  const gap=contactSupport(a,angle)+contactSupport(b,angle+Math.PI)-d;if(gap<=.005)continue;
  const ia=a.active?1/a.mass:0,ib=b.active?1/b.mass:0,inv=ia+ib;
  a.x-=nx*gap*ia/inv;a.y-=ny*gap*ia/inv;b.x+=nx*gap*ib/inv;b.y+=ny*gap*ib/inv;
  for(const p of [a,b])if(p.active&&!isGate(Math.atan2(p.y,p.x),s.arena)){const r=hypot(p.x,p.y),limit=R-p.radius;if(r>limit){p.x*=limit/r;p.y*=limit/r}}
 }
 const alive=s.players.filter(p=>p.active);
 if(!s.resultLocked){const result=decideRound(s);if(result){Object.assign(s,result,{resultLocked:true,resultTime:s.time});event(s,{kind:'result',...result});}}
 if(alive.length===0||s.time>=240)s.done=true;
}
