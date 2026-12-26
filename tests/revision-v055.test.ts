import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {configureBoardControls,zoomAt,panBy,boundFlat,unprojectFlat} from '../packages/engines/board-camera';
import {propertyCenter,propertyFrame,propertyMap} from '../packages/engines/property-center';
import {readFileSync} from 'node:fs';

class FakeSurface extends EventTarget {
 style={touchAction:''}; clientWidth=900;clientHeight=600;
 getRootNode(){return this}
 setPointerCapture(){} releasePointerCapture(){}
 getBoundingClientRect(){return {x:0,y:0,left:0,top:0,width:900,height:600,right:900,bottom:600}}
 fire(type:string,fields:Record<string,unknown>){const e=new Event(type,{cancelable:true});Object.assign(e,fields);this.dispatchEvent(e)}
}
test('real OrbitControls pan with 2D left drag, pan with right drag, and 3D left drag orbits',()=>{
 for(const [flat,button] of [[true,0],[true,2],[false,0],[false,2]] as const){
  const surface=new FakeSurface(),cam=flat?new T.OrthographicCamera(-8,8,5,-5,.1,100):new T.PerspectiveCamera(45,1.5,.1,100);
  cam.position.set(0,10,flat?0:12);if(flat)cam.up.set(0,0,-1);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
  const controls=new OrbitControls(cam,surface as unknown as HTMLElement);configureBoardControls(controls,flat);controls.update();const before=cam.position.clone(),target=controls.target.clone();let changed=0;controls.addEventListener('change',()=>changed++);
  const base={pointerId:1,pointerType:'mouse',button,buttons:button===2?2:1,ctrlKey:false,metaKey:false,shiftKey:false};surface.fire('pointerdown',{...base,clientX:440,clientY:300,pageX:440,pageY:300});surface.fire('pointermove',{...base,clientX:536,clientY:350,pageX:536,pageY:350});surface.fire('pointerup',{...base,clientX:536,clientY:350,pageX:536,pageY:350});
  assert.ok(changed>0);assert.ok(cam.position.distanceTo(before)>.01);assert.equal(controls.touches.TWO,T.TOUCH.DOLLY_PAN);assert.equal(controls.touches.ONE,flat?T.TOUCH.PAN:T.TOUCH.ROTATE);
  if(flat||button===2)assert.ok(controls.target.distanceTo(target)>.01);else assert.ok(controls.target.distanceTo(target)<1e-8);controls.dispose()
 }
});
test('real OrbitControls zooms on wheel and two-finger pinch in the orthographic board view',()=>{
 const surface=new FakeSurface(),cam=new T.OrthographicCamera(-8,8,5,-5,.1,100);
 cam.position.set(0,30,0);cam.up.set(0,0,-1);cam.lookAt(0,0,0);cam.updateMatrixWorld(true);
 const controls=new OrbitControls(cam,surface as unknown as HTMLElement);configureBoardControls(controls,true);controls.minZoom=.65;controls.maxZoom=5;controls.update();
 surface.fire('wheel',{deltaY:-220,deltaMode:0,clientX:525,clientY:310,ctrlKey:false});const wheelZoom=cam.zoom;assert.ok(wheelZoom>1);
 const finger=(type:string,id:number,x:number,y:number)=>surface.fire(type,{pointerId:id,pointerType:'touch',clientX:x,clientY:y,pageX:x,pageY:y,button:0,buttons:1});
 finger('pointerdown',1,400,300);finger('pointerdown',2,500,300);finger('pointermove',2,580,300);finger('pointerup',2,580,300);finger('pointerup',1,400,300);
 assert.ok(cam.zoom>wheelZoom);assert.ok(cam.zoom<=5);controls.dispose();
});
test('fallback anchored zoom, inverse selection after rotation and pan, pinch translation, and bounds',()=>{
 const initial={x:0,y:0,angle:Math.PI/3,zoom:1},p={x:79,y:-114};const point=unprojectFlat(initial,p,600);
 const next=zoomAt(initial,2.5,p);assert.deepEqual(unprojectFlat(next,p,600),point);
 const translated=zoomAt(next,1.1,p,{x:110,y:-80});const selected=unprojectFlat(translated,{x:110,y:-80},600);
 assert.ok(Math.abs(point.x-selected.x)<1e-12&&Math.abs(point.y-selected.y)<1e-12);
 assert.equal(zoomAt(initial,99,p).zoom,5);assert.equal(zoomAt(initial,.001,p).zoom,.65);
 const dragged=panBy(next,40,30);assert.equal(dragged.x,next.x+40);assert.equal(dragged.y,next.y+30);const bound=boundFlat({...dragged,x:1e5,y:-1e5},800,600,600);assert.ok(Math.abs(bound.x)<1600&&Math.abs(bound.y)<1600)
});
test('manual camera suppresses turn following and gesture dispatch; fallback uses shared inverse projection',()=>{
 const scene=readFileSync('packages/engines/scene.ts','utf8'),fallback=readFileSync('apps/web/src/flat-camera.ts','utf8');
 assert.match(scene,/camera!==\s*'player'&&!manuallyMoved/);assert.match(scene,/interacting&&!opts.preview\)manuallyMoved=true/);assert.match(scene,/gestureBlocked\|\|pointers.size\|\|turnCamera/);
 assert.match(fallback,/!enabled\|\|manual.current/);assert.match(fallback,/!blocked&&!dragged&&e.type==='pointerup'/);assert.match(fallback,/unprojectFlat\(/);
});
test('all Property center models stay within the non-playable center; map relief and separate card stacks exist',()=>{
 for(const theme of ['indonesia','world','metro'] as const){const g=propertyCenter(theme),bounds=new T.Box3().setFromObject(g,true);
  assert.ok(bounds.min.x>=-3.85&&bounds.max.x<=3.85&&bounds.min.z>=-3.85&&bounds.max.z<=3.85);
  for(const n of ['DANA UMUM physical deck','KESEMPATAN physical deck']){const deck=g.getObjectByName(n)!;assert.ok(deck.children.length>=8);assert.ok(new T.Box3().setFromObject(deck).max.y>.15)}
  if(theme==='metro')assert.ok(g.getObjectByName('Metropolitan city relief'));else {assert.ok(propertyMap(theme).length>100);assert.ok(g.getObjectByName('Raised map relief'))}
  const frame=propertyFrame(11,theme);assert.equal(frame.children.length,8);const box=new T.Box3().setFromObject(frame);assert.ok(box.max.x>5.5&&box.max.z>5.5)
 }
});
test('settings component contains functional categories and controls, responsive layout and no obsolete settings CSS',()=>{
 const source=readFileSync('apps/web/src/GameSettings.tsx','utf8');
 for(const label of ['Pengaturan','Tampilan','Kamera','Audio','Kontrol','Perangkat','Kualitas grafis','2D · Tampak atas','3D · Perspektif','Selesai'])assert.ok(source.includes(label),label);
 assert.match(source,/role="dialog" aria-modal="true"/);assert.match(source,/aria-pressed=/);
 for(const cb of ['onView','onCamera','onReset','onFullscreen','onQuality','onAudio','onCinematic','onDevice'])assert.ok(source.includes('p.'+cb),cb);
 const css=readFileSync('apps/web/src/style.css','utf8');assert.match(css,/@media\(max-width:600px\)/);assert.match(css,/\.settings-nav\{flex-direction:row/);assert.doesNotMatch(css,/\.game \.settings\{/);assert.doesNotMatch(css,/!important/);
});
