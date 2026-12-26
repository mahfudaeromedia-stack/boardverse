import React,{useEffect,useRef} from 'react';
import type {HandLandmarker} from '@mediapipe/tasks-vision';
import {GestureClassifier,clamp,type Gesture} from '../../../packages/games/playverse-motion';
import type {MotionGameId} from '../../../packages/games/motion';
export function CameraInput({mode,enabled,show,reset,onGesture,onStatus}:{mode:MotionGameId;enabled:boolean;show:boolean;reset:number;onGesture:(g:Gesture)=>void;onStatus:(v:string,ready:boolean)=>void}){
 const video=useRef<HTMLVideoElement>(null),callbacks=useRef({onGesture,onStatus});callbacks.current={onGesture,onStatus};
 const origin=useRef<{x:number;y:number}|null>(null),classifier=useRef(new GestureClassifier());
 useEffect(()=>{origin.current=null;classifier.current.reset()},[reset,mode]);
 useEffect(()=>{if(!enabled)return;let alive=true,stream:MediaStream|null=null,model:HandLandmarker|null=null,raf=0,last=-1,seen=false;
  const status=(m:string,v=false)=>callbacks.current.onStatus(m,v);
  const init=async()=>{try{
   status('Opening camera…');if(!navigator.mediaDevices?.getUserMedia)throw Error('Camera requires HTTPS and permission.');
   stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});
   if(!alive){stream.getTracks().forEach(t=>t.stop());return}
   const v=video.current;if(!v)throw Error('Camera preview unavailable');v.srcObject=stream;await v.play();
   status('Loading hand tracking…');const mp=await import('@mediapipe/tasks-vision');
   const vision=await mp.FilesetResolver.forVisionTasks('https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.4.0/wasm');
   const path='https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
   const opts={runningMode:'VIDEO' as const,numHands:1,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5};
   try{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath:path,delegate:'GPU'}})}catch{model=await mp.HandLandmarker.createFromOptions(vision,{...opts,baseOptions:{modelAssetPath:path,delegate:'CPU'}})}
   if(!alive){model.close();return}status('Show one hand');
   const tick=()=>{if(!alive||!model)return;try{if(v.readyState>=2&&v.currentTime!==last){last=v.currentTime;const points=model.detectForVideo(v,performance.now()).landmarks[0];if(points){const p=points[9],x=1-p.x,y=p.y;if(!origin.current)origin.current={x,y};if(!seen){seen=true;status('Hand detected',true)}const o=origin.current;callbacks.current.onGesture(classifier.current.sample(clamp((x-o.x)/.22),clamp((y-o.y)/.22),performance.now(),mode))}else if(seen){seen=false;classifier.current.reset();status('Hand out of view') }} }catch(e){status('Tracking interrupted');return}raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick)
  }catch(e){if(alive)status(e instanceof Error?e.message:'Camera unavailable')}};void init();
  return()=>{alive=false;cancelAnimationFrame(raf);model?.close();stream?.getTracks().forEach(t=>t.stop());origin.current=null;classifier.current.reset()}
 },[enabled,mode]);
 return enabled?<video className={'pv-camera-preview '+(show?'pv-preview-visible':'')} ref={video} muted playsInline autoPlay aria-label="Local camera preview"/>:null;
}
