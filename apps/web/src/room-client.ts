import type {Action,State} from '../../../packages/game-core/types';
import type {Wallet} from '../../../packages/game-core/wallet';
import type {RollReplay} from '../../../packages/engines/physical-roll';
export type Credentials={code:string;token:string;mode:'shared'|'personal';seat?:number};
export type PaymentRequest={id:string;actor:number;amount:number;reason:string;wallet:Wallet;manual:boolean;debit:boolean};
export type Snapshot={epoch:number;state:State;visual?:State|null;busy:boolean;ready:boolean;rolling:boolean;revealing?:boolean;result?:{actor:string;dice:number[];message:string}|null;receipt?:PaymentRequest|null;shake?:number;replay?:RollReplay|null};
export type RoomCommand={kind:'shake'|'roll'|'action'|'payment';seat:number;id:number;time:number;epoch?:number;turn?:number;phase?:string;power?:number;direction?:[number,number];action?:Action;notes?:Wallet;paymentId?:string};
export type RoomPlayer={id:number;name:string;claimed:boolean;bot?:boolean};
export async function roomCall<T>(route:string,payload:unknown):Promise<T>{const response=await fetch('/api/boardverse/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store',signal:AbortSignal.timeout(8000)});if(!response.headers.get('content-type')?.includes('application/json'))throw new Error('Server ruangan belum tersedia. Jalankan Boardverse dengan server Node/Vite, bukan hosting statis.');const data=await response.json();if(!response.ok)throw new Error(data.error??'Koneksi gagal');return data}
export const remember=(key:string,v:Credentials|null)=>{try{if(v)sessionStorage.setItem(key,JSON.stringify(v));else sessionStorage.removeItem(key)}catch{}};
export const recall=(key:string):Credentials|null=>{try{return JSON.parse(sessionStorage.getItem(key)??'null')}catch{return null}};
