import * as T from 'three';
import type {GameId,ThemeId} from '../game-core/types';

/** Keep the playing area clear at normal and maximum orbit distance; haze belongs to the distant scenery. */
export function boardAtmosphere(theme:ThemeId){
 const color=theme==='dragon'?'#8b7770':theme==='jungle'?'#263f29':null;
 return color?new T.Fog(color,48,110):null;
}
export function boardLighting(game:GameId){
 return game==='snakes'||game==='property'
  ? {exposure:1,sky:'#f4f8ff',ground:'#706c64',hemi:1.25,sun:'#fff8ed',key:2.35,fill:'#e4efff',fillPower:.48}
  : {exposure:1.10,sky:'#fff4dc',ground:'#3e5142',hemi:2,sun:'#ffebc7',key:3.1,fill:'#b9e5f3',fillPower:.8};
}
/** The print itself is unlit and opaque. Only actual shadow contribution is composited above it. */
export function printShadow(size:number,height:number){
 const shadow=new T.Mesh(new T.PlaneGeometry(size,size),new T.ShadowMaterial({color:0x211d19,opacity:.26,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 shadow.name='Board contact shadows';shadow.rotation.x=-Math.PI/2;shadow.position.y=height+.002;shadow.receiveShadow=true;shadow.castShadow=false;return shadow;
}
