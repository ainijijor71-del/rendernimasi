// People in any clothes. orang(c,{look:'siswa', ...same pose options as boy}). Looks are plain objects; copy and change them.
const HAIR={
 cepak:P('M60 -120C70 -142 58 -174 24 -182C-20 -190 -64 -170 -71 -128C-73 -106 -66 -90 -56 -78C-50 -86 -42 -92 -34 -94C-24 -96 -16 -100 -8 -106C4 -108 8 -118 14 -128C28 -134 44 -130 60 -120Z'),
 acak:hairB,
 bob:P('M62 -106C72 -150 44 -192 -8 -190C-64 -188 -88 -140 -84 -92C-82 -62 -88 -44 -98 -28C-72 -20 -40 -24 -20 -36C-12 -52 -12 -72 -4 -88C6 -98 22 -104 32 -112C36 -104 40 -100 46 -96C54 -98 58 -102 62 -106Z'),
 panjang:P('M62 -106C72 -150 44 -192 -8 -190C-66 -188 -92 -140 -88 -90C-86 -30 -104 40 -100 128C-84 146 -72 136 -66 122C-56 142 -44 130 -38 112C-24 60 -24 -10 -16 -60C-12 -84 4 -100 32 -112C36 -104 40 -100 46 -96C54 -98 58 -102 62 -106Z'),
 kuncir:P('M60 -116C68 -148 46 -186 4 -186C-46 -186 -76 -156 -74 -122C-70 -100 -56 -84 -44 -78C-34 -84 -28 -92 -16 -98C0 -104 20 -110 34 -118C38 -110 44 -106 50 -102Z')};
const HATS={
 hijab:P('M58 -140C42 -188 -14 -198 -54 -174C-94 -148 -92 -90 -76 -50C-70 -20 -86 8 -84 40C-44 72 34 70 62 34C56 6 44 -12 32 -28C22 -42 12 -62 18 -88C24 -110 44 -120 62 -122Z'),
 topi:P('M62 -130C62 -178 12 -202 -36 -188C-72 -176 -82 -146 -77 -118C-30 -130 20 -134 62 -130Z'),
 helm:P('M64 -118C76 -168 38 -212 -18 -209C-80 -204 -104 -150 -95 -92C-90 -64 -76 -48 -54 -44C-34 -42 -16 -44 -8 -50C-4 -76 4 -96 20 -106Z'),
 peci:P('M-72 -134L-62 -198C-20 -208 32 -206 52 -196L63 -132C20 -146 -30 -146 -72 -134Z')};
const HC={hitam:['#232c5e','#0e1232','#3d4c8e'],cokelat:['#4a2c34','#24141c','#7a4a4c'],abu:['#7f7da6','#4a4870','#b5b3d2'],pirang:['#a8743a','#5e3a20','#dca75c']};
const LOOKS={
 // tradisional
 lurik:{hair:'acak',hat:'iket',top:{type:'kemeja',col:'#26906e',dk:'#0f4c46',lt:'#35a07a',pat:'garis',trim:'#f0b85a'},bottom:{type:'sarung',col:'#7c2140',dk:'#3a0d2c'},shoe:'sendal'},
 kebaya:{hair:'kuncir',bun:1,top:{type:'kebaya',col:'#c2476a',dk:'#7a2348',lt:'#e27a92',pat:'bunga',trim:'#ffd98a'},bottom:{type:'rok',col:'#5b3524',dk:'#2e1a1c',pat:'batik',hem:-22},shoe:'sendal'},
 batik:{hair:'cepak',hat:'peci',hatCol:['#1c1a2c','#0c0a18','#3a3858'],top:{type:'kemeja',col:'#9a5a24',dk:'#5a2f18',lt:'#c98238',pat:'batik',trim:'#f0c878'},bottom:{type:'celana',col:'#2a2d44',dk:'#161828'},shoe:'pantofel'},
 // sekolah
 siswa:{hair:'cepak',top:{type:'kemeja',short:1,col:'#e6e9ee',dk:'#93a3c0',lt:'#ffffff',trim:'#b9c4d6',badge:1,tie:'#5b6b8c'},bottom:{type:'celana',col:'#7d879c',dk:'#4a5268'},shoe:'sneaker',shoeCol:'#23242e',bag:'#b23a3a'},
 siswi:{hair:'kuncir',pita:'#e8484f',top:{type:'kemeja',short:1,col:'#e6e9ee',dk:'#93a3c0',lt:'#ffffff',trim:'#b9c4d6',badge:1,tie:'#5b6b8c'},bottom:{type:'rok',col:'#7d879c',dk:'#4a5268',hem:-104,pat:'lipit'},shoe:'sneaker',shoeCol:'#e9e6df',bag:'#e0a23a'},
 // sehari-hari modern
 hoodie:{hair:'acak',top:{type:'hoodie',col:'#d8653a',dk:'#8a3426',lt:'#f08a52',trim:'#ffd0a0'},bottom:{type:'celana',col:'#33406a',dk:'#1b2342'},shoe:'sneaker',shoeCol:'#ece7da'},
 kaos:{hair:'cepak',top:{type:'kaos',short:1,col:'#e3b53c',dk:'#9a6c22',lt:'#f7d368',trim:'#b88426',stripe:'#d9483b'},bottom:{type:'pendek',col:'#3e6a7a',dk:'#22404e'},shoe:'sendal'},
 dress:{hair:'panjang',top:{type:'dress',short:1,col:'#c93b52',dk:'#7c1f3c',lt:'#e8657a',trim:'#ffd98a',pat:'bunga'},bottom:{type:'none'},shoe:'sneaker',shoeCol:'#f0e8dc',hem:-120},
 hijab:{hat:'hijab',hatCol:['#d98a7a','#8f4a52','#f2b3a0'],top:{type:'dress',col:'#3f7f8c',dk:'#214a5c',lt:'#5fa5ae',trim:'#e9d9b4'},bottom:{type:'none'},shoe:'sneaker',shoeCol:'#ece7da',hem:-34},
 flanel:{hair:'panjang',top:{type:'kemeja',col:'#b0342f',dk:'#64182a',lt:'#d2553f',pat:'kotak',trim:'#5a1622'},bottom:{type:'celana',col:'#2e3d63',dk:'#19213c'},shoe:'sneaker',shoeCol:'#cfc8bb'},
 // pekerjaan
 kantor:{hair:'cepak',top:{type:'kemeja',col:'#8fb4d8',dk:'#4d6f9c',lt:'#bcd6ee',trim:'#e8f0f8',tie:'#8c2338'},bottom:{type:'celana',col:'#2b2e42',dk:'#161826'},shoe:'pantofel',lanyard:'#e0a23a'},
 satpam:{hair:'cepak',hat:'topi',hatCol:['#27335a','#141c38','#4a5c92'],top:{type:'kemeja',short:1,col:'#d9d2c0',dk:'#94876e',lt:'#f2ecdc',trim:'#27335a',badge:1,belt:'#17151f'},bottom:{type:'celana',col:'#27335a',dk:'#141c38'},shoe:'pantofel'},
 perawat:{hair:'bob',top:{type:'kemeja',short:1,col:'#7fcfc4',dk:'#3f8a8c',lt:'#b4ebe0',trim:'#e6fbf6',badge:1},bottom:{type:'celana',col:'#5fb0aa',dk:'#2f6c70'},shoe:'sneaker',shoeCol:'#f2f2ee',lanyard:'#d9483b'},
 kurir:{hat:'helm',hatCol:['#e0a020','#8a5a14','#ffd25a'],top:{type:'jaket',col:'#2f5fb0',dk:'#183266',lt:'#5a8ae0',trim:'#ffd25a'},bottom:{type:'celana',col:'#33343f',dk:'#1a1b24'},shoe:'sneaker',shoeCol:'#1c1c24',bag:'#c23a30'}};
function pattern(c,k,col,x0,y0,x1,y1){c.save();c.strokeStyle=c.fillStyle=col;c.lineWidth=2;
 if(k=='garis')for(let x=x0;x<x1;x+=10){c.beginPath();c.moveTo(x*.8,y0);c.quadraticCurveTo(x*1.08,(y0+y1)/2,x,y1);c.stroke()}
 if(k=='lipit'){c.lineWidth=3;for(let x=x0;x<x1;x+=17){c.beginPath();c.moveTo(x*.72,y0);c.lineTo(x,y1);c.stroke()}}
 if(k=='kotak'){c.lineWidth=7;for(let x=x0;x<x1;x+=24){c.beginPath();c.moveTo(x*.85,y0);c.lineTo(x,y1);c.stroke()}for(let y=y0;y<y1;y+=26){c.beginPath();c.moveTo(x0,y);c.quadraticCurveTo(0,y+10,x1,y);c.stroke()}c.lineWidth=1.5;c.strokeStyle='rgba(255,220,170,.5)';for(let x=x0+12;x<x1;x+=24){c.beginPath();c.moveTo(x*.85,y0);c.lineTo(x,y1);c.stroke()}}
 if(k=='batik'||k=='bunga')for(let j=0,y=y0+10;y<y1;y+=26,j++)for(let x=x0+(j%2)*13;x<x1;x+=26){c.beginPath();if(k=='batik'){c.ellipse(x,y,9,4,.8,0,TAU);c.moveTo(x+4,y);c.ellipse(x,y,4,9,.8,0,TAU);c.stroke()}else{for(let q=0;q<5;q++){c.moveTo(x,y);c.ellipse(x+Math.cos(q*TAU/5)*3.6,y+Math.sin(q*TAU/5)*3.6,3,2.2,q*TAU/5,0,TAU)}c.fill()}}
 c.restore()}
const PATC={garis:'rgba(8,30,44,.6)',lipit:'rgba(20,24,44,.4)',kotak:'rgba(30,6,24,.55)',batik:'rgba(255,214,140,.55)',bunga:'rgba(255,224,170,.75)'};
function kepala(c,L,w){c.fillStyle=SK;c.fill(headP);c.fill(P('M-55 -78C-70 -130 -52 -178 -4 -181C44 -183 66 -146 62 -106Z'));c.strokeStyle='rgba(90,70,95,.5)';c.lineWidth=1.3;c.beginPath();c.arc(-6,-78,9,-2.4,1.5);c.stroke();const h=Array.isArray(L.hairCol)?L.hairCol:HC[L.hairCol||'hitam'];
 if(L.hair&&L.hat!='hijab'&&typeof RAMBUT!='undefined'&&RAMBUT[L.hair]){c.save();if(L.hat){c.beginPath();c.rect(-200,-150,400,420);c.clip()}RAMBUT[L.hair](c,Array.isArray(L.hairCol)?L.hairCol:h,w,L);c.restore()}
 else if(L.hair&&L.hat!='hijab'){
  if(L.hair=='kuncir'&&!L.bun){c.save();c.translate(-68,-138);c.rotate(.15+w*.14);c.fillStyle=h[0];c.fill(P('M8 -14C-30 -24 -58 6 -56 52C-56 84 -44 104 -52 122C-30 112 -20 84 -22 56C-22 32 -8 14 10 10Z'));c.fillStyle=h[1];c.fill(P('M6 -2C-26 -4 -42 22 -40 58C-40 84 -36 100 -48 118C-30 108 -20 84 -22 56C-22 32 -8 14 10 10Z'));c.restore()}
  if(L.bun){c.fillStyle=h[0];c.beginPath();c.ellipse(-84,-112,30,28,0,0,TAU);c.fill();c.strokeStyle=h[2];c.lineWidth=2;for(const r of[11,20]){c.beginPath();c.arc(-84,-112,r,.4,3.4);c.stroke()}c.fillStyle='#fff3da';for(let i=0;i<4;i++){c.beginPath();c.arc(-66+i*4,-140+i*7,5,0,TAU);c.fill()}}
  const p=HAIR[L.hair];c.fillStyle=h[0];c.fill(p);c.save();c.clip(p);c.fillStyle=lin(c,0,-150,0,-66,[0,h[1]+'00'],[1,h[1]]);c.fillRect(-140,-150,240,320);c.fillStyle=h[2];for(const q of['M-62 -154C-42 -180 -8 -186 16 -180C-12 -176 -38 -164 -58 -142Z','M24 -180C42 -172 52 -160 56 -146C46 -158 36 -166 22 -170Z','M-78 -90C-84 -30 -92 30 -90 100C-80 40 -74 -20 -68 -84Z','M-46 -90C-48 -30 -56 40 -54 90C-44 40 -40 -20 -38 -82Z'])c.fill(P(q));c.strokeStyle=h[1];c.lineWidth=2;for(const q of['M10 -184C-20 -170 -44 -140 -48 -96','M24 -180C4 -164 -14 -140 -18 -104','M34 -174C28 -156 22 -144 22 -122'])c.stroke(P(q));c.restore();
  if(L.hair!='acak'){c.fillStyle=lin(c,0,-150,0,-66,[0,h[0]],[1,h[1]]);c.fill(P('M-8 -146L10 -92L21 -114L29 -88L39 -112L47 -92L54 -110L61 -100L60 -146Z'));}
  if(L.pita){c.fillStyle=L.pita;c.fill(P('M-70 -140C-84 -170 -104 -160 -100 -138C-104 -118 -84 -110 -70 -134C-62 -108 -44 -116 -48 -134C-44 -154 -60 -164 -70 -140Z'))}}
 if(L.hat=='iket'){head(c,{kind:'boy',wind:w});return}
 if(L.hat){const k=L.hatCol,p=HATS[L.hat];c.fillStyle=k[0];c.fill(p);c.save();c.clip(p);c.fillStyle=k[1];
  if(L.hat=='hijab'){c.fill(P('M-120 -80C-70 -40 -30 -60 10 -70L34 -28C10 -10 -20 -20 -50 0L-100 80H-120Z'));c.fillStyle=k[2];c.fill(P('M40 -168C10 -190 -40 -186 -66 -150C-40 -172 0 -178 34 -158Z'));c.strokeStyle=k[1];c.lineWidth=3;for(const q of['M30 -30C0 -6 -40 0 -76 -8','M34 -22C10 14 -30 26 -80 20','M44 -4C24 34 -10 48 -50 52'])c.stroke(P(q))}
  else{c.fill(P('M-110 -128C-50 -112 0 -122 70 -128V-40H-110Z'));c.fillStyle=k[2];c.fill(P('M-50 -172C-20 -196 20 -192 40 -172C10 -184 -20 -180 -44 -160Z'))}c.restore();
  if(L.hat=='topi'){c.fillStyle=k[1];c.fill(P('M44 -140C82 -142 108 -134 118 -120C92 -124 66 -124 42 -124Z'))}
  if(L.hat=='helm'){c.fillStyle='rgba(150,215,235,.4)';c.fill(P('M58 -150C76 -138 90 -112 88 -84C84 -70 74 -62 62 -60L18 -106Z'));c.strokeStyle='rgba(230,250,255,.8)';c.lineWidth=2.4;c.stroke(P('M60 -148C78 -136 90 -112 88 -86'));c.strokeStyle='#15131c';c.lineWidth=5;c.stroke(P('M-20 -50C-6 -34 10 -28 28 -32'))}}}
function lengan(c,sx,sy,hx,hy,bend,o){if(!o.short){arm(c,sx,sy,hx,hy,bend,o);return}const keep=c.strokeStyle;// bare forearm: long black arm, short sleeve on top
 const A=92,B=88;let dx=hx-sx,dy=hy-sy,d=Math.hypot(dx,dy),m=(A+B)*.995;if(d>m){dx*=m/d;dy*=m/d;hx=sx+dx;hy=sy+dy;d=m}const a=Math.atan2(dy,dx),q=Math.acos(cl((A*A+d*d-B*B)/(2*A*d),-1,1))*bend,ua=a+q,ex=sx+Math.cos(ua)*A,ey=sy+Math.sin(ua)*A;
 c.strokeStyle=SK;c.lineCap=c.lineJoin='round';c.lineWidth=17;c.beginPath();c.moveTo(sx,sy);c.lineTo(ex,ey);c.lineTo(hx,hy);c.stroke();hand(c,hx,hy,Math.atan2(hy-ey,hx-ex)+(o.ha||0),o.pose,1);
 c.save();c.translate(sx,sy);c.rotate(ua);const p=P('M-8 -25C20 -27 44 -25 60 -24L62 24C44 25 20 26 -8 25C-28 18 -28 -18 -8 -25Z');c.fillStyle=o.col;c.fill(p);c.save();c.clip(p);c.fillStyle=o.dk;c.fillRect(-40,Math.cos(ua)>0?9:-30,120,Math.cos(ua)>0?30:20);c.restore();c.strokeStyle=o.tr;c.lineWidth=3.4;c.beginPath();c.moveTo(59,-23);c.lineTo(61,23);c.stroke();c.strokeStyle='rgba(8,8,20,.45)';c.lineWidth=1.3;c.stroke(p);c.restore()}
function orang(c,o){const L=typeof o.look=='string'?LOOKS[o.look]:(o.look||LOOKS.hoodie),T=L.top,Bt=L.bottom;c.save();c.translate(o.x,o.y);c.scale((o.flip?-1:1)*(o.s||1),o.s||1);
 const ph=o.ph||0,am=o.am||0,w=o.wind||0,bob=-Math.abs(Math.sin(ph))*9*am;const F=[ph,ph+Math.PI].map(p=>({x:Math.sin(p)*66*am,y:-Math.max(0,Math.cos(p))*24*am,r:-Math.sin(p)*.35*am}));if(!am){F[0].x=16;F[1].x=-20}
 const pants=Bt.type=='celana'||Bt.type=='pendek';
 const leg=(f,back)=>{const hx=back?-16:14,hy=-262+bob,fx=f.x,fy=-20+f.y,dx=fx-hx,dy=fy-hy,d=Math.min(244.6,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),q=Math.acos(cl(d/245,-1,1)),kx=hx+Math.cos(a-q)*122.5,ky=hy+Math.sin(a-q)*122.5;c.strokeStyle=SK;c.lineCap=c.lineJoin='round';c.lineWidth=20;c.beginPath();c.moveTo(hx,hy);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke();
  c.save();c.translate(f.x,f.y);c.rotate(f.r);if(L.shoe=='sendal'){c.fillStyle=SK;c.fill(P('M-15 -20C-18 -6 -16 -3 -10 -3H34C38 -9 26 -14 10 -20Z'));c.fillStyle='#7a4523';c.fillRect(-16,-4,52,5);c.strokeStyle='#b8282f';c.lineWidth=3;c.beginPath();c.moveTo(4,-17);c.lineTo(16,-4);c.stroke()}else{const sn=L.shoe=='sneaker';c.fillStyle=L.shoeCol||'#17141d';c.fill(P('M-17 -26C-21 -10 -20 -4 -16 -2H36C42 -10 34 -17 18 -20C8 -24 4 -28 -2 -28Z'));if(sn){c.fillStyle='#f4efe2';c.fillRect(-19,-4,57,6);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;for(let i=0;i<3;i++){c.beginPath();c.moveTo(4+i*6,-24+i*2);c.lineTo(9+i*6,-17+i*1.5);c.stroke()}}else{c.fillStyle='#3a3444';c.fill(P('M0 -20C14 -18 26 -14 32 -8C22 -11 10 -13 0 -14Z'))}}c.restore();
  if(pants){const sh=Bt.type=='pendek',ex=sh?lerp(kx,fx,.12):lerp(kx,fx,.93),ey=sh?lerp(ky,fy,.12):lerp(ky,fy,.93);const pr=(x0,y0,w0,x1,y1,w1)=>{const an=Math.atan2(y1-y0,x1-x0),sx=Math.sin(an),cx=Math.cos(an);c.beginPath();c.moveTo(x0+sx*w0,y0-cx*w0);c.lineTo(x1+sx*w1,y1-cx*w1);c.lineTo(x1-sx*w1,y1+cx*w1);c.lineTo(x0-sx*w0,y0+cx*w0);c.fill()};c.fillStyle=back?Bt.dk:Bt.col;pr(hx,hy,34,kx,ky,25);c.beginPath();c.arc(kx,ky,25,0,TAU);c.fill();pr(kx,ky,25,ex,ey,sh?27:20);if(!back){c.strokeStyle=Bt.dk;c.lineWidth=5;c.beginPath();c.moveTo(hx-22,hy);c.lineTo(kx-17,ky);if(!sh)c.lineTo(ex-13,ey);c.stroke()}}};
 leg(F[1],1);leg(F[0],0);c.translate(0,bob);c.rotate(o.lean||0);
 const ao={col:T.col,dk:T.dk,short:T.short,tr:T.trim||T.dk,str:T.pat=='garis'?PATC.garis:null};
 if(o.h2)lengan(c,14,-412,o.h2[0],o.h2[1],o.b2??1,{...ao,col:T.dk,pose:o.p2||'open',ha:o.a2});if(o.hold2)o.hold2(c);
 if(L.bag){c.fillStyle=L.bag;const b=P('M-56 -430C-104 -436 -122 -404 -120 -350C-120 -300 -114 -276 -100 -270H-52Z');c.fill(b);c.save();c.clip(b);c.fillStyle='rgba(10,4,20,.4)';c.fill(P('M-130 -440H-100C-104 -380 -96 -320 -84 -260H-130Z'));c.fillStyle='rgba(255,255,255,.16)';c.fillRect(-112,-338,60,5);c.restore()}
 const skirt=(top,hem,col,dk,pat)=>{const fx=Math.max(F[0].x,F[1].x)*.85+42,bx=Math.min(F[0].x,F[1].x)*.85-44-w*10,p=new Path2D();p.moveTo(-62,top);p.bezierCurveTo(-66,(top+hem)/2,bx-4,hem-70,bx,hem);p.quadraticCurveTo((bx+fx)/2,hem+14,fx,hem);p.bezierCurveTo(fx+4,hem-70,60,(top+hem)/2,56,top);p.closePath();c.fillStyle=col;c.fill(p);c.save();c.clip(p);if(pat)pattern(c,pat,PATC[pat],-120,top,130,hem+16);c.globalAlpha=.6;c.fillStyle=dk;c.beginPath();c.moveTo(-80,top);c.lineTo(-20,top);c.quadraticCurveTo(-28,(top+hem)/2,(bx+fx)/2-10,hem+20);c.lineTo(bx-30,hem+20);c.fill();c.globalAlpha=.35;c.beginPath();c.moveTo(4,top);c.quadraticCurveTo(22,(top+hem)/2,34,hem+20);c.lineTo(14,hem+20);c.quadraticCurveTo(10,(top+hem)/2,-8,top);c.fill();c.restore();return[bx,fx]};
 const trimHem=(b,h,col)=>{c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(b[0],h-1);c.quadraticCurveTo((b[0]+b[1])/2,h+13,b[1],h-1);c.stroke()};
 if(Bt.type=='sarung')trimHem(skirt(-272,-62,Bt.col,Bt.dk,'kotak'),-62,'#e9a94a');if(Bt.type=='rok')trimHem(skirt(-272,Bt.hem??-90,Bt.col,Bt.dk,Bt.pat),Bt.hem??-90,'rgba(255,255,255,.18)');
 const long=T.type=='kebaya'?-206:T.type=='hoodie'||T.type=='jaket'?-232:-240;if(T.type=='dress'){trimHem(skirt(-300,L.hem??-110,T.col,T.dk,T.pat),L.hem??-110,T.trim)}
 const y1=T.type=='dress'?-292:long,wd=T.type=='hoodie'||T.type=='jaket'?6:0;const sh=P(`M-30 -448C-${56+wd} -440 -${68+wd} -414 -${66+wd} -372C-${65+wd} -330 -62 -290 -${T.type=='dress'?62:70} ${y1}C-30 ${y1+10} 26 ${y1+10} ${T.type=='dress'?56:64} ${y1-2}C${58+wd} -290 ${60+wd} -330 ${54+wd} -374C${50+wd} -414 38 -440 20 -448Z`);
 c.fillStyle=T.col;c.fill(sh);c.save();c.clip(sh);if(T.pat)pattern(c,T.pat,PATC[T.pat],-90,-450,90,y1+14);if(T.stripe){c.fillStyle=T.stripe;c.fill(P('M-90 -372C-30 -356 30 -356 90 -372V-334C30 -318 -30 -318 -90 -334Z'))}
 c.globalAlpha=.8;c.fillStyle=T.lt;c.fill(P('M22 -448C46 -430 56 -390 54 -340L42 -330C46 -380 34 -420 14 -446Z'));c.fillStyle=T.dk;c.fill(P(`M-90 -450H-22C-34 -400 -16 -320 -26 ${y1+12}H-100Z`));c.globalAlpha=1;
 c.strokeStyle=T.trim||T.dk;if(['kemeja','jaket','kebaya'].includes(T.type)){c.lineWidth=T.type=='jaket'?4:3;c.beginPath();c.moveTo(18,-446);c.quadraticCurveTo(38,-350,36,y1+8);c.stroke();if(T.type=='kemeja'){c.fillStyle=T.trim;for(let i=0;i<5;i++){c.beginPath();c.arc(27+i*2.2,-412+i*38,2.8,0,TAU);c.fill()}}}
 if(T.type=='jaket'){c.fillStyle=T.trim;c.fill(P('M-90 -352C-30 -338 30 -338 90 -352V-336C30 -322 -30 -322 -90 -336Z'))}
 if(T.type=='hoodie'){c.fillStyle=T.dk;c.globalAlpha=.7;c.fill(P('M-6 -312L52 -318L60 -262L-12 -258Z'));c.globalAlpha=1}
 if(T.badge){c.fillStyle='#d9a63a';c.fill(P('M2 -384H20V-366L11 -358L2 -366Z'))}
 if(T.belt){c.fillStyle=T.belt;c.fillRect(-90,y1-16,190,20);c.fillStyle='#d9a63a';c.fillRect(26,y1-14,16,14)}c.restore();
 if(T.type!='dress'){c.strokeStyle=T.trim||T.dk;c.lineWidth=2.6;c.beginPath();c.moveTo(-70,y1-1);c.quadraticCurveTo(0,y1+13,64,y1-3);c.stroke()}
 if(L.bag){c.strokeStyle=L.bag;c.lineWidth=11;c.stroke(P('M-28 -444C4 -420 6 -370 -44 -318'))}
 c.save();c.translate(-4,-446);c.rotate(o.head||0);if(T.type=='hoodie'){c.fillStyle=T.dk;c.fill(P('M20 -14C-10 -2 -40 -10 -48 -40C-74 -38 -84 -8 -64 20C-30 34 10 28 30 8Z'))}kepala(c,L,w);c.restore();
 if(L.hat!='hijab'){if(T.type=='hoodie'){c.fillStyle=T.col;c.fill(P('M-62 -438C-70 -462 -60 -474 -46 -478C-34 -456 4 -450 26 -466C38 -452 34 -436 22 -428C-6 -416 -44 -420 -62 -438Z'));c.strokeStyle=T.trim;c.lineWidth=3;c.stroke(P('M16 -436C20 -410 18 -396 22 -380M28 -440C32 -416 32 -402 34 -390'))}
  else if(T.type=='kaos'||T.type=='dress'){c.strokeStyle=T.trim;c.lineWidth=7;c.stroke(P('M-28 -448C-12 -436 8 -436 20 -447'))}
  else{c.fillStyle=T.type=='jaket'?T.dk:T.lt;c.fill(P('M-36 -444C-32 -458 -28 -464 -26 -466C-10 -454 8 -454 20 -462L34 -428L18 -436C0 -428 -20 -430 -36 -444Z'));c.strokeStyle='rgba(8,8,20,.35)';c.lineWidth=1.4;c.stroke(P('M-36 -444C-20 -430 0 -428 18 -436L34 -428'))}}
 if(T.tie&&L.hat!='hijab'){c.fillStyle=T.tie;c.fill(P('M20 -440L32 -438L34 -424L46 -330L36 -314L26 -330L24 -424Z'))}
 if(L.lanyard){c.strokeStyle=L.lanyard;c.lineWidth=3;c.stroke(P('M-20 -448C0 -400 20 -370 28 -344M20 -448C30 -410 32 -370 30 -344'));c.fillStyle='#f4efe2';c.fillRect(18,-346,24,32);c.fillStyle='#8fa4bd';c.fillRect(22,-340,10,12)}
 if(o.hold)o.hold(c);if(o.h1)lengan(c,-18,-408,o.h1[0],o.h1[1],o.b1??1,{...ao,pose:o.p1||'open',ha:o.a1});c.restore()}
// modern light sources for the hand
function hp(c,x,y,a=0){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#14131c';c.fillRect(-10,-20,20,38);c.fillStyle='#cfeaff';c.fillRect(-7,-17,14,30);c.restore()}
function senter(c,x,y,a=0){c.save();c.translate(x,y);c.rotate(a);c.fillStyle='#2c2f3a';c.fillRect(-14,-7,36,14);c.fill(P('M20 -11H34V11H20Z'));c.fillStyle='#fff6cf';c.fillRect(33,-9,4,18);c.restore()}
function sorot(c,x,y,a,L=620,w=.2,al=.4){c.save();c.globalCompositeOperation='screen';c.translate(x,y);c.rotate(a);c.fillStyle=lin(c,0,0,L,0,[0,`rgba(255,244,200,${al})`],[1,'rgba(255,240,190,0)']);c.beginPath();c.moveTo(0,-7);c.lineTo(L,-L*w);c.lineTo(L,L*w);c.lineTo(0,7);c.fill();c.restore()}
