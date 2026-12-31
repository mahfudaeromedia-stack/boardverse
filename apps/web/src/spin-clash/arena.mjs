// Shared, differentiable height fields used by both physics and rendering.
// Units: centimetres. No hidden steering to force a hit.
export const R=23;
export const ARENAS={
 gravity:{name:'Gravity Bowl',description:'Deep continuous basin · steep bank returns tops to centre',rise:6.4,gates:[],wall:.58,friction:1.00,color:0x566b7a,accent:0x4be3e9},
 cyclone:{name:'Cyclone Arena',description:'Annular ridge · fast outer orbit and inner bowl',rise:3.5,gates:[],wall:.68,friction:.79,color:0x536879,accent:0x9a8dff},
 knockout:{name:'Knockout Arena',description:'Four lowered exit channels · ring-out opportunities',rise:3.8,gates:[0,Math.PI/2,Math.PI,3*Math.PI/2],gateWidth:.30,wall:.65,friction:.89,color:0x646471,accent:0xffa54b},
 chaos:{name:'Chaos Arena',description:'Asymmetric slopes · shifting paths, two exits',rise:5.1,gates:[Math.PI*.2,Math.PI*1.2],gateWidth:.32,wall:.56,friction:1.07,color:0x526b60,accent:0x7dffb2}
};
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export function distanceToGate(id,a){const g=ARENAS[id].gates;return g.length?Math.min(...g.map(x=>Math.abs(wrap(a-x)))):Infinity}
export function gateAt(id,a){return distanceToGate(id,a)<(ARENAS[id].gateWidth??0)}
function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
export function height(id,x,z){
 const r=Math.hypot(x,z),t=Math.min(r/R,1),a=Math.atan2(z,x),p=ARENAS[id];
 let y;
 if(id==='gravity')y=p.rise*t*t;
 else if(id==='cyclone'){
  // Smooth ridge near r=12cm; outer lane lower than the ridge locally.
  const ridge=1.05*Math.exp(-Math.pow((t-.53)/.13,2));
  y=p.rise*t*t+ridge;
 }else if(id==='knockout')y=p.rise*t*t-2.4*smooth((t-.60)/.40)*Math.exp(-Math.pow(distanceToGate(id,a)/.28,2));
 else y=p.rise*t*t + 1.48*t*t*Math.sin(3*a+.7) + .75*t*t*Math.cos(2*a-1.2)-1.2*smooth((t-.60)/.40)*Math.exp(-Math.pow(distanceToGate(id,a)/.28,2));
 // Slot extends downwards outside the open edge. Closed edge stays level for collision evaluation.
 if(r>R&&gateAt(id,a))y-=Math.min(3,(r-R)*.55);
 return y;
}
export function slope(id,x,z){const d=.035;return {x:(height(id,x+d,z)-height(id,x-d,z))/(2*d),z:(height(id,x,z+d)-height(id,x,z-d))/(2*d)}}
export function wallSegments(id,steps=240){
 const result=[];let run=[];
 // angle parameter starts in a gate for open arenas, or fully joined for closed ones
 const start=ARENAS[id].gates[0]??0;
 for(let i=0;i<=steps;i++){const a=start+2*Math.PI*i/steps;if(!gateAt(id,a)){run.push(a)}else if(run.length){result.push(run);run=[]}}
 if(run.length)result.push(run);return result.filter(x=>x.length>1)
}
