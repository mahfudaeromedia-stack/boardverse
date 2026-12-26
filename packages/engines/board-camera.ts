import {MOUSE,TOUCH} from 'three';
import type {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export function configureBoardControls(controls:OrbitControls,flat:boolean){
 controls.enablePan=true;controls.enableRotate=!flat;controls.zoomToCursor=true;controls.screenSpacePanning=true;
 controls.mouseButtons={LEFT:flat?MOUSE.PAN:MOUSE.ROTATE,MIDDLE:MOUSE.DOLLY,RIGHT:MOUSE.PAN};
 controls.touches={ONE:flat?TOUCH.PAN:TOUCH.ROTATE,TWO:TOUCH.DOLLY_PAN};
}
export type XY={x:number;y:number};
export type FlatCamera={x:number;y:number;zoom:number;angle:number};
export const limitZoom=(z:number)=>Math.max(.65,Math.min(5,z));
export function zoomAt(camera:FlatCamera,factor:number,anchor:XY,nextAnchor=anchor):FlatCamera{
 const zoom=limitZoom(camera.zoom*factor),ratio=zoom/camera.zoom;
 return {...camera,zoom,x:nextAnchor.x-(anchor.x-camera.x)*ratio,y:nextAnchor.y-(anchor.y-camera.y)*ratio};
}
export function panBy(camera:FlatCamera,dx:number,dy:number):FlatCamera{return {...camera,x:camera.x+dx,y:camera.y+dy}}
export function boundFlat(camera:FlatCamera,width:number,height:number,side:number):FlatCamera{
 const half=side*camera.zoom/2,limit=(n:number)=>Math.max(0,half+n/2-Math.min(n,side)*.18);
 return {...camera,x:Math.max(-limit(width),Math.min(limit(width),camera.x)),y:Math.max(-limit(height),Math.min(limit(height),camera.y))};
}
/** Inverse CSS translate/rotate/scale, with screen coordinates relative to board stage center. */
export function unprojectFlat(camera:FlatCamera,point:XY,side:number):XY{
 const x=(point.x-camera.x)/(side*camera.zoom),y=(point.y-camera.y)/(side*camera.zoom),c=Math.cos(camera.angle),s=Math.sin(camera.angle);
 return {x:x*c+y*s+.5,y:-x*s+y*c+.5};
}
