import test from 'node:test';
import assert from 'node:assert/strict';
import {ludoSeatView,relativeLudoSeat,shortestAngle} from '../packages/engines/ludo-presentation';
test('four independent dice docks align with physical active seats',()=>{
 const views=Array.from({length:4},(_,i)=>ludoSeatView(4,i));
 assert.equal(new Set(views.map(v=>JSON.stringify(v.dock))).size,4);
 for(const [i,v] of views.entries()){
  assert.equal(v.seat,i);assert.ok(v.dock.x*Math.sin(v.bearing)+v.dock.z*Math.cos(v.bearing)>0);
  const x=v.dock.x*Math.cos(v.flatBearing)-v.dock.z*Math.sin(v.flatBearing);
  const y=v.dock.x*Math.sin(v.flatBearing)+v.dock.z*Math.cos(v.flatBearing);
  assert.ok(y>0&&x<0);
  assert.ok(Math.abs(Math.abs(shortestAngle(v.bearing,views[(i+1)%4].bearing))-Math.PI/2)<1e-8);
 }
});
test('two players opposite and relative seating rotates with active actor',()=>{
 assert.equal(ludoSeatView(2,1).seat,2);
 assert.equal(relativeLudoSeat(2,0,1),2);
 assert.equal(relativeLudoSeat(4,3,3),0);
 assert.equal(relativeLudoSeat(4,0,3),1);
 assert.equal(relativeLudoSeat(3,0,2),2);
});
