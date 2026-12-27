// Original, local digital variants of four traditional physical games.
// Inputs and simulation remain independent of the browser and frame rate.
export type HeritageGame='bekel'|'gasing'|'marbles'|'engklek';
export const heritageNames:Record<HeritageGame,string>={bekel:'Bekel',gasing:'Gasing Battle',marbles:'Marble Arena',engklek:'Engklek'};
const clamp=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export const BEKEL_FLIGHT=1800,BEKEL_CATCH=1390;
export type BekelState={stage:number;remaining:number[];picked:number[];phase:'ready'|'air'|'won'|'lost';elapsed:number;strikes:number;score:number;message:string};
export const newBekel=():BekelState=>({stage:1,remaining:[0,1,2,3,4,5],picked:[],phase:'ready',elapsed:0,strikes:0,score:0,message:'Toss the ball'});
export const bekelQuota=(s:BekelState)=>Math.min(s.stage,s.remaining.length);
export function bekelToss(s:BekelState):BekelState{return s.phase==='ready'?{...s,phase:'air',elapsed:0,picked:[],message:'Collect the pieces, then catch'}:s}
function bekelMiss(s:BekelState,reason:string):BekelState{const strikes=s.strikes+1;return{...s,picked:[],elapsed:0,strikes,phase:strikes>=3?'lost':'ready',message:reason}}
export function bekelTick(s:BekelState,ms:number):BekelState{
 if(s.phase!=='air'||!Number.isFinite(ms)||ms<=0)return s;
 const elapsed=s.elapsed+ms;return elapsed>BEKEL_FLIGHT?bekelMiss(s,'Missed the catch'): {...s,elapsed}
}
export function bekelPick(s:BekelState,id:number):BekelState{
 if(s.phase!=='air'||s.elapsed>=BEKEL_CATCH||!s.remaining.includes(id)||s.picked.includes(id))return s;
 if(s.picked.length>=bekelQuota(s))return bekelMiss(s,'Too many pieces');
 return{...s,picked:[...s.picked,id]}
}
export function bekelCatch(s:BekelState):BekelState{
 if(s.phase!=='air')return s;
 if(s.elapsed<BEKEL_CATCH||s.picked.length!==bekelQuota(s))return bekelMiss(s,s.elapsed<BEKEL_CATCH?'Caught too early':'Incorrect group');
 const remaining=s.remaining.filter(id=>!s.picked.includes(id)),score=s.score+10*s.picked.length;
 if(remaining.length)return{...s,remaining,picked:[],score,phase:'ready',elapsed:0,message:'Good catch!'};
 if(s.stage===3)return{...s,remaining,picked:[],score,phase:'won',elapsed:0,message:'All three rounds cleared!'};
 return{...s,stage:s.stage+1,remaining:[0,1,2,3,4,5],picked:[],score,phase:'ready',elapsed:0,message:'Round '+(s.stage+1)+' — collect larger groups'};
}
export type Disc={id:number;x:number;y:number;vx:number;vy:number;r:number;spin:number;angle:number;out:boolean};
const radius=(d:Disc)=>Math.hypot(d.x,d.y);
const moving=(d:Disc)=>!d.out&&Math.hypot(d.vx,d.vy)>.018;
const makeDisc=(id:number,x:number,y:number,r:number):Disc=>({id,x,y,r,vx:0,vy:0,spin:0,angle:0,out:false});
export const PHYSICS_STEP=1/120;
// Fixed substeps and equal-mass circular contacts. Inactive discs never collide.
export function discStep(input:readonly Disc[],friction:number,restitution:number,spinDecay=0):Disc[]{
 const h=PHYSICS_STEP,d=input.map(b=>({...b}));
 for(const b of d){if(b.out)continue;b.x+=b.vx*h;b.y+=b.vy*h;b.vx*=Math.exp(-friction*h);b.vy*=Math.exp(-friction*h);b.angle+=(spinDecay?b.spin*9:Math.hypot(b.vx,b.vy)/b.r)*h;b.spin=Math.max(0,b.spin-spinDecay*h)}
 for(let i=0;i<d.length;i++)for(let j=i+1;j<d.length;j++){
  const a=d[i],b=d[j];if(a.out||b.out)continue;
  let dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),min=a.r+b.r;if(dist>=min)continue;
  if(dist<1e-8){dx=1;dy=0;dist=1e-8}
  const nx=dx/dist,ny=dy/dist,overlap=(min-dist)/2+.00001;
  a.x-=nx*overlap;a.y-=ny*overlap;b.x+=nx*overlap;b.y+=ny*overlap;
  const rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(rel>=0)continue;
  const impulse=-(1+restitution)*rel/2;a.vx-=impulse*nx;a.vy-=impulse*ny;b.vx+=impulse*nx;b.vy+=impulse*ny;
  if(spinDecay){a.spin=Math.max(0,a.spin-impulse*.65);b.spin=Math.max(0,b.spin-impulse*.65)}
 }
 for(const b of d)if(!b.out&&radius(b)>1+b.r*.25){b.out=true;b.vx=0;b.vy=0;b.spin=0}
 return d;
}
type Launch={angle:number;power:number};
const validLaunch=(l:Launch)=>Number.isFinite(l.angle)&&Number.isFinite(l.power)&&l.power>=.2&&l.power<=1;
export type GasingState={phase:'p1'|'p2'|'running'|'done';launch:Launch|null;discs:Disc[];elapsed:number;winner:number|null;reason:string};
export const newGasing=():GasingState=>({phase:'p1',launch:null,discs:[makeDisc(0,-.68,0,.115),makeDisc(1,.68,0,.115)],elapsed:0,winner:null,reason:''});
export function gasingLaunch(s:GasingState,l:Launch):GasingState{
 if(!validLaunch(l)||Math.abs(l.angle)>60)return s;
 if(s.phase==='p1')return {...s,phase:'p2',launch:{...l}};
 if(s.phase!=='p2'||!s.launch)return s;
 const discs=s.discs.map((b,i)=>{const v=i===0?s.launch!:l,a=v.angle*Math.PI/180,sign=i===0?1:-1;
 // Power controls both forward velocity and spin reserve; angle is relative to the opponent.
 return{...b,vx:sign*Math.cos(a)*v.power*1.55,vy:Math.sin(a)*v.power*1.55,spin:2+v.power*5}});
 return{...s,phase:'running',discs};
}
export function gasingStep(s:GasingState):GasingState{
 if(s.phase!=='running')return s;
 const discs=discStep(s.discs,.94,.75,.52),elapsed=s.elapsed+PHYSICS_STEP;
 const alive=discs.filter(b=>!b.out&&b.spin>.025);
 if(alive.length<2||elapsed>=15){const winner=alive.length===1?alive[0].id:alive.length===2&&Math.abs(alive[0].spin-alive[1].spin)>.05?(alive[0].spin>alive[1].spin?0:1):null;
 return{...s,phase:'done',discs,elapsed,winner,reason:winner===null?'Draw':discs[1-winner].out?'Ring out':'Last top spinning'}}
 return{...s,discs,elapsed}
}
export type MarbleState={phase:'aim'|'rolling'|'won'|'lost';discs:Disc[];shots:number;elapsed:number;score:number};
export const MARBLE_SHOTS=6;
export const newMarbles=():MarbleState=>({phase:'aim',discs:[makeDisc(0,0,.78,.086),...Array.from({length:6},(_,i)=>makeDisc(i+1,Math.cos(i*Math.PI/3)*.22,Math.sin(i*Math.PI/3)*.22,.073))],shots:0,elapsed:0,score:0});
export function marbleLaunch(s:MarbleState,l:Launch):MarbleState{
 if(s.phase!=='aim'||!validLaunch(l)||Math.abs(l.angle)>80)return s;
 const a=l.angle*Math.PI/180;
 return{...s,phase:'rolling',shots:s.shots+1,elapsed:0,discs:s.discs.map(b=>b.id===0?{...b,vx:Math.sin(a)*l.power*4.4,vy:-Math.cos(a)*l.power*4.4}:b)};
}
export function marbleStep(s:MarbleState):MarbleState{
 if(s.phase!=='rolling')return s;
 const discs=discStep(s.discs,.95,.91),elapsed=s.elapsed+PHYSICS_STEP,score=discs.filter(b=>b.id!==0&&b.out).length;
 if(score===6)return{...s,discs,elapsed,score,phase:'won'};
 if(elapsed>=8||!discs.some(moving)){
  if(s.shots>=MARBLE_SHOTS)return{...s,discs,elapsed,score,phase:'lost'};
  // Choose a free position on the launch baseline so resetting cannot overlap targets.
  const xs=[0,-.22,.22,-.44,.44,-.62,.62];
  const spot=[.68,.8,.56,.44].flatMap(y=>xs.map(x=>({x,y}))).find(({x,y})=>Math.hypot(x,y)<.91&&discs.every(b=>b.id===0||b.out||Math.hypot(b.x-x,b.y-y)>b.r+.09));
  const safe=spot?.x??0,y=spot?.y??.68;
  return{...s,discs:discs.map(b=>b.id===0?makeDisc(0,safe,y,b.r):{...b,vx:0,vy:0}),elapsed,score,phase:'aim'}
 }
 return{...s,discs,elapsed,score}
}
// Traditional hopscotch-inspired digital timing variant. Doubles are paired squares.
export const ENGKLEK_ROWS:readonly (readonly number[])[]=[[1],[2],[3,4],[5],[6,7],[8]];
export type EngklekState={round:number;phase:'throw'|'outbound'|'return'|'won'|'lost';elapsed:number;row:number;mistakes:number;score:number;message:string};
export const newEngklek=():EngklekState=>({round:1,phase:'throw',elapsed:0,row:0,mistakes:0,score:0,message:'Time the marker toss'});
export const engklekPower=(ms:number)=>1-Math.abs((ms%2000)/1000-1);
export const engklekTarget=(round:number)=>.20+(round-1)*.102;
export function engklekTick(s:EngklekState,ms:number):EngklekState{return s.phase==='throw'&&Number.isFinite(ms)&&ms>0?{...s,elapsed:(s.elapsed+ms)%2000}:s}
function engklekMiss(s:EngklekState,message:string):EngklekState{const mistakes=s.mistakes+1;return{...s,mistakes,phase:mistakes>=5?'lost':'throw',row:0,elapsed:0,message}}
export function engklekThrow(s:EngklekState):EngklekState{
 if(s.phase!=='throw')return s;
 if(Math.abs(engklekPower(s.elapsed)-engklekTarget(s.round))>.085)return engklekMiss(s,'Marker outside the target square');
 return{...s,phase:'outbound',row:0,message:'Hop over the marked square'};
}
export function engklekExpected(s:EngklekState):number[]{if(s.phase!=='outbound'&&s.phase!=='return')return[];return ENGKLEK_ROWS[s.row].filter(n=>n!==s.round)}
export function engklekHop(s:EngklekState,cells:readonly number[]):EngklekState{
 if(s.phase!=='outbound'&&s.phase!=='return')return s;
 const expected=engklekExpected(s);if(cells.length!==expected.length||expected.some(n=>!cells.includes(n)))return engklekMiss(s,'Wrong landing — retry the round');
 if(s.phase==='outbound')return s.row===ENGKLEK_ROWS.length-1?{...s,phase:'return',message:'Turn around and return'}:{...s,row:s.row+1};
 if(s.row>0)return{...s,row:s.row-1};
 const score=s.score+100;if(s.round===8)return{...s,score,phase:'won',message:'All eight squares cleared!'};
 return{...s,round:s.round+1,score,phase:'throw',row:0,elapsed:0,message:'Marker retrieved — next square'};
}
