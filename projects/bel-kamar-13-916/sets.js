const S={};
function leafBlob(c,x,y,r,n,col,R){c.fillStyle=col;for(let i=0;i<n;i++){const a=R()*TAU,d=Math.sqrt(R())*r,s=r*(.09+R()*.1);c.save();c.translate(x+Math.cos(a)*d*1.3,y+Math.sin(a)*d*.75);c.rotate(R()*TAU);c.beginPath();c.ellipse(0,0,s*1.7,s*.62,0,0,TAU);c.fill();c.restore()}}
function banana(c,x,y,L,ang,col,rib){c.save();c.translate(x,y);c.rotate(ang);const w=L*.16;c.fillStyle=col;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(L*.2,-w*1.3,L*.7,-w*1.2,L,L*.16);
 const n=9;for(let i=n;i>0;i--){const u=i/n;const bx=L*u,by=w*1.25*Math.sin(Math.PI*Math.min(1,u*.92))+L*.12*u*u;c.lineTo(bx,by);c.lineTo(bx-L*.018,by-w*.55)}c.closePath();c.fill();c.strokeStyle=rib;c.lineWidth=Math.max(1.5,L*.008);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(L*.5,-w*.2,L,L*.16);c.stroke();
 c.lineWidth=Math.max(.8,L*.003);c.globalAlpha=.4;for(let i=1;i<13;i++){const u=i/13;c.beginPath();c.moveTo(L*u,-w*.12*Math.sin(u*3)+L*.12*u*u);c.lineTo(L*(u+.06),-w*.7*Math.sin(u*3)+L*.1*u);c.stroke()}c.restore()}
function palm(c,x,y,h,col,R){c.strokeStyle=col;c.fillStyle=col;c.lineCap='round';c.lineWidth=h*.035;const tx=x+h*.12;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-h*.03,y-h*.5,tx,y-h);c.stroke();for(let i=0;i<9;i++){const a=-Math.PI*(.02+i/8*.98)+R()*.1,L=h*(.38+R()*.1);const ex=tx+Math.cos(a)*L,ey=y-h+Math.sin(a)*L*.6+L*.28;c.lineWidth=h*.008;const mx=tx+Math.cos(a)*L*.6,my=y-h+Math.sin(a)*L*.75;c.beginPath();c.moveTo(tx,y-h);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();for(let k=2;k<12;k++){const u=k/12,qx=(1-u)**2*tx+2*u*(1-u)*mx+u*u*ex,qy=(1-u)**2*(y-h)+2*u*(1-u)*my+u*u*ey;c.beginPath();c.moveTo(qx,qy);c.lineTo(qx+Math.cos(a)*L*.08,qy+L*.2);c.lineTo(qx+Math.cos(a)*L*.05+h*.012,qy);c.fill()}}}
function cloud(c,x,y,w,h,col,a,R){c.save();c.globalAlpha=a;c.filter=`blur(${h*.12}px)`;c.fillStyle=col;c.beginPath();for(let i=0;i<9;i++){const u=i/8;c.ellipse(x+(u-.5)*w,y+R()*h*.3-Math.sin(u*Math.PI)*h*.3,w*.12,h*(.18+.3*Math.sin(u*Math.PI)*R()),0,0,TAU);c.closePath()}c.fill();c.restore()}
function sky(dawn){const o=mk(1600,900),c=g2(o),R=rng(3);
 c.fillStyle=dawn?lin(c,0,0,0,640,[0,'#37476b'],[.4,'#806a86'],[.72,'#e29a72'],[1,'#ffd79a']):lin(c,0,0,0,640,[0,'#0a1230'],[.4,'#143350'],[.75,'#25697c'],[1,'#58b4b4']);c.fillRect(0,0,1600,900);
 for(let i=0;i<13;i++)cloud(c,R()*1600,40+i*30+R()*30,400+R()*400,70+R()*60,dawn?['#5a5878','#f0a585','#8d7393'][i%3]:['#0b1534','#3a4a80','#1c4060'][i%3],.55,R);
 glow(c,980,560,520,dawn?'255,210,140':'120,225,215',dawn?.8:.55);
 // volcano
 const M=(col,p)=>{c.fillStyle=col;c.fill(P(p))};
 M(dawn?lin(c,0,330,0,620,[0,'#6b6488'],[1,'#d79a86']):lin(c,0,330,0,620,[0,'#1c4663'],[1,'#3f8f99']),'M560 640C760 590 900 430 975 352C990 344 1000 356 1016 350C1034 344 1040 350 1052 362C1130 470 1270 590 1500 640Z');
 M(dawn?'rgba(255,200,150,.35)':'rgba(130,215,215,.2)','M1016 350C1034 344 1040 350 1052 362C1130 470 1270 590 1500 640L1210 640C1120 560 1050 450 1016 350Z');
 M(dawn?lin(c,0,480,0,660,[0,'#7a6d86'],[1,'#c99585']):lin(c,0,480,0,660,[0,'#174257'],[1,'#2f7a84']),'M0 520C140 470 260 520 380 560C520 600 700 560 860 600C1080 640 1300 560 1600 540V700H0Z');
 for(let i=0;i<7;i++)cloud(c,R()*1600,545+R()*50,500,40,dawn?'#ffe2bd':'#8fd6d2',.3,R);
 c.fillStyle=dawn?'#6d6a6a':'#123c49';for(let i=0;i<120;i++){c.beginPath();c.arc(i*14,628-R()*18,14+R()*16,0,TAU);c.fill()}
 for(const x of [90,170,430,1290,1400])palm(c,x,640,110+R()*70,dawn?'#5a5a62':'#0f3441',R);
 c.fillStyle=dawn?lin(c,0,630,0,900,[0,'#b59a6e'],[1,'#4b5a42']):lin(c,0,630,0,900,[0,'#2b7678'],[.35,'#164a50'],[1,'#0a2028']);c.fillRect(0,630,1600,270);
 c.lineWidth=2;for(let i=0;i<260;i++){const y=640+R()*R()*240;c.strokeStyle=dawn?'rgba(255,225,160,.22)':'rgba(120,215,200,.16)';const x=R()*1600;c.beginPath();c.moveTo(x,y);c.lineTo(x+20+R()*80,y);c.stroke()}
 paint(c,1600,900,.45);return o}
function nisan(c,x,y,s,k,R){c.save();c.translate(x,y);c.scale(s,s);c.rotate((R()-.5)*.16);
 const p=k%3==0?P('M-26 4V-70C-26 -84 -18 -88 -12 -92C-8 -104 8 -104 12 -92C18 -88 26 -84 26 -70V4Z'):k%3==1?P('M-20 4L-24 -78C-14 -88 -8 -88 0 -108C8 -88 14 -88 24 -78L20 4Z'):P('M-13 4V-52L-19 -60V-80L0 -98L19 -80V-60L13 -52V4Z');
 c.fillStyle='rgba(3,10,18,.5)';c.beginPath();c.ellipse(14,4,58,10,0,0,TAU);c.fill();
 c.fillStyle=lin(c,-26,0,26,0,[0,'#16343f'],[.6,'#2b5b65'],[1,'#5d9a9c']);c.fill(p);c.save();c.clip(p);c.fillStyle='rgba(6,20,30,.55)';c.fillRect(-40,-110,34,120);c.fillStyle='rgba(60,110,70,.6)';for(let i=0;i<9;i++){c.beginPath();c.arc(-26+R()*52,-6+R()*10,9,0,TAU);c.fill()}
 c.strokeStyle='rgba(8,25,34,.7)';c.lineWidth=2;c.beginPath();c.arc(2,-56,9,0,TAU);c.moveTo(-8,-36);c.lineTo(12,-36);c.moveTo(-8,-28);c.lineTo(12,-28);c.stroke();c.restore();
 c.strokeStyle='rgba(160,230,225,.55)';c.lineWidth=1.6;c.stroke(p);c.restore()}
function kamboja(c,x,y,s,R){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#081620';c.lineCap='round';const br=(x,y,a,L,w,d)=>{const ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a+.35)*L*.5,y+Math.sin(a+.35)*L*.5,ex,ey);c.stroke();
  if(d==0){for(let i=0;i<9;i++){c.save();c.translate(ex,ey);c.rotate(a+(i-4)*.42+R()*.2);c.fillStyle=['#0c2a33','#103841','#184d52'][i%3];c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(24,-15,58,0);c.quadraticCurveTo(24,15,0,0);c.fill();c.restore()}
   if(R()>.35){for(let f=0;f<3;f++){const fx=ex+R()*26-13,fy=ey-8+R()*16;for(let i=0;i<5;i++){c.fillStyle='#e9e3cf';c.beginPath();c.ellipse(fx+Math.cos(i*TAU/5)*5,fy+Math.sin(i*TAU/5)*5,5,3,i*TAU/5,0,TAU);c.fill()}c.fillStyle='#eab24e';c.beginPath();c.arc(fx,fy,2.4,0,TAU);c.fill()}}return}
  br(ex,ey,a-.45-R()*.25,L*.74,w*.64,d-1);br(ex,ey,a+.4+R()*.3,L*.72,w*.62,d-1)};br(0,0,-1.62,130,34,4);c.strokeStyle='rgba(110,190,190,.35)';c.lineWidth=3;c.beginPath();c.moveTo(13,-6);c.quadraticCurveTo(26,-70,4,-126);c.stroke();c.restore()}
function graves(){const w=3200,o=mk(w,900),c=g2(o),R=rng(12);
 for(let i=0;i<26;i++)nisan(c,60+i*124+R()*50,668+R()*26,.55+R()*.15,i,R);
 [260,1230,2150,2950].forEach((x,i)=>kamboja(c,x,722,1+R()*.25,R));
 for(let i=0;i<17;i++)nisan(c,120+i*188+R()*70,738+R()*20,.95+R()*.3,i+1,R);
 // path
 c.fillStyle=lin(c,0,745,0,900,[0,'rgba(18,52,58,0)'],[.12,'#143c44'],[.4,'#17343e'],[1,'#07131c']);c.fillRect(0,745,w,155);
 for(let i=0;i<30;i++){const x=R()*w,y=795+R()*85,a=60+R()*120;c.fillStyle=lin(c,0,y-10,0,y+12,[0,'#4d9fa3'],[1,'#184750']);c.globalAlpha=.6;c.beginPath();c.ellipse(x,y,a,a*.08,0,0,TAU);c.fill()}c.globalAlpha=1;
 for(let i=0;i<900;i++){const x=R()*w,y=762+R()*12,h=8+R()*24;c.strokeStyle=['#0d2c33','#1d5a58','#2d7a70'][i%3];c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+2,y-h*.6,x+R()*14-7,y-h);c.stroke()}
 paint(c,w,900,.45);return o}
function fore(grass){const w=3200,o=mk(w,900),c=g2(o),R=rng(44);for(const x of [-60,900,1850,2700]){banana(c,x,-150,520,.55,'#04101a','#12323c');banana(c,x+260,-190,460,1.5,'#050f18','#12323c');banana(c,x+120,-190,520,1.05,'#061722','#1b4650')}
 if(grass)for(const x of [500,1500,2400]){for(let i=0;i<14;i++){c.fillStyle='#030b13';c.save();c.translate(x+i*18,920);c.rotate((i-7)*.09);c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-6,-80,0,-130-R()*50);c.quadraticCurveTo(8,-70,8,0);c.fill();c.restore()}}return o}
function wood(c,x,y,w,h,vert,b,R){c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.fillStyle=b;c.fillRect(x,y,w,h);for(let i=0;i<(vert?w:h)/3;i++){c.strokeStyle=R()>.5?'rgba(0,0,0,.28)':'rgba(255,190,110,.12)';c.lineWidth=1+R()*1.5;c.beginPath();if(vert){const a=x+R()*w;c.moveTo(a,y);c.bezierCurveTo(a+4,y+h*.3,a-5,y+h*.6,a+2,y+h)}else{const a=y+R()*h;c.moveTo(x,a);c.bezierCurveTo(x+w*.3,a+4,x+w*.6,a-4,x+w,a+1)}c.stroke()}
 c.fillStyle='rgba(255,200,130,.3)';if(vert)c.fillRect(x,y,2.5,h);else c.fillRect(x,y,w,2.5);c.fillStyle='rgba(0,0,0,.4)';if(vert)c.fillRect(x+w-5,y,5,h);else c.fillRect(x,y+h-5,w,5);c.restore()}
function weave(c,x0,y0,x1,y1,R){c.fillStyle='#7a4a1e';c.fillRect(x0,y0,x1-x0,y1-y0);const q=30;for(let y=y0,j=0;y<y1;y+=q,j++)for(let x=x0,i=0;x<x1;x+=q,i++){const v=(i+j)%2;for(let k=0;k<3;k++){const a=R();c.fillStyle=v?(a>.5?'#cf9348':'#c4873e'):(a>.5?'#b87a36':'#ad7030');if(v)c.fillRect(x-3,y+k*10+.6,q+6,8.8);else c.fillRect(x+k*10+.6,y-3,8.8,q+6);c.fillStyle='rgba(255,215,150,.16)';if(v)c.fillRect(x-3,y+k*10+.6,q+6,2);else c.fillRect(x+k*10+.6,y-3,2,q+6)}c.fillStyle='rgba(50,20,6,.2)';if(v){c.fillRect(x-3,y,4,q);c.fillRect(x+q-1,y,4,q)}else{c.fillRect(x,y-3,q,4);c.fillRect(x,y+q-1,q,4)}}}
function shade(c,lx,ly,r,cold){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';const t=mk(1600,900),d=g2(t);d.fillStyle=rad(d,lx,ly,r,...(cold?[[0,'#b9a08a'],[.3,'#75604e'],[.7,'#2b2934'],[1,'#11131f']]:[[0,'#fff0c4'],[.25,'#f6b866'],[.55,'#8b5030'],[.8,'#35222a'],[1,'#120e1a']]));d.fillRect(0,0,1600,900);d.globalCompositeOperation='destination-in';d.drawImage(c.canvas,0,0);c.drawImage(t,0,0);c.restore()}
function doorLeaf(c,x,y,w,h,R){wood(c,x,y,w,h,true,'#8a4c24',R);for(const [a,b] of [[.08,.34],[.42,.5]].map(([p,q])=>[y+h*p,h*q])){c.strokeStyle='rgba(30,10,4,.8)';c.lineWidth=5;c.strokeRect(x+20,a,w-40,b);c.strokeStyle='rgba(255,190,110,.35)';c.lineWidth=1.6;c.strokeRect(x+24,a+4,w-48,b-8);c.save();c.translate(x+w/2,a+b/2);c.strokeStyle='rgba(255,190,110,.4)';c.lineWidth=2;for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.beginPath();c.ellipse(0,-20,8,19,0,0,TAU);c.stroke()}c.restore()}}
function room(){const o=mk(1600,900),c=g2(o),R=rng(8);weave(c,0,0,1600,650,R);wood(c,0,620,1600,130,false,'#7a4523',R);
 c.fillStyle='#1c0f0a';c.fillRect(0,640,1600,120);for(let i=0;i<14;i++)wood(c,i*116,650,113,96,true,'#7f4a26',R);
 c.fillStyle='#3a2219';c.fillRect(0,745,1600,155);for(let i=-14;i<16;i++){c.strokeStyle='rgba(10,4,4,.7)';c.lineWidth=3;c.beginPath();c.moveTo(800+i*70,745);c.lineTo(800+i*190,900);c.stroke()}
 wood(c,0,0,1600,46,false,'#5e3418',R);wood(c,0,62,1600,18,false,'#6b3d1e',R);
 wood(c,556,0,42,750,true,'#6b3d1e',R);wood(c,0,0,50,750,true,'#5a3118',R);wood(c,1510,0,60,750,true,'#5a3118',R);
 // door
 wood(c,150,150,360,600,true,'#4e2b15',R);doorLeaf(c,180,185,148,560,R);doorLeaf(c,332,185,148,560,R);wood(c,170,440,320,34,false,'#a0622f',R);
 // window hole
 c.clearRect(1080,215,330,340);wood(c,1056,190,378,28,false,'#7a4523',R);wood(c,1056,552,378,30,false,'#7a4523',R);wood(c,1056,190,26,390,true,'#7a4523',R);wood(c,1408,190,26,390,true,'#7a4523',R);
 c.strokeStyle='#4b2a18';c.lineWidth=7;c.strokeRect(1082,218,326,66);c.lineWidth=5;for(let i=0;i<6;i++){const x=1109+i*54;c.beginPath();c.moveTo(x-27,220);c.lineTo(x+27,284);c.moveTo(x+27,220);c.lineTo(x-27,284);c.stroke();c.strokeRect(x-11,241,22,22)}
 for(let i=0;i<7;i++)wood(c,1112+i*42,284,13,270,true,'#5d3419',R);
 shade(c,800,430,900);
 // table
 const T=mk(1600,900),d=g2(T);wood(d,900,612,560,22,false,'#f0a04c',R);wood(d,920,634,520,30,false,'#b4692e',R);for(const x of [930,1405])wood(d,x,660,26,150,true,'#6f3d1c',R);shade(d,1000,560,760);c.drawImage(T,0,0);
 paint(c,1600,900,.4);return o}
function porch(){const o=mk(1600,900),c=g2(o),R=rng(18);weave(c,0,0,1600,650,R);c.fillStyle='#1c0f0a';c.fillRect(0,630,1600,140);for(let i=0;i<14;i++)wood(c,i*116,640,113,126,true,'#7f4a26',R);wood(c,0,40,1600,24,false,'#6b3d1e',R);
 c.fillStyle='#33211d';c.fillRect(0,765,1600,135);for(let i=-14;i<16;i++){c.strokeStyle='rgba(8,4,8,.8)';c.lineWidth=3;c.beginPath();c.moveTo(800+i*70,765);c.lineTo(800+i*190,900);c.stroke()}
 c.clearRect(610,120,380,640);wood(c,575,85,450,38,false,'#7a4523',R);wood(c,575,85,38,680,true,'#7a4523',R);wood(c,987,85,38,680,true,'#7a4523',R);
 shade(c,430,470,900);
 // open leaves
 c.save();c.transform(1,-.12,0,1,0,0);c.restore();
 const L=mk(1600,900),d=g2(L);d.save();d.setTransform(.62,.1,0,1,505,50);doorLeaf(d,0,90,170,640,R);d.restore();d.save();d.setTransform(.62,-.1,0,1,990,68);doorLeaf(d,0,90,170,640,R);d.restore();shade(d,430,470,760);c.drawImage(L,0,0);
 paint(c,1600,900,.4);return o}
function wallClose(){const o=mk(1600,900),c=g2(o),R=rng(28);c.save();c.scale(1.7,1.7);weave(c,0,0,950,540,R);c.restore();shade(c,560,420,1050);c.save();c.filter='blur(3px)';c.drawImage(o,0,0);c.restore();paint(c,1600,900,.5);return o}
S.sky=sky(0);S.dawn=sky(1);S.graves=graves();S.fore=fore(1);S.leaf=fore(0);S.room=room();S.porch=porch();S.wall=wallClose();
S.house=(()=>{const o=mk(1600,900),c=g2(o),R=rng(77);c.save();c.beginPath();c.rect(250,330,560,350);c.clip();c.save();c.scale(1,1);weave(c,250,330,810,560,R);c.restore();for(let i=0;i<6;i++)wood(c,250+i*95,560,93,120,true,'#7f4a26',R);c.restore();wood(c,240,320,24,360,true,'#5a3118',R);wood(c,796,320,24,360,true,'#5a3118',R);wood(c,512,330,18,350,true,'#5a3118',R);
 const m=mk(1600,900),d=g2(m);d.fillStyle='#274a63';d.fillRect(0,0,1600,900);d.globalCompositeOperation='destination-in';d.drawImage(o,0,0);c.globalCompositeOperation='multiply';c.drawImage(m,0,0);c.globalCompositeOperation='source-over';
 c.fillStyle='#ffc759';c.fillRect(600,410,120,100);c.fillStyle=rad(c,660,470,90,[0,'#fff1b0'],[1,'rgba(255,160,50,.4)']);c.fillRect(600,410,120,100);for(let i=0;i<6;i++){c.fillStyle='#2a1512';c.fillRect(610+i*20,410,6,100)}c.strokeStyle='#1c1014';c.lineWidth=9;c.strokeRect(597,407,126,106);
 c.fillStyle='#1a2b3b';c.fillRect(340,400,120,280);c.strokeStyle='#0a141f';c.lineWidth=8;c.strokeRect(340,400,120,284);c.beginPath();c.moveTo(400,400);c.lineTo(400,680);c.stroke();
 c.fillStyle=lin(c,0,140,0,345,[0,'#2b5468'],[1,'#122938']);const p=P('M170 348C260 320 330 220 360 150H700C730 220 800 320 890 348Z');c.fill(p);c.save();c.clip(p);c.strokeStyle='rgba(6,18,28,.65)';c.lineWidth=2;for(let j=0;j<14;j++)for(let i=0;i<48;i++){c.beginPath();c.arc(165+i*16+(j%2)*8,150+j*15,8,0,Math.PI);c.stroke()}c.restore();c.fillStyle='#0b1c28';c.fillRect(345,140,370,14);c.fillRect(165,342,730,12);paint(c,1600,900,.4);return o})();
