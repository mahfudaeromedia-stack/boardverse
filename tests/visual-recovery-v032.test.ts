import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import postcss from 'postcss';
import * as T from 'three';
import {dragonRoute,volcanicValley,finishSculpture,finishPawnPosition,propertyDevelopment} from '../packages/engines/theme-objects';
import {cards,cardDirective} from '../packages/game-core/cards';
import {propertyTiles,propertyRect,money,snakes,square} from '../packages/games/boards';
import {snakeCurve} from '../packages/engines/board-render';

test('arena layout has exact shared positioning rules instead of full-width player rows',()=>{
 const sheet=postcss.parse(readFileSync('apps/web/src/style.css','utf8'));
 const declarations=(selector:string)=>{const out:Record<string,string>={};sheet.walkRules(rule=>{if(rule.parent?.type==='root'&&rule.selectors.includes(selector))rule.walkDecls(d=>{out[d.prop]=d.value})});return out};
 for(const selector of ['.game-body','.player-rail','.play-area']){const d=declarations(selector);assert.equal(d.position,'absolute');assert.equal(d.inset,'0')}
 const p=declarations('.player-ticket');assert.equal(p.position,'absolute');assert.match(p.width,/clamp/);assert.equal(p.background,undefined);assert.equal(p.border,undefined);
 assert.equal(declarations('.player-rail')['pointer-events'],'none');
 for(const header of ['.lobby-header','.page-header','.game-header'])assert.equal(declarations(header).display,'flex');
 assert.equal(declarations('.utility')['margin-left'],'auto');
 const main=readFileSync('apps/web/src/main.tsx','utf8');assert.match(main,/className="game-header".*?aria-label="Layar penuh".*?aria-label="Pengaturan"/s);
 for(let i=0;i<6;i++){const d=declarations('.seat-other-'+i);assert.ok((d.left||d.right)&&(d.top||d.bottom))}
});
test('32 event narratives are expanded while identity, effects, amounts and illustrations are unchanged',()=>{
 const list=Object.values(cards).flat();assert.equal(cards.chance.length,16);assert.equal(cards.fund.length,16);
 assert.equal(createHash('sha256').update(JSON.stringify(list.map(({text,...c})=>c))).digest('hex'),'2a6bc79d8fbd7e1ef627b77e243ff4f385ed70db5fe06db93c1bf37565552d3c');
 for(const c of list){assert.ok(c.text.length>100,c.title);assert.ok(cardDirective(c,n=>money('indonesia',n)).length>12)}
 assert.match(cardDirective(cards.chance[9],n=>money('indonesia',n)),/Bayar Rp50\.000/);
 assert.match(cardDirective(cards.fund[15],n=>money('indonesia',n)),/Simpan.*Rp50\.000/);
});
test('Dragon Valley has distinct dragon geometry for every original snake route and volcanic terrain',()=>{
 for(const [i,[a,b]] of Object.entries(snakes).entries()){
  const pts=snakeCurve(square(+a),square(b));const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p.x-4.5,.12,p.y-4.5)));
  const g=dragonRoute(curve,i),names=new Set<string>();g.traverse(o=>names.add(o.name));for(const n of ['Scaled serpentine body','Long muzzle','Fang','Curved horn','Claw'])assert.ok(names.has(n),n);
  assert.ok(new T.Box3().setFromObject(g).containsPoint(curve.getPointAt(.5)));
 }
 const v=volcanicValley(10),names=new Set<string>();v.group.traverse(o=>names.add(o.name));for(const n of ['Cratered mountain','Lava crater','Lava flow','Light crater smoke'])assert.ok(names.has(n));v.tick(400);
});
test('three Ludo finishes are distinct with separate finished-pawn display locations',()=>{
 for(const [theme,feature] of [['royal','Crown band'],['classic-ludo','Trophy cup'],['galactic','Energy crystal']] as const){
  const {group}=finishSculpture(theme);assert.ok(group.getObjectByName(feature));const bounds=new T.Box3().setFromObject(group);assert.ok(bounds.min.x>-.5&&bounds.max.x<.5&&bounds.min.z>-.5&&bounds.max.z<.5)
 }
 for(const count of [2,3,4]){const spots=Array.from({length:count},(_,p)=>Array.from({length:4},(_,j)=>finishPawnPosition(count,p,j))).flat();for(let i=0;i<spots.length;i++){assert.ok(Math.hypot(spots[i].x-7,spots[i].y-7)>.6);for(let j=0;j<i;j++)assert.ok(Math.hypot(spots[i].x-spots[j].x,spots[i].y-spots[j].y)>=.39)}}
});
test('development stages contain individual houses or a hotel and remain within the actual tile',()=>{
 for(const theme of ['indonesia','world','metro'] as const)for(const [i,tile] of propertyTiles(theme).entries())if(tile.kind==='property'){
  for(let l=1;l<=5;l++){const g=propertyDevelopment(theme,i,l,'#f22d3b'),r=propertyRect(i),b=new T.Box3().setFromObject(g,true);assert.ok(b.min.x>=r.x-5.5-.02&&b.max.x<=r.x+r.w-5.5+.02&&b.min.z>=r.y-5.5-.02&&b.max.z<=r.y+r.h-5.5+.02,theme+' '+i+' '+l);assert.equal(g.children.length,l===5?1:l);if(l===5){assert.ok(g.getObjectByName('Hotel'));assert.ok(g.getObjectByName('Entrance'))}else{assert.ok(g.getObjectByName('House '+l));assert.ok(g.getObjectByName('Door'))}}
 }
});
test('Forest preview and arena reuse shared immutable geometry without disposing active scene resources',async()=>{
 const {acquireForest,releaseSceneResources}=await import('../packages/engines/scene-resources');
 const old=globalThis.document,ctx=new Proxy({}, {get:(_,key)=>key==='createLinearGradient'?()=>({addColorStop(){}}):()=>{},set:()=>true});
 Object.defineProperty(globalThis,'document',{value:{createElement:()=>({width:0,height:0,getContext:()=>ctx})},configurable:true,writable:true});
 try{
 const renderer={capabilities:{getMaxAnisotropy:()=>8}} as T.WebGLRenderer;
 const a=acquireForest(renderer,4),b=acquireForest(renderer,4);
 const meshes=(g:T.Group)=>{const m:T.Mesh[]=[];g.traverse(o=>{if(o instanceof T.Mesh)m.push(o)});return m};
 assert.notEqual(a.group,b.group);const m=meshes(a.group),q=meshes(b.group);assert.equal(m.length,q.length);assert.ok(m.length>30);for(let i=0;i<m.length;i++){assert.equal(m[i].geometry,q[i].geometry);assert.equal(m[i].material,q[i].material)}
 let disposed=0;m[0].geometry.addEventListener('dispose',()=>disposed++);releaseSceneResources(a.group);a.release();assert.equal(disposed,0);
 const c=acquireForest(renderer,2);assert.equal(disposed,0);releaseSceneResources(b.group);b.release();assert.equal(disposed,1);c.release();
 }finally{if(old===undefined)Reflect.deleteProperty(globalThis,'document');else Object.defineProperty(globalThis,'document',{value:old,configurable:true,writable:true})}
});
