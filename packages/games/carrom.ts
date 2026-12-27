import {PHYSICS_STEP} from './heritage-games';
import type {Side} from './strategy-games';
export type CarromDisc={id:number;color:'white'|'black'|'queen'|'striker';x:number;y:number;vx:number;vy:number;r:number;angle:number;out:boolean};
export type CarromState={discs:CarromDisc[];turn:Side;phase:'aim'|'rolling'|'done';elapsed:number;shots:number;winner:Side|null;queen:Side|null;pending:Side|null;before:number[];message:string};
const make=(id:number,color:CarromDisc['color'],x:number,y:number,r=.075):CarromDisc=>({id,color,x,y,vx:0,vy:0,r,angle:0,out:false});
const coinColor=(seat:Side)=>seat===0?'white':'black';
const baseline=(seat:Side)=>seat===0?.73:-.73;
export function newCarrom():CarromState{
 const coords=[[0,0]];for(let ring=1;ring<=2;ring++)for(let i=0;i<6;i++)for(let k=0;k<ring;k++){const a=i*Math.PI/3,b=(i+1)*Math.PI/3,spacing=.157;coords.push([spacing*((ring-k)*Math.cos(a)+k*Math.cos(b)),spacing*((ring-k)*Math.sin(a)+k*Math.sin(b))])}
 const discs=[make(0,'striker',0,baseline(0),.092),...coords.map(([x,y],i)=>make(i+1,i===0?'queen':i%2===1?'white':'black',x,y))];
 return{discs,turn:0,phase:'aim',elapsed:0,shots:0,winner:null,queen:null,pending:null,before:[],message:'White starts'}
}
export const carromCount=(s:CarromState,side:Side)=>s.discs.filter(b=>b.color===coinColor(side)&&b.out).length;
export function carromAim(s:CarromState,x:number):CarromState{
 if(s.phase!=='aim'||!Number.isFinite(x)||Math.abs(x)>.65||s.discs.some(b=>b.id!==0&&!b.out&&Math.hypot(b.x-x,b.y-baseline(s.turn))<b.r+.092+.005))return s;
 return{...s,discs:s.discs.map(b=>b.id===0?make(0,'striker',x,baseline(s.turn),.092):b)}
}
export function carromLaunch(s:CarromState,angle:number,power:number):CarromState{
 if(s.phase!=='aim'||!Number.isFinite(angle)||!Number.isFinite(power)||Math.abs(angle)>85||power<.15||power>1)return s;
 const a=angle*Math.PI/180;
 return{...s,phase:'rolling',shots:s.shots+1,elapsed:0,before:s.discs.filter(b=>b.out).map(b=>b.id),discs:s.discs.map(b=>b.id===0?{...b,vx:Math.sin(a)*power*4.5,vy:(s.turn===0?-1:1)*Math.cos(a)*power*4.5}:b),message:'Coins rolling'}
}
export const POCKETS=[[-.86,-.86],[.86,-.86],[-.86,.86],[.86,.86]] as const;
export function carromPhysics(input:CarromDisc[]):CarromDisc[]{
 const dt=PHYSICS_STEP,d=input.map(b=>({...b}));
 const pocket=(b:CarromDisc)=>POCKETS.some(([x,y])=>Math.hypot(b.x-x,b.y-y)<.131);
 for(const b of d){if(b.out)continue;b.x+=b.vx*dt;b.y+=b.vy*dt;b.angle+=Math.hypot(b.vx,b.vy)/b.r*dt;b.vx*=Math.exp(-1.03*dt);b.vy*=Math.exp(-1.03*dt);
  if(pocket(b)){b.out=true;b.vx=b.vy=0;continue}
  const limit=1-b.r;
  if(Math.abs(b.x)>limit){const sign=Math.sign(b.x);b.x=sign*limit;if(sign*b.vx>0)b.vx*=-.78}
  if(Math.abs(b.y)>limit){const sign=Math.sign(b.y);b.y=sign*limit;if(sign*b.vy>0)b.vy*=-.78}
 }
 for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){
  const a=d[i],b=d[j];if(a.out||b.out)continue;let dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);const min=a.r+b.r;if(len>=min)continue;
  if(len<1e-8){dx=1e-8;dy=0;len=1e-8}const nx=dx/len,ny=dy/len,correction=(min-len+.00001)/2;
  a.x-=nx*correction;a.y-=ny*correction;b.x+=nx*correction;b.y+=ny*correction;
  const speed=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(speed<0){const impulse=-.94*speed;a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny}
 }
 for(const b of d)if(!b.out){if(pocket(b)){b.out=true;b.vx=b.vy=0}else{const l=1-b.r;b.x=Math.max(-l,Math.min(l,b.x));b.y=Math.max(-l,Math.min(l,b.y))}}
 return d
}
function respot(d:CarromDisc[],id:number):void{
 const b=d.find(b=>b.id===id);if(!b)return;
 const spot=[[0,0],...Array.from({length:6},(_,r)=>Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6)*(.17+r*.17),Math.sin(i*Math.PI/6)*(.17+r*.17)])).flat()].find(([x,y])=>Math.max(Math.abs(x),Math.abs(y))<.7&&d.every(c=>c.id===id||c.out||Math.hypot(c.x-x,c.y-y)>c.r+b.r+.006));
 if(spot)Object.assign(b,make(id,b.color,spot[0],spot[1],b.r))
}
export function settleCarrom(s:CarromState):CarromState{
 if(s.phase!=='rolling')return s;
 const discs=s.discs.map(b=>({...b,vx:0,vy:0})),side=s.turn,foul=discs[0].out,own=discs.filter(b=>b.color===coinColor(side)&&b.out&&!s.before.includes(b.id)),queenNow=discs.some(b=>b.color==='queen'&&b.out&&!s.before.includes(b.id));
 let queen=s.queen,pending=s.pending,turn:Side=side,message='Pocket your color to keep the turn';
 if(foul){const penalty=discs.find(b=>b.color===coinColor(side)&&b.out);if(penalty)respot(discs,penalty.id);if(queenNow||pending===side){respot(discs,1);pending=null}turn=side===0?1:0;message='Striker foul — return one coin'}
 else if(pending===side){
  if(own.length){queen=side;pending=null;message='Queen covered'}else{respot(discs,1);pending=null;message='Queen returned';turn=side===0?1:0}
 }else if(queenNow){if(own.length){queen=side;message='Queen covered'}else{pending=side;message='Cover the queen on the next shot'}}
 else if(!own.length){turn=side===0?1:0;message='Next player'}else message='Good shot — play again';
 // Family rule: clear your nine coins; queen is a separately recorded bonus.
 // If the queen is pending when a player has no coins left, return her before ending.
 if(pending!==null&&discs.filter(b=>b.color===coinColor(pending!)&&b.out).length===9){respot(discs,1);pending=null}
 const white=discs.filter(b=>b.color==='white'&&b.out).length,black=discs.filter(b=>b.color==='black'&&b.out).length;
 if(white===9||black===9)return{...s,discs,queen,pending,phase:'done',winner:white===9&&black===9?side:white===9?0:1,message:'Color cleared'};
 const y=baseline(turn),xs=[0,...Array.from({length:13},(_,i)=>(i%2?1:-1)*Math.ceil((i+1)/2)*.1)];
 const x=xs.find(x=>Math.abs(x)<=.65&&discs.every(b=>b.id===0||b.out||Math.hypot(b.x-x,b.y-y)>b.r+.1));
 // Rare fully occupied baseline: return the obstructing center coin(s) to free the striker.
 if(x===undefined)for(const b of discs)if(b.id&& !b.out&&Math.hypot(b.x,b.y-y)<b.r+.1)respot(discs,b.id);
 discs[0]=make(0,'striker',x??0,y,.092);
 return{...s,discs,queen,pending,turn,phase:'aim',elapsed:0,message}
}
export function carromStep(s:CarromState):CarromState{
 if(s.phase!=='rolling')return s;
 const discs=carromPhysics(s.discs),elapsed=s.elapsed+PHYSICS_STEP,next={...s,discs,elapsed};
 if(elapsed>=9||!discs.some(b=>!b.out&&Math.hypot(b.vx,b.vy)>.022))return settleCarrom(next);
 return next
}
