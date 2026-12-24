// BEL KAMAR 13 — cerita baru, tes skill v3 (hair/gesture/parallax), vertikal 9:16.
// Tokoh beda proporsi badan, rambut, potongan pakaian, aksesori, postur/gestur.
const BIMA={...LOOKS.satpam,hair:'cepak',hairCol:'pekat',
 top:{...LOOKS.satpam.top,col:'#e3dcc8',dk:'#a3987c',lt:'#f7f1de',trim:'#1f2c52'}};
const SARI={...LOOKS.perawat,hair:'cepol',hairCol:'cokelat',pita:'#d9483b',
 top:{...LOOKS.perawat.top,col:'#8fd8cc',dk:'#4a969a',lt:'#c2f2e6'}};
const DARMA={...LOOKS.batik,hair:'botak',hairCol:'abu',hat:'peci',
 top:{...LOOKS.batik.top,col:'#7a4a26',dk:'#462812',lt:'#a8703a'}};
const BADAN={bima:[1.14,1.02],sari:[.88,.96],darma:[.96,.86]};
let perfNow=0;
const bay=(x,y,w,a=.5)=>{X.fillStyle=`rgba(2,10,12,${a})`;X.beginPath();X.ellipse(x,y,w,w*.13,0,0,TAU);X.fill()};
function fig(look,x,y,s,o={},body=[1,1],tint='#c4dccb',rim='#e8fff2'){
 X.save();X.translate(x,y);X.scale(body[0],body[1]);X.translate(-x,-y);
 lit(X,c=>orang(c,{look,x,y,s,wind:wob(perfNow*.001+x)*.2,...o}),
  {tint:typeof tint=='function'?tint:()=>tint,rim,rx:2.4,ry:2,ra:.75});
 X.restore()}
const mata=(x,y,s,a=1)=>{if(a<=0)return;glow(X,x-26*s,y,46*s,'255,45,15',.5*a);glow(X,x+26*s,y,46*s,'255,45,15',.5*a)};
const hantu=(x,y,s,o={},a=1)=>lit(X,c=>ngesot(c,{x,y,s,...o}),
 {tint:()=>'#9fc4bc',rim:'#c8f4f6',rx:3,ry:2,ra:.6,a});
const nampan=(c,x,y)=>{c.fillStyle='#c8d4d2';c.fillRect(x-8,y-14,132,10);
 c.fillStyle='#e8f2ee';c.fillRect(x+14,y-42,34,28);c.fillStyle='#d9483b';c.fillRect(x+62,y-36,20,22);
 c.fillStyle='#7fb8c9';c.fillRect(x+92,y-30,14,16)};
const tongkat=(c,x,y)=>{c.strokeStyle='#5a3a1c';c.lineWidth=9;c.lineCap='round';
 c.beginPath();c.moveTo(x+16,y+6);c.lineTo(x+44,y+318);c.stroke();
 c.strokeStyle='rgba(255,210,140,.5)';c.lineWidth=3;
 c.beginPath();c.moveTo(x+19,y+10);c.lineTo(x+46,y+312);c.stroke()};
// hospital room door with number plate + call bell lamp; open 0..1
function pintu13(x,y,w,h,u,open=0,bel=0){
 X.save();X.translate(x,y);
 X.fillStyle='#2c3a3c';X.fillRect(-w/2-16,-h-16,w+32,h+16);
 const g=lin(X,-w/2,0,w/2,0,[0,'#47625e'],[.5,'#5f7f78'],[1,'#33494a']);
 X.save();X.translate(-w/2,0);X.scale(Math.max(.06,1-open*.94),1);
 X.fillStyle=g;X.fillRect(0,-h,w,h);
 X.strokeStyle='rgba(10,24,26,.65)';X.lineWidth=5;
 X.strokeRect(26,-h+34,w-52,h*.42);X.strokeRect(26,-h*.42,w-52,h*.34);
 X.fillStyle='#101c22';X.fillRect(w*.3,-h+58,w*.4,h*.2);
 X.strokeStyle='rgba(170,220,225,.35)';X.lineWidth=3;
 for(let i=1;i<4;i++){X.beginPath();X.moveTo(w*.3+w*.1*i,-h+58);X.lineTo(w*.3+w*.1*i,-h+58+h*.2);X.stroke()}
 X.fillStyle='#d8c690';X.beginPath();X.arc(w-42,-h*.46,13,0,TAU);X.fill();
 X.fillStyle='#8a743f';X.fillRect(w-42,-h*.46-4,34,8);
 X.restore();
 if(open>0){X.save();X.globalCompositeOperation='screen';
  X.fillStyle=lin(X,-w/2,0,w/2,0,[0,`rgba(150,220,225,${.34*open})`],[1,'rgba(150,220,225,0)']);
  X.beginPath();X.moveTo(-w/2,-h);X.lineTo(w/2,-h+30);X.lineTo(w/2+150,0);X.lineTo(-w/2,0);X.fill();X.restore()}
 // number plate
 X.fillStyle='#e8e2cc';X.fillRect(-44,-h-84,88,52);
 X.strokeStyle='#5a6a66';X.lineWidth=4;X.strokeRect(-44,-h-84,88,52);
 X.fillStyle='#20303a';X.font='700 38px "Open Sans"';X.textAlign='center';
 X.fillText('13',0,-h-46);
 // call bell lamp above door
 const on=bel>0?(Math.sin(u*7)>-0.2?1:.15):0;
 X.fillStyle='#3a2c2c';X.beginPath();X.arc(86,-h-58,17,0,TAU);X.fill();
 if(on)glow(X,86,-h-58,86,'255,60,40',.85*on);
 X.fillStyle=on?'#ff5040':'#5a3230';X.beginPath();X.arc(86,-h-58,11,0,TAU);X.fill();
 // cold light under the door
 X.save();X.globalCompositeOperation='screen';
 X.fillStyle=lin(X,0,-14,0,26,[0,'rgba(160,225,230,.5)'],[1,'rgba(160,225,230,0)']);
 X.fillRect(-w/2,-8,w,34);X.restore();
 X.restore()}
// empty patient room: bed, side table, glass that moves by itself
function kamarRS(u,gelas=0){
 X.setTransform(1,0,0,1,0,0);
 X.fillStyle=lin(X,0,0,0,1280,[0,'#27474a'],[.62,'#1a3438'],[1,'#0c1e24']);X.fillRect(0,0,720,1280);
 cam(X,800,520,1.18);
 X.fillStyle='#31585a';X.fillRect(-300,120,2200,560);
 X.fillStyle='#22464a';X.fillRect(-300,680,2200,60);
 X.fillStyle='#12262c';X.fillRect(-300,740,2200,700);
 X.strokeStyle='rgba(170,220,215,.14)';X.lineWidth=3;
 for(let x=-200;x<1900;x+=150){X.beginPath();X.moveTo(x,740);X.lineTo(x-60,1200);X.stroke()}
 // window with moonlight
 X.fillStyle='#0e2438';X.fillRect(1030,190,300,380);
 X.strokeStyle='#476a6c';X.lineWidth=10;X.strokeRect(1030,190,300,380);
 X.beginPath();X.moveTo(1180,190);X.lineTo(1180,570);X.moveTo(1030,380);X.lineTo(1330,380);X.stroke();
 glow(X,1240,280,120,'190,225,255',.5);
 X.fillStyle='#dceef2';X.beginPath();X.arc(1240,280,34,0,TAU);X.fill();
 X.save();X.globalCompositeOperation='screen';
 X.fillStyle=lin(X,1030,570,700,900,[0,'rgba(150,205,230,.28)'],[1,'rgba(150,205,230,0)']);
 X.beginPath();X.moveTo(1030,570);X.lineTo(1330,570);X.lineTo(1080,920);X.lineTo(560,920);X.fill();X.restore();
 // iron bed, neatly made, empty
 const bx=620,by=856;
 X.strokeStyle='#6d8a8c';X.lineWidth=13;X.lineCap='round';
 X.beginPath();X.moveTo(bx,by);X.lineTo(bx,by-300);X.moveTo(bx+520,by);X.lineTo(bx+520,by-250);X.stroke();
 X.lineWidth=8;
 for(let i=1;i<5;i++){X.beginPath();X.moveTo(bx+i*26,by-292+i*4);X.lineTo(bx+i*26,by-150);X.stroke();
  X.beginPath();X.moveTo(bx+520-i*26,by-242+i*4);X.lineTo(bx+520-i*26,by-150);X.stroke()}
 X.fillStyle='#c9d8d2';X.fillRect(bx-8,by-168,540,58);
 X.fillStyle='#8fb5ae';X.fillRect(bx-8,by-128,540,26);
 X.fillStyle='#eef4ee';X.fillRect(bx+18,by-206,150,44);
 X.fillStyle='rgba(20,40,44,.45)';X.fillRect(bx-8,by-110,540,110);
 X.strokeStyle='#547274';X.lineWidth=10;
 X.beginPath();X.moveTo(bx+16,by-104);X.lineTo(bx+16,by);X.moveTo(bx+504,by-104);X.lineTo(bx+504,by);X.stroke();
 // side table + glass
 const tx=1180;
 X.fillStyle='#3d5a5c';X.fillRect(tx,by-190,150,16);X.fillRect(tx+12,by-174,16,174);X.fillRect(tx+122,by-174,16,174);
 const gx=tx+58+gelas*46;
 X.fillStyle='rgba(200,235,240,.75)';X.fillRect(gx,by-238,30,48);
 X.fillStyle='rgba(140,200,220,.8)';X.fillRect(gx+3,by-222,24,29);
 X.strokeStyle='rgba(240,255,255,.9)';X.lineWidth=3;X.strokeRect(gx,by-238,30,48);
 if(gelas>0&&gelas<1)glow(X,gx+15,by-214,60,'190,230,240',.35);
 motes(X,u,420,240,760,520,'190,230,235',22,.4)}

const jalan=(u,a,b)=>{const t=Math.max(0,Math.min(1,(u-a)/(b-a)));
 return{d:(b-a)*(t*t*(3-2*t)),v:Math.min(1,6*t*(1-t)*1.5)}};
const senterSorot=ang=>(c,hx,hy)=>{const L=820;
 c.save();c.translate(hx+22,hy-3);c.rotate(ang);
 const g=c.createLinearGradient(0,0,L,0);
 g.addColorStop(0,'rgba(255,236,180,.34)');g.addColorStop(1,'rgba(255,236,180,0)');
 c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(L,-120);c.lineTo(L,120);c.closePath();c.fill();
 c.fillStyle='rgba(255,240,200,.20)';c.beginPath();c.ellipse(L,0,54,118,0,0,TAU);c.fill();
 c.restore();senter(c,hx+16,hy-3,ang)};
const brankar=(x,y,s,a=.9)=>{X.save();X.translate(x,y);X.scale(s,s);X.globalAlpha=a;
 X.fillStyle='#0a1418';X.fillRect(-190,-120,380,26);X.fillRect(-170,-94,18,74);X.fillRect(150,-94,18,74);
 X.fillRect(-190,-150,26,34);X.beginPath();X.arc(-150,-8,17,0,TAU);X.arc(158,-8,17,0,TAU);X.fill();
 X.fillStyle='rgba(190,225,220,.16)';X.fillRect(-190,-120,380,5);X.restore()};
Object.assign(CAMS,{
 datang:[[0,3.2,[1.0,600,380],[1.12,660,390],'cine',.5],
         [3.2,6.5,[1.55,560,410],[1.7,640,400],'cine',1.4]],
 peringatan:[[0,2.6,[1.55,430,410],[1.7,470,400],'cine',1.2],
         [2.6,4.8,[1.05,620,390],[1.18,680,385],'cine',.5],
         [4.8,7,[1.9,850,400],[2.05,860,390],'soft',1.7]],
 sari:[[0,2.8,[1.6,440,410],[1.75,560,400],'cine',1.3],
         [2.8,6,[1.15,640,390],[1.7,850,400],'cine',.7]],
 patroli:[[0,3,[1.35,580,420],[1.5,640,410],'cine',1.0],
         [3,4.6,[1.9,610,400],[2.1,615,390],'soft',1.8],
         [4.6,6.5,[1.5,680,400],[1.25,880,380],'cine',.6]],
 pintu:[[0,2.2,[2.4,1000,255],[2.6,1000,265],'cine',1.8],
         [2.2,5.5,[1.35,720,410],[1.15,640,400],'cine',.6]],
 suara:[[0,3.2,[1.85,440,400],[2.0,460,420],'cine',1.6],
         [3.2,6.5,[1.5,560,440],[1.7,700,560],'cine',.9]],
 buka:[[0,3.4,[1.6,500,420],[1.75,600,410],'cine',1.2],
         [3.4,7,[1.75,600,410],[1.2,760,400],'cine',.6]],
 kamar:[[0,3.4,[1.05,460,430],[1.3,660,440],'cine',.7],
         [3.4,7,[1.9,1080,480],[2.15,1140,475],'soft',1.7]],
 ngesot:[[0,2.6,[1.35,700,500],[1.55,760,520],'cine',.8],
         [2.6,4.2,[2.3,980,740],[2.5,1010,750],'cine',1.6],
         [4.2,6.5,[1.15,600,450],[1.35,680,500],'cine',1.1]],
 lari:[[0,2,[1.2,640,430,.025],[1.4,620,420,-.02],'lin',1.0],
         [2,4,[1.55,620,640,-.03],[1.75,740,650,.02],'lin',1.4],
         [4,6,[1.35,700,420,.02],[1.15,780,400,-.015],'cine',.7]],
 ruangperawat:[[0,3.6,[1.5,470,410],[1.7,520,400],'cine',1.2],
         [3.6,7.5,[1.1,620,395],[1.6,830,400],'cine',.8]],
 pagi:[[0,3,[1.0,600,380],[1.15,660,390],'cine',.4],
         [3,6,[1.55,560,410],[1.7,600,400],'soft',1.3]],
 pos:[[0,2.6,[2.2,820,480],[2.4,830,470],'cine',1.7],
         [2.6,5.2,[1.9,480,400],[2.1,480,390],'soft',1.8],
         [5.2,8,[1.5,620,410],[1.7,980,390],'cine',.8]],
 muka:[[.35,2.75,[1.25,820,580,-.02],[1.9,890,560,.03],'cine',0]],
 judul:[[0,4.6,[1.3,720,370],[1.02,640,380],'cine',.5]]});

// 1 — koridor lantai 3, shift pertama; Sari lewat berlawanan
scene('datang',6.5,{bgm:'sunyi',bgmv:.55,amb:'malam',alas:['listrik','tetes'],
 steps:[.4,1.05,1.7,2.35,3,3.65,4.3,4.95,5.6],fadeIn:.9},u=>{perfNow=u*1000;
 const scroll=-500+u*85,ph=u*TAU/1.25;
 dunia('rumahsakit',{u,scroll,z:1.45,cy:500,depan:0,nyala:.72,
  hero:x=>{
   bay(x+430-u*95,872,70,.35);
   X.save();X.filter='blur(2px)';
   fig(SARI,x+430-u*95,872,.74,{flip:1,ph:ph+2,am:.7,gaya:'bawa',hold:nampan},BADAN.sari);
   X.restore();
   bay(x-40,858,64,.45);
   fig(BIMA,x-40,856,.62,{ph,am:.75,lean:.03,gaya:'sorot',
    hold:senterSorot(.05)},BADAN.bima)}});
 cap('Shift pertamaku di rumah sakit itu,',.7,3.0);
 cap('jam dua belas malam. Lantai tiga sepi.',3.1,6.2)});

// 2 — Pak Darma memberi aturan
scene('peringatan',7,{bgmv:.5,amb:'malam',alas:['listrik','jam']},u=>{perfNow=u*1000;
 const wk=jalan(u,0,2.6);
 lorongBG('lorong',u,900+wk.d*62,1.4,540,.66);cam(X,800,540,1.4);
 const ph=wk.d*TAU/1.45;
 bay(600,858,58,.45);bay(920,858,62,.45);
 fig(DARMA,600,856,.62,{ph,am:.48*wk.v,lean:.14,head:.08,gaya:[[0,'santai'],[1.2,'tunjuk'],[4.6,'tunjuk']],
  hold:tongkat},BADAN.darma);
 fig(BIMA,920,856,.64,{flip:1,ph:ph+1.4,am:.42*wk.v,gaya:'sorot',
  hold:senterSorot(.42)},BADAN.bima);
 brankar(1500-wk.d*210,900,1.15,.55);
 cap('Pak Darma, petugas lama,',.6,2.5);
 cap('cuma berpesan satu hal.',2.6,4.4);
 cap('Kamar tiga belas kosong.',4.5,5.9);
 cap('Kalau belnya bunyi, jangan dibuka.',6.0,6.9)});

// 3 — Sari menenangkan
scene('sari',6,{bgmv:.5,amb:'malam',alas:['listrik','tetes']},u=>{perfNow=u*1000;
 const wk2=jalan(u,0,3.4);
 lorongBG('lorong',u,760+wk2.d*48,1.4,540,.68);cam(X,800,540,1.4);
 const sx=520+ss(0,3.4,u)*300,ss2=.6+ss(0,3.4,u)*.14;
 bay(sx,860,58,.45);bay(1000,858,62,.45);
 fig(SARI,sx,858,ss2,{ph:wk2.d*TAU/1.3,am:.68*wk2.v,gaya:'bawa',hold:nampan,
  head:-.04+Math.sin(u*1.6)*.03},BADAN.sari);
 fig(BIMA,1000,856,.64,{flip:1,gaya:'sorot',
  hold:senterSorot(.45)},BADAN.bima);
 cap('Sari, perawat jaga, tertawa kecil.',.6,3.0);
 cap('Katanya, bel itu sudah lama',3.1,4.7);
 cap('tidak tersambung.',4.8,5.8)});

// 4 — patroli jam dua; lampu berkedip; bel bunyi
scene('patroli',6.5,{bgm:'stop',amb:'malam',alas:['listrik'],
 steps:[.35,1,1.65,2.3,2.95,3.6],efek:{belpasien:[4.6,5.5],napas:[5.9]},heart:.45},u=>{perfNow=u*1000;
 const scroll=-650+Math.min(u,3.9)*95,ph=Math.min(u,3.9)*TAU/1.25;
 const on=u<3?.92:.3+.4*kedip(u,3);
 dunia('rumahsakit',{u,scroll,z:1.45,cy:500,depan:0,nyala:on,
  hero:x=>{
   const a=ss(3.4,4.4,u)*(1-ss(4.55,4.75,u));
   if(a){hantu(x+470,856,.88,{t:u,eyes:0},a*.22);
     hantu(x+520,856,.5,{t:u,eyes:ss(3.9,4.4,u)},a*.55)}
   brankar(x+760-u*240,905,1.25,.8);
   bay(x-40,858,64,.45);
   fig(BIMA,x-40,856,.62,{ph,am:u<3.9?.75:0,lean:.03,
    gaya:'sorot',
    hold:senterSorot(.05)},BADAN.bima)}});
 cap('Jam dua, lampu lorong',.6,2.4);
 cap('mulai berkedip.',2.5,3.9);
 cap('Lalu... bel itu bunyi.',4.2,6.2)});

// 5 — pintu kamar 13, lampu bel menyala
scene('pintu',5.5,{amb:'malam',alas:['listrik'],efek:{belpasien:[.8,2.2,3.6]},heart:.55},u=>{perfNow=u*1000;
 const wk3=jalan(u,0,3.4);
 lorongBG('lorong',u,1450+wk3.d*46,1.5,530,.55+.2*kedip(u,5));cam(X,800,530,1.5);
 const dw=280+ss(0,3.4,u)*90,dh=520+ss(0,3.4,u)*90;
 pintu13(900,866,dw,dh,u,0,1);
 const bx5=430+ss(0,3.4,u)*150;
 bay(bx5,858,60,.45);
 fig(BIMA,bx5,856,.62,{ph:wk3.d*TAU/1.5,am:.5*wk3.v,head:ss(3.4,4.2,u)*.1,gaya:'sorot',
  hold:senterSorot(.12)},BADAN.bima);
 cap('Sekali. Dua kali.',.7,2.5);
 cap('Dari kamar yang katanya kosong.',2.7,5.2)});

// 6 — suara perempuan dari dalam; rambut di celah bawah pintu
scene('suara',6.5,{bgm:'teror',bgmv:.45,amb:'malam',alas:['listrik'],
 efek:{bisikan:[3.4],napas:[5.6]},heart:.65},u=>{perfNow=u*1000;
 lorongBG('lorong',u,1600,1.5,530,.5+.18*kedip(u,7));cam(X,800,530,1.5);
 pintu13(900,856,300,560,u,0,u<2?1:0);
 const a=ss(3.2,4.6,u);
 if(a){X.save();X.strokeStyle=`rgba(4,6,10,${.9*a})`;X.lineCap='round';
  for(let i=0;i<9;i++){const x=800+i*24+Math.sin(u*1.3+i)*5;
   X.lineWidth=7;X.beginPath();X.moveTo(x,852);
   X.quadraticCurveTo(x-30*a,868,x-(60+90*a)-Math.sin(u+i)*10,878);X.stroke()}X.restore()}
 bay(600,858,62,.45);
 fig(BIMA,600+ss(0,3,u)*36,856,.64,{lean:.06+ss(0,3,u)*.08,gaya:'sorot',
  hold:senterSorot(.42)},BADAN.bima);
 cap('Lalu ada suara perempuan.',.7,2.8);
 cap('Pelan sekali.',2.9,4.2);
 cap('Mas... tolong. Saya haus.',4.4,6.2)});

// 7 — Bima membuka pintu karena kasihan
scene('buka',7,{bgmv:.45,amb:'malam',alas:['listrik'],
 efek:{derit:[3.6],napas:[5.8]},heart:.7},u=>{perfNow=u*1000;
 lorongBG('lorong',u,1600,1.5,530,.52+.18*kedip(u,9));cam(X,800,530,1.5);
 const open=ss(3.6,5.4,u);
 if(open>0){X.save();X.fillStyle='#0a1c26';X.fillRect(730,296,300,560);X.restore()}
 pintu13(880,856,300,560,u,open,0);
 const bx=560+ss(1.2,3.4,u)*120+ss(4.2,6.6,u)*170;
 bay(bx,858,62,.45);
 fig(BIMA,bx,856,.64,{ph:u*TAU/1.6,am:(u>1.2&&u<3.4)||u>4.2?.45:0,lean:.05,gaya:[[0,'sorot'],[1.4,'raih'],[4.2,'sorot']],
  hold:senterSorot(.12)},BADAN.bima);
 depanKamera('tirai',{geser:120-ss(3.4,7,u)*190,blur:11});
 cap('Aku tahu aturannya.',.6,2.3);
 cap('Tapi suaranya... seperti orang kesakitan.',2.5,4.9);
 cap('Jadi kubuka pintunya.',5.1,6.8)});

// 8 — kamar kosong; gelas bergerak sendiri
scene('kamar',7,{bgmv:.4,amb:'malam',alas:['tetes','jam'],
 efek:{jatuh:[5.2],napas:[6]},heart:.75},u=>{perfNow=u*1000;
 kamarRS(u,ss(4.6,5.6,u));
 cam(X,800,520,1.18);
 const wk4=jalan(u,0,2.8),bx8=430+wk4.d*68,ba=.22*Math.sin(u*1.15)-.04;
 bay(bx8,858,60,.4);
 fig(BIMA,bx8,856,.66,{ph:wk4.d*TAU/1.5,am:.55*wk4.v,lean:.04,gaya:'sorot',
  hold:senterSorot(ba)},BADAN.bima,'#b8d8ce');
 cap('Di dalam tidak ada pasien.',.7,3.0);
 cap('Cuma ranjang rapi, dan gelas air',3.2,5.2);
 cap('yang bergerak sendiri.',5.4,6.8)});

// 9 — dia merangkak keluar dari bawah ranjang
scene('ngesot',6.5,{bgm:'stop',amb:'malam',alas:['tetes'],
 efek:{hantam:[2.2],sengat:[2.2],napas:[4.6]},heart:.9},u=>{perfNow=u*1000;
 kamarRS(u,1);
 cam(X,800,520,1.18);
 const a9=ss(.7,1.9,u);
 if(a9<1){X.save();X.strokeStyle=`rgba(4,6,10,${.85*a9})`;X.lineCap='round';
  for(let i=0;i<11;i++){const x=700+i*26+Math.sin(u*1.6+i)*6;X.lineWidth=8;
   X.beginPath();X.moveTo(x,838);X.quadraticCurveTo(x-40*a9,862,x-(90+120*a9),880);X.stroke()}X.restore()}
 const gx=730+ss(1.4,5.4,u)*210,gs=.8+ss(1.4,5.4,u)*.38,gy=856+ss(1.4,5.4,u)*46;
 bay(gx,gy+6,180*gs,.55);
 hantu(gx,gy,gs,{t:u,eyes:ss(2.2,3,u),reach:ss(3.6,5.2,u)});
 mata(gx+218*gs,gy-239*gs,gs,ss(2.2,3,u));
 const bx=620-ss(2.4,4.6,u)*130;
 bay(bx,858,60,.4);
 fig(BIMA,bx,856,.66,{lean:-.06-ss(2.4,4.6,u)*.07,gaya:'sorot',
  hold:senterSorot(.16+ss(3.4,5,u)*.4)},BADAN.bima,'#b8d8ce');
 cap('Di bawah ranjang, ada rambut panjang',.6,3.0);
 cap('menyentuh lantai.',3.1,4.4);
 cap('Lalu dia merangkak keluar. Menghadapku.',4.6,6.3)});

// 10 — lari di koridor; kuku menyeret lantai
scene('lari',6,{bgm:'kejar',bgmv:.55,amb:'malam',alas:['listrik'],run:1,
 foot:[.5,1.25,2,2.75,3.5,4.25],efek:{sapu:[1.2,2.8,4.4]}},u=>{perfNow=u*1000;
 const scroll=560-u*235,ph=u*TAU/.62,shx=Math.sin(u*23)*7,shy=Math.abs(Math.sin(u*11.5))*9;
 dunia('rumahsakit',{u,scroll,z:1.45,cy:500,depan:0,nyala:.35+.4*kedip(u,11),
  hero:x=>{
   const gd=440-u*40,gs2=.68+u*.045;
   bay(x+gd,862,150*gs2,.5);
   hantu(x+gd,856,gs2,{flip:1,t:u*1.7,eyes:1,reach:.55});
   mata(x+gd-218*gs2,856-239*gs2,gs2,1);
   brankar(x+780-((u*560)%1050),912,1.35,.85);
   bay(x-120+shx,858,62,.45);
   fig(BIMA,x-120+shx,856-shy,.62,{flip:1,ph,am:1.45,lean:.18,gaya:'lari',
    hold:senterSorot(-.15)},BADAN.bima)}});
 cap('Aku lari. Di belakangku,',.6,2.6);
 cap('suara kuku menyeret lantai.',2.7,4.4);
 cap('Tidak cepat. Tapi tidak berhenti.',4.5,5.9)});

// 11 — ruang perawat; penjelasan Sari
scene('ruangperawat',7.5,{bgm:'duka',bgmv:.5,amb:'malam',alas:['jam']},u=>{perfNow=u*1000;
 const cm=()=>cam(X,800,470,.95);
 ruang('kos',u,{rain:0,lamp:.92,cam:cm,behind:()=>{cm();X.fillStyle='#0c2030';X.fillRect(1082,215,326,340)}});
 cam(X,800,470,.95);
 bay(620,856,62,.4);bay(990,856,56,.4);
 fig(BIMA,520+ss(0,1.6,u)*110,854,.8,{ph:u*TAU/.9,am:u<1.6?.9:0,lean:.12+Math.sin(u*5)*.02,head:.16,
  gaya:[[0,'takut'],[2.4,'cemas'],[5,'peluk']]},BADAN.bima,
  warmTint(...scr(1000,560),760),'#ffc676');
 fig(SARI,990-ss(1.2,2.6,u)*90,854,.78,{flip:1,gaya:[[0,'cemas'],[1.4,'raih'],[3.6,'tunjuk'],[5.6,'santai']]},
  BADAN.sari,warmTint(...scr(1000,560),760),'#ffc676');
 motes(X,u,420,220,760,460);
 cap('Sari menarikku masuk ruang perawat.',.6,3.0);
 cap('Kamar itu ditutup sejak pasiennya meninggal,',3.2,5.6);
 cap('katanya. Menunggu dipindah.',5.8,7.3)});

// 12 — pagi, pulang, kupikir selesai
scene('pagi',6,{bgm:'lega',bgmv:.55,amb:'none',birds:.6,fadeIn:.6},u=>{perfNow=u*1000;
 gangBG(u,1150,1.45,560);wash('#f0b890',.16);
 cam(X,800,560,1.45);
 const wk5=jalan(u,0,5.4),bx9=470+wk5.d*64;
 bay(bx9,858,60,.35);bay(1030,858,54,.35);
 const ph=wk5.d*TAU/1.35;
 fig(BIMA,bx9,856,.6,{ph,am:.55*wk5.v,gaya:'tas',bag:'#33406a'},BADAN.bima,'#e8d8c0','#ffe0b0');
 fig(SARI,1030,856,.58,{flip:1,gaya:'lambai'},BADAN.sari,'#e8d8c0','#ffe0b0');
 cap('Pagi itu aku pulang.',.7,2.6);
 cap('Kupikir selesai.',2.8,4.2);
 cap('Belnya tidak bunyi lagi.',4.4,5.9)});

// 13 — malam berikutnya di pos; bel di meja bunyi sendiri
scene('pos',8,{bgm:'stop',amb:'malam',alas:['jam','listrik'],
 efek:{belpasien:[1.2,2.1],bisikan:[5.4],ketuk:[7.2]},heart:.85},u=>{perfNow=u*1000;
 const cm=()=>cam(X,800,470,.95),a=ss(4.8,6.2,u);
 ruang('kos',u,{rain:0,lamp:.6,cam:cm,behind:()=>{cm();
  X.fillStyle='#081826';X.fillRect(1082,215,326,340);
  if(a){lit(X,c=>ngesot(c,{x:1040,y:700-ss(4.8,6.6,u)*64,s:.72,t:u,eyes:ss(5.6,6.4,u),reach:.4}),
   {tint:()=>'#7fa8a2',rim:'#c8f4f6',rx:3,ry:2,ra:.6,a:a*.95});
   mata(1040+218*.72,700-ss(4.8,6.6,u)*64-239*.72,.72,ss(5.6,6.4,u))}}});
 cam(X,800,470,.95);
 // desk + service bell
 X.fillStyle='#3a2a1c';X.fillRect(760,742,420,26);X.fillRect(790,768,24,96);X.fillRect(1126,768,24,96);
 const belOn=(u>1.2&&u<3.4)?(Math.sin(u*16)>0?1:.3):0;
 X.fillStyle='#c9a44a';X.beginPath();X.arc(950,742,34,Math.PI,0);X.fill();
 X.fillStyle='#8a6c2a';X.fillRect(908,738,84,10);
 X.fillStyle='#e8c86a';X.beginPath();X.arc(950,704,9,0,TAU);X.fill();
 if(belOn)glow(X,950,724,90,'255,205,110',.7*belOn);
 bay(600,856,62,.4);
 fig(BIMA,600,854,.82,{gaya:[[0,'santai'],[1.2,'kaget'],[2.2,'dengar'],[5.4,'takut']]},
  BADAN.bima,warmTint(...scr(1000,560),700),'#ffc676');
 motes(X,u,420,220,700,460);
 cap('Malam berikutnya, di pos jaga,',.6,2.8);
 cap('bel kecil di mejaku bunyi sendiri.',3.0,5.2);
 cap('Suara yang sama berbisik,',5.4,6.7);
 cap('Mas... sekarang saya yang jaga.',6.8,7.9)});

// 14 — hitam, lalu wajahnya
scene('muka',2.75,{amb:'none',efek:{napas:[.5],sengat:[.38]}},u=>{perfNow=u*1000;
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,720,1280);
 if(u>.35){const k=ss(.35,.75,u);cam(X,800,520,1.1);
  hantu(700,1150,1.45,{t:u*.7,eyes:k,reach:.85},k);
  mata(700+218*1.45,1150-239*1.45,1.45,k);
  wash('#000',Math.max(0,1-k)*.9+ss(2.45,2.75,u)*.85)}});

// 15 — judul
scene('judul',4.6,{bgm:'sunyi',bgmv:.7,amb:'malam',alas:['listrik'],bell:[.5]},u=>{perfNow=u*1000;
 lorongBG('lorong',u,1600,1.5,530,.3);
 cam(X,800,530,1.5);pintu13(880,856,300,560,u,0,Math.sin(u*3)>0?1:0);
 wash('#03060f',.5);
 const a=ss(.4,1.5,u)*(1-ss(3.9,4.55,u));
 X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=a;X.textAlign='center';X.lineJoin='round';
 X.fillStyle='rgba(2,4,10,.36)';X.fillRect(0,0,720,1280);
 X.font='700 92px "TeX Gyre Bonum","Bookman Old Style",serif';X.letterSpacing='6px';
 const grad=X.createLinearGradient(0,430,0,700);
 grad.addColorStop(0,'#fff0b8');grad.addColorStop(.45,'#f3b53e');
 grad.addColorStop(.6,'#c9731c');grad.addColorStop(1,'#ffcf6a');
 X.shadowColor='rgba(0,0,0,.9)';X.shadowBlur=26;X.strokeStyle='#2a0f06';X.lineWidth=13;
 X.strokeText('BEL',364,540);X.strokeText('KAMAR 13',364,655);
 X.shadowBlur=0;X.fillStyle=grad;
 X.fillText('BEL',364,540);X.fillText('KAMAR 13',364,655);
 X.letterSpacing='5px';X.font='400 27px "Anonymous Pro"';X.fillStyle='#f1e3c8';
 X.shadowColor='#000';X.shadowBlur=8;
 X.fillText('KALAU BELNYA BUNYI,',362,745);
 X.fillText('JANGAN DIBUKA',362,787);X.restore();
 wash('#000',Math.max(1-ss(0,.8,u),ss(3.9,4.55,u)))});
