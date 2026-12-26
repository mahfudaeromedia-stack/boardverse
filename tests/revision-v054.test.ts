import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {boardAtmosphere,boardLighting,printShadow} from '../packages/engines/board-lighting';
import {drawBoard} from '../packages/engines/board-render';
import {createGame} from '../packages/game-core/engine';
import {propertyRect,propertyTiles} from '../packages/games/boards';
import {readFileSync} from 'node:fs';

test('Forest and Dragon use distant linear haze, not exponential washout across the board',()=>{
 for(const theme of ['jungle','dragon'] as const){
  const fog=boardAtmosphere(theme)!;assert.ok(fog instanceof T.Fog);assert.ok(fog.near>42);assert.ok(fog.far>fog.near);assert.equal(fog.isFog,true);
 }
 assert.equal(boardAtmosphere('royal'),null);
 assert.ok(boardLighting('snakes').hemi<boardLighting('ludo').hemi);
 assert.equal(boardLighting('property').exposure,1);
 const scene=readFileSync('packages/engines/scene.ts','utf8');assert.match(scene,/toneMapped:false,fog:false/);assert.doesNotMatch(scene,/FogExp2/);
});
test('printed surface receives shadow contribution without recoloring the artwork',()=>{
 const mesh=printShadow(10,0);assert.equal(mesh.receiveShadow,true);assert.equal(mesh.castShadow,false);assert.ok(mesh.material instanceof T.ShadowMaterial);assert.equal(mesh.material.fog,false);
 assert.ok(mesh.material.opacity>0&&mesh.material.opacity<.4);assert.ok(mesh.position.y>0&&mesh.position.y<.01);mesh.geometry.dispose();mesh.material.dispose();
});
test('all three property themes draw 40 independently oriented full-bleed cells with hairline separators',()=>{
 for(const theme of ['indonesia','world','metro'] as const){
  const rotations:number[]=[],strokes:number[]=[],labels:string[]=[];let thickness=0;
  const context=new Proxy({}, {get:(_,key)=>key==='rotate'?(a:number)=>rotations.push(a):key==='strokeRect'?()=>strokes.push(thickness):key==='measureText'?()=>({width:.3}):key==='fillText'?(value:string)=>labels.push(value):()=>{},set:(_,key,value)=>{if(key==='lineWidth')thickness=value;return true}});
  const canvas={width:2200,height:2200,getContext:()=>context} as unknown as HTMLCanvasElement;
  drawBoard(canvas,createGame({game:'property',theme,players:2,mode:'local',view:'3D',purchaseCycles:1}),false,false);
  assert.deepEqual(rotations,propertyTiles(theme).map((_,i)=>propertyRect(i).angle));assert.equal(strokes.length,40);assert.ok(strokes.every(v=>v===.008));assert.ok(labels.includes('DANA UMUM'));assert.ok(labels.includes('KESEMPATAN'));assert.equal(propertyTiles(theme).length,40);
 }
});
