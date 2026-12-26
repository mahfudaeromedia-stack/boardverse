import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyMotion,gradeMotionCue,motionBeatMap,motionBpm,motionTracks,type MotionGameId} from '../packages/games/motion';

test('three motion games use distinct energetic BPM and clear directional beat maps',()=>{
 const expected:Record<MotionGameId,number>={rhythm:128,saber:142,angklung:126};
 for(const mode of ['rhythm','saber','angklung'] as const){
  const cues=motionBeatMap(mode,60);assert.equal(motionBpm[mode],expected[mode]);assert.ok(cues.length>=45&&cues.length<=60);assert.deepEqual(cues.slice(0,4).map(c=>c.direction),mode==='rhythm'?['left','up','right','down']:mode==='saber'?['left','right','up','down']:['left','right','up','left']);assert.ok(cues.some(c=>c.holdBeats===4));assert.ok(cues.every(c=>c.at<60));
 }
});
test('four levels have separate songs and progressively tighter cue spacing',()=>{
 for(const mode of ['rhythm','saber','angklung'] as const){const levels=[1,2,3,4] as const,tracks=levels.map(level=>motionTracks[mode][level]),maps=levels.map(level=>motionBeatMap(mode,60,level));assert.ok(tracks[0].bpm<tracks[1].bpm&&tracks[1].bpm<tracks[2].bpm&&tracks[2].bpm<tracks[3].bpm);assert.ok(maps[0][0].inputWindowMs>maps[1][0].inputWindowMs&&maps[1][0].inputWindowMs>maps[2][0].inputWindowMs&&maps[2][0].inputWindowMs>maps[3][0].inputWindowMs);assert.equal(new Set(tracks.map(t=>t.src)).size,4)}
 assert.ok(motionBeatMap('rhythm',60,4).some(c=>c.holdBeats===6));assert.ok(motionBeatMap('rhythm',60,2).every(c=>c.holdBeats===0||c.holdBeats===2));
});
test('motion directions, precision window and long-note hold are classified explicitly',()=>{
 assert.equal(classifyMotion(-.3,.02),'left');assert.equal(classifyMotion(.02,-.3),'up');assert.equal(classifyMotion(0,0),null);
 const cue=motionBeatMap('rhythm')[0];assert.equal(gradeMotionCue(cue,cue.direction,90,0,128),'perfect');assert.equal(gradeMotionCue(cue,cue.direction,260,0,128),'good');assert.equal(gradeMotionCue(cue,'down',20,0,128),'miss');
 const hold=motionBeatMap('rhythm').find(c=>c.holdBeats===4)!;assert.equal(gradeMotionCue(hold,hold.direction,0,hold.holdBeats*60_000/128*.8,128),'perfect');assert.equal(gradeMotionCue(hold,hold.direction,0,500,128),'miss');
});
