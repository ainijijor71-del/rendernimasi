// Living arms. orang(c,{gaya:'takut',...}) or a sequence gaya:[[0,'santai'],[2.5,'kaget'],[3.4,'takut']] (seconds in the scene).
let UU=0;// scene time, set by render()
const _jari={open:[[-8,-.32,-.18,22],[-3,-.1,0,27],[2,.1,.14,26],[7,.3,.42,21]],telapak:[[-7,-.1,-.06,23],[-2,-.02,.02,27],[3,.04,.08,26],[8,.12,.2,21]],
 rileks:[[-6,.12,.75,21],[-2,.18,.9,24],[3,.26,1.05,22],[7,.36,1.2,18]],tekuk:[[-7,-.25,1.3,20],[-2,-.05,1.45,22],[3,.15,1.6,20],[7,.3,1.7,17]],tunjuk:[[-7,-.04,0,30],[-1,.6,2.6,17],[4,.7,2.7,16],[8,.8,2.8,14]]};
const _handLama=hand;
hand=function(c,x,y,a,pose,s=1){if(pose=='sembunyi')return;const J=_jari[pose];if(!J)return _handLama(c,x,y,a,pose,s);const rl=pose=='rileks'||pose=='tekuk',m=rl&&Math.cos(a)<.35?-1:1;// fingers fall with gravity
 c.save();c.translate(x,y);c.rotate(a);c.scale(s,s*m);c.fillStyle=c.strokeStyle=SK;c.lineCap=c.lineJoin='round';c.beginPath();c.ellipse(9,0,14,10,0,0,TAU);c.fill();for(const[yy,a1,a2,l]of J){const mx=17+Math.cos(a1)*l*.5,my=yy+Math.sin(a1)*l*.5;c.lineWidth=6.6;c.beginPath();c.moveTo(14,yy*.9);c.lineTo(mx,my);c.lineWidth=5.6;c.lineTo(mx+Math.cos(a1+a2)*l*.52,my+Math.sin(a1+a2)*l*.52);c.stroke()}c.lineWidth=6.6;c.beginPath();c.moveTo(5,-6);rl?c.quadraticCurveTo(14,-13,23,-9):c.quadraticCurveTo(13,-17,23,-20);c.stroke();c.restore()};
const _S=Math.sin,_g=(h1,h2,x={})=>({h1,h2,p1:'rileks',p2:'rileks',a1:0,a2:0,b1:1,b2:1,head:0,lean:0,...x});
// each returns hand targets in figure units; t seconds, ph walk phase, am stride
const GAYA={
 santai:(t)=>_g([-16+_S(t*.9)*4,-234],[24+_S(t*.8+1)*4,-237]),
 jalan:(t,ph,am)=>{const k=70*Math.min(1,am/.8),f=s=>{const q=_S(s);return[-14-q*k,-240+(q<0?-q*30:-q*-10)]};const a=f(ph),b=f(ph+Math.PI);b[0]+=34;return _g(a,b,{head:_S(ph*2)*.012})},
 lari:(t,ph)=>{const f=s=>{const q=_S(s);return[8-q*84,-318-Math.max(0,-q)*54]};const a=f(ph),b=f(ph+Math.PI);b[0]+=26;return _g(a,b,{p1:'fist',p2:'fist'})},
 mengendap:(t,ph)=>_g([62+_S(ph)*10,-330+_S(t*2.1)*5],[96+_S(ph+2)*10,-352],{p1:'tekuk',p2:'telapak',a2:-.7,lean:.07,head:-.03}),
 takut:t=>{const n=_S(t*31)*1.6;return _g([46+n,-398],[62-n,-410],{p1:'tekuk',p2:'tekuk',a1:.2,a2:.2,head:-.06+_S(t*27)*.006,lean:-.035})},
 kaget:t=>_g([84,-476+_S(t*29)*1.5],[104,-452],{p1:'open',p2:'open',a1:-.5,a2:-.5,head:-.13,lean:-.07}),
 tutupmulut:t=>_g([60,-494+_S(t*24)*1],[26,-352],{p1:'telapak',a1:-.5,p2:'fist',head:-.03,lean:-.03}),
 menangis:t=>_g([54,-530+_S(t*5)*4],[66,-522+_S(t*5)*4],{p1:'telapak',p2:'telapak',a1:.1,a2:.1,head:.2,lean:.06}),
 peluk:t=>_g([44,-344],[-22,-352+_S(t*22)*1.2],{p1:'telapak',p2:'telapak',head:.08,lean:.03}),
 cemas:t=>_g([56+_S(t*4.2)*6,-326],[68-_S(t*4.2)*6,-332],{p1:'tekuk',p2:'tekuk',head:.06}),
 garuk:t=>_g([-50+_S(t*13)*4,-560+_S(t*13+1)*3],[24,-238],{p1:'tekuk',b1:-1,head:.05}),
 pinggang:t=>_g([-6,-292],[28,-292],{p1:'fist',p2:'fist',head:-.02+_S(t*.7)*.02}),
 saku:t=>_g([4,-262],[26,-262],{p1:'sembunyi',p2:'sembunyi',head:.03+_S(t*.6)*.03}),
 tas:t=>_g([10,-372],[24+_S(t)*4,-238],{p1:'fist',a1:-.3}),
 telepon:t=>_g([10,-524],[40,-300+_S(t*1.4)*12],{p1:'fist',head:.05+_S(t*1.1)*.02,hp:-.35}),
 lihathp:t=>_g([66,-366+_S(t*1.2)*3],[24,-238],{p1:'fist',head:.17,hp:.3}),
 bawa:(t,ph,am)=>{const b=GAYA.jalan(t,ph,am||0).h2;return _g([80+_S(ph||t)*5,-322],am?b:[24,-238],{p1:'fist'})},
 sorot:(t,ph)=>_g([104+_S(t*.8)*6,-352+_S(t*1.1)*9],[24-_S(ph)*30,-244],{p1:'fist',a1:_S(t*1.1)*.06}),
 tunjuk:t=>_g([160,-446+_S(t*2.2)*4],[24,-238],{p1:'tunjuk',lean:.03}),
 raih:t=>_g([146+_S(t*1.6)*6,-470+_S(t*9)*2],[30,-262],{p1:'open',lean:.05}),
 ketuk:t=>{const q=Math.max(0,_S(t*11))*(t%1.6<.95?1:0);return _g([118+q*22,-452],[24,-238],{p1:'fist'})},
 lambai:t=>_g([78+_S(t*7)*18,-556],[24,-238],{p1:'open',a1:_S(t*7+.6)*.35}),
 dengar:t=>_g([2,-526],[40,-300],{p1:'telapak',a1:.2,head:-.08,lean:.05}),
 tolak:t=>_g([128,-430+_S(t*25)*1.6],[138,-404],{p1:'telapak',p2:'telapak',a1:-1.25,a2:-1.25,head:-.06,lean:-.05})};
const _mix=(a,b,k)=>{const o={...(k<.5?a:b)},L=(x,y)=>lerp(x,y,k);for(const q of['h1','h2'])o[q]=[L(a[q][0],b[q][0]),L(a[q][1],b[q][1])-_S(k*Math.PI)*10];for(const q of['a1','a2','b1','b2','head','lean'])o[q]=L(a[q],b[q]);return o};
function pakaiGaya(o){let g=o.gaya;const bebas=!o.h1&&!o.h2;if(!g&&!bebas)return o;const ph=o.ph||0,am=o.am||0,t=(o.t??UU)+(o.beda||0)*3.7;if(!g)g=am>1.1?'lari':am>.15?'jalan':'santai';
 const get=n=>{if(!GAYA[n])throw Error('gaya tidak dikenal: '+n+' (pilih: '+Object.keys(GAYA).join(', ')+')');return GAYA[n](t,ph,am)};let q;if(typeof g=='string')q=get(g);else{let i=0;while(i+1<g.length&&UU>=g[i+1][0])i++;q=get(g[i][1]);if(i>0){const cepat=['kaget','tutupmulut'].includes(g[i][1])?.22:.5,k=cl((UU-g[i][0])/cepat);if(k<1){const e=1+2.1*(k-1)**3+1.1*(k-1)**2;q=_mix(get(g[i-1][1]),q,e)}}}
 const nf=_S(t*1.75)*2.2;// breathing
 const r={...o,h1:o.h1||[q.h1[0]+wob(t*.5+2)*2,q.h1[1]+nf],h2:o.h2||[q.h2[0]+wob(t*.45)*2,q.h2[1]+nf*.8],p1:o.p1||q.p1,p2:o.p2||q.p2,a1:o.a1??q.a1,a2:o.a2??q.a2,b1:o.b1??q.b1,b2:o.b2??q.b2,head:(o.head||0)+q.head+wob(t*.35+1)*.012,lean:(o.lean||0)+q.lean};
 if(q.hp!==undefined&&!o.hold)r.hold=(c,x,y)=>hp(c,x+12,y-14,q.hp);if(r.hold){const H=r.hold,p=r.h1;r.hold=c=>H(c,p[0],p[1])}return r}
for(const n of['orang','boy','nenek']){const f=eval(n);eval(n+'=function(c,o){return f(c,pakaiGaya(o))}')}
