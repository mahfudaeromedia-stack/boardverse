// Fine anisotropic-looking machined texture. Original procedural material data, not baked photos.
import * as T from 'three';
export function createMetalFinish(){
 const n=128,normalData=new Uint8Array(n*n*4),roughData=new Uint8Array(n*n*4),h=new Float32Array(n*n);
 let seed=0x8f193721;
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const rows=Array.from({length:n},()=>rand()-.5);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)h[y*n+x]=Math.sin(y*.79)*.045+rows[y]*.075+(rand()-.5)*.026;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,dx=(h[y*n+(x+1)%n]-h[y*n+(x+n-1)%n])*.65,dy=(h[((y+1)%n)*n+x]-h[((y+n-1)%n)*n+x])*.65;const v=new T.Vector3(-dx,-dy,1).normalize();normalData.set([Math.round((v.x*.5+.5)*255),Math.round((v.y*.5+.5)*255),Math.round((v.z*.5+.5)*255),255],i);const r=Math.round(T.MathUtils.clamp(.68+h[y*n+x]*1.6,.30,.94)*255);roughData.set([r,r,r,255],i)}
 const build=data=>{const t=new T.DataTexture(data,n,n,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(4,4);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t};
 const normal=build(normalData),rough=build(roughData);
 return (m,geometry)=>{if(m.metalness<.56||!geometry?.attributes.uv)return;if(!m.normalMap){m.normalMap=normal;m.normalScale.set(.42,.42)}if(!m.roughnessMap)m.roughnessMap=rough;m.needsUpdate=true};
}
