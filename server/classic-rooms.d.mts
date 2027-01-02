import type {IncomingMessage,ServerResponse} from 'node:http';
export class ClassicRooms {constructor(clock?:()=>number);middleware(): (req:IncomingMessage,res:ServerResponse,next:()=>void)=>Promise<void>;handle(route:string,data:any):any}
