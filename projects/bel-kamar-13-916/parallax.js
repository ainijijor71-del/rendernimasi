// Layered worlds. Each layer is [depth, blur, painter]; depth 0 = fixed sky, 1 = where the hero walks, above 1 = in front of the lens.
const _lap=f=>{const o=mk(3200,900),c=g2(o);f(c,rng(91));paint(c,3200,900,.4);o.dof=1;return o};
const _langit=(c,R)=>{c.fillStyle=lin(c,0,0,0,680,[0,'#0a1230'],[.4,'#143350'],[.75,'#25697c'],[1,'#6cc4c0']);c.fillRect(0,0,3200,900);for(let i=0;i<26;i++)cloud(c,R()*3200,40+(i%13)*30,400+R()*400,70+R()*60,['#0b1534','#3a4a80','#1c4060'][i%3],.55,R);glow(c,1850,560,560,'120,225,215',.6)};
const _gunung=(c,R)=>{for(const[x,s]of[[1850,1],[420,.6],[2900,.7]]){c.save();c.translate(x,650);c.scale(s*1.25,s*1.25);c.fillStyle=lin(c,0,-330,0,0,[0,'#153352'],[1,'#2f7c8a']);c.fill(P('M-460 30C-260 -40 -110 -200 -30 -290C-14 -302 0 -290 14 -296C34 -304 40 -290 52 -280C130 -170 270 -50 500 30Z'));c.fillStyle='rgba(130,215,215,.2)';c.fill(P('M14 -296C34 -304 40 -290 52 -280C130 -170 270 -50 500 30H210C120 -80 50 -190 14 -296Z'));c.restore()}c.fillStyle='#3f8f99';c.fillRect(0,672,3200,230);for(let i=0;i<9;i++)cloud(c,R()*3200,630,560,50,'#9fe0da',.35,R)};
const _bukit=(c,R)=>{c.fillStyle='#1b5463';for(let i=0;i<150;i++){c.beginPath();c.arc(i*22,664-R()*20,20+R()*22,0,TAU);c.fill()}for(let i=0;i<13;i++)palm(c,60+i*250+R()*120,680,150+R()*90,'#164957',R);c.fillStyle=lin(c,0,664,0,900,[0,'#246a70'],[1,'#123c46']);c.fillRect(0,664,3200,240)};
const _rumput=(c,R,y,n,cols)=>{for(let i=0;i<n;i++){const x=R()*3200,b=y+R()*10;c.strokeStyle=cols[i%cols.length];c.lineWidth=2;c.beginPath();c.moveTo(x,b);c.lineTo(x+R()*8-4,b-8-R()*16);c.stroke()}};
const _jalan=(c,R)=>{c.fillStyle=lin(c,0,772,0,900,[0,'rgba(18,52,58,0)'],[.14,'#143c44'],[1,'#07131c']);c.fillRect(0,772,3200,130);for(let i=0;i<26;i++){const x=R()*3200,y=822+R()*60,a=60+R()*120;c.globalAlpha=.6;c.fillStyle=lin(c,0,y-10,0,y+12,[0,'#4d9fa3'],[1,'#184750']);c.beginPath();c.ellipse(x,y,a,a*.08,0,0,TAU);c.fill()}c.globalAlpha=1};
const _rmh=(c,k,x,y,s)=>{c.save();c.translate(x,y);c.scale(s,s);c.drawImage(S[k],-540,-684);c.restore()};
const _tengah=(c,R)=>{c.fillStyle=lin(c,0,712,0,900,[0,'rgba(24,74,80,0)'],[.12,'#184a50'],[1,'#0d2a33']);c.fillRect(0,712,3200,190);_rumput(c,R,722,700,['#123c44','#1d5a58'])};
const _daun=(c,xs)=>{for(const x of xs){banana(c,x,-150,560,.6,'#030c14','#0d2630');banana(c,x+200,-170,480,1.4,'#030c14','#0d2630')}};
const DUNIA={
 makam:k=>[[.06,0,_langit],[.16,0,_gunung],[.34,0,_bukit],
  [.6,0,(c,R)=>{_rmh(c,k||'house',2140,724,.55);for(let i=0;i<27;i++)nisan(c,50+i*122+R()*50,716+R()*14,.62+R()*.15,i,R);_tengah(c,R)}],
  [1,0,(c,R)=>{for(const x of[380,1180,2020,2820])kamboja(c,x,770,1.15,R);for(let i=0;i<13;i++)nisan(c,150+i*240+R()*70,780+R()*10,1.15+R()*.3,i+1,R);_jalan(c,R)}],
  [1.9,4,(c)=>{_daun(c,[250,1050,2250]);for(const x of[720,1650,2050,2900]){c.save();c.translate(x,985);c.scale(2.1,2.1);c.fillStyle='#02090f';c.fill(P(x%4?'M-26 4V-70C-26 -84 -18 -88 -12 -92C-8 -104 8 -104 12 -92C18 -88 26 -84 26 -70V4Z':'M-20 4L-24 -78C-14 -88 -8 -88 0 -108C8 -88 14 -88 24 -78L20 4Z'));c.restore()}}]],
 kampung:k=>[[.06,0,_langit],[.16,0,_gunung],[.34,0,_bukit],
  [.6,0,(c,R)=>{for(const[q,x,s]of[['house',560,.55],[k||'panggung',1700,.68],['house',2700,.5]])_rmh(c,q,x,726,s);_tengah(c,R)}],
  [1,0,(c,R)=>{for(const x of[330,1240,2260,2980]){for(let i=0;i<6;i++)banana(c,x+i*6,600-i*14,230+R()*60,-2.75+i*.5,['#0e3038','#15454a','#1c5a58'][i%3],'#2f7d74');c.strokeStyle='#0c232b';c.lineWidth=26;c.beginPath();c.moveTo(x+10,785);c.quadraticCurveTo(x,690,x+16,590);c.stroke()}for(let q=0;q<3;q++)for(let i=0;i<11;i++){const x=600+q*930+i*34;c.fillStyle='#3a2c28';c.fillRect(x,700+R()*8,9,86);if(i<10){c.fillRect(x,722,36,6);c.fillRect(x,752,36,6)}}_jalan(c,R)}],
  [1.9,4,(c)=>{_daun(c,[300,1500,2500]);for(const x of[900,2100]){c.fillStyle='#030b12';for(let i=0;i<4;i++)c.fillRect(x+i*74,740+i%2*16,30,180);c.fillRect(x-20,790,290,20)}}]],
 kota:()=>[[.05,0,(c,R)=>{c.fillStyle=lin(c,0,0,0,700,[0,'#0c1030'],[.45,'#2a2454'],[.8,'#7a3f62'],[1,'#d07a56']);c.fillRect(0,0,3200,900);for(let i=0;i<20;i++)cloud(c,R()*3200,60+(i%10)*36,420+R()*300,70+R()*50,['#141538','#4a3468','#8a4a6a'][i%3],.5,R)}],
  ...[[.16,'#3a2c56',400,.72],[.34,'#241f45',290,.66]].map(([p,col,hh,th])=>[p,0,(c,R)=>{for(let x=-20;x<3200;){const w=70+R()*110,h=hh*(.45+R()*.7),y=790;c.fillStyle=col;c.fillRect(x,y-h,w,h+120);if(R()>.6)c.fillRect(x+w*.4,y-h-34,4,34);for(let a=9;a<w-11;a+=17)for(let b=14;b<h-8;b+=21)if(R()>th){c.fillStyle=R()>.25?'rgba(255,205,120,.75)':'rgba(160,220,255,.65)';c.fillRect(x+a,y-h+b,7,10)}x+=w+R()*30}}]),
  [1,0,c=>c.drawImage(S.gang,0,0)],
  [1.9,4,(c)=>{c.fillStyle='#07060f';for(const x of[420,1500,2560]){c.fillRect(x,-20,46,940);c.fillRect(x-90,70,230,16)}c.strokeStyle='#07060f';c.lineWidth=7;for(let i=0;i<3;i++){c.beginPath();c.moveTo(0,60+i*26);for(const x of[420,1500,2560,3200])c.quadraticCurveTo(x-420,170+i*30,x,72+i*20);c.stroke()}for(const x of[900,2050]){c.beginPath();c.moveTo(x,920);c.lineTo(x+16,800);c.quadraticCurveTo(x+110,770,x+210,800);c.lineTo(x+240,920);c.fill()}}]]};
const _dc={};
// dunia(name,{u,scroll,cy,z,kuat,rumah,jauh,hero}): scroll -800..800. jauh/hero draw figures in world x (centre of screen = 1600+scroll; for jauh 1600+scroll*depth)
function dunia(nama,o={}){const key=nama+(o.rumah||''),L=_dc[key]||(_dc[key]=DUNIA[nama](o.rumah).map(([p,b,f])=>[p,b,_lap(f)])),s=o.scroll||0,z=o.z||.86,cy=o.cy??480,kk=o.kuat??1;
 for(const[p,b,im]of L){const q=1+(p-1)*kk,set=()=>{PAR=q;WT(z,0,0,z,360-(1600+s*q)*z,640-cy*z)};
  if(p==1&&o.jauh){PAR=1+(.6-1)*kk;WT(z,0,0,z,360-(1600+s*PAR)*z,640-cy*z);X.save();o.jauh(1600+s*PAR);X.restore()}
  if(p>1){if(o.hero){PAR=1;WT(z,0,0,z,360-(1600+s)*z,640-cy*z);X.save();o.hero(1600+s);X.restore()}if(o.depan===0)continue}
  set();X.save();if(b)X.filter=`blur(${(b*Math.sqrt(V.Z)).toFixed(1)}px)`;X.drawImage(im,0,0);if(p>1){X.drawImage(im,3200,0);X.drawImage(im,-3200,0)}X.restore();
  if(p==1&&o.nyala!==undefined){wash('#02060c',(1-o.nyala)*.72)}
  if(p==.34&&o.kabut!==0&&nama!='kota'&&nama!='rusun'){PAR=1;mist(o.u||0,545,.35)}}
 PAR=1}
// ---- more worlds
const _batang=(c,R,n,y,wmin,wmax,cols,rim)=>{for(let i=0;i<n;i++){const x=(i+.2+R()*.6)*3200/n,w=wmin+R()*(wmax-wmin),b=R()*40-20;c.fillStyle=cols[i%cols.length];c.beginPath();c.moveTo(x-w*1.25,y+14);c.bezierCurveTo(x-w*.5,y-60,x-w*.5+b,y-300,x-w*.55+b*2,-40);c.lineTo(x+w*.45+b*2,-40);c.bezierCurveTo(x+w*.5+b,y-300,x+w*.5,y-60,x+w*1.4,y+14);c.fill();if(rim){c.strokeStyle=rim;c.lineWidth=2.4;c.beginPath();c.moveTo(x+w*.9,y-18);c.bezierCurveTo(x+w*.5,y-90,x+w*.5+b,y-300,x+w*.45+b*2,-40);c.stroke()}if(w>30){c.strokeStyle='rgba(3,12,18,.5)';c.lineWidth=2;for(let k=0;k<4;k++){const q=x-w*.3+k*w*.2;c.beginPath();c.moveTo(q,y-20);c.bezierCurveTo(q+b*.5,y-200,q+b,y-400,q+b*2,-20);c.stroke()}c.strokeStyle=cols[0];for(let k=0;k<5;k++){const q=x-w+R()*w*2;c.lineWidth=2+R()*3;c.beginPath();c.moveTo(q,-20);c.quadraticCurveTo(q+16,120+R()*120,q-6+R()*20,200+R()*240);c.stroke()}}}};
const _langitKota=k=>DUNIA.kota().slice(0,3);
const _aspal=(c,R)=>{c.fillStyle='#2b2740';c.fillRect(0,770,3200,140);c.fillStyle='#4b4560';c.fillRect(0,764,3200,12);for(let i=0;i<34;i++){const a=R()*3200,b=808+R()*76,r=50+R()*120;c.globalAlpha=.45;c.fillStyle=lin(c,0,b-9,0,b+10,[0,'#a06a72'],[1,'#3a3654']);c.beginPath();c.ellipse(a,b,r,r*.07,0,0,TAU);c.fill()}c.globalAlpha=1};
const _pagar=(c,xs,y,h,col,n=12,g=34)=>{c.fillStyle=col;for(const x of xs){for(let i=0;i<n;i++){c.fillRect(x+i*g,y-h,7,h+30);c.beginPath();c.moveTo(x+i*g-5,y-h);c.lineTo(x+i*g+3.5,y-h-20);c.lineTo(x+i*g+12,y-h);c.fill()}c.fillRect(x-6,y-h+16,n*g,8);c.fillRect(x-6,y-26,n*g,8)}};
Object.assign(DUNIA,{
 hutan:k=>[[.06,0,_langit],[.2,0,(c,R)=>{_batang(c,R,34,690,8,18,['#2c6f7c','#276472'],0);c.fillStyle='#2c6f7c';c.fillRect(0,690,3200,220)}],
  [.38,0,(c,R)=>{_batang(c,R,24,706,14,28,['#1b4f5e','#174656'],0);leafBlob(c,800,40,300,90,'#1b4f5e',R);leafBlob(c,2300,30,320,90,'#174656',R);c.fillStyle='#194a56';c.fillRect(0,706,3200,200)}],
  [.6,0,(c,R)=>{if(k)_rmh(c,k,1950,730,.5);_batang(c,R,12,728,20,36,['#113640','#0f303b'],'rgba(110,190,190,.2)');_tengah(c,R)}],
  [1,0,(c,R)=>{_batang(c,R,8,790,40,64,['#0b2129','#0a1d26'],'rgba(130,215,215,.4)');_rumput(c,R,780,900,['#0d2c33','#1d5a58','#164346']);_jalan(c,R)}],
  [1.9,4,(c,R)=>{_daun(c,[500,2200]);for(const x of[300,1700,2900]){c.fillStyle='#02080d';c.fillRect(x,-20,90+R()*30,960)}}]],
 kolonial:()=>[[.06,0,_langit],[.16,0,_gunung],[.34,0,_bukit],
  [.6,0,(c,R)=>{_rmh(c,'kolonial',1700,730,1.02);for(const x of[420,820,2560,2950])kamboja(c,x,735,.8,R);_tengah(c,R)}],
  [1,0,(c,R)=>{_pagar(c,[120,560,2010,2450,2890],786,120,'#0f2830');for(const x of[1010,1960]){c.fillStyle=lin(c,x,0,x+60,0,[0,'#5f7d86'],[1,'#a9c2c0']);c.fillRect(x,600,60,190);c.fillRect(x-9,586,78,18);c.beginPath();c.arc(x+30,566,22,0,TAU);c.fill()}_jalan(c,R)}],
  [1.9,4,c=>{_daun(c,[350,2350]);_pagar(c,[800,1750],930,150,'#030b12',7,58)}]],
 rusun:()=>[..._langitKota(),
  [.6,0,(c,R)=>{for(const[x,s]of[[560,1.02],[1640,1.18],[2700,1.0]])_rmh(c,'rusun',x,764,s);c.fillStyle='#322d48';c.fillRect(0,752,3200,150)}],
  [1,0,(c,R)=>{_aspal(c,R);for(const x of[330,1130,1980,2760]){c.fillStyle='#17141f';c.fillRect(x,330,12,446);c.fillRect(x,330,80,8);c.fillStyle='#fff0c0';c.fillRect(x+48,337,36,8);c.save();c.globalCompositeOperation='screen';c.fillStyle=lin(c,0,340,0,780,[0,'rgba(255,220,150,.4)'],[1,'rgba(255,220,150,.03)']);c.beginPath();c.moveTo(x+50,345);c.lineTo(x+82,345);c.lineTo(x+190,790);c.lineTo(x-60,790);c.fill();c.restore()}_pagar(c,[560,2200],776,74,'#1c1830',11,30)}],
  [1.9,4,c=>{c.fillStyle='#07060f';for(const x of[380,1560,2640])c.fillRect(x,-20,70,960);for(const x of[950,2100]){c.beginPath();c.moveTo(x,920);c.lineTo(x+16,800);c.quadraticCurveTo(x+110,770,x+210,800);c.lineTo(x+240,920);c.fill()}}]],
 ...Object.fromEntries([['sekolah','sekolah'],['rumahsakit','lorong']].map(([n,k])=>[n,()=>[[1,0,c=>c.drawImage(S[k],0,0)],[1.7,5,c=>{for(const x of[250,1300,2350]){c.fillStyle=lin(c,x,0,x+130,0,[0,'#04080c'],[1,'#122229']);c.fillRect(x,-20,130,960)}c.fillStyle='#050b10';for(const x of[760,1850,2850]){c.fillRect(x,800,250,24);c.fillRect(x,716,250,46);c.fillRect(x+16,820,16,130);c.fillRect(x+216,820,16,130)}}]]]))});
// blurred object close to the lens, for rooms and doorways. Call after the people. geser = slow drift in px.
function depanKamera(jenis,o={}){const g=o.geser||0;PAR=1.7;X.save();X.filter=`blur(${o.blur||9}px)`;WT(1,0,0,1,g,0);const D='#05040a';X.fillStyle=D;
 if(jenis=='kusen'){X.fillRect(-400,-300,510,1400);X.fillRect(1190,-300,500,1400);X.fillRect(-400,-300,2100,340);X.fillStyle='rgba(150,90,50,.5)';X.fillRect(106,40,5,900);X.fillRect(1187,40,5,900)}
 if(jenis=='tirai')X.fill(P('M-400 -300H260C240 -60 250 120 170 300C120 420 110 600 130 1000H-400Z'));
 if(jenis=='tanaman'){for(let i=0;i<9;i++){X.save();X.translate(1290,900);X.rotate(-2.75+i*.2);X.beginPath();X.moveTo(0,0);X.quadraticCurveTo(200,-48,430,0);X.quadraticCurveTo(200,48,0,0);X.fill();X.restore()}}
 if(jenis=='kursi'){X.fillRect(60,470,26,600);X.fillRect(300,470,26,600);X.fillRect(50,470,290,40);X.fillRect(60,560,266,30);X.fillRect(40,690,320,40)}
 X.restore();PAR=1}
