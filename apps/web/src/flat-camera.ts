import {useLayoutEffect,useRef,useState} from 'react';
import {boundFlat,panBy,unprojectFlat,zoomAt,type FlatCamera,type XY} from '../../../packages/engines/board-camera';
import {shortestAngle} from '../../../packages/engines/ludo-presentation';
/** Shared compatibility camera. One gesture never dispatches a pawn click and a drag. */
export function useFlatCamera(canvas:React.RefObject<HTMLCanvasElement|null>,enabled:boolean,target:number,reset:number,onTap:(point:XY)=>void,onTurning:(moving:boolean)=>void){
 const initial=()=>({x:0,y:0,zoom:1,angle:target});
 const [frame,setFrame]=useState<FlatCamera>(initial),ref=useRef(frame),manual=useRef(false),targetRef=useRef(target),tap=useRef(onTap),turn=useRef(onTurning),timer=useRef<ReturnType<typeof setTimeout>|null>(null),[autoTurn,setAutoTurn]=useState(false);
 targetRef.current=target;tap.current=onTap;turn.current=onTurning;
 function publish(next:FlatCamera){ref.current=next;setFrame(next)}
 function stopTurn(){if(timer.current){clearTimeout(timer.current);timer.current=null}setAutoTurn(false);turn.current(false)}
 useLayoutEffect(()=>{if(!enabled)return;manual.current=false;stopTurn();publish(initial());return()=>{if(timer.current){clearTimeout(timer.current);timer.current=null}turn.current(false)}},[enabled,reset]);
 useLayoutEffect(()=>{if(!enabled||manual.current)return;const delta=shortestAngle(ref.current.angle,target);if(Math.abs(delta)<.001)return;stopTurn();setAutoTurn(true);turn.current(true);publish({...ref.current,angle:ref.current.angle+delta});timer.current=setTimeout(stopTurn,1800)},[enabled,target,reset]);
 useLayoutEffect(()=>{
  const node=canvas.current,stage=node?.parentElement;if(!enabled||!node||!stage)return;
  const points=new Map<number,XY>();let blocked=false,dragged=false,origin:XY|null=null;
  const local=(e:{clientX:number;clientY:number})=>{const r=stage.getBoundingClientRect();return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}};
  const bounded=(f:FlatCamera)=>boundFlat(f,stage.clientWidth,stage.clientHeight,node.clientWidth);
  const apply=(f:FlatCamera)=>{manual.current=true;publish(bounded(f))};
  const wheel=(e:WheelEvent)=>{e.preventDefault();if(timer.current)return;apply(zoomAt(ref.current,Math.exp(-e.deltaY*(e.deltaMode===1?.035:e.deltaMode===2?.2:.0015)),local(e)))};
  const down=(e:PointerEvent)=>{if(timer.current)return;if(e.pointerType==='mouse'&&e.button!==0&&e.button!==2)return;e.preventDefault();if(!points.size){blocked=e.button!==0;dragged=false;origin=local(e)}points.set(e.pointerId,local(e));if(points.size>1){blocked=true;dragged=true}node.setPointerCapture(e.pointerId)};
  const move=(e:PointerEvent)=>{const prev=points.get(e.pointerId);if(!prev)return;const next=local(e),other=[...points].find(([id])=>id!==e.pointerId)?.[1];points.set(e.pointerId,next);
   if(other){const a={x:(prev.x+other.x)/2,y:(prev.y+other.y)/2},b={x:(next.x+other.x)/2,y:(next.y+other.y)/2};apply(zoomAt(ref.current,Math.hypot(next.x-other.x,next.y-other.y)/Math.max(1,Math.hypot(prev.x-other.x,prev.y-other.y)),a,b));return}
   if(!dragged&&origin&&Math.hypot(next.x-origin.x,next.y-origin.y)>6){dragged=true;apply(panBy(ref.current,next.x-origin.x,next.y-origin.y));return}
   if(dragged)apply(panBy(ref.current,next.x-prev.x,next.y-prev.y))
  };
  const end=(e:PointerEvent)=>{if(!points.has(e.pointerId))return;move(e);points.delete(e.pointerId);if(!points.size&&!blocked&&!dragged&&e.type==='pointerup')tap.current(unprojectFlat(ref.current,local(e),Math.max(1,node.clientWidth)));if(!points.size)origin=null};
  const cancel=(e:PointerEvent)=>{points.delete(e.pointerId);blocked=true;if(!points.size)origin=null};
  const context=(e:Event)=>e.preventDefault();
  node.addEventListener('wheel',wheel,{passive:false});node.addEventListener('pointerdown',down);node.addEventListener('pointermove',move);node.addEventListener('pointerup',end);node.addEventListener('pointercancel',cancel);node.addEventListener('lostpointercapture',cancel);node.addEventListener('contextmenu',context);
  const ro=new ResizeObserver(()=>publish(bounded(ref.current)));ro.observe(stage);
  return()=>{ro.disconnect();node.removeEventListener('wheel',wheel);node.removeEventListener('pointerdown',down);node.removeEventListener('pointermove',move);node.removeEventListener('pointerup',end);node.removeEventListener('pointercancel',cancel);node.removeEventListener('lostpointercapture',cancel);node.removeEventListener('contextmenu',context)}
 },[enabled,reset]);
 return {transform:`translate(${frame.x}px,${frame.y}px) rotate(${frame.angle}rad) scale(${frame.zoom})`,transition:autoTurn?'transform 1.8s ease-in-out':'none'};
}
