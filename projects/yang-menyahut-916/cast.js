const SK='#08060c';
const headP=P('M18 2C16 -8 18 -22 24 -30C34 -29 46 -31 52 -38C57 -44 57 -50 55.5 -54.5C60 -56 60 -60 57 -62C61 -64 62 -68 59.5 -73C65 -75 73 -78 73.5 -83C72 -91 64 -98 62 -108C61 -120 60 -135 50 -150L-40 -150L-55 -80C-50 -50 -30 -40 -25 -20L-27 2Z');
const hairB=P('M58 -112C68 -124 68 -146 55 -158C62 -160 66 -168 64 -176C50 -174 44 -184 30 -188C22 -196 10 -204 0 -204C4 -198 0 -192 -10 -186C-16 -198 -28 -202 -40 -198C-34 -192 -36 -188 -42 -182C-56 -178 -68 -178 -76 -172C-68 -168 -76 -150 -77 -122C-82 -114 -92 -108 -100 -108C-92 -98 -82 -96 -74 -98C-76 -84 -82 -76 -90 -72C-78 -66 -68 -70 -62 -76C-62 -64 -66 -56 -70 -50C-54 -48 -40 -56 -32 -68C-28 -76 -24 -84 -20 -92C-14 -102 -2 -102 2 -92C6 -86 4 -80 6 -74C14 -82 16 -92 15 -102C24 -96 28 -92 30 -86C36 -94 38 -100 37 -108C44 -104 47 -100 49 -95C54 -102 54 -108 58 -112Z');
const hairN=P('M60 -116C62 -150 28 -180 -16 -176C-60 -170 -78 -132 -68 -96C-60 -72 -38 -66 -24 -78C-18 -90 -8 -96 4 -98C26 -102 46 -104 60 -116Z');
function head(c,o){const k=o.kind;c.fillStyle=SK;c.fill(headP);
 c.strokeStyle='rgba(90,70,95,.5)';c.lineWidth=1.3;c.beginPath();c.arc(-6,-78,9,-2.4,1.5);c.stroke();
 if(k=='boy'){const hw=o.wind||0;
  // iket tails
  for(const [a,l] of [[.25,1],[-.12,.8]]){c.save();c.translate(-74,-122);c.rotate(a+hw*.25);c.fillStyle=l==1?'#b8282f':'#8c1c2c';c.beginPath();c.moveTo(4,-7);c.bezierCurveTo(-24,-14+hw*8,-50,8-hw*8,-82*l,2+hw*10);c.lineTo(-70*l,16+hw*8);c.bezierCurveTo(-44,20,-20,6,4,9);c.fill();c.strokeStyle='#e9a94a';c.lineWidth=1.4;c.beginPath();c.moveTo(-6,5);c.bezierCurveTo(-26,8,-48,16,-72*l,10+hw*9);c.stroke();c.restore()}
  c.fillStyle=lin(c,-80,-190,60,-60,[0,'#1c2350'],[.5,'#232c5e'],[1,'#141a40']);c.fill(hairB);c.save();c.clip(hairB);
  c.fillStyle='#0e1232';c.fill(P('M-100 -108C-60 -100 -40 -84 -20 -92L30 -100L60 -90L40 -60L-100 -40Z'));
  c.fillStyle='#3d4c8e';for(const p of ['M-60 -158C-40 -180 -10 -184 10 -178C-14 -176 -38 -166 -56 -146Z','M20 -186C36 -182 50 -172 56 -160C44 -168 32 -172 16 -174Z','M-72 -100C-66 -94 -60 -88 -56 -76C-62 -80 -70 -82 -74 -90Z','M-46 -100C-40 -90 -40 -78 -46 -64C-48 -76 -52 -88 -54 -98Z'])c.fill(P(p));
  c.fillStyle='#11163a';for(const p of ['M-42 -184C-30 -172 -24 -160 -26 -146C-34 -158 -44 -164 -60 -166Z','M-10 -188C6 -180 18 -168 22 -152C10 -164 -6 -170 -22 -172Z','M30 -188C42 -178 48 -168 48 -156C40 -166 28 -172 18 -174Z','M22 -108L30 -84L36 -108Z','M-18 -98L-8 -104L-2 -90Z'])c.fill(P(p));c.restore();
  // iket band
  const b=P('M64 -140C30 -152 -30 -150 -80 -132L-76 -106C-34 -124 24 -128 63 -116Z');c.fillStyle='#b8282f';c.fill(b);c.save();c.clip(b);c.fillStyle='#861a2a';c.fill(P('M-80 -118C-30 -134 26 -138 66 -126L64 -110L-80 -100Z'));c.fillStyle='#f0b85a';for(let i=0;i<8;i++){const u=i/7,x=lerp(-68,58,u),y=-125-Math.sin(u*Math.PI)*13;c.save();c.translate(x,y);c.rotate(.78);c.fillRect(-4,-4,8,8);c.fillStyle='#861a2a';c.fillRect(-1.6,-1.6,3.2,3.2);c.restore();c.fillStyle='#f0b85a'}c.restore();c.strokeStyle='#e9a94a';c.lineWidth=1.6;c.stroke(b);c.fillStyle='#d23a3a';c.beginPath();c.ellipse(-78,-119,11,14,.2,0,TAU);c.fill()}
 else{c.fillStyle='#6d6a92';c.beginPath();c.ellipse(-84,-104,33,31,0,0,TAU);c.fill();c.fillStyle='#8f8db4';c.beginPath();c.ellipse(-90,-114,22,15,-.5,0,TAU);c.fill();c.strokeStyle='#4a4870';c.lineWidth=2;for(const r of [12,21,29]){c.beginPath();c.arc(-82,-102,r,.3,3.6);c.stroke()}
  c.fillStyle=lin(c,-70,-180,60,-90,[0,'#a9a7ca'],[.5,'#7f7da6'],[1,'#5c5a84']);c.fill(hairN);c.save();c.clip(hairN);c.fillStyle='rgba(60,56,96,.75)';c.fill(P('M-80 -96C-40 -96 0 -126 62 -118V-80H-80Z'));c.strokeStyle='rgba(225,222,245,.6)';c.lineWidth=2.2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(56-i*3,-124-i*9);c.bezierCurveTo(20,-140-i*8,-30,-140-i*6,-66,-104-i*4);c.stroke()}c.restore();
  c.strokeStyle='#eab75c';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(-112,-134);c.lineTo(-60,-86);c.stroke();c.fillStyle='#ffd98a';c.beginPath();c.arc(-113,-135,7,0,TAU);c.fill()}
 c.fillStyle='#ffd98a';if(k!='boy'){c.beginPath();c.arc(-5,-64,4.5,0,TAU);c.fill();c.beginPath();c.arc(-5,-54,3,0,TAU);c.fill()}}
function hand(c,x,y,a,pose,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);c.fillStyle=c.strokeStyle=SK;c.lineCap=c.lineJoin='round';
 if(pose=='fist'){c.beginPath();c.ellipse(10,0,14,12,0,0,TAU);c.fill();c.lineWidth=7;for(let i=0;i<4;i++){c.beginPath();c.moveTo(12+i*2,-9+i*6);c.lineTo(20,-8+i*5.5);c.stroke()}}
 else{const cu=pose=='claw'?1:0,L=cu?1.9:1;c.beginPath();c.ellipse(10,0,14,10,0,0,TAU);c.fill();[[-8,-.32,22],[-3,-.1,27],[2,.1,26],[7,.3,21]].forEach(([yy,an,l])=>{l*=L;c.lineWidth=cu?6:6.4;c.beginPath();c.moveTo(16,yy);const mx=16+Math.cos(an)*l*.55,my=yy+Math.sin(an)*l*.55-(cu?8:0);c.lineTo(mx,my);c.lineWidth=5.2;c.lineTo(16+Math.cos(an+.18)*l,yy+Math.sin(an+.2+cu*.35)*l);c.stroke()});c.lineWidth=6.5;c.beginPath();c.moveTo(6,-6);c.quadraticCurveTo(14,-18,24,-20);c.stroke()}c.restore()}
function arm(c,sx,sy,hx,hy,bend,o){const A=o.A||92,B=o.B||88;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy);const m=(A+B)*.995;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}const a=Math.atan2(dy,dx),q=Math.acos(cl((A*A+d*d-B*B)/(2*A*d),-1,1))*bend,ex=sx+Math.cos(a+q)*A,ey=sy+Math.sin(a+q)*A,fa=Math.atan2(hy-ey,hx-ex);
 c.lineCap='round';c.strokeStyle=SK;c.lineWidth=15;c.beginPath();c.moveTo(ex,ey);c.lineTo(hx,hy);c.stroke();hand(c,hx,hy,fa+(o.ha||0),o.pose,1);
 const k=o.cuff??.42,cx=lerp(ex,hx,k),cy=lerp(ey,hy,k),ua=a+q;const n=(x,y,an,w)=>[[x-Math.sin(an)*w,y+Math.cos(an)*w],[x+Math.sin(an)*w,y-Math.cos(an)*w]];
 const [s1,s2]=n(sx,sy,ua,24),[e1,e2]=n(ex,ey,(ua+fa)/2,19),[c1,c2]=n(cx,cy,fa,20);const p=new Path2D();p.moveTo(...s1);p.quadraticCurveTo(lerp(s1[0],e1[0],.5)-Math.sin(ua)*5,lerp(s1[1],e1[1],.5)+Math.cos(ua)*5,...e1);p.lineTo(...c1);p.lineTo(...c2);p.lineTo(...e2);p.lineTo(...s2);p.arc(sx,sy,24,ua-Math.PI/2,ua+Math.PI/2,true);
 c.fillStyle=o.col;c.fill(p);c.save();c.clip(p);c.strokeStyle=o.dk;c.lineWidth=17;c.beginPath();c.moveTo(...s1);c.lineTo(...e1);c.lineTo(...c1);c.stroke();if(o.str){c.strokeStyle=o.str;c.lineWidth=1.6;for(const w of [-10,-3,4,11]){const q1=n(sx,sy,ua,w)[0],q2=n(ex,ey,(ua+fa)/2,w*.85)[0],q3=n(cx,cy,fa,w)[0];c.beginPath();c.moveTo(...q1);c.lineTo(...q2);c.lineTo(...q3);c.stroke()}}c.restore();
 c.strokeStyle=o.tr||'#f0b85a';c.lineWidth=3.4;c.beginPath();c.moveTo(...c1);c.lineTo(...c2);c.stroke();c.strokeStyle='rgba(8,8,20,.5)';c.lineWidth=1.3;c.stroke(p);return[hx,hy]}
function lantern(c,x,y,t,sw=0){c.save();c.translate(x,y);c.rotate(sw);c.strokeStyle='#2a1a14';c.lineWidth=3;c.beginPath();c.moveTo(-13,34);c.quadraticCurveTo(0,-14,13,34);c.stroke();c.fillStyle='#8a5324';c.fill(P('M-15 34L-9 24H9L15 34Z'));c.fillStyle='#ffe9a6';c.fill(P('M-13 34C-20 50 -20 62 -12 76H12C20 62 20 50 13 34Z'));c.fillStyle='#ffb640';const f=1+wob(t*4)*.18;c.fill(P(`M-6 74C-10 62 -2 58 0 ${46-8*f}C3 58 9 62 6 74Z`));c.strokeStyle='#6b3d1a';c.lineWidth=2.4;for(const q of [-7,7]){c.beginPath();c.moveTo(q,34);c.quadraticCurveTo(q*1.7,55,q,76);c.stroke()}c.fillStyle='#8a5324';c.fill(P('M-15 76H15L18 88H-18Z'));c.fillStyle='#f0b85a';c.fillRect(-15,76,30,2.5);c.restore()}
// boy: origin feet, faces right, ~625 tall
function boy(c,o){const G='#1f7d62',Gd='#0f4c46',st='rgba(8,40,44,.75)';c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*(o.s||1),o.s||1);const ph=o.ph||0,am=o.am||0,w=o.wind||0,bob=-Math.abs(Math.sin(ph))*9*am;
 const F=[ph,ph+Math.PI].map(p=>({x:Math.sin(p)*66*am+(am?0:0),y:-Math.max(0,Math.cos(p))*24*am,r:-Math.sin(p)*.35*am}));if(!am){F[0].x=16;F[1].x=-20}
 const leg=(f,d)=>{c.strokeStyle=SK;c.lineCap='round';c.lineWidth=21;c.beginPath();c.moveTo(f.x*.6,-95);c.lineTo(f.x-2,-16+f.y);c.stroke();c.save();c.translate(f.x,f.y);c.rotate(f.r);c.fillStyle=SK;c.fill(P('M-15 -20C-18 -6 -16 -3 -10 -3H34C38 -9 26 -14 10 -20Z'));c.fillStyle='#7a4523';c.fillRect(-16,-4,52,5);c.strokeStyle='#b8282f';c.lineWidth=3;c.beginPath();c.moveTo(4,-17);c.lineTo(16,-4);c.stroke();c.restore()};leg(F[1]);leg(F[0]);
 c.translate(0,bob);c.rotate(o.lean||0);
 if(o.h2)arm(c,14,-412,o.h2[0],o.h2[1],o.b2??1,{col:'#155a4b',dk:'#0b3837',pose:o.p2||'open',str:st,ha:o.a2});if(o.hold2)o.hold2(c);
 // sarung
 const fx=Math.max(F[0].x,F[1].x)*.85+40,bx=Math.min(F[0].x,F[1].x)*.85-42+w*-10;const p=new Path2D();p.moveTo(-60,-272);p.bezierCurveTo(-66,-200,bx-4,-130,bx,-62);p.quadraticCurveTo((bx+fx)/2,-48,fx,-62);p.bezierCurveTo(fx+4,-130,58,-200,56,-272);p.closePath();
 c.fillStyle='#7c2140';c.fill(p);c.save();c.clip(p);c.fillStyle='rgba(38,8,34,.6)';c.beginPath();c.moveTo(-70,-272);c.lineTo(-14,-272);c.quadraticCurveTo(-24,-160,(bx+fx)/2-8,-40);c.lineTo(bx-20,-40);c.fill();
 for(let i=0;i<=8;i++){const u=i/8;c.strokeStyle=i%2?'rgba(240,184,90,.45)':'rgba(30,6,40,.5)';c.lineWidth=i%2?1.7:7;c.beginPath();c.moveTo(lerp(-58,54,u),-272);c.quadraticCurveTo(lerp(-66,60,u),-170,lerp(bx,fx,u),-50);c.stroke()}
 for(let j=0;j<7;j++){c.strokeStyle=j%2?'rgba(240,184,90,.4)':'rgba(30,6,40,.42)';c.lineWidth=j%2?1.7:7;c.beginPath();c.moveTo(-150,-250+j*30);c.quadraticCurveTo(0,-238+j*30,150,-250+j*30);c.stroke()}
 c.fillStyle='rgba(20,4,30,.45)';c.fill(P('M4 -272C22 -200 20 -120 34 -50H16C10 -120 8 -200 -8 -272Z'));c.restore();c.strokeStyle='#e9a94a';c.lineWidth=3;c.beginPath();c.moveTo(bx,-64);c.quadraticCurveTo((bx+fx)/2,-50,fx,-64);c.stroke();
 // shirt
 const sh=P('M-30 -448C-56 -440 -68 -414 -66 -372C-65 -330 -62 -290 -70 -240C-30 -230 26 -230 64 -242C58 -290 60 -330 54 -374C50 -414 38 -440 20 -448Z');c.fillStyle=G;c.fill(sh);c.save();c.clip(sh);c.fillStyle='#35a07a';c.fill(P('M22 -448C46 -430 54 -390 52 -340L40 -330C44 -380 34 -420 14 -446Z'));c.fillStyle=Gd;c.fill(P('M-80 -450H-22C-34 -400 -16 -320 -26 -230H-90Z'));c.strokeStyle=st;c.lineWidth=2;for(let i=0;i<13;i++){const x=-62+i*10;c.beginPath();c.moveTo(x*.7,-450);c.quadraticCurveTo(x*1.08,-350,x,-228);c.stroke()}
 c.strokeStyle='#f0b85a';c.lineWidth=5;c.beginPath();c.moveTo(18,-446);c.quadraticCurveTo(38,-350,36,-232);c.stroke();c.fillStyle='#ffe0a0';for(let i=0;i<4;i++){c.beginPath();c.arc(29+i*2.6,-405+i*44,3.6,0,TAU);c.fill()}c.restore();c.strokeStyle='#f0b85a';c.lineWidth=3;c.beginPath();c.moveTo(-70,-242);c.quadraticCurveTo(0,-228,64,-243);c.stroke();
 c.fillStyle='#b8282f';c.fill(P('M-68 -268C-20 -256 30 -256 60 -268L61 -254C30 -242 -20 -242 -69 -254Z'));c.strokeStyle='#e9a94a';c.lineWidth=1.5;c.stroke(P('M-68 -268C-20 -256 30 -256 60 -268'));
 c.save();c.translate(-4,-446);c.rotate(o.head||0);head(c,{kind:'boy',wind:w});c.restore();
 c.fillStyle=Gd;c.fill(P('M-36 -444C-32 -462 -28 -466 -26 -468C-10 -456 8 -456 20 -464C24 -458 26 -450 24 -440C4 -430 -20 -432 -36 -444Z'));c.strokeStyle='#f0b85a';c.lineWidth=2.6;c.stroke(P('M-26 -468C-10 -456 8 -456 20 -464'));
 if(o.hold)o.hold(c);if(o.h1)arm(c,-18,-408,o.h1[0],o.h1[1],o.b1??1,{col:'#26906e',dk:Gd,pose:o.p1||'open',str:st,ha:o.a1});c.restore()}
function nenek(c,o){c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*(o.s||1),o.s||1);const w=o.wind||0;c.fillStyle=SK;c.fill(P('M-20 -20H40C44 -6 30 -2 20 -2H-20Z'));
 const k=P('M-62 -250C-70 -170 -56 -80 -50 -14Q0 -4 48 -14C52 -80 62 -170 58 -250Z');c.fillStyle='#5b3524';c.fill(k);c.save();c.clip(k);c.fillStyle='rgba(20,8,20,.5)';c.fillRect(-90,-260,62,260);c.strokeStyle='#d9a05a';c.lineWidth=1.8;for(let j=0;j<9;j++)for(let i=0;i<6;i++){const x=-62+i*24+(j%2)*12,y=-236+j*27;c.beginPath();c.ellipse(x,y,8,4,.8,0,TAU);c.ellipse(x,y,4,8,.8,0,TAU);c.stroke()}c.restore();
 c.rotate(.07);if(o.h2)arm(c,16,-402,o.h2[0],o.h2[1],o.b2??1,{col:'#5c2a68',dk:'#3a1848',pose:o.p2||'open',cuff:.8});
 const b=P('M-28 -440C-60 -432 -74 -400 -70 -360C-68 -310 -66 -260 -84 -206C-30 -190 40 -190 74 -212C60 -260 62 -320 56 -366C52 -410 38 -434 20 -440Z');c.fillStyle='#8b3f8c';c.fill(b);c.save();c.clip(b);c.fillStyle='#592768';c.fill(P('M-100 -450H-20C-36 -380 -10 -300 -30 -180H-100Z'));c.fillStyle='#b765ae';c.fill(P('M20 -440C44 -424 54 -380 52 -330L40 -320C42 -370 34 -410 12 -438Z'));c.strokeStyle='#ffd98a';c.lineWidth=2;for(let i=0;i<8;i++){c.save();c.translate(30+i,-410+i*27);c.beginPath();for(let q=0;q<5;q++){c.ellipse(Math.cos(q*TAU/5)*5,Math.sin(q*TAU/5)*5,4,2.4,q*TAU/5,0,TAU);c.closePath()}c.stroke();c.restore()}c.restore();c.strokeStyle='#ffd98a';c.lineWidth=2.6;c.stroke(P('M-84 -206C-30 -190 40 -190 74 -212'));
 const se=P('M-34 -444C-10 -400 30 -340 58 -290L52 -262C10 -310 -40 -380 -58 -424Z');c.fillStyle='#d58a35';c.fill(se);c.strokeStyle='#ffe0a0';c.lineWidth=2;c.stroke(P('M-50 -430C-30 -390 14 -320 54 -272'));
 c.save();c.translate(0,-438);c.rotate((o.head||0)+.05);head(c,{kind:'nenek'});c.restore();c.fillStyle='#592768';c.fill(P('M-34 -436C-30 -454 -26 -458 -24 -460C-8 -448 10 -448 22 -456C26 -450 28 -442 26 -432C4 -422 -18 -424 -34 -436Z'));
 if(o.h1)arm(c,-16,-400,o.h1[0],o.h1[1],o.b1??1,{col:'#9a4a99',dk:'#592768',pose:o.p1||'open',cuff:.8,ha:o.a1});c.restore()}
function ropeBand(c,x0,x1,y,sag,w=9){c.lineCap='round';const p=P(`M${x0} ${y}Q${(x0+x1)/2} ${y+sag} ${x1} ${y}`);c.strokeStyle='#3b2412';c.lineWidth=w+3;c.stroke(p);c.strokeStyle='#b98a4c';c.lineWidth=w;c.stroke(p);c.strokeStyle='#5f3d1c';c.lineWidth=1.8;const n=Math.round(Math.abs(x1-x0)/8);for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y2=y+sag*2*u*(1-u);c.beginPath();c.moveTo(x-3,y2+w*.45);c.lineTo(x+3,y2-w*.45);c.stroke()}}
const shroud=P('M-46 -648C-30 -636 -20 -654 -6 -664C4 -648 20 -662 42 -654C34 -634 18 -618 14 -604C44 -594 66 -566 66 -522C66 -484 54 -458 46 -444C74 -430 94 -404 96 -360C98 -300 88 -240 76 -180C68 -136 58 -96 46 -66C52 -48 62 -26 70 -4C40 6 20 -6 0 4C-24 -6 -40 8 -70 -2C-60 -28 -52 -48 -46 -66C-58 -96 -68 -136 -76 -180C-88 -240 -98 -300 -96 -360C-94 -404 -74 -430 -46 -444C-54 -458 -66 -484 -66 -522C-66 -566 -44 -594 -14 -604C-18 -618 -34 -634 -46 -648Z');
function pocong(c,o){c.save();c.translate(o.x,o.y);const q=o.sq||0;c.scale((o.s||1)*(1+q*.12),(o.s||1)*(1-q*.12));c.rotate(o.rot||0);const e=o.eyes??1,t=o.t||0;
 c.fillStyle=lin(c,-96,0,96,0,[0,'#8fa4bd'],[.45,'#d9e0e4'],[1,'#a9b7c9']);c.fill(shroud);c.save();c.clip(shroud);
 c.fillStyle='rgba(70,88,124,.75)';for(const p of ['M-110 -470C-60 -440 -52 -380 -62 -300C-66 -200 -52 -120 -40 -60L-110 0Z','M-70 -600C-60 -560 -62 -500 -44 -440L-90 -440Z','M110 -440C70 -420 78 -300 70 -220C62 -150 50 -110 40 -64L110 -60Z','M-14 -604C0 -596 20 -600 60 -570L66 -520C50 -570 20 -586 -14 -590Z'])c.fill(P(p));
 c.fillStyle='rgba(108,126,158,.8)';for(const p of ['M-20 -440C-40 -380 -20 -300 -34 -200C-20 -280 -6 -350 -8 -440Z','M22 -440C46 -390 30 -300 44 -230C44 -300 58 -380 36 -440Z','M0 -330C20 -260 8 -180 14 -80C-4 -160 -6 -240 0 -330Z','M-56 -330C-20 -300 30 -300 70 -340C30 -316 -20 -318 -56 -330Z','M-60 -200C-20 -176 24 -178 62 -206C24 -190 -20 -190 -60 -200Z'])c.fill(P(p));
 c.strokeStyle='rgba(48,62,96,.65)';c.lineWidth=1.8;for(const p of ['M-40 -432C-70 -380 -60 -280 -48 -210','M8 -434C16 -400 6 -360 12 -318','M50 -426C66 -380 56 -330 60 -290','M-24 -180C-30 -140 -22 -110 -20 -78','M28 -176C22 -140 24 -110 18 -78','M-10 -640L-4 -610','M16 -646L4 -610','M-30 -640L-8 -610','M-30 -10L-14 -56','M4 -4L2 -56','M40 -8L18 -56'])c.stroke(P(p));
 c.fillStyle=lin(c,0,-190,0,0,[0,'rgba(76,48,30,0)'],[1,'rgba(70,40,24,.85)']);c.fillRect(-110,-190,220,200);for(const [x,y,a] of [[-60,-300,50],[62,-390,40],[40,-160,54],[-26,-100,60]]){c.fillStyle=rad(c,x,y,a,[0,'rgba(84,56,38,.5)'],[.5,'rgba(84,56,38,.28)'],[1,'rgba(84,56,38,0)']);c.fillRect(x-a,y-a,2*a,2*a)}c.restore();
 // face
 const f=P('M0 -580C30 -580 44 -556 43 -522C42 -488 24 -462 0 -460C-24 -462 -42 -488 -43 -522C-44 -556 -30 -580 0 -580Z');c.fillStyle='#4d5d80';c.save();c.translate(0,-520);c.scale(1.13,1.1);c.translate(0,520);c.fill(f);c.restore();c.fillStyle='#050308';c.fill(f);
 c.fillStyle='#1b1626';c.fill(P('M-30 -548C-22 -560 -10 -556 -6 -546C-14 -548 -22 -548 -30 -542Z'));c.fill(P('M30 -548C22 -560 10 -556 6 -546C14 -548 22 -548 30 -542Z'));c.fill(P('M-5 -520C-8 -508 -6 -504 0 -502C6 -504 8 -508 5 -520C2 -512 -2 -512 -5 -520Z'));
 if(e>0)for(const s of [-1,1]){c.globalAlpha=e;c.fillStyle=o.ec||'#ff3a1c';c.beginPath();c.ellipse(s*17,-532,9,6,s*.25,0,TAU);c.fill();c.fillStyle='#fff0c0';c.beginPath();c.arc(s*17,-532,2.8,0,TAU);c.fill();c.globalAlpha=1}
 c.strokeStyle='#241c30';c.lineWidth=3;c.beginPath();c.moveTo(-15,-480);c.quadraticCurveTo(0,-486,15,-480);c.stroke();
 if(!o.untied){ropeBand(c,-14,14,-606,4,8);c.strokeStyle='#b98a4c';c.lineWidth=5;c.beginPath();c.moveTo(10,-606);c.bezierCurveTo(34,-602,36+wob(t)*5,-580,48+wob(t)*7,-572);c.stroke()}
 ropeBand(c,-47,47,-446,14);ropeBand(c,-92,92,-312,20);ropeBand(c,-46,46,-68,10);c.strokeStyle='#b98a4c';c.lineWidth=5;c.beginPath();c.moveTo(20,-300);c.bezierCurveTo(30,-280,22+wob(t)*6,-262,30+wob(t)*8,-240);c.moveTo(20,-300);c.bezierCurveTo(12,-280,14,-270,8+wob(t+1)*6,-252);c.stroke();c.fillStyle='#8a6232';c.beginPath();c.arc(20,-303,9,0,TAU);c.fill();c.restore()}
// unbound walker, ~680 tall, faces right
function lepas(c,o){c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*(o.s||1),o.s||1);const ph=o.ph||0,am=o.am??1;c.strokeStyle=SK;c.lineCap=c.lineJoin='round';for(const p of [ph+Math.PI,ph]){const fx=Math.sin(p)*92*am,fy=-Math.max(0,Math.cos(p))*26*am;c.lineWidth=17;c.beginPath();c.moveTo(0,-320);c.lineTo(fx*.5+26,-165+fy*.6);c.lineTo(fx,-8+fy);c.lineTo(fx+34,-4+fy);c.stroke()}
 c.translate(0,-Math.abs(Math.sin(ph))*8*am);if(o.arm)arm(c,14,-470,o.arm[0],o.arm[1],1,{A:150,B:150,col:'#a9b7c9',dk:'#4d5d80',pose:'claw',cuff:.1});
 const sw=Math.sin(ph)*10*am;const p=P(`M20 -668C60 -660 76 -620 66 -580C62 -550 52 -536 44 -520C74 -480 70 -400 62 -330L${74+sw} -210L${48+sw} -250L${40+sw} -170L${14+sw} -230L${-14-sw} -130L${-34-sw} -220L${-72-sw} -90L${-84-sw} -210L${-124-sw*2} -60C-110 -240 -84 -400 -60 -500C-66 -560 -60 -640 -20 -664C-6 -672 8 -672 20 -668Z`);c.fillStyle=lin(c,-90,0,80,0,[0,'#5b6c90'],[.6,'#c3cdd8'],[1,'#93a4bb']);c.fill(p);c.save();c.clip(p);c.strokeStyle='rgba(48,62,96,.7)';c.lineWidth=3;for(let i=0;i<6;i++){c.beginPath();c.moveTo(-30+i*14,-520);c.bezierCurveTo(-60+i*22,-400,-50+i*20,-300,-100+i*32-sw,-100);c.stroke()}c.restore();c.fillStyle='#050308';c.fill(P('M64 -620C44 -632 22 -610 22 -582C22 -556 40 -540 54 -540C66 -556 72 -592 64 -620Z'));c.fillStyle='#ff3a1c';c.beginPath();c.ellipse(50,-590,7,5,0,0,TAU);c.fill();c.restore()}

// genderuwo: huge shaggy ape-like silhouette, origin at feet, ~800 tall at s:1 (humans ~625).
// opts: x,y,s,flip,t (sway time),reach 0-1 (near arm rises),crouch 0-1,eyes 0-1
function genderuwo(c,o){c.save();c.translate(o.x,o.y);const s=o.s||1,t=o.t||0,cr=o.crouch||0,rc=o.reach||0;
 c.scale((o.flip?-1:1)*s,s*(1-cr*.16));c.rotate(Math.sin(t*.9)*.018+cr*.05);
 const sway=Math.sin(t*.9)*10;
 const jag=(pts,sp)=>{const p=new Path2D();pts.forEach(([x,y],i)=>{const [nx,ny]=pts[(i+1)%pts.length];
   if(i==0)p.moveTo(x,y);const mx=(x+nx)/2,my=(y+ny)/2,dx=nx-x,dy=ny-y,L=Math.hypot(dx,dy)||1;
   const out=(Math.sin(i*12.9898)*43758.5453%1)*sp;p.lineTo(mx-dy/L*(sp*.55+out),my+dx/L*(sp*.55+out));p.lineTo(nx,ny)});p.closePath();return p};
 const armShape=(sx,sy,hx,hy,w)=>jag([[sx-w,sy],[sx+w*.7,sy-34],[hx+w*.55,hy-130],[hx+30,hy-24],[hx+16,hy+44],[hx-6,hy+2],[hx-30,hy+50],[hx-42,hy-16],[hx-w*.6,hy-140]],12);
 // far arm, held clear of the torso so the gap reads
 c.fillStyle='#070505';c.fill(armShape(-168,-606+cr*40,-262+sway*.4,-252-cr*56,50));
 // legs: thick, separated, big feet with toes
 for(const sd of[-1,1]){const leg=jag([[sd*132,-352],[sd*148,-190],[sd*136,-58],[sd*176,-16],[sd*186,0],[sd*54,0],[sd*46,-36],[sd*40,-200],[sd*36,-352]],10);
  c.fillStyle=lin(c,sd*160,0,sd*30,0,[0,'#0a0705'],[1,'#20150e']);c.fill(leg);
  c.strokeStyle='rgba(150,110,70,.45)';c.lineWidth=3.4;c.lineCap='round';
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(sd*(122+i*22),-18);c.lineTo(sd*(156+i*17),-5);c.stroke()}
  c.strokeStyle='rgba(168,124,78,.22)';c.lineWidth=3;
  for(let i=0;i<8;i++){const x=sd*(58+((i*37)%72)),y=-320+((i*61)%240);
   c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+sd*5,y+26,x+sd*2,y+52);c.stroke()}}
 // torso: massive hunched mass ending in a jagged fur hem above the knees
 const torso=jag([[-92,-744],[-172,-706],[-220,-618],[-214,-492],[-188,-380],[-196,-286],[-158,-212],[-104,-244],[-52,-202],[0,-238],[52,-202],[104,-244],[158,-212],[196,-286],[188,-380],[214,-492],[220,-618],[172,-706],[92,-744],[38,-768],[-38,-768]],14);
 c.fillStyle=lin(c,-220,0,220,0,[0,'#090605'],[.42,'#261a11'],[.62,'#181009'],[1,'#060404']);c.fill(torso);
 c.save();c.clip(torso);
 c.fillStyle='rgba(80,56,36,.34)';
 c.fill(P('M-122 -664C-64 -606 -36 -528 0 -438C36 -528 64 -606 122 -664C104 -566 82 -452 52 -356L26 -398L0 -340L-26 -398L-52 -356C-82 -452 -104 -566 -122 -664Z'));
 // fur strands: short, mostly downward, low contrast
 c.lineCap='round';
 for(let i=0;i<64;i++){const x=-196+((i*83)%392),y=-736+((i*137)%500),l=30+((i*29)%40);
  c.strokeStyle=i%3?'rgba(168,124,78,.20)':'rgba(0,0,0,.5)';c.lineWidth=i%3?3:4.4;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.sin(i*7.3)*9,y+l*.55,x+Math.sin(i*3.1)*12,y+l);c.stroke()}
 c.fillStyle=rad(c,0,-300,250,[0,'rgba(0,0,0,.5)'],[1,'rgba(0,0,0,0)']);c.fillRect(-270,-560,540,540);
 c.restore();
 c.strokeStyle='rgba(195,150,98,.30)';c.lineWidth=2.4;c.stroke(torso);
 // near arm: long, knuckles near knees; reach raises it
 const hx=258+sway*.5,hyy=lerp(-240-cr*46,-528,rc);
 c.fillStyle=lin(c,160,0,310,0,[0,'#1e130c'],[1,'#080505']);c.fill(armShape(168,-610+cr*40,hx,hyy,54));
 c.strokeStyle='rgba(168,124,78,.26)';c.lineWidth=3;c.lineCap='round';
 for(let i=0;i<10;i++){const k=i/9,x=lerp(186,hx,k)+Math.sin(i*9.1)*20,y=lerp(-590,hyy-96,k);
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+6,y+22,x+2,y+44);c.stroke()}
 // claw fingers, rooted inside the hand
 c.strokeStyle='#0a0605';c.lineWidth=15;c.lineCap='round';
 for(let i=0;i<4;i++){const fx=hx-34+i*22;c.beginPath();c.moveTo(fx,hyy+6);
  c.quadraticCurveTo(fx+7,hyy+52,fx-2+rc*24,hyy+92-rc*34);c.stroke()}
 c.strokeStyle='rgba(210,190,160,.55)';c.lineWidth=4;
 for(let i=0;i<4;i++){const fx=hx-34+i*22;c.beginPath();
  c.moveTo(fx-2+rc*24,hyy+88-rc*34);c.lineTo(fx-6+rc*28,hyy+108-rc*38);c.stroke()}
 // head sunk between shoulders: jagged mane, black face
 const mane=[];for(let i=0;i<14;i++){const a=i/14*TAU;mane.push([Math.cos(a)*120,-708+Math.sin(a)*106+cr*26])}
 c.fillStyle='#0b0705';c.fill(jag(mane,16));
 c.fillStyle='#030202';c.beginPath();c.ellipse(0,-702+cr*26,67,75,0,0,TAU);c.fill();
 c.fillStyle='#21170f';c.fill(P(`M-59 ${-744+cr*26}C-30 ${-765+cr*26} 30 ${-765+cr*26} 59 ${-744+cr*26}C34 ${-730+cr*26} -34 ${-730+cr*26} -59 ${-744+cr*26}Z`));
 c.fillStyle='#160f0a';c.fill(P(`M-13 ${-702+cr*26}C-18 ${-682+cr*26} -10 ${-672+cr*26} 0 ${-670+cr*26}C10 ${-672+cr*26} 18 ${-682+cr*26} 13 ${-702+cr*26}C6 ${-690+cr*26} -6 ${-690+cr*26} -13 ${-702+cr*26}Z`));
 c.strokeStyle='#2c1611';c.lineWidth=5;c.beginPath();c.moveTo(-30,-644+cr*26);c.quadraticCurveTo(0,-636+cr*26,30,-644+cr*26);c.stroke();
 c.fillStyle='rgba(232,220,190,.85)';
 for(const sd of[-1,1])c.fill(P(`M${sd*20-6} ${-642+cr*26}L${sd*20+6} ${-642+cr*26}L${sd*20} ${-623+cr*26}Z`));
 const e=o.eyes??1;if(e>0)for(const sd of[-1,1]){c.globalAlpha=e;c.fillStyle='#ff3a1c';
  c.beginPath();c.ellipse(sd*30,-718+cr*26,10,6.5,sd*.3,0,TAU);c.fill();
  c.fillStyle='#fff0c0';c.beginPath();c.arc(sd*30,-718+cr*26,3,0,TAU);c.fill();c.globalAlpha=1}
 c.restore()}
