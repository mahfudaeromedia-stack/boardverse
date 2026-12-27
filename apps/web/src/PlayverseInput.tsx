import React,{useEffect,useRef} from 'react';
import type {HandLandmarker} from '@mediapipe/tasks-vision';
import {GestureClassifier,clamp,neutralGesture,type Gesture} from '../../../packages/games/playverse-motion';
import type {MotionGameId} from '../../../packages/games/motion';
import wasmLoader from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.js?url';
import wasmBinary from '../../../node_modules/@mediapipe/tasks-vision/wasm/vision_wasm_internal.wasm?url';
export type TrackedHand={x:number;y:number;fps:number;hand:string};
export function CameraInput({mode,enabled,show,reset,onGesture,onStatus,onTrack,sensitivity=1}:{mode:MotionGameId;enabled:boolean;show:boolean;reset:number;onGesture:(g:Gesture)=>void;onStatus:(v:string,ready:boolean)=>void;onTrack?:(h:TrackedHand|null)=>void;sensitivity?:number}){
 const video=useRef<HTMLVideoElement>(null),callbacks=useRef({onGesture,onStatus,onTrack,sensitivity});callbacks.current={onGesture,onStatus,onTrack,sensitivity};
 const origin=useRef<{x:number;y:number}|null>(null),classifier=useRef(new GestureClassifier());
 useEffect(()=>{origin.current=null;classifier.current.reset()},[reset,mode]);
 useEffect(()=>{if(!enabled)return;let alive=true,stream:MediaStream|null=null,model:HandLandmarker|null=null,raf=0,last=-1,seen=false,lastFrame=0,filtered:{x:number;y:number}|null=null,failures=0,lostAt=0;
  const status=(m:string,v=false)=>callbacks.current.onStatus(m,v);
  const init=async()=>{try{
   status('Opening camera…');if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera requires HTTPS and permission.');
   stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});
   if(!alive){stream.getTracks().forEach(t=>t.stop());return}
   const v=video.current;if(!v)throw Error('Camera preview unavailable');v.srcObject=stream;await v.play();
   status('Loading hand model…');const mp=await import('@mediapipe/tasks-vision');
   const vision={wasmLoaderPath:wasmLoader,wasmBinaryPath:wasmBinary};
   const path='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
   const opts={runningMode:'VIDEO' as const,numHands:1,minHandDetectionConfidence:.45,minHandPresenceConfidence:.45,minTrackingConfidence:.45};
   try{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath:path,delegate:'GPU'}})}catch{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath:path,delegate:'CPU'}})}
   if(!alive){model.close();return}status('Show one hand');
   const tick=()=>{if(!alive||!model)return;try{if(v.readyState>=2&&v.currentTime!==last){last=v.currentTime;const now=performance.now(),result=model.detectForVideo(v,now),points=result.landmarks[0];if(points){
    const p=points[9],x=1-p.x,y=p.y; // mirrored screen coordinates match preview
    if(!filtered||now-lostAt<80)filtered={x,y};else{filtered.x+=(x-filtered.x)*.72;filtered.y+=(y-filtered.y)*.72}
    if(!origin.current)origin.current={...filtered};if(!seen){seen=true;classifier.current.reset();status('Hand detected',true)}
    const o=origin.current,scale=callbacks.current.sensitivity/.22;
    callbacks.current.onTrack?.({x,y,fps:lastFrame?Math.round(1000/Math.max(1,now-lastFrame)):0,hand:result.handedness[0]?.[0]?.categoryName??'Hand'});lastFrame=now;
    callbacks.current.onGesture(classifier.current.sample(clamp((filtered.x-o.x)*scale),clamp((filtered.y-o.y)*scale),now,mode));failures=0;
   }else if(seen){seen=false;lostAt=now;filtered=null;classifier.current.reset();callbacks.current.onTrack?.(null);callbacks.current.onGesture({...neutralGesture,at:0});status('Hand not detected')}}}catch(e){if(++failures>=5){status('Tracking interrupted: reopen camera');callbacks.current.onTrack?.(null);return}}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)
  }catch(e){if(alive)status('Camera/model unavailable: '+(e instanceof Error?e.message:String(e)))} };void init();
  return()=>{alive=false;cancelAnimationFrame(raf);model?.close();stream?.getTracks().forEach(t=>t.stop());origin.current=null;classifier.current.reset();callbacks.current.onTrack?.(null)}
 },[enabled,mode]);
 return enabled?<video className={'pv-camera-preview '+(show?'pv-preview-visible':'')} ref={video} muted playsInline autoPlay aria-label="Local mirrored camera preview"/>:null;
}
