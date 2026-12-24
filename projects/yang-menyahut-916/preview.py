"""Stills, no video.
  python3 preview.py                 every camera shot, 4 moments per row -> preview0.jpg, preview1.jpg...
  python3 preview.py kejar dalam     only those scenes
  python3 preview.py kejar:2.1 ...   full-size frame(s) -> frame_kejar_2.1.jpg"""
import base64,sys
from playwright.sync_api import sync_playwright
from page import open_page,HERE
def save(n,d):open(f'{HERE}/{n}','wb').write(base64.b64decode(d.split(',')[1]));print(n)
A=sys.argv[1:]
with sync_playwright() as p:
    pg=open_page(p);print('duration',round(pg.evaluate('DUR'),1),'s, shots',pg.evaluate('SC.reduce((a,s)=>a+(CAMS[s.name]||[0]).length,0)'))
    for a in[x for x in A if ':' in x]:
        n,u=a.split(':');save(f'frame_{n}_{u}.jpg',pg.evaluate("([n,u])=>{const s=SC.find(s=>s.name==n);render(s.t0+u,Math.round((s.t0+u)*30));return cv.toDataURL('image/jpeg',.92)}",[n,float(u)]))
    names=[x for x in A if ':' not in x]
    if names or not A:
        for i,d in enumerate(pg.evaluate("""want=>{const L=[];for(const s of SC)if(!want.length||want.includes(s.name))for(const c of CAMS[s.name]||[[0,s.dur]])L.push([s,c]);
          const out=[];for(let q=0;q<L.length;q+=10){const part=L.slice(q,q+10),m=mk(1600,part.length*225),g=g2(m);part.forEach(([s,c],i)=>[.04,.36,.68,.97].forEach((k,j)=>{const u=lerp(c[0],Math.min(c[1],s.dur),k);render(s.t0+u,Math.round((s.t0+u)*30));g.drawImage(cv,j*400,i*225,400,225);g.font='16px sans-serif';g.fillStyle='#ff0';g.fillText(s.name+' '+u.toFixed(1),j*400+6,i*225+18)}));out.push(m.toDataURL('image/jpeg',.88))}return out}""",names)):save(f'preview{i}.jpg',d)
