import type {Point,GameId,ThemeId} from '../game-core/types';
export const track:Point[]=[[1,6],[2,6],[3,6],[4,6],[5,6],[6,5],[6,4],[6,3],[6,2],[6,1],[6,0],[7,0],[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[9,6],[10,6],[11,6],[12,6],[13,6],[14,6],[14,7],[14,8],[13,8],[12,8],[11,8],[10,8],[9,8],[8,9],[8,10],[8,11],[8,12],[8,13],[8,14],[7,14],[6,14],[6,13],[6,12],[6,11],[6,10],[6,9],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8],[0,7],[0,6]].map(([x,y])=>({x,y}));
export const safe=new Set([0,8,13,21,26,34,39,47]);
export const ladders:Record<number,number>={60:78,33:66,2:24,71:93,76:94,14:45,41:63,32:67};
export const snakes:Record<number,number>={77:27,96:80,44:15,30:8,88:70,58:40,68:31,38:20};
export const square=(n:number):Point=>{if(n===0)return {x:-1.4,y:8.9};const row=Math.floor((n-1)/10),col=(n-1)%10;return {x:row%2===0?col:9-col,y:9-row}};
export function ludoPoint(seat:number,p:number,piece:number):Point{
 if(p<0){const bases=[[2,2],[12,2],[12,12],[2,12]];return {x:bases[seat][0]+(piece%2)*1.5-.75,y:bases[seat][1]+Math.floor(piece/2)*1.5-.75}}
 if(p<=50)return track[(seat*13+p)%52];
 const step=p-50;
 return [{x:step,y:7},{x:7,y:step},{x:14-step,y:7},{x:7,y:14-step}][seat];
}
export type Tile={kind:'start'|'property'|'chance'|'fund'|'transport'|'tax'|'utility'|'pass'|'free'|'jail';name:string;price?:number;district?:number};
const names:Record<string,string[]>={indonesia:['Aceh','Medan','Padang','Pekanbaru','Palembang','Jakarta','Bandung','Semarang','Yogyakarta','Surabaya','Denpasar','Pontianak','Balikpapan','Banjarmasin','Makassar','Manado','Ambon','Ternate','Kupang','Jayapura'],world:['Lisbon','Madrid','Paris','London','Rome','Cairo','Nairobi','Cape Town','Dubai','Delhi','Bangkok','Singapore','Seoul','Tokyo','Sydney','Auckland','Toronto','New York','Lima','Rio'],metro:['Studio','Townhouse','Villa','Apartment','Loft','Café','Retail','Office','Mall','Hotel','Resort','Cinema','Warehouse','Factory','Tech Hub','Research Lab','Marina','Convention Hall','Business Tower','Landmark']};
const layout=['start','property','fund','property','transport','property','chance','property','tax','property','pass','property','utility','property','property','fund','property','transport','property','property','free','property','chance','property','transport','property','utility','property','tax','property','jail','property','fund','property','transport','property','tax','chance','property','utility'] as Tile['kind'][];
export const propertyLayoutSwaps=[[4,5],[15,17],[24,25],[34,35]] as const;
export function propertyTiles(theme:ThemeId):Tile[]{let i=0,k=0,u=0,t=0;const result:Tile[]=layout.map(kind=>{if(kind==='property'){const n=i++;return {kind,name:(names[theme]||names.indonesia)[n],price:120+n*20,district:Math.floor(n/5)}}if(kind==='transport')return {kind,name:['Bandara','Stasiun','Pelabuhan','Terminal'][k++],price:200};if(kind==='utility')return {kind,name:['Listrik','Air','Telekomunikasi'][u++],price:150};if(kind==='tax')return {kind,name:['Pajak Penghasilan','Pajak Pembangunan','Pajak Properti'][t],price:[50,75,100][t++]};return {kind,name:({start:'MULAI',chance:'Kesempatan',fund:'Dana Umum',pass:'Hanya Lewat',free:'Akses Bebas',jail:'Penjara'} as Record<string,string>)[kind]}});for(const [a,b] of propertyLayoutSwaps)[result[a],result[b]]=[result[b],result[a]];return result}
export function propertyRect(n:number){const i=((n%40)+40)%40,side=Math.floor(i/10),j=i%10,d=1.65,w=(11-2*d)/9;if(!j)return {x:side===0||side===3?11-d:0,y:side<2?11-d:0,w:d,h:d,angle:side*Math.PI/2};const offset=d+(j-1)*w;return side===0?{x:11-offset-w,y:11-d,w,h:d,angle:0}:side===1?{x:0,y:11-offset-w,w:d,h:w,angle:Math.PI/2}:side===2?{x:offset,y:0,w,h:d,angle:Math.PI}:{x:11-d,y:offset,w:d,h:w,angle:-Math.PI/2}}
export function propertyPoint(n:number):Point{const r=propertyRect(n);return {x:r.x+r.w/2-.5,y:r.y+r.h/2-.5}}
export function boardSize(game:GameId){return game==='ludo'?15:game==='snakes'?10:11}
export function playerSeat(count:number,id:number){return count===2?id*2:id}
export function money(theme:ThemeId,n:number){return theme==='indonesia'?'Rp'+(n*1000).toLocaleString('id-ID'):'$'+n.toLocaleString('en-US')}
