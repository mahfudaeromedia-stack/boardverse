import {GestureTargetLock,type GestureMode} from '../../../packages/games/gesture-lock';
import {useEffect,useRef,useState,type RefObject} from 'react';
import type {HandLandmarker} from '@mediapipe/tasks-vision';
import wasmLoader from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmBinary from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';
// Tracks an actual board surface, using current DOM bounds instead of a second button grid.
export function CongklakCamera({board,disabled,onPick,auto=false}:{board:RefObject<HTMLDivElement|null>;disabled:boolean;onPick:(i:number)=>void;auto?:boolean}){
 const [enabled,setEnabled]=useState(auto),[preview,setPreview]=useState(true),[large,setLarge]=useState(false),[status,setStatus]=useState('Camera off'),[cal,setCal]=useState(0),[gesture,setGesture]=useState<GestureMode>('pinch');
 const vid=useRef<HTMLVideoElement>(null),cursor=useRef<HTMLDivElement>(null),latest=useRef({disabled,onPick,gesture});latest.current={disabled,onPick,gesture};
 const neutral=useRef<{x:number;y:number}|null>(null),point=useRef<{x:number;y:number}|null>(null);
 useEffect(()=>{neutral.current=point.current?{...point.current}:null},[cal]);
 useEffect(()=>{if(!enabled)return;let live=true,stream:MediaStream|undefined,model:HandLandmarker|undefined,raf=0,last=0,had=false;const lock=new GestureTargetLock();
 const clear=()=>{lock.reset();point.current=null;if(cursor.current)cursor.current.style.visibility='hidden';board.current?.querySelectorAll('.camera-target').forEach(el=>el.classList.remove('camera-target'));if(had){had=false;setStatus('Show your hand to the camera')}};
 void(async()=>{try{setStatus('Opening camera…');stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});if(!live){stream.getTracks().forEach(t=>t.stop());return}const v=vid.current!;v.srcObject=stream;await v.play();setStatus('Loading hand tracker…');const mp=await import('@mediapipe/tasks-vision');if(!live)return;
 const config={runningMode:'VIDEO' as const,numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55};
 const files={wasmLoaderPath:wasmLoader,wasmBinaryPath:wasmBinary},modelAssetPath='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
 try{model=await mp.HandLandmarker.createFromOptions(files,{...config,baseOptions:{modelAssetPath,delegate:'GPU'}})}catch{model=await mp.HandLandmarker.createFromOptions(files,{...config,baseOptions:{modelAssetPath,delegate:'CPU'}})}
 if(!live){model.close();return}setStatus('Show your hand. Point and pinch to pick up seeds.');
 let frame=-1;const tick=(now:number)=>{if(!live)return;if(now-last>55&&v.readyState>=2&&v.currentTime!==frame){last=now;frame=v.currentTime;try{const p=model!.detectForVideo(v,now).landmarks[0],b=board.current;if(!p||!b||document.hidden){clear()}else{
  if(!had){had=true;setStatus('Hand detected · point, open, then pinch')}
  const raw={x:1-(p[5].x+p[9].x)/2,y:(p[5].y+p[9].y)/2};point.current=raw;const n=neutral.current??{x:.5,y:.5};
  const nx=Math.max(0,Math.min(1,.5+(raw.x-n.x)*2.35)),ny=Math.max(0,Math.min(1,.5+(raw.y-n.y)*2.35)),r=b.getBoundingClientRect(),x=r.left+nx*r.width,y=r.top+ny*r.height;
  const el=[...b.querySelectorAll<HTMLButtonElement>('button[data-pit]')].find(e=>{const q=e.getBoundingClientRect();return !e.disabled&&x>=q.left&&x<=q.right&&y>=q.top&&y<=q.bottom&&Math.hypot((x-q.left-q.width/2)/(q.width/2),(y-q.top-q.height/2)/(q.height/2))<=1.1});
  const idx=el?Number(el.dataset.pit):-1;
  const palm=Math.hypot(p[0].x-p[9].x,p[0].y-p[9].y)||.01,pinch=Math.hypot(p[4].x-p[8].x,p[4].y-p[8].y)/palm;
  const grip=[8,12,16,20].reduce((n,i)=>n+Math.hypot(p[i].x-p[0].x,p[i].y-p[0].y)/palm,0)/4;
  const closure=latest.current.gesture==='grip'?Math.max(0,Math.min(1,(grip-.7)/.9)):pinch;
  const hit=lock.sample(idx,closure,now,latest.current.gesture,!latest.current.disabled);
  const target=b.querySelector<HTMLButtonElement>('button[data-pit="'+hit.target+'"]');b.querySelectorAll('.camera-target').forEach(e=>{if(e!==target)e.classList.remove('camera-target')});if(!latest.current.disabled)target?.classList.add('camera-target');
  if(cursor.current){const q=target?.getBoundingClientRect();cursor.current.style.visibility=latest.current.disabled?'hidden':'visible';cursor.current.style.left=(q?q.left+q.width/2:x)+'px';cursor.current.style.top=(q?q.top+q.height/2:y)+'px';cursor.current.classList.toggle('pinching',closure<.34)}
  if(hit.pick!==null&&target&&!target.disabled)latest.current.onPick(hit.pick);

 }}catch{clear();setStatus('Tracking interrupted. Restart camera.');return}}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);
 }catch{if(live)setStatus('Camera unavailable. Use touch, or check permissions and HTTPS.')}})();
 return()=>{live=false;cancelAnimationFrame(raf);model?.close();stream?.getTracks().forEach(t=>t.stop());clear()};
 },[enabled,board]);
 return <div className="cq-camera"><div className="cq-camera-actions"><button className="table-action" onClick={()=>{setEnabled(e=>!e);if(enabled)setStatus('Camera off')}}>{enabled?'Close camera':'Start camera'}</button>{enabled&&<><label>Gesture <select value={gesture} onChange={e=>setGesture(e.target.value as GestureMode)}><option value="pinch">Pinch</option><option value="grip">Grip</option><option value="dwell">Dwell</option></select></label><button className="table-action" onClick={()=>setCal(c=>c+1)}>Center hand</button><button className="table-action" onClick={()=>setPreview(v=>!v)}>{preview?'Hide preview':'Show preview'}</button>{preview&&<button className="table-action" onClick={()=>setLarge(v=>!v)}>{large?'Small preview':'Large preview'}</button>}</>}<span role="status">{status}</span></div>{enabled&&<><video className={'cq-camera-preview '+(large?'large ':'')+(!preview?'hidden':'')} ref={vid} autoPlay playsInline muted/><div ref={cursor} className="cq-camera-cursor" aria-hidden="true"/></>}</div>
}
