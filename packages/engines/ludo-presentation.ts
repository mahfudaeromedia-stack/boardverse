import {playerSeat} from '../games/boards';
/** World coordinates follow board-render's x/east and z/south convention. */
export function ludoSeatView(count:number,id:number,n=15){
 const seat=playerSeat(count,id);
 const bearing=[-3*Math.PI/4,3*Math.PI/4,Math.PI/4,-Math.PI/4][seat];
 const edge=n/2+.74,along=n/2-2.7;
 const dock=[[-along,-edge],[edge,-along],[along,edge],[-edge,along]][seat];
 return {seat,bearing,flatBearing:bearing+Math.PI/4,dock:{x:dock[0],z:dock[1]}};
}
export const shortestAngle=(from:number,to:number)=>Math.atan2(Math.sin(to-from),Math.cos(to-from));
export function relativeLudoSeat(count:number,id:number,active:number){
 return (playerSeat(count,id)-playerSeat(count,active)+4)%4;
}
