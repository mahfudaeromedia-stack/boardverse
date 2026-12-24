import {square} from '../games/boards';
import type {Point} from '../game-core/types';
// Exact ordered route pairs from approved Boardverse_Snakes_Ladders_Visual_03.
export const approvedSnakes=[[77,27],[96,80],[44,15],[30,8],[88,70],[58,40],[68,31],[38,20]];
export const approvedLadders=[[60,78],[33,66],[2,24],[71,93],[76,94],[14,45],[41,63],[32,67]];
export const jungleDock=(id:number,count:number)=>{const a=id*2*Math.PI/count;return {x:(-2.8*Math.cos(a)-7.35*Math.sin(a))/1.2,z:(7.35*Math.cos(a)-2.8*Math.sin(a))/1.2}};
export function approvedSnakeCurve(a:Point,b:Point):Point[]{
 const i=approvedSnakes.findIndex(([start,end])=>{const p=square(start),q=square(end);return p.x===a.x&&p.y===a.y&&q.x===b.x&&q.y===b.y});
 const freq=[2.3,1.6,1.25,1.8,1.45,1.15,1.4,1.55][Math.max(i,0)],amp=[.47,.44,.40,.33,.37,.38,.40,.36][Math.max(i,0)]/1.2;
 const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,sign=i%2?1:-1;
 return Array.from({length:41},(_,j)=>{const t=j/40,w=sign*amp*Math.sin(2*Math.PI*freq*t)*Math.sin(Math.PI*t);return {x:a.x+dx*t-dy/len*w,y:a.y+dy*t+dx/len*w}});
}
