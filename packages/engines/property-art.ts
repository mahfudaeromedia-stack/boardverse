import type {ThemeId} from '../game-core/types';
import {propertyTiles} from '../games/boards';
let sources:Record<string,string>={};
let artRevision=0;
export const propertyArtRevision=()=>artRevision;
export function configurePropertyArt(urls:Record<string,string>){sources=urls}
const source=(key:string)=>sources[key+'.webp']??('/property/photos/'+key+'.webp');
const themes=['indonesia','world','metro'] as const;
const cache=new Map<string,Promise<HTMLImageElement>>();
const ready=new Map<string,HTMLImageElement>();
export function atlasKey(theme:ThemeId){return themes.includes(theme as typeof themes[number])?theme:'indonesia'}
const cityImages=new Map<string,HTMLImageElement>();
export function propertyPhoto(theme:ThemeId,tile:number){const ts=propertyTiles(theme);if(ts[tile]?.kind!=='property')return null;const index=ts.slice(0,tile).filter(t=>t.kind==='property').length;const direct=sources['city/'+atlasKey(theme)+'/'+String(index).padStart(2,'0')+'.jpg'];return {url:direct??source(atlasKey(theme)),index,column:index%5,row:Math.floor(index/5),direct:!!direct}}
export function preloadPropertyArt(theme:ThemeId){
 const key=atlasKey(theme);if(cache.has(key))return cache.get(key)!;
 const image=(url:string)=>new Promise<HTMLImageElement>((resolve,reject)=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>reject(new Error('Gambar lokasi belum tersedia: '+url));i.src=url});
 const refs=propertyTiles(theme).map((_,i)=>propertyPhoto(theme,i)).filter((p):p is NonNullable<ReturnType<typeof propertyPhoto>>=>p!==null&&p.direct);
 // Always retain the approved atlas as a fallback if a particular reference photo fails.
 const promise=Promise.all([image(source(key)).then(i=>{ready.set(key,i);artRevision++;return i}),Promise.allSettled(refs.map(async p=>{cityImages.set(p.url,await image(p.url));artRevision++}))]).then(([atlas])=>atlas);
 cache.set(key,promise);return promise;
}
export function paintPropertyPhoto(c:CanvasRenderingContext2D,theme:ThemeId,tile:number,x:number,y:number,w:number,h:number){
 const p=propertyPhoto(theme,tile);if(!p)return false;const direct=cityImages.get(p.url),a=direct??ready.get(atlasKey(theme));if(!a)return false;
 const sw=a.naturalWidth/(direct?1:5),sh=a.naturalHeight/(direct?1:4),cut=Math.min(sw/w,sh/h),cw=w*cut,ch=h*cut;
 c.drawImage(a,(direct?0:p.column)*sw+(sw-cw)/2,(direct?0:p.row)*sh+(sh-ch)/2,cw,ch,x,y,w,h);return true;
}
export const photoReady=(theme:ThemeId)=>ready.has(atlasKey(theme));
let special:HTMLImageElement|undefined;let specialPromise:Promise<HTMLImageElement>|undefined;
export function preloadSpecialArt(){return specialPromise??=new Promise<HTMLImageElement>((resolve,reject)=>{const image=new Image();image.onload=()=>{special=image;artRevision++;resolve(image)};image.onerror=()=>reject(new Error('Ilustrasi fasilitas belum tersedia'));image.src=source('special')})}
export function specialPhoto(name:string){if(name.startsWith('Pajak'))name='Pajak';const i=({'Bandara':0,'Stasiun':1,'Pelabuhan':2,'Terminal':3,'Listrik':4,'Air':5,'Telekomunikasi':6,'Penjara':7,'MULAI':8,'Hanya Lewat':9,'Akses Bebas':10,'bank':11,'Pajak':12,'hospital':13,'book':14,'wallet':15,'gift':15,'receipt':12,'jail':7,'key':7,'train':1,'bolt':4,'compass':10,'car':3,'house':8,'briefcase':11,'chart':11,'contract':12,'heart':13,'shield':11,'trophy':15,'flag':8,'arrow':9} as Record<string,number>)[name];return i===undefined?null:{url:source('special'),index:i,column:i%4,row:Math.floor(i/4)}}
export function paintSpecial(c:CanvasRenderingContext2D,name:string,x:number,y:number,w:number,h:number){const p=specialPhoto(name);if(!p||!special)return false;const sw=special.naturalWidth/4,sh=special.naturalHeight/4,cut=Math.min(sw/w,sh/h),cw=w*cut,ch=h*cut;c.drawImage(special,p.column*sw+(sw-cw)/2,p.row*sh+(sh-ch)/2,cw,ch,x,y,w,h);return true}
