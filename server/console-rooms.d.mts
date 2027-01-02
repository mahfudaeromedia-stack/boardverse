import type {IncomingMessage,ServerResponse} from 'node:http';
export class ConsoleRooms { handle(action:string,p:Record<string,unknown>,now?:number):any; middleware(): (req:IncomingMessage,res:ServerResponse,next:()=>void)=>void }
