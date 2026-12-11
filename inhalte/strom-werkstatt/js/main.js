/* ============================================================
   STROM-WERKSTATT · Rahmen: Startseite, Kapitelansicht, Navigation.
   Adressen:  #/            Startseite
              #/k1/<seite>  Seite eines Kapitels
              #/merkheft    Merkheft
              #/ka2         Üben für die Klassenarbeit 2
   Alte Links wie #baukasten führen weiter auf #/k1/baukasten.
   ============================================================ */
(function(){
"use strict";
var $=SW.$,icon=SW.icon,esc=SW.esc,TYPE=SW.TYPE,TYPEHINT=SW.TYPEHINT;

/* ---------- Einstellungen ---------- */
SW.CONFIG=SW.CONFIG||{};
var KA=SW.CONFIG.ka2||{titel:"Klassenarbeit 2",datum:"2026-12-15"};

var AKEY="stromwerkstatt-app-v1";
var A=SW.store(AKEY,{theme:"",last:{}});
function saveA(){SW.keep(AKEY,A);}
/* Übernahme der Farbwahl aus der ersten Version */
if(!A.theme&&SW.CHAPTERS.k1&&SW.CHAPTERS.k1.S.theme){A.theme=SW.CHAPTERS.k1.S.theme;saveA();}

/* Zusätzliche Bereiche (Merkheft, Klassenarbeit) melden sich hier an: SW.VIEWS.name={title, render(el, rest), icon} */
SW.VIEWS=SW.VIEWS||{};

/* ---------- Hilfen ---------- */
function daysTo(iso){var p=iso.split("-"),t=new Date(+p[0],+p[1]-1,+p[2]),n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((t-n)/864e5);}
function dateDE(iso){var p=iso.split("-");return (+p[2])+"."+(+p[1])+".";}
function countdown(){var d=daysTo(KA.datum);if(d<0)return null;return d===0?"heute":d===1?"morgen":"noch "+d+" Tage";}
function chDone(ch){return ch.pages.filter(function(p){return p.type!=="in"&&p.done();}).length;}
function chTotal(ch){return ch.pages.filter(function(p){return p.type!=="in";}).length;}

/* ---------- Farbmodus ---------- */
function theme(){
  var t=A.theme||(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  if(A.theme)document.documentElement.setAttribute("data-theme",A.theme);
  var b=$("themeBtn");if(b){b.innerHTML=icon(t==="dark"?"sonne":"mond",20);b.setAttribute("aria-label",t==="dark"?"Heller Modus":"Dunkler Modus");b.title=b.getAttribute("aria-label");}
  return t;
}

/* ---------- Kopfzeile ---------- */
function topbar(ctx){
  var h='<a class="brand" href="#/" aria-label="Zur Startseite">'+'<span class="logo">'+icon("blitz",22)+'</span><span class="bname">Strom-Werkstatt</span></a>';
  if(ctx)h+='<div class="ctx">'+ctx+'</div>';else h+='<div class="ctx"></div>';
  h+='<nav class="quick" aria-label="Bereiche">'+
     '<a class="qbtn" href="#/" title="Startseite">'+icon("home",20)+'<span>Start</span></a>'+
     '<a class="qbtn" href="#/merkheft" title="Merkheft">'+icon("heft",20)+'<span>Merkheft</span></a>'+
     '<a class="qbtn qka" href="#/ka2" title="Üben für die '+KA.titel+'">'+icon("ziel",20)+'<span>KA 2</span></a>'+
     '<button class="qbtn" id="themeBtn"></button></nav>';
  h=h.replace('<nav class="quick"',SW.PUNKTE.badge()+'<nav class="quick"');
  $("top").innerHTML=h;
  $("themeBtn").onclick=function(){A.theme=theme()==="dark"?"light":"dark";saveA();theme();if(cur.view==="k1")SW.stopModels(),startModel();};
  theme();
}

/* ---------- Startseite ---------- */
function ring(frac,size){
  var r=(size-12)/2,c=2*Math.PI*r,o=c*(1-frac);
  return '<svg class="ring" viewBox="0 0 '+size+' '+size+'" width="'+size+'" height="'+size+'" aria-hidden="true"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="currentColor" stroke-opacity=".25" stroke-width="10"/>'+
    '<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+o+'" transform="rotate(-90 '+size/2+' '+size/2+')"/></svg>';
}
function ptsTile(){var P=SW.PUNKTE,T=P.get(),r=P.rank(T.total);
  return '<a class="tile tpts" href="#/ka2/quiz"><span class="pbig">'+icon("blitz",40)+T.total+'</span>'+
    '<div class="prank"><b>Rang: '+r.name+'</b><span class="pbar"><i style="width:'+Math.round(r.frac*100)+'%"></i></span>'+
    '<span class="pmeta">'+(r.next?'Noch '+(r.at-T.total)+' Punkte bis „'+r.next+'“':'Höchster Rang erreicht!')+' · beste Serie: '+(T.best||0)+'× auf Anhieb</span></div>'+
    '<span class="cta">Frag mich ab'+icon("rechts",20)+'</span></a>';}
function renderStart(el){
  var ch=SW.CHAPTERS.k1,dn=chDone(ch),tot=chTotal(ch),last=A.last.k1,lp=null;
  ch.pages.forEach(function(p,i){if(p.id===last)lp={p:p,i:i};});
  var cd=countdown(),ika=SW.KA2&&SW.KA2.stand?SW.KA2.stand():null;
  var bars=ch.pages.map(function(p){return '<i class="t-'+p.type+(p.type!=="in"&&p.done()?" done":"")+'"></i>';}).join("");
  var h='<div class="start">'+
  '<header class="hero"><div><p class="eyebrow">Grundlagen der Technik · Elektrizitätslehre</p><h1>Strom-Werkstatt</h1><p class="lead">Verstehen, ausprobieren, sicher messen.</p></div>'+
  (cd?'<a class="countdown" href="#/ka2">'+icon("kalender",22)+'<span><b>'+KA.titel+'</b><br>'+dateDE(KA.datum)+' · '+cd+'</span></a>':'')+'</header>'+
  '<div class="bento">'+
  /* Kapitel 1 */
  '<a class="tile tk1" href="#/k1/'+(lp?lp.p.id:ch.pages[0].id)+'">'+
    '<div class="tk1-top"><span class="kap">Kapitel 1</span><span class="ringwrap">'+ring(tot?dn/tot:0,92)+'<b>'+dn+'<small>/'+tot+'</small></b></span></div>'+
    '<h2>'+ch.title+'</h2><p class="tsub">'+ch.sub+'</p>'+
    '<div class="minibars" aria-hidden="true">'+bars+'</div>'+
    '<p class="tmeta">'+dn+' von '+tot+' Übungen geschafft</p>'+
    '<span class="cta">'+(lp&&lp.i>0?'Weiter: Seite '+(lp.i+1)+' · '+esc(lp.p.title):'Los geht’s')+icon("rechts",20)+'</span>'+
    '<svg class="deco" viewBox="0 0 200 200" aria-hidden="true"><circle cx="120" cy="80" r="46" fill="none" stroke="currentColor" stroke-width="10"/><path d="M88 48l64 64M88 112l64-64" stroke="currentColor" stroke-width="10"/><path d="M120 126v40h-90V80h44" fill="none" stroke="currentColor" stroke-width="10" stroke-linejoin="round"/></svg>'+
  '</a>'+
  /* Merkheft */
  '<a class="tile tmh" href="#/merkheft"><span class="tico">'+icon("heft",30)+'</span><h2>Merkheft</h2><p class="tsub">Alles Wichtige kurz und klar. Zum Nachlesen und Drucken.</p><span class="cta">Aufschlagen'+icon("rechts",20)+'</span></a>'+
  /* Klassenarbeit */
  '<a class="tile tka" href="#/ka2"><span class="tico">'+icon("ziel",30)+'</span><h2>Üben für die '+KA.titel+'</h2><p class="tsub">'+(cd?dateDE(KA.datum)+' · '+cd:'Ich-kann-Liste und Übungen')+'</p>'+
    (ika?'<p class="tmeta">'+ika+'</p>':'')+'<span class="cta">Trainieren'+icon("rechts",20)+'</span></a>'+
  /* Punkte */
  ptsTile()+
  '</div></div>';
  el.innerHTML=h;
}

/* ---------- Kapitelansicht ---------- */
var built={},cur={view:null,page:null};
function buildChapter(ch){
  if(built[ch.id])return built[ch.id];
  var wrap=document.createElement("div");wrap.className="chapter";wrap.id="c-"+ch.id;
  ch.pages.forEach(function(p,i){var s=document.createElement("section");s.className="page t-"+p.type;s.id="p-"+p.id;
    s.innerHTML='<div class="phead"><span class="tag">'+icon(p.type,24)+'<span>'+TYPE[p.type]+'<small>'+TYPEHINT[p.type]+'</small></span></span><h2>'+p.title+'</h2><span class="pnum">'+(i+1)+'/'+ch.pages.length+'</span></div>'+p.html;
    wrap.appendChild(s);p.el=s;});
  $("pages").appendChild(wrap);
  ch.pages.forEach(function(p){if(p.init)p.init.call(p);});
  /* Erklärtexte auf Input-Seiten: einzeln antippen oder alle auf einmal verdecken */
  var S=ch.S,XP=[],XB=[];
  function cover(el,c){el.classList.toggle("cov",c);el.setAttribute("aria-expanded",c?"false":"true");}
  function coverAll(c){S.verdeckt=c;XP.forEach(function(el){cover(el,c);});XB.forEach(function(b){b.textContent=c?"Alle Texte zeigen":"Texte verdecken";});ch.save();}
  ch.pages.forEach(function(p){if(p.type!=="in")return;
    p.el.querySelectorAll(".merk,.card").forEach(function(el){if(el.querySelector("button,input,canvas,svg,.card,.merk"))return;
      el.classList.add("xp");el.tabIndex=0;el.setAttribute("role","button");el.setAttribute("aria-label","Erklärtext ein- oder ausblenden");
      var t=function(){cover(el,!el.classList.contains("cov"));};el.addEventListener("click",t);el.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();t();}});XP.push(el);});
    var b=document.createElement("button");b.className="small hbtn";b.onclick=function(){coverAll(!S.verdeckt);};p.el.querySelector(".phead").insertBefore(b,p.el.querySelector(".pnum"));XB.push(b);});
  coverAll(!!S.verdeckt);
  built[ch.id]=wrap;ch.refresh();return wrap;
}
function strip(ch,i){
  var h='<div class="segs">';
  ch.pages.forEach(function(p,k){var d=p.type!=="in"&&p.done();
    h+='<a class="seg t-'+p.type+(d?" done":"")+(k===i?" cur":"")+'" href="#/'+ch.id+'/'+p.id+'" title="'+esc((k+1)+". "+p.title+" ("+TYPE[p.type]+")")+'" aria-label="Seite '+(k+1)+': '+esc(p.title)+', '+TYPE[p.type]+(d?", geschafft":"")+'"'+(k===i?' aria-current="page"':'')+'>'+icon(p.type,18)+'<span>'+(k+1)+'</span>'+(d?'<em>'+icon("haken",12)+'</em>':'')+'</a>';});
  h+='</div><div class="striplegend">'+['in','ch','ex'].map(function(t){return '<span class="t-'+t+'">'+icon(t,16)+TYPE[t]+'</span>';}).join("")+
    '<span class="stripstat">'+chDone(ch)+' von '+chTotal(ch)+' Übungen geschafft</span></div>';
  $("strip").innerHTML=h;
  var c=$("strip").querySelector(".seg.cur");if(c&&c.scrollIntoView)c.scrollIntoView({block:"nearest",inline:"center"});
}
function startModel(){var ch=SW.CHAPTERS[cur.view];if(!ch)return;var p=ch.pages[cur.page];if(p&&p.model)p.model.start();}
function showChapter(ch,pid){
  buildChapter(ch);
  var i=0;ch.pages.forEach(function(p,k){if(p.id===pid)i=k;});
  if(ch.pages[i].id!==pid){location.replace("#/"+ch.id+"/"+ch.pages[i].id);return;}
  A.last[ch.id]=ch.pages[i].id;saveA();
  cur={view:ch.id,page:i};
  topbar('<span class="ctxk">Kapitel '+ch.nr+'</span><span class="ctxt">'+ch.title+'</span>');
  document.body.dataset.view="chapter";
  SW.stopModels();
  Object.keys(built).forEach(function(k){built[k].hidden=k!==ch.id;});
  ch.pages.forEach(function(p,k){p.el.classList.toggle("on",k===i);});
  startModel();
  strip(ch,i);
  var pr=$("prev"),nx=$("next");
  pr.style.visibility=i===0?"hidden":"visible";nx.style.visibility=i===ch.pages.length-1?"hidden":"visible";
  pr.innerHTML=icon("links",20)+'<span>Zurück</span>';
  nx.innerHTML='<span>Weiter</span>'+icon("rechts",20);
  pr.onclick=function(){location.hash="#/"+ch.id+"/"+ch.pages[i-1].id;};
  nx.onclick=function(){location.hash="#/"+ch.id+"/"+ch.pages[i+1].id;};
  var n=ch.pages[i+1];$("nextInfo").innerHTML=n?'Als Nächstes: <span class="t-'+n.type+'">'+icon(n.type,16)+TYPE[n.type]+'</span> '+esc(n.title):'Ende des Kapitels';
  $("main").scrollTop=0;
  document.title="Kapitel "+ch.nr+" · "+ch.pages[i].title+" · Strom-Werkstatt";
}

/* ---------- Router ---------- */
function route(){
  var h=location.hash.replace(/^#/,"");
  if(h&&h.charAt(0)!=="/"){ /* alter Link */
    var ok=SW.CHAPTERS.k1.pages.some(function(p){return p.id===h;});location.replace(ok?"#/k1/"+h:"#/");return;}
  var parts=h.split("/").filter(Boolean),v=parts[0]||"";
  if(SW.CHAPTERS[v]){showChapter(SW.CHAPTERS[v],parts[1]||A.last[v]||SW.CHAPTERS[v].pages[0].id);return;}
  SW.stopModels();
  Object.keys(built).forEach(function(k){built[k].hidden=true;});
  cur={view:v||"start",page:null};
  var el=$("view");
  if(SW.VIEWS[v]){var V=SW.VIEWS[v];document.body.dataset.view="other";topbar('<span class="ctxt">'+V.title+'</span>');el.className="view v-"+v;V.render(el,parts.slice(1));document.title=V.title+" · Strom-Werkstatt";}
  else if(v==="merkheft"||v==="ka2"){document.body.dataset.view="other";topbar('<span class="ctxt">'+(v==="merkheft"?"Merkheft":"Üben für die "+KA.titel)+'</span>');el.className="view";
    el.innerHTML='<div class="soon"><span class="tico">'+icon(v==="merkheft"?"heft":"ziel",40)+'</span><h2>'+(v==="merkheft"?"Das Merkheft":"Die Übungen zur Klassenarbeit")+' entsteht gerade.</h2><p>Schau bald wieder vorbei.</p><a class="cta" href="#/">Zur Startseite</a></div>';}
  else{if(v){location.replace("#/");return;}document.body.dataset.view="start";topbar("");el.className="view";renderStart(el);document.title="Strom-Werkstatt";}
  $("main").scrollTop=0;window.scrollTo(0,0);
}
SW.onProgress=function(){if(cur.view&&SW.CHAPTERS[cur.view])strip(SW.CHAPTERS[cur.view],cur.page);};
SW.go=function(h){location.hash=h;};

document.addEventListener("keydown",function(e){
  if(document.body.dataset.view!=="chapter")return;
  var t=e.target.tagName;if(t==="INPUT"||t==="TEXTAREA")return;
  if(e.key==="ArrowRight"&&$("next").style.visibility!=="hidden")$("next").click();
  if(e.key==="ArrowLeft"&&$("prev").style.visibility!=="hidden")$("prev").click();
});
window.addEventListener("hashchange",route);
route();
})();
