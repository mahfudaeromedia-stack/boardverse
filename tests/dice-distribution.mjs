// Reproduce v0.5.2 statistical diagnostic: node --import tsx tests/dice-distribution.mjs
import {physicalRoll,seededRandom} from '../packages/engines/physical-roll.ts';
const rng=seededRandom(863),counts1=Array(6).fill(0),counts2=Array(6).fill(0),sums=Array(13).fill(0),times=[];
let retries=0,fail=0;
for(let i=0;i<3000;i++){
 try{
  const r=await physicalRoll(i%2?2:1,{power:(i%5)/4,direction:[Math.sin(i),Math.cos(i)]},rng,false);
  r.values.forEach(x=>(i%2?counts2:counts1)[x-1]++);
  if(i%2)sums[r.values.reduce((a,b)=>a+b,0)]++;
  times.push(r.replay.durationMs);retries+=r.attempts;
 }catch{fail++}
}
console.log(JSON.stringify({counts1,counts2,sums,avg:times.reduce((a,b)=>a+b,0)/times.length,max:Math.max(...times),retries,fail},null,2));
if(fail)process.exitCode=1;
