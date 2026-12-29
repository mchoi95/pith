"""Synthesises every non-instrument sound from scratch: peeling, snapping, popping, squelching. usage: foley.py <out dir>"""
import sys,os,wave
import numpy as np
from scipy.signal import butter,sosfilt,lfilter
SR=44100;rng=np.random.default_rng(7);OUT=sys.argv[1];os.makedirs(OUT,exist_ok=True)
def save(n,x,pk=.8):
    x=x/np.abs(x).max()*pk;w=wave.open(f'{OUT}/{n}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype(np.int16).tobytes());w.close()
def bp(x,a,b,o=2): return sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x)
def lp(x,a,o=2): return sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def hp(x,a,o=2): return sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
def add(buf,i,g):
    n=len(buf);i=int(i)%n;m=min(len(g),n-i);buf[i:i+m]+=g[:m]
    if m<len(g): buf[:len(g)-m]+=g[m:]          # wrap, so loops are seamless
def fibre(f,d,a):                                # one fibre letting go
    n=int(d*6*SR);t=np.arange(n)/SR;x=rng.standard_normal(n);x=lfilter([1,-1],[1,-.5],x)
    r=np.exp(-np.pi*f/3.5/SR);y=lfilter([1],[1,-2*r*np.cos(2*np.pi*f/SR),r*r],x*np.exp(-t/d*2.2));return a*y/np.abs(y).max()*np.exp(-t/d)
def bubble(f,d,a):                               # one wet little bubble
    n=int(d*5*SR);t=np.arange(n)/SR;return a*np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t/d)*np.minimum(1,t/.0008)
def peel(T,rate,zipf,wet,low,bright):
    n=int(T*SR);b=np.zeros(n);k=rng.poisson(rate*T)
    # fibres break in little runs, not evenly: a self-exciting process
    ts=[];t=0
    while t<T:
        t+=rng.exponential(1/(rate/6));m=rng.geometric(1/6)
        ts+=list(t+np.cumsum(rng.exponential(.6/rate,m)))
    for t in ts:
        a=min(1.,.09*(rng.pareto(1.7)+1));f=np.exp(rng.normal(np.log(1500*bright),.55));add(b,t*SR,fibre(min(9000,f),rng.uniform(.0012,.0055),a))
    if zipf:                                     # stick-slip: teeth of the zip
        t=0
        while t<T: t+=1/(zipf*np.exp(rng.normal(0,.07)));add(b,t*SR,fibre(rng.uniform(900,2600)*bright,.0022,.22*rng.uniform(.4,1)))
    for _ in range(int(wet*T)): add(b,rng.uniform(0,n),bubble(rng.uniform(500,1900),rng.uniform(.004,.012),.16*rng.uniform(.2,1)))
    # the skin itself is a drum: low body that follows the fibres
    e=lp(np.abs(np.tile(b,3)),24)[n:2*n];body=bp(np.tile(rng.standard_normal(n),3),110,330)[n:2*n]*e;hiss=bp(np.tile(rng.standard_normal(n),3),2500,8500)[n:2*n]*e
    body/=np.abs(body).max();hiss/=np.abs(hiss).max();return b/np.abs(b).max()+low*body*.7+.22*hiss
save('peelA',peel(2.6,55,0,16,.9,.8));save('peelB',peel(2.4,170,46,22,.75,1.));save('peelC',peel(2.2,380,92,26,.55,1.25))
def T(d): return np.arange(int(d*SR))/SR
# first bite: thumb goes through the skin, a hiss of oil
t=T(.55);x=np.zeros(len(t));add(x,0,fibre(700,.012,1.));add(x,.004*SR,fibre(2100,.006,.8));x+=.8*np.sin(2*np.pi*(95*t+20*np.exp(-t*60)))*np.exp(-t*28);x+=.32*hp(rng.standard_normal(len(t)),4200)*np.exp(-((t-.05)/.05)**2);
for i in range(9): add(x[:],(.02+.2*rng.random())*SR,bubble(rng.uniform(600,1500),.008,.25))
save('bite',x)
# last fibre lets go
t=T(.5);x=np.zeros(len(t))
for i in range(7): add(x,(.0+i*.006*rng.uniform(.5,1.4))*SR,fibre(rng.uniform(900,3800),.004,rng.uniform(.4,1)))
x+=.9*np.sin(2*np.pi*(140*t+34*(1-np.exp(-t*30))))*np.exp(-t*17)*np.minimum(1,t/.002);x+=.18*bp(rng.standard_normal(len(t)),700,5000)*np.exp(-((t-.09)/.05)**2);save('snap',x)
# corks: stones popping out of the flesh
for k,f in enumerate((210,285,370)):
    t=T(.32);s=f*(1+2.2*(1-np.exp(-t*34)));x=np.sin(2*np.pi*np.cumsum(s)/SR)*np.exp(-t*24)*np.minimum(1,t/.0015);x+=.35*fibre(1300,.004,1.)[:1].sum()*0;y=fibre(1800+300*k,.005,.5);x[:len(y)]+=y[:len(x)];x+=.25*bp(rng.standard_normal(len(t)),300,1800)*np.exp(-((t-.05)/.03)**2);save(f'cork{k+1}',x)
# small button of skin flicking off
t=T(.16);x=np.sin(2*np.pi*(900*t+240*t*t*8))*np.exp(-t*60)*.7;y=fibre(2600,.0025,1.);x[:len(y)]+=y[:len(x)];save('button',x)
# ribbon tumbling through air, then landing flat
t=T(1.0);x=bp(rng.standard_normal(len(t)),250,1500)*(np.exp(-((t-.32)/.17)**2))*(.6+.4*np.sin(2*np.pi*(9*t+9*t*t)));save('flutter',x,.6)
t=T(.5);x=np.zeros(len(t));
for i in range(26): add(x,(.012*i*rng.uniform(.7,1.2))*SR,fibre(rng.uniform(260,900),.009,np.exp(-i/9)))
x+=.8*np.sin(2*np.pi*88*t)*np.exp(-t*24);save('flop',lp(x,3800))
# squelch when bare fruit is poked
for k in range(2):
    t=T(.35);x=np.zeros(len(t))
    for i in range(34): add(x,abs(rng.normal(.06,.05))*SR,bubble(rng.uniform(220,1000),rng.uniform(.006,.02),rng.uniform(.2,1)))
    x+=.5*bp(rng.standard_normal(len(t)),200,900)*np.exp(-((t-.05)/.035)**2);save(f'squish{k+1}',lp(x,4200))
# ice: glassy crack and long skate
for k in range(2):
    t=T(.7);x=np.zeros(len(t))
    for i in range(22): add(x,rng.exponential(.045)*SR,fibre(rng.uniform(2200,7800),.004,rng.uniform(.1,1)))
    for f in(1830,2790,4170,5230): x+=.12*np.sin(2*np.pi*f*(1+.03*k)*t)*np.exp(-t*rng.uniform(9,22))
    save(f'crack{k+1}',x)
n=int(2.4*SR);x=bp(np.tile(rng.standard_normal(n),3),1500,7000)[n:2*n];m=1+.35*np.sin(2*np.pi*5*np.arange(n)/n*4)*0+.3*lp(np.tile(rng.standard_normal(n),3),14)[n:2*n]*30;y=x*np.clip(m,.2,2)
for i in range(60): add(y,rng.uniform(0,n),fibre(rng.uniform(3000,8000),.003,rng.uniform(.3,1.8)))
save('skate',y)
# moss: soft tearing felt, no zip
save('felt',lp(peel(2.6,120,0,4,1.3,.5),2600))
# a shy lump squeaking away under the skin
t=T(.22);x=np.sin(2*np.pi*np.cumsum(620+480*np.sin(np.pi*t/.22)+40*np.sin(2*np.pi*34*t))/SR)*np.sin(np.pi*t/.22)**.7;save('squeak1',lp(x+.2*np.sign(x),3200))
t=T(.3);x=np.sin(2*np.pi*np.cumsum(900-500*(t/.3)+60*np.sin(2*np.pi*27*t))/SR)*np.sin(np.pi*t/.3)**.6;save('squeak2',lp(x+.2*np.sign(x),3200))
# air for the hub and the inside of the night
n=int(6*SR);a=np.tile(rng.standard_normal(n),3);x=lp(bp(a,120,700),500)[n:2*n];w=1+.6*np.sin(2*np.pi*np.arange(n)/n)+.3*np.sin(2*np.pi*3*np.arange(n)/n+1);save('air',x*w,.5)
print(len(os.listdir(OUT)),'sounds')
