(function(){
const W=1280,H=720;
const PAPER=[246,243,238],INK=[20,22,26],ORANGE=[242,106,27],STEEL=[43,51,64],MUTED=[107,111,118],LINE=[226,221,212],WHITE=[255,255,255],GREEN=[41,158,92],GREY=[107,115,128],BUB=[240,237,232],RAIN=[77,128,204],LIGHT=[191,199,204];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>{x=clamp(x);return 1-Math.pow(1-x,3)};
const prog=(t,a,b)=>ease((t-a)/(b-a));
const rgba=(c,a=1)=>`rgba(${c[0]},${c[1]},${c[2]},${a})`;
let c;
const FONTS={Black:"900 {}px Archivo, Inter, sans-serif",Bold:"700 {}px Inter",SemiBold:"600 {}px Inter",Medium:"500 {}px Inter",Regular:"400 {}px Inter"};
function font(size,w){c.font=FONTS[w||"Regular"].replace("{}",size)}
function tw(s,size,w){font(size,w);return c.measureText(s).width}
function text(s,x,y,size,col,w,align,a){font(size,w);let wd=c.measureText(s).width;if(align==="center")x-=wd/2;else if(align==="right")x-=wd;c.fillStyle=rgba(col,a==null?1:a);c.fillText(s,x,y);return wd}
function wrap(s,size,w,maxw){font(size,w);const ws=s.split(" "),lines=[];let cur="";for(const x of ws){const t=(cur+" "+x).trim();if(c.measureText(t).width>maxw&&cur){lines.push(cur);cur=x}else cur=t}if(cur)lines.push(cur);return lines}
function rrect(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function card(x,y,w,h,r,fill,a,border){r=r||14;fill=fill||WHITE;a=a==null?1:a;border=border!==false;
 rrect(x,y,w,h,r);c.fillStyle=rgba(fill,a);c.fill();if(border){c.strokeStyle=rgba(LINE,a);c.lineWidth=1;c.stroke()}}
function check(cx,cy,r,p,col,tick){col=col||GREEN;tick=tick||WHITE;
 c.beginPath();c.arc(cx,cy,Math.max(0.01,r*ease(p*2)),0,Math.PI*2);c.fillStyle=rgba(col);c.fill();
 const q=clamp(p*2-1);if(q<=0)return;
 const P=[[cx-r*.45,cy],[cx-r*.1,cy+r*.35],[cx+r*.5,cy-r*.35]];
 c.strokeStyle=rgba(tick);c.lineWidth=r*.22;c.lineCap="round";c.lineJoin="round";c.beginPath();c.moveTo(P[0][0],P[0][1]);
 if(q<.4){const k=q/.4;c.lineTo(P[0][0]+(P[1][0]-P[0][0])*k,P[0][1]+(P[1][1]-P[0][1])*k)}
 else{c.lineTo(P[1][0],P[1][1]);const k=(q-.4)/.6;c.lineTo(P[1][0]+(P[2][0]-P[1][0])*k,P[1][1]+(P[2][1]-P[1][1])*k)}c.stroke()}
function bg(){c.fillStyle=rgba(PAPER);c.fillRect(0,0,W,H);
 c.strokeStyle=rgba(INK,.045);c.lineWidth=1;c.beginPath();
 for(let x=40;x<W;x+=40){c.moveTo(x+.5,0);c.lineTo(x+.5,H)}for(let y=40;y<H;y+=40){c.moveTo(0,y+.5);c.lineTo(W,y+.5)}c.stroke()}
function logo(x,y,size,align,a){const w1=tw("OUVRA",size,"Black"),w2=tw(".",size,"Black");if(align==="center")x-=(w1+w2)/2;else if(align==="right")x-=w1+w2;
 text("OUVRA",x,y,size,INK,"Black",null,a);text(".",x+w1,y,size,ORANGE,"Black",null,a)}
const CX=70,CY=150,CW=520,CH=500,RX=630,RY=150,RW=580,RH=500;
function chat(t,msgs,appear){const a=prog(t,appear,appear+.5);c.save();c.translate(0,(1-a)*30);
 card(CX,CY,CW,CH,6,WHITE,a);
 c.save();rrect(CX,CY,CW,CH,6);c.clip();c.fillStyle=rgba(INK,a);c.fillRect(CX,CY,CW,64);c.restore();
 c.fillStyle=rgba(ORANGE,a);c.fillRect(CX+21,CY+17,30,30);
 text("O",CX+36,CY+38,16,WHITE,"Black","center",a);text("Assistant OUVRA",CX+62,CY+30,16,WHITE,"Bold",null,a);
 c.beginPath();c.arc(CX+66,CY+44,4,0,Math.PI*2);c.fillStyle=rgba(GREEN,a);c.fill();text("En ligne",CX+75,CY+49,12,LIGHT,"Medium",null,a);
 let y=CY+94;
 for(const [side,s,t0,dur] of msgs){if(t<t0)break;
  if(side==="bot"&&t<t0+.7){const bx=CX+20;card(bx,y,76,40,12,BUB,1,false);
   for(let i=0;i<3;i++){const ph=Math.sin((t-t0)*9-i*.9)*.5+.5;c.beginPath();c.arc(bx+22+i*16,y+20-ph*4,4.5,0,Math.PI*2);c.fillStyle=rgba(MUTED,.5+.5*ph);c.fill()}break}
  const tt=t0+(side==="bot"?.7:0);const n=side==="user"?Math.floor(s.length*clamp((t-tt)/dur)):s.length;
  const lines=wrap(s,17,"Medium",340);let bw=0;for(const l of lines)bw=Math.max(bw,tw(l,17,"Medium"));bw+=36;const bh=26*lines.length+22;
  const ba=prog(t,tt,tt+.25);const bx=side==="user"?CX+CW-20-bw:CX+20;const fill=side==="user"?ORANGE:BUB,col=side==="user"?WHITE:INK;
  const yy=y+(1-ba)*10;card(bx,yy,bw,bh,12,fill,ba*a,false);
  let shown=0;lines.forEach((l,i)=>{const part=l.slice(0,Math.max(0,n-shown));shown+=l.length+1;if(part)text(part,bx+18,yy+36+i*26,17,col,"Medium",null,ba*a)});
  y+=bh+16}
 c.restore()}
function label(t,num,title,sub){const a=prog(t,.1,.6);text(num,70,78,18,ORANGE,"Black",null,a);text(title,112,80,34,INK,"Black",null,a);text(sub,70,115,18,MUTED,"Medium",null,a);logo(W-70,78,22,"right",a*.9)}
function hline(x1,x2,y,a){c.beginPath();c.moveTo(x1,y);c.lineTo(x2,y);c.strokeStyle=rgba(LINE,a);c.lineWidth=1;c.stroke()}
function intro(t){bg();const a=prog(t,.2,1);c.save();c.translate(W/2,360);const s=.85+.15*a;c.scale(s,s);logo(0,0,120,"center",a);c.restore();
 const b=prog(t,.9,1.6);text("L'assistant IA des pros du BTP",W/2,430+(1-b)*12,28,STEEL,"Medium","center",b);
 const k=prog(t,1.4,2.4);c.fillStyle=rgba(ORANGE);c.fillRect(W/2-60*k,470,120*k,5);
 text("Planning  ·  Rendez-vous  ·  Devis",W/2,525,20,MUTED,"SemiBold","center",prog(t,2.2,2.9))}
function planning(t){bg();label(t,"01","Planning","Un imprévu ? OUVRA réorganise la semaine.");
 chat(t,[["user","Il va pleuvoir jeudi. Décale le chantier Martin.",1,1.6],["bot","C'est fait : chantier Martin déplacé à vendredi. L'équipe de Karim est prévenue par SMS.",3.4,0]],.2);
 const a=prog(t,.4,.9),y0=RY+(1-a)*30;card(RX,y0,RW,RH,6,WHITE,a);
 text("Semaine 51",RX+28,y0+42,20,INK,"Black",null,a);text("3 équipes · 5 chantiers",RX+RW-28,y0+42,15,MUTED,"Medium","right",a);
 const gx=RX+120,gy=y0+80,cw=88,rh=110;["Lun","Mar","Mer","Jeu","Ven"].forEach((d,i)=>text(d,gx+i*cw+cw/2,gy+18,15,MUTED,"SemiBold","center",a));
 ["Karim","Sophie","Lucas"].forEach((r,j)=>{const yy=gy+36+j*rh;hline(RX+24,RX+RW-24,yy,a);text(r,RX+28,yy+58,16,STEEL,"SemiBold",null,a)});
 const rain=prog(t,2.6,3);if(rain>0){c.fillStyle=rgba(RAIN,.12*rain);c.fillRect(gx+3*cw+3,gy+36,cw-6,rh*3);text("Pluie",gx+3*cw+cw/2,gy+36+rh*3+30,13,RAIN,"Bold","center",rain)}
 function block(day,row,span,l,col,dx){const x=gx+day*cw+5+(dx||0),y=gy+36+row*rh+14;rrect(x,y,span*cw-10,rh-28,3);c.fillStyle=rgba(col,a);c.fill();
  text(l,x+10,y+30,14,WHITE,"Bold",null,a);text("Chantier",x+10,y+50,12,WHITE,"Medium",null,.8*a)}
 block(0,0,3,"Dupont",STEEL);block(0,1,2,"Lemoine",GREY);block(2,1,3,"Bernard",STEEL);block(1,2,2,"Rossi",GREY);block(3,2,2,"Garnier",STEEL);
 const mv=prog(t,4.3,5.3),sh=(t>3&&t<4.2)?Math.sin(t*30)*2:0;block(3,0,1,"Martin",ORANGE,mv*cw+sh);
 if(t>5.3)check(gx+4*cw+cw-14,gy+50,13,clamp((t-5.3)/.8))}
function rdv(t){bg();label(t,"02","Rendez-vous","Vos clients réservent sans vous appeler.");
 chat(t,[["user","Bonjour, j'ai une fuite sous l'évier. Vous pouvez passer cette semaine ?",.9,1.8],["bot","Bien sûr ! Je vous propose mardi à 10h. Une confirmation vient de vous être envoyée.",3.3,0]],.2);
 const a=prog(t,.4,.9),y0=RY+(1-a)*30;card(RX,y0,RW,RH,6,WHITE,a);
 text("Décembre",RX+28,y0+42,20,INK,"Black",null,a);text("Agenda de l'entreprise",RX+RW-28,y0+42,15,MUTED,"Medium","right",a);
 const gx=RX+80,gy=y0+70,cw=118,rh=58;["Lun 21","Mar 22","Mer 23","Jeu 24"].forEach((d,i)=>text(d,gx+i*cw+cw/2,gy+20,15,MUTED,"SemiBold","center",a));
 ["8h","10h","12h","14h","16h"].forEach((h,j)=>{const yy=gy+36+j*rh;hline(gx-10,RX+RW-24,yy,a);text(h,RX+28,yy+18,13,MUTED,"Medium",null,a)});
 function ev(d,h0,hs,l,col,al,sc){al=al==null?1:al;sc=sc||1;const x=gx+d*cw+4,y=gy+36+h0*rh+3,w=cw-8,hh=hs*rh-6;c.save();c.translate(x+w/2,y+hh/2);c.scale(sc,sc);c.translate(-(x+w/2),-(y+hh/2));
  rrect(x,y,w,hh,3);c.fillStyle=rgba(col,al*a);c.fill();text(l,x+9,y+22,13,WHITE,"Bold",null,al*a);c.restore()}
 ev(0,0,2,"Dupont",STEEL);ev(0,3,1,"Devis Morel",GREY);ev(2,0,3,"Bernard",STEEL);ev(3,2,2,"Visite Petit",GREY);ev(1,3,1,"Rossi",STEEL);
 const hl=prog(t,2.8,3.3);if(hl>0&&t<4.4){rrect(gx+cw+4,gy+36+rh+3,cw-8,rh-6,3);c.setLineDash([5,4]);c.strokeStyle=rgba(ORANGE,.9*hl);c.lineWidth=2;c.stroke();c.setLineDash([])}
 const p=prog(t,4.2,4.8);if(p>0)ev(1,1,1,"Fuite · M. Leroy",ORANGE,p,.8+.2*p);
 const n=prog(t,5.4,6);if(n>0){const nx=RX+RW-330,ny=y0+RH-112+(1-n)*30,nw=300,nh=86;card(nx,ny,nw,nh,6,INK,n,false);
  text("SMS envoyé · M. Leroy",nx+60,ny+32,14,LIGHT,"SemiBold",null,n);text("RDV confirmé mardi 22/12 à 10h.",nx+60,ny+56,14,WHITE,"Medium",null,n);
  text("Rappel la veille.",nx+60,ny+75,13,LIGHT,"Medium",null,n);check(nx+32,ny+nh/2,15,clamp((t-5.7)/.7))}}
function devis(t){bg();label(t,"03","Devis","Décrivez le chantier, le devis est prêt.");
 chat(t,[["user","Devis pour Mme Garcia : salle de bain 6\u00a0m², dépose, carrelage et douche à l'italienne.",.9,2],["bot","Voici le devis, calculé avec vos tarifs. Je l'envoie à Mme Garcia ?",3.4,0],["user","Oui, envoie.",6,.4]],.2);
 const a=prog(t,.4,.9),y0=RY+(1-a)*30;card(RX,y0,RW,RH,6,WHITE,a);
 text("DEVIS N° 2026-048",RX+32,y0+46,20,INK,"Black",null,a);text("Mme Garcia · Salle de bain",RX+32,y0+72,15,MUTED,"Medium",null,a);c.fillStyle=rgba(ORANGE,a);c.fillRect(RX+32,y0+90,60,4);
 [["Dépose ancienne salle de bain","650 €"],["Carrelage sol et murs (6 m²)","1 380 €"],["Douche à l'italienne","1 950 €"],["Plomberie et raccordements","720 €"],["Main-d'œuvre (3 jours)","1 260 €"]].forEach(([l,pr],i)=>{
  const p=prog(t,3.9+i*.3,4.3+i*.3);if(p<=0)return;const yy=y0+132+i*46+(1-p)*8;text(l,RX+32,yy,16,STEEL,"Medium",null,p);text(pr,RX+RW-32,yy,16,INK,"SemiBold","right",p);hline(RX+32,RX+RW-32,yy+16,p)});
 const p=prog(t,5.6,6.1);if(p>0){const yy=y0+132+5*46+14;text("Total TTC",RX+32,yy,20,INK,"Black",null,p);const v=Math.floor(5960*1.1*p);text(String(v).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" €",RX+RW-32,yy,24,ORANGE,"Black","right",p)}
 const b=prog(t,6.6,7);if(b>0){const bx=RX+32,by=y0+RH-78,bw=RW-64,bh=52,sent=t>7.2;rrect(bx,by,bw,bh,3);c.fillStyle=rgba(sent?GREEN:ORANGE,b);c.fill();
  const l=sent?"Envoyé à Mme Garcia":"Envoyer au client";text(l,bx+bw/2+(sent?14:0),by+33,18,WHITE,"Bold","center",b);
  if(sent){const w=tw(l,18,"Bold");check(bx+bw/2-w/2-6,by+bh/2,11,clamp((t-7.2)/.6),WHITE,GREEN)}}}
function outro(t){bg();const a=prog(t,.2,.9);text("Moins de paperasse.",W/2,300+(1-a)*16,64,INK,"Black","center",a);
 const b=prog(t,.7,1.4);text("Plus de chantier.",W/2,380+(1-b)*16,64,ORANGE,"Black","center",b);
 const d=prog(t,1.6,2.2);if(d>0){const w=tw("Demander une démo",20,"Bold")+60,bx=W/2-w/2,by=440+(1-d)*10;rrect(bx,by,w,58,3);c.fillStyle=rgba(ORANGE,d);c.fill();text("Demander une démo",W/2,by+37,20,WHITE,"Bold","center",d)}
 logo(W/2,620,30,"center",prog(t,2.2,2.8))}
const SC=[[intro,3.5],[planning,8],[rdv,8],[devis,9],[outro,4.5]];const TOTAL=SC.reduce((s,x)=>s+x[1],0),FADE=.4;
function draw(T){let t=T;for(let i=0;i<SC.length;i++){const [fn,D]=SC[i];if(t<D||i===SC.length-1){t=Math.min(t,D);fn(t);
  let f=Math.max(i===0?0:clamp(1-t/FADE),i===SC.length-1?0:clamp((t-(D-FADE))/FADE));if(f>0){c.fillStyle=rgba(PAPER,f);c.fillRect(0,0,W,H)}return}t-=D}}
function init(box){const cv=box.querySelector("canvas"),btn=box.querySelector(".demo-play"),bar=box.querySelector(".demo-bar i");
 c=cv.getContext("2d");const dpr=Math.min(2,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);
 let T=0,playing=false,last=0,started=false;
 function frame(now){if(!playing)return;T+=(now-last)/1000;last=now;if(T>=TOTAL){T=TOTAL;playing=false;box.classList.add("ended");box.classList.remove("playing")}
  render();if(playing)requestAnimationFrame(frame)}
 function render(){draw(T);bar.style.width=(T/TOTAL*100)+"%";box.dispatchEvent(new CustomEvent("demotime",{detail:{t:T,total:TOTAL}}))}
 function play(){if(T>=TOTAL)T=0;playing=true;started=true;box.classList.add("playing");box.classList.remove("ended");last=performance.now();requestAnimationFrame(frame)}
 function pause(){playing=false;box.classList.remove("playing")}
 box.ouvraSeek=function(t){T=clamp(t,0,TOTAL);render();if(!playing)play();box.scrollIntoView({behavior:"smooth",block:"center"})};
 box.addEventListener("click",()=>playing?pause():play());
 draw(0.6);draw(2.95);box.dispatchEvent(new CustomEvent("demotime",{detail:{t:0,total:TOTAL}}));
 if("IntersectionObserver"in window){new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&!started)play();else if(!e.isIntersecting&&playing)pause()})},{threshold:.5}).observe(box)}}
function start(){const box=document.getElementById("demo-player");if(box)init(box)}
(document.fonts&&document.fonts.load?Promise.all(["900 20px Archivo","400 20px Inter","500 20px Inter","600 20px Inter","700 20px Inter"].map(f=>document.fonts.load(f))).catch(()=>{}):Promise.resolve()).then(start);
})();

