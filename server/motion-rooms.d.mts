export class MotionRooms{
 middleware(): (request:any,response:any,next:()=>void)=>Promise<void>;
 attach(request:any,socket:any,head:any):boolean;
}
