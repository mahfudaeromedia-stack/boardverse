// Original motion-powered family sport challenges. Fixed steps; scores follow collisions.
export type SportGameId='strike'|'arrow'|'hoop'|'ocean';
export const sportNames:Record<SportGameId,string>={strike:'Strike Arena',arrow:'Arrow Quest',hoop:'Hoop Rush',ocean:'Ocean Catch'};
export const sportIds=Object.keys(sportNames) as SportGameId[];
export const isSport=(value:unknown):value is SportGameId=>typeof value==='string'&&sportIds.includes(value as SportGameId);
export const SPORT_DT=1/120;
const clamp=(n:number,min=-1,max=1)=>Math.max(min,Math.min(max,n));
export type Aim={x:number;y:number};
export type SportsAction={aim:Aim;power:number;curve?:number};
export const validAction=(a:SportsAction)=>[a.aim.x,a.aim.y,a.power,a.curve??0].every(Number.isFinite)&&Math.abs(a.aim.x)<=1&&Math.abs(a.aim.y)<=1&&a.power>=.15&&a.power<=1&&Math.abs(a.curve??0)<=1;
export type V={x:number;y:number;z:number};
export type SportPin={id:number;x:number;z:number;vx:number;vz:number;fallen:boolean;tilt:number;angle:number};
export type Bowling={game:'strike';phase:'aim'|'flight'|'done';score:number;attempts:number;frame:number;throwIn:number;framePins:number;history:number[];pins:SportPin[];ball:V;velocity:V;elapsed:number;message:string};
function bowlingPins():SportPin[]{const p:SportPin[]=[];for(let row=0;row<4;row++)for(let col=0;col<=row;col++)p.push({id:p.length,x:(col-row/2)*.28,z:9.6+row*.28,vx:0,vz:0,fallen:false,tilt:0,angle:0});return p}
export const newBowling=():Bowling=>({game:'strike',phase:'aim',score:0,attempts:0,frame:1,throwIn:1,framePins:0,history:[],pins:bowlingPins(),ball:{x:0,y:.17,z:.2},velocity:{x:0,y:0,z:0},elapsed:0,message:'Aim down the lane'});
export function bowl(s:Bowling,a:SportsAction):Bowling{
 if(s.phase!=='aim'||!validAction(a))return s;
 return{...s,phase:'flight',attempts:s.attempts+1,elapsed:0,ball:{x:a.aim.x*.68,y:.17,z:.2},velocity:{x:(a.curve??0)*1.25,y:0,z:5.8+5.8*a.power},message:'Ball rolling'}
}
function finishBowl(s:Bowling):Bowling{
 const newly=s.pins.filter(p=>p.fallen).length,knocked=s.framePins+newly,score=s.score+newly,all=knocked===10,frameDone=all||s.throwIn===2;
 const message=all?s.throwIn===1?'Strike!':'Spare!':newly+' pins knocked down';
 if(frameDone){const history=[...s.history,knocked];if(s.frame===5)return{...s,score,phase:'done',history,message:'Round complete · '+score+' / 50'};
 return{...s,score,history,frame:s.frame+1,throwIn:1,framePins:0,pins:bowlingPins(),phase:'aim',ball:{x:0,y:.17,z:.2},message}}
 return{...s,score,throwIn:2,framePins:knocked,phase:'aim',ball:{x:0,y:.17,z:.2},pins:s.pins.filter(p=>!p.fallen).map(p=>({...p,vx:0,vz:0})),message}
}
export function bowlingStep(s:Bowling):Bowling{
 if(s.phase!=='flight')return s;
 const h=SPORT_DT,elapsed=s.elapsed+h,ball={...s.ball},v={...s.velocity},pins=s.pins.map(p=>({...p}));
 const gutter=Math.abs(ball.x)>.96;
 ball.x+=v.x*h;ball.z+=v.z*h;if(gutter){ball.y=.06;v.x*=.94}
 v.x*=Math.exp(-.20*h);v.z*=Math.exp(-.08*h);
 for(const p of pins){p.x+=p.vx*h;p.z+=p.vz*h;p.vx*=Math.exp(-2.7*h);p.vz*=Math.exp(-2.7*h);if(p.fallen)p.tilt=Math.min(1.47,p.tilt+h*7)}
 if(!gutter&&Math.abs(ball.x)<1.05)for(const p of pins){
  let dx=p.x-ball.x,dz=p.z-ball.z,len=Math.hypot(dx,dz);if(len>.27)continue;if(len<1e-8){dx=0;dz=1e-8;len=1e-8}const nx=dx/len,nz=dz/len,approach=(v.x-p.vx)*nx+(v.z-p.vz)*nz;
  if(approach>0){const impulse=approach*.88;p.vx+=nx*impulse;p.vz+=nz*impulse;v.x-=nx*impulse*.20;v.z-=nz*impulse*.20;if(impulse>.55){p.fallen=true;p.angle=Math.atan2(p.vx,p.vz)}}
  p.x+=nx*(.27-len);p.z+=nz*(.27-len)
 }
 for(let i=0;i<pins.length;i++)for(let j=i+1;j<pins.length;j++){
  const a=pins[i],b=pins[j],dx=b.x-a.x,dz=b.z-a.z,dist=Math.hypot(dx,dz);if(dist>=.23||dist<1e-8)continue;const nx=dx/dist,nz=dz/dist,over=(.23-dist)/2;a.x-=nx*over;a.z-=nz*over;b.x+=nx*over;b.z+=nz*over;
  const approach=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz;if(approach>0){const j=approach*.79;a.vx-=nx*j;a.vz-=nz*j;b.vx+=nx*j;b.vz+=nz*j;if(j>.36){a.fallen=true;b.fallen=true;a.angle=Math.atan2(a.vx,a.vz);b.angle=Math.atan2(b.vx,b.vz)}}
 }
 const next={...s,ball,velocity:v,pins,elapsed};
 if(elapsed>5.5||ball.z>13.7&&pins.every(p=>Math.hypot(p.vx,p.vz)<.14)||ball.z>15.5)return finishBowl(next);
 return next
}
export type Arrow={game:'arrow';phase:'aim'|'flight'|'impact'|'done';score:number;attempts:number;target:V;projectile:V;velocity:V;elapsed:number;last:number;impact:V|null;message:string};
const targetAt=(i:number):V=>({x:[0,-.5,.46,-.72,.7,0,.47,-.35][i%8],y:1.85+[0,.18,-.16,0,.22,-.18,.1,-.08][i%8],z:14});
export const newArrow=():Arrow=>({game:'arrow',phase:'aim',score:0,attempts:0,target:targetAt(0),projectile:{x:0,y:1.45,z:0},velocity:{x:0,y:0,z:0},elapsed:0,last:0,impact:null,message:'Aim at the target'});
export function shootArrow(s:Arrow,a:SportsAction):Arrow{
 if(s.phase!=='aim'||!validAction(a))return s;const speed=15+16*a.power;
 return{...s,phase:'flight',attempts:s.attempts+1,projectile:{x:0,y:1.45,z:0},velocity:{x:a.aim.x*speed*.14,y:speed*(.12-a.aim.y*.13),z:speed},elapsed:0,impact:null,message:'Arrow in flight'}
}
export function arrowStep(s:Arrow):Arrow{
 if(s.phase==='impact'){
  const elapsed=s.elapsed+SPORT_DT;if(elapsed<.65)return{...s,elapsed};
  if(s.attempts>=8)return{...s,phase:'done',message:'Round complete · '+s.score+' / 80'};
  return{...s,phase:'aim',elapsed:0,target:targetAt(s.attempts),projectile:{x:0,y:1.45,z:0},impact:null};
 }
 if(s.phase!=='flight')return s;const h=SPORT_DT,v={...s.velocity,y:s.velocity.y-9.81*h},p={x:s.projectile.x+v.x*h,y:s.projectile.y+v.y*h,z:s.projectile.z+v.z*h},elapsed=s.elapsed+h;
 if(p.z>=s.target.z||p.y<.1||elapsed>3){
  const u=clamp((s.target.z-s.projectile.z)/Math.max(.00001,p.z-s.projectile.z),0,1),impact=p.z>=s.target.z?{x:s.projectile.x+(p.x-s.projectile.x)*u,y:s.projectile.y+(p.y-s.projectile.y)*u,z:s.target.z}:p,d=Math.hypot(impact.x-s.target.x,impact.y-s.target.y);
  const last=p.z>=s.target.z?d<=.15?10:d<=.32?8:d<=.50?6:d<=.68?4:d<=.86?2:0:0;
  return{...s,phase:'impact',score:s.score+last,last,elapsed:0,projectile:impact,impact,message:last===10?'Bullseye!':last?last+' points':'Miss — adjust aim or power'}
 }return{...s,projectile:p,velocity:v,elapsed}
}
export type Hoop={game:'hoop';phase:'aim'|'flight'|'done';score:number;attempts:number;target:V;projectile:V;velocity:V;elapsed:number;made:boolean;message:string};
const hoopAt=(i:number):V=>({x:[0,0,-.42,.42,-.57,.57,0,.32][i%8],y:3.05,z:5.8});
export const newHoop=():Hoop=>({game:'hoop',phase:'aim',score:0,attempts:0,target:hoopAt(0),projectile:{x:0,y:1.55,z:0},velocity:{x:0,y:0,z:0},elapsed:0,made:false,message:'Aim for the hoop'});
export function throwHoop(s:Hoop,a:SportsAction):Hoop{
 if(s.phase!=='aim'||!validAction(a))return s;
 return{...s,phase:'flight',attempts:s.attempts+1,projectile:{x:0,y:1.55,z:0},velocity:{x:a.aim.x*1.9,y:4.85+a.power*1.66-a.aim.y*1.4,z:5.2+a.power*1.6},elapsed:0,made:false,message:'Ball in flight'}
}
export function hoopStep(s:Hoop):Hoop{
 if(s.phase!=='flight')return s;const h=SPORT_DT,v={...s.velocity,y:s.velocity.y-9.81*h},p={x:s.projectile.x+v.x*h,y:s.projectile.y+v.y*h,z:s.projectile.z+v.z*h},elapsed=s.elapsed+h;
 let made=s.made,score=s.score;const t=s.target;
 if(!made&&v.y<0&&s.projectile.y>=t.y&&p.y<t.y){
  const a=(s.projectile.y-t.y)/(s.projectile.y-p.y),x=s.projectile.x+(p.x-s.projectile.x)*a,z=s.projectile.z+(p.z-s.projectile.z)*a;
  if(Math.hypot(x-t.x,z-t.z)<.16){made=true;score+=2}
 }
 // Ring is a horizontal annulus. Rim contact changes velocity; crossing the opening is the only score.
 const radial=Math.hypot(p.x-t.x,p.z-t.z);
 if(!made&&Math.abs(p.y-t.y)<.13&&Math.abs(radial-.27)<.105&&radial>.13&&radial>1e-5){
  const nx=(p.x-t.x)/radial,nz=(p.z-t.z)/radial;v.x+=nx*.65;v.z+=nz*.65;if(v.y<0){v.y=-v.y*.40;p.y=t.y+.13}
 }
 if(p.z>t.z+.38&&s.projectile.z<=t.z+.38&&Math.abs(p.x-t.x)<.65&&p.y>t.y&&p.y<t.y+.75){v.z=-Math.abs(v.z)*.62;p.z=t.z+.35}
 if(p.y<.13||elapsed>4.2){const done=s.attempts>=8;return{...s,phase:done?'done':'aim',score,target:done?t:hoopAt(s.attempts),projectile:p,velocity:v,elapsed,made,message:made?'Basket! +2':'Miss — try a different arc'}}
 return{...s,projectile:p,velocity:v,elapsed,made,score,message:made?'Basket! +2':s.message}
}
export type Ocean={game:'ocean';phase:'aim'|'casting'|'waiting'|'bite'|'reeling'|'done';score:number;attempts:number;bobber:V;destination:V;elapsed:number;biteAt:number;tension:number;progress:number;fish:number;message:string};
export const newOcean=():Ocean=>({game:'ocean',phase:'aim',score:0,attempts:0,bobber:{x:0,y:1,z:0},destination:{x:0,y:0,z:5},elapsed:0,biteAt:2,tension:0,progress:0,fish:0,message:'Cast toward the fish shadows'});
export function oceanAction(s:Ocean,a:SportsAction):Ocean{
 if(!validAction(a)||s.phase==='done')return s;
 if(s.phase==='aim'){const destination={x:a.aim.x*2.2,y:.1,z:2.5+a.power*4.2},quality=1-Math.min(1,Math.abs(destination.z-5.5)/3.2);return{...s,phase:'casting',attempts:s.attempts+1,destination,bobber:{x:0,y:1,z:0},elapsed:0,biteAt:1.4+(1-quality)*1.8+(s.attempts%3)*.25,tension:0,progress:0,message:'Casting line…'}}
 if(s.phase==='bite')return{...s,phase:'reeling',elapsed:0,tension:.23,progress:.04,message:'Hooked! Reel steadily'};
 if(s.phase==='reeling'){const tension=s.tension+.13+a.power*.12,progress=s.progress+.105+a.power*.05;if(tension>1)return finishOcean(s,false,'Line snapped — reel more slowly');if(progress>=1)return finishOcean({...s,progress:1,tension},true,'Fish landed!');return{...s,tension,progress,message:'Fish on the line'}}
 if(s.phase==='waiting')return finishOcean(s,false,'Too early — wait for the bite');
 return s
}
function finishOcean(s:Ocean,success:boolean,message:string):Ocean{
 const fish=s.fish+Number(success),score=s.score+(success?100:0),done=s.attempts>=5;
 return{...s,fish,score,phase:done?'done':'aim',elapsed:0,tension:0,progress:0,message}
}
export function oceanStep(s:Ocean):Ocean{
 const h=SPORT_DT,elapsed=s.elapsed+h;
 if(s.phase==='casting'){const t=Math.min(1,elapsed/.68);return{...s,bobber:{x:s.destination.x*t,y:1*(1-t)+.1*t+Math.sin(Math.PI*t)*1.25,z:s.destination.z*t},elapsed:t===1?0:elapsed,phase:t===1?'waiting':'casting',message:t===1?'Wait for the bite…':s.message}}
 if(s.phase==='waiting')return elapsed>=s.biteAt?{...s,phase:'bite',elapsed:0,message:'BITE! Pull up now'}:{...s,elapsed};
 if(s.phase==='bite')return elapsed>.95?finishOcean(s,false,'Fish escaped — missed the bite'):{...s,elapsed,bobber:{...s.bobber,y:.07+Math.sin(elapsed*24)*.10}};
 if(s.phase==='reeling'){const tension=Math.max(0,s.tension-.33*h),progress=Math.max(0,s.progress-.036*h);if(elapsed>14||elapsed>2&&progress===0)return finishOcean(s,false,'Fish escaped — keep reeling');return{...s,tension,progress,elapsed,bobber:{x:s.destination.x*(1-progress),y:.1+Math.sin(elapsed*9)*.055,z:s.destination.z*(1-progress)}}}
 return s
}
export type SportState=Bowling|Arrow|Hoop|Ocean;
export const newSport=(g:SportGameId):SportState=>g==='strike'?newBowling():g==='arrow'?newArrow():g==='hoop'?newHoop():newOcean();
export const sportAction=(s:SportState,a:SportsAction):SportState=>s.game==='strike'?bowl(s,a):s.game==='arrow'?shootArrow(s,a):s.game==='hoop'?throwHoop(s,a):oceanAction(s,a);
export const sportStep=(s:SportState):SportState=>s.game==='strike'?bowlingStep(s):s.game==='arrow'?arrowStep(s):s.game==='hoop'?hoopStep(s):oceanStep(s);
// Motion recognition: deliberate low-to-high sweep, no action on stale/invalid samples.
// Archery uses stable fist/open transitions; phone/pointer can explicitly hold and release.
export type SportSample=Aim&{at:number;valid:boolean;fingers?:number};
export class SportGesture{
 private start:SportSample|null=null;private last:SportSample|null=null;private cooldown=-Infinity;private fistAt:number|null=null;private draw:Aim|null=null;private openAt:number|null=null;private armed=false;private phase="";feedback="Aim";
 reset(){this.start=this.last=null;this.fistAt=this.openAt=null;this.draw=null;this.cooldown=-Infinity;this.armed=false;this.feedback="Aim"}
 sample(mode:SportGameId,p:SportSample,phase?:string):SportsAction|null{
  if(phase!==undefined&&phase!==this.phase){this.reset();this.phase=phase}
  if(!p.valid||![p.x,p.y,p.at].every(Number.isFinite)){this.reset();return null}
  if(this.last&&(p.at<=this.last.at||p.at-this.last.at>350)){this.reset();this.last=p;return null}
  this.last=p;
  if(mode==='arrow'&&p.fingers!==undefined){
   if(p.fingers===0){this.openAt=null;if(this.fistAt===null){this.fistAt=p.at;this.draw={x:p.x,y:p.y}}return null}
   if(p.fingers>=4&&this.fistAt!==null&&this.draw){if(p.at-this.fistAt<250){this.fistAt=null;this.draw=null;return null}this.openAt??=p.at;if(p.at-this.openAt>=80&&p.at-this.cooldown>400){const power=clamp((this.openAt-this.fistAt)/1000,.15,1),aim=this.draw;this.fistAt=this.openAt=null;this.draw=null;this.cooldown=p.at;return{aim,power}}}
   else if(p.fingers!==0){this.openAt=null;if(p.fingers!==undefined&&p.fingers>0&&p.fingers<4&&this.fistAt!==null&&p.at-this.fistAt>1800){this.fistAt=null;this.draw=null}}return null
  }
  if(p.fingers!==undefined&&phase!==undefined){
   if(mode==='strike'){
    if(p.fingers===0&&p.y>.12&&!this.armed){this.start=p;this.armed=true;this.feedback='Swing forward and open';return null}
    const a=this.start;if(!a)return null;const dt=p.at-a.at;if(dt>1500){this.start=null;this.armed=false;this.feedback='Grip low to bowl';return null}
    if(p.fingers>=4){this.start=null;this.armed=false;this.feedback='Grip low to bowl';if(a.y-p.y>.27&&dt>=80&&p.at-this.cooldown>400){this.cooldown=p.at;return{aim:{x:a.x,y:0},power:clamp((a.y-p.y)/Math.max(.18,dt/1000)*.55,.25,1),curve:clamp(p.x-a.x)}}}
    return null
   }
   if(mode==='ocean'&&phase==='waiting'){this.feedback='Wait for bite';return null}
   if(mode==='hoop'||mode==='ocean'){
    const lift=mode==='hoop'?.30:phase==='aim'?.34:.17;
    if(p.fingers<3){this.start=null;this.feedback='Open your hand';return null}
    if(!this.start||p.at-this.start.at>500||p.y>this.start.y+.035)this.start=p;
    const a=this.start,dt=p.at-a.at;
    this.feedback=mode==='hoop'?'Small upward flick':phase==='bite'?'Lift now':phase==='reeling'?'Small repeated lifts':'Cast with an upward sweep';
    if(a.y-p.y>=lift&&dt>=60&&p.at-this.cooldown>400){this.start=null;this.cooldown=p.at;return{aim:{x:a.x,y:mode==='hoop'?clamp(a.y*.45):0},power:clamp((a.y-p.y)/Math.max(.18,dt/1000)*.48,.22,1),curve:clamp(p.x-a.x)}}
    return null
   }
  }
  if(p.y>.18){if(!this.start||p.at-this.start.at>650)this.start=p;return null}
  const a=this.start;if(!a)return null;
  const dt=p.at-a.at;if(dt>650){this.start=null;return null}
  if(p.y<-.16&&a.y-p.y>.46&&dt>=65&&p.at-this.cooldown>360){this.start=null;this.cooldown=p.at;return{aim:{x:clamp(a.x),y:0},power:clamp((a.y-p.y)/Math.max(.18,dt/1000)*.36,.25,1),curve:clamp(p.x-a.x)}}
  return null
 }
}
