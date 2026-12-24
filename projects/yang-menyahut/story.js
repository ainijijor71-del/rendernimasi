// YANG MENYAHUT — episode 3. Helpers first, then CAMS, then scenes.
const DIMAS={...LOOKS.lurik,top:{...LOOKS.lurik.top,col:'#31549e',dk:'#182c5c',lt:'#5a80cc',trim:'#f0b85a'},bottom:{type:'sarung',col:'#6e2438',dk:'#380f24'}};
const MBAH={...LOOKS.batik,hairCol:'abu',top:{...LOOKS.batik.top,col:'#7a4a26',dk:'#462812',lt:'#a8703a'}};
const RIAN={...LOOKS.kaos,top:{...LOOKS.kaos.top,col:'#c94f36',dk:'#7c2a1e',lt:'#e87a54',stripe:'#f0d08a'},bottom:{type:'celana',col:'#2e3d4a',dk:'#18242e'}};
const NL=(p,r=520)=>nightTint(p,r);
function tanah(y=848,col='#122a20'){X.fillStyle=col;X.fillRect(-500,y,2600,240);
 X.fillStyle='rgba(140,220,200,.10)';X.fillRect(-500,y,2600,5);
 X.strokeStyle='rgba(90,180,160,.35)';X.lineWidth=2.4;X.lineCap='round';
 for(let i=0;i<90;i++){const x=-300+((i*173)%2200),h=16+((i*37)%30);
  X.beginPath();X.moveTo(x,y+8+((i*53)%60));X.quadraticCurveTo(x+4,y-h*.5,x+9,y-h);X.stroke()}}
function bambu(x,y,s,n,seed,dark=0){X.save();X.translate(x,y);X.scale(s,s);
 for(let i=0;i<n;i++){const bx=(i-(n-1)/2)*52+Math.sin(seed+i*7.7)*20,h=600+((i*149+seed*31)%260),lean=Math.sin(seed*3+i*5.1)*36;
  X.strokeStyle=dark?'#0a2426':'#14504a';X.lineWidth=17;X.lineCap='round';
  X.beginPath();X.moveTo(bx,0);X.quadraticCurveTo(bx+lean*.4,-h*.55,bx+lean,-h);X.stroke();
  X.strokeStyle=dark?'rgba(90,190,170,.20)':'rgba(140,230,205,.38)';X.lineWidth=3.4;
  for(let j=1;j<7;j++){const k=j/7,px=bx+lean*k*k,py=-h*k;
   X.beginPath();X.moveTo(px-10,py);X.lineTo(px+10,py-3);X.stroke()}
  X.fillStyle=dark?'rgba(10,44,42,.9)':'rgba(20,92,80,.92)';
  for(let j=0;j<9;j++){const k=.45+j*.065,px=bx+lean*k*k,py=-h*k,sd=j%2?1:-1;
   X.save();X.translate(px,py);X.rotate(sd*(.5+((j*29)%40)/80));
   X.beginPath();X.ellipse(sd*62,0,66,10,0,0,TAU);X.fill();X.restore()}}
 X.restore()}
function beringin(x,y,s,t=0){X.save();X.translate(x,y);X.scale(s,s);
 // hanging roots behind canopy
 X.strokeStyle='rgba(16,44,44,.85)';X.lineWidth=5;X.lineCap='round';
 for(let i=0;i<16;i++){const rx=-330+i*44+Math.sin(i*8.3)*18,len=230+((i*97)%190),sw=Math.sin(t*.8+i)*7;
  X.beginPath();X.moveTo(rx,-560+Math.abs(rx)*.16);X.quadraticCurveTo(rx+sw,-560+len*.6,rx+sw*1.6,-560+len);X.stroke()}
 // branches
 X.strokeStyle='#10262a';X.lineCap='round';
 for(const[ex,ey,w]of[[-360,-560,44],[-210,-640,52],[210,-640,52],[370,-545,42],[0,-690,58]]){
  X.lineWidth=w;X.beginPath();X.moveTo(0,-430);X.quadraticCurveTo(ex*.45,-520,ex,ey);X.stroke()}
 // trunk with buttress roots
 const tr=P('M-58 0C-48 -150 -40 -300 -30 -448C-14 -478 14 -478 30 -448C40 -300 48 -150 58 0C96 -6 150 2 196 0L120 -34C150 -12 190 -2 228 0H-228C-190 -2 -150 -12 -120 -34L-196 0C-150 2 -96 -6 -58 0Z');
 X.fillStyle=lin(X,-90,0,90,0,[0,'#0a1c20'],[.55,'#1d3a38'],[1,'#08161a']);X.fill(tr);
 X.strokeStyle='rgba(120,200,180,.22)';X.lineWidth=3;
 for(let i=0;i<7;i++){X.beginPath();X.moveTo(-42+i*14,-6);X.quadraticCurveTo(-30+i*11,-220,-16+i*6,-440);X.stroke()}
 // canopy blobs
 for(let i=0;i<26;i++){const a=i/26*TAU,rx=Math.cos(a)*(250+((i*67)%150)),ry=-640+Math.sin(a)*105+((i*41)%50);
  X.fillStyle=i%3?'rgba(11,46,46,.96)':'rgba(18,70,64,.96)';
  X.beginPath();X.ellipse(rx,ry,120+((i*53)%80),58+((i*37)%34),Math.sin(i*3.3)*.3,0,TAU);X.fill()}
 X.fillStyle='rgba(130,225,200,.07)';
 for(let i=0;i<18;i++){const rx=-360+((i*173)%720),ry=-716+((i*89)%120);
  X.beginPath();X.ellipse(rx,ry,54,15,-.2,0,TAU);X.fill()}
 X.restore()}
function posRonda(x,y,s,u){X.save();X.translate(x,y);X.scale(s,s);
 X.fillStyle='#241610';X.fillRect(-215,-300,430,300);
 X.fillStyle='#3a2415';for(let i=0;i<9;i++)X.fillRect(-215+i*48,-300,40,300);
 X.fillStyle='rgba(255,190,110,.16)';X.fillRect(-215,-300,430,26);
 // bench + posts
 X.fillStyle='#17100b';X.fillRect(-235,-118,470,20);X.fillRect(-220,-98,26,98);X.fillRect(194,-98,26,98);
 X.fillStyle='#2c1c10';X.fillRect(-252,-392,34,392);X.fillRect(218,-392,34,392);
 // roof
 X.fillStyle='#101d22';X.fill(P('M-336 -382L0 -518L336 -382L292 -326L0 -452L-292 -326Z'));
 X.fillStyle='rgba(140,220,205,.20)';X.fill(P('M-330 -386L0 -512L330 -386L306 -376L0 -488L-306 -376Z'));
 // kentongan hanging right post
 X.strokeStyle='#0d0a08';X.lineWidth=4;X.beginPath();X.moveTo(235,-360);X.lineTo(235,-318);X.stroke();
 X.fillStyle='#6e4520';X.beginPath();X.ellipse(235,-272,27,48,0,0,TAU);X.fill();
 X.fillStyle='#2c1a0c';X.beginPath();X.ellipse(235,-272,10,30,0,0,TAU);X.fill();
 X.strokeStyle='rgba(255,210,140,.5)';X.lineWidth=3;X.beginPath();X.ellipse(235,-272,27,48,0,0,TAU);X.stroke();
 X.restore()}
const mata=(x,y,s,a=1)=>{if(a<=0)return;glow(X,x-30*s,y,54*s,'255,45,15',.55*a);glow(X,x+30*s,y,54*s,'255,45,15',.55*a)};

const bay=(x,y,w,a=.5)=>{X.fillStyle=`rgba(2,8,10,${a})`;X.beginPath();X.ellipse(x,y,w,w*.13,0,0,TAU);X.fill()};
const fig=(look,x,y,s,o={},warm=0)=>lit(X,c=>orang(c,{look,x,y,s,wind:wob(perfNow*.001+x)*.25,...o}),
 {tint:warm?warmTint(...scr(x+160,y-260),620):NL(scr(x+80,y-180),430),rim:warm?'#ffc676':'#9be0ea',rx:warm?-3:2.4,ry:1.8,ra:.78});
let perfNow=0;
const desa=(u,o={})=>{perfNow=u*1000;skyBG((o.pan||0)+u*2,452,.84);cam(X,800,505,.92);
 if(o.house)rumahDi('panggung',o.house,812,.62,.75);
 if(o.tree!==0)beringin(o.treeX||1260,858,o.treeS||.95,u);
 if(o.bambu!==0)bambu(o.bambuX||210,860,o.bambuS||1,o.bambuN||8,o.seed||3,o.bambuDark);
 tanah(788,o.dawn?'#4a4030':'#122a20');if(o.pos)posRonda(o.pos,858,o.posS||.92,u);
 mist(u,660,.30)};
const lentera=(x,y,u,r=200)=>{glow(X,x,y,r,'255,180,80',.82);glow(X,x,y+86,r*.55,'255,170,70',.32)};

Object.assign(CAMS,{
 wide:[[0,2.9,[1.75,920,250],[1.05,640,370],'soft',0],[2.9,5.8,[1.05,640,370],[1.6,500,470],'soft',.4]],
 pos:[[0,3.3,[1.05,640,380],[1.45,470,360],'soft',.3],[3.3,6.5,[1.9,820,300],[1.65,800,350],'io',.5]],
 peringatan:[[0,3.6,[1.55,450,340],[1.95,450,300],'soft',.4],[3.6,5.8,[1.15,640,380],[1.35,660,370],'io',.2],[5.8,7.3,[1.9,820,300],[2.15,820,285],'out',.5]],
 beringin:[[0,3.4,[1.9,760,560],[1.75,780,240],'io',0],[3.4,7.2,[1.1,640,380],[1.65,760,320],'soft',.3]],
 ronda:[[0,3,[1.7,430,300],[1.1,640,380],'io',.3],[3,5.9,[1.1,640,380],[1.85,620,360],'soft',.4]],
 panggilan:[[0,3.9,[1.8,880,320],[1.55,760,360],'io',0],[3.9,6.7,[1.55,760,360],[2.05,560,310],'soft',.5]],
 menyahut:[[0,3.9,[1.35,760,380],[1.7,820,340],'soft',0],[3.9,7.3,[1.7,560,340],[1.25,640,390],'io',.4]],
 kebun:[[0,3.2,[1.15,640,390],[1.55,540,365],'soft',.3],[3.2,6.2,[1.55,540,365],[1.72,880,345],'io',0]],
 berdiri:[[0,2.8,[1.18,640,395],[1.38,730,365],'soft',0],[2.8,5.5,[1.38,730,365,0],[1.02,640,395,.02],'out',.3]],
 kejar:[[0,2.6,[1.1,640,390,0],[1.45,560,360,-.03],'soft',.4],[2.6,5.3,[1.9,420,320,.03],[1.2,600,380,0],'io',.4]],
 aman:[[0,3.7,[1.5,760,360],[1.85,780,320],'soft',.4],[3.7,7.1,[1.85,780,320],[1.35,600,380],'io',.3]],
 pagi:[[0,3.6,[1.7,460,320],[1.15,640,380],'io',0],[3.6,6.3,[1.85,820,310],[1.65,800,350],'soft',.4],[6.3,9.4,[1.65,800,350],[1.2,640,385],'io',.2]],
 kunci:[[0,3.9,[1.2,640,380],[1.65,500,340],'soft',.3],[3.9,7.6,[1.65,500,340],[1.95,520,315],'soft',.5]],
 teras:[[0,4.4,[1.25,640,380],[1.7,560,340],'soft',.3],[4.4,8.3,[1.7,560,340],[2.05,900,300],'io',0]],
 muka:[[.35,2.75,[1.05,640,360,-.015],[1.42,640,375,.035],'soft',0]],
 judul:[[0,4.6,[1.22,640,400],[1,640,360],'out',0]]});

// 1 — desa, beringin, kebun bambu
scene('wide',5.8,{bgm:'mistis',bgmv:.55,amb:'malam',alas:['jangkrik','angin'],efek:{burung_hantu:[4.9]},fadeIn:.9},u=>{
 desa(u,{house:430,treeX:1280,bambuX:170,bambuN:7});
 const bx=430+u*46,ph=u*TAU/1.3;bay(bx,860,58);
 fig(DIMAS,bx,858,.72,{ph,am:.75,lean:.04,h1:[76,-330],p1:'fist',h2:[-24,-282],hold:c=>lantern(c,88,-330,u,Math.sin(ph)*.14)});
 lentera(bx+64,858-238,u,190);
 cap('Di kampung kami,',.7,2.3,96);cap('kebun bambu itu tidak',2.4,3.9,96);cap('pernah benar-benar sepi.',4.0,5.55,96)});

// 2 — pos ronda, Rian asli bicara
scene('pos',6.5,{bgmv:.5,amb:'malam',alas:['jangkrik','angin'],efek:{kentongan:[5.9]}},u=>{
 desa(u,{pos:800,treeX:1390,treeS:.8,bambuX:120,bambuN:6});
 bay(565,860,62);bay(1010,860,62);
 fig(RIAN,565,858,.8,{flip:0,head:.04,h1:[88,-330+Math.sin(u*2.2)*10],p1:'open',a1:-.7,h2:[-30,-285]});
 fig(DIMAS,1010,858,.8,{flip:1,head:-.02,h1:[70,-318],p1:'fist',h2:[-26,-285],hold:c=>lantern(c,82,-318,u,.06)});
 lentera(1010-66,858-255,u,230);glow(X,800,560,260,'255,180,80',.35);
 cap('Sore itu Rian mengingatkanku,',.5,2.6,96);cap('malam ini giliranku ronda.',2.7,4.5,96);
 cap('Jangan tidur duluan, kataku.',4.6,6.35,96)});

// 3 — Mbah memberi aturan
scene('peringatan',7.3,{bgm:'sinden',bgmv:.5,amb:'malam',alas:['jangkrik','angin']},u=>{
 desa(u,{pos:800,posS:.86,treeX:1360,bambuX:110,bambuN:6});
 bay(560,860,64);bay(1005,860,62);
 fig(MBAH,560,858,.82,{head:.05,h1:[96,-360+Math.sin(u*1.7)*8],p1:'open',a1:-1.1,h2:[30,-300]});
 fig(DIMAS,1005,858,.8,{flip:1,head:.06-ss(5.8,6.2,u)*.1,h1:[64,-300],p1:'open',h2:[-26,-285],hold:c=>lantern(c,76,-300,u,.05)});
 lentera(1005-60,858-240,u,215);
 const a=ss(6.3,7.1,u);if(a)mata(1335,392,.62,a*.8);
 cap('Mbah menatapku lama.',.5,2.0,96);cap('Pesannya cuma satu.',2.1,3.6,96);
 cap('Kalau ada yang memanggil',3.7,5.2,96);cap('dari kebun... jangan menyahut.',5.3,7.1,96)});

// 4 — beringin; sesuatu duduk di cabang
scene('beringin',7.2,{bgmv:.5,amb:'malam',alas:['jangkrik','angin'],efek:{derit:[5.6]}},u=>{
 desa(u,{treeX:1080,treeS:1.12,bambuX:150,bambuN:7});
 const a=ss(2.6,4.2,u);
 if(a){lit(X,c=>genderuwo(c,{x:1120,y:648,s:.58,t:u,crouch:.85,eyes:ss(5.4,6.2,u)}),
   {tint:()=>'#5f7f78',rim:'#b6eef2',rx:3,ry:2,ra:.5,a:a*.96});
  mata(1120,648-690*.58,.58,ss(5.4,6.2,u)*.9)}
 bay(520,860,60);bay(760,860,58);
 fig(MBAH,520,858,.76,{head:-.14,h1:[104,-392],p1:'open',a1:-1.2,h2:[26,-300]});
 fig(DIMAS,760,858,.76,{head:-.16,h1:[70,-318],p1:'fist',h2:[-26,-285],hold:c=>lantern(c,82,-318,u,.05)});
 lentera(760+62,858-242,u,205);
 cap('Yang di beringin itu',.5,2.0,96);cap('bisa meniru suara orang,',2.1,3.9,96);
 cap('kata Mbah. Dan Mbah',4.0,5.5,96);cap('tidak pernah bercanda.',5.6,7.0,96)});

// 5 — ronda sendiri; jangkrik berhenti
scene('ronda',5.9,{bgm:'sunyi',bgmv:.5,amb:'malam',alas:['jangkrik','angin'],
 steps:[.35,1.0,1.65,2.3,2.95,3.6],efek:{derit:[4.35],napas:[5.05]}},u=>{
 desa(u,{tree:0,bambuX:250,bambuN:9,bambuS:1.05,seed:7});
 bambu(1390,862,1.05,8,11,1);tanah(806);
 const w=Math.min(u,3.9),bx=520+w*52,ph=w*TAU/1.3;bay(bx,860,60);
 fig(DIMAS,bx,858,.8,{ph,am:u<3.9?.75:0,lean:.04,head:u>4.2?-.12:0,
  h1:[80,-332],p1:'fist',h2:[-24,-282],hold:c=>lantern(c,92,-332,u,Math.sin(ph)*.13)});
 lentera(bx+66,858-266,u,225);
 if(u>4.35){X.strokeStyle='rgba(190,235,220,.5)';X.lineWidth=3;X.lineCap='round';
  for(let i=0;i<5;i++){X.beginPath();X.moveTo(1210+i*16,806);X.lineTo(1188+i*24,742-i*9);X.stroke()}}
 cap('Jam sebelas malam...',.6,2.4,96);cap('jangkriknya tiba-tiba berhenti.',2.5,4.4,96);
 cap('Semua sunyi.',4.5,5.75,96)});

// 6 — suara Rian dari kebun (mimik)
scene('panggilan',6.7,{bgmv:.42,amb:'malam',alas:['angin'],efek:{napas:[3.95],derit:[5.9]},heart:.45},u=>{
 desa(u,{tree:0,bambuX:1240,bambuN:10,bambuS:1.12,seed:13,bambuDark:1});
 bambu(190,862,.95,6,5,1);tanah(806);
 const a=ss(1.2,2.6,u);
 if(a){lit(X,c=>genderuwo(c,{x:1265,y:612,s:.6,t:u,crouch:.9,eyes:ss(5.6,6.3,u)}),
   {tint:()=>'#54746e',rim:'#b6eef2',rx:3,ry:2,ra:.45,a:a*.9});
  mata(1265,612-672*.6,.6,ss(5.6,6.3,u)*.85)}
 bay(650,860,62);
 fig(DIMAS,650,858,.82,{head:-.08+ss(3.9,4.3,u)*.04,lean:.02,
  h1:[84,-338],p1:'fist',h2:[-30,-286],hold:c=>lantern(c,96,-338,u,.08)});
 lentera(650+69,858-277,u,240);
 cap('Dari gelap itu,',.8,2.2,96);cap('suara Rian memanggilku.',2.3,4.0,96);
 cap('Dim... tolong...',4.1,5.4,96);cap('kakiku terkilir.',5.5,6.5,96)});

// 7 — Dimas menyahut dan masuk (salah, karena kasihan)
scene('menyahut',7.3,{bgm:'teror',bgmv:.45,amb:'malam',alas:['angin'],
 steps:[4.5,5.15,5.8,6.45],foot:[6.85],efek:{derit:[3.7]}},u=>{
 desa(u,{tree:0,bambuX:1180,bambuN:11,bambuS:1.15,seed:17,bambuDark:1});
 bambu(210,864,1.0,7,9,1);tanah(806);
 const w=ss(4.3,7.0,u),bx=600+w*300,ph=u*TAU/1.25;bay(bx,860,60);
 fig(DIMAS,bx,858,.8,{ph,am:u>4.3?.7:0,lean:.06,head:-.06,
  h1:[86,-336],p1:'fist',h2:[-28,-284],hold:c=>lantern(c,98,-336,u,Math.sin(ph)*.12)});
 lentera(bx+68,858-269,u,235);
 bambu(1470,880,1.25,5,23,1);
 cap('Aku menyahut.',.4,1.6,96);cap('Rian, kamu di mana?',1.7,3.2,96);
 cap('Di dalam kebun, katanya.',3.3,4.9,96);cap('Cepat... sakit sekali.',5.0,6.2,96);
 cap('Dan aku masuk.',6.3,7.1,96)});

// 8 — di dalam kebun, tidak ada Rian
scene('kebun',6.2,{bgmv:.4,amb:'malam',alas:['angin'],efek:{napas:[4.35],derit:[5.35]},heart:.7},u=>{
 skyBG(u*2,452,.84);cam(X,800,505,.92);
 bambu(300,866,1.25,10,29,1);bambu(1300,866,1.25,10,31,1);tanah(788,'#0d2118');
 const a=ss(3.4,4.8,u);
 if(a){lit(X,c=>genderuwo(c,{x:1135,y:858,s:.86,t:u,crouch:.62,eyes:ss(4.5,5.2,u)}),
   {tint:()=>'#4e6e68',rim:'#b6eef2',rx:3,ry:2,ra:.5,a:a*.97});
  mata(1135,858-700*.86,.86,ss(4.5,5.2,u))}
 bay(640,860,60);
 const turn=ss(4.5,5.1,u);
 fig(DIMAS,640,858,.8,{flip:turn>.5?0:1,head:-.05,h1:[82,-334],p1:'fist',h2:[-28,-284],
  hold:c=>lantern(c,94,-334,u,.1)});
 lentera(640+(turn>.5?66:-66),858-267,u,230);
 mist(u,680,.4);
 cap('Di dalam kebun...',1.0,2.6,96);cap('tidak ada siapa-siapa.',2.7,4.3,96);
 cap('Rian? Kok kosong?',4.4,5.75,96)});

// 9 — ia berdiri; musik berhenti
scene('berdiri',5.5,{bgm:'stop',amb:'malam',alas:['angin'],foot:[3.05,4.25],
 efek:{hantam:[2.8],sengat:[2.8],napas:[4.7]},heart:.85},u=>{
 skyBG(u*2,452,.84);cam(X,800,505,.92);
 bambu(260,866,1.25,9,37,1);bambu(1360,866,1.25,9,41,1);tanah(788,'#0d2118');
 const rise=ss(1.1,2.8,u),gx=1060-rise*30,gs=.79+rise*.13;
 bay(gx,862,120);
 lit(X,c=>genderuwo(c,{x:gx,y:858,s:gs,t:u,crouch:.62*(1-rise),reach:ss(3.2,4.6,u)*.85,eyes:1}),
  {tint:()=>'#6d8d84',rim:'#c8f4f6',rx:3,ry:2,ra:.65});
 mata(gx,858-(718-16*(1-rise))*gs,gs);
 const back=ss(2.8,4.4,u),bx=620-back*130,ph=u*TAU/.8;bay(bx,860,60);
 fig(DIMAS,bx,858,.8,{flip:u>4.55?1:0,ph,am:u>4.55?1.2:0,lean:-.08+ss(4.55,5.1,u)*.24,
  head:-.14,h1:[70,-320],p1:'open',a1:-.8,h2:[-40,-290],hold:c=>lantern(c,82,-320,u,.22)});
 lentera(bx+(u>4.55?-56:56),858-256,u,215);
 mist(u,690,.36);
 cap('Itu... bukan Rian!',3.4,5.2,96)});

// 10 — lari ke pos; Mbah berteriak
scene('kejar',5.3,{bgm:'kejar',bgmv:.55,amb:'malam',alas:['angin'],run:1,
 foot:[.5,1.25,2.0,2.75,3.5,4.25],efek:{kentongan:[4.45]}},u=>{
 desa(u,{pos:360,posS:.9,treeX:1420,treeS:.85,bambuX:1180,bambuN:7,bambuDark:1});
 const s=shake(u,[.5,1.25,2,2.75,3.5,4.25],4);
 const gx=1230-u*46;bay(gx,862,118);
 lit(X,c=>genderuwo(c,{x:gx+s[0],y:858+s[1],s:1.02,t:u*1.6,reach:.55,eyes:1}),
  {tint:()=>'#5f7f78',rim:'#b6eef2',rx:3,ry:2,ra:.6});
 mata(gx,858-718*1.02,1.02);
 const bx=985-u*74,ph=u*TAU/.62;bay(bx,860,60);
 fig(DIMAS,bx,858,.8,{flip:1,ph,am:1.4,lean:.18,head:-.06,wind:1.6,
  h1:[104,-336+Math.sin(ph)*26],p1:'fist',h2:[-24-Math.sin(ph)*60,-292],
  hold:c=>lantern(c,116,-336+Math.sin(ph)*26,u,-.4)});
 lentera(bx-84,858-269,u,220);
 bay(430,860,60);
 fig(MBAH,430,858,.8,{head:-.04,h1:[112,-398],p1:'open',a1:-1.2,h2:[24,-300]});
 cap('Suara Mbah berteriak dari pos.',.6,2.8,96);cap('Jangan menoleh! Lari!',2.9,4.5,96)});

// 11 — aman di pos; kalimat yang membalikkan
scene('aman',7.1,{bgm:'lega',bgmv:.5,amb:'malam',alas:['jangkrik','angin'],efek:{kentongan:[.35]}},u=>{
 desa(u,{pos:800,treeX:1380,treeS:.82,bambuX:130,bambuN:6});
 bay(600,860,62);bay(985,860,60);
 fig(MBAH,600,858,.82,{head:.03,h1:[104,-372],p1:'open',a1:-.9,h2:[30,-300]});
 const pant=Math.sin(u*5.2)*.035;
 fig(DIMAS,985,858,.8,{flip:1,lean:.16+pant,head:.22,h1:[58,-286],p1:'open',h2:[-36,-272],
  hold:c=>lantern(c,70,-286,u,.16)});
 lentera(985-46,858-229,u,205);glow(X,800,560,250,'255,180,80',.32);
 cap('Di pos, kuceritakan semuanya.',.5,2.7,96);cap('Mbah diam.',2.8,3.9,96);
 cap('Rian sudah pulang',4.0,5.4,96);cap('sejak maghrib, Dim.',5.5,6.9,96)});

// 12 — pagi; Rian asli
scene('pagi',9.4,{bgm:'lega',bgmv:.55,amb:'none',birds:.6,fadeIn:.6},u=>{
 dawnBG(u,.86,800);cam(X,800,500,.92);rumahDi('panggung',1180,818,.66,.4);
 beringin(240,858,.8,u);tanah(788,'#4a4030');mist(u,680,.22);
 bay(590,860,60);bay(985,860,60);
 fig(RIAN,590,858,.8,{head:.02,h1:[86,-332+Math.sin(u*2)*8],p1:'open',a1:-.7,h2:[-30,-285]});
 fig(DIMAS,985,858,.8,{flip:1,head:.1,h1:[62,-302],p1:'open',h2:[-28,-282]});
 cap('Paginya Rian datang.',.5,2.0,96);cap('Mukamu pucat, katanya.',2.1,3.7,96);
 cap('Semalam kamu ke kebun?',3.8,5.4,96);cap('tanyaku. Enggak.',5.5,6.9,96);
 cap('Aku tidur di rumah.',7.0,8.65,96)});

// 13 — malam berikutnya, mengunci pintu
scene('kunci',7.6,{bgm:'sunyi',bgmv:.5,amb:'malam',alas:['jam','jangkrik'],efek:{ketuk:[7.05]}},u=>{
 const cm=()=>cam(X,800,470,.92);
 ruang('bambu',u,{rain:0,lamp:.92,cam:cm,behind:()=>{cm();beringin(1260,880,.72,u);bambu(1010,880,.8,5,43,1)}});
 cam(X,800,470,.92);bay(620,856,72,.45);
 const lock=ss(4.2,5.4,u);
 fig(DIMAS,620,854,.94,{flip:1,head:.05,h1:[96,-372+lock*22],p1:'fist',h2:[-30,-292]},1);
 motes(X,u,420,220,760,460);
 cap('Malam berikutnya,',.6,2.0,96);cap('kukunci semua pintu.',2.1,3.8,96);
 cap('Sudah kukunci.',3.9,5.1,96);cap('Semua... sudah kukunci.',5.2,6.75,96)});

// 14 — suara Dimas sendiri dari teras
scene('teras',8.3,{bgm:'stop',amb:'malam',alas:['angin'],foot:[4.95,5.75,6.55],
 efek:{ketuk:[.65],napas:[6.9]},heart:.8},u=>{
 const cm=()=>cam(X,800,470,.92),a=ss(4.6,6.0,u);
 ruang('bambu',u,{rain:0,lamp:.78,cam:cm,behind:()=>{cm();beringin(1300,884,.74,u);
   if(a){lit(X,c=>genderuwo(c,{x:1246,y:884,s:.82,t:u,crouch:.28,eyes:ss(5.2,6.0,u)}),
     {tint:()=>'#54746e',rim:'#b6eef2',rx:3,ry:2,ra:.5,a:a*.97});
    mata(1246,884-712*.82,.82,ss(5.2,6.0,u))}}});
 cam(X,800,470,.92);bay(600,856,72,.45);
 const freeze=ss(1.2,1.7,u);
 fig(DIMAS,600,854,.94,{head:-.04-freeze*.05,lean:-.03*freeze,
  h1:[74,-330-freeze*34],p1:'open',a1:-.9,h2:[-42,-292]},1);
 motes(X,u,420,220,700,460);
 cap('Suaraku sendiri memanggil',.8,2.6,96);cap('dari teras.',2.7,3.7,96);
 cap('Mbah... ini Dimas.',3.8,5.55,96);
 cap('Tapi aku...',5.75,6.9,96);cap('ada di dalam.',7.0,8.15,96)});

// 15 — hitam, lalu wajahnya
scene('muka',2.75,{amb:'none',efek:{napas:[.5],sengat:[.38]}},u=>{
 X.setTransform(1,0,0,1,0,0);X.fillStyle='#000';X.fillRect(0,0,1280,720);
 if(u>.35){const k=ss(.35,.75,u);cam(X,640,360,1);
  lit(X,c=>genderuwo(c,{x:640,y:1206,s:1.28,t:u*.7,reach:.35,eyes:k}),
   {tint:()=>'#7d9a92',rim:'#c8f4f6',rx:3,ry:2,ra:.7,a:k});
  mata(640,1206-718*1.28,1.28,k);
  wash('#000',Math.max(0,1-k)*.9+ss(2.45,2.75,u)*.85)}});

// 16 — judul
scene('judul',4.6,{bgm:'mistis',bgmv:.8,amb:'malam',alas:['jangkrik','angin'],bell:[.5]},u=>{
 if(!TT.ok){title('YANG MENYAHUT','KALAU DIPANGGIL, JANGAN MENYAHUT');TT.ok=1}
 desa(u,{treeX:1120,treeS:1.05,bambuX:210,bambuN:8});
 wash('#03060f',.46);
 const s=.96+u*.008;rawST.call(X,s,0,0,s,640-640*s,350-350*s);
 X.globalAlpha=ss(.4,1.5,u);X.drawImage(TT,0,0);X.globalAlpha=1;
 wash('#000',Math.max(1-ss(0,.8,u),ss(3.9,4.55,u)))});
