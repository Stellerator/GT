/* ============================================================
   STROM-WERKSTATT · Kern: Hilfsfunktionen, Schaltzeichen, Auswahlfrage,
   Kreislauf-Animation, Multimeter. Alles liegt unter window.SW.
   ============================================================ */
window.SW = window.SW || {};
SW.VIEWS = SW.VIEWS || {};
SW.CHAPTERS = SW.CHAPTERS || {};
/* Termin der Klassenarbeit (Countdown auf der Startseite) */
SW.CONFIG = {ka2:{titel:"Klassenarbeit 2",datum:"2026-12-15"}};
(function(){
"use strict";
function $(id){return document.getElementById(id);}
function num(s){var x=parseFloat(String(s).replace(",",".").replace(/\s/g,""));return isNaN(x)?null:x;}
function fmt(x,d){return x.toFixed(d).replace(".",",");}
function fb(el,cls,txt){el.className="fb "+cls;el.textContent=txt;}
function css(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");}
function store(key,def){var d=def;try{var x=JSON.parse(localStorage.getItem(key)||"null");if(x)for(var k in x)d[k]=x[k];}catch(e){}return d;}
function keep(key,obj){try{localStorage.setItem(key,JSON.stringify(obj));}catch(e){}}


/* ---------- Symbole (24×24, Strich in currentColor) ---------- */
var ICON_PATHS={
  in:'<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
  ch:'<path d="M15.5 4.5l4 4L9 19H5v-4z"/><path d="M13 7l4 4"/>',
  ex:'<path d="M9.5 3.5h5M10.5 3.5v6L5 18.5c-.6 1 .1 2 1.2 2h11.6c1.1 0 1.8-1 1.2-2l-5.5-9v-6"/><path d="M7.5 14.5h9"/>',
  home:'<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  heft:'<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 3.5v17M12 8h4M12 11.5h4"/>',
  ziel:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  blitz:'<path d="M13.5 3L5.5 13.5H12L10.5 21l8-10.5H12z"/>',
  sonne:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  mond:'<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  links:'<path d="M15 5l-7 7 7 7"/>',rechts:'<path d="M9 5l7 7-7 7"/>',
  haken:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',druck:'<path d="M7 8V3.5h10V8"/><rect x="4" y="8" width="16" height="8" rx="2"/><path d="M7 13.5h10V20.5H7z"/>',
  kalender:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8.5 3v4M15.5 3v4"/>'
};
function icon(n,size){return '<svg class="ico" viewBox="0 0 24 24" width="'+(size||22)+'" height="'+(size||22)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON_PATHS[n]+'</svg>';}
var TYPE={in:"Input",ch:"Übung",ex:"Versuch"},TYPEHINT={in:"gemeinsam besprechen",ch:"selbst lösen",ex:"selbst messen"};

/* ---------- Schaltzeichen ---------- */
function sym(t,x,y,rot,o){
  o=o||{};rot=rot||0;var g='<g transform="translate('+x+','+y+') rotate('+rot+')" class="sch">';
  if(t==="wire")g+='<path d="M-30 0H30"/>';
  else if(t==="gap")g+='<path d="M-30 0H-12M12 0H30"/><circle cx="-12" cy="0" r="2.5"/><circle cx="12" cy="0" r="2.5"/>';
  else if(t==="source")g+='<path d="M-30 0H-5M-5 -14V14M5 0H30"/><path d="M5 -7V7" stroke-width="5"/><text class="sch-t" x="-18" y="-9" text-anchor="middle" transform="rotate('+(-rot)+' -18 -13)">+</text>';
  else if(t==="lamp")g+='<path d="M-30 0H-13M13 0H30"/><circle cx="0" cy="0" r="13"'+(o.lit?' class="lit" stroke="var(--ink)"':'')+'/><path d="M-9 -9L9 9M-9 9L9 -9"/>';
  else if(t==="swOpen")g+='<path d="M-30 0H-12M-12 0L10 -13M12 0H30"/><circle cx="-12" cy="0" r="2.5"/><circle cx="12" cy="0" r="2.5"/>';
  else if(t==="swClosed")g+='<path d="M-30 0H30"/><circle cx="-12" cy="0" r="3.5" fill="var(--ink)"/><circle cx="12" cy="0" r="3.5" fill="var(--ink)"/>';
  else if(t==="res")g+='<path d="M-30 0H-16M16 0H30"/><rect x="-16" y="-7" width="32" height="14"/>';
  else if(t==="A"||t==="V"){var c=t==="A"?"var(--i)":"var(--u)";g+='<path d="M-30 0H-13M13 0H30"/><circle cx="0" cy="0" r="13" fill="var(--surface)" stroke="'+c+'"/><text x="0" y="5" text-anchor="middle" font-size="16" font-family="Share Tech Mono, monospace" fill="'+c+'" stroke="none" transform="rotate('+(-rot)+')">'+t+'</text>';}
  return g+'</g>';
}
function P(d,c){return '<path class="'+(c||"sch")+'" d="'+d+'"/>';}
function dot(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="3.5" fill="var(--ink)"/>';}

/* ---------- Auswahlfrage ----------
   store: Objekt, in dem die Antwort unter key landet; onSave: wird nach jeder Antwort aufgerufen. */
function quiz(el,store,onSave,key,q,opts,correct,explain,noSolve){
  var h='<p><b>'+q+'</b></p><div class="row">';
  opts.forEach(function(o,i){h+='<button data-i="'+i+'">'+o+'</button>';});
  h+='</div><div class="fb"></div>';el.innerHTML=h;
  var bs=el.querySelectorAll("button"),f=el.querySelector(".fb");
  function show(){var a=store[key];if(a==null)return;
    bs.forEach(function(b,i){b.classList.toggle("sel",i===a);});
    if(noSolve)fb(f,"","Gespeichert. "+explain);
    else if(a===correct)fb(f,"ok","Richtig. "+explain);else fb(f,"no","Noch nicht. Überlege noch einmal.");}
  bs.forEach(function(b){b.onclick=function(){var prev=store[key],i=+b.dataset.i;store[key]=i;onSave();show();
    if(!noSolve&&i===correct)PUNKTE.add("k1",prev==null||prev===correct?2:1,"q:"+key);};});
  show();
}

/* ---------- Kreislauf-Modell (Canvas) ---------- */
var MODELS=[],G={x0:200,y0:100,w:880,h:320},NDOT=60,QDOT=0.02,RLAMP=120;
function Model(cv,cfg){
  var m={U:cfg.U==null?6:cfg.U,on:cfg.on!==false,mode:"el",off:0,last:0,raf:0,gates:!!cfg.gates,counting:false,t0:0,c0:0,tick:null,doneCb:null};
  cv.width=1280;cv.height=520;
  var per=2*(G.w+G.h),d=per/NDOT;
  function pt(s){var w=G.w,h=G.h;s=((s%per)+per)%per;
    if(s<w)return [G.x0+s,G.y0+h];if(s<w+h)return [G.x0+w,G.y0+h-(s-w)];
    if(s<2*w+h)return [G.x0+w-(s-w-h),G.y0];return [G.x0,G.y0+(s-2*w-h)];}
  function draw(ts){
    m.raf=requestAnimationFrame(draw);
    var dt=Math.min(.05,(ts-m.last)/1000||0);m.last=ts;
    var U=m.on?m.U:0,I=U/RLAMP;m.off+=I/QDOT*d*dt;
    var c=cv.getContext("2d"),ink=css("--ink"),wa=m.mode==="wa";
    c.clearRect(0,0,1280,520);
    c.lineWidth=wa?34:8;c.strokeStyle=wa?css("--line"):ink;c.lineJoin="round";c.strokeRect(G.x0,G.y0,G.w,G.h);
    c.fillStyle=wa?css("--u"):css("--q");
    for(var i=0;i<NDOT;i++){var p=pt(i*d+m.off);c.beginPath();c.arc(p[0],p[1],wa?9:11,0,7);c.fill();}
    c.fillStyle=css("--surface");c.strokeStyle=css("--u");c.lineWidth=6;
    c.fillRect(G.x0-75,G.y0+G.h/2-80,150,160);c.strokeRect(G.x0-75,G.y0+G.h/2-80,150,160);
    c.fillStyle=css("--u");c.font="34px 'Share Tech Mono',monospace";c.textAlign="center";
    c.fillText(wa?"Pumpe":"Quelle",G.x0,G.y0+G.h/2+10);
    if(!wa){c.fillStyle=ink;c.fillText("+",G.x0,G.y0+G.h/2-44);c.fillText("−",G.x0,G.y0+G.h/2+62);}
    var b=Math.pow(U/12,2),lx=G.x0+G.w,ly=G.y0+G.h/2;
    if(!wa&&b>0){c.globalAlpha=b*.5;c.fillStyle=css("--glow");c.beginPath();c.arc(lx,ly,110,0,7);c.fill();c.globalAlpha=1;}
    c.fillStyle=css("--surface");c.beginPath();c.arc(lx,ly,62,0,7);c.fill();
    if(!wa){c.globalAlpha=Math.min(1,b);c.fillStyle=css("--glow");c.beginPath();c.arc(lx,ly,62,0,7);c.fill();c.globalAlpha=1;}
    c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(lx,ly,62,0,7);c.stroke();
    if(wa){c.save();c.translate(lx,ly);c.rotate(-m.off/60);for(var k=0;k<6;k++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(56,0);c.stroke();}c.restore();}
    else{c.beginPath();c.moveTo(lx-44,ly-44);c.lineTo(lx+44,ly+44);c.moveTo(lx-44,ly+44);c.lineTo(lx+44,ly-44);c.stroke();}
    c.fillStyle=ink;c.textAlign="left";c.fillText(wa?"Wasserrad":"Lampe",lx+78,ly+10);
    c.textAlign="center";c.font="28px 'Share Tech Mono',monospace";c.fillStyle=css("--muted");
    c.fillText(!m.on?"Schalter offen: nichts bewegt sich":(wa?"Wasser strömt im Kreis":"Elektronen wandern von − nach +"),G.x0+G.w/2,G.y0+G.h/2+10);
    if(m.gates){var gx=G.x0+520;c.strokeStyle=css("--i");c.lineWidth=6;c.setLineDash([12,8]);
      c.beginPath();c.moveTo(gx,G.y0-44);c.lineTo(gx,G.y0+44);c.moveTo(gx,G.y0+G.h-44);c.lineTo(gx,G.y0+G.h+44);c.stroke();c.setLineDash([]);
      c.fillStyle=css("--i");c.font="34px 'Share Tech Mono',monospace";c.fillText("Tor A",gx,G.y0-56);c.fillText("Tor B",gx,G.y0+G.h+84);}
    if(m.counting){var t=(ts-m.t0)/1000,n=Math.floor(m.off/d)-m.c0;if(t>=10){t=10;m.counting=false;if(m.doneCb)m.doneCb(n);}if(m.tick)m.tick(n,t);}
  }
  m.start=function(){cancelAnimationFrame(m.raf);m.last=performance.now();m.raf=requestAnimationFrame(draw);};
  m.stop=function(){cancelAnimationFrame(m.raf);};
  m.count=function(){m.counting=true;m.t0=performance.now();m.c0=Math.floor(m.off/d);};
  MODELS.push(m);return m;
}

/* ---------- Multimeter und Messschaltung ---------- */
var DIAL=["OFF","V DC","V AC","Ω","mA","10A"],SOCK=["10A","mA","COM","VΩ"];
function mmSvg(D,disp){
  var h='<rect x="6" y="6" width="228" height="388" rx="22" fill="var(--sunk)" stroke="var(--ink)" stroke-width="3"/>';
  h+='<rect x="26" y="26" width="188" height="62" rx="6" fill="var(--lcd)" stroke="var(--ink)" stroke-width="2"/>';
  h+='<text x="204" y="70" text-anchor="end" font-family="Share Tech Mono, monospace" font-size="34" fill="var(--lcd-ink)">'+(disp!=null?disp:(D.dial==="OFF"?"":"0.00"))+'</text>';
  var cx=120,cy=200;h+='<circle cx="'+cx+'" cy="'+cy+'" r="46" fill="var(--surface)" stroke="var(--ink)" stroke-width="3"/>';
  DIAL.forEach(function(n,i){var a=(-90+i*60)*Math.PI/180,x=cx+84*Math.cos(a),y=cy+84*Math.sin(a),on=D.dial===n;
    var col=n.charAt(0)==="V"?"var(--u)":(n==="mA"||n==="10A"?"var(--i)":"var(--ink)");
    if(on)h+='<path d="M'+cx+' '+cy+'L'+(cx+42*Math.cos(a))+' '+(cy+42*Math.sin(a))+'" stroke="'+col+'" stroke-width="7" stroke-linecap="round"/>';
    h+='<g class="dl" data-n="'+n+'" tabindex="0" role="button" aria-label="Drehschalter auf '+n+'" style="cursor:pointer"><rect x="'+(x-30)+'" y="'+(y-18)+'" width="60" height="36" rx="18" fill="'+(on?col:"var(--surface)")+'" stroke="'+col+'" stroke-width="2.5"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" font-family="Share Tech Mono, monospace" font-size="15" fill="'+(on?"var(--surface)":col)+'">'+n+'</text></g>';});
  h+='<circle cx="'+cx+'" cy="'+cy+'" r="8" fill="var(--ink)"/>';
  SOCK.forEach(function(n,i){var x=36+i*56,y=348,f=D.red===n?"var(--i)":(D.blk===n?"var(--ink)":"var(--surface)");
    var col=n==="COM"?"var(--ink)":(n==="VΩ"?"var(--u)":"var(--i)");
    h+='<g class="sk" data-n="'+n+'" tabindex="0" role="button" aria-label="Buchse '+n+'" style="cursor:pointer"><text x="'+x+'" y="318" text-anchor="middle" font-family="Share Tech Mono, monospace" font-size="15" fill="'+col+'">'+n+'</text><circle cx="'+x+'" cy="'+y+'" r="20" fill="var(--surface)" stroke="'+col+'" stroke-width="4"/><circle cx="'+x+'" cy="'+y+'" r="11" fill="'+f+'" stroke="var(--ink)" stroke-width="2"/></g>';});
  return h;
}
function circSvg(con,letter,lit,flow){
  var h=sym("source",40,120,90)+sym("lamp",260,120,90,{lit:lit})+P("M40 90V50")+P("M40 150V190H260V150")+P("M260 50V90");
  if(con==="ser")h+=P("M40 50H120M180 50H260")+sym(letter,150,50,0);else h+=P("M40 50H260");
  if(con==="par")h+=P("M260 70H200V90M200 150V170H260")+sym(letter,200,120,90)+dot(260,70)+dot(260,170);
  if(flow)h+=P("M40 90V50H260V90M260 150V190H40V150","flow");
  h+='<text class="sch-t" x="62" y="125" fill="var(--u)">12 V</text><text class="sch-t" x="282" y="114">12 V</text><text class="sch-t" x="282" y="132">100 mA</text>';
  return h;
}

/* ---------- Punkte ----------
   Jede lösbare Übung bringt Punkte (Blitz-Symbol). Gespeichert nur auf dem Gerät.
   add(bereich, punkte, einmalSchlüssel, ersterVersuch)
   Bereiche: k1, ladung, strom, spannung, messen. Ziel je Ich-kann-Punkt: GOAL. */
var PKEY="stromwerkstatt-punkte-v2",PT=store(PKEY,{total:0,by:{},once:{},streak:0,best:0});
var RANKS=[[0,"Funke"],[25,"Leiter"],[60,"Stromkreis-Profi"],[120,"Spannungs-Meister"],[200,"Elektro-Detektiv"]];
function rankOf(n){var i=0;RANKS.forEach(function(r,k){if(n>=r[0])i=k;});var nx=RANKS[i+1];
  return {i:i,name:RANKS[i][1],from:RANKS[i][0],next:nx?nx[1]:null,at:nx?nx[0]:null,frac:nx?(n-RANKS[i][0])/(nx[0]-RANKS[i][0]):1};}
function pbadge(){var b=document.getElementById("ptsBadge");if(b){b.querySelector("b").textContent=PT.total;b.title=PT.total+" Punkte · Rang: "+rankOf(PT.total).name;}}
function toast(pts,extra){
  var t=document.createElement("div");t.className="ptoast";t.setAttribute("role","status");
  t.innerHTML=icon("blitz",22)+'<span><b>+'+pts+'</b> '+(pts===1?"Punkt":"Punkte")+(extra?'<br><small>'+extra+'</small>':'')+'</span>';
  document.body.appendChild(t);setTimeout(function(){t.classList.add("go");},2200);setTimeout(function(){t.remove();},2800);
  var b=document.getElementById("ptsBadge");if(b){b.classList.remove("pop");void b.offsetWidth;b.classList.add("pop");}
}
var PUNKTE={GOAL:20,RANKS:RANKS,rank:rankOf,get:function(){return PT;},by:function(a){return PT.by[a]||0;},
  add:function(area,pts,once,first){
    if(!(pts>0))return 0;if(once){if(PT.once[once])return 0;PT.once[once]=1;}
    var r0=rankOf(PT.total).i,extra="";
    PT.total+=pts;PT.by[area]=(PT.by[area]||0)+pts;
    if(first!=null){PT.streak=first?PT.streak+1:0;if(PT.streak>PT.best)PT.best=PT.streak;if(first&&PT.streak>=3)extra="Serie: "+PT.streak+"× auf Anhieb richtig";}
    var r1=rankOf(PT.total);if(r1.i>r0)extra="Neuer Rang: "+r1.name+"!";
    keep(PKEY,PT);pbadge();toast(pts,extra);return pts;},
  miss:function(){if(PT.streak){PT.streak=0;keep(PKEY,PT);}},
  badge:function(){return '<a class="ptsbadge" id="ptsBadge" href="#/" title="'+PT.total+' Punkte · Rang: '+rankOf(PT.total).name+'">'+icon("blitz",20)+'<b>'+PT.total+'</b></a>';},
  refresh:pbadge};

Object.assign(SW,{icon:icon,TYPE:TYPE,TYPEHINT:TYPEHINT,$:$,num:num,fmt:fmt,fb:fb,css:css,esc:esc,store:store,keep:keep,sym:sym,P:P,dot:dot,quiz:quiz,
  Model:Model,MODELS:MODELS,QDOT:QDOT,DIAL:DIAL,SOCK:SOCK,mmSvg:mmSvg,circSvg:circSvg,
  stopModels:function(){MODELS.forEach(function(m){m.stop();});},PUNKTE:PUNKTE});
})();
