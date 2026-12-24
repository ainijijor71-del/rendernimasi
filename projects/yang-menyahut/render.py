"""Render scenes to seg/NN_name.mp4. Usage: render.py WORKER WORKERS [scene ...]  (existing files are skipped)"""
import sys,base64,subprocess,os,shutil
if not shutil.which('ffmpeg'):
    subprocess.run(['sudo','apt-get','update','-qq'],check=False)
    subprocess.run(['sudo','apt-get','install','-y','-qq','ffmpeg'],check=False)
print('ffmpeg:',shutil.which('ffmpeg'),flush=True)
from playwright.sync_api import sync_playwright
from page import open_page,HERE
k,n=int(sys.argv[1]),int(sys.argv[2]);only=sys.argv[3:];os.makedirs(HERE+'/seg',exist_ok=True)
with sync_playwright() as p:
    pg=open_page(p)
    for i,(nm,f0,m) in enumerate(pg.evaluate("SC.map(s=>[s.name,Math.round(s.t0*30),Math.round(s.dur*30)])")):
        out=f'{HERE}/seg/{i:02d}_{nm}.mp4'
        if i%n!=k or os.path.exists(out) or(only and nm not in only):continue
        tmp=out[:-4]+'.tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-threads','4','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',tmp],stdin=subprocess.PIPE)
        for q in range(0,m,5):
            for d in pg.evaluate("([a,b])=>{const o=[];for(let i=a;i<b;i++){render(i/30,i);o.push(cv.toDataURL('image/jpeg',.94).slice(23))}return o}",[f0+q,f0+min(m,q+5)]):ff.stdin.write(base64.b64decode(d))
        ff.stdin.close()
        if ff.wait()==0:os.rename(tmp,out);print('done',nm,flush=True)
