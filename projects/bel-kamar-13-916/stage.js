// Shared staging helpers: tints, layers, captions, ready-made backgrounds, title card.
const NT='#6f8fb8';// night multiply
const scr=(x,y)=>{const m=X.getTransform();return[m.a*x+m.e,m.d*y+m.f]};
const nightTint=(p,r=420)=>c=>{if(!p)return NT;return rad(c,p[0],p[1],r*V.Z,[0,'#fff3cc'],[.35,'#e8b98a'],[1,NT])};
const warmTint=(x,y,r=900)=>c=>rad(c,x,y,r*V.Z,[0,'#fff6dc'],[.5,'#eebf94'],[1,'#6b5a78']);
function full(im,cx,cy,z,a=1){cam(X,cx,cy,z);X.globalAlpha=a;X.drawImage(im,0,0);X.globalAlpha=1}
function flash(u,at){let f=0;for(const a of at){const d=u-a;if(d>=0&&d<.6)f=Math.max(f,(d<.06||(d>.12&&d<.2))?1:Math.max(0,1-(d-.2)/.4)*.55)}return f}
function wash(col,a){if(a<=0)return;X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=a;X.fillStyle=col;X.fillRect(0,0,W,H);X.restore()}
function hop(u,hits,P=.62){ // returns height & squash; lands on each hit
 let h=0,sq=0,i=0;for(const a of hits){const s=(a-u)/P;if(s>0&&s<1){h=4*s*(1-s);sq=-.6*h}const d=u-a;if(d>=0&&d<.28)sq=Math.sin(d/.28*Math.PI)*1.1;if(u>=a)i++;}const nx=hits[i];let pr=i;if(nx!==undefined){const s=(nx-u)/P;if(s<1)pr=i+(1-s)}return{h,sq,pr}}
function shake(u,hits,A){let s=0;for(const a of hits){const d=u-a;if(d>=0&&d<.45)s+=A*(1-d/.45)}return[Math.sin(u*71)*s,Math.cos(u*83)*s]}
function track(o,sx,par,z,cy,off){ // world scroll layers
 X.setTransform(z,0,0,z,360-sx*par*z+(off||0),640-cy*z);X.drawImage(o,0,0)}
function skyBG(px,cy=450,z=.82,im=S.sky){PAR=.45;const k=1.45;X.setTransform(k,0,0,k,360-(800+px)*k,-30);X.drawImage(im,0,0);PAR=1}
let CAP=[];const cap=(s,a,b,y=1146,x=360)=>CAP.push([s,a,b,y,x]);
function drawCaps(u){X.setTransform(1,0,0,1,0,0);X.textAlign='center';X.lineJoin='round';for(const[s,a,b]of CAP){if(u<a||u>b)continue;X.globalAlpha=Math.min(1,(u-a)/.18,(b-u)/.18);X.font='600 35px "Open Sans"';const words=s.split(' ');let lines=[s];if(X.measureText(s).width>620&&words.length>2){let best=1,bd=1e9;for(let i=1;i<words.length;i++){const d=Math.abs(X.measureText(words.slice(0,i).join(' ')).width-X.measureText(words.slice(i).join(' ')).width);if(d<bd){bd=d;best=i}}lines=[words.slice(0,best).join(' '),words.slice(best).join(' ')]}X.shadowColor='rgba(0,0,0,.95)';X.shadowBlur=10;X.strokeStyle='rgba(5,4,12,.94)';X.lineWidth=7;lines.forEach((ln,i)=>{const y=1146-(lines.length-1-i)*44;X.strokeText(ln,360,y);X.shadowBlur=0;X.fillStyle='#fff';X.fillText(ln,360,y);X.shadowBlur=10})}X.globalAlpha=1;CAP=[]}
const SC=[];const scene=(name,dur,ev,f)=>SC.push({name,dur,ev,f});
const mist=(u,y,a,k=1)=>{X.save();WT(1,0,0,1,0,0);for(let i=0;i<5;i++){const x=((i*260+u*22*k)%1050)-170;X.save();X.translate(x,y*1.28+Math.sin(i*2)*16);X.scale(1,.2);X.globalAlpha=a;X.fillStyle=rad(X,0,0,330,[0,'rgba(150,220,220,.75)'],[1,'rgba(150,220,220,0)']);X.fillRect(-330,-330,660,660);X.restore()}X.restore()};

// interior room: o={cam,behind,wall,lamp}
function roomBG(u,o){const f=1+wob(u*3)*.05;X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,W,H);PAR=DALAM;o.cam();X.save();X.beginPath();X.rect(1082,215,326,340);X.clip();PAR=.7;o.cam();X.drawImage(S.sky,560,-150);PAR=DALAM;o.cam();if(o.behind)o.behind();rain(X,u,.8,240);o.cam();X.restore();X.drawImage(S.room,0,0);if(o.wall)o.wall();o.cam();
 glow(X,1000,540,640,'255,170,70',.42*f*(o.lamp??1));lantern(X,1000,524,u);glow(X,1000,582,170,'255,210,120',.85*f*(o.lamp??1));PAR=1}
// doorway seen from inside: o={g} draws outside the door
function porchBG(u,cm,o={}){PAR=.8;cm();X.drawImage(S.sky,0,-40);PAR=1;cm();X.save();X.beginPath();X.rect(612,120,376,645);X.clip();mist(u,470,.5);rain(X,u,.8,280);cm();if(o.g)o.g();cm();X.restore();X.drawImage(S.porch,0,0);
 // cold spill
 X.save();X.globalCompositeOperation='screen';X.fillStyle=lin(X,0,765,0,900,[0,'rgba(90,180,200,.5)'],[1,'rgba(60,140,170,0)']);X.beginPath();X.moveTo(615,765);X.lineTo(985,765);X.lineTo(1120,900);X.lineTo(480,900);X.fill();X.restore();glow(X,800,430,520,'110,200,220',.22);glow(X,260,470,520,'255,165,70',.3+wob(u*3)*.03)}
// dawn exterior
function dawnBG(u,z,cx){const k=1.45;X.setTransform(k,0,0,k,360-cx*k,-30);X.drawImage(S.dawn,0,0);X.save();X.globalCompositeOperation='screen';for(let i=0;i<3;i++){X.fillStyle=lin(X,900,560,500+i*90,900,[0,'rgba(255,220,150,.22)'],[1,'rgba(255,220,150,0)']);X.beginPath();X.moveTo(960,540);X.lineTo(180+i*400,900);X.lineTo(400+i*400,900);X.fill()}X.restore()}
const DT=()=>'#d9b8b4',DR={rim:'#ffe6b0',rx:-3,ry:2.5,ra:.95};
// a=0..1 cools a dawn shot toward dusk
function dusk(a){X.save();X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='multiply';X.globalAlpha=a;X.fillStyle='#4a4f8c';X.fillRect(0,0,W,H);X.restore()}
function dawnClose(u){X.filter='blur(7px)';X.setTransform(1.5,0,0,1.5,640-900*1.5-u*4,360-430*1.5);X.drawImage(S.dawn,0,0);X.filter='none'}
// gold title card on TT; call once: title('NAMA','TAGLINE')
const TT=mk(1280,720);
function title(main,sub){const c=g2(TT);c.clearRect(0,0,1280,720);c.textAlign='center';c.lineJoin='round';const sp=(s,y,f,ls,fn)=>{c.font=f;c.letterSpacing=ls+'px';fn(s,640+ls/2,y)};c.font='700 138px "TeX Gyre Bonum","Bookman Old Style",serif';c.letterSpacing='14px';const fs=Math.min(138,138*1080/c.measureText(main).width),f=`700 ${fs}px "TeX Gyre Bonum","Bookman Old Style",serif`;
 c.shadowColor='rgba(0,0,0,.9)';c.shadowBlur=30;c.strokeStyle='#2a0f06';c.lineWidth=16;sp(main,380,f,14,(s,x,y)=>c.strokeText(s,x,y));c.shadowBlur=0;c.strokeStyle='#8a4a14';c.lineWidth=6;sp(main,380,f,14,(s,x,y)=>c.strokeText(s,x,y));c.fillStyle=lin(c,0,275,0,385,[0,'#fff0b8'],[.42,'#f3b53e'],[.55,'#c9731c'],[1,'#ffcf6a']);sp(main,380,f,14,(s,x,y)=>c.fillText(s,x,y));
 // loosened rope hanging from the title
 ropeBand(c,330,950,236,26,10);c.fillStyle='#a87a3e';c.beginPath();c.ellipse(640,249,16,13,0,0,TAU);c.fill();c.strokeStyle='#4f3115';c.lineWidth=2.5;c.stroke();for(const m of [-1,1]){const p=P(`M640 246C${640+m*44} 196 ${640+m*74} 216 ${640+m*54} 240S${640+m*20} 254 640 250`);c.strokeStyle='#3b2412';c.lineWidth=11;c.stroke(p);c.strokeStyle='#b98a4c';c.lineWidth=8;c.stroke(p)}
 c.letterSpacing='9px';c.font='400 34px "Anonymous Pro"';c.fillStyle='#f1e3c8';c.shadowColor='#000';c.shadowBlur=8;c.fillText(sub,645,462);const w=c.measureText(sub).width/2+24;c.fillStyle='#e9a94a';for(const m of [-1,1]){c.fillRect(m>0?640+w:640-w-74,450,74,2);c.beginPath();c.arc(640+m*w,451,4,0,TAU);c.fill()}}
