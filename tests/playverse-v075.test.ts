import test from 'node:test';
import assert from 'node:assert/strict';
import {createMatch,step,contactSupport,activateSkill} from '../apps/web/src/spin-clash/physics.mjs';
import {elementalWave} from '../apps/web/src/spin-clash/sfx.mjs';
import {classicSeatViews,classicActionAllowed} from '../packages/games/classic-controller';
import {readFileSync} from 'node:fs';
test('stopped top remains a collision obstacle, cannot revive, and winner still spins',()=>{
 const m=createMatch([{type:'attack'},{type:'defense'}],'gravity'),[a,b]=m.players;
 Object.assign(a,{x:-1,y:0,vx:14,vy:0});Object.assign(b,{x:1,y:0,omega:0,vx:0,vy:0,active:false,stopped:true});
 const theta=a.theta;step(m);const angle=Math.atan2(b.y-a.y,b.x-a.x);
 assert.ok(Math.hypot(b.x-a.x,b.y-a.y)>=contactSupport(a,angle)+contactSupport(b,angle+Math.PI)-.01);
 assert.equal(b.omega,0);assert.equal(b.active,false);assert.notEqual(a.theta,theta);
});
test('ultimate has higher power, longer duration and a distinct sound envelope',()=>{
 const make=()=>createMatch([{type:'attack',element:'inferno'},{type:'defense',element:'tempest'}],'gravity',{mode:'elemental'});
 const a=make(),b=make();a.players[0].charge=b.players[0].charge=100;
 assert.ok(activateSkill(a,0,false));assert.ok(activateSkill(b,0,true));
 assert.ok(b.players[0].skill.power>a.players[0].skill.power);assert.ok(b.players[0].skill.until>a.players[0].skill.until);
 for(const e of ['inferno','tempest','volt','titan','glacier','eclipse']){const standard=elementalWave(22050,e,false),ultimate=elementalWave(22050,e,true);assert.ok(ultimate.length>standard.length*2);assert.ok(ultimate.every(Number.isFinite));assert.notDeepEqual(ultimate.slice(0,1000),standard.slice(0,1000))}
});
test('both Congklak phone views can retain board while only active player can move',()=>{
 const buttons=[{id:'pit:2',label:'8'}],v=classicSeatViews(2,0,{message:'Choose',buttons},[{message:'Choose',buttons},{message:'Wait',buttons:[{...buttons[0],disabled:true}]}]);assert.equal(v[1]!.buttons.length,1);assert.ok(classicActionAllowed(v,{seat:0,id:1,revision:1,action:'pit:2',values:{}}));assert.equal(classicActionAllowed(v,{seat:1,id:2,revision:1,action:'pit:2',values:{}}),false);
});
test('separate menu music and impact clip are packaged',()=>{assert.ok(readFileSync('assets/audio/spin-clash-menu.mp3').length>100000);assert.ok(readFileSync('assets/audio/spin-clash-impact.mp3').length>5000);assert.notDeepEqual(readFileSync('assets/audio/spin-clash-menu.mp3'),readFileSync('assets/audio/spin-clash-battle.mp3'))});
