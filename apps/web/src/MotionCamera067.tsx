import {useEffect,useRef} from 'react';
import type {HandLandmarker} from '@mediapipe/tasks-vision';
import type {MotionGameId} from '../../../packages/games/motion';
import {clamp,emptyInput,recognizeFingers,StablePose,ShakeInput,type LiveInput} from '../../../packages/games/motion-v067';
import {AdaptiveHandFilter} from '../../../packages/games/motion-quality';
import wasmLoader from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmBinary from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';
export function MotionCamera067({mode,show,onInput,onStatus}:{mode:MotionGameId;show:boolean;onInput:(p:LiveInput)=>void;onStatus:(s:string)=>void}){
 const video=useRef<HTMLVideoElement>(null),cb=useRef({onInput,onStatus});cb.current={onInput,onStatus};
 useEffect(()=>{let alive=true,stream:MediaStream|undefined,model:HandLandmarker|undefined,raf=0,frame=-1,seen=false,old:{x:number;y:number;at:number}|null=null,errors=0;const stable=new StablePose(),shake=new ShakeInput(),filter=new AdaptiveHandFilter();
 const lost=()=>{if(seen){seen=false;old=null;stable.reset();shake.reset();filter.reset();cb.current.onInput({...emptyInput,at:performance.now()});cb.current.onStatus('Show one hand in the camera')}};
 void(async()=>{try{cb.current.onStatus('Opening camera…');stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});if(!alive){stream.getTracks().forEach(t=>t.stop());return}
 const v=video.current!;v.srcObject=stream;await v.play();cb.current.onStatus('Loading hand tracking…');const mp=await import('@mediapipe/tasks-vision');if(!alive)return;const vision={wasmLoaderPath:wasmLoader,wasmBinaryPath:wasmBinary};const modelAssetPath='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';const opts={runningMode:'VIDEO' as const,numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5};
 try{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath,delegate:'GPU'}})}catch{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath,delegate:'CPU'}})}
 if(!alive){model.close();return}cb.current.onStatus('Show one hand in the camera');
 const tick=()=>{if(!alive||!model)return;try{if(document.hidden){lost();raf=requestAnimationFrame(tick);return}if(v.readyState>=2&&v.currentTime!==frame){frame=v.currentTime;const at=performance.now(),r=model.detectForVideo(v,at),p=r.landmarks[0];if(!p)lost();else{const center=p[9],raw={x:clamp((.5-center.x)*2.8),y:clamp((center.y-.5)*2.8)},filtered=filter.sample(raw,at)??raw,{x,y}=mode==='angklung'?raw:filtered;if(!seen){seen=true;cb.current.onStatus('Hand tracked')}
 let input:LiveInput={...emptyInput,x,y,at,valid:true};
 if(mode==='rhythm'){const points=r.worldLandmarks[0]??p.map(q=>({...q,x:q.x*v.videoWidth/v.videoHeight}));const f=recognizeFingers(points);input={...input,...stable.sample(f.direction,at),fingers:f.count}}
 if(mode==='angklung'&&old){const dt=Math.max(.016,(at-old.at)/1000);input={...shake.sample((x-old.x)/dt,(y-old.y)/dt,at,1.7),x,y}}
 old={x,y,at};cb.current.onInput(input);errors=0}}
 }catch{if(++errors>4){lost();cb.current.onStatus('Hand tracking interrupted. Reopen camera.');return}}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)
 }catch(e){stream?.getTracks().forEach(t=>t.stop());if(alive)cb.current.onStatus('Camera unavailable: '+(e instanceof Error?e.message:String(e)))}})();
 const hidden=()=>{if(document.hidden)lost()};document.addEventListener('visibilitychange',hidden);return()=>{alive=false;document.removeEventListener('visibilitychange',hidden);cancelAnimationFrame(raf);model?.close();stream?.getTracks().forEach(t=>t.stop());if(video.current)video.current.srcObject=null}
 },[mode]);
 return <video className={'mv67-camera '+(show?'visible':'')} ref={video} muted autoPlay playsInline aria-label="Mirrored hand tracking preview"/>
}
