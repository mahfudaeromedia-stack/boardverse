// Original fixed-step arcade fighter. All positions in arena coordinates; host authoritative.
export const fighterElements=['Inferno','Volt','Tempest','Titan'] as const;
export type Element=typeof fighterElements[number];
export type FightMode='adventure'|'versus'|'survival'|'training';
export type Fighter={id:number;team:number;element:Element;x:number;y:number;vx:number;vy:number;face:number;hp:number;maxHp:number;energy:number;cooldown:number;attack:number;kind:'none'|'basic'|'heavy'|'skill'|'ultimate'|'dash';guard:boolean;hit:number;down:number;level:number;xp:number;ai:boolean;strikeId:number;hitIds:number[]};
export type FightInput={left?:boolean;right?:boolean;guard?:boolean;jump?:boolean;attack?:boolean;heavy?:boolean;skill?:boolean;ultimate?:boolean;dash?:boolean};
export type FightEvent={id:number;kind:'hit'|'skill'|'ultimate'|'level'|'revive'|'wave'|'dash';x:number;y:number;element:Element;team:number;power:number};
export type FightState={mode:FightMode;players:number;wave:number;time:number;actors:Fighter[];events:FightEvent[];seq:number;status:'playing'|'victory'|'defeat'|'draw';nextWave:number;score:number};
const clamp=(n:number,a:number,b:number)=>Math.min(b,Math.max(a,n));
const profile={Inferno:{speed:3.8,damage:1.12,armor:1,range:2.4},Volt:{speed:5.1,damage:.95,armor:1,range:2.1},Tempest:{speed:4.5,damage:1,armor:.98,range:3.0},Titan:{speed:3.1,damage:1.05,armor:.73,range:2.5}};
function actor(id:number,team:number,element:Element,x:number,ai=false,level=1):Fighter{const maxHp=100+(level-1)*16;return{id,team,element,x,y:0,vx:0,vy:0,face:team===0?1:-1,hp:maxHp,maxHp,energy:ai?15:45,cooldown:0,attack:0,kind:'none',guard:false,hit:0,down:0,level,xp:0,ai,strikeId:0,hitIds:[]}}
function enemies(wave:number,mode:FightMode,id:number){const n=mode==='training'?1:Math.min(4,1+Math.floor(wave/2));return Array.from({length:n},(_,i)=>actor(id+i,1,fighterElements[(wave+i)%4],7.1+i*.75,true,mode==='training'?1:wave===3?4:Math.min(7,1+Math.floor(wave/2))))}
export function newFight(mode:FightMode,players:1|2,elements:Element[]):FightState{const a=[actor(0,0,elements[0]??'Inferno',-5)];if(players===2||mode==='versus')a.push(actor(1,mode==='versus'?1:0,elements[1]??'Volt',mode==='versus'?5:-6.5));if(mode!=='versus')a.push(...enemies(1,mode,2));return{mode,players:mode==='versus'?2:players,wave:1,time:0,actors:a,events:[],seq:0,status:'playing',nextWave:0,score:0}}
function event(s:FightState,p:Fighter,kind:FightEvent['kind'],power:number,x=p.x,y=p.y+.8){s.events.push({id:++s.seq,kind,x,y,element:p.element,team:p.team,power});if(s.events.length>80)s.events.shift()}
function aiInput(p:Fighter,s:FightState):FightInput{const q=s.actors.filter(x=>x.team!==p.team&&x.hp>0).sort((a,b)=>Math.abs(a.x-p.x)-Math.abs(b.x-p.x))[0];if(!q)return{};const d=q.x-p.x,near=Math.abs(d)<1.65;const phase=Math.sin(s.time*3.1+p.id*1.9);return{left:!near&&d<0,right:!near&&d>0,attack:near&&phase>.13,guard:near&&phase<-.7,skill:near&&p.energy>=45&&phase>.88,jump:Math.abs(d)>2&&phase>.98}}
export function tickFight(s:FightState,input:FightInput[],dt=1/60){if(s.status!=='playing')return;dt=clamp(dt,0,.05);s.time+=dt;
 for(const p of s.actors){p.cooldown=Math.max(0,p.cooldown-dt);p.hit=Math.max(0,p.hit-dt);p.energy=clamp(p.energy+dt*(p.hp>0?8:0),0,100);
  if(p.hp<=0){p.vx=0;p.down+=dt;continue}
  const i=p.ai&&s.mode!=='training'?aiInput(p,s):p.ai?{}:input[p.id]??{};const pr=profile[p.element];p.guard=!!i.guard&&p.attack<=0;
  if(p.attack>0){p.attack=Math.max(0,p.attack-dt);if(!p.attack)p.kind='none'}
  const walk=(i.right?1:0)-(i.left?1:0);if(walk&&p.attack<=0&&!p.guard)p.face=walk;
  if(!p.attack&&!p.hit)p.vx+=(walk*pr.speed*(p.guard?.25:1)-p.vx)*Math.min(1,dt*20);else p.vx*=Math.exp(-dt*5);
  if(i.jump&&p.y<=.001&&!p.guard&&!p.hit)p.vy=7.7;
  p.y+=p.vy*dt;p.vy-=19*dt;if(p.y<=0){p.y=0;p.vy=0}p.x=clamp(p.x+p.vx*dt,-9,9);
  if(p.cooldown===0&&!p.hit&&!p.guard){let kind:Fighter['kind']='none',dur=0,cost=0;
   if(i.ultimate&&p.energy>=100){kind='ultimate';dur=.7;cost=100}
   else if(i.skill&&p.energy>=40){kind='skill';dur=.48;cost=40}
   else if(i.heavy){kind='heavy';dur=.43}
   else if(i.attack){kind='basic';dur=.28}
   else if(i.dash){kind='dash';dur=.23;p.vx=10*p.face}
   if(kind!=='none'){p.kind=kind;p.attack=dur;p.cooldown=dur+(kind==='ultimate'?.7:kind==='skill'?.35:.13);p.energy-=cost;p.strikeId++;p.hitIds=[];if(kind==='ultimate'||kind==='skill'||kind==='dash')event(s,p,kind,kind==='ultimate'?2.5:1)}
  }
 }
 // Resolve hostile hits once per attack; active window has startup and recovery.
 for(const p of s.actors){if(p.hp<=0||p.attack<=.03||p.kind==='none'||p.kind==='dash')continue;const pr=profile[p.element];const max=p.kind==='ultimate'?.7:p.kind==='skill'?.48:p.kind==='heavy'?.43:.28;if(p.attack>max-.09)continue;
  const radius=p.kind==='ultimate'?4.1:p.kind==='skill'?pr.range:p.kind==='heavy'?1.85:1.25;
  for(const q of s.actors){if(q.team===p.team||q.hp<=0||p.hitIds.includes(q.id)||Math.abs(q.y-p.y)>1.5||Math.abs(q.x-p.x)>radius||(p.kind!=='ultimate'&&(q.x-p.x)*p.face<-.25))continue;
   p.hitIds.push(q.id);const amount=(p.kind==='ultimate'?44:p.kind==='skill'?25:p.kind==='heavy'?17:10)*pr.damage*profile[q.element].armor*(q.guard?.28:1);
   q.hp=Math.max(0,q.hp-amount);q.hit=q.guard?.08:.23;q.vx=p.face*(q.guard?1.1:p.kind==='ultimate'?6:3);q.energy=clamp(q.energy+5,0,100);p.energy=clamp(p.energy+4,0,100);event(s,p,'hit',amount/12,q.x,q.y+.9);if(q.hp===0&&!p.ai){s.score+=100;p.xp+=35;if(p.xp>=70){p.xp-=70;p.level++;p.maxHp+=16;p.hp=Math.min(p.maxHp,p.hp+25);event(s,p,'level',1)}}}
 }
 if(s.mode==='training'){for(const p of s.actors){if(p.ai&&p.hp<=0){p.hp=p.maxHp;p.x=6;p.down=0}}return}
 if(s.mode==='versus'){const a=s.actors.filter(p=>p.hp>0);if(a.length<2)s.status=a.length===0?'draw':a[0].team===0?'victory':'defeat';return}
 const allies=s.actors.filter(p=>p.team===0),alive=allies.filter(p=>p.hp>0);if(!alive.length){s.status='defeat';return}
 for(const p of allies.filter(p=>p.hp<=0)){const other=alive.find(q=>Math.abs(q.x-p.x)<1.4&&input[q.id]?.guard);if(other&&p.down>1.5){p.hp=p.maxHp*.35;p.down=0;event(s,p,'revive',1)}}
 if(s.actors.every(p=>p.team===0||p.hp<=0)){if(s.mode==='adventure'&&s.wave>=3){s.status='victory';return}if(!s.nextWave){s.nextWave=s.time+1.7;event(s,alive[0],'wave',1)}if(s.time>=s.nextWave){s.wave++;s.actors=[...allies,...enemies(s.wave,s.mode,2+s.wave*5)];for(const p of alive){p.hp=Math.min(p.maxHp,p.hp+18);p.energy=Math.min(100,p.energy+12)}s.nextWave=0}}
}
