import test from 'node:test';
import assert from 'node:assert/strict';
import {classifyMotion,gradeMotionCue,motionBeatMap,motionBpm,type MotionGameId} from '../packages/games/motion';

test('three motion games use distinct energetic BPM and clear directional beat maps',()=>{
 const expected:Record<MotionGameId,number>={rhythm:128,saber:142,angklung:126};
 for(const mode of ['rhythm','saber','angklung'] as const){
  const cues=motionBeatMap(mode,60);assert.equal(motionBpm[mode],expected[mode]);assert.ok(cues.length>=58&&cues.length<=70);assert.deepEqual(cues.slice(0,4).map(c=>c.direction),mode==='rhythm'?['left','up','right','down']:mode==='saber'?['left','right','up','down']:['left','right','up','left']);assert.ok(cues.some(c=>c.holdBeats===4));assert.ok(cues.every(c=>c.at<60));
 }
});
test('motion directions, precision window and long-note hold are classified explicitly',()=>{
 assert.equal(classifyMotion(-.3,.02),'left');assert.equal(classifyMotion(.02,-.3),'up');assert.equal(classifyMotion(0,0),null);
 const cue=motionBeatMap('rhythm')[0];assert.equal(gradeMotionCue(cue,cue.direction,90,0,128),'perfect');assert.equal(gradeMotionCue(cue,cue.direction,260,0,128),'good');assert.equal(gradeMotionCue(cue,'down',20,0,128),'miss');
 const hold=motionBeatMap('rhythm').find(c=>c.holdBeats===4)!;assert.equal(gradeMotionCue(hold,hold.direction,0,hold.holdBeats*60_000/128*.8,128),'perfect');assert.equal(gradeMotionCue(hold,hold.direction,0,500,128),'miss');
});
