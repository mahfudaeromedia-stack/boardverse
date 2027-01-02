import {useEffect,useRef,useState,type CSSProperties} from 'react';
import {BEKEL_CATCH,BEKEL_FLIGHT,PHYSICS_STEP,MARBLE_SHOTS,ENGKLEK_ROWS,newBekel,bekelQuota,bekelToss,bekelPick,bekelCatch,bekelTick,newGasing,gasingLaunch,gasingStep,newMarbles,marbleLaunch,marbleStep,newEngklek,engklekTick,engklekPower,engklekTarget,engklekThrow,engklekHop,type Disc,type HeritageGame} from '../../../packages/games/heritage-games';
import {gameAudio} from './audio';
import './heritage-games.css';
import {PullControl} from './ClassicGesture';
import {useClassicInput,useClassicPlayer,useClassicRemote} from './ClassicSession';

function useFrame(active:boolean,paused:boolean,step:(ms:number)=>void){
 const callback=useRef(step);callback.current=step;
 useEffect(()=>{if(!active||paused)return;let id=0,last=0;
  const frame=(t:number)=>{if(last&&!document.hidden)callback.current(Math.min(100,t-last));last=t;id=requestAnimationFrame(frame)};
  id=requestAnimationFrame(frame);return()=>cancelAnimationFrame(id);
 },[active,paused])
}
function useFixed(active:boolean,paused:boolean,step:(count:number)=>void){
 const accumulator=useRef(0);
 useFrame(active,paused,ms=>{accumulator.current+=ms/1000;const n=Math.floor(accumulator.current/PHYSICS_STEP);accumulator.current-=n*PHYSICS_STEP;if(n>0)step(n)});
 useEffect(()=>{if(!active)accumulator.current=0},[active]);
}
function useImpact(discs:Disc[],running:boolean){
 const previous=useRef<Disc[]>([]),last=useRef(0);
 useEffect(()=>{const old=previous.current;previous.current=discs;if(!running||!old.length)return;
  const impact=discs.some(b=>{const p=old.find(x=>x.id===b.id);return !!p&&!p.out&&!b.out&&Math.hypot(p.vx-b.vx,p.vy-b.vy)>.35});
  if(impact&&performance.now()-last.current>100){last.current=performance.now();gameAudio.play('step')}
 },[discs,running])
}
function Stats({items}:{items:[string,string|number][]}){return <div className="heritage-stats">{items.map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>}
function Bekel({paused}:{paused:boolean}){
 const [s,set]=useState(newBekel);
 useFrame(s.phase==='air',paused,ms=>set(old=>bekelTick(old,ms)));
 useEffect(()=>{if(s.phase==='won')gameAudio.play('finish');else if(s.strikes)gameAudio.play('capture')},[s.phase==='won',s.strikes]);
 const available=s.phase==='ready'||s.phase==='air';
 useClassicInput(paused||!available?null:0,{message:s.phase==='air'?'Watch the ball on the main display':s.message,columns:3,buttons:s.phase==='ready'?[{id:'toss',label:'Toss ball',tone:'accent'}]:[{id:'catch',label:'Catch ball',tone:'accent'},...Array.from({length:6},(_,i)=>({id:'pick:'+i,label:'Piece '+(i+1),disabled:!s.remaining.includes(i)||s.picked.includes(i)}))]},id=>{if(paused)return;if(id==='toss'){set(bekelToss);gameAudio.play('step')}else if(id==='catch'){set(bekelCatch);gameAudio.play('income')}else{set(old=>bekelPick(old,Number(id.split(':')[1])));gameAudio.play('step')}});
 const progress=s.elapsed/BEKEL_FLIGHT,bounced=s.phase==='air'&&progress>=.46;
 useEffect(()=>{if(bounced)gameAudio.play('step')},[bounced]);
 const z=s.phase==='air'?(progress<.46?.83*Math.sin(Math.PI*progress/.46):.64*Math.sin(Math.PI*(progress-.46)/.54)):0;
 return <><Stats items={ [['Round',s.stage+' / 3'],['Score',s.score],['Chances',3-s.strikes]] }/><div className="table-status" role="status">{s.phase==='air'?(s.elapsed>=BEKEL_CATCH?'Catch now!':'Pick '+(bekelQuota(s)-s.picked.length)+' more') :s.message}</div>
 <div className="bekel-surface">
 <div className="bekel-shadow" style={{transform:'scale('+(1-z*.55)+')',opacity:1-z*.5}}/><div className="bekel-ball" style={{transform:'translate(-50%,'+(-z*145)+'px) scale('+(1+z*.18)+')'}}/>
 <div className="bekel-pieces">{Array.from({length:6},(_,i)=><button key={i} className={'bekel-jack '+(!s.remaining.includes(i)||s.picked.includes(i)?'collected':'')} aria-label={'Collect brass piece '+(i+1)} disabled={paused||s.phase!=='air'||s.elapsed>=BEKEL_CATCH||!s.remaining.includes(i)||s.picked.includes(i)} onClick={()=>{set(old=>bekelPick(old,i));gameAudio.play('step')}}><span className="jack-cross"/><span className="jack-cross second"/><i/></button>)}</div>
 <div className="heritage-meter" aria-label="Ball flight"><div className="catch-window" style={{left:BEKEL_CATCH/BEKEL_FLIGHT*100+'%',width:(1-BEKEL_CATCH/BEKEL_FLIGHT)*100+'%'}}/><b style={{left:Math.min(100,s.elapsed/BEKEL_FLIGHT*100)+'%'}}/></div>
 </div>
 <button className={'heritage-action '+(s.phase==='air'&&s.elapsed>=BEKEL_CATCH?'ready-catch':'')} disabled={paused||s.phase==='won'||s.phase==='lost'} onClick={()=>{if(s.phase==='ready'){set(bekelToss);gameAudio.play('step')}else if(s.phase==='air'){set(bekelCatch);gameAudio.play('income')}}}>{s.phase==='air'?'Catch ball':'Toss ball'}</button>
 <p className="table-rule">Collect {bekelQuota(s)} brass {bekelQuota(s)===1?'piece':'pieces'} before the golden catch window. Catch the ball after its bounce; three mistakes end the game.</p></>
}
function AimControls({angle,power,setAngle,setPower,max,disabled,label,onLaunch}:{angle:number;power:number;setAngle:(n:number)=>void;setPower:(n:number)=>void;max:number;disabled:boolean;label:string;onLaunch:()=>void}){
 return <div className="heritage-aim"><label>Direction <strong>{angle>0?'+':''}{angle}°</strong><input type="range" min={-max} max={max} step={1} value={angle} disabled={disabled} onChange={e=>setAngle(+e.target.value)}/></label><label>Power <strong>{Math.round(power*100)}%</strong><input type="range" min={.2} max={1} step={.01} value={power} disabled={disabled} onChange={e=>setPower(+e.target.value)}/></label><button className="heritage-action" disabled={disabled} onClick={onLaunch}>{label}</button></div>
}
function DiscArena({discs,kind,aim,angle,power,seat=0,onDrag,onRelease,dragging=false}:{discs:Disc[];kind:'tops'|'marbles';aim:boolean;angle:number;power:number;seat?:number;onDrag?:(angle:number,power:number)=>void;dragging?:boolean;onRelease?:(angle:number,power:number)=>void}){
 const pointer=useRef<number|null>(null);
 const position=(e:React.PointerEvent<HTMLDivElement>)=>{const rect=e.currentTarget.getBoundingClientRect(),b=discs[0],x=(e.clientX-rect.left)/rect.width*2-1-b.x,y=(e.clientY-rect.top)/rect.height*2-1-b.y;return {x,y}};
 const drag=(e:React.PointerEvent<HTMLDivElement>)=>{if(pointer.current!==e.pointerId||!onDrag)return;const {x,y}=position(e);onDrag(Math.max(-80,Math.min(80,Math.round(Math.atan2(-x,Math.max(.01,y))*180/Math.PI))),Math.max(.2,Math.min(1,Math.hypot(x,y)*2.5)))};
 const b=discs[seat],heading=kind==='marbles'?angle-90:seat===0?angle:180-angle;
 return <div className={'heritage-ring '+kind+(dragging?' drag-ready':'')} role="img" aria-label={kind==='tops'?'Spinning top battle ring':'Marble shooting ring'} onPointerDown={e=>{if(!onDrag||!aim)return;const p=position(e);if(Math.hypot(p.x,p.y)>.25)return;pointer.current=e.pointerId;e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={drag} onPointerUp={e=>{if(pointer.current!==e.pointerId)return;drag(e);pointer.current=null;const {x,y}=position(e);if(Math.hypot(x,y)>.08)onRelease?.(Math.max(-80,Math.min(80,Math.round(Math.atan2(-x,Math.max(.01,y))*180/Math.PI))),Math.max(.2,Math.min(1,Math.hypot(x,y)*2.5)))}} onPointerCancel={()=>pointer.current=null}>
 <div className="ring-inner"/><span className="ring-center"/>
 {aim&&<div className="aim-ray" style={{left:(b.x+1)*50+'%',top:(b.y+1)*50+'%',width:power*40+'%',transform:'rotate('+heading+'deg)'}}/>}
 {discs.filter(b=>!b.out).map(b=><div key={b.id} className={'heritage-disc '+(kind==='tops'?'top-disc':'marble-disc')+' ball-'+b.id} style={{left:(b.x+1)*50+'%',top:(b.y+1)*50+'%',width:b.r*100+'%',height:b.r*100+'%','--spin-angle':b.angle+'rad'} as CSSProperties}>{kind==='tops'?<><div className="top-rotor"/><div className="top-stem"/></>:<i/>}</div>)}
 </div>
}
function Gasing({paused}:{paused:boolean}){
 const player=useClassicPlayer(),remote=useClassicRemote();
 const [s,set]=useState(newGasing),[angle,setAngle]=useState(0),[power,setPower]=useState(.75);
 useFixed(s.phase==='running',paused,n=>set(old=>{let x=old;for(let i=0;i<n;i++)x=gasingStep(x);return x}));
 useImpact(s.discs,s.phase==='running');
 useEffect(()=>{if(s.phase==='done')gameAudio.play('finish')},[s.phase]);
 const aiming=s.phase==='p1'||s.phase==='p2',seat=s.phase==='p2'?1:0;
 const launch=()=>{set(old=>gasingLaunch(old,{angle,power}));setAngle(0);setPower(.75);gameAudio.play('step')};
 useClassicInput(paused||!aiming?null:seat,{message:aiming?'Set direction and launch power':s.phase==='done'?'Battle complete':'Battle in progress',fields:[{id:'angle',label:'Direction (°)',min:-60,max:60,step:1,value:angle},{id:'power',label:'Power',min:.2,max:1,step:.01,value:power}],buttons:[{id:'launch',label:seat===0?'Lock launch':'Start battle',tone:'accent'}]},(_id,v)=>{if(paused||!aiming)return;set(old=>gasingLaunch(old,{angle:v.angle,power:v.power}));setAngle(0);setPower(.75);gameAudio.play('step')});
 return <><Stats items={ [[player(0),s.discs[0].out?'Out':s.phase==='p1'||s.phase==='p2'?'Ready':s.discs[0].spin.toFixed(1)],['Time',s.elapsed.toFixed(1)+'s'],[player(1),s.discs[1].out?'Out':aiming?'Ready':s.discs[1].spin.toFixed(1)]] }/><div className="table-status" role="status">{aiming?player(seat)+' · Set your launch':s.phase==='running'?'Battle in progress':s.winner===null?'Draw':player(s.winner)+' wins · '+s.reason}</div>
 <DiscArena discs={s.discs} kind="tops" aim={aiming} angle={angle} power={power} seat={seat}/>{aiming&&!remote?.remote&&<PullControl kind="gasing" disabled={paused} onLaunch={(a,p)=>{set(old=>gasingLaunch(old,{angle:a,power:p}));gameAudio.play('step')}}/>}{!remote?.remote&&<AimControls angle={angle} power={power} setAngle={setAngle} setPower={setPower} max={60} disabled={paused||!aiming} label={seat===0?'Lock launch':'Start battle'} onLaunch={launch}/>}<p className="table-rule">Each player sets direction and power in turn. Tops collide, lose spin and can leave the ring. Last top spinning wins.</p></>
}
function Marbles({paused}:{paused:boolean}){
 const [s,set]=useState(newMarbles),[angle,setAngle]=useState(0),[power,setPower]=useState(.9);
 useFixed(s.phase==='rolling',paused,n=>set(old=>{let x=old;for(let i=0;i<n;i++)x=marbleStep(x);return x}));
 useImpact(s.discs,s.phase==='rolling');
 useEffect(()=>{if(s.score)gameAudio.play(s.phase==='won'?'finish':'income')},[s.score]);
 useClassicInput(paused||s.phase!=='aim'?null:0,{message:s.phase==='aim'?'Aim and shoot':s.phase==='rolling'?'Marbles rolling':'Round complete',fields:[{id:'angle',label:'Direction (°)',min:-80,max:80,step:1,value:angle},{id:'power',label:'Power',min:.2,max:1,step:.01,value:power}],buttons:[{id:'launch',label:'Shoot marble',tone:'accent'}]},(_id,v)=>{if(paused)return;setAngle(v.angle);setPower(v.power);set(old=>marbleLaunch(old,{angle:v.angle,power:v.power}));gameAudio.play('step')});
 return <><Stats items={ [['Collected',s.score+' / 6'],['Shots left',MARBLE_SHOTS-s.shots]] }/><div className="table-status" role="status">{s.phase==='aim'?'Aim your shooter':s.phase==='rolling'?'Marbles rolling…':s.phase==='won'?'Ring cleared!':'Round over · '+s.score+' collected'}</div>
 <DiscArena discs={s.discs} kind="marbles" aim={s.phase==='aim'} angle={angle} power={power} dragging onDrag={paused?undefined:(a,p)=>{setAngle(a);setPower(p)}} onRelease={(a,p)=>{if(!paused){set(old=>marbleLaunch(old,{angle:a,power:p}));gameAudio.play('step')}}}/><AimControls angle={angle} power={power} setAngle={setAngle} setPower={setPower} max={80} disabled={paused||s.phase!=='aim'} label="Shoot marble" onLaunch={()=>{set(old=>marbleLaunch(old,{angle,power}));gameAudio.play('step')}}/><p className="table-rule">Pull back from the white shooter, aim and release to shoot, or use the sliders. Shoot six colored marbles outside the ring in six shots.</p></>
}
function Engklek({paused}:{paused:boolean}){
 const [s,set]=useState(newEngklek),[selected,setSelected]=useState<number[]>([]),[landed,setLanded]=useState<number[]>([]);
 useFrame(s.phase==='throw',paused,ms=>set(old=>engklekTick(old,ms)));
 const hop=()=>{const next=engklekHop(s,selected);if(next.mistakes!==s.mistakes||next.phase==='throw'||next.phase==='won')setLanded([]);else if(selected.length)setLanded([...selected]);set(next);setSelected([]);gameAudio.play('step')};
 useEffect(()=>{if(s.phase==='won')gameAudio.play('finish');else if(s.mistakes)gameAudio.play('capture')},[s.phase==='won',s.mistakes]);
 const hopping=s.phase==='outbound'||s.phase==='return',row=hopping?s.row:-1;
 useClassicInput(paused||(!hopping&&s.phase!=='throw')?null:0,{message:s.phase==='throw'?'Watch the meter on the main display · throw in the gold zone':s.message,columns:3,buttons:s.phase==='throw'?[{id:'throw',label:'Throw marker',tone:'accent'}]:[...Array.from({length:8},(_,i)=>({id:'square:'+(i+1),label:String(i+1),selected:selected.includes(i+1)})),{id:'hop',label:'Hop / land',tone:'accent'}]},id=>{if(paused)return;if(id==='throw'){set(engklekThrow);gameAudio.play('step')}else if(id==='hop')hop();else{const n=Number(id.split(':')[1]);setSelected(old=>old.includes(n)?old.filter(x=>x!==n):old.length<2?[...old,n]:[n])}});
 return <><Stats items={ [['Square',s.round+' / 8'],['Score',s.score],['Chances',5-s.mistakes]] }/><div className="table-status" role="status">{s.message}</div>
 <div className="engklek-court"><div className="engklek-path">{[...ENGKLEK_ROWS].reverse().map((cells,i)=><div className={'engklek-row '+(row===ENGKLEK_ROWS.length-1-i?'next-row':'')} key={cells[0]}>{cells.map(n=><button key={n} className={'engklek-cell '+(selected.includes(n)?'foot-selected ':'')+(n===s.round?'marked ':'')} disabled={!hopping||paused} onClick={()=>setSelected(old=>old.includes(n)?old.filter(x=>x!==n):old.length<2?[...old,n]:[n])} aria-label={'Square '+n+(n===s.round?' with marker':'')}><span>{n}</span>{n===s.round&&<i className="engklek-stone"/>}{selected.includes(n)&&<i className="footprint"/>}{landed.includes(n)&&<i key={s.phase+'-'+s.row+'-'+n} className="landed-foot"/>}</button>)}</div>)}</div><div className="engklek-base">{s.phase==='return'?'← RETURN':s.phase==='outbound'?'↑ GO':'START'}</div></div>
 {s.phase==='throw'?<><div className="heritage-meter toss-meter" aria-label="Marker throw power"><div className="catch-window" style={{left:(engklekTarget(s.round)-.085)*100+'%',width:'17%'}}/><b style={{left:engklekPower(s.elapsed)*100+'%'}}/></div><button className="heritage-action" disabled={paused} onClick={()=>{set(engklekThrow);gameAudio.play('step')}}>Throw marker</button></>:hopping?<button className="heritage-action" disabled={paused} onClick={hop}>{selected.length===0?'Skip row':selected.length===1?'Hop':'Land on two feet'}</button>:null}
 <p className="table-rule">Time the marker throw inside the gold zone. Select the legal landing square(s), then hop. Skip the marker; land on both free squares in double rows. Return to retrieve it.</p></>
}
export function HeritagePlay({game,paused}:{game:HeritageGame;paused:boolean}){return game==='bekel'?<Bekel paused={paused}/>:game==='gasing'?<Gasing paused={paused}/>:game==='marbles'?<Marbles paused={paused}/>:<Engklek paused={paused}/>}
