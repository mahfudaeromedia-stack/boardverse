// DeviceMotion acceleration can be null on phones exposing only gravity-inclusive readings.
// Remove the slowly changing gravity baseline instead of treating gravity as launch power.
export class PullSensor {
 private gravity:{x:number;y:number;z:number}|null=null;
 sample(e:Pick<DeviceMotionEvent,'acceleration'|'accelerationIncludingGravity'>){
  const a=e.acceleration,g=e.accelerationIncludingGravity;
  const valid=(v:DeviceMotionEventAcceleration|null):v is DeviceMotionEventAcceleration=>!!v&&[v.x,v.y,v.z].every(x=>typeof x==='number'&&Number.isFinite(x));
  if(valid(g)){const x=g.x!,y=g.y!,z=g.z!;if(!this.gravity)this.gravity={x,y,z};else{this.gravity.x+=.09*(x-this.gravity.x);this.gravity.y+=.09*(y-this.gravity.y);this.gravity.z+=.09*(z-this.gravity.z)}}
  if(valid(a))return {x:a.x!,y:a.y!,z:a.z!};
  if(valid(g)&&this.gravity)return {x:g.x!-this.gravity.x,y:g.y!-this.gravity.y,z:g.z!-this.gravity.z};
  return null;
 }
}
