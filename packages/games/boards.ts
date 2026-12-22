import type {Point,GameId,ThemeId} from '../game-core/types';
export const track:Point[]=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]].map(([x,y])=>({x,y}));
export const safe=new Set([0,8,13,21,26,34,39,47]);
export const ladders:Record<number,number>={3:22,6:45,12:61,25:49,38:78,42:58,63:81,74:94};
export const snakes:Record<number,number>={98:19,93:33,87:53,72:29,66:47,55:32,39:16,24:8};
export const square=(n:number):Point=>{if(n===0)return {x:-1.4,y:8.9};const row=Math.floor((n-1)/10),col=(n-1)%10;return {x:row%2===0?col:9-col,y:9-row}};
export function ludoPoint(seat:number,p:number,piece:number):Point{
 if(p<0){const bases=[[2,2],[12,2],[12,12],[2,12]];return {x:bases[seat][0]+(piece%2)*1.5-.75,y:bases[seat][1]+Math.floor(piece/2)*1.5-.75}}
 if(p<=50)return track[(seat*13+p)%52];
 const step=p-50;
 return [{x:step,y:7},{x:7,y:step},{x:14-step,y:7},{x:7,y:14-step}][seat];
}
export type Tile={kind:'start'|'property'|'chance'|'fund'|'hub'|'tax'|'utility'|'rest'|'detention'|'market';name:string;price?:number;district?:number};
const names:Record<string,string[]>={indonesia:['Aceh','Medan','Padang','Pekanbaru','Palembang','Jakarta','Bandung','Semarang','Yogyakarta','Surabaya','Denpasar','Pontianak','Balikpapan','Banjarmasin','Makassar','Manado','Ambon','Ternate','Kupang','Jayapura'],world:['Lisbon','Madrid','Paris','London','Rome','Cairo','Nairobi','Cape Town','Dubai','Delhi','Bangkok','Singapore','Seoul','Tokyo','Sydney','Auckland','Toronto','New York','Lima','Rio'],metro:['Studio','Townhouse','Villa','Apartment','Loft','Café','Retail','Office','Mall','Hotel','Resort','Cinema','Warehouse','Factory','Tech Hub','Research Lab','Marina','Convention Hall','Business Tower','Landmark']};
const layout=['start','property','fund','property','hub','property','chance','property','tax','property','rest','property','utility','property','market','property','hub','property','fund','property','detention','property','chance','property','hub','property','utility','property','tax','property','rest','property','fund','property','hub','property','market','property','chance','property'] as Tile['kind'][];
export function propertyTiles(theme:ThemeId):Tile[]{let i=0;return layout.map(kind=>{if(kind==='property'){const n=i++;return {kind,name:(names[theme]||names.indonesia)[n],price:160+n*20,district:Math.floor(n/5)}}return {kind,name:({start:'Start',chance:'Chance',fund:'Community Fund',hub:'Business Hub',tax:'Tax',utility:'Utility',rest:'Rest',detention:'Detention',market:'Market'} as Record<string,string>)[kind]}})}
export function propertyPoint(n:number):Point{const i=n%40;return i<=10?{x:10-i,y:10}:i<=20?{x:0,y:20-i}:i<=30?{x:i-20,y:0}:{x:10,y:i-30}}
export function boardSize(game:GameId){return game==='ludo'?15:game==='snakes'?10:11}
export function playerSeat(count:number,id:number){return count===2?id*2:id}
