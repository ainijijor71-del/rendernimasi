import json,os,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
os.chdir(os.path.dirname(os.path.abspath(__file__)))
R=44100;ev=json.load(open('ev.json'));D=sum(round(s['dur']*30)/30 for s in ev);N=int(D*R)+1;rg=np.random.default_rng(3);import sound as SN
dry=np.zeros((2,N+R*8));wet=np.zeros_like(dry)
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,b],'band',fs=R,output='sos'),x)
def lp(x,a,o=2):return sosfilt(butter(o,a,fs=R,output='sos'),x)
def put(x,t,g=1,p=0,w=.3):
    i=int(t*R)
    if i<0:return
    e=min(len(x),dry.shape[1]-i);x=x[:e];l,r=np.cos((p+1)*np.pi/4),np.sin((p+1)*np.pi/4)
    for c,k in((0,l),(1,r)):dry[c,i:i+e]+=x*g*k*1.2;wet[c,i:i+e]+=x*g*k*w
T=lambda d:np.arange(int(d*R))/R
nz=lambda d:rg.standard_normal(int(d*R))
def thud(v=1):
    t=T(.7);f=42+70*np.exp(-t*26);x=np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*7.5)
    return np.tanh(2.2*x)*v+lp(nz(.7),420)*np.exp(-t*28)*1.3*v+bp(nz(.7),1500,5000)*np.exp(-t*22)*.15*v
def step(wetg=1):
    t=T(.25);return lp(nz(.25),600)*np.exp(-t*38)*1.0+bp(nz(.25),1800,6000)*np.exp(-((t-.03)*30)**2)*.22*wetg
def gong(f,d=6,b=1):
    t=T(d);x=0
    for k,a,q in((1,1,.7),(2.01,.5,1.1),(2.74,.33,1.8),(3.76,.2,2.6),(5.1,.12,4)):x=x+a*np.sin(2*np.pi*f*k*t*(1+.0006*np.sin(5*t)))*np.exp(-t*q*b)
    return x*np.minimum(1,t/.004)*.5
def bonang(f,d=2.6):
    t=T(d);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q) for k,a,q in((1,1,2),(2.76,.35,4.5),(5.4,.13,9)))*np.minimum(1,t/.002)*.5
def suling(f,d):
    t=T(d);v=f*(1+.012*np.sin(2*np.pi*5*t)*np.minimum(1,t/.5));p=2*np.pi*np.cumsum(v)/R;e=np.minimum(1,t/.15)*np.minimum(1,(d-t)/.4);return (np.sin(p)+.25*np.sin(2*p)+bp(nz(d),f*.9,f*2.5)*.35)*e*.4
def thunder():
    t=T(4.5);return (lp(nz(4.5),160,3)*7*np.exp(-t*.9)*(1+.7*np.sin(9*t+np.sin(4*t)*2))+bp(nz(4.5),300,3000)*np.exp(-t*7)*1.1)*np.minimum(1,t/.02)*.5
def breath(d,vow):
    t=T(d);x=nz(d);o=0
    for f,w,a in vow:o=o+bp(x,f-w,f+w)*a
    # faint low throat under the whisper
    th=np.sign(np.sin(2*np.pi*np.cumsum(74-10*t/d+3*np.sin(23*t))/R));o=o+sum(bp(th,f-w,f+w)*a for f,w,a in vow)*.22
    return o*np.sin(np.pi*np.clip(t/d,0,1))**1.4
E_=[(480,90,1.4),(1900,200,.9),(2600,250,.5)];A_=[(760,110,1.4),(1250,160,1),(2600,250,.4)];U_=[(340,70,1.5),(820,120,.8)]
def drum(f,d=.45):
    t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+.6*np.exp(-t*40)))/R)*np.exp(-t*9)+bp(nz(d),700,2500)*np.exp(-t*60)*.4
def drone(d,f=55,a=1):
    t=T(d);x=sum(np.sin(2*np.pi*f*k*t+np.sin(t*.31*k)*1.5)*g for k,g in((1,1),(1.498,.45),(2.02,.35),(3.03,.12),(1.06,.4)))
    return x*np.minimum(1,t/1.2)*np.minimum(1,(d-t)/.8)*.16*a
# rain bed w/ automation
rn=np.stack([bp(rg.standard_normal(N),500,8500)*.6+lp(rg.standard_normal(N),500)*.8 for _ in range(2)]);rin=np.stack([lp(x,750,3) for x in rn])*1.5
go=np.zeros(N);gi=np.zeros(N)
P=[146.8,155.6,174.6,220,233.1,293.7,311.1,349.2] # pelog-like
for s in ev:
    a,d,e=s['t0'],s['dur'],s['ev'];i,j=int(a*R),int((a+d)*R);n=s['name']
    go[i:j],gi[i:j]={'out':(.13,0),'in':(.015,.19),'door':(.05,.19),'soft':(.05,.15),'none':(0,0),'malam':(0,0)}[e.get('amb','out')]
    for h in e.get('hops',[]):put(thud(),a+h,1.0*e.get('hopv',1),-.25,.35)
    for h in e.get('steps',[]):put(step(),a+h,.35,.1,.15)
    for h in e.get('foot',[]):put(step(1.6),a+h,.7,-.4,.8);put(drum(62,.4),a+h,.28,-.4,.6)
    for h in e.get('wet',[]):put(step(2.4),a+h,.6,.1,.6)
    for h in e.get('thunder',[]):put(thunder(),a+h,.75,.2,.5)
    for h in e.get('door',[]):put(thud()+0,a+h,.8,-.4,.5);put(drum(210,.3),a+h+.25,.5,-.4,.5)
    for h in e.get('whisper',[]):
        if h in(1.1,):
            put(breath(.9,E_),a+h,1.5,0,1.6);put(breath(.5,A_),a+h+1,.9,0,1.6);put(breath(.8,E_),a+h+1.45,.9,0,1.6)
        else:
            put(breath(.6,E_),a+h,1.2,0,1.6);put(breath(.55,A_),a+h+.5,1.2,0,1.6);put(breath(1.0,U_),a+h+1.1,1.5,0,1.6)
    for h in e.get('sigh',[]):put(breath(2.4,A_),a+h,1.0,0,2)
    for h in e.get('creak',[])+e.get('rope',[]):
        L=1.4;t=T(L);f=np.cumsum(38+30*np.sin(t*3)+14*rg.standard_normal(len(t)).cumsum()/200);k=(np.diff(np.floor(f/R*1.0),prepend=0)>0).astype(float);put(bp(fftconvolve(k,np.exp(-T(.03)*180))[:len(t)],350,2600)*np.sin(np.pi*t/L),a+h,1.6,-.2,.7)
    for h in e.get('sting',[]):
        for f in(233,247,349,370):put(suling(f,2.4),a+h,.22,0,.9)
        put(gong(58,5),a+h,.8,0,.6)
    for h in e.get('bell',[]):put(gong(73.4,7),a+h,.7,0,.6);put(bonang(293.7,3),a+h+.02,.25,.2,.8)
    if e.get('crick'):
        for h in e['crick']:put(bp(nz(1.4),2500,7000)*(rg.random(int(1.4*R))>.995)*8,a+h,.5,.4,.5)
    for h in e.get('riser',[]):
        L=d-h;t=T(L);x=sum(np.sin(2*np.pi*np.cumsum(f*(1+.9*(t/L)**2))/R) for f in(220,233,311,330))*.2+bp(nz(L),800,6000)*.3;put(x*(t/L)**2.2,a+h,.85,0,.5)
    if e.get('heart'):
        t=0
        while t<d-.5:
            for o,g in((0,1),(.24,.7)):put(drum(46,.3),a+t+o,.5*g,0,.05)
            t+=.95
    if e.get('run'):
        t=0
        while t<d-.1:put(step(),a+t,.55,.3,.1);t+=.31
    if e.get('drums'):
        for q in range(int(d/.15)):
            pat=[1,0,.5,.4,.9,0,.6,.5][q%8]
            if pat:put(drum([82,120,165][(q*5)%3]),a+q*.15,.5*pat*(.7+.3*q*.15/d),.2,.25)
        put(drone(d,65,1.6),a,1)
        for q in range(16):put(bonang(P[[0,1,0,3,0,1,4,3][q%8]]*2,1),a+q*.3,.2,-.3,.4)
    if e.get('lowdrone'):put(drone(d+.6,49,1.5),a,1,0,.4)
    elif e.get('drone'):put(drone(d+.6,55,1.1),a,1,0,.4)
    mel=e.get('mel',[])
    for t,k in mel:put(bonang(P[k]*2,3),a+t,.34,.25,.9);put(bonang(P[k],3),a+t+.02,.2,-.25,.6)
    su=e.get('flute',[])
    for t,k,L in su:put(suling(P[k]*2,L),a+t,.2,.3,1.1)
    if e.get('birds'):
        for q in range(int(16*e['birds'])):
            t0=rg.random()*(d-.6);f=2600+rg.random()*1600
            for m in range(rg.integers(2,5)):t=T(.09);put(np.sin(2*np.pi*np.cumsum(f+900*np.sin(np.pi*t/.09))/R)*np.sin(np.pi*t/.09),a+t0+m*.13,.07,rg.random()*1.6-.8,.5)
    for h in e.get('scream',[]):
        L=1.6;t=T(L);vb=1+.05*np.sin(2*np.pi*13*t);x=sum(((np.cumsum(f*vb*(1.25-.35*t/L))/R)%1-.5) for f in(310,337,452,618,91))*.5;x=bp(x,250,5000)*1.6+bp(nz(L),900,6000)*.8;put(np.tanh(x*1.8)*np.minimum(1,np.exp(-(t-.8)*5)),a+h,1.0,0,.6);put(thud(),a+h,1.5,0,.6);put(gong(41,6),a+h,1.0,0,.5)
m=lambda g:np.convolve(np.pad(g,(R//8,R//8),'edge'),np.ones(R//4)/(R//4),'same')[R//8:R//8+N] if 0 else fftconvolve(np.pad(g,(R//8,R//8),'edge'),np.ones(R//4)/(R//4),'same')[R//8:R//8+N]
dry[:,:N]+=rn*m(go)+rin*m(gi)
L=int(2.8*R);t=np.arange(L)/R;ir=np.stack([lp(rg.standard_normal(L),4200)*np.exp(-t*2.3) for _ in range(2)]);ir/=np.sqrt((ir**2).sum(1,keepdims=True))
x=(dry+np.stack([fftconvolve(wet[c],ir[c])[:dry.shape[1]] for c in(0,1)])*.75)[:,:N]
# silence right before the scream
# background music: ev.bgm names a theme that plays until the next scene with bgm ('stop' ends it). bgmv = volume
seg=[];last=None
for q in ev:
    b=q['ev'].get('bgm')
    if b and b!='stop' and last and last['name']==b and q['ev'].get('bgmv',1)==last['v']:continue
    if b:
        if last:last['end']=q['t0']
        last=None if b=='stop' else {'name':b,'start':q['t0'],'end':D,'v':q['ev'].get('bgmv',1)}
        if last:seg.append(last)
ext=np.zeros((2,N))
def lay(y,t0,g=1):
    i=max(0,int(t0*R));e=min(y.shape[1],N-i);ext[:,i:i+e]+=y[:,:e]*g
for k,g in enumerate(seg):
    d=g['end']-g['start']+.9;a,b=SN.musik(g['name'],d,seed=7+k);y=(a+SN.reverb(b))[:,:int(d*R)];y=y/(np.sqrt((y**2).mean())+1e-9)*.105*g['v']
    n=int(.5*R);y[:,:n]*=np.linspace(0,1,n);n=int(1.1*R);y[:,-n:]*=np.linspace(1,0,n);lay(y,g['start']-.1)
for q in ev:
    e=q['ev']
    for n,ts in(e.get('efek') or {}).items():
        if n not in SN.EFEK:raise SystemExit('efek tidak dikenal: '+n+' (pilih: '+', '.join(SN.EFEK)+')')
        fn,_,p,w=SN.EFEK[n]
        for h in ts:
            m=SN.Mix(6);m.put(fn(),0,1,p,w*.6);y=m.dry+SN.reverb(m.wet);y=y/np.abs(y).max()*SN.KERAS.get(n,.42)*e.get('efekv',1);lay(y,q['t0']+h)
    for n in e.get('alas') or []:lay(SN.alas(n,q['dur']+.35),q['t0'],1.6)
x=x+ext
for q in ev:
    if q['ev'].get('scream'):
        i=int(q['t0']*R);k=int(q['ev']['scream'][0]*R);x[:,i:i+k]*=.06
fo=int(1.2*R);x[:,-fo:]*=np.linspace(1,0,fo)
x=np.tanh(x/np.percentile(abs(x),99.7)*.95)*.93
for q in ev:
    a,b=int(q['t0']*R),int((q['t0']+q['dur'])*R);print(q['name'],round(20*np.log10(np.sqrt((x[:,a:b]**2).mean())),1))
wavfile.write('a.wav',R,(x.T*32767).astype(np.int16))
