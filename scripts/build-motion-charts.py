"""Offline chart authoring from decoded original recordings. Requires scipy, numpy, ffmpeg."""
import numpy as np, scipy.signal as s, subprocess as sp, json, pathlib, sys
root=pathlib.Path(__file__).resolve().parent.parent
source=pathlib.Path(sys.argv[1])
tracks={}
for mode,title,file in [('rhythm','Neon Current','cea535581f9c'),('saber','Voltage Rift','69c186f3adad'),('angklung','Bamboo Circuit','d333f63ac483')]:
    wav=source/f'music-40s-{file}.wav'
    mp3=root/'assets/audio'/f'v067-{mode}.mp3'
    sp.run(['ffmpeg','-y','-loglevel','error','-i',str(wav),'-codec:a','libmp3lame','-q:a','2',str(mp3)],check=True)
    audio=np.frombuffer(sp.check_output(['ffmpeg','-loglevel','error','-i',str(mp3),'-ac','1','-ar','22050','-f','f32le','-']),dtype=np.float32)
    sr=22050; hop=220
    f,t,z=s.stft(audio,fs=sr,nperseg=1024,noverlap=1024-hop)
    mag=np.abs(z)
    # Per-band positive log change; give pitched middle/high instruments a greater weight.
    flux=[]
    for lo,hi in [(35,160),(160,500),(500,1600),(1600,4000),(4000,9500)]:
        a=np.log1p(1200*mag[(f>=lo)&(f<hi)])
        v=np.maximum(0,np.diff(a,axis=1,prepend=a[:,:1])).mean(axis=0)
        flux.append(v/(np.percentile(v,90)+1e-6))
    score=np.average(flux,axis=0,weights=[.65,1,1.6,1.6,.7])
    strength=np.sqrt(np.mean(mag**2,axis=0))
    peaks=s.find_peaks(score,distance=12,prominence=.22)[0]
    active=np.where(strength>np.max(strength)*.045)[0]
    limit=min(len(audio)/sr-.45,float(t[active[-1]])-.22)
    candidates=[(round(float(t[i]),3),float(score[i])) for i in peaks if 2.0<t[i]<limit and strength[i]>np.max(strength)*.035]
    selected=[]
    # Hierarchical placement: more salient phrase attacks first, subdivide with additional attacks.
    for tier,minspace in enumerate([1.05,.72,.47,.32],1):
        for at,v in sorted(candidates,key=lambda x:x[1],reverse=True):
            if any(abs(at-c[0])<minspace for c in selected):continue
            selected.append((at,v,tier))
    selected.sort()
    base=[i for i,c in enumerate(selected) if c[2]==1]
    holds={}
    if mode!='saber':
        for j in range(3,len(base)-1,5):
            i=base[j];at=selected[i][0]; nextbase=selected[base[j+1]][0]
            options=[(x,v) for x,v in candidates if .65<x-at<1.45 and x<nextbase-.42]
            if options:
                end=max(options,key=lambda x:x[1])[0]
                # Sustain only over an audibly active phrase, not dead air.
                section=strength[(t>=at)&(t<=end)]
                if len(section) and np.median(section)>.07*np.max(strength):holds[i]=end
    cues=[]
    pattern=['left','up','right','down','right','left','down','up'] if mode=='rhythm' else ['left','right','up','down','right','down','left','up']
    for i,(at,v,tier) in enumerate(selected):
        if any(selected[h][0]<at<=end+.30 for h,end in holds.items()):continue
        direction=pattern[len(cues)%len(pattern)]
        cues.append(dict(id=len(cues),at=at,end=holds.get(i,at),direction=direction,accent=round(min(1,v/4),2),lane=[0,-1,1,0][len(cues)%4],difficulty=tier))
    # Assign four directions consistently for all beginner notes, independently of extra notes.
    for i,c in enumerate([c for c in cues if c['difficulty']==1]):c['direction']=pattern[i%len(pattern)]
    duration=round(min(len(audio)/sr,limit+1.15),3)
    if duration<len(audio)/sr-.5:
        sp.run(['ffmpeg','-y','-loglevel','error','-i',str(wav),'-t',str(duration),'-af',f'afade=t=out:st={duration-.50}:d=0.50','-codec:a','libmp3lame','-q:a','2',str(mp3)],check=True)
    tracks[mode]=dict(title=title,src=f'/audio/v067-{mode}.mp3',duration=duration,cues=cues)
    print(mode,'duration',len(audio)/sr,'active until',limit,'notes',len(cues),'beginner',sum(c['difficulty']==1 for c in cues),'holds',len(holds))
with open(root/'packages/games/motion-v067-charts.ts','w') as o:
    o.write("import type {MotionGameId} from './motion';\nimport type {MotionTrack} from './motion-v067';\n// Explicit audio-derived event timestamps; not a synthetic BPM grid.\nexport const motionTracks067:Record<MotionGameId,MotionTrack>="+json.dumps(tracks,indent=2)+";\n")
