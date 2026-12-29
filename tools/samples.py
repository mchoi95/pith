"""Turns public-domain (CC0) instrument recordings into one small sound pack for the browser.
usage: python3 tools/samples.py <folder with vcsl/ and vsco/ partial clones> <out dir>"""
import sys,os,re,json,subprocess,struct,wave
import numpy as np
from scipy.signal import resample_poly,butter,sosfilt
LIB,OUT=sys.argv[1],sys.argv[2]
SR=44100
I='Idiophones/Struck Idiophones/';C='Chordophones/';M='Membranophones/Struck Membranophones/';A='Aerophones/Edge-blown Aerophones/';P='Idiophones/Plucked Idiophones/'
# name: (repo, dir, regex, notes or None, seconds, kbps)
MEL={
'marimba':('vcsl',I+'Marimba',r'Outrigger_(N)_med','F1 C2 B2 F3 C4 B4 F5 C6',1.6,80),
'chimes':('vcsl',I+'Hand Chimes',r'sus_(N)_r01','C3 E3 G#3 C4 E4 G#4 C5 E5 G#5',2.6,80),
'balafon':('vcsl',I+'Balafon/Soft Mallet',r'softM_(N)_vl2','C#3 F3 C4 F4 C5 F5',1.2,80),
'zither':('vcsl',C+'Zithers/Dan Tranh/Normal',r'^(N)_mf','C#2 F#2 G#2 C#3 F#3 B3 D#4 G#4 B4',2.2,80),
'vibes':('vcsl',I+'Vibraphone/Soft Mallets',r'soft_(N)_v2','F2 A2 C3 E3 G3 B3 D4 F4 A4 C5 E5',2.6,80),
'bvibes':('vcsl',I+'Vibraphone/Bowed',r'bowed_(N)_','A2 E3 G3 D4 A4 E5',4.2,72),
'glass':('vcsl','Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow',r'_(N)_Slow','D#4 F#4 A#4 D5',4.5,72),
'ocarina':('vcsl',A+'Ocarina, Small/Staccato',r'ocarina_(N)_','A4 B4 D5 F5 G#5 B5',0.7,80),
'ocasus':('vcsl',A+'Ocarina, Typical/Sustains/Sus',r'Sus_(N)\.','A3 D4 F#4 A4 C#5',1.8,80),
'harp':('vcsl',C+'Composite Chordophones/Folk Harp',r'Normal_(N)_v2','C1 F#1 C2 E2 G#2 C3 E3 G#3 C4 E4 G#4 C5 E5',2.6,80),
'kalimba':('vcsl',P+'Kalimba, Tanzania',r'Main_(N)_k\d+_','G#1 C#2 G2 A#2 D#3 G3 A#3 D4 G4 B4 E5',1.6,80),
'piano':('vcsl',C+'Zithers/Upright Piano, Knight/Sustains',r'vl2_rr1_(N)\.','A0 D#1 A1 D#2 A2 D#3 A3 D#4 A4 D#5 A5',3.0,80),
'psalbow':('vcsl',C+'Zithers/Psaltery, Bowed and Plucked/LongBow',r'Psaltery_(N)_','A#3 D4 F#4 A#4 D5 F#5',3.0,72),
'psaltery':('vcsl',C+'Zithers/Psaltery, Bowed and Plucked/Pluck',r'Psaltery_(N)_','A#3 D4 F#4 A#4 D5 F#5',2.0,80),
'recorder':('vcsl',A+'Baroque Tenor Recorder/Staccato',r'Stac_(N)_','C3 E3 G#3 C4 E4 G#4',0.7,80),
'recsop':('vcsl',A+'Baroque Soprano Recorder/Staccato',r'Stac_(N)_','C4 E4 G#4 C5 E5',0.6,80),
'organ':('vcsl',"Aerophones/Edge-blown Aerophones/Renaissance Organ/8'",r'Room_(N)_','C1 E1 G#1 C2 E2 G#2 C3 E3 G#3 C4 E4 G#4 C5',2.0,72),
'glock':('vcsl',I+'Glockenspiel',r'medium_(N)_','G4 C5 G5 C6 G6 C7',2.0,96),
'strum':('vcsl',C+'Composite Chordophones/Strumstick/Finger',r'Main_(N)_vl2','D2 G2 B2 D3 F#3 A3 C#4 E4 G4',1.6,80),
'bass':('vsco','Strings/Solo Contrabass/Pizz',r'Pizz_(N)_v1_rr1','E0 G0 A#0 D1 F#1 A1 C#2 E2',1.8,72),
'cpizz':('vsco','Strings/Cello Section/pizzT',r'pizzT_(N)_v1_RR1','C1 G1 D2 A2 E3 B3',1.2,72),
'vpizz':('vsco','Strings/Violin Section/Pizz',r'Pizz_(N)_v1_rr1','G2 B2 D3 F#3 A3 C4 E4 G4 B4',0.9,80),
'cello':('vsco','Strings/Cello Section/susvib',r'susvib_(N)_v1_1','C1 G1 D2 A2 E3',5.0,72),
'viola':('vsco','Strings/Viola Section/susvib',r'susvib_(N)_v1_1','C2 G2 D3 A3 E4',5.0,72),
'violin':('vsco','Strings/Violin Section/susVib',r'susVib_(N)_v1','G2 D3 A3 E4 B4',5.0,72),
'flute':('vsco','Woodwinds/Flute/stac',r'stac_(N)_v2_rr1','A3 C4 E4 A4 C5 E5 A5',0.7,80),
'clarinet':('vsco','Woodwinds/Clarinet/stac',r'stac_(N)_v2_rr1','D2 A#2 F3 D4 A#4',0.7,80),
'bassoon':('vsco','Woodwinds/Bassoon/stac',r'Bassoon_(N)_v2_rr1','A#0 F1 A1 E2 A2 E3',0.7,72),
'horn':('vsco','Brass/F Horn/sus',r'sus_(N)_v1_1','C1 G1 D2 A2 D4',3.5,72),
}
# single hits: name:(repo,path,seconds,kbps)
HIT={
'kick':('vcsl',M+'Bass Drum 1/BDrumNew_hit_v3_rr1_Sum.wav',1.0,72),
'cajL':('vcsl',I+'Cajon/Cajon_hit1_mp_rr1.wav',.6,72),'cajM':('vcsl',I+'Cajon/Cajon_hit2_mp_rr1.wav',.5,80),'cajH':('vcsl',I+'Cajon/Cajon_hit3_mp_rr1.wav',.4,80),
'shkD':('vcsl',I+'Shaker, Small/Mid_ShakerHighFaster_Down_rr1.wav',.3,96),'shkU':('vcsl',I+'Shaker, Small/Mid_ShakerHighFaster_Up_rr1.wav',.3,96),
'cab':('vcsl',I+'Cabasa/Cabasa1_Hit_rr1_Mid.wav',.3,96),'cabR':('vcsl',I+'Cabasa/Cabasa1_Rub_v1_rr1_Mid.wav',.6,96),
'gui':('vcsl',I+'Guiro/Guiro_Hit_rr1_Mid.wav',.3,96),'guiS':('vcsl',I+'Guiro/Guiro_Med_rr1_Mid.wav',.7,96),
'wood':('vcsl',I+'Woodblock/wood_click_mp.wav',.3,96),'wood2':('vcsl',I+'Woodblock/wood_click2_mp.wav',.3,96),
'frmL':('vcsl',M+'Frame Drum/HDrumL_Hit_v2_rr1_Sum.wav',1.2,72),'frmS':('vcsl',M+'Frame Drum/HDrumS_HitMuted_v2_rr1_Sum.wav',.5,72),
'clap':('vcsl',I+'Claps/Clap_rr1.wav',.4,96),'clap2':('vcsl',I+'Claps/SoloClap_vl2.wav',.3,96),
'tri':('vcsl',I+'Triangles/Triangle1_Hit_v1_rr1_Mid.wav',1.6,96),'triM':('vcsl',I+'Triangles/Triangle1_HitM_v1_rr2_Mid.wav',.3,96),
'bonH':('vcsl',M+'Bongos/BongoH_Hit1_v2_rr1_Mid.wav',.4,80),'bonL':('vcsl',M+'Bongos/BongoL_Hit1_v2_rr1_Mid.wav',.5,80),
'logH':('vcsl',I+'Slit Drum/LogDrumHi_MedM_v2_rr1_Sum.wav',.8,72),'logL':('vcsl',I+'Slit Drum/LogDrumLo_MedM_v2_rr1_Sum.wav',.8,72),
'cym':('vcsl',I+'Finger Cymbals/Fing_Cymb.wav',2.2,96),'tamb':('vcsl',I+'Tambourine 1/Tamb1_Hit_v1_rr1_Mid.wav',.5,96),
'sleigh':('vcsl',I+'Sleigh Bells/Sleighbells_Hit_rr1_Mid.wav',.7,96),
'mark':('vcsl',I+'Mark Trees/Legacy/windchimes_asc1.wav',3.5,80),'markD':('vcsl',I+'Mark Trees/Legacy/windchimes_slowDesc1.wav',4.5,80),
'belltree':('vcsl',I+'Bell Tree/Stroke/BellTree_Stroke_3_Mid.wav',3.0,80),
'flex':('vcsl',I+'Flexatone/flexatone1.wav',1.4,80),'ratch':('vcsl',I+'Ratchet/Ratchet1_Slow_rr1_Mid.wav',1.4,96),
'ocean':('vcsl','Membranophones/Other Membranophones/Ocean Drum/OceanDrum_Sus_1_Mid.wav',6.0,72),
}
PC={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    m=re.match(r'([A-Ga-g])(#?)(-?\d)',n);return 12*(int(m[3])+1)+PC[m[1].upper()]+(1 if m[2] else 0)
def listing(repo,d): return [l for l in subprocess.run(['git','-C',f'{LIB}/{repo}','-c','core.quotepath=off','ls-tree','-r','HEAD','--name-only'],capture_output=True,text=True).stdout.split('\n') if l.startswith(d+'/')]
def read(path):
    x=subprocess.run(['ffmpeg','-v','error','-i',path,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(x,np.float32).astype(np.float64)
def trim(x):
    pk=np.abs(x).max();e=np.abs(x);i=np.argmax(e>pk*.03);return x[max(0,i-60):]
def f0(x,lo=25,hi=4500):
    """pitch by harmonic-weighted spectrum peak, in fractional midi"""
    s=x[int(.06*SR):int(.06*SR)+65536];s=np.pad(s,(0,max(0,65536-len(s))))*np.hanning(65536)
    S=np.abs(np.fft.rfft(s,262144));fr=np.arange(len(S))*SR/262144;return S,fr
def near_peak(S,fr,m,w=.7):
    a,b=440*2**((m-w-69)/12),440*2**((m+w-69)/12);i,j=np.searchsorted(fr,[a,b]);k=i+np.argmax(S[i:j+1]);return fr[k],S[k]
def main():
    os.makedirs(OUT,exist_ok=True)
    want={'vcsl':[], 'vsco':[]};sel={}
    for n,(repo,d,rx,notes,dur,kb) in MEL.items():
        fl=listing(repo,d);L=[]
        for nt in notes.split():
            r=re.compile(rx.replace('(N)','('+re.escape(nt).replace(r'\#','#')+')'));c=[f for f in fl if r.search(os.path.basename(f))]
            if not c: print('missing',n,nt);continue
            L.append((nt,c[0]));want[repo].append(c[0])
        sel[n]=L
    for n,(repo,p,_,_) in HIT.items(): want[repo].append(p)
    for repo,l in want.items():
        r=subprocess.run(['git','-C',f'{LIB}/{repo}','checkout','HEAD','--']+l,capture_output=True,text=True)
        if r.returncode: print(r.stderr[:800])
    blob=b'';idx={'mel':{},'hit':{}}
    def enc(x,kb):
        p=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-c:a','libmp3lame','-b:a',f'{kb}k','-f','mp3','-'],input=x.astype(np.float32).tobytes(),capture_output=True);return p.stdout
    def shape(x,dur):
        x=trim(x)[:int(dur*SR)].copy();n=min(len(x),int(max(.05,dur*.35)*SR));x[-n:]*=np.cos(np.linspace(0,np.pi/2,n))**1.5;return x
    for n,(repo,d,rx,notes,dur,kb) in MEL.items():
        data=[];sh=[]
        for nt,p in sel[n]:
            x=trim(read(f'{LIB}/{repo}/{p}'));S,fr=f0(x);m=midi(nt)
            sc={}
            for k in(-24,-12,0,12,24,36):
                h=0
                for q,w in((1,1.),(2,.5),(3,.4)):
                    mm=m+k+12*np.log2(q)
                    if 24<mm<118:h+=w*np.log1p(near_peak(S,fr,mm)[1]*30/S.max())
                # punish energy below the candidate (it would be the true octave)
                if m+k-12>24:h-=.8*np.log1p(near_peak(S,fr,m+k-12)[1]*30/S.max())
                sc[k]=h
            data.append((nt,m,x,S,fr,sc))
        tot={k:sum(d_[5][k] for d_ in data) for k in(-24,-12,0,12,24,36)};k=max(tot,key=tot.get);out=[]
        for nt,m,x,S,fr,sc in data:
            f,_=near_peak(S,fr,m+k,.75);mm=69+12*np.log2(f/440)
            y=shape(x,dur);y*=.7/np.abs(y).max();b=enc(y,kb);out.append([round(mm,2),len(blob),len(b)]);blob+=b
        idx['mel'][n]=out;print(n,'octave',k,[ (d_[0],o[0]) for d_,o in zip(data,out)])
    for n,(repo,p,dur,kb) in HIT.items():
        y=shape(read(f'{LIB}/{repo}/{p}'),dur);y*=.8/np.abs(y).max();b=enc(y,kb);idx['hit'][n]=[len(blob),len(b)];blob+=b
    if os.path.exists(f'{LIB}/foley'):
        for f in sorted(os.listdir(f'{LIB}/foley')):
            if f.endswith('.wav'):
                x=read(f'{LIB}/foley/{f}');b=enc(x,128);idx['hit'][f[:-4]]=[len(blob),len(b)];blob+=b
    open(f'{OUT}/sound.bin','wb').write(blob);json.dump(idx,open(f'{OUT}/sound.json','w'),separators=(',',':'))
    print(len(blob)/1e6,'MB')
main()
