import {ResultShare} from './ResultShare';
import {motionPoster} from './result-poster';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {roomQR} from './qr';
import {motionTracks,type MotionGameId,type MotionLevel,type MotionDirection} from '../../../packages/games/motion';
import {arrows,cueColors,gameNames,directionOf,directionOrder,GestureClassifier,MotionRound,neutralGesture,playverseChart,clamp,angleDelta,mapFromSamples,applyAxisMapping,type AxisMapping,type AxisPoint,type Gesture} from '../../../packages/games/playverse-motion';
import {CameraInput} from './PlayverseInput';
import {DirectionTargets,LiveProp,PlayverseArena} from './PlayverseArena';
import {useMotionRelay} from './PlayverseRelay';
export type {MotionGameId} from '../../../packages/games/motion';
const instruction:Record<MotionGameId,string>={rhythm:'Tilt your phone or move your hand toward the lit direction.',saber:'Swing gently in the indicated direction.',angklung:'Shake left and right in time with the music.'};
const validDir=(v:any):v is MotionDirection=>directionOrder.includes(v);
function QR({value}:{value:string}){const ref=useRef<HTMLCanvasElement>(null);useEffect(()=>{try{const rows=roomQR(value),c=ref.current;if(!c)return;c.width=c.height=rows.length+8;const ctx=c.getContext('2d')!;ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#10251d';rows.forEach((row,y)=>row.forEach((bit,x)=>{if(bit)ctx.fillRect(x+4,y+4,1,1)}))}catch{}},[value]);return <canvas ref={ref} className="pv-qr" aria-label="Phone connection QR code"/>}
function effect(ctx:AudioContext|null,mode:MotionGameId,volume:number,grade:string){
 if(!ctx||ctx.state!=='running'||volume<=0||grade==='miss')return;
 // Short isolated procedural effects, not soundtrack composition.
 const t=ctx.currentTime,g=ctx.createGain();g.gain.setValueAtTime(volume*.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.17);g.connect(ctx.destination);
 if(mode==='saber'){const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.17),ctx.sampleRate),a=buffer.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();s.buffer=buffer;f.type='bandpass';f.frequency.value=1900;f.Q.value=.8;s.connect(f);f.connect(g);s.start(t)}
 else {for(const hz of mode==='angklung'?[440,880,1320]:[grade==='perfect'?880:660]){const o=ctx.createOscillator();o.type='sine';o.frequency.setValueAtTime(hz,t);o.connect(g);o.start(t);o.stop(t+.18)}}
}
type Phase='setup'|'calibration'|'playing'|'paused'|'finished';
const practiceOrder:MotionDirection[]=['left','right','up','down'];
export function MotionGame({mode,onBack,onHome,musicVolume,sfxVolume,ambientVolume,victoryVolume}:{mode:MotionGameId;onBack:()=>void;onHome:()=>void;musicVolume:number;sfxVolume:number;ambientVolume:number;victoryVolume:number}){
 const [level,setLevel]=useState<MotionLevel>(1),[song,setSong]=useState<MotionLevel>(1),[guideMode,setGuideMode]=useState(true),[input,setInput]=useState<'camera'|'phone'|null>(null),[phase,setPhase]=useState<Phase>('setup'),[status,setStatus]=useState('Choose your controller'),[pose,setPose]=useState<Gesture>(neutralGesture),[time,setTime]=useState(0),[round,setRound]=useState<MotionRound|null>(null),[revision,setRevision]=useState(0),[practice,setPractice]=useState(0),[ready,setReady]=useState(false),[showCamera,setShowCamera]=useState(false),[reset,setReset]=useState(0),[best,setBest]=useState(0),[shareResult,setShareResult]=useState(false);
 const phaseRef=useRef(phase);phaseRef.current=phase;const practiceRef=useRef(0),lastPractice=useRef(0),poseRef=useRef<Gesture>(neutralGesture),roundRef=useRef<MotionRound|null>(null),audio=useRef<HTMLAudioElement|null>(null),ambient=useRef<HTMLAudioElement|null>(null),victory=useRef<HTMLAudioElement|null>(null),sfx=useRef<AudioContext|null>(null),seenJudgements=useRef(new Set<number>()),lastCue=useRef(-1),lastPaint=useRef(0),sendRef=useRef<(d:any)=>void>(()=>{}),lastRemote=useRef(0);
 const track=motionTracks[mode][song],chart=useMemo(()=>playverseChart(mode,level,60,song),[mode,level,song]);
 const nPractice=mode==='angklung'?3:4;
 useEffect(()=>{setBest(Number(localStorage.getItem('pv-best-'+mode+'-'+song+'-'+level)||0))},[mode,level,song]);
 useEffect(()=>{const a=new Audio(track.src);a.preload='auto';audio.current=a;return()=>{a.pause();audio.current=null}},[track.src]);
 useEffect(()=>{if(audio.current)audio.current.volume=musicVolume;if(victory.current)victory.current.volume=victoryVolume;if(ambient.current)ambient.current.volume=ambientVolume},[musicVolume,ambientVolume,victoryVolume]);
 useEffect(()=>()=>{ambient.current?.pause();victory.current?.pause();void sfx.current?.close().catch(()=>{})},[]);
 const notifyResults=(r:MotionRound)=>{let changed=false;for(const [id,o] of r.outcomes){if(seenJudgements.current.has(id))continue;seenJudgements.current.add(id);changed=true;effect(sfx.current,mode,sfxVolume,o.grade);sendRef.current({type:'feedback',event:o.grade==='perfect'?'perfect':o.grade==='good'?'hit':'miss'})}if(changed)setRevision(x=>x+1)};
 const onGesture=(g:Gesture,delay=0)=>{
  poseRef.current=g;setPose(g);
  const phase=phaseRef.current;
  if(phase==='calibration'&&practiceRef.current<nPractice&&g.at-lastPractice.current>350){
   const desired=practiceOrder[practiceRef.current];
   const hit=mode==='angklung'?g.shake&&g.direction!==null:mode==='saber'?g.swing&&g.direction===desired:g.direction===desired;
   if(hit){lastPractice.current=g.at;practiceRef.current++;setPractice(practiceRef.current);if(practiceRef.current>=nPractice)setStatus('Calibration complete')}
  }
  if(phase==='playing'&&roundRef.current&&audio.current){roundRef.current.advance(Math.max(0,audio.current.currentTime-delay),g);notifyResults(roundRef.current)}
 };
 const relay=useMotionRelay('host',input==='phone','',v=>{
  if(v.type!=='motion')return;
  if(typeof v.time==='number'&&Date.now()-v.time>800)return;
  if(typeof v.seq==='number'&&v.seq<=lastRemote.current)return;lastRemote.current=v.seq;
  const x=Number(v.x)||0,y=Number(v.y)||0;onGesture({x,y,at:performance.now(),direction:validDir(v.direction)?v.direction:null,held:mode==='rhythm'&&validDir(v.held)?v.held:null,swing:mode==='saber'&&v.slash===true,shake:mode==='angklung'&&(v.speed??0)>.5},typeof v.time==='number'?Math.min(.18,Math.max(0,Date.now()-v.time)/1000):0);
 });
 sendRef.current=relay.send;
 const cameraReady=input==='camera'?ready:relay.online&&pose.at>0;
 const selectInput=(v:'camera'|'phone')=>{setInput(v);setReady(false);setPractice(0);practiceRef.current=0;lastRemote.current=0;setPose(neutralGesture);poseRef.current=neutralGesture;setStatus(v==='camera'?'Opening camera…':'Connect your phone');setReset(x=>x+1)};
 const startPractice=()=>{if(input==='phone'&&!relay.online)return;practiceRef.current=0;setPractice(0);lastPractice.current=0;setPhase('calibration');setStatus(instruction[mode]);setReset(x=>x+1);sendRef.current({type:'cue',mode,level,direction:practiceOrder[0],holdBeats:0,instrument:mode==='angklung'?'Angklung':'',beat:0})};
 useEffect(()=>{if(phase==='calibration'&&practice<nPractice)sendRef.current({type:'cue',mode,level,direction:practiceOrder[practice],holdBeats:0,instrument:mode==='angklung'?'Angklung':'',beat:practice})},[practice,phase,mode,level,nPractice]);
 const startRound=async()=>{if(practiceRef.current<nPractice||!audio.current||!cameraReady)return;const a=audio.current;try{sfx.current??=new AudioContext();void sfx.current.resume().catch(()=>{});victory.current?.pause();ambient.current?.pause();a.currentTime=0;a.volume=musicVolume;await a.play();const r=new MotionRound(mode,chart,track.bpm);roundRef.current=r;setRound(r);setTime(0);seenJudgements.current.clear();lastCue.current=-1;setPhase('playing');phaseRef.current='playing';setStatus('');const amb=new Audio('/audio/forest.mp3');amb.loop=true;amb.volume=ambientVolume;ambient.current=amb;void amb.play().catch(()=>{})}catch{setStatus('Audio could not start. Try again.') }};
 const pause=()=>{audio.current?.pause();ambient.current?.pause();phaseRef.current='paused';setPhase('paused')};
 const resume=async()=>{if(!cameraReady||!audio.current||performance.now()-poseRef.current.at>600){setStatus('Move your controller or show your hand.');return}try{await audio.current.play();void ambient.current?.play().catch(()=>{});phaseRef.current='playing';setPhase('playing')}catch{setStatus('Audio unavailable')}};
 const finish=(r:MotionRound,t:number)=>{r.finalize(t);audio.current?.pause();ambient.current?.pause();phaseRef.current='finished';setPhase('finished');if(r.score>best){setBest(r.score);try{localStorage.setItem('pv-best-'+mode+'-'+song+'-'+level,String(r.score))}catch{}}const v=new Audio('/audio/victory.mp3');v.volume=victoryVolume;victory.current=v;void v.play().catch(()=>{})};
 useEffect(()=>{if(phase!=='playing'||!round)return;let raf=0;const f=(now:number)=>{const a=audio.current;if(!a)return;const t=a.currentTime;
   if(a.ended||t>=60){finish(round,t);return}
   if(document.hidden||now-poseRef.current.at>2000){pause();setStatus('Tracking lost. Reconnect or show your hand, then resume.');return}
   round.advance(t,poseRef.current,now);notifyResults(round);
   if(now-lastPaint.current>=24){lastPaint.current=now;setTime(t)}
   const next=round.cues.find(c=>!round.outcomes.has(c.id)&&c.at-t<2.8);
   if(next&&lastCue.current!==next.id){lastCue.current=next.id;sendRef.current({type:'cue',mode,level,direction:next.direction,holdBeats:next.holdBeats,instrument:next.instrument,beat:next.beat})}
   raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f);return()=>cancelAnimationFrame(raf)
 },[phase,round,mode,level,sfxVolume,musicVolume,best]);
 const pairing=relay.room?new URL('?motion='+relay.room.code+'&game='+mode,location.href).href:'';
 const last=round?[...round.outcomes.values()].at(-1):undefined;
 const playScene=phase==='playing'||phase==='paused';
 const posters=useMemo(()=>round?[motionPoster(mode,round.score,round.accuracy,round.bestCombo,track.title,level)]:[],[round,revision,mode,track.title,level]);
 const resultStars=round?(round.accuracy>=90?3:round.accuracy>=65?2:round.accuracy>=35?1:0):0;
 return <section className={'pv-game pv-'+mode+'-game'} style={{'--scene':'url(/posters/'+(mode)+'.webp)'} as React.CSSProperties}>
 <div className="pv-scene-art"/><div className="pv-game-frame">
 <button className="pv-round-button pv-top-back" onClick={onBack} aria-label="Back">‹</button>
 <div className="pv-game-title"><span>{gameNames[mode]}</span></div>
 {playScene&&round&&<><div className="pv-hud"><div>Score <b>{round.score.toLocaleString('en-US')}</b></div><div>Combo <b>×{round.combo}</b></div><div>Time <b>{Math.max(0,Math.ceil(60-time))}s</b></div><button className="pv-round-button" onClick={pause} aria-label="Pause"><i className="pv-pause-bars"/></button></div><PlayverseArena mode={mode} round={round} time={time} pose={pose} bpm={track.bpm} guide={level===1&&guideMode}/>{last&&time-last.time<.6&&<div key={last.cue.id} className={'pv-grade '+last.grade}>{last.grade.toUpperCase()}</div>}</>}
 {phase==='setup'&&<div className="pv-setup"><h2>Select Level</h2><div className="pv-level-path">{([1,2,3,4] as const).map(n=><button key={n} className={'pv-level '+(n===level?'pv-level-active':'')} onClick={()=>setLevel(n)} aria-pressed={n===level}>{n}</button>)}</div><label className="pv-song-select">Track <select value={song} onChange={e=>setSong(Number(e.target.value) as MotionLevel)}>{([1,2,3,4] as const).map(n=><option key={n} value={n}>{motionTracks[mode][n].title}</option>)}</select></label>{mode==='rhythm'&&level===1&&<label className="pv-guide-toggle"><input type="checkbox" checked={guideMode} onChange={e=>setGuideMode(e.target.checked)}/> Direction hints</label>}<div className="pv-track">{track.title} · {track.bpm} BPM <span>Best: {best.toLocaleString('en-US')}</span></div>
 <div className="pv-input-choices"><button aria-label="Camera" onClick={()=>selectInput('camera')} className={input==='camera'?'pv-selected':''}><span className="pv-camera-icon" aria-hidden="true"><i/></span>Camera</button><button aria-label="Phone" onClick={()=>selectInput('phone')} className={input==='phone'?'pv-selected':''}><span className="pv-phone-icon" aria-hidden="true"><i/></span>Phone</button></div>
 {input==='phone'&&<div className="pv-pair">{pairing&&<QR value={pairing}/>}<div><b>{relay.room?.code??''}</b><span>{relay.online?'Phone connected':relay.status}</span>{pairing&&<button className="pv-text-button" onClick={()=>void navigator.clipboard.writeText(pairing).catch(()=>setStatus('Use the code shown'))}>Copy link</button>}</div></div>}
 <p className="pv-status" role="status">{status}</p><button className="pv-gold-btn" disabled={!input||(input==='phone'&&!relay.online)||(input==='camera'&&!ready)} onClick={startPractice}>Practice</button></div>}
 {phase==='calibration'&&<div className="pv-calibration"><h2>Calibration</h2><div className="pv-calib-count">{Math.min(practice,nPractice)} / {nPractice}</div>
 {mode==='rhythm'?<div className="pv-calib-rhythm"><DirectionTargets active={practiceOrder[practice]??null} pose={pose}/><div className="pv-calib-center"><LiveProp mode={mode} pose={pose}/></div></div>:<div className="pv-calib-prop"><LiveProp mode={mode} pose={pose}/>{mode==='saber'&&practice<nPractice&&<span className="pv-swing-cue" style={{color:cueColors[practiceOrder[practice]]}}>{arrows[practiceOrder[practice]]}</span>}</div>}
 <p className="pv-status">{practice===nPractice?'Ready to play':instruction[mode]}</p><button className="pv-gold-btn" disabled={practice<nPractice||!cameraReady} onClick={()=>void startRound()}>Start</button><button className="pv-text-button" onClick={()=>{setReset(x=>x+1);practiceRef.current=0;setPractice(0);setStatus('Reset neutral position')}}>Recalibrate</button></div>}
 {phase==='paused'&&<div className="pv-pause"><h2>Paused</h2><p>{status}</p><button className="pv-gold-btn" onClick={()=>void resume()}>Resume</button><button className="pv-gold-btn" onClick={()=>{roundRef.current=null;setRound(null);setPhase('setup')}}>Restart</button></div>}
 {phase==='finished'&&round&&<div className="pv-results"><h2>Results</h2><div className="pv-stars">{'★'.repeat(resultStars)}<span>{'☆'.repeat(3-resultStars)}</span></div><strong className="pv-final-score">{round.score.toLocaleString('en-US')}</strong><div className="pv-result-stats"><span>Best Combo <b>×{round.bestCombo}</b></span><span>Accuracy <b>{round.accuracy}%</b></span></div><div className="pv-result-actions"><button className="pv-gold-btn" onClick={()=>{victory.current?.pause();setPhase('setup');roundRef.current=null}}>Play Again</button><button className="pv-gold-btn" onClick={()=>setShareResult(true)}>Share Results</button><button className="pv-gold-btn" onClick={onHome}>Home</button></div></div>}
 {input==='camera'&&<><CameraInput mode={mode} enabled={phase!=='finished'} show={showCamera||phase==='setup'||phase==='calibration'} reset={reset} onGesture={onGesture} onStatus={(m,r)=>{setReady(r);if(phaseRef.current!=='playing')setStatus(m)}}/><button className="pv-camera-toggle" onClick={()=>setShowCamera(x=>!x)} aria-label="Toggle camera preview">◉</button></>}
 {shareResult&&<ResultShare posters={posters} onClose={()=>setShareResult(false)}/>}</div><span hidden>{revision}</span></section>
}
export function MotionControllerApp(){
 const query=new URLSearchParams(location.search),param=query.get('game'),[mode,setMode]=useState<MotionGameId>(param==='saber'||param==='angklung'?param:'rhythm'),[code,setCode]=useState(query.get('motion')??''),[entry,setEntry]=useState(''),[pose,setPose]=useState<Gesture>(neutralGesture),[cue,setCue]=useState<MotionDirection|null>(null),[hold,setHold]=useState(0),[guide,setGuide]=useState(true),[feedback,setFeedback]=useState(''),[sensor,setSensor]=useState(false),[calibrated,setCalibrated]=useState(false),[status,setStatus]=useState('Enable motion sensor'),[mappingStep,setMappingStep]=useState(-1);
 const mapping=useRef<AxisMapping|null>(null),mappingSamples=useRef<AxisPoint[]>([]),gravity=useRef<AxisPoint|null>(null);
 const classifier=useRef(new GestureClassifier()),raw=useRef<{x:number;y:number}|null>(null),base=useRef<{x:number;y:number}|null>(null),seq=useRef(0),lastSend=useRef(0),shakeState=useRef({sign:0,at:0,last:0}),latest=useRef<Gesture>(neutralGesture),modeRef=useRef(mode);modeRef.current=mode;
 const relay=useMotionRelay('controller',!!code,code,data=>{if(data.type==='cue'){if(data.mode==='rhythm'||data.mode==='saber'||data.mode==='angklung')setMode(data.mode);setCue(validDir(data.direction)?data.direction:null);setHold(data.holdBeats??0);setGuide(data.level===1)}if(data.type==='feedback'){setFeedback(data.event==='perfect'?'PERFECT':data.event==='hit'?'GOOD':'MISS');if(data.event!=='miss')navigator.vibrate?.(25);window.setTimeout(()=>setFeedback(''),500)}});
 const sendRef=useRef(relay.send);sendRef.current=relay.send;
 const transmit=(g:Gesture)=>{latest.current=g;setPose(g);const now=performance.now();if(now-lastSend.current<27&&!g.direction)return;lastSend.current=now;sendRef.current({type:'motion',seq:++seq.current,x:g.x,y:g.y,speed:g.shake?1:0,direction:g.direction,held:g.held,slash:g.swing})};
 const enable=async()=>{try{const O=window.DeviceOrientationEvent as typeof DeviceOrientationEvent&{requestPermission?:()=>Promise<string>},M=window.DeviceMotionEvent as typeof DeviceMotionEvent&{requestPermission?:()=>Promise<string>};if(!O&&!M)throw Error('No motion sensor available');const promises=[O?.requestPermission?.(),M?.requestPermission?.()].filter(Boolean);for(const result of await Promise.all(promises))if(result!=='granted')throw Error('Sensor permission denied');setSensor(true);setStatus('Hold the phone comfortably, then calibrate.')}catch(e){setStatus(e instanceof Error?e.message:'Sensor unavailable')}};
 const calibrate=()=>{if(!raw.current&&mode!=='angklung'){setStatus('No sensor samples yet. Move the phone gently.');return}base.current=raw.current?{...raw.current}:{x:0,y:0};classifier.current.reset();shakeState.current={sign:0,at:0,last:0};setCalibrated(true);setStatus('Ready. Follow the arena.');};
 const mapDirections=['left','right','up','down'] as const;
 const captureMapping=()=>{if(!raw.current||!base.current)return;const p={x:angleDelta(raw.current.x,base.current.x),y:angleDelta(raw.current.y,base.current.y)};mappingSamples.current.push(p);if(mappingStep===3){const [l,r,u,d]=mappingSamples.current;const m=mapFromSamples(l,r,u,d);mapping.current=m;classifier.current.reset();setMappingStep(-1);setStatus(m?'Axis mapping saved. Return to neutral.':'Mapping ambiguous. Try larger, distinct tilts.')}else setMappingStep(n=>n+1)};
 useEffect(()=>{if(!sensor)return;
 const rotate=(x:number,y:number)=>{const angle=(screen.orientation?.angle??(window as any).orientation??0)*Math.PI/180;return {x:x*Math.cos(angle)+y*Math.sin(angle),y:-x*Math.sin(angle)+y*Math.cos(angle)}};
 const orient=(e:DeviceOrientationEvent)=>{if(e.beta===null||e.gamma===null||!Number.isFinite(e.beta)||!Number.isFinite(e.gamma))return;const r=rotate(e.gamma,e.beta);raw.current=r;if(!base.current)return;const m=modeRef.current;if(m==='angklung')return;const axis=applyAxisMapping({x:angleDelta(r.x,base.current.x),y:angleDelta(r.y,base.current.y)},mapping.current);const g=classifier.current.sample(clamp(axis.x),clamp(axis.y),performance.now(),m);transmit(g)};
 const motion=(e:DeviceMotionEvent)=>{if(!base.current||modeRef.current!=='angklung')return;const linear=e.acceleration;const a=linear&&linear.x!==null&&linear.y!==null?linear:e.accelerationIncludingGravity;if(!a||a.x===null||a.y===null)return;let r=rotate(a.x,a.y);if(!(linear&&linear.x!==null&&linear.y!==null)){if(!gravity.current)gravity.current={...r};gravity.current.x+=.08*(r.x-gravity.current.x);gravity.current.y+=.08*(r.y-gravity.current.y);r={x:r.x-gravity.current.x,y:r.y-gravity.current.y}}const now=performance.now(),st=shakeState.current,sign=Math.abs(r.x)>1.4?Math.sign(r.x):0;let d:MotionDirection|null=null;if(sign&&st.sign&&sign!==st.sign&&now-st.at<650&&now-st.at>45){st.last=now;d=sign<0?'left':'right'}if(sign&&sign!==st.sign){st.sign=sign;st.at=now}transmit({x:clamp(r.x/6),y:0,held:null,direction:d,swing:false,shake:now-st.last<420,at:now})};
 window.addEventListener('deviceorientation',orient);window.addEventListener('devicemotion',motion);return()=>{window.removeEventListener('deviceorientation',orient);window.removeEventListener('devicemotion',motion)}
 },[sensor]);
 useEffect(()=>{base.current=null;mapping.current=null;gravity.current=null;setMappingStep(-1);setCalibrated(false);classifier.current.reset()},[mode]);
 const connected=relay.online;
 return <section className={'pv-phone pv-phone-'+mode} style={{'--scene':'url(/posters/'+mode+'.webp)'} as React.CSSProperties}><div className="pv-scene-art"/><div className="pv-phone-ui"><div className="pv-phone-title">{gameNames[mode]}</div><div className={'pv-connection '+(connected?'pv-online':'')}>{connected?'● Connected':'○ '+relay.status}</div>
 {!code?<form className="pv-join" onSubmit={e=>{e.preventDefault();if(entry.length===6)setCode(entry)}}><label>Stage code<input inputMode="numeric" maxLength={6} value={entry} onChange={e=>setEntry(e.target.value.replace(/[^0-9]/g,''))}/></label><button className="pv-gold-btn" disabled={entry.length!==6}>Connect</button></form>:<>
 <div className="pv-phone-control">{mode==='rhythm'?<><DirectionTargets active={cue} pose={pose} guide={guide}/><LiveProp mode={mode} pose={pose}/></>:<><LiveProp mode={mode} pose={pose}/>{mode==='saber'&&cue&&<span className="pv-swing-cue" style={{color:cueColors[cue]}}>{arrows[cue]}</span>}</>}</div>
 {hold>0&&<span className="pv-phone-hold">{mode==='angklung'?'Keep shaking':'Hold position'} · {hold} beats</span>}
 {feedback&&<b className="pv-phone-feedback">{feedback}</b>}
 <div className="pv-phone-bottom"><span>{status}</span>{!sensor?<button className="pv-gold-btn" disabled={!connected} onClick={()=>void enable()}>Enable Motion</button>:<button className="pv-gold-btn" onClick={calibrate}>{calibrated?'Recalibrate':'Calibrate'}</button>}{calibrated&&mode!=='angklung'&&<>{mappingStep<0?<button className="pv-text-button" onClick={()=>{mappingSamples.current=[];setMappingStep(0)}}>Map directions</button>:<><span>Tilt and hold {mapDirections[mappingStep]}, then capture.</span><button className="pv-gold-btn" onClick={captureMapping}>Capture {mapDirections[mappingStep]}</button><button className="pv-text-button" onClick={()=>setMappingStep(-1)}>Cancel mapping</button></>}</>}</div>
 </>}
 </div></section>
}
