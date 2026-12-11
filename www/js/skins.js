'use strict';
/* أدوات الرسم المشتركة + ألوان الطائر + 20 زياً تمزج الكلاسيكي بالحديث بزخارف الحضارة العراقية (على الجسم والرقبة والظهر فقط، بلا أي شيء على الرأس أو العين) */
const col=(a,k=1,al=1)=>'rgba('+(a[0]*k|0)+','+(a[1]*k|0)+','+(a[2]*k|0)+','+al+')';
const mixA=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
const rrect=(c,x,y,w,h,r)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);};
const dot=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,6.3);c.fill();};
const poly=(c,pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();};
function featherU(c,len,wid,fill){c.save();c.scale(len,wid);c.beginPath();c.moveTo(0,0);c.bezierCurveTo(.3,-1,.9,-.9,1,0);c.bezierCurveTo(.9,.9,.3,1,0,0);c.fillStyle=fill;c.fill();c.restore();}
function bodyPath(c){c.beginPath();c.moveTo(-15,1);c.bezierCurveTo(-14,-12,8,-15,15,-6);c.bezierCurveTo(20,0,14,13,2,14);c.bezierCurveTo(-8,15,-14,9,-15,1);c.closePath();}
const clipBody=(c,fn)=>{c.save();bodyPath(c);c.clip();fn();c.restore();};
const ring=(c,cx,cy,rx,ry,a0,a1,n,r,cols,f2)=>{for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/(n-1),x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;dot(c,x,y,r,cols[i%cols.length]);if(f2)f2(x,y,i);}};
const star8=(c,cx,cy,r,f)=>{c.fillStyle=f;c.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.45:r;c.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q);}c.closePath();c.fill();};
const flower=(c,x,y,r,petal,center)=>{for(let p=0;p<5;p++)dot(c,x+Math.cos(p*1.2566)*r,y+Math.sin(p*1.2566)*r,r*.75,petal);dot(c,x,y,r*.55,center);};
const GOLD='#f2c14e',GOLD2='#d4af37';

/* ===== ألوان الريش: ظهر، بطن، جناح، لون مميز ===== */
const PAL={
 def:[[26,150,176],[250,164,56],[22,78,160],[32,200,210]],
 blu:[[40,100,210],[150,205,255],[24,56,150],[90,160,255]],
 red:[[210,60,50],[255,190,90],[140,30,40],[255,120,70]],
 grn:[[60,170,80],[230,225,110],[24,110,60],[150,225,90]],
 vio:[[130,70,200],[255,170,200],[80,40,140],[190,120,255]],
 blk:[[40,44,56],[110,120,140],[22,24,34],[80,200,255]],
 gld:[[230,170,40],[255,230,150],[170,110,20],[255,210,70]],
 pnk:[[230,90,150],[255,205,215],[160,40,100],[255,140,190]],
 org:[[245,125,40],[255,215,120],[170,70,20],[255,170,60]]
};
const wedge=(c,x,y,r,f)=>{c.save();c.translate(x,y);c.rotate(r);poly(c,[[0,-1.2],[2.6,0],[0,1.2]],f);c.fillStyle=f;c.fillRect(-2.2,-.35,2.4,.7);c.restore();};
function animal(c,x,y){c.fillStyle='#e8c25a';c.beginPath();c.ellipse(x,y,3.4,1.5,0,0,6.3);c.fill();dot(c,x+3.6,y-1.4,1.1,'#e8c25a');c.fillRect(x-2.2,y+.6,.9,2);c.fillRect(x+1.6,y+.6,.9,2);}
const scales=(c,x0,x1,y0,y1,dx,dy,c1,c2,ln)=>{let r=0;for(let y=y0;y<y1;y+=dy,r++)for(let x=x0+(r%2)*dx/2;x<x1;x+=dx){c.fillStyle=(r+((x/dx)|0))%2?c1:c2;c.beginPath();c.arc(x,y,dx*.56,0,Math.PI);c.fill();if(ln){c.strokeStyle=ln;c.lineWidth=.6;c.beginPath();c.arc(x,y,dx*.56,.15,Math.PI-.15);c.stroke();}}};
const SKINS=[
 {n:'الأصلي',c:PAL.def,p:0},
 {n:'سترة بوابة عشتار',c:PAL.org,gar:['b_gatejk'],p:2000},
 {n:'هودي مسماري',c:PAL.def,gar:['b_hoodie'],p:2500},
 {n:'سموكنغ آشوري',c:PAL.blk,gar:['b_tuxa'],mid:['m_bow'],pc:{m_bow:['#5b1f7a']},p:3000},
 {n:'جاكيت جلد زقوري',c:PAL.red,gar:['b_zigg'],p:3500},
 {n:'بدلة سومرية رياضية',c:PAL.blu,gar:['b_track'],p:4000},
 {n:'معطف بابلي شتوي',c:PAL.vio,gar:['b_parkab'],mid:['m_fur'],pc:{m_fur:['#f6f1e7','#e8e0d2']},p:5000},
 {n:'سترة أكدية جامعية',c:PAL.gld,gar:['b_varsa'],p:5500},
 {n:'معطف المسلّة الأسود',c:PAL.def,gar:['b_trench'],p:6000},
 {n:'قميص الرافدين',c:PAL.org,gar:['b_rivers'],p:7000},
 {n:'صدرية اللَّمَسّو',c:PAL.blu,gar:['b_lamvest'],p:7500},
 {n:'قميص الشمس الذهبي',c:PAL.red,gar:['b_sun'],p:8500},
 {n:'جاكيت القمر',c:PAL.vio,gar:['b_moon'],p:9500},
 {n:'بليزر ملكة أور',c:PAL.def,gar:['b_blazer'],mid:['m_ur'],p:11000},
 {n:'فستان عشتار',c:PAL.blk,gar:['b_ishtar'],mid:['m_gold'],p:12000},
 {n:'درع آشوري عصري',c:PAL.gld,gar:['b_armor'],p:13500},
 {n:'معطف أسد جلجامش',c:PAL.org,gar:['b_lion'],mid:['m_fur'],pc:{m_fur:['#d9b878','#b88a4a']},p:15000},
 {n:'سترة مردوخ المنفوخة',c:PAL.grn,back:['k_frill'],gar:['b_puffer'],p:17000},
 {n:'بدلة الملك الذهبي',c:PAL.blk,gar:['b_gsuit'],mid:['m_bow'],pc:{m_bow:['#1f4fae']},p:20000},
 {n:'كيب الجنائن المعلّقة',c:PAL.pnk,back:['k_garden'],gar:['b_gardens'],p:25000}
];
const ACC={
 b_gatejk(c){clipBody(c,()=>{c.fillStyle='#1b4aa8';c.fillRect(-18,-9,40,30);for(let ry=-8,i=0;ry<10;ry+=6.5,i++){c.fillStyle='#dbe6ff';c.fillRect(-18,ry,40,1.2);if(i%2===0)for(let x=-13;x<22;x+=10)animal(c,x,ry+4.2);else{c.fillStyle=GOLD2;c.fillRect(-18,ry+3.2,40,.9);}}c.fillStyle='#10285f';c.fillRect(-18,10.5,40,5);for(let x=-18;x<22;x+=2)c.fillRect(x,10.5,.7,5);c.fillStyle=GOLD2;c.fillRect(-18,10,40,1);c.strokeStyle='#e8c25a';c.lineWidth=1;c.beginPath();c.moveTo(11,-5);c.lineTo(10,10);c.stroke();});},
 b_hoodie(c){clipBody(c,()=>{c.fillStyle='#1d2230';c.fillRect(-18,-9,40,30);for(let r=0;r<4;r++)for(let q=0;q<9;q++)wedge(c,-14+q*4+(r%2)*2,-6+r*3.6,((q*3+r*5)%4)*Math.PI/2,GOLD);poly(c,[[-6,6.5],[14,6.5],[17,13],[-9,13]],'rgba(255,255,255,.07)');c.strokeStyle='rgba(255,255,255,.2)';c.lineWidth=.8;c.beginPath();c.moveTo(-6,6.5);c.lineTo(-9,13);c.moveTo(14,6.5);c.lineTo(17,13);c.stroke();c.fillStyle='#10131c';c.fillRect(-18,13,40,3);});},
 b_tuxa(c){clipBody(c,()=>{c.fillStyle='#101216';c.fillRect(-18,-8,40,30);});poly(c,[[7,-8],[16,-8],[11.5,9]],'#f7f7f4');poly(c,[[6,-8],[10,-8],[11.5,9],[8,4]],'#2b2e36');poly(c,[[17,-8],[13,-8],[11.5,9],[15,4]],'#2b2e36');flower(c,8.2,-1.5,1,GOLD,'#fff3b0');flower(c,14.8,-1.5,1,GOLD,'#fff3b0');c.strokeStyle=GOLD2;c.lineWidth=.8;c.beginPath();c.moveTo(6,-8);c.lineTo(11.5,9);c.moveTo(17,-8);c.lineTo(11.5,9);c.stroke();dot(c,11.5,5,.9,GOLD);dot(c,11.5,8,.9,GOLD);},
 m_bow(c,s,fl,wp,k){poly(c,[[11,4.5],[4.5,1.5],[4.5,7.5]],k[0]);poly(c,[[11,4.5],[17.5,1.5],[17.5,7.5]],k[0]);dot(c,11,4.5,1.8,GOLD);},
 b_zigg(c){clipBody(c,()=>{c.fillStyle='#15171b';c.fillRect(-18,-9,40,30);c.fillStyle='#2b2e35';c.fillRect(-18,9,40,3);dot(c,9,10.5,2,GOLD);c.fillStyle=GOLD;c.fillRect(-9,3.5,14,2.4);c.fillRect(-7,1.1,10,2.4);c.fillRect(-5,-1.3,6,2.4);c.fillStyle='#1f4fae';c.fillRect(-3,-3.4,2,2.1);c.fillStyle='#e53935';c.fillRect(-18,-3,40,1.2);});poly(c,[[6,-9],[13,-7],[10,1]],'#2b2e35');poly(c,[[15,-7],[19,-3],[13,1]],'#2b2e35');for(let i=0;i<4;i++)dot(c,8.4+i*1.2,-6+i*1.9,.8,'#cfd4da');c.strokeStyle='#cfd4da';c.lineWidth=1;c.beginPath();c.moveTo(11,1);c.lineTo(9,13);c.stroke();},
 b_track(c){clipBody(c,()=>{c.fillStyle='#f4ead2';c.fillRect(-18,-9,40,30);c.fillStyle='#1f4fae';c.fillRect(5,-9,2.4,30);c.fillRect(14.6,-9,2.4,30);c.fillStyle=GOLD2;c.fillRect(7.6,-9,.9,30);c.fillRect(13.6,-9,.9,30);for(let x=-19;x<9;x+=4.4){c.fillStyle='#e8d7b0';c.beginPath();c.arc(x,12,2.7,0,Math.PI);c.fill();}c.strokeStyle='#8a6a3a';c.lineWidth=.6;c.beginPath();c.moveTo(10.8,-9);c.lineTo(10.2,13);c.stroke();});},
 b_parkab(c){clipBody(c,()=>{c.fillStyle='#1e3f8f';c.fillRect(-18,-9,40,30);c.fillStyle=GOLD2;c.fillRect(-18,4,40,3.4);for(let x=-17;x<22;x+=4){c.fillStyle='#1e3f8f';c.fillRect(x,5,2,1.4);}for(let x=-17;x<22;x+=4.4)dot(c,x,12.6,3,'#f4efe6');c.strokeStyle='#d8dde2';c.lineWidth=1;c.beginPath();c.moveTo(11,-2);c.lineTo(10,12);c.stroke();});},
 m_fur(c,s,fl,wp,k){ring(c,10,-1,8.6,6.6,.12*Math.PI,.9*Math.PI,9,3.3,[k[0],k[1]]);},
 b_varsa(c){clipBody(c,()=>{c.fillStyle='#a3182a';c.fillRect(-18,-9,40,30);c.fillStyle='#fff3d6';c.fillRect(-18,9,40,2.6);c.fillStyle=GOLD2;c.fillRect(-18,12,40,1.6);star8(c,0,2,6,GOLD);star8(c,0,2,3,'#a3182a');dot(c,0,2,1.3,GOLD);});},
 b_trench(c){clipBody(c,()=>{c.fillStyle='#14110d';c.fillRect(-18,-9,40,30);c.fillStyle=GOLD2;c.fillRect(-18,5.5,40,2.4);dot(c,9,6.7,1.6,GOLD);for(let y=-4;y<5;y+=3.4){dot(c,7,y,.9,GOLD);dot(c,15,y,.9,GOLD);}for(let r=0;r<2;r++)for(let q=0;q<8;q++)wedge(c,-14+q*4.4,10+r*3,((q+r)%2)*Math.PI/2,GOLD);poly(c,[[3,-9],[10,-9],[11,0]],'#241f18');poly(c,[[19,-9],[12,-9],[11,0]],'#241f18');});},
 b_rivers(c){clipBody(c,()=>{c.fillStyle='#0e6b6b';c.fillRect(-18,-9,40,30);c.lineWidth=1.6;[['#6fc0f0',-1],['#3d8fd1',6]].forEach(([cl,y])=>{c.strokeStyle=cl;c.beginPath();for(let x=-18;x<=22;x+=2)c.lineTo(x,y+Math.sin(x*.5)*1.6);c.stroke();});[-9,7,18].forEach(x=>{c.strokeStyle='#7fd68a';c.lineWidth=1;c.beginPath();c.moveTo(x,10);c.lineTo(x,4);for(let a=-2;a<=2;a++){c.moveTo(x,4);c.lineTo(x+a*2.4,1.4+Math.abs(a)*.8);}c.stroke();});c.fillStyle=GOLD2;c.fillRect(-18,11.5,40,1.8);c.fillStyle='#f6f2e8';c.fillRect(9.8,-9,1.4,30);for(let y=-6;y<12;y+=3.6)dot(c,10.5,y,.7,GOLD);});},
 b_lamvest(c){clipBody(c,()=>{c.fillStyle='#f6f2e8';c.fillRect(-18,-9,40,30);c.fillStyle='#cdb48a';c.beginPath();c.moveTo(-18,-9);c.lineTo(7,-9);c.lineTo(11,3);c.lineTo(15,-9);c.lineTo(22,-9);c.lineTo(22,21);c.lineTo(-18,21);c.closePath();c.fill();for(let r=0;r<4;r++)for(let q=0;q<7;q++){c.save();c.translate(-15+q*5+(r%2)*2.5,-5+r*4.8);c.rotate(Math.PI/2);featherU(c,5.4,2,r%2?'#b99a6a':'#d8c196');c.restore();}c.strokeStyle=GOLD2;c.lineWidth=1.3;c.beginPath();c.moveTo(7,-9);c.lineTo(11,3);c.lineTo(15,-9);c.moveTo(-18,12.4);c.lineTo(22,12.4);c.stroke();dot(c,11,5,1,GOLD2);dot(c,11,8.5,1,GOLD2);});},
 b_sun(c){clipBody(c,()=>{const g=c.createLinearGradient(0,-9,0,14);g.addColorStop(0,'#f6cc3c');g.addColorStop(1,'#e07b00');c.fillStyle=g;c.fillRect(-18,-9,40,30);c.strokeStyle='rgba(255,244,180,.45)';c.lineWidth=1.5;c.beginPath();for(let a=0;a<28;a++){const an=a*Math.PI/14;c.moveTo(4+Math.cos(an)*6,2+Math.sin(an)*6);c.lineTo(4+Math.cos(an)*34,2+Math.sin(an)*34);}c.stroke();c.fillStyle='#b3262f';c.fillRect(-18,10.5,40,3);});dot(c,4,2,4.6,'#ffe27a');dot(c,4,2,2.4,'#e07b00');},
 b_moon(c){clipBody(c,()=>{c.fillStyle='#1c2670';c.fillRect(-18,-9,40,30);for(let i=0;i<4;i++){const x=-11+i*8,y=-3+(i%2)*8;dot(c,x,y,2.9,'#e8ecf5');dot(c,x+1.3,y-.7,2.4,'#1c2670');}for(let i=0;i<8;i++)star8(c,-14+(i*6.7)%32,-7+(i*4.9)%18,1.2,'#e8ecf5');c.strokeStyle=GOLD2;c.lineWidth=.9;c.beginPath();c.moveTo(11,-9);c.lineTo(10,14);c.moveTo(-18,11);c.lineTo(22,11);c.stroke();});},
 b_blazer(c){clipBody(c,()=>{c.fillStyle='#7a1230';c.fillRect(-18,-9,40,30);c.fillStyle='#5c0d24';c.fillRect(-18,10,40,6);});poly(c,[[6,-9],[12,-8],[10,2]],'#5c0d24');poly(c,[[16,-8],[19,-4],[13,2]],'#5c0d24');for(let i=0;i<5;i++){c.save();c.translate(8.6+i*1.4,-5+i*1.9);c.rotate(.9);c.fillStyle=GOLD;c.beginPath();c.ellipse(0,0,.9,2,0,0,6.3);c.fill();c.restore();}poly(c,[[-6,2],[-1,2],[-1,5],[-6,5]],'#1f4fae');dot(c,11,6,1,GOLD);dot(c,11,9.5,1,GOLD);},
 m_ur(c){for(let i=0;i<9;i++){const a=.15*Math.PI+i*(.7*Math.PI/8),x=11+Math.cos(a)*9.5,y=-4+Math.sin(a)*7.5;c.save();c.translate(x,y);c.rotate(a-Math.PI/2);c.fillStyle=GOLD;c.beginPath();c.ellipse(0,2.6,1.5,3.2,0,0,6.3);c.fill();c.restore();}ring(c,11,-4,7.4,5.6,.15*Math.PI,.85*Math.PI,8,1.7,['#1f4fae','#c8402a']);},
 b_ishtar(c){clipBody(c,()=>{c.fillStyle='#8e1530';c.fillRect(-18,-9,40,30);for(let r=0;r<4;r++)for(let q=0;q<6;q++)star8(c,-14+q*6.4+(r%2)*3.2,-6+r*5.4,2.4,GOLD);for(let i=0;i<18;i++)dot(c,-16+(i*7.9)%36,-8+(i*5.7)%22,.5,'#fff');c.fillStyle=GOLD2;c.fillRect(-18,11,40,2);poly(c,[[-8,-9],[-2,-9],[8,14],[2,14]],'rgba(255,255,255,.12)');});},
 m_gold(c){c.strokeStyle='#e0b24a';c.lineWidth=1.8;c.beginPath();c.arc(9,-3,8.4,.2,2.9);c.stroke();c.strokeStyle='#f6d36a';c.lineWidth=.8;c.beginPath();c.arc(9,-3,7.2,.2,2.9);c.stroke();for(let i=0;i<5;i++){const a=.55+i*.52;dot(c,9+Math.cos(a)*8.4,-3+Math.sin(a)*8.4+1.2,1.5,'#c62828');}dot(c,9,8,3,'#e0b24a');dot(c,9,8,1.6,'#c62828');},
 b_armor(c){clipBody(c,()=>{c.fillStyle='#17171c';c.fillRect(-18,-9,40,30);c.save();c.beginPath();c.rect(-9,-9,24,26);c.clip();scales(c,-9,17,-7,16,4.6,3.6,'#b5793a','#c98d45','rgba(60,30,5,.5)');c.restore();c.strokeStyle=GOLD2;c.lineWidth=1.4;c.strokeRect(-9,-9,24,25);});dot(c,3,1,3,GOLD);dot(c,3,1,1.4,'#c8402a');c.strokeStyle=GOLD;c.lineWidth=1.1;c.beginPath();c.moveTo(.2,1);c.lineTo(-4.5,-.6);c.moveTo(.2,2);c.lineTo(-4.5,3.6);c.moveTo(5.8,1);c.lineTo(10.5,-.6);c.moveTo(5.8,2);c.lineTo(10.5,3.6);c.stroke();},
 b_lion(c){clipBody(c,()=>{c.fillStyle='#c9a15a';c.fillRect(-18,-9,40,30);c.lineWidth=.9;for(let i=0;i<80;i++){const x=-16+(i*13.7)%36,y=-8+(i*7.9)%23;c.strokeStyle=i%2?'#dcb872':'#9a7438';c.beginPath();c.moveTo(x,y);c.lineTo(x+1.2,y+2.4);c.stroke();}for(let i=0;i<13;i++){c.fillStyle=i%2?'#6b4423':'#8a5a2c';c.beginPath();c.moveTo(-17+i*3.1,-9);c.lineTo(-15.4+i*3.1,-3);c.lineTo(-13.8+i*3.1,-9);c.closePath();c.fill();}c.fillStyle='#3a2414';c.fillRect(-18,8,40,2.6);dot(c,9,9.3,1.6,GOLD);});},
 b_puffer(c){clipBody(c,()=>{c.fillStyle='#0f7f78';c.fillRect(-18,-9,40,30);c.save();c.beginPath();c.rect(-18,-9,40,30);c.clip();scales(c,-18,22,-8,16,4.4,3,'rgba(240,200,80,.22)','rgba(0,0,0,0)','rgba(240,200,80,.45)');c.restore();c.strokeStyle='#0a4f4a';c.lineWidth=1.4;[-3,3.6,10.2].forEach(y=>{c.beginPath();c.moveTo(-18,y);c.quadraticCurveTo(2,y+2.4,22,y);c.stroke();});c.strokeStyle=GOLD2;c.lineWidth=1;c.beginPath();c.moveTo(11,-5);c.lineTo(10,13);c.stroke();});},
 k_frill(c){for(let i=0;i<9;i++){const x=9-i*3.4,y=lerp(-14,-4,i/8);poly(c,[[x+2.2,y+2],[x-1,y-7],[x-2.4,y+2]],i%2?'#e0b040':'#0e5e55');}},
 b_gsuit(c){clipBody(c,()=>{const g=c.createLinearGradient(-15,-9,18,14);g.addColorStop(0,'#f6d77a');g.addColorStop(.5,'#e0b24a');g.addColorStop(1,'#b8861a');c.fillStyle=g;c.fillRect(-18,-9,40,30);for(let i=0;i<7;i++)poly(c,[[-14+i*4.6,11],[-12+i*4.6,9],[-10+i*4.6,11],[-12+i*4.6,13]],i%2?'#1f4fae':'#c8402a');poly(c,[[-8,-9],[-2,-9],[8,14],[2,14]],'rgba(255,255,255,.2)');});poly(c,[[7,-8],[16,-8],[11.5,9]],'#f7f7f4');poly(c,[[6,-8],[10,-8],[11.5,9],[8,4]],'#c9972b');poly(c,[[17,-8],[13,-8],[11.5,9],[15,4]],'#c9972b');dot(c,11.5,5,1,'#1f4fae');dot(c,11.5,8,1,'#1f4fae');},
 k_garden(c,s,fl){c.fillStyle='rgba(46,125,79,.9)';c.beginPath();c.moveTo(6,-9);c.quadraticCurveTo(-10,-14+fl,-30,-5+fl*1.5);c.quadraticCurveTo(-34,8+fl,-26,18+fl);c.quadraticCurveTo(-8,12,6,7);c.closePath();c.fill();c.strokeStyle='#7fd68a';c.lineWidth=1.2;c.beginPath();c.moveTo(4,-5);c.quadraticCurveTo(-14,2+fl*.4,-26,10+fl);c.stroke();for(let i=0;i<7;i++){const t=i/6,x=lerp(2,-25,t),y=lerp(-3,10+fl,t)+Math.sin(t*5)*3;flower(c,x,y,1.3,i%2?'#ff8fb1':'#fff3b0','#ffd54a');}c.strokeStyle=GOLD2;c.lineWidth=1.4;c.beginPath();c.moveTo(-30,-5+fl*1.5);c.quadraticCurveTo(-34,8+fl,-26,18+fl);c.stroke();},
 b_gardens(c){clipBody(c,()=>{c.fillStyle='#2e7d4f';c.fillRect(-18,-9,40,30);for(let i=0;i<4;i++){const y=-6+i*5;c.fillStyle=i%2?'#276a42':'#3a9060';c.fillRect(-18,y,40,5);c.fillStyle='#143d28';for(let x=-14;x<22;x+=8){c.beginPath();c.arc(x,y+5,2.2,Math.PI,0);c.fill();}for(let x=-16;x<22;x+=5)dot(c,x+(i%2)*2,y,1.6,i%2?'#52b883':'#7fd68a');}for(let i=0;i<7;i++)dot(c,-14+(i*6.1)%34,-3+(i*5.3)%14,1,i%2?'#ff8fb1':'#fff3b0');c.fillStyle='#1f6fb0';c.beginPath();c.moveTo(-18,12);for(let x=-18;x<=22;x+=4)c.quadraticCurveTo(x+2,10.6,x+4,12);c.lineTo(22,16);c.lineTo(-18,16);c.closePath();c.fill();c.fillStyle=GOLD2;c.fillRect(-18,11.6,40,.8);});}
};

