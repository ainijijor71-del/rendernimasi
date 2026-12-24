// virtual camera laid over each scene's base framing. shots: [u0,u1,[Z,fx,fy,roll],[...],ease,blur]
let V={Z:1,fx:640,fy:360,r:0},PAR=1,DF=0;const DALAM=.94;// room depth: 1 = flat, lower = stronger
const rawST=CanvasRenderingContext2D.prototype.setTransform;
function vm(par=PAR){const Z=1+(V.Z-1)*.82*par;
 const fx=360+(V.fx-640)*.9*(par<1?par:1),fy=640+(V.fy-360)*.9*(par<1?par:1);
 const k=Z*(1+Math.abs(V.r)*1.9),c=Math.cos(V.r)*k,s=Math.sin(V.r)*k;
 return[c,s,-s,c,360-c*fx+s*fy+(fx-360)*.05,640-s*fx-c*fy+(fy-640)*.05]}
function WT(a,b,c,d,e,f){const m=vm();rawST.call(X,m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5])}
X.setTransform=function(a,b,c,d,e,f){if(a instanceof DOMMatrix||a===1&&b===0&&c===0&&d===1&&e===0&&f===0)return rawST.apply(X,arguments);WT(a,b,c,d,e,f)};
cam=function(c,cx,cy,z){if(c===X)WT(z,0,0,z,360-cx*z,640-cy*z);else c.setTransform(z,0,0,z,360-cx*z,640-cy*z)};
const vpt=(x,y)=>{const m=vm(1);return[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]]};
const rawDI=CanvasRenderingContext2D.prototype.drawImage;
X.drawImage=function(im,...r){if(DF>.35&&im.dof&&X.filter=='none'){X.filter=`blur(${DF.toFixed(2)}px)`;rawDI.call(X,im,...r);X.filter='none'}else rawDI.call(X,im,...r)};
for(const k of['sky','dawn','graves','room','porch','wall','house'])S[k].dof=1;
const E_={cine:x=>x*x*x*(x*(x*6-15)+10),io:x=>x*x*(3-2*x),soft:x=>lerp(x,x*x*(3-2*x),.6),out:x=>1-(1-x)**2.6,in:x=>x**2,lin:x=>x};
const CAMS={};// filled by story.js: Object.assign(CAMS,{sceneName:[shots]})
function setCam(n,u){const L=CAMS[n]||[[0,99,[1,640,360],[1,640,360],'lin',0]];let s=L[0];for(const q of L)if(u>=q[0]-1e-6)s=q;const k=E_[s[4]](cl((u-s[0])/(s[1]-s[0])));const f=v=>typeof v=='function'?v(u):v,a=f(s[2]),b=f(s[3]);
 V={Z:Math.exp(lerp(Math.log(a[0]),Math.log(b[0]),k)),fx:lerp(a[1],b[1],k)+wob(u*.55)*2.8,fy:lerp(a[2],b[2],k)+wob(u*.45+7)*2.2,r:lerp(a[3]||0,b[3]||0,k)+wob(u*.4+3)*.0022};DF=s[5]??Math.max(0,(V.Z-1.3)*2.3);PAR=1;return s}
