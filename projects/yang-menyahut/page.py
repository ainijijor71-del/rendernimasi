"""Opens film.html headless. Shared by preview.py and render.py."""
import os,json
HERE=os.path.dirname(os.path.abspath(__file__))
def open_page(p):
    a=['--no-sandbox','--disable-gpu'];b=None
    candidates=[e for e in (os.environ.get('SILUET_CHROME'),'/usr/bin/google-chrome','/usr/bin/chromium') if e and os.path.exists(e)]+[None]
    if os.path.exists('/opt/meta-chromium/chrome'):candidates.append('/opt/meta-chromium/chrome')
    last=None
    for exe in candidates:
        try:b=p.chromium.launch(executable_path=exe,args=a);break
        except Exception as e:last=e
    if b is None:raise last
    pg=b.new_page(viewport={'width':1280,'height':720});errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file://'+HERE+'/film.html')
    if errs:raise SystemExit('JS error: '+'; '.join(errs))
    pg.evaluate("""Promise.all(['600 31px "Open Sans"','700 138px "TeX Gyre Bonum"','400 34px "Anonymous Pro"'].map(f=>document.fonts.load(f)))""")
    json.dump(pg.evaluate("SC.map(s=>({name:s.name,t0:s.t0,dur:s.dur,ev:s.ev}))"),open(HERE+'/ev.json','w'))
    return pg
