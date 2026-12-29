"""Joins the filmed shots and their sound.  python3 tools/trailer_mix.py <shots dir> <out.mp4> [crf]"""
import sys,json,subprocess,os,glob
import numpy as np
D,OUT=sys.argv[1],sys.argv[2]; CRF=sys.argv[3] if len(sys.argv)>3 else '18'; SR=44100
P=json.loads(subprocess.check_output(['node','-e',"const s=require('./shots.js');console.log(JSON.stringify({total:s.total,shots:Object.entries(s)}))"],cwd=os.path.dirname(os.path.abspath(__file__))))
N=int((P['total']+.5)*SR); mix=np.zeros((N,2),np.float32)
def put(x,at,fi=.004,fo=.02,g=1.):
    x=x.copy(); a,b=int(fi*SR),int(fo*SR)
    if a: x[:a]*=np.linspace(0,1,a)[:,None]
    if b: x[-b:]*=np.linspace(1,0,b)[:,None]
    i=int(at*SR); n=min(len(x),N-i); mix[i:i+n]+=x[:n]*g
frames=[]
for name,s in P['shots']:
    d=os.path.join(D,name); w=np.fromfile(d+'/sound.f32',np.float32).reshape(-1,2); T=s['T']; cuts=json.load(open(d+'/cuts.json')); f=sorted(glob.glob(d+'/*.jpg')); assert len(f)==sum(s['f']),(name,len(f),s['f']); frames+=f
    sec=lambda a,b:w[int(a*SR):int(b*SR)]
    if name=='open':
        (a0,b0),(a1,b1)=cuts; put(sec(a0,b0+.03),T,.004,.03); T2=T+b0-a0; put(sec(a1,b1+s['tail']-.1),T2,.02,.6)
    elif name=='night':
        (a0,b0),(a1,b1)=cuts; put(sec(a0,b0+.5),T,.5,.5,1.1); put(sec(a1,b1),T+b0-a0-.0,.4,.25,1.1)
    elif name=='end': put(w,T,.35,1.3)
    else: put(w,T,.012,.05,.8)
    print(f"{name:9s} at {T:5.2f}  frames {len(f):4d}  peak {np.abs(w).max():.2f}  rms {20*np.log10(np.sqrt((w**2).mean())+1e-9):.1f} dB")
mix=mix[:int(P['total']*SR)]; g=10**(-15.5/20)/np.sqrt((mix**2).mean()); mix*=min(g,3)
mix=np.tanh(mix/ .95)*.95 if np.abs(mix).max()>.95 else mix; print('total',round(P['total'],2),'s  gain',round(float(g),2),'peak',round(float(np.abs(mix).max()),2))
win=SR; print('level by second:',' '.join(str(int(20*np.log10(np.sqrt((mix[i:i+win]**2).mean())+1e-9))) for i in range(0,len(mix)-win,win)))
wav=os.path.join(D,'mix.f32'); mix.astype(np.float32).tofile(wav); lst=os.path.join(D,'list.txt'); open(lst,'w').write(''.join(f"file '{x}'\nduration {1/30:.8f}\n" for x in frames))
subprocess.check_call(['ffmpeg','-v','error','-y','-r','30','-f','concat','-safe','0','-i',lst,'-f','f32le','-ar',str(SR),'-ac','2','-i',wav,'-vf','format=yuv420p','-r','30','-c:v','libx264','-preset','slow','-crf',CRF,'-profile:v','high','-c:a','aac','-b:a','224k','-shortest','-movflags','+faststart',OUT]); print(OUT,os.path.getsize(OUT)//1024,'KB')
