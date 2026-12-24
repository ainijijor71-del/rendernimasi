// Loaded last: timeline, bloom, vignette, grain, fades. render(t, frame) draws one frame.
let acc=0;for(const s of SC){s.t0=acc;acc+=Math.round(s.dur*30)/30}const DUR=acc;
const BL=mk(180,320),bl=g2(BL);
function render(t,fi){let s=SC[SC.length-1];for(const q of SC)if(t<q.t0+Math.round(q.dur*30)/30-1e-6){s=q;break}const u=t-s.t0;X.setTransform(1,0,0,1,0,0);X.globalAlpha=1;X.globalCompositeOperation='source-over';X.filter='none';X.fillStyle='#000';X.fillRect(0,0,W,H);CAP=[];setCam(s.name,u);s.f(u);V={Z:1,fx:640,fy:360,r:0};DF=0;
 X.setTransform(1,0,0,1,0,0);bl.globalCompositeOperation='copy';bl.filter='blur(6px) brightness(.9)';bl.drawImage(cv,0,0,180,320);X.globalCompositeOperation='screen';X.globalAlpha=.16;X.drawImage(BL,0,0,W,H);X.globalCompositeOperation='source-over';X.globalAlpha=1;X.drawImage(vig,0,0);X.globalAlpha=.38;X.drawImage(grain[Math.floor(fi/2)%4],0,0);X.globalAlpha=1;
 if(s.ev.fadeIn)wash('#000',1-ss(0,s.ev.fadeIn,u));if(s.ev.fadeOut)wash('#000',ss(s.dur-s.ev.fadeOut,s.dur-.05,u));
 if(s.name=='judul'){const a=ss(.4,1.5,u)*(1-ss(3.9,4.55,u));X.save();X.setTransform(1,0,0,1,0,0);X.globalAlpha=a;X.textAlign='center';X.lineJoin='round';
  X.fillStyle='rgba(2,4,10,.34)';X.fillRect(0,0,720,1280);
  X.font='700 104px "TeX Gyre Bonum","Bookman Old Style",serif';X.letterSpacing='8px';
  const grad=X.createLinearGradient(0,430,0,700);grad.addColorStop(0,'#fff0b8');grad.addColorStop(.45,'#f3b53e');grad.addColorStop(.6,'#c9731c');grad.addColorStop(1,'#ffcf6a');
  X.shadowColor='rgba(0,0,0,.9)';X.shadowBlur=26;X.strokeStyle='#2a0f06';X.lineWidth=13;
  X.strokeText('YANG',364,560);X.strokeText('MENYAHUT',364,680);X.shadowBlur=0;X.fillStyle=grad;
  X.fillText('YANG',364,560);X.fillText('MENYAHUT',364,680);
  X.letterSpacing='5px';X.font='400 27px "Anonymous Pro"';X.fillStyle='#f1e3c8';X.shadowColor='#000';X.shadowBlur=8;
  X.fillText('KALAU DIPANGGIL,',362,770);X.fillText('JANGAN MENYAHUT',362,812);X.restore()}
 drawCaps(u)}
