const W=720,H=1280,TAU=Math.PI*2;
const cv=document.getElementById('c'),X=cv.getContext('2d',{willReadFrequently:true,alpha:false});
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const g2=c=>c.getContext('2d',{willReadFrequently:true});
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const wob=(t,s=1)=>Math.sin(t*1.7*s)*.5+Math.sin(t*2.9*s+1)*.3+Math.sin(t*5.3*s+2)*.2;
function lin(c,x0,y0,x1,y1,...st){const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,k])=>g.addColorStop(o,k));return g}
function rad(c,x,y,r,...st){const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach(([o,k])=>g.addColorStop(o,k));return g}
function glow(c,x,y,r,col,a=1,op='screen'){c.save();c.globalCompositeOperation=op;c.globalAlpha=a;
 c.fillStyle=rad(c,x,y,r,[0,`rgba(${col},1)`],[.2,`rgba(${col},.55)`],[.5,`rgba(${col},.17)`],[1,`rgba(${col},0)`]);c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
// painterly noise
const noise=(()=>{const o=mk(1024,1024),c=g2(o);c.fillStyle='#808080';c.fillRect(0,0,1024,1024);const r=rng(5);
 for(const [n,a] of [[8,.5],[24,.4],[70,.3],[256,.22],[1024,.13]]){const s=mk(n,n),d=g2(s),im=d.createImageData(n,n);
  for(let i=0;i<n*n;i++){const v=r()*255;im.data.set([v,v,v,255],i*4)}d.putImageData(im,0,0);c.globalAlpha=a;c.imageSmoothingQuality='high';c.drawImage(s,0,0,1024,1024)}return o})();
function paint(c,w,h,a=.5){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='soft-light';c.globalAlpha=a;
 // only over existing pixels
 const t=mk(w,h),d=g2(t);for(let x=0;x<w;x+=1024)for(let y=0;y<h;y+=1024)d.drawImage(noise,x,y);
 d.globalCompositeOperation='destination-in';d.drawImage(c.canvas,0,0);c.globalCompositeOperation='overlay';c.drawImage(t,0,0);c.restore()}
const grain=[0,1,2,3].map(k=>{const o=mk(W,H),c=g2(o),im=c.createImageData(W,H),r=rng(70+k);for(let i=0;i<W*H;i++){const v=r();im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=v>.5?255:0;im.data[i*4+3]=v>.5?(v-.5)*22:(.5-v)*30}c.putImageData(im,0,0);return o});
const vig=(()=>{const o=mk(W,H),c=g2(o);c.translate(360,640);c.scale(.72,1);c.fillStyle=rad(c,0,0,760,[0,'rgba(2,2,10,0)'],[.52,'rgba(2,2,10,0)'],[.8,'rgba(2,2,10,.45)'],[1,'rgba(2,2,10,.85)']);c.fillRect(-900,-900,1800,1800);return o})();
var cam=function(c,cx,cy,z){c.setTransform(z,0,0,z,360-cx*z,640-cy*z)}
const P=s=>new Path2D(s);
function fillP(c,p,f){c.fillStyle=f;c.fill(p)}
// character layer with cel tint + rim light
const LA=mk(W,H),LB=mk(W,H),la=g2(LA),lb=g2(LB);
function lit(c,draw,o={}){const m=c.getTransform();la.setTransform(1,0,0,1,0,0);la.globalCompositeOperation='source-over';la.globalAlpha=1;la.clearRect(0,0,W,H);la.setTransform(m);la.save();draw(la);la.restore();
 const rk=typeof V=='undefined'?1:V.Z**.6;la.setTransform(1,0,0,1,0,0);la.globalAlpha=1;
 if(o.rim){lb.setTransform(1,0,0,1,0,0);lb.globalCompositeOperation='source-over';lb.clearRect(0,0,W,H);lb.drawImage(LA,0,0);lb.globalCompositeOperation='source-in';lb.fillStyle=o.rim;lb.fillRect(0,0,W,H);lb.globalCompositeOperation='destination-out';lb.drawImage(LA,(o.rx??-2)*rk,(o.ry??1.5)*rk);}
 la.globalCompositeOperation='source-atop';if(o.tint){la.globalCompositeOperation='multiply';/*keep alpha*/const t=mkT();t.globalCompositeOperation='copy';t.drawImage(LA,0,0);t.globalCompositeOperation='source-in';t.fillStyle=o.tint(t);t.fillRect(0,0,W,H);la.drawImage(LT,0,0)}
 if(o.add){la.globalCompositeOperation='source-atop';la.fillStyle=o.add(la);la.fillRect(0,0,W,H)}
 la.globalCompositeOperation='source-over';if(o.rim){la.globalAlpha=o.ra??.8;la.drawImage(LB,0,0);la.globalAlpha=1}
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=o.a??1;if(o.blur)c.filter=`blur(${o.blur}px)`;c.drawImage(LA,0,0);c.restore()}
const LT=mk(W,H),lt=g2(LT);const mkT=()=>{lt.setTransform(1,0,0,1,0,0);return lt};
const LQ=mk(180,320),lq=g2(LQ);
function shadowOf(c,draw,col,a,bl=3){const m=c.getTransform();lq.globalCompositeOperation='source-over';lq.setTransform(1,0,0,1,0,0);lq.clearRect(0,0,180,320);lq.setTransform(m.a/4,m.b/4,m.c/4,m.d/4,m.e/4,m.f/4);lq.save();draw(lq);lq.restore();lq.setTransform(1,0,0,1,0,0);lq.globalCompositeOperation='source-in';lq.fillStyle=col;lq.fillRect(0,0,180,320);
 c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=a;c.filter=`blur(${bl}px)`;c.drawImage(LQ,0,0,W,H);c.restore()}
const RD=(()=>{const r=rng(9);return Array.from({length:420},()=>[r(),r(),r(),r()])})();
function rain(c,t,a=1,n=300,sl=.18,col='170,215,235'){c.save();c.setTransform(1,0,0,1,0,0);c.lineCap='round';
 for(let k=0;k<3;k++){c.strokeStyle=`rgba(${col},${a*[.16,.26,.4][k]})`;c.lineWidth=[1,1.3,1.9][k];c.beginPath();for(let i=k;i<n;i+=3){const d=RD[i],sp=[1000,1350,1800][k],L=[22,34,54][k];const y=((d[1]*1400+t*sp*(1+d[2]*.2))%1400)-90,x=d[0]*860-60-y*sl+(k*7);c.moveTo(x,y);c.lineTo(x-L*sl,y+L)}c.stroke()}c.restore()}
function splashes(c,t,x0,x1,y0,y1,n=40,a=.5){c.save();c.lineWidth=1.4;for(let i=0;i<n;i++){const d=RD[i+200],per=.5+d[2]*.4,q=t/per+d[3],k=Math.floor(q),f=q-k,r=rng(i*77+k);const x=lerp(x0,x1,r()),y=lerp(y0,y1,r());c.strokeStyle=`rgba(170,220,235,${a*(1-f)})`;c.beginPath();c.ellipse(x,y,3+f*13,1+f*4,0,0,TAU);c.stroke()}c.restore()}
const DM=(()=>{const r=rng(31);return Array.from({length:60},()=>[r(),r(),r(),r()])})();
function motes(c,t,x0,y0,w,h,col='255,205,120',n=30,a=.6){c.save();c.globalCompositeOperation='screen';for(let i=0;i<n;i++){const d=DM[i];const x=x0+w*((d[0]+t*.01*(d[2]-.3)+10)%1),y=y0+h*((d[1]-t*.018*(.4+d[3])+10)%1);c.fillStyle=`rgba(${col},${a*(.4+.6*Math.sin(t*1.3+i)**2)})`;c.beginPath();c.arc(x,y,1+d[2]*1.7,0,TAU);c.fill()}c.restore()}
