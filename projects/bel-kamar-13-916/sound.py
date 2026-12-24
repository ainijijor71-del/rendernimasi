"""Instruments, effects and background music, all synthesized. Used by audio.py.
Listen to everything:  python3 sound.py katalog   -> katalog_musik.wav, katalog_efek.wav"""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
R=44100;rg=np.random.default_rng(11)
T=lambda d:np.arange(int(d*R))/R
nz=lambda d:rg.standard_normal(int(d*R))
def bp(x,a,b,o=2):return sosfilt(butter(o,[a,min(b,R*.47)],'band',fs=R,output='sos'),x)
def lp(x,a,o=2):return sosfilt(butter(o,a,fs=R,output='sos'),x)
def hp(x,a,o=2):return sosfilt(butter(o,a,'high',fs=R,output='sos'),x)
def env(d,a=.01,r=.1):t=T(d);return np.minimum(1,t/a)*np.minimum(1,np.maximum(0,(d-t)/r))
def phase(f):return 2*np.pi*np.cumsum(f)/R
def norm(x,p=1):return x*(p/(np.abs(x).max()+1e-9))
# ---------- instruments (peak about 1)
def bilah(f,d=3,q=1.6,b=.3):      # slenthem, gender, saron: bronze bars with a slow beat
    t=T(d);return sum(a*np.sin(2*np.pi*f*k*t+.4*np.sin(2*np.pi*4.6*t)*(k==1))*np.exp(-t*g) for k,a,g in((1,1,q),(1.004,.5,q),(2.76,b,q*2.6),(5.4,b*.4,q*6)))*np.minimum(1,t/.004)*.6
def gong(f=55,d=8):
    t=T(d);return sum(a*np.sin(2*np.pi*f*k*t*(1+.0008*np.sin(4*t)))*np.exp(-t*g) for k,a,g in((1,1,.45),(1.012,.7,.5),(2.02,.45,.9),(2.71,.3,1.5),(3.8,.16,2.4),(5.2,.1,4)))*np.minimum(1,t/.012)*.5
def kempul(f=110,d=4):return gong(f,d)*.8
def suling(f,d):
    t=T(d);v=f*(1+.014*np.sin(2*np.pi*5.2*t)*np.clip((t-.25)/.5,0,1))*(1-.05*np.exp(-t*14));p=phase(v);return (np.sin(p)+.22*np.sin(2*p)+.07*np.sin(3*p)+bp(nz(d),f*.9,f*3)*.3)*env(d,.12,min(.5,d*.4))*.6
def rebab(f,d,f0=None):            # bowed, slides in from f0
    t=T(d);f0=f0 or f*.94;v=(f+(f0-f)*np.exp(-t*7))*(1+.013*np.sin(2*np.pi*5.7*t)*np.clip(t/.5,0,1));p=phase(v)/(2*np.pi);x=(p%1-.5)+.12*nz(d);y=bp(x,f*.9,f*2.2)+.7*bp(x,900,1500)+.35*bp(x,2300,3200);return norm(y*env(d,.18,min(.5,d*.35)),.7)
VOW={'a':((760,90,1),(1250,110,.6),(2700,160,.25)),'u':((330,60,1),(780,90,.5),(2400,150,.08)),'o':((460,70,1),(880,90,.6),(2500,150,.12)),'i':((290,50,1),(2250,140,.4),(3000,170,.25)),'e':((480,70,1),(1850,130,.45),(2600,160,.2))}
def sinden(f,d,v='a',f0=None,air=.05):   # wordless female voice
    t=T(d);f0=f0 or f*.9;vib=1+.02*np.sin(2*np.pi*(5.4+.4*np.sin(t))*t)*np.clip((t-.2)/.7,0,1);fr=(f+(f0-f)*np.exp(-t*6))*vib;p=phase(fr);n=max(3,min(30,int(6000/f)));src=sum(np.sin(k*p)/k**1.25 for k in range(1,n))+air*nz(d);y=sum(a*bp(src,c-w,c+w,1) for c,w,a in VOW[v]);return norm(y*env(d,.16,min(.6,d*.4)),.7)
def gumam(f,d):                    # low male hum, slightly ritual
    return norm(sum(sinden(f*k,d,'u',f*k,.02)*a for k,a in((1,1),(1.007,.7),(.5,.6),(1.5,.25))),.7)
def kecapi(f,d=2.2):
    t=T(d);return sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0004*k*k)*t)*np.exp(-t*(1.6+k*.8))/k**1.1 for k in range(1,12))*np.minimum(1,t/.002)*.5
def piano(f,d=4):
    t=T(d);return (sum(np.sin(2*np.pi*f*k*np.sqrt(1+.0003*k*k)*t+k)*np.exp(-t*(.8+k*.45))/k**1.5 for k in range(1,10))+lp(nz(d),900)*np.exp(-t*60)*.5)*np.minimum(1,t/.004)*.55
def kotak(f,d=2.4):                # music box, a little out of tune
    t=T(d);f*=1+rg.normal(0,.004);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*g) for k,a,g in((1,1,2.6),(3.01,.35,5),(6.1,.15,11)))*np.minimum(1,t/.001)*.5
def angklung(f,d=1.1):
    t=T(d);tr=.5+.5*np.abs(np.sin(2*np.pi*7.5*t));return (np.sin(2*np.pi*f*t)+.6*np.sin(4*np.pi*f*t)+.12*bp(nz(d),1500,4000))*tr*env(d,.05,.35)*.45
def karinding(f,d):                # bamboo jaw harp pulse
    t=T(d);x=np.sign(np.sin(2*np.pi*f*t));c=700+600*np.sin(2*np.pi*1.7*t);y=sum(bp(x,a-90,a+90)*np.clip(1-np.abs(c-a)/260,0,1) for a in(300,520,760,1040,1300));g=np.exp(-((t*4)%1)*4);return norm((y+lp(x,240)*.3)*g*env(d,.02,.1),.7)
def senar(fs,d,trem=0):            # string cluster
    t=T(d);x=sum(((f*(1+rg.normal(0,.003))*t+rg.random())%1-.5) for f in fs for _ in(0,1));x=lp(x,2400)
    if trem:x=x*(.55+.45*np.sin(2*np.pi*trem*t))
    return norm(x*env(d,d*.35,d*.25),.6)
def pad(f,d):t=T(d);return norm(sum(np.sin(2*np.pi*f*k*t+1.5*np.sin(t*.27*k+k))*a for k,a in((1,1),(1.5,.45),(2,.35),(1.03,.4),(3,.1)))*env(d,min(2,d*.3),min(2,d*.3)),.6)
def kendang(k):                    # d low, t slap, k mid, p rim
    f,g,d,s=dict(d=(78,9,.5,.25),k=(150,14,.35,.35),t=(260,26,.2,.9),p=(420,40,.12,.6))[k];t=T(d);return (np.sin(phase(f*(1+.7*np.exp(-t*45))))*np.exp(-t*g)+bp(nz(d),900,3800)*np.exp(-t*70)*s)*.8
def sub(f=42,d=1.2):t=T(d);return np.sin(phase(f*(1+.8*np.exp(-t*18))))*np.exp(-t*4)
# ---------- background music. Each returns (dry, wet) stereo of length d
PEL=[146.8,157.5,175.2,207.5,220,235.2,263.5,293.7,315,350.5,415,440]     # pelog-like
SLE=[130.8,150.2,172.6,198.2,227.7,261.6,300.5,345.2,396.5,455.4,523.2]   # slendro-like
MIN=[110,123.5,130.8,146.8,164.8,174.6,207.7,220,246.9,261.6,293.7,329.6] # harmonic minor
class Mix:
    def __init__(s,d):s.n=int(d*R);s.dry=np.zeros((2,s.n+R*9));s.wet=np.zeros_like(s.dry)
    def put(s,x,t,g=1,p=0,w=.5):
        i=int(t*R)
        if i<0 or i>=s.n:return
        for c,k in((0,np.cos((p+1)*np.pi/4)),(1,np.sin((p+1)*np.pi/4))):s.dry[c,i:i+len(x)]+=x*g*k*1.2;s.wet[c,i:i+len(x)]+=x*g*k*w*1.2
def lagu(n,lo,hi,r,start=None):    # phrase A A' B A so a tune can be recognised
    def walk(a,m):
        o=[a]
        for _ in range(m-1):o.append(int(np.clip(o[-1]+r.choice([-2,-1,-1,0,1,1,2]),lo,hi)))
        return o
    q=max(2,n//4);a=walk(start if start is not None else (lo+hi)//2,q);a2=a[:-1]+[lo];b=walk(hi-1,q);return (a+a2+b+a)[:n]
def musik(name,d,seed=1):
    r=np.random.default_rng(seed);m=Mix(d);p=m.put
    def cyc(beat,f):
        t,i=0,0
        while t<d:f(t,i);t+=beat;i+=1
    if name=='mistis':             # slow gamelan, mist and distance
        B=1.15;tune=lagu(16,1,6,r);p(pad(PEL[0]/2,d),0,.16)
        def f(t,i):
            k=i%16;n=tune[k]
            if k==0:p(gong(55),t,.7,0,.6)
            if k%8==4:p(kempul(PEL[0]/1),t,.25,.3,.7)
            if i%2==0:p(bilah(PEL[n]/1,4,1.1),t,.42,-.2,.7)
            p(bilah(PEL[(n+4)%12]*1,2.4,2.4,.2),t+B/2,.16,.35,.9);p(bilah(PEL[(n+2)%12]*2 if n<5 else PEL[n],2,2.8,.2),t,.1,.5,.9)
            if k in(5,13):p(suling(PEL[n]*2,B*2.4),t,.2,.3,1.3)
        cyc(B,f)
    elif name=='sinden':           # female voice over rebab, no words
        B=2.3;tune=lagu(8,3,9,r);p(pad(PEL[0]/2,d),0,.2)
        def f(t,i):
            n=tune[i%8];pr=tune[(i-1)%8]
            if i%4==0:p(gong(55),t,.55,0,.6)
            if i%4!=3:p(sinden(PEL[n],B*1.25,'aouaoeau'[i%8],PEL[pr]),t+.1,.4,-.1,1.5)
            else:p(rebab(PEL[n],B*1.1,PEL[pr]),t,.26,.3,1.1)
            for j in range(3):p(bilah(PEL[(n+j*2)%12],3,1.8,.2),t+j*B/3,.13,.4,.9)
        cyc(B,f)
    elif name=='ritual':           # kendang, jaw harp, low hum; tightens as it goes
        p(gumam(73.4,d) if d<40 else np.concatenate([gumam(73.4,20)]*int(d/20+1))[:int(d*R)],0,.28,0,.8);t,i=0,0
        while t<d:
            B=.27-.09*min(1,t/max(20,d));q=i%16;s='d..kt.d.d.ktk.tt'[q]
            if s!='.':p(kendang(s),t,.6*(.75+.25*(q%4==0)),.15 if s=='t' else -.1,.3)
            if q==0:p(kempul(73.4,4),t,.4,-.2,.6);p(karinding(73.4,B*14),t,.22,.35,.4)
            if i%64==0:p(gong(49),t,.7,0,.6)
            if q in(6,14):p(bilah(PEL[1 if q==6 else 0],1.8,3),t,.22,.4,.8)
            t+=B;i+=1
    elif name=='teror':            # dread: clusters, sub pulses, metal
        t=0
        while t<d:L=float(r.uniform(4.5,7));p(senar([220,233,247,262] if r.random()>.5 else [174.6,185,196],L,r.choice([0,9,13])),t,.36,r.uniform(-.4,.4),.8);t+=L*.72
        cyc(1.05,lambda t,i:(p(sub(41),t,.6),p(sub(38,.8),t+.2,.3)));p(pad(49,d),0,.26)
        cyc(4.2,lambda t,i:p(bilah(PEL[r.integers(6,10)]*2.03,3,1.4,.7),t+r.uniform(0,2),.14,r.uniform(-.7,.7),1.6))
    elif name=='kejar':            # chase
        B=.148;S='d.ktd.k.dktkd.tt';p(pad(65,d),0,.24);bn=[0,1,0,3,0,1,4,3]
        def f(t,i):
            s=S[i%16]
            if s!='.':p(kendang(s),t,.75*(1 if i%4==0 else .75),.2 if s=='t' else -.1,.2)
            if i%2==0:p(bilah(PEL[bn[(i//2)%8]]*2,.9,4.5,.5),t,.24,-.35,.5)
            if i%32==0:p(gong(58,4),t,.6);p(senar([311,330,349],B*30,11),t,.24,0,.6)
        cyc(B,f)
    elif name=='dolanan':          # childish tune gone wrong
        B=.52;tune=lagu(16,4,9,r,5);p(pad(SLE[0]/2,d),0,.13)
        def f(t,i):
            n=tune[i%16];sl=1+.06*np.sin(t*.7);t2=t*1+.05*np.sin(t)
            if i%8!=7:p(kotak(SLE[n]*2),t2,.34,.15,1)
            if i%4==0:p(kotak(SLE[n-4]),t2,.2,-.3,1);p(angklung(SLE[n%5]*2),t2,.12,.5,.7)
            if i%16==15:p(sinden(SLE[5]*1.02,2.2,'u',SLE[6]),t,.09,-.6,2)
        cyc(B,f)
    elif name=='duka':             # grief: rebab and plucked strings
        B=.78;tune=lagu(8,3,8,r);p(pad(MIN[0]/2,d),0,.13)
        def f(t,i):
            n=tune[(i//4)%8]
            for q,o in((0,0),(1,2),(2,4),(3,2)):
                if i%4==q:p(kecapi(MIN[(n+o)%12]*(1 if q else .5)),t+r.uniform(0,.02),.3,-.25,.6)
            if i%8==0:p(rebab(MIN[n],B*6.5,MIN[tune[(i//4-1)%8]]),t+B,.34,.25,1)
        cyc(B,f)
    elif name=='sunyi':            # modern empty building
        p(pad(43.6,d),0,.34);t=T(d);p(bp(np.sign(np.sin(2*np.pi*100*t)),90,900)*(.7+.3*np.sin(.5*t)),0,.022,.3,.2)
        cyc(5.6,lambda t,i:(p(piano(MIN[r.integers(0,8)]*(2 if i%2 else 1),5),t+r.uniform(0,1),.3,r.uniform(-.4,.4),1.4),p(norm(piano(MIN[r.integers(4,10)]*2,3)[::-1]),t+3,.1,.5,1.2)))
    elif name=='kota':             # sparse piano over a pulse, urban legend
        B=.68;ch=[[0,2,4],[0,2,4],[5,7,9],[4,6,8]];p(pad(55,d),0,.18)
        def f(t,i):
            c=ch[(i//8)%4]
            if i%8==0:p(piano(MIN[c[0]]/1,5),t,.36,-.2,.7)
            if i%8 in(2,3,5):p(piano(MIN[c[i%3]]*2,3),t,.2,.25,1)
            p(sub(46,.5),t,.24);p(hp(nz(.05),6000)*np.exp(-T(.05)*80),t+B/2,.035,.4,.3)
        cyc(B,f)
    elif name=='lega':             # false relief, dawn
        B=.6;tune=lagu(16,4,9,r)
        def f(t,i):
            n=tune[(i//2)%16]
            p(kecapi(SLE[[0,4,2,5][i%4]+(i//8)%3],2),t,.24,-.3,.5)
            if i%2==0 and (i//2)%8<6:p(suling(SLE[n]*2,B*2.1),t,.26,.25,1)
            if i%16==0:p(gong(65.4,6),t,.32)
            if i%8==4:p(angklung(SLE[n%6+3]),t,.13,.5,.6)
        cyc(B,f)
    else:raise SystemExit('bgm tidak dikenal: '+name+' (pilih: '+', '.join(MUSIK)+')')
    return m.dry,m.wet
MUSIK=['mistis','sinden','ritual','teror','kejar','dolanan','duka','sunyi','kota','lega']
# ---------- effects: name -> (maker, gain, pan, reverb)
def _tawa(n=9):                    # kuntilanak laugh: falling, sped-up 'hi'
    o=np.zeros(int(3.6*R));t=0
    for i in range(n):
        f=760*(1-.045*i)*(1+rg.normal(0,.02));d=.13+.012*i;x=sinden(f,d+.09,'i',f*1.35,.25);k=int(t*R);o[k:k+len(x)]+=x*(1-.06*i);t+=d+.075
    x=sinden(420,1.0,'a',640,.3);k=int(t*R);o[k:k+len(x)]+=x*.6;return o
def _tangis():
    o=np.zeros(int(4*R));t=0
    for f,d in((520,.5),(560,.45),(500,.9),(610,.35),(470,1.1)):x=sinden(f*.82,d,'u',f*1.05,.35);k=int(t*R);o[k:k+len(x)]+=x;t+=d+.12
    return o
def _lolong():t=T(3.4);f=330+230*np.sin(np.pi*np.clip(t/3.4,0,1)**.7);p=phase(f*(1+.008*np.sin(33*t)));return norm(bp(np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p)+.1*nz(3.4),250,1800)*env(3.4,.3,1.1),.7)
def _rep(f,times):
    L=max(times)+1.5;o=np.zeros(int(L*R))
    for t in times:x=f();k=int(t*R);e=min(len(x),len(o)-k);o[k:k+e]+=x[:e]
    return o
def _hu():t=T(.62);return np.sin(phase(370-40*t))*np.sin(np.pi*t/.62)**.7+.06*lp(nz(.62),900)
def _to(f,d):t=T(d);return bp(np.sign(np.sin(phase(f*(1+.25*np.exp(-t*20))))),f,f*5)*np.sin(np.pi*t/d)
def _ketuk():t=T(.3);return np.sin(phase(150+260*np.exp(-t*60)))*np.exp(-t*26)+bp(nz(.3),700,2600)*np.exp(-t*70)*.6
def _kayu(f):t=T(.6);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.6*t)*np.exp(-t*20))*np.exp(-t*11)
def _kaca():
    o=norm(hp(nz(1.8),2500)*np.exp(-T(1.8)*9),.5)
    for _ in range(38):
        f=rg.uniform(2200,8500);d=.5;t=T(d);x=np.sin(2*np.pi*f*t)*np.exp(-t*rg.uniform(9,30))*rg.uniform(.05,.25);k=int(rg.exponential(.22)*R)
        if k+len(x)<len(o):o[k:k+len(x)]+=x
    return o
def _derit(L=2.2):t=T(L);f=(46+38*np.sin(t*2.3)+10*np.sin(t*7))*np.where((t%.9)<.75,1,.4);p=np.cumsum(f)/R;x=(np.diff(np.floor(p),prepend=0)>0)*1.;y=fftconvolve(x,np.exp(-T(.02)*260))[:len(t)];return norm(bp(y,420,820)+.7*bp(y,1300,2300)+.4*bp(y,2900,3900),.8)*env(L,.05,.3)
def _motor(L=4.5):t=T(L);f=62+46*np.exp(-((t-L*.45)/1.1)**2);x=np.sign(np.sin(phase(f)))+.6*np.sign(np.sin(phase(f*2.01)))+.5*nz(L);return norm(bp(x,70,900)*np.exp(-((t-L*.5)/(L*.24))**2),.8)
def _statis(L=1.6):x=hp(nz(L),900);t=T(L);return norm(x*(.35+.65*(rg.random(int(L*30)+2).repeat(R//30)[:len(x)]>.45))*env(L,.01,.05)+.2*np.sin(2*np.pi*1800*t)*(np.sin(9*t)>.6),.7)
def _napas(L=2.6):t=T(L);a=np.sin(np.pi*np.clip(t/1.1,0,1))**2;b=np.sin(np.pi*np.clip((t-1.25)/1.3,0,1))**2;x=nz(L);return norm(bp(x,900,2600)*a*.6+bp(x,350,1500)*b,.7)
def _sapu():t=T(.55);return norm(bp(nz(.55),1400,7000)*np.sin(np.pi*t/.55)**1.5*(.6+.4*rg.random(len(t))),.7)
def _jatuh():
    o=np.zeros(int(3*R))
    for t0,f in((0,PEL[8]*2),(.05,PEL[5]*2.07),(.13,PEL[10]*1.9),(.24,PEL[3]*3.1),(.4,PEL[9]*2.2)):x=bilah(f,2.2,2.4,.9);k=int(t0*R);o[k:k+len(x)]+=x
    return norm(o,.8)
def _getar():t=T(.42);return norm(bp(np.sign(np.sin(2*np.pi*158*t)),120,900)*env(.42,.02,.04),.6)
def _hantam():t=T(3);return np.tanh(2.6*np.sin(phase(34+90*np.exp(-t*22)))*np.exp(-t*2.6))+bp(nz(3),150,2200)*np.exp(-t*13)*.8+.35*gong(41,3)
def _bisikan(L=2.8):
    x=nz(L);o=np.zeros(len(x));t=T(L)
    for k in range(9):
        v=list(VOW.values())[rg.integers(0,5)];c=.2+k*.28;e=np.exp(-((t-c)/.1)**2);o+=sum(bp(x,a-w*1.6,a+w*1.6)*g for a,w,g in v)*e
    return norm(o,.7)
def _belpasien():
    def ding(f):
        t=T(1.1);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9)+.18*np.sin(2*np.pi*f*5.4*t)*np.exp(-t*16))*np.exp(-t*3.2)
    return norm(np.concatenate([ding(1568),np.zeros(int(.16*R)),ding(1175)]),.75)
EFEK={
 'tawa':(_tawa,.5,.5,1.5),'tangis':(_tangis,.4,-.5,1.5),'senandung':(lambda:np.concatenate([sinden(f,d,'u',g,.08) for f,d,g in((311,1.1,280),(293.7,.8,311),(235.2,1.5,293.7),(263.5,2,235.2))]),.4,-.3,1.6),
 'bisikan':(_bisikan,.8,-.6,.9),'napas':(_napas,.6,.2,.3),'lolong':(_lolong,.3,.7,1.6),
 'burung_hantu':(lambda:_rep(_hu,(0,.85,1.15)),.35,.6,1.2),'tokek':(lambda:_rep(lambda:np.concatenate([_to(620,.13),np.zeros(int(.05*R)),_to(420,.2)]),(0,.75,1.5,2.3)),.22,-.6,.6),
 'kentongan':(lambda:_rep(lambda:_kayu(520),(0,.28,.56,1.1,1.38)),.5,.5,1),'ketuk':(lambda:_rep(_ketuk,(0,.42,.84)),.9,-.3,.5),'derit':(_derit,.5,-.4,.7),
 'kaca':(_kaca,.7,.3,.5),'jatuh':(_jatuh,.5,.4,.9),'sapu':(lambda:_rep(_sapu,(0,.8,1.6)),.5,.5,.6),'lonceng':(lambda:norm(bilah(392,6,.7,.9)),.6,.2,1.3),
 'motor':(_motor,.5,0,.4),'statis':(_statis,.45,0,.2),'getar':(lambda:_rep(_getar,(0,.7)),.6,.2,.1),'notif':(lambda:_rep(lambda:kotak(1318,.5),(0,.13)),.4,.2,.3),
 'hantam':(_hantam,1.1,0,.7),'sengat':(lambda:norm(senar([466,494,523,554,740],2.4,14)*np.exp(-T(2.4)*1.1)),.8,0,.8),
 'belpasien':(_belpasien,.85,.35,.25),'balik':(lambda:norm(_hantam()[::-1]*np.linspace(0,1,3*R)**1.5),.8,0,.4)}
KERAS={'hantam':1.1,'sengat':.75,'balik':.8,'kaca':.7,'tawa':.6,'ketuk':.7}  # peak level in the mix, others .42
# ---------- beds that run under a whole scene
def alas(name,d):
    t=T(d);o=np.zeros((2,len(t)))
    if name=='jangkrik':
        for f,rt,p,g in((4300,15,-.6,.05),(4750,17.5,.6,.045),(3900,11,.1,.03)):x=np.sin(2*np.pi*f*t)*np.clip(np.sin(2*np.pi*rt*t),0,1)*(np.sin(2*np.pi*(.6+rt*.02)*t+rt)>-.35);o+=np.stack([x*(1-p),x*(1+p)])*g*.6
    elif name=='kodok':
        for _ in range(int(d*1.8)):f=rg.uniform(150,260);x=_to(f,.22)*np.clip(np.sin(2*np.pi*26*T(.22)),0,1);k=int(rg.random()*max(1,len(t)-len(x)));e=min(len(x),len(t)-k);p=rg.uniform(-.8,.8);o[0,k:k+e]+=x[:e]*.12*(1-p);o[1,k:k+e]+=x[:e]*.12*(1+p)
    elif name=='angin':
        for c in(0,1):x=nz(d);g=.5+.5*np.sin(t*.7+c)*np.sin(t*.31+2);o[c]=(bp(x,180,520)*(1-g)+bp(x,420,1100)*g)*(.3+.7*g)*.42
    elif name=='listrik':x=sum(np.sin(2*np.pi*100*k*t)/k for k in(1,2,3,5,7,9))*.05+hp(nz(d),5000)*.006;o+=x*(1-.75*(rg.random(int(d*14)+2).repeat(R//14)[:len(t)]<.1))
    elif name=='jam':
        for i in range(int(d)+1):
            x=_kayu(1900 if i%2 else 1500)[:int(.05*R)]*.3;k=int(i*R)
            if k+len(x)<len(t):o[:,k:k+len(x)]+=x
    elif name=='tetes':
        for _ in range(int(d*.8)):q=T(.16);x=np.sin(phase(700+1500*q/.16*rg.uniform(.6,1)))*np.exp(-q*28)*.3;k=int(rg.random()*max(1,len(t)-len(x)));e=min(len(x),len(t)-k);o[:,k:k+e]+=x[:e]*rg.uniform(.4,1)
    elif name=='kota':x=np.stack([lp(nz(d),240,3) for _ in(0,1)])*1.1*(.8+.2*np.sin(t*.4));o+=x*.5
    else:raise SystemExit('alas tidak dikenal: '+name)
    return o*env(d,.35,.35) if d>1 else o
ALAS=['jangkrik','kodok','angin','listrik','jam','tetes','kota']
_ir=None
def reverb(w):
    global _ir
    if _ir is None:L=int(3*R);t=np.arange(L)/R;r=np.random.default_rng(1);_ir=np.stack([lp(r.standard_normal(L),4200)*np.exp(-t*2.1) for _ in(0,1)]);_ir/=np.sqrt((_ir**2).sum(1,keepdims=True))
    return np.stack([fftconvolve(w[c],_ir[c])[:w.shape[1]] for c in(0,1)])*.75
if __name__=='__main__':
    from scipy.io import wavfile
    def rms(x):return 20*np.log10(np.sqrt((x**2).mean())+1e-9)
    out=[]
    for n in MUSIK:
        a,b=musik(n,14);x=(a+reverb(b))[:,:int(15.5*R)];x*=np.minimum(1,np.arange(x.shape[1],0,-1)/(1.5*R));x*=.14/np.sqrt((x**2).mean());print(f'{n:10s} peak {np.abs(x).max():.2f}');out.append(np.tanh(x*1.2)*.85)
    wavfile.write('katalog_musik.wav',R,(np.concatenate(out,1).T*32767).astype(np.int16));out=[]
    for n,(f,g,p,w) in EFEK.items():
        m=Mix(4.6);m.put(f(),0,g,p,w);x=(m.dry+reverb(m.wet))[:,:int(5*R)];x*=KERAS.get(n,.42)/np.abs(x).max();print(f'{n:13s} rms {rms(x):6.1f} peak {np.abs(x).max():.2f}');out.append(np.tanh(x)*np.minimum(1,np.arange(x.shape[1],0,-1)/(.6*R)))
    for n in ALAS:x=alas(n,4);print(f'{n:13s} rms {rms(x):6.1f}');out.append(np.tanh(x*2))
    wavfile.write('katalog_efek.wav',R,(np.concatenate(out,1).T*32767).astype(np.int16))
