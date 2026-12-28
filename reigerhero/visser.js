/* HG Webdesign - homepage: de reiger loopt door het water en vist (dec 2026).
   Alles is code: WebGL tekent het water, de reiger, de vissen en het riet. Geen bibliotheek, geen video, geen afbeeldingen. */
(function(){
'use strict';
var water=document.querySelector('.hero-reiger-water'), doek=document.querySelector('.hg-visser');
if(!water||!doek||doek.dataset.klaar) return; doek.dataset.klaar='1';
var gl=null; try{ gl=doek.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'})||doek.getContext('webgl2'); }catch(e){}
var held=water.closest('.hero-reiger')||water.parentNode;
function terug(waarom){held.classList.remove('met-visser');held.dataset.visser=waarom;}   // de reden is te lezen via #reigertest achter het adres
if(!gl){terug('geen WebGL2');return;}   // geen WebGL: de oude, stilstaande reiger komt terug
held.classList.add('met-visser');
var rustig=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* pas beginnen als de pagina zelf klaar is, zodat het laden er niet op wacht */
function straks(){(window.requestIdleCallback||setTimeout)(bouw,window.requestIdleCallback?{timeout:1200}:60);}
if(document.readyState==='complete') straks(); else window.addEventListener('load',straks);
/* het bouwen gaat in kleine stukjes (bij elke yield mag de pagina ertussen), zodat scrollen en tikken soepel blijven */
function bouw(){var werk=maak();(function stap(){var t0=performance.now(),r;do r=werk.next(); while(!r.done&&performance.now()-t0<8);if(!r.done) (window.requestIdleCallback||setTimeout)(stap,window.requestIdleCallback?{timeout:120}:0);})();}
function* maak(){

/* ---------- Kleine rekenhulpjes ---------- */
var PI=Math.PI, sin=Math.sin, cos=Math.cos, min=Math.min, max=Math.max, wortel=Math.sqrt, abs=Math.abs;
function klem(x,a,b){return x<a?a:x>b?b:x;}
function meng(a,b,x){return a+(b-a)*x;}
function zacht(a,b,x){x=klem((x-a)/(b-a),0,1);return x*x*(3-2*x);}
function toeval(z){return function(){z=(z*16807)%2147483647;return (z&0xfffffff)/0x10000000;};}
function rest(a,n){return ((a%n)+n)%n;}
/* vloeiende lijn door een tabel [[x,a,b,..],..] */
function tabel(T,x){
  var n=T.length,i=0; while(i<n-2&&x>T[i+1][0]) i++;
  var p=T[max(0,i-1)],a=T[i],b=T[i+1],q=T[min(n-1,i+2)],h=b[0]-a[0],u=klem((x-a[0])/h,0,1),u2=u*u,u3=u2*u,r=[];
  for(var k=1;k<a.length;k++){
    var ma=i?(b[k]-p[k])/(b[0]-p[0])*h:(b[k]-a[k]), mb=i<n-2?(q[k]-a[k])/(q[0]-a[0])*h:(b[k]-a[k]);
    r.push((2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*ma+(3*u2-2*u3)*b[k]+(u3-u2)*mb);
  } return r;
}

/* ---------- Het verhaal: lopen, loeren, happen. Tijden in seconden ---------- */
var RECHT=2.2, BOCHT=.5, STAPPEN=10, RONDE=2*RECHT+2*PI*BOCHT, STAP=RONDE/STAPPEN, DIEP=-.5;
var STAPTIJD=1.35, VANG=13.5, MIS=8.2, KIJK=3.4;
/* na stap ... staat hij even stil: [stap, hoe lang] ; de ronde begint bij stap 9.5 */
var STOPS={2:VANG,7:MIS,9:KIJK}, tempo=[], T=0, tVang=0, tMis=0, tKijk=0, n;
for(n=0;n<STAPPEN;n++){
  var naar=(n+10)%10;                             // van naar-.5 tot naar+.5
  tempo.push({a:T,b:T+STAPTIJD,s:n-.5,v:n&&!STOPS[n]?.35:0,w:.35});
  T+=STAPTIJD;
  if(STOPS[n+1]){ tempo[n].w=0; if(n===1)tVang=T; if(n===6)tMis=T; if(n===8)tKijk=T; T+=STOPS[n+1]; }
}
tempo[0].v=.35; for(n=1;n<STAPPEN;n++) if(tempo[n-1].w===0) tempo[n].v=0;
function afstand(t){
  for(var i=STAPPEN-1;i>=0;i--) if(t>=tempo[i].a){ var k=tempo[i],x=min(1,(t-k.a)/STAPTIJD),y=x*x;
    return (k.s+k.v*(y*x-2*y+x)+3*y-2*y*x+k.w*(y*x-y))*STAP; }
  return -.5*STAP;
}
/* de route: een langgerekt rondje, zodat hij echt omdraait en nooit omklapt */
function route(s){
  s=rest(s,RONDE); var h=RECHT/2,b=PI*BOCHT,a;
  if(s<RECHT) return [h-s,BOCHT,PI];
  s-=RECHT; if(s<b){a=s/BOCHT;return [-h-BOCHT*sin(a),BOCHT*cos(a),PI+a];}
  s-=b; if(s<RECHT) return [-h+s,-BOCHT,2*PI];
  s-=RECHT; a=s/BOCHT; return [h+BOCHT*sin(a),-BOCHT*cos(a),2*PI+a];
}
/* houdingen: 12 hoeken van de hals, dan kop, romp, zakken, snavel open, kop opzij, vleugel los */
var LOOP =[ 42, 62, 86,106,118,121,116,106, 92, 74, 50, 24,  -4,  0, 0,  0,0,0],
    KIJKT=[ 40, 60, 84,102,112,114,109,100, 88, 74, 52, 24, -20,  2, 0,  0,1,0],
    LOER =[ 26, 38, 50, 58, 60, 56, 46, 32, 14, -6,-26,-42, -56, -7,.08, 0,0,0],
    KRUL =[ 34, 66,100,128,140,134,110, 74, 34,  0,-24,-40, -57,-12,.18, 0,0,.1],
    HAP  =[ 72, 50, 14,-28,-57,-72,-77,-78,-77,-76,-75,-74, -72,-15,.10, 9,0,.5],
    BEET =[ 72, 50, 14,-28,-57,-72,-77,-78,-77,-76,-75,-74, -72,-15,.10, 5,0,.3],
    OP   =[ 34, 52, 72, 88, 98,100, 97, 88, 74, 56, 34, 14,  -8,  0, 0,  5,0,0],
    GOOI =[ 46, 64, 82, 94,100,100, 98, 95, 90, 84, 74, 62,  38,  5, 0, 12,0,0],
    SLIK =[ 54, 70, 84, 92, 95, 95, 94, 92, 90, 87, 82, 74,  52,  7, 0,  1,0,0];
var H0=5.1, H1=3.3;                               // moment van de hap, na het begin van de pauze
var film=[[0,LOOP],
  [tVang-.5,LOOP],[tVang+1.5,LOER],[tVang+3.2,LOER],[tVang+4.5,KRUL],[tVang+H0-.17,KRUL],[tVang+H0,HAP,1],[tVang+H0+.28,BEET],
  [tVang+H0+1.35,OP],[tVang+H0+2.5,OP],[tVang+H0+3.0,GOOI],[tVang+H0+3.6,SLIK],[tVang+H0+5.3,SLIK],[tVang+H0+6.9,LOOP],
  [tMis-.4,LOOP],[tMis+1.3,LOER],[tMis+2.0,LOER],[tMis+2.8,KRUL],[tMis+H1-.17,KRUL],[tMis+H1,HAP,1],[tMis+H1+.25,HAP],
  [tMis+H1+1.3,OP],[tMis+H1+2.6,OP],[tMis+H1+3.7,LOOP],
  [tKijk-.2,LOOP],[tKijk+.8,KIJKT],[tKijk+2.5,KIJKT],[tKijk+3.5,LOOP],[T,LOOP]];
var tHap=tVang+H0, tHap2=tMis+H1;
function houding(t){
  var i=0; while(i<film.length-2&&t>=film[i+1][0]) i++;
  var a=film[i],b=film[i+1],x=klem((t-a[0])/(b[0]-a[0]),0,1),r=[]; x=b[2]?x*x:x*x*(3-2*x);
  for(var k=0;k<18;k++) r.push(meng(a[1][k],b[1][k],x));
  return r;
}

/* ---------- Het skelet van de reiger op tijd t ---------- */
var SEG=.2, SNAVEL=1.0;
function skelet(t){
  var s=afstand(t),r=route(s),q=houding(t),f=s/STAP,i,g=PI/180;
  var psi=r[2],F=[cos(psi),0,sin(psi)],Z=[-sin(psi),0,cos(psi)];
  var gang=sin(2*PI*(f-.5));                      // knik van kop en hals bij elke stap
  var lucht=sin(2*PI*t*9/T)*.012;
  var hip=[r[0],1.5-q[14]+.03*cos(2*PI*f)+lucht,r[1]], hel=(q[13]+1.2*gang)*g, ch=cos(hel), sh=sin(hel);
  function lokaal(x,y,z){var a=x*ch-y*sh,b=x*sh+y*ch;return [hip[0]+F[0]*a+Z[0]*z,hip[1]+b,hip[2]+F[2]*a+Z[2]*z];}
  function richting(x,y,z){var a=x*ch-y*sh,b=x*sh+y*ch;return [F[0]*a+Z[0]*z,b,F[2]*a+Z[2]*z];}
  var hals=[lokaal(.36,.62,0)],p=hals[0].slice(),draai=q[16]*1.05,A,D;
  hals[0]=p.slice();
  for(i=0;i<12;i++){
    A=(q[i]+gang*3.2*(i<7?1:-1.1)+sin(2*PI*(t*5/T)+i*.5)*.8)*g;
    var y=draai*max(0,(i-6)/6), c=cos(y), d=sin(y);
    D=[cos(A)*(F[0]*c+Z[0]*d),sin(A),cos(A)*(F[2]*c+Z[2]*d)];
    p=[p[0]+D[0]*SEG,p[1]+D[1]*SEG,p[2]+D[2]*SEG]; hals.push(p);
  }
  A=(q[12]+gang*1.5)*g; c=cos(draai); d=sin(draai);
  var Fk=[F[0]*c+Z[0]*d,0,F[2]*c+Z[2]*d], K=[cos(A)*Fk[0],sin(A),cos(A)*Fk[2]], O=[-sin(A)*Fk[0],cos(A),-sin(A)*Fk[2]], Zk=[-Fk[2],0,Fk[0]];
  var kop=[p[0]+K[0]*.07,p[1]+K[1]*.07,p[2]+K[2]*.07];
  var punt=[0,1,2].map(function(k){return kop[k]+K[k]*(.24+SNAVEL);});
  /* poten: elke voet staat stil op de bodem zolang hij erop steunt */
  var voeten=[0,1].map(function(k){
    var u=f/2-k/2+.5, m=Math.floor(u), x=(u-m-.5)*2, w=zacht(-.42,.42,x), kant=k?1:-1;   // m: vorige stand, w: zwaai
    var pl=route((2*(m-.5)+k+meng(0,2,w)+.0)*STAP), zij=.15*kant, op=sin(PI*klem((x+.42)/.84,0,1)); op=op>0?Math.pow(op,.8):0;
    var va=pl[2]; return {p:[pl[0]-sin(va)*zij,DIEP+op*.86,pl[1]+cos(va)*zij],op:op,r:va,k:kant};
  });
  return {t:t,s:s,f:f,F:F,Z:Z,q:q,hip:hip,lokaal:lokaal,richting:richting,hals:hals,kop:kop,K:K,O:O,Zk:Zk,punt:punt,voeten:voeten,gang:gang};
}

/* ---------- Tekenvel: alle veren, schubben en blaadjes worden bij het starten met inkt getekend ---------- */
var VB=2048,VH=1024,vel=document.createElement('canvas'); vel.width=VB; vel.height=VH;
var c2=vel.getContext('2d'), rnd=toeval(77), INKT='#1F2A30';
var VAK={romp:[8,8,496,240],vleugel:[520,8,752,304],hals:[8,264,496,112],kop:[1288,8,240,128],snavel:[1288,152,240,48],poot:[1288,216,240,48],
  vis:[8,392,496,176],vin:[8,584,496,232],blad:[1544,8,240,240],bloem:[1800,8,240,176],oever:[0,832,2048,190]};
var STAAL={wit:'#F7F8F6',grijs:'#A9B8C1',donker:'#26333A',riet:'#7F9A86',riet2:'#A9A878',riet3:'#5C7C72',sigaar:'#7B5338',druppel:'#ffffff',licht:'#D3DCE1'},si=0;
function vak(naam,fn){var v=VAK[naam];c2.save();c2.beginPath();c2.rect(v[0]-4,v[1]-4,v[2]+8,v[3]+8);c2.clip();c2.translate(v[0],v[1]);fn(v[2],v[3]);c2.restore();}
for(var kl in STAAL){c2.fillStyle=STAAL[kl];c2.fillRect(520+si*32,328,32,32);VAK[kl]=[532+si*32,340,8,8];si++;}
function lijn(x,y,x2,y2,b,kleur,krom){c2.strokeStyle=kleur;c2.lineWidth=b;c2.beginPath();c2.moveTo(x,y);var mx=(x+x2)/2-(y2-y)*(krom||0),my=(y+y2)/2+(x2-x)*(krom||0);c2.quadraticCurveTo(mx,my,x2,y2);c2.stroke();}
c2.lineCap=c2.lineJoin='round';
/* een veer: punt naar rechts, met schacht, baarden en inktrand */
function veer(x,y,l,b,hoek,van,tot,rand){
  c2.save();c2.translate(x,y);c2.rotate(hoek);
  var g=c2.createLinearGradient(0,-b,0,b);g.addColorStop(0,tot);g.addColorStop(.45,van);g.addColorStop(1,tot);
  var p=new Path2D();p.moveTo(0,-b*.55);p.bezierCurveTo(l*.4,-b*1.1,l*.85,-b*.95,l,b*.12);p.bezierCurveTo(l*.82,b*1.05,l*.4,b*1.05,0,b*.55);p.closePath();
  c2.fillStyle=g;c2.fill(p);c2.save();c2.clip(p);
  c2.globalAlpha=.32;for(var i=0;i<l/5;i++){var u=i*5;lijn(u,0,u+b*.7,-b,.9,INKT);lijn(u,0,u+b*.7,b,.9,INKT);}
  c2.globalAlpha=.4;lijn(l*.1,b*.5,l*.9,b*.45,b*.22,'#fff',.03);c2.restore();
  c2.globalAlpha=.85;c2.strokeStyle=INKT;c2.lineWidth=rand;c2.stroke(p);lijn(2,0,l*.93,b*.08,rand*.7,INKT);c2.restore();
}
yield;vak('romp',function(B,H){                          // links staart, rechts borst; boven rug, onder buik
  var g=c2.createLinearGradient(0,0,0,H);g.addColorStop(0,'#8EA1AD');g.addColorStop(.42,'#A9B8C1');g.addColorStop(.62,'#DDE4E7');g.addColorStop(1,'#F6F7F5');
  c2.fillStyle=g;c2.fillRect(-4,-4,B+8,H+8);
  g=c2.createLinearGradient(B*.72,0,B,0);g.addColorStop(0,'rgba(247,248,246,0)');g.addColorStop(.7,'rgba(247,248,246,.95)');c2.fillStyle=g;c2.fillRect(B*.7,-4,B,H+8);
  for(var i=0;i<420;i++){var x=rnd()*B,y=rnd()*H;c2.globalAlpha=.1+rnd()*.18;lijn(x,y,x-14-rnd()*20,y+4+rnd()*8,1.1,y<H*.5?INKT:'#5B7280',.1);}
  c2.globalAlpha=.85;for(i=0;i<26;i++){x=B*(.6+rnd()*.3);y=H*(.66+rnd()*.1);lijn(x,y,x-30-rnd()*26,y+7,3+rnd()*3,'#2A373E',.06);}
  c2.globalAlpha=.75;for(i=0;i<16;i++){x=B*(.86+rnd()*.12);y=H*(.7+rnd()*.28);lijn(x,y,x-14,y+3,2.6,INKT);}
  c2.globalAlpha=1;
});
yield;vak('vleugel',function(B,H){                       // links schouder, rechts vleugelpunt
  var i,j,rij;
  for(i=0;i<8;i++) veer(B*(.42+i*.012),H*(.86-i*.062),B*(.40+i*.02),13,-.10-i*.012+.04,'#34444D','#1B252B',2.4);   // slagpennen
  for(i=0;i<9;i++) veer(B*(.30-i*.0),H*(.90-i*.075),B*(.44+.012*i),15,.02+i*.012,'#8FA3AF','#6B8190',2.2);           // armpennen
  var rijen=[[.36,.80,.17,9,'#A3B4BE','#8297A3'],[.27,.84,.15,10,'#AEBDC6','#8FA3AF'],[.19,.84,.13,10,'#B8C5CD','#9BADB8'],[.115,.80,.12,9,'#C3CED5','#A6B6C0'],[.05,.70,.10,8,'#CDD7DC','#B2C0C9'],[.005,.56,.09,6,'#D6DEE2','#BCC9D0']];
  for(j=0;j<rijen.length;j++){rij=rijen[j];
    for(i=0;i<rij[3];i++){var u=i/(rij[3]-1);veer(B*(rij[0]+.045*sin(u*PI)),H*(.5+(u-.5)*rij[1]*.93),B*rij[2],H*rij[1]/rij[3]*.72,(.5-u)*-.35+.1,rij[4],rij[5],1.7);}}
  c2.globalAlpha=.9;for(i=0;i<9;i++) veer(B*(.03+rnd()*.05),H*(.18+i*.022),B*(.45+rnd()*.25),4.5,.10+i*.012,'#E9EEF0','#C6D1D7',1.2);  // sierveren op de rug
  c2.globalAlpha=1;
});
yield;vak('hals',function(B,H){                          // links onderaan, boven = nek, onder = keel
  var g=c2.createLinearGradient(0,0,0,H);g.addColorStop(0,'#CCD6DB');g.addColorStop(.35,'#EEF1F1');g.addColorStop(1,'#FCFCFA');c2.fillStyle=g;c2.fillRect(-4,-4,B+8,H+8);
  for(var i=0;i<230;i++){var x=rnd()*B,y=rnd()*H*.8;c2.globalAlpha=.10+rnd()*.14;lijn(x,y,x-10-rnd()*12,y+3,1,'#4C616D',.1);}
  for(i=0;i<40;i++){x=B*(.04+i/40*.84);var gr=1-i/52;c2.globalAlpha=.92;lijn(x,H*(.80+rnd()*.04),x-9*gr-3,H*(.87+rnd()*.05),4.4*gr,INKT,.05);if(i%2)lijn(x+5,H*.93,x-6,H*.985,3.4*gr,INKT);}
  c2.globalAlpha=1;
});
yield;vak('kop',function(B,H){                           // links achterhoofd, rechts snavelbasis
  c2.fillStyle='#FBFBF9';c2.fillRect(-4,-4,B+8,H+8);
  c2.fillStyle='#1F2A30';c2.beginPath();c2.moveTo(-6,H*.10);c2.bezierCurveTo(B*.2,H*.10,B*.5,H*.16,B*.76,H*.30);c2.bezierCurveTo(B*.6,H*.40,B*.3,H*.50,-6,H*.52);c2.fill();
  c2.globalAlpha=.5;for(var i=0;i<30;i++){var y=H*(.12+rnd()*.42);lijn(rnd()*B*.5,y,-4,y+2,1.6,i%3?INKT:'#5B7280');}
  c2.globalAlpha=.22;for(i=0;i<40;i++){y=H*(.55+rnd()*.4);var x=rnd()*B*.9;lijn(x,y,x-10,y+3,1.2,'#4C616D');}
  c2.globalAlpha=1;c2.fillStyle='#E9B77A';c2.beginPath();c2.moveTo(B,H*.34);c2.lineTo(B*.72,H*.46);c2.lineTo(B,H*.62);c2.fill();   // teugel
  c2.save();c2.translate(B*.66,H*.46);c2.scale(1.5,1);c2.fillStyle=INKT;c2.beginPath();c2.arc(0,0,14,0,7);c2.fill();c2.fillStyle='#F6C22E';c2.beginPath();c2.arc(0,0,11,0,7);c2.fill();
  c2.fillStyle='#10181C';c2.beginPath();c2.arc(1,0,6,0,7);c2.fill();c2.fillStyle='#fff';c2.beginPath();c2.arc(3.4,-3.4,2.4,0,7);c2.fill();c2.restore();
});
yield;vak('snavel',function(B,H){
  var g=c2.createLinearGradient(0,0,B,0);g.addColorStop(0,'#F2A03C');g.addColorStop(.5,'#EE7A1B');g.addColorStop(1,'#D9601A');c2.fillStyle=g;c2.fillRect(-4,-4,B+8,H+8);
  g=c2.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(80,45,25,.6)');g.addColorStop(.35,'rgba(80,45,25,0)');c2.fillStyle=g;c2.fillRect(-4,-4,B+8,H+8);
  c2.globalAlpha=.35;for(var i=0;i<14;i++){var x=rnd()*B*.7;lijn(x,H*(.2+rnd()*.6),x+40,H*(.3+rnd()*.5),1,'#7A3A12');}
  c2.globalAlpha=1;lijn(6,H*.34,30,H*.38,3,INKT);
});
yield;vak('poot',function(B,H){
  c2.fillStyle='#6E6A58';c2.fillRect(-4,-4,B+8,H+8);c2.globalAlpha=.5;for(var i=0;i<30;i++){lijn(i*8,2,i*8+3,H*.8,1.6,INKT);}c2.globalAlpha=.4;c2.fillStyle='#A9A283';c2.fillRect(0,H*.1,B,H*.2);c2.globalAlpha=1;
});
yield;vak('vis',function(B,H){                           // links staart, rechts kop
  var g=c2.createLinearGradient(0,0,0,H);g.addColorStop(0,'#4F6E63');g.addColorStop(.28,'#A9B98F');g.addColorStop(.55,'#F1E6BE');g.addColorStop(1,'#FFFDF4');c2.fillStyle=g;c2.fillRect(-4,-4,B+8,H+8);
  c2.globalAlpha=.5;for(var i=0;i<34;i++)for(var j=0;j<9;j++){c2.strokeStyle='#3F564C';c2.lineWidth=1.5;c2.beginPath();c2.arc(i*11.5+(j%2)*5.7,j*17+14,9,PI*.6,PI*1.4);c2.stroke();}
  c2.globalAlpha=1;c2.fillStyle='rgba(222,214,170,.95)';c2.beginPath();c2.moveTo(B*.8,-4);c2.quadraticCurveTo(B*.72,H*.5,B*.82,H+4);c2.lineTo(B+4,H+4);c2.lineTo(B+4,-4);c2.fill();
  c2.fillStyle='rgba(79,110,99,.8)';c2.fillRect(B*.78,-4,B*.3,H*.24);lijn(B*.8,H*.12,B*.81,H*.86,3.5,INKT,-.12);
  c2.save();c2.translate(B*.905,H*.42);c2.scale(1,1.1);c2.fillStyle=INKT;c2.beginPath();c2.arc(0,0,15,0,7);c2.fill();c2.fillStyle='#F3A63A';c2.beginPath();c2.arc(0,0,12,0,7);c2.fill();c2.fillStyle='#10181C';c2.beginPath();c2.arc(0,0,6.5,0,7);c2.fill();c2.restore();
});
yield;vak('vin',function(B,H){                           // staart en vinnen, plat; middenlijn = midden van de vis
  function vin(p){var v=new Path2D();v.moveTo(p[0]*B,p[1]*H);for(var i=2;i<p.length;i+=4)v.quadraticCurveTo(p[i]*B,p[i+1]*H,p[i+2]*B,p[i+3]*H);v.closePath();c2.fillStyle='#E0532F';c2.fill(v);c2.save();c2.clip(v);c2.globalAlpha=.55;
    for(var k=0;k<14;k++)lijn(p[0]*B,p[1]*H,(p[0]+(k/13-.5)*.5)*B,(p[1]<.5?0:p[1]>.52?1:k/13)*H,1.4,'#7E2412');c2.globalAlpha=1;c2.restore();c2.strokeStyle=INKT;c2.lineWidth=3;c2.stroke(v);}
  vin([.30,.44,.14,.34,.02,.08,.06,.4,.085,.5,.06,.6,.02,.92,.14,.66,.30,.56]);
  vin([.63,.32,.56,.08,.47,.05,.46,.18,.44,.34]); vin([.45,.66,.38,.92,.30,.92,.32,.8,.33,.62]); vin([.67,.70,.60,.95,.54,.93,.55,.84,.58,.70]);
});
yield;vak('blad',function(B,H){                          // waterlelieblad
  c2.translate(B/2,H/2);var p=new Path2D();p.moveTo(0,0);p.arc(0,0,B*.47,.22,2*PI-.12);p.closePath();var g=c2.createRadialGradient(0,0,8,0,0,B*.47);g.addColorStop(0,'#A9C08F');g.addColorStop(.7,'#6E977F');g.addColorStop(1,'#44705F');c2.fillStyle=g;c2.fill(p);
  c2.save();c2.clip(p);c2.globalAlpha=.5;for(var i=0;i<17;i++){var a=.3+i*.36;lijn(0,0,cos(a)*B*.5,sin(a)*B*.5,2.2,i%2?'#DCE8CF':'#24463B',.08);}c2.restore();c2.strokeStyle=INKT;c2.lineWidth=5;c2.stroke(p);
});
yield;vak('bloem',function(B,H){
  c2.translate(B/2,H*.86);function blaadje(a,l,b,k){c2.save();c2.rotate(a);c2.beginPath();c2.moveTo(0,0);c2.bezierCurveTo(-b,-l*.4,-b*.7,-l*.8,0,-l);c2.bezierCurveTo(b*.7,-l*.8,b,-l*.4,0,0);var g=c2.createLinearGradient(0,0,0,-l);g.addColorStop(0,k);g.addColorStop(.6,'#fff');c2.fillStyle=g;c2.fill();c2.strokeStyle=INKT;c2.lineWidth=2.6;c2.stroke();lijn(0,-l*.2,0,-l*.75,1,'#C98D97');c2.restore();}
  [-1.25,1.25,-.95,.95,-.62,.62,-.3,.3,0].forEach(function(a,i){blaadje(a,H*(.62+.02*i),18,'#F3C5CB');});
  [-.7,.7,-.35,.35].forEach(function(a){blaadje(a,H*.42,15,'#F7D9C0');});c2.fillStyle='#F2B63B';c2.beginPath();c2.ellipse(0,-14,20,10,0,0,7);c2.fill();
});
yield;vak('oever',function(B,H){                         // verre oever in dunne inkt
  var i,x;
  function boom(x,h,b,a,soort){c2.globalAlpha=a;for(var i=0;i<46;i++){var u=rnd(),v=rnd();var bb=soort===1?b*.28:b*(.35+.65*sin(PI*min(1,u*.9+.12)));c2.beginPath();c2.ellipse(x+(v-.5)*2*bb,H-h*(.18+u*.8),h*.10*(soort===1?.7:1),h*.075,rnd()*3,0,7);c2.fill();}c2.fillRect(x-1.2,H-h*.5,2.4,h*.5);}
  [['#B4C6CE',.20,.55,60],['#8FA8B3',.26,.42,46],['#6B8794',.30,.30,34]].forEach(function(L,k){
    c2.fillStyle=L[0];c2.globalAlpha=.75;c2.beginPath();c2.moveTo(0,H);for(var x=0;x<=B;x+=16)c2.lineTo(x,H-H*(.10+.05*sin(x*PI*2/B*(5+k*3)+k)+.03*sin(x*PI*2/B*17)+(2-k)*.05));c2.lineTo(B,H);c2.fill();
    for(var i=0;i<L[3];i++){var h=H*(L[2]*(.55+rnd()*.75));boom(rnd()*B,h,h*.45,L[1],rnd()<.18?1:0);}});
  c2.globalAlpha=.8;c2.fillStyle='#6F8A97';var kx=B*.60;c2.fillRect(kx,H*.42,15,H*.58);c2.beginPath();c2.moveTo(kx-2,H*.43);c2.lineTo(kx+7.5,H*.06);c2.lineTo(kx+17,H*.43);c2.fill();c2.beginPath();c2.moveTo(kx+15,H*.62);c2.lineTo(kx+24,H*.52);c2.lineTo(kx+52,H*.52);c2.lineTo(kx+58,H*.62);c2.lineTo(kx+56,H);c2.lineTo(kx+15,H);c2.fill(); // kerkje
  c2.globalAlpha=.55;for(i=0;i<900;i++){x=rnd()*B;lijn(x,H+2,x+(rnd()-.5)*6,H-6-rnd()*13,1.2,'#4F6E77');}c2.globalAlpha=1;
});

/* ---------- Bouwen van vormen ---------- */
var MAXV=26000, vb=new Float32Array(MAXV*9), ib=new Uint16Array(MAXV*6), nv=0, ni=0;
var gx=new Float32Array(3*2048), gm=new Float32Array(3*2048);
/* een rooster van punten; fn vult gx (punt) en gm (midden, voor de richting van het licht) */
function rooster(nu,nw,fn,naam,rand,dicht,uv){
  var v=VAK[naam],start=nv,i,j,k=0,a,b,c,d,x,y,z,l;
  for(i=0;i<nu;i++)for(j=0;j<nw;j++,k+=3) fn(i/(nu-1),dicht?j/(nw-1)*2*PI:j/(nw-1),k);
  for(i=0;i<nu;i++)for(j=0;j<nw;j++){
    k=(i*nw+j)*3; a=(max(0,i-1)*nw+j)*3; b=(min(nu-1,i+1)*nw+j)*3;
    c=(i*nw+(dicht?(j?j-1:nw-2):max(0,j-1)))*3; d=(i*nw+(dicht?(j<nw-1?j+1:1):min(nw-1,j+1)))*3;
    var ax=gx[b]-gx[a],ay=gx[b+1]-gx[a+1],az=gx[b+2]-gx[a+2],bx=gx[d]-gx[c],by=gx[d+1]-gx[c+1],bz=gx[d+2]-gx[c+2];
    x=ay*bz-az*by;y=az*bx-ax*bz;z=ax*by-ay*bx;l=wortel(x*x+y*y+z*z)||1;
    if(x*(gx[k]-gm[k])+y*(gx[k+1]-gm[k+1])+z*(gx[k+2]-gm[k+2])<0) l=-l;
    var o=nv*9,u=i/(nu-1),w=j/(nw-1); if(dicht) w=w<.5?w*2:2-w*2; if(uv) u=1-u;
    vb[o]=gx[k];vb[o+1]=gx[k+1];vb[o+2]=gx[k+2];vb[o+3]=x/l;vb[o+4]=y/l;vb[o+5]=z/l;
    vb[o+6]=(v[0]+u*v[2])/VB;vb[o+7]=(v[1]+w*v[3])/VH;vb[o+8]=rand;nv++;
  }
  for(i=0;i<nu-1;i++)for(j=0;j<nw-1;j++){a=start+i*nw+j;ib[ni++]=a;ib[ni++]=a+1;ib[ni++]=a+nw;ib[ni++]=a+1;ib[ni++]=a+nw+1;ib[ni++]=a+nw;}
}
function pt(k,p,m){gx[k]=p[0];gx[k+1]=p[1];gx[k+2]=p[2];gm[k]=m[0];gm[k+1]=m[1];gm[k+2]=m[2];}
/* buis langs punten; B = zijrichting, straal(u) */
function buis(P,straal,kanten,naam,rand,B,om){
  rooster(P.length,kanten+1,function(u,h,k){
    var i=Math.round(u*(P.length-1)),p=P[i],a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=wortel(dx*dx+dy*dy+dz*dz)||1;dx/=l;dy/=l;dz/=l;
    var nx=dy*B[2]-dz*B[1],ny=dz*B[0]-dx*B[2],nz=dx*B[1]-dy*B[0]; l=wortel(nx*nx+ny*ny+nz*nz)||1;nx/=l;ny/=l;nz/=l;   // n: haaks op pad en zijkant
    var r=straal(u),c=cos(h)*r,s=sin(h)*r;
    pt(k,[p[0]+nx*c+B[0]*s,p[1]+ny*c+B[1]*s,p[2]+nz*c+B[2]*s],p);
  },naam,rand,true,om);
}
function los(naam,a,b,c,d,vlag){                   // plat vlak: linksboven, rechtsboven, rechtsonder, linksonder
  var v=VAK[naam],s=nv,q=[a,b,c,d],w=[[0,0],[1,0],[1,1],[0,1]];
  for(var i=0;i<4;i++){var o=nv++*9;vb[o]=q[i][0];vb[o+1]=q[i][1];vb[o+2]=q[i][2];vb[o+3]=0;vb[o+4]=1;vb[o+5]=0;vb[o+6]=(v[0]+w[i][0]*v[2])/VB;vb[o+7]=(v[1]+w[i][1]*v[3])/VH;vb[o+8]=vlag;}
  ib[ni++]=s;ib[ni++]=s+1;ib[ni++]=s+2;ib[ni++]=s;ib[ni++]=s+2;ib[ni++]=s+3;
}

/* romp: [plek, rug, buik, halve breedte] */
var ROMP=[[-1.42,.17,.12,.03],[-1.15,.32,.08,.12],[-.85,.53,.02,.23],[-.5,.77,-.05,.35],[-.15,.94,-.10,.43],[.2,1.0,-.08,.45],[.48,.95,.02,.39],[.68,.82,.18,.28],[.80,.62,.36,.13],[.83,.5,.48,.01]];
function rompOp(x){return tabel(ROMP,x);}
var rompTab=[];(function(){for(var i=0;i<=30;i++){var u=i/30,x=meng(-1.42,.83,1-(1-u)*(1-u*.25));rompTab.push([x].concat(rompOp(x)));}})();
var vleugelTab=[];(function(){for(var i=0;i<=22;i++){var row=[],u=i/22,x=.66-u*2.12,b=rompOp(max(-1.42,x)),mid=(b[0]+b[1])/2,ho=(b[0]-b[1])/2,yc=.60-.42*u-.06*sin(u*PI),hh=.47*wortel(sin(PI*min(1,.16+u*.72)))*(1-.45*u);
  for(var j=0;j<=10;j++){var y=yc+hh*(1-j/5),v=klem((y-mid)/max(ho,.1),-1,1);row.push([x,y,max(b[2]*wortel(max(.12,1-v*v)),.05)+.035]);}vleugelTab.push(row);}})();
function reiger(S,t){
  var L=S.lokaal,q=S.q,Z=S.Z,i,k;
  rooster(31,23,function(u,h,k){var r=rompTab[Math.round(u*30)],m=(r[1]+r[2])/2,o=(r[1]-r[2])/2,s=sin(h),c=cos(h);pt(k,L(r[0],m+o*c,r[3]*s*(1-.12*c)),L(r[0],m,0));},'romp',.02,true);
  /* staart */
  for(i=-2;i<=2;i++) buis([0,1,2,3].map(function(k){return L(-1.1-k*.15,.24-k*.045-abs(i)*.01,i*(.03+k*.022));}),function(u){return .055*(1-u*.75);},5,'grijs',.013,Z);
  /* poten */
  S.voeten.forEach(function(v){
    var h=L(-.02,.08,v.k*.17),f=v.p,dx=f[0]-h[0],dy=f[1]+.03-h[1],dz=f[2]-h[2],d=wortel(dx*dx+dy*dy+dz*dz),l1=1.0,l2=1.24,D=min(d,l1+l2-.002);
    var a=(l1*l1-l2*l2+D*D)/(2*D),o=wortel(max(0,l1*l1-a*a)),e=[dx/d,dy/d,dz/d],F=S.F,ee=e[0]*F[0]+e[1]*F[1]+e[2]*F[2];
    var b=[-F[0]+e[0]*ee,e[1]*ee,-F[2]+e[2]*ee],bl=wortel(b[0]*b[0]+b[1]*b[1]+b[2]*b[2]);
    var knie=[0,1,2].map(function(k){return h[k]+e[k]*a+b[k]/bl*o;}),P=[],i;
    for(i=0;i<=8;i++) P.push([0,1,2].map(function(k){return meng(h[k],knie[k],i/8);}));
    buis(P.slice(0,6),function(u){return meng(.17,.045,Math.pow(u,.8));},8,'wit',.015,Z);
    var a1=[0,1,2].map(function(k){return meng(h[k],knie[k],.94);}),a2=[0,1,2].map(function(k){return meng(knie[k],f[k],.05);});
    P=P.slice(4,8).concat([0,.25,.5,.75,1].map(function(x){return [0,1,2].map(function(k){return a1[k]*(1-x)*(1-x)+2*knie[k]*x*(1-x)+a2[k]*x*x;});}));
    for(i=1;i<=6;i++) P.push([0,1,2].map(function(k){return meng(a2[k],f[k],i/6);}));
    buis(P,function(u){var g=(u-6/14)/.10;return .037+.020*Math.exp(-g*g)+.012*Math.pow(u,14);},8,'poot',.013,Z);
    [[-.5,.42],[0,.5],[.5,.42],[PI,.24]].forEach(function(n){var w=v.r+n[0],zak=v.op*1.15,c=cos(zak),s=sin(zak);
      buis([0,1,2,3].map(function(k){var l=n[1]*k/3;return [f[0]+cos(w)*l*c,f[1]+.03-l*s-(k?.01:0)-.05*v.op*k*k/9,f[2]+sin(w)*l*c];}),function(u){return .026*(1-.65*u);},5,'poot',.010,[-sin(w),0,cos(w)]);});
  });
  /* hals: vloeiende lijn door de wervels, met de slikbeweging */
  var H=S.hals,P=[],m=34,sl=klem((t-tHap-3.75)/2.0,0,1),bult=sl>0&&sl<1?.075*sin(PI*sl):0;
  for(i=0;i<=m;i++){var u=i/m*12,a=min(11,Math.floor(u)),x=u-a,p0=H[max(0,a-1)],p1=H[a],p2=H[a+1],p3=H[min(12,a+2)];
    P.push([0,1,2].map(function(k){return .5*(2*p1[k]+(p2[k]-p0[k])*x+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*x*x+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*x*x*x);}));}
  function halsStraal(u){var g=(u-(1-sl))/.07;return .098+.24*Math.pow(1-u,2.6)+bult*Math.exp(-g*g);}
  buis(P,halsStraal,14,'hals',.017,S.q[16]?S.Zk.map(function(z,k){return meng(Z[k],z,.5);}):Z);
  /* siersnoeren op de borst */
  for(i=0;i<9;i++){var b=P[4+i%5],c=P[5+i%5],zi=((i*4)%9-4)/4,ln=.42+.04*((i*5)%7),r=halsStraal((4+i%5)/m)*.86,w=sin(2*PI*t*7/T+i)*.03+S.gang*.02;
    var on=S.richting(.72,-.7,0),st=[0,1,2].map(function(k){return b[k]+on[k]*r*wortel(1-zi*zi*.6)+Z[k]*zi*r*.8;});
    buis([0,1,2,3,4,5].map(function(k){var v=k/5;return [st[0]+S.F[0]*(.05*v-.10*v*v+w*v)+Z[0]*zi*.04*v,st[1]-ln*v,st[2]+S.F[2]*(.05*v-.10*v*v+w*v)+Z[2]*zi*.04*v];}),function(u){return .024*(1-u*.9);},4,i%3?'wit':'licht',.0045,Z);}
  /* vleugels */
  [-1,1].forEach(function(kant){rooster(23,11,function(u,w,k){var p=vleugelTab[Math.round(u*22)][Math.round(w*10)],lo=q[17]*u;pt(k,L(p[0],p[1]+lo*.16,kant*(p[2]+lo*.22)),L(p[0],p[1]-.02,0));},'vleugel',0,false);
    for(var i=0;i<5;i++) buis([0,1,2,3,4,5].map(function(k){var v=k/5,x=.30-i*.10-v*(.62+.13*((i*3)%5)),r=rompOp(max(-1.4,x));return L(x,.93-i*.075-v*(.30+.05*i)-.12*v*v+sin(2*PI*t*6/T+i+v*2)*.012*v,kant*(min(r[2]*.8,.33)+.045+i*.022));}),function(u){return .02*min(1,.12+u*3.5)*(1-.9*u);},4,i%2?'wit':'licht',.0045,Z);});
  /* kop */
  var K=S.K,O=S.O,Zk=S.Zk,C=S.kop,KT=[[-.19,.01,.02,.02],[-.17,.055,.05,-.01],[-.10,.105,.085,-.01],[0,.128,.10,0],[.1,.120,.092,0],[.19,.092,.072,-.008],[.27,.066,.054,-.015]];
  function K3(x,y,z){return [C[0]+K[0]*x+O[0]*y+Zk[0]*z,C[1]+K[1]*x+O[1]*y+Zk[1]*z,C[2]+K[2]*x+O[2]*y+Zk[2]*z];}
  rooster(15,17,function(u,h,k){var x=meng(-.19,.27,u),r=tabel(KT,x);pt(k,K3(x,r[2]+r[0]*cos(h),r[1]*sin(h)),K3(x,r[2],0));},'kop',.015,true);
  /* met een vis in de bek gaat de ondersnavel er achterlangs: de vis zit dan echt tussen de twee helften */
  var op=q[15]*PI/180,dh=t-tHap,wijk=(Zk[2]>0?-1:1)*.30*zacht(0,.25,dh)*(1-zacht(3.45,3.75,dh));
  [[1,.052,.052,op*.4,-.004],[-1,.040,.046,-op*.6,-.024]].forEach(function(b){rooster(9,11,function(u,h,k){var x=u*SNAVEL,r=(1-u)*(1-.12*u)+.05,c=cos(h),y=b[4]*(1-u)-.010+(c*b[0]>0?c*b[1]*r:c*.010*r),ca=cos(b[3]),sa=sin(b[3]);
    var zij=b[0]<0?wijk*u:0;pt(k,K3(.24+x*ca-y*sa,x*sa+y*ca,b[2]*r*sin(h)+zij),K3(.24+x*ca,x*sa+b[4]*(1-u)-.01+b[0]*b[1]*r*.4,zij));},'snavel',.011,true);});
  /* kuif */
  for(i=0;i<3;i++) buis([0,1,2,3,4,5,6].map(function(k){var v=k/6,l=.86-i*.14,a=K3(-.15,.05-i*.02,(i-1)*.02),ho=wortel(K[0]*K[0]+K[2]*K[2]);
    return [a[0]-K[0]*l*v,a[1]-K[1]*l*v*.6+.05*sin(v*2.5)-(.16+.05*i)*v*v*(.4+ho*.6)+sin(2*PI*t*8/T-v*2.4+i)*.03*v,a[2]-K[2]*l*v];}),function(u){return .021*(1-.85*u);},4,'donker',0,Zk);
}

/* ---------- Vissen ---------- */
var VT=[[0,.042,.02],[.12,.05,.03],[.35,.122,.065],[.6,.158,.085],[.8,.13,.075],[.93,.07,.05],[1,.02,.015]];
function vis(p,F,Zz,U,maat,slag,kracht){
  var l=.74*maat;
  function V(u,y,z){var b=kracht*.10*sin(slag-(1-u)*3.2)*(1-u)*(1-u*.4);z+=b;return [p[0]+(F[0]*(u-.5)*l)+U[0]*y*maat+Zz[0]*z*maat,p[1]+(F[1]*(u-.5)*l)+U[1]*y*maat+Zz[1]*z*maat,p[2]+(F[2]*(u-.5)*l)+U[2]*y*maat+Zz[2]*z*maat];}
  rooster(11,13,function(u,h,k){var r=tabel(VT,u);pt(k,V(u,r[0]*cos(h),r[1]*sin(h)),V(u,0,0));},'vis',.011*maat,true);
  rooster(9,3,function(u,w,k){var x=u*1.35-.33;pt(k,V(x,.30*(1-2*w),0),V(x,.30*(1-2*w),-.1));},'vin',0,false);
}
/* de hap precies diep genoeg maken */
(function(){var a=-.4,b=.7;for(var i=0;i<16;i++){var m=(a+b)/2;HAP[14]=BEET[14]=m;if(skelet(tHap).punt[1]<-.42)b=m;else a=m;}})();
var S1=skelet(tHap),S2=skelet(tHap2),D1=S1.punt.slice(),D2=S2.punt.slice();
function pad(P,t){                                 // vloeiend pad door [tijd,x,y,z]
  return tabel(P,t);
}
var V1=[[tHap-15.5,-8.5,-.9,4.6],[tHap-12,-6.2,-.75,3.6],[tHap-9,-4.2,-.6,2.6],[tHap-6.5,-2.7,-.5,2.1],[tHap-4,-1.5,-.45,1.5],[tHap-2,D1[0]+.75,-.42,D1[2]+.35],[tHap-.8,D1[0]+.22,D1[1]+.02,D1[2]+.06],[tHap,D1[0]+.02,D1[1]+.02,D1[2]],[tHap+1,D1[0]-.4,D1[1],D1[2]]];
var V2=[[0,5.2,-.8,2.6],[tMis-12,5.4,-.8,2.8],[tMis-7,4.6,-.6,1.6],[tMis-3,3.4,-.5,.2],[tMis,2.4,-.45,-.5],[tMis+2,D2[0]+.25,-.42,D2[2]+.12],[tHap2-.45,D2[0]+.02,D2[1]+.05,D2[2]+.02],[tHap2-.08,D2[0]-.08,D2[1]+.02,D2[2]+.08],[tHap2+.25,D2[0]-1.2,-.5,D2[2]+1.1],[tHap2+.9,D2[0]-2.4,-.6,D2[2]+2.6],[tHap2+2.6,1.2,-.7,5.0],[tHap2+5,3.6,-.8,4.6],[T,5.2,-.8,2.6]];
var SCHOOL=[[1.3,3.6,2.1,.8,1,2,0,.66],[.2,4.7,2.3,.7,1,1,2.1,.55],[-1.2,3.1,1.7,.9,1,2,4.0,.5],[1.8,5.6,1.6,.6,1,1,1.1,.7],[-2.6,5.0,2.4,.8,1,1,5.2,.6],[-.2,2.4,2.6,.5,1,1,3.3,.42]];
function schoolPlek(i,t){
  var s=SCHOOL[i],a=2*PI*t/T*s[4]*(i%2?-1:1)+s[6],x=s[0]+s[2]*cos(a)+.35*sin(3*a+i),z=s[1]+s[3]*sin(a*s[5])+.2*cos(2*a),y=-.55-.12*sin(2*a+i);
  [[tHap,D1],[tHap2,D2]].forEach(function(h){var d=t-h[0];if(d>0&&d<9){var dx=x-h[1][0],dz=z-h[1][2],r=wortel(dx*dx+dz*dz)+.3,k=1.3/(1+r)*(1-Math.exp(-d*5))*(1-zacht(3,9,d));x+=dx/r*k;z+=max(0,dz)/r*k;}});
  return [x,y,z];
}
function zwem(fn,t,maat,slagen,extra){
  var a=fn(t-.06),p=fn(t),b=fn(t+.06),dx=b[0]-a[0],dy=(b[1]-a[1])*.5,dz=b[2]-a[2],l=wortel(dx*dx+dy*dy+dz*dz),v=l/.12;
  if(l<1e-5){dx=-1;dy=dz=0;l=1;} var F=[dx/l,dy/l,dz/l],h=wortel(F[0]*F[0]+F[2]*F[2])||1,Zz=[-F[2]/h,0,F[0]/h];
  vis(p,F,Zz,[0,1,0],maat,2*PI*t*slagen/T+(extra||0),.7+min(1.2,v*.5));
}
function vissen(S,t){
  for(var i=0;i<SCHOOL.length;i++) (function(i){zwem(function(x){return schoolPlek(i,rest(x,T));},t,SCHOOL[i][7],T*1.4|0,i);})(i);
  zwem(function(x){return pad(V2,klem(x,0,T));},t,.66,T*2|0,0);
  var d=t-tHap, tt=d>20?t-T:t;
  if(d<0||d>20){ if(tt>V1[0][0]) zwem(function(x){return pad(V1,x);},tt,.72,T*1.7|0,1); }
}
/* de gevangen vis zit in de snavel en glijdt daarna naar binnen; hij ligt achter de bovensnavel en voor de ondersnavel */
function vangst(S,t){
  var d=t-tHap; if(d<0||d>3.75) return;
  var dr=zacht(2.45,2.95,d),gl=zacht(3.0,3.7,d),a=(1-dr)*PI*.46,K=S.K,O=S.O,Z=S.Zk,x=meng(.24+SNAVEL*.74,.10,gl),hop=.16*sin(PI*klem((d-2.5)/.6,0,1)),sp=(1-zacht(1.8,3,d))*sin(d*23)*.16,ac=(Z[2]>0?-1:1)*.115*(1-.75*gl);
  var P=[0,1,2].map(function(k){return S.kop[k]+K[k]*x+O[k]*(hop-.02)+Z[k]*ac;}),c=cos(a+sp),s=sin(a+sp);
  var F=[0,1,2].map(function(k){return -K[k]*c+O[k]*s;}),U=[0,1,2].map(function(k){return O[k]*c+K[k]*s;});
  vis(P,F,Z,U,.72*(1-.55*gl),d*21,(1-.7*dr)*1.5);
}

/* ---------- Riet en waterlelies ---------- */
var RIET=[];(function(){var r=toeval(5),i;
  for(i=0;i<34;i++){var a=r(),v=i<20;RIET.push({x:v?3.75+a*2.6+r()*.5:4.4+a*4,z:v?-1.8+r()*3.0:-6+r()*3,h:1.5+r()*1.9,k:(r()-.6)*.7,f:r()*6,s:i%5===1,c:['riet','riet3','riet2'][i%3],b:.03+r()*.022});}
  for(i=0;i<11;i++) RIET.push({x:-5.9+r()*1.5,z:-9.5+r()*2.5,h:1.1+r()*1.5,k:(r()-.4)*.6,f:r()*6,s:i%5===2,c:['riet','riet3'][i%2],b:.035});
})();
function riet(t){
  RIET.forEach(function(g,i){var w=.07*sin(2*PI*t*6/T+g.f+g.x*.4)+.03*sin(2*PI*t*13/T+g.f*2),P=[],m=7;
    for(var k=0;k<=m;k++){var v=k/m,b=(g.s?.25:1)*(g.k+w)*v*v;P.push([g.x+b*g.h*.6,-.4+(g.h+.4)*(v-(g.s?0:.10*v*v*abs(g.k))),g.z+.1*v*sin(g.f)]);}
    buis(P,function(u){return g.s?.017:g.b*(1-Math.pow(u,2.2))*(.6+u*.8)+.003;},4,g.c,.008,[0,0,1]);
    if(g.s) buis([.80,.82,.88,.93,.95].map(function(v){var k=min(m-1,Math.floor(v*m)),x=v*m-k;return [0,1,2].map(function(j){return meng(P[k][j],P[k+1][j],x);});}),function(u){return u===0||u===1?.012:.06;},7,'sigaar',.011,[0,0,1]);
  });
}
var LELIE=[[1.75,4.3,.30,.3],[2.15,3.75,.26,2.2],[1.35,4.75,.22,4.4],[2.5,3.1,.30,1.2],[2.05,3.05,.21,5.4],[3.0,2.2,.32,3.3],[-3.9,3.4,.34,.9],[-3.3,3.0,.27,3.9]];
function lelies(t){
  LELIE.forEach(function(l,i){var w=2*PI*t/T,x=l[0]+.05*sin(w*3+i),z=l[1]+.05*cos(w*4+i),a=l[3]+.12*sin(w*2+i),c=cos(a)*l[2],s=sin(a)*l[2],y=.012;
    los('blad',[x-c+s,y,z-s-c],[x+c+s,y,z+s-c],[x+c-s,y,z+s+c],[x-c-s,y,z-s+c],-1);});
  [[1.9,4.02,.17],[2.68,2.95,.16]].forEach(function(b,i){var x=b[0]+.05*sin(2*PI*t/T*3+(i?3:0)),z=b[1];los('bloem',[x-b[2],b[2]*1.38,z],[x+b[2],b[2]*1.38,z],[x+b[2],-.04,z],[x-b[2],-.04,z],-1);});
}

/* ---------- Kringen en druppels: vooraf uitgerekend uit de beweging zelf ---------- */
var KRING=[],DRUP=[];
yield* (function*(){
  var r=toeval(9),st=1/50,vorig=skelet(T-st),t,S,k,i;
  for(t=0;t<T-1e-6;t+=st){S=skelet(t);if(Math.round(t/st)%60===0)yield;
    for(k=0;k<2;k++){var a=vorig.voeten[k].p,b=S.voeten[k].p;
      if((a[1]<0)!==(b[1]<0)){var uit=b[1]>0;KRING.push([t,b[0],b[2],uit?.55:.95]);
        if(uit) for(i=0;i<9;i++){var q=t+.04+i*.045+r()*.03,s=skelet(rest(q,T)).voeten[k].p;DRUP.push([q,s[0]+(r()-.5)*.1,s[1]-.12,s[2],(r()-.5)*.25,-.1,(r()-.5)*.25,.5+r()*.5]);}
        else for(i=0;i<5;i++) DRUP.push([t,b[0],.02,b[2],(r()-.5)*.9,.7+r()*.6,(r()-.5)*.8,.5+r()*.4]);}}
    if((vorig.punt[1]<0)!==(S.punt[1]<0)){var p=S.punt,on=S.punt[1]<0;KRING.push([t,p[0],p[2],on?2.2:1.3]);
      for(i=0;i<(on?80:18);i++){var h=r()*2*PI,v=.25+r()*1.1;DRUP.push([t+r()*.09,p[0]+cos(h)*.09,.02,p[2]+sin(h)*.06,cos(h)*v,(on?.7+3.1*Math.pow(r(),1.4):.6+r()),sin(h)*v*.8,.28+.75*Math.pow(r(),2.2)]);}
      if(!on) for(i=0;i<16;i++){q=t+.1+i*.09+i*i*.006+r()*.09;s=skelet(rest(q,T)).punt;DRUP.push([q,s[0],s[1]-.03,s[2],0,0,0,.55+r()*.4]);if(i%4===0)KRING.push([q+wortel(2*max(0,s[1])/5),s[0],s[2],.3]);}}
    vorig=S;}
  for(t=tVang+1;t<tVang+13;t+=2.7) KRING.push([t,S1.voeten[0].p[0],S1.voeten[0].p[2],.28]);
  SCHOOL.forEach(function(s,i){var q=rest(i*9.7+4,T),p=schoolPlek(i,q);KRING.push([q,p[0],p[2],.42]);});
})();

/* ---------- Schilders (shaders) ---------- */
function schilder(v,f){
  var p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(function(s){var h=gl.createShader(s[0]);gl.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s[1]);gl.compileShader(h);gl.attachShader(p,h);p.h=h;});
  ['a','b','c','d'].forEach(function(n,i){gl.bindAttribLocation(p,i,n);});gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS)){ terug('shader: '+[v,f].map(function(x,i){return gl.getShaderInfoLog(gl.getAttachedShaders(p)[i]);}).join(' | ')+' | '+gl.getProgramInfoLog(p)+' | fout '+gl.getError()); if(window.console)console.warn('visser',held.dataset.visser); return null; }
  var u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(var i=0;i<n;i++){var a=gl.getActiveUniform(p,i).name;u[a.replace('[0]','')]=gl.getUniformLocation(p,a);}
  return {p:p,u:u};
}
/* M = (2X0/B-1, 2f/B, 1-2Yh/H, 2f/H), oog = (hoogte, afstand) */
var PROJ='uniform vec4 M;uniform vec2 oog;vec4 proj(vec3 p){float d=oog.y-p.z;return vec4(M.x*d+M.y*p.x,M.z*d-M.w*(oog.x-p.y),d*1.0101-1.01,d);}';
yield;var pVorm=schilder(PROJ+'layout(location=0)in vec3 a;layout(location=1)in vec3 b;layout(location=2)in vec2 c;layout(location=3)in float d;uniform float spiegel,rand;out vec3 P,N;out vec2 U;out float R;'+
 'void main(){vec3 p=a;R=d;N=b;U=c;if(rand>0.&&d>0.)p+=b*d*(.75+.45*sin(a.x*9.+a.y*13.)*sin(a.y*7.-a.z*11.))*rand;P=p;p.y*=spiegel;gl_Position=proj(p);}',
 PROJ+'uniform sampler2D vel;uniform float rand,deel,t,spiegel,mist;uniform vec4 masker;uniform vec2 maat;in vec3 P,N;in vec2 U;in float R;out vec4 k;'+
 'void main(){if(deel>0.&&P.y<0.&&R>=0.)discard;if(deel<0.&&P.y>.02)discard;'+
 'vec3 n=normalize(N),o=vec3(0.,oog.x,oog.y)-P;o.y*=1.;float d=oog.y-P.z;'+
 'vec3 dicht=vec3(.80,.86,.885);float ver=smoothstep(14.,30.,d);'+
 'if(rand>0.){if(R<=0.||dot(n,o)>0.)discard;k=vec4(mix(vec3(.10,.145,.17),dicht,ver*.8),1.);return;}'+
 'vec4 c=texture(vel,U);if(c.a<.06)discard;c.rgb/=c.a;'+
 'if(R>=0.){if(dot(n,o)<0.)n=-n;'+
 'float l=dot(n,normalize(vec3(-.55,.8,.5))),s=smoothstep(-.25,.45,l);'+
 'float ar=sin((P.x*.7+P.y)*95.+sin(P.y*31.)*1.2);'+                                         // arcering in de schaduw
 'c.rgb*=mix(vec3(.60,.68,.77),vec3(1.03,1.02,1.),s);c.rgb*=1.-.13*smoothstep(.35,.9,ar)*(1.-smoothstep(-.1,.25,l));'+
 'float w=sin(P.x*7.+t*12.+sin(P.z*6.-t*7.))*sin(P.x*4.-P.y*8.-t*9.+sin(P.x*5.+t*5.)*1.5);'+ // lichtvlekken van het water op de buik
 'c.rgb+=vec3(.16,.19,.18)*smoothstep(.35,.95,w)*smoothstep(.15,-.7,n.y)*smoothstep(3.2,.4,P.y);'+
 'c.rgb+=.05*pow(max(l,0.),6.);}'+
 'c.rgb=mix(c.rgb,dicht,ver*(R<-1.5?0.:.75));'+
 'float a=c.a;if(R<-1.5){vec2 q=gl_FragCoord.xy/maat;a*=mix(1.,smoothstep(masker.x,masker.y,q.x),masker.z);}'+
 'k=vec4(c.rgb*a,a);}');
yield;var pWater=schilder('layout(location=0)in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',
 'uniform vec4 M,masker;uniform vec2 oog,maat,css;uniform float t,Yh,s0,X0,band;uniform sampler2D golf,boven,onder;uniform vec4 kring[14];uniform int nk;uniform vec4 poten;uniform float rondes;out vec4 k;'+
 'vec2 helling(vec2 p){vec2 q=p+vec2(0.,.0);float r=t;'+
 'vec2 g=(texture(golf,q*vec2(.13,.17)+vec2(3.,1.)*r).xy-.5)*1.1;'+
 'g+=(texture(golf,q.yx*vec2(.31,.27)+vec2(-2.,5.)*r).yx-.5)*.75;'+
 'g+=(texture(golf,q*vec2(.71,.83)+vec2(9.,-6.)*r).xy-.5)*.42;return g;}'+
 'float net(vec2 p){vec2 q=p+.35*vec2(sin(p.y*2.1+t*50.),sin(p.x*1.9-t*44.));float a=texture(golf,q*.33+vec2(2.,3.)*t).z,b=texture(golf,q.yx*.39+vec2(-3.,2.)*t).z;return pow(1.-min(1.,abs(a-b)*7.),4.);}'+
 'void main(){vec2 uv=gl_FragCoord.xy/maat;float X=uv.x*css.x,Y=(1.-uv.y)*css.y,dy=Y-Yh;float dMax=72.;'+
 'float d=s0*oog.y*oog.x/max(dy,.01);if(d>dMax)discard;'+
 'vec2 p=vec2((X-X0)*d/(s0*oog.y),oog.y-d);'+
 'vec2 h=helling(p);float rust=1./(1.+d*.035);h*=rust;'+
 'float schuim=0.;vec2 hk=vec2(0.);'+
 'for(int i=0;i<14;i++){if(i>=nk)break;vec4 q=kring[i];vec2 v=p-q.xy;float r=length(v)+1e-4,f=r-q.z*.62-.03;if(abs(f)<.62){float e=exp(-f*f*(26./(1.+q.z*.8)))*q.w*exp(-q.z*.62)*smoothstep(0.,.12,q.z+.03);hk+=v/r*sin(f*(30./(1.+q.z*.35)))*e;schuim+=e*exp(-q.z*3.2)*.9;}}'+
 'h+=hk*.62;'+
 'float diep=smoothstep(26.,3.6,d);'+
 'vec2 off=vec2(h.x*.9,h.y*1.5)*vec2(1.,-1.);'+
 'vec3 hemel=mix(vec3(.895,.925,.935),vec3(.56,.69,.755),smoothstep(30.,6.,d+h.y*7.));'+
 'float hel=h.y+.45*h.x;'+
 'vec3 kleur=mix(vec3(.265,.455,.545),vec3(.075,.235,.335),smoothstep(15.,4.5,d));'+
 'kleur=mix(kleur,vec3(.13,.36,.43),.45*smoothstep(-.1,.35,h.x-h.y)*diep);'+
 /* bodem met lichtnet */
 'float zicht=smoothstep(13.5,6.,d);float n=net(p*1.15+h*.5);kleur+=vec3(.18,.27,.25)*n*zicht*.55;'+
 /* wat onder water zit: vissen, poten */
 'vec2 br=h*vec2(.020,.026)*(s0/90.)*vec2(90./css.x*10.,90./css.y*10.)*.55;vec4 o=texture(onder,uv+br);'+
 'vec4 sch=texture(onder,uv+br+vec2(.0,34./css.y*s0/90.*(10./d)));kleur*=1.-.30*sch.a*zicht;'+
 'vec3 vk=o.rgb*mix(vec3(.62,.80,.84),vec3(.92,.98,.95),zicht)+vec3(.15,.2,.17)*n*o.a;kleur=mix(kleur,vk,0.)*(1.-o.a*.86)+vk*.86;'+
 /* weerspiegeling */
 'float fr=mix(.90,.20,smoothstep(17.,4.2,d));fr=clamp(fr+hel*.75,.05,.96);'+
 'vec4 b=texture(boven,uv+off*vec2(34./css.x,46./css.y)*(s0/90.)*(8./d+.25));vec3 sp=hemel*(1.-b.a)+b.rgb*vec3(.86,.92,.96);'+
 'vec3 c=mix(kleur,sp,mix(fr,max(fr,.62),b.a*smoothstep(3.,9.,d)));'+
 /* glinstering en inktlijntjes op de golven */
 'float g=smoothstep(.20,.42,hel+.12*h.x)*smoothstep(60.,14.,d);c=mix(c,vec3(.96,.985,.99),g*.50);'+
 'float dl=smoothstep(.16,.36,-hel)*smoothstep(40.,8.,d);c=mix(c,c*vec3(.55,.68,.76),dl*.55);'+
 'float kl=length(hk);c=mix(c,vec3(.97,.99,1.),smoothstep(.10,.5,dot(hk,normalize(vec2(-.5,-.8))))*.75);c*=1.-.32*smoothstep(.10,.5,dot(hk,normalize(vec2(.5,.8))));'+
 'c=mix(c,vec3(1.),clamp(schuim,0.,.85));'+
 /* randje water om de poten */
 'for(int i=0;i<2;i++){vec2 q=i==0?poten.xy:poten.zw;if(q.x>90.)continue;float r=length((p-q)*vec2(1.,.9));c=mix(c,vec3(.98),.8*smoothstep(.030,.0,abs(r-.075-.012*sin(t*400.+atan(p.y-q.y,p.x-q.x)*3.))));c*=1.-.35*smoothstep(.2,.05,r);}'+
 'float oever=smoothstep(dMax,dMax*.45,d);c=mix(vec3(.80,.86,.885),c,.25+.75*oever);'+
 'float li=smoothstep(masker.x,masker.y,uv.x),bo=smoothstep(band-54.,band+26.,Y);float a=mix(1.,mix(bo,1.,li),masker.z);'+
 'k=vec4(c*a,a);}');
yield;var pDrup=schilder(PROJ+'layout(location=0)in vec4 a;uniform float schaal,spiegel;out float w;void main(){vec3 p=a.xyz;p.y*=spiegel;gl_Position=proj(p);gl_PointSize=max(2.,a.w*schaal/gl_Position.w);w=a.w;}',
 'in float w;out vec4 k;void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float a=smoothstep(1.,.6,r);vec3 c=mix(vec3(.95,.98,.99),vec3(.45,.62,.71),smoothstep(.35,1.,r)*smoothstep(-.4,.5,p.y));c=mix(c,vec3(1.),smoothstep(.35,.0,length(p-vec2(-.3,-.35))));k=vec4(c*a,a);}');
if(!pVorm||!pWater||!pDrup) return;

yield;
/* golven: een naadloos tegeltje met hellingen */
function plaatje(eenheid){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+eenheid);gl.bindTexture(gl.TEXTURE_2D,x);return x;}
plaatje(0);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,vel);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
var aniso=gl.getExtension('EXT_texture_filter_anisotropic');if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,4);
yield* (function*(){
  var N=128,d=new Uint8Array(N*N*4),r=toeval(31),G=[],i,x,y,h=new Float32Array(N*N),S=new Float32Array(1024);
  for(i=0;i<1024;i++) S[i]=sin(i/1024*2*PI);
  for(i=0;i<34;i++){var kx=Math.round((r()-.5)*(i<10?6:i<22?15:28)),ky=Math.round((r()-.5)*(i<10?9:i<22?21:36));if(!kx&&!ky)ky=2;G.push([kx*8,ky*8,r()*1024|0,1/Math.pow(kx*kx+ky*ky,.62)]);}
  for(i=0;i<34;i++){if(i%4===0)yield;var g=G[i];for(y=0;y<N;y++)for(x=0;x<N;x++)h[y*N+x]+=S[(g[0]*x+g[1]*y+g[2])&1023]*g[3];}
  var mx=0;for(i=0;i<N*N;i++)mx=max(mx,abs(h[i]));
  for(y=0;y<N;y++)for(x=0;x<N;x++){i=y*N+x;var a=(h[y*N+(x+1)%N]-h[y*N+(x+N-1)%N])/mx*2.75,b=(h[((y+1)%N)*N+x]-h[((y+N-1)%N)*N+x])/mx*2.75;
    d[i*4]=klem(128+a*127,0,255);d[i*4+1]=klem(128+b*127,0,255);d[i*4+2]=klem(128+h[i]/mx*127,0,255);d[i*4+3]=255;}
  plaatje(1);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,8);
})();
var spiegelT=plaatje(2),onderT=plaatje(3),spiegelF=gl.createFramebuffer(),onderF=gl.createFramebuffer(),dieptes=[gl.createRenderbuffer(),gl.createRenderbuffer()];

var vaoV=gl.createVertexArray(),bufV=gl.createBuffer(),bufI=gl.createBuffer();gl.bindVertexArray(vaoV);gl.bindBuffer(gl.ARRAY_BUFFER,bufV);gl.bufferData(gl.ARRAY_BUFFER,vb.byteLength,gl.DYNAMIC_DRAW);
[[0,3,0],[1,3,12],[2,2,24],[3,1,32]].forEach(function(a){gl.enableVertexAttribArray(a[0]);gl.vertexAttribPointer(a[0],a[1],gl.FLOAT,false,36,a[2]);});
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bufI);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ib.byteLength,gl.DYNAMIC_DRAW);
var vaoW=gl.createVertexArray(),bufW=gl.createBuffer();gl.bindVertexArray(vaoW);gl.bindBuffer(gl.ARRAY_BUFFER,bufW);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
var vaoD=gl.createVertexArray(),bufD=gl.createBuffer(),db=new Float32Array(400*4);gl.bindVertexArray(vaoD);gl.bindBuffer(gl.ARRAY_BUFFER,bufD);gl.bufferData(gl.ARRAY_BUFFER,db.byteLength,gl.DYNAMIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);

/* ---------- Plek op de pagina ---------- */
var W=0,H=0,s0,X0,Yh,Bnd,mask,OOG=[1.35,12],scherp=1,bw,bh,hw,hh;
function meet(){
  var a=doek.getBoundingClientRect(),b=water.getBoundingClientRect(),w=a.width,h=a.height; if(!w||!h) return;
  var tekst=held.querySelector('.hero-block'),kaart=held.querySelector('.ai-search-wrap')||tekst; Bnd=b.top-a.top;
  if(w>=992&&tekst){ var l=kaart.getBoundingClientRect().right-a.left+14, ruim=w-l; s0=klem(ruim/6.35,66,112); X0=max(l+3.12*s0,min(w-3.3*s0,l+ruim*.5)); Yh=Bnd-s0*1.42; mask=[(l-160)/w,(l+90)/w,1]; }
  else { s0=klem(w/7,44,74); X0=w>640?w-3.7*s0:w*.505; Yh=Bnd+(w>640?26:66)-s0*OOG[0]; mask=[0,1,0]; }
  var dpr=min(window.devicePixelRatio||1,w<700?2:1.5)*scherp;
  W=w;H=h;bw=Math.round(w*dpr);bh=Math.round(h*dpr);
  if(doek.width!==bw||doek.height!==bh){doek.width=bw;doek.height=bh;}
  hw=Math.round(bw*.6);hh=Math.round(bh*.6);
  [[2,spiegelT,spiegelF,0],[3,onderT,onderF,1]].forEach(function(x){gl.activeTexture(gl.TEXTURE0+x[0]);gl.bindTexture(gl.TEXTURE_2D,x[1]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,hw,hh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER].forEach(function(f){gl.texParameteri(gl.TEXTURE_2D,f,gl.LINEAR);});[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(f){gl.texParameteri(gl.TEXTURE_2D,f,gl.CLAMP_TO_EDGE);});
    gl.bindFramebuffer(gl.FRAMEBUFFER,x[2]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,x[1],0);gl.bindRenderbuffer(gl.RENDERBUFFER,dieptes[x[3]]);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,hw,hh);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,dieptes[x[3]]);});
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);
}

/* ---------- Eén beeld tekenen ---------- */
function teken(t){
  if(!W) return; t=rest(t,T); var S=skelet(t),M=[2*X0/W-1,2*s0*OOG[1]/W,1-2*Yh/H,2*s0*OOG[1]/H],delen={},o,i;
  nv=ni=0;
  function groep(n,fn){o=ni;fn();delen[n]=[o,ni-o];}
  groep('oever',function(){var z=-60,sch=72/OOG[1]/s0,x0=-X0*sch,x1=(W-X0)*sch,x=max(W,1300)*sch/2,m=(x0+x1)/2,h=max(4.6,x*2*190/2048*.8);los('oever',[m-x,h,z],[m+x,h,z],[m+x,0,z],[m-x,0,z],-2);});
  groep('riet',function(){riet(t);}); groep('reiger',function(){reiger(S,t);vangst(S,t);}); groep('vis',function(){vissen(S,t);}); groep('lelie',function(){lelies(t);});
  gl.bindVertexArray(vaoV);gl.bindBuffer(gl.ARRAY_BUFFER,bufV);gl.bufferSubData(gl.ARRAY_BUFFER,0,vb,0,nv*9);gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,ib,0,ni);
  /* druppels */
  var nd=0;for(i=0;i<DRUP.length&&nd<400;i++){var q=DRUP[i],a=rest(t-q[0],T);if(a<2.2){var y=q[2]+q[5]*a-2.5*a*a;if(y>-.02){db[nd*4]=q[1]+q[4]*a;db[nd*4+1]=y;db[nd*4+2]=q[3]+q[6]*a;db[nd*4+3]=q[7];nd++;}}}
  gl.bindBuffer(gl.ARRAY_BUFFER,bufD);gl.bufferSubData(gl.ARRAY_BUFFER,0,db,0,nd*4);
  /* kringen: de sterkste 14 */
  var kr=[];for(i=0;i<KRING.length;i++){a=rest(t-KRING[i][0],T);if(a<6.5)kr.push([KRING[i][1],KRING[i][2],a,KRING[i][3]*(1-zacht(4.5,6.5,a))]);}
  kr.sort(function(a,b){return b[3]*Math.exp(-b[2]*.6)-a[3]*Math.exp(-a[2]*.6);});kr=kr.slice(0,14);
  var kf=new Float32Array(56);kr.forEach(function(k,i){kf.set(k,i*4);});

  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  function vormen(spiegel,deel,lijst,b,h){
    gl.useProgram(pVorm.p);var u=pVorm.u;gl.bindVertexArray(vaoV);gl.uniform4fv(u.M,M);gl.uniform2fv(u.oog,OOG);gl.uniform1i(u.vel,0);gl.uniform1f(u.spiegel,spiegel);gl.uniform1f(u.deel,deel);gl.uniform1f(u.t,t/T*2*PI);gl.uniform2f(u.maat,b,h);gl.uniform4f(u.masker,mask[0],mask[1],mask[2],0);
    lijst.forEach(function(n){var d=delen[n];if(!d[1])return;if(n!=='oever'&&n!=='lelie'){gl.uniform1f(u.rand,1);gl.drawElements(gl.TRIANGLES,d[1],gl.UNSIGNED_SHORT,d[0]*2);}gl.uniform1f(u.rand,0);gl.drawElements(gl.TRIANGLES,d[1],gl.UNSIGNED_SHORT,d[0]*2);});
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,spiegelF);gl.viewport(0,0,hw,hh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);vormen(-1,1,['oever','riet','reiger'],hw,hh);
  gl.bindFramebuffer(gl.FRAMEBUFFER,onderF);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);vormen(1,-1,['vis','reiger','riet'],hw,hh);
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,bw,bh);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  vormen(1,1,['oever'],bw,bh);
  gl.disable(gl.DEPTH_TEST);gl.useProgram(pWater.p);var u=pWater.u;gl.bindVertexArray(vaoW);
  gl.uniform4f(u.masker,mask[0],mask[1],mask[2],0);gl.uniform2fv(u.oog,OOG);gl.uniform2f(u.maat,bw,bh);gl.uniform2f(u.css,W,H);gl.uniform1f(u.t,t/T);gl.uniform1f(u.Yh,Yh);gl.uniform1f(u.s0,s0);gl.uniform1f(u.X0,X0);gl.uniform1f(u.band,Bnd);
  gl.uniform1i(u.golf,1);gl.uniform1i(u.boven,2);gl.uniform1i(u.onder,3);gl.uniform4fv(u.kring,kf);gl.uniform1i(u.nk,kr.length);
  var pa=poot(S,0),pb=poot(S,1);gl.uniform4f(u.poten,pa[0],pa[1],pb[0],pb[1]);
  gl.drawArrays(gl.TRIANGLES,0,3);
  gl.enable(gl.DEPTH_TEST);vormen(1,1,['lelie','riet','reiger'],bw,bh);
  if(nd){gl.useProgram(pDrup.p);gl.bindVertexArray(vaoD);gl.uniform4fv(pDrup.u.M,M);gl.uniform2fv(pDrup.u.oog,OOG);gl.uniform1f(pDrup.u.spiegel,1);gl.uniform1f(pDrup.u.schaal,.075*s0*OOG[1]*bw/W);gl.drawArrays(gl.POINTS,0,nd);}
}
/* waar een poot door het wateroppervlak gaat */
function poot(S,i){
  var v=S.voeten[i],f=v.p; if(f[1]>-.03) return [99,99];
  var h=S.lokaal(-.02,.08,v.k*.17),dx=f[0]-h[0],dy=f[1]+.03-h[1],dz=f[2]-h[2],d=wortel(dx*dx+dy*dy+dz*dz),D=min(d,2.238),a=(1-1.5376+D*D)/(2*D),o=wortel(max(0,1-a*a));
  var kx=h[0]+dx/d*a-S.F[0]*o,ky=h[1]+dy/d*a,kz=h[2]+dz/d*a-S.F[2]*o,x=(0-f[1])/(ky-f[1]);return [meng(f[0],kx,x),meng(f[2],kz,x)];
}

/* ---------- Afspelen: alleen als het in beeld is, en de pauzeknop van de pagina werkt mee ---------- */
var klok=0,vorige=0,beeld=0,zichtbaar=true,som=0,aantal=0;
function stil(){return document.documentElement.classList.contains('hg-stil');}
function lus(nu){
  beeld=0; if(!zichtbaar||document.hidden||stil()){vorige=0;return;}
  if(vorige){var d=nu-vorige;klok+=min(d,100)/1000;
    if(d<200){som+=d;if(++aantal===50){if(som/50>27&&scherp>.55){scherp*=.8;meet();}som=aantal=0;}}}   // traag apparaat: iets minder scherp tekenen
  vorige=nu;teken(klok);beeld=requestAnimationFrame(lus);
}
function start(){if(!beeld&&!rustig&&!doek.dataset.test)beeld=requestAnimationFrame(lus);}
yield;meet();klok=rustig?tVang+2.4:0;teken(klok);doek.classList.add('aan');held.dataset.visser='loopt'+(rustig?', stilstaand beeld (minder beweging)':'');
if('ResizeObserver' in window) new ResizeObserver(function(){meet();teken(klok);}).observe(held);
if('IntersectionObserver' in window) new IntersectionObserver(function(e){zichtbaar=e[e.length-1].isIntersecting;start();}).observe(doek);
document.addEventListener('visibilitychange',start);
new MutationObserver(start).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
doek.addEventListener('webglcontextlost',function(e){terug('WebGL gestopt: '+(e.statusMessage||'geen reden'));zichtbaar=false;});
doek.hgVisser={teken:function(t){klok=t;teken(t);},T:T,tHap:tHap,tMis:tHap2,tKijk:tKijk,info:function(){return {skelet:skelet,nv:nv,ni:ni,D1:D1,D2:D2,W:W,H:H,s0:s0,X0:X0,Yh:Yh,Bnd:Bnd,kringen:KRING.length,druppels:DRUP.length};}};
start();
}
})();
