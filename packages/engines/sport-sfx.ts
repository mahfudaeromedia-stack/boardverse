/** Compact, non-musical physical-event sound synthesis. Each profile has a
 * different impact envelope, resonant modes and noise color. */
const profiles={
 roll:{duration:.24,decay:16,noise:.42,low:.93,modes:[85,153,230]},
 pins:{duration:.32,decay:22,noise:.42,low:.62,modes:[460,780,1340,2210]},
 release:{duration:.13,decay:35,noise:.70,low:.48,modes:[260,390,810]},
 target:{duration:.15,decay:32,noise:.30,low:.76,modes:[125,410,950]},
 swish:{duration:.26,decay:15,noise:.77,low:.50,modes:[280,620]},
 splash:{duration:.42,decay:10,noise:.80,low:.67,modes:[94,170,301]},
 reel:{duration:.12,decay:30,noise:.55,low:.47,modes:[900,1750,3100]},
 pad:{duration:.16,decay:32,noise:.52,low:.90,modes:[78,150,225]},
 barrier:{duration:.23,decay:20,noise:.65,low:.76,modes:[96,250,680]},
 shuttle:{duration:.12,decay:44,noise:.70,low:.40,modes:[620,1390,2200]},
} as const;
export type SportEffect=keyof typeof profiles;
export function sportWave(kind:SportEffect,rate:number):Float32Array{
 const p=profiles[kind],n=Math.max(1,Math.round(p.duration*rate)),out=new Float32Array(n);let rnd=923,low=0;
 for(let i=0;i<n;i++){const t=i/rate;rnd=(Math.imul(rnd,1664525)+1013904223)>>>0;const white=rnd/2147483648-1;low=low*p.low+(1-p.low)*white;
  let y=(kind==='roll'||kind==='pad'?low:white-low)*p.noise;
  for(let j=0;j<p.modes.length;j++)y+=Math.sin(2*Math.PI*p.modes[j]*t)*(.27/(j+1))*Math.exp(-t*j*11);
  const texture=kind==='pins'?.7+.3*Math.cos(t*160):kind==='reel'?.55+.45*Math.cos(t*260):kind==='splash'?.65+.35*Math.cos(t*43):1;
  out[i]=Math.max(-.94,Math.min(.94,y*texture*Math.exp(-t*p.decay)*Math.min(1,i/Math.max(1,rate*.002))*Math.min(1,(n-i-1)/Math.max(1,rate*.005))));
 }return out;
}
