import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {buildApprovedJungle} from './approved-jungle';
const loader=new GLTFLoader(),models=new Map<string,Promise<T.Object3D>>();
const shared=new WeakSet<object>();
function visit(root:T.Object3D,fn:(r:T.BufferGeometry|T.Material|T.Texture)=>void){root.traverse(o=>{if(o instanceof T.Mesh||o instanceof T.Points){fn(o.geometry);for(const m of Array.isArray(o.material)?o.material:[o.material]){fn(m);if('map' in m&&m.map instanceof T.Texture)fn(m.map)}}})}
function mark(root:T.Object3D){visit(root,r=>shared.add(r))}
export function releaseSceneResources(root:T.Object3D){const done=new Set<object>();visit(root,r=>{if(!shared.has(r)&&!done.has(r)){done.add(r);r.dispose()}})}
/** Parse once even when setup unmounts while a fetch is pending. Instances own cloned materials. */
export function loadModelTemplate(url:string){let p=models.get(url);if(!p){p=loader.loadAsync(url).then(gltf=>{mark(gltf.scene);gltf.scene.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}});return gltf.scene}).catch(e=>{models.delete(url);throw e});models.set(url,p)}return p}
export function cloneModelTemplate(root:T.Object3D,tint?:string){const model=root.clone(true);model.traverse(o=>{if(o instanceof T.Mesh){o.material=Array.isArray(o.material)?o.material.map(m=>m.clone()):o.material.clone();for(const m of Array.isArray(o.material)?o.material:[o.material])if(tint&&m instanceof T.MeshStandardMaterial&&m.name.includes('Tintable')){m.color.set(tint);m.roughness=.42}}});return model}
type ForestEntry={players:number;root:T.Group;leases:number;stale:boolean};
let forest:ForestEntry|undefined;
function discard(entry:ForestEntry){if(entry.stale&&entry.leases===0){const done=new Set<object>();visit(entry.root,r=>{if(!done.has(r)){done.add(r);shared.delete(r);r.dispose()}})}}
/** Latest setup's immutable forest assets are reused by the game; no unbounded theme/count cache. */
export function acquireForest(renderer:T.WebGLRenderer,players:number){
 if(!forest||forest.players!==players){if(forest){forest.stale=true;discard(forest)}const root=buildApprovedJungle(renderer,players) as T.Group;mark(root);forest={players,root,leases:0,stale:false}}
 const e=forest;e.leases++;let released=false;return {group:e.root.clone(true),release:()=>{if(!released){released=true;e.leases--;discard(e)}}};
}
