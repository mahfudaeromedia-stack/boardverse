// Original nonmusical metallic impact synthesis: pressure transient, metal modes and short resonant body.
export function impactWave(sampleRate,variant=0,wall=false){
 const n=Math.round(sampleRate*(wall?.36:.53)),d=new Float32Array(n);let rng=(1234567+variant*17619+(wall?1771:0))>>>0,lp=0;
 const rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/4294967296*2-1};
 let max=0;
 for(let i=0;i<n;i++){
  const t=i/sampleRate,noise=rand();lp+=.18*(noise-lp);
  const attack=Math.min(1,t/.0012),transient=(noise-lp)*Math.exp(-t*110)*.96;
  const bass=(Math.sin(2*Math.PI*(91*t-34*t*t))+.32*Math.sin(2*Math.PI*49*t))*Math.exp(-t*20)*1.1;
  const modes=(Math.sin(2*Math.PI*(wall?480:690)*(1+variant*.035)*t)*.39*Math.exp(-t*18)+Math.sin(2*Math.PI*(wall?1017:1319)*(1-variant*.021)*t)*.32*Math.exp(-t*25)+Math.sin(2*Math.PI*(wall?2210:2890)*(1+variant*.018)*t)*.17*Math.exp(-t*44)+Math.sin(2*Math.PI*4140*t)*.10*Math.exp(-t*68));
  const scrape=(noise*.42+lp*.58)*Math.exp(-t*17)*.25;
  const tail=Math.min(1,(n-i)/(.03*sampleRate));const v=Math.tanh((transient+bass+modes+scrape)*1.35)*attack*tail;
  d[i]=v;max=Math.max(max,Math.abs(v))
 }
 for(let i=0;i<n;i++)d[i]*=.91/Math.max(.01,max);
 return d
}
export function elementalWave(sampleRate,element,ultimate=false){
 const length=ultimate?2.35:.82,n=Math.round(sampleRate*length),out=new Float32Array(n);let seed=89173,low=0;const key=['inferno','tempest','volt','titan','glacier','eclipse'].indexOf(element);
 let peak=0;for(let i=0;i<n;i++){const t=i/sampleRate,u=t/length;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const noise=seed/4294967296*2-1;low+=.07*(noise-low);const env=Math.min(1,t/.015)*Math.max(0,1-u)**1.8;
 const bass=Math.sin(2*Math.PI*(76*t-14*t*t))*Math.exp(-t*5);
 let v=0;
 switch(key){
 case 0:v=.8*bass+.85*low*(1+.5*Math.sin(t*42))+.25*(noise-low)*Math.exp(-t*17);break;
 case 1:v=.9*low*(.5+.5*Math.sin(t*30))+.42*Math.sin(2*Math.PI*(145*t-40*t*t))*(1-u);break;
 case 2:v=.72*(noise-low)*(Math.sin(t*92)>-.2?1:.12)+.52*Math.sin(2*Math.PI*(160*t+750*t*t))*(1-u);break;
 case 3:v=1.2*bass+.62*low*Math.exp(-t*7)+.36*Math.sin(2*Math.PI*260*t)*Math.exp(-t*13);break;
 case 4:v=.42*(noise-low)*Math.exp(-t*7)+.45*Math.sin(2*Math.PI*1260*t)*Math.exp(-t*8)+.33*Math.sin(2*Math.PI*1930*t)*Math.exp(-t*12)+.22*bass;break;
 default:v=.74*Math.sin(2*Math.PI*(52*t+42*t*t))+.58*low+.24*Math.sin(2*Math.PI*(240*t-89*t*t));break;
 }
 if(ultimate){const surge=Math.exp(-Math.max(0,t-.2)*3.5)*Math.min(1,t/.2),sub=(Math.sin(2*Math.PI*(48*t-3*t*t))+.5*Math.sin(2*Math.PI*29*t))*surge;const blast=t>.28?Math.exp(-(t-.28)*9)*(noise-low):0;v=v*.8+sub*1.2+blast*.95;}
 out[i]=Math.tanh(v*1.5)*env;peak=Math.max(peak,Math.abs(out[i]));}
 for(let i=0;i<n;i++)out[i]*=.88/Math.max(.001,peak);
 return out;
}
