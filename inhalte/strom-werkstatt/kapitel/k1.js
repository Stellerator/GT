/* ============================================================
   KAPITEL 1 · Was fließt da? Stromkreis, Stromstärke, Spannung
   17 Seiten: Input (gemeinsam), Übung (selbst lösen), Versuch (messen).
   Der Lernstand liegt wie in der ersten Version unter "stromwerkstatt-ds1-v2".
   ============================================================ */
(function(){
"use strict";
/* Rückmeldung wie SW.fb; ein „ok“ bei einer Übung bringt einmalig 2 Punkte */
var NOPTS={mmfb:1,bkfb:1};
function fb(el,cls,txt){SW.fb(el,cls,txt);if(cls==="ok"&&el&&el.id&&!NOPTS[el.id]&&txt!=="Passt."&&!/^Gelöst/.test(txt))SW.PUNKTE.add("k1",2,"k1:"+el.id);}
var $=SW.$,num=SW.num,fmt=SW.fmt,sym=SW.sym,P=SW.P,dot=SW.dot,Model=SW.Model,QDOT=SW.QDOT,mmSvg=SW.mmSvg,circSvg=SW.circSvg;
var KEY="stromwerkstatt-ds1-v2";
var S=SW.store(KEY,{verdeckt:true,q:{},verm:"",leu:{},leuChk:false,match:[],bk:{task:0,done:[],slots:{}},wp:{},wpChk:false,count:null,iOk:false,gap:[0,0],gapOk:false,ord:[],ordOk:false,mm:0,v:{},vOk:false,vqOk:false,ex:{},theme:""});
function save(){SW.keep(KEY,S);refresh();if(SW.onProgress)SW.onProgress();}
function quiz(el,key,q,opts,correct,explain,noSolve){SW.quiz(el,S.q,save,key,q,opts,correct,explain,noSolve);}

/* ================= SEITEN ================= */
var PAGES=[];
function page(id,type,title,html,init,done){PAGES.push({id:id,type:type,title:title,html:html,init:init,done:done||function(){return true;}});}

/* 1 Powerbank */
page("powerbank","in","Was steckt in einer Powerbank?",
'<div class="cols"><div class="card"><svg viewBox="0 0 320 170" role="img" aria-label="Powerbank mit der Aufschrift 10 000 mAh"><rect x="20" y="30" width="280" height="110" rx="16" fill="var(--sunk)" stroke="var(--ink)" stroke-width="3"/><rect x="286" y="62" width="18" height="18" fill="var(--ink)"/><rect x="286" y="92" width="18" height="18" fill="var(--ink)"/><circle cx="52" cy="60" r="5" fill="var(--q)"/><circle cx="70" cy="60" r="5" fill="var(--q)"/><circle cx="88" cy="60" r="5" fill="var(--q)"/><circle cx="106" cy="60" r="5" fill="var(--line)"/><text x="44" y="112" font-family="Share Tech Mono, monospace" font-size="34" fill="var(--q)">10 000 mAh</text></svg>'+
'<p>Auf jeder Powerbank und jedem Akku steht eine Zahl mit der Einheit <span class="chipQ">mAh</span>.</p></div>'+
'<div class="col"><div class="card"><label for="verm"><b>Was bedeutet die Einheit mAh? Schreib deine Vermutung auf.</b></label><input class="wide" id="verm" type="text" autocomplete="off"><p class="muted sm">Du musst es noch nicht wissen. Am Ende der Stunde löst du es selbst auf.</p></div>'+
'<div class="card"><h3>So liest du diese App</h3><p><span class="typechip t-in">'+SW.icon("in",18)+'Input</span> Das besprechen wir gemeinsam. Später kannst du hier nachschlagen.</p><p><span class="typechip t-ch">'+SW.icon("ch",18)+'Übung</span> Das löst du selbst. Erst die Pflicht, dann der <span class="lvl bonus">Bonus</span>.</p><p><span class="typechip t-ex">'+SW.icon("ex",18)+'Versuch</span> Hier misst du am echten Aufbau.</p></div></div></div>',
function(){$("verm").value=S.verm;$("verm").oninput=function(){S.verm=this.value;save();};},
function(){return S.verm.trim()!=="";});

/* 2 Stromkreis */
page("stromkreis","in","Der Stromkreis",
'<div class="cols"><div class="card"><svg id="sk" viewBox="0 0 460 250" role="img" aria-label="Stromkreis mit Quelle, Schalter und Lampe"></svg><div class="row"><button id="skBtn" class="primary">Schalter schließen</button><span class="muted sm">oder tippe auf den Schalter</span></div></div>'+
'<div class="col"><div class="merk"><b>Merke:</b> Strom fließt nur im <b>geschlossenen</b> Stromkreis.</div>'+
'<div class="card"><h3>Was jeder Stromkreis braucht</h3><ul><li>eine <span class="U">Spannungsquelle</span> mit zwei Polen (+ und −)</li><li><b>Leitungen</b> hin und zurück</li><li>einen <b>Verbraucher</b>, zum Beispiel eine Lampe</li></ul><p>Der Weg führt von einem Pol durch die Lampe zum anderen Pol. Ein Schalter öffnet und schließt diesen Weg.</p></div>'+
'<div class="card"><p><b>Ohne Verbraucher</b> entsteht ein <span class="I">Kurzschluss</span>: Die Quelle wird überlastet, Leitungen werden heiß.</p></div></div></div>',
function(){var on=false;function d(){var h=sym("source",60,125,90)+sym("lamp",400,125,90,{lit:on})+sym(on?"swClosed":"swOpen",230,40,0)+P("M60 95V40H200M260 40H400V95M400 155V210H60V155");
  if(on)h+=P("M60 95V40H400V95M400 155V210H60V155","flow");
  h+='<text class="sch-t" x="84" y="130" fill="var(--u)">Spannungsquelle</text><text class="sch-t" x="230" y="72" text-anchor="middle">Schalter</text><text class="sch-t" x="380" y="130" text-anchor="end">Lampe</text><text class="sch-t" x="230" y="232" text-anchor="middle">Leitung</text><rect class="tap" id="skTap" x="190" y="10" width="80" height="50"/>';
  $("sk").innerHTML=h;$("skBtn").textContent=on?"Schalter öffnen":"Schalter schließen";$("skTap").onclick=t;}
  function t(){on=!on;d();}$("skBtn").onclick=t;d();});

/* 3 Leuchtet sie? */
var MINI=[
 {k:"ok",lit:true,why:"Geschlossener Kreis von + durch die Lampe nach −."},
 {k:"sw",lit:false,why:"Der Schalter ist offen."},
 {k:"pole",lit:false,why:"Beide Leitungen enden am Pluspol."},
 {k:"short",lit:false,why:"Kurzschluss: Die Leitung überbrückt die Lampe."},
 {k:"byp",lit:true,why:"Die Überbrückung ist offen, der Strom muss durch die Lampe."},
 {k:"swc",lit:true,why:"Der Schalter ist geschlossen."},
 {k:"ser",lit:false,why:"Die herausgedrehte Lampe unterbricht den ganzen Kreis."},
 {k:"srcs",lit:false,why:"Kurzschluss direkt an der Quelle. Gefährlich!"}
];
function miniSvg(m,lit){
  var s='<svg viewBox="0 0 200 130" role="img" aria-label="Schaltplan">'+sym("source",30,65,90)+sym("lamp",170,65,90,{lit:lit})+P("M30 35V25")+P("M170 25V35")+P("M170 95V105");
  if(m.k==="sw"||m.k==="swc")s+=P("M30 25H70M130 25H170")+sym(m.k==="sw"?"swOpen":"swClosed",100,25,0);
  else if(m.k==="ser")s+=P("M30 25H70M130 25H170")+sym("gap",100,25,0)+'<text class="sch-t" x="100" y="48" text-anchor="middle" font-size="11">Lampe fehlt</text>';
  else s+=P("M30 25H170");
  if(m.k==="pole")s+=P("M170 105H60V25")+dot(60,25)+P("M30 95V108");else s+=P("M30 95V105H170");
  if(m.k==="short")s+=P("M135 25V105")+dot(135,25)+dot(135,105);
  if(m.k==="byp")s+=P("M135 25V35M135 95V105")+sym("swOpen",135,65,90)+dot(135,25)+dot(135,105);
  if(m.k==="srcs")s+=P("M65 25V105")+dot(65,25)+dot(65,105);
  return s+'</svg>';
}
page("leuchtet","ch","Leuchtet die Lampe?",
'<div class="row"><span class="lvl">Pflicht: obere Reihe</span><span class="lvl bonus">Bonus: untere Reihe</span><span class="muted sm">Entscheide bei jedem Schaltplan. Drücke erst dann auf Prüfen.</span></div><div class="g4" id="minis"></div><div class="row"><button class="check" id="leuChk">Prüfen</button><div class="fb" id="leufb" style="flex:1"></div></div>',
function(){var box=$("minis");
  function draw(){box.innerHTML="";MINI.forEach(function(m){var a=S.leu[m.k],chk=S.leuChk&&a!=null,right=(a===1)===m.lit;
    var d=document.createElement("div");d.className="mini"+(chk?(right?" r":" w"):"");
    d.innerHTML=miniSvg(m,chk&&m.lit)+'<div class="row" style="justify-content:center"><button class="small" data-a="1">leuchtet</button><button class="small" data-a="0">dunkel</button></div><div class="why">'+(chk?(right?"Richtig. ":"Falsch. ")+m.why:"")+'</div>';
    d.querySelectorAll("button").forEach(function(b){b.classList.toggle("sel",+b.dataset.a===a);b.onclick=function(){S.leu[m.k]=+b.dataset.a;S.leuChk=false;save();draw();$("leufb").textContent="";};});
    box.appendChild(d);});}
  $("leuChk").onclick=function(){var n=MINI.filter(function(m){return S.leu[m.k]!=null;}).length;
    if(n<4){fb($("leufb"),"warn","Entscheide erst bei mindestens vier Schaltplänen.");return;}
    S.leuChk=true;save();draw();var r=MINI.filter(function(m){return S.leu[m.k]!=null&&((S.leu[m.k]===1)===m.lit);}).length;
    fb($("leufb"),r===n?"ok":"no",r+" von "+n+" richtig."+(r<n?" Lies die Begründungen und korrigiere.":""));};
  draw();},
function(){return S.leuChk&&MINI.slice(0,4).every(function(m){return (S.leu[m.k]===1)===m.lit;});});

/* 4 Schaltzeichen */
var PAIRS=[["source","Spannungsquelle"],["lamp","Lampe"],["swOpen","Schalter (offen)"],["res","Widerstand"],["A","Strommesser"],["V","Spannungsmesser"]];
page("schaltzeichen","in","Schaltzeichen und Schaltplan",
'<div class="cols"><div class="col"><div class="card"><p>Tippe ein Zeichen an, um den Namen aufzudecken.</p><div class="g3" id="symcards"></div><div class="row"><button class="small" id="symAll">Alle aufdecken</button><button class="small" id="symNone">Alle verdecken</button></div></div></div>'+
'<div class="col"><div class="merk"><b>Merke:</b> Ein Schaltplan zeigt nur, <b>was womit verbunden ist</b>. Wie der Aufbau auf dem Tisch aussieht, spielt keine Rolle.</div>'+
'<div class="card"><svg viewBox="0 0 460 210" role="img" aria-label="Beispiel-Schaltplan">'+sym("source",60,105,90)+sym("swOpen",170,30,0)+sym("A",290,30,0)+sym("lamp",400,105,90)+P("M60 75V30H140M200 30H260M320 30H400V75M400 135V180H60V135")+P("M400 55H340V75M340 135V155H400")+sym("V",340,105,90)+dot(400,55)+dot(400,155)+'</svg>'+
'<p class="sm">Der <span class="I">Strommesser</span> sitzt im Stromweg, der <span class="U">Spannungsmesser</span> neben der Lampe. Warum, klären wir später.</p></div></div></div>',
function(){var open={};function d(){var b=$("symcards");b.innerHTML="";PAIRS.forEach(function(p,i){var bt=document.createElement("button");bt.className="symcard";
  bt.innerHTML='<svg viewBox="-34 -22 68 44" width="100">'+sym(p[0],0,0,0)+'</svg><span>'+(open[i]?p[1]:"?")+'</span>';bt.onclick=function(){open[i]=!open[i];d();};b.appendChild(bt);});}
  $("symAll").onclick=function(){PAIRS.forEach(function(p,i){open[i]=true;});d();};$("symNone").onclick=function(){open={};d();};d();});

/* 5 Zuordnen */
page("zuordnen","ch","Schaltzeichen zuordnen",
'<div class="row"><span class="lvl">Pflicht</span><span class="muted sm">Tippe erst ein Zeichen an, dann den passenden Namen.</span></div><div class="card"><div class="g3" id="mS" style="grid-template-columns:repeat(6,1fr)"></div><div class="g3" id="mN" style="grid-template-columns:repeat(6,1fr)"></div><div class="fb" id="mfb"></div></div>'+
'<div class="row"><span class="lvl bonus">Bonus</span></div><div class="card" id="q-sz"></div>',
function(){var sel=null,ORD=[3,0,5,2,1,4];
  function d(){var a=$("mS"),b=$("mN");a.innerHTML="";b.innerHTML="";
    PAIRS.forEach(function(p,i){var bt=document.createElement("button");bt.className="symcard"+(S.match.indexOf(i)>=0?" right":(sel===i?" sel":""));bt.setAttribute("aria-label","Schaltzeichen "+(i+1));
      bt.innerHTML='<svg viewBox="-34 -22 68 44" width="90">'+sym(p[0],0,0,0)+'</svg>'+(S.match.indexOf(i)>=0?'<span class="sm">'+p[1]+'</span>':'');
      if(S.match.indexOf(i)<0)bt.onclick=function(){sel=i;d();};a.appendChild(bt);});
    ORD.forEach(function(i){var bt=document.createElement("button");bt.className="symcard sm"+(S.match.indexOf(i)>=0?" right":"");bt.style.minHeight="52px";bt.textContent=PAIRS[i][1];
      if(S.match.indexOf(i)<0)bt.onclick=function(){if(sel==null){fb($("mfb"),"warn","Tippe zuerst ein Schaltzeichen an.");return;}
        if(sel===i){S.match.push(i);sel=null;save();fb($("mfb"),"ok",S.match.length===6?"Alle sechs sitzen.":"Passt.");}else fb($("mfb"),"no","Das passt nicht zusammen.");d();};
      b.appendChild(bt);});}
  d();
  quiz($("q-sz"),"sz","Auf dem Tisch liegt die Lampe links von der Batterie, im Schaltplan ist sie rechts gezeichnet. Ist der Schaltplan falsch?",["Ja, die Lage muss stimmen.","Nein, es zählen nur die Verbindungen.","Nur wenn die Leitungen gleich lang sind."],1,"Ein Schaltplan zeigt Verbindungen, keine Positionen.");},
function(){return S.match.length===6;});

/* 6 Baukasten */
var ED=[[0,3],[0,1],[1,2],[2,5],[4,5],[3,4],[1,4]],SLOT=[[50,130,90],[150,40,0],[330,40,0],[410,130,90],[330,220,0],[150,220,0],[250,130,90]];
var TOOLS=[["wire","Leitung"],["source","Quelle"],["lamp","Lampe"],["swOpen","Schalter offen"],["swClosed","Schalter zu"],["gap","leer"]];
function simulate(sl){
  var n=6,A=[],b=[],i,j,k;for(i=0;i<n;i++){A.push([0,0,0,0,0,0]);A[i][i]=1e-9;b.push(0);}
  ED.forEach(function(e,x){var t=sl[x],g=0,E=0;if(t==="wire"||t==="swClosed")g=1e3;else if(t==="lamp")g=.01;else if(t==="source"){g=1e3;E=6;}else return;
    var a=e[0],c=e[1];A[a][a]+=g;A[c][c]+=g;A[a][c]-=g;A[c][a]-=g;b[a]+=E*g;b[c]-=E*g;});
  for(j=0;j<n;j++)A[3][j]=0;A[3][3]=1;b[3]=0;
  for(i=0;i<n;i++){var p=i;for(k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;var T=A[i];A[i]=A[p];A[p]=T;var tb=b[i];b[i]=b[p];b[p]=tb;
    for(k=i+1;k<n;k++){var f=A[k][i]/A[i][i];for(j=i;j<n;j++)A[k][j]-=f*A[i][j];b[k]-=f*b[i];}}
  var V=[0,0,0,0,0,0];for(i=n-1;i>=0;i--){var s=b[i];for(j=i+1;j<n;j++)s-=A[i][j]*V[j];V[i]=s/A[i][i];}
  var r={lit:[],n:0,short:false,src:0,lamps:0};
  ED.forEach(function(e,x){var t=sl[x],dv=V[e[0]]-V[e[1]];r.lit.push(false);
    if(t==="lamp"){r.lamps++;if(Math.abs(dv)*.01>.012){r.lit[x]=true;r.n++;}}
    if(t==="source"){r.src++;if(Math.abs((6-dv)*1e3)>3)r.short=true;}});
  return r;
}
function withSlot(sl,i,t){var c=sl.slice();c[i]=t;return c;}
var BT=[
 {t:"Bringe die Lampe zum Leuchten.",init:["source","wire","gap","lamp","wire","wire","gap"],ok:function(r){return r.n>=1;},hint:"Die Lampe braucht einen geschlossenen Weg von + nach −."},
 {t:"Baue einen Stromkreis, den man ein- und ausschalten kann. Gib ihn eingeschaltet ab.",init:["source","wire","wire","lamp","wire","wire","gap"],ok:function(r,sl){return r.n>=1&&sl.some(function(t,i){return t==="swClosed"&&simulate(withSlot(sl,i,"swOpen")).n===0;});},hint:"Es fehlt ein Schalter im Stromweg, der gerade geschlossen ist."},
 {t:"Fehlersuche: Der Schalter ist zu, aber die Lampe bleibt dunkel. Repariere den Aufbau.",init:["source","swClosed","wire","lamp","wire","wire","wire"],ok:function(r){return r.n>=1;},hint:"Suche eine Leitung, die der Lampe den Strom wegnimmt."},
 {t:"Zwei Lampen sollen gleichzeitig leuchten.",init:["source","wire","wire","lamp","wire","wire","gap"],ok:function(r){return r.n>=2;},hint:"Du brauchst zwei Lampen, durch die beide Strom fließt."},
 {t:"Zwei Lampen sollen leuchten. Dreht man eine heraus, muss die andere weiterleuchten.",init:["source","wire","wire","lamp","wire","wire","gap"],ok:function(r,sl){return r.n>=2&&r.lit.every(function(l,i){return !l||simulate(withSlot(sl,i,"gap")).n>=1;});},hint:"In einer Reihe geht mit einer Lampe auch die andere aus. Jede Lampe braucht ihren eigenen Weg."},
 {t:"Zwei Lampen: Ein Schalter soll nur eine der beiden schalten, die andere leuchtet immer. Gib alles eingeschaltet ab.",init:["source","wire","gap","gap","wire","wire","lamp"],ok:function(r,sl){return r.n>=2&&sl.some(function(t,i){return t==="swClosed"&&simulate(withSlot(sl,i,"swOpen")).n===1;});},hint:"Der Schalter gehört in den Zweig nur einer Lampe."}
];
page("baukasten","ch","Schaltplan-Baukasten",
'<div class="cols" style="grid-template-columns:1.25fr 1fr"><div class="card"><svg id="bk" viewBox="0 0 460 260" role="img" aria-label="Schaltplan mit sieben Bauplätzen"></svg><p class="muted sm">Wähle rechts ein Bauteil und tippe dann auf einen der sieben Plätze.</p></div>'+
'<div class="col"><div class="card"><div class="row" id="bkTasks"></div><p id="bkText" style="font-weight:700"></p></div>'+
'<div class="card"><div class="g3" id="bkTools"></div><div class="row"><button class="check" id="bkChk">Prüfen</button><button class="small" id="bkReset">Auftrag neu starten</button></div><div class="fb" id="bkfb"></div></div></div></div>',
function(){var tool="wire",shown=null;
  function slots(){var k=S.bk.task;if(!S.bk.slots[k])S.bk.slots[k]=BT[k].init.slice();return S.bk.slots[k];}
  function draw(){var sl=slots(),h=P("M50 100V40H120M180 40H250M250 40H300M360 40H410V100M410 160V220H360M300 220H250M250 220H180M120 220H50V160M250 40V100M250 160V220")+dot(250,40)+dot(250,220);
    sl.forEach(function(t,i){var p=SLOT[i];h+=sym(t,p[0],p[1],p[2],{lit:shown&&shown.lit[i]});
      h+='<rect class="tap" data-i="'+i+'" x="'+(p[0]-(p[2]?26:38))+'" y="'+(p[1]-(p[2]?38:26))+'" width="'+(p[2]?52:76)+'" height="'+(p[2]?76:52)+'" rx="8" stroke="var(--ch)" stroke-width="1.5" stroke-dasharray="4 4" tabindex="0" role="button" aria-label="Platz '+(i+1)+'"/>';});
    $("bk").innerHTML=h;
    $("bk").querySelectorAll(".tap").forEach(function(r){var f=function(){slots()[+r.dataset.i]=tool;shown=null;$("bkfb").textContent="";save();draw();};r.onclick=f;r.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f();}};});
    var tb=$("bkTasks");tb.innerHTML="";BT.forEach(function(t,i){var b=document.createElement("button");b.className="small"+(S.bk.task===i?" sel":"")+(S.bk.done[i]?" right":"");b.textContent=(i+1)+(S.bk.done[i]?" ✓":"");b.setAttribute("aria-label","Auftrag "+(i+1));b.onclick=function(){S.bk.task=i;shown=null;$("bkfb").textContent="";save();draw();};tb.appendChild(b);});
    $("bkText").innerHTML='<span class="lvl'+(S.bk.task>2?" bonus":"")+'">'+(S.bk.task>2?"Bonus":"Pflicht")+'</span> Auftrag '+(S.bk.task+1)+': '+BT[S.bk.task].t;
    var tl=$("bkTools");tl.innerHTML="";TOOLS.forEach(function(t){var b=document.createElement("button");b.className="symcard sm"+(tool===t[0]?" sel":"");b.style.minHeight="64px";
      b.innerHTML='<svg viewBox="-34 -18 68 36" width="70" style="'+(tool===t[0]?"filter:invert(1) hue-rotate(180deg)":"")+'">'+sym(t[0],0,0,0)+'</svg><span>'+t[1]+'</span>';b.onclick=function(){tool=t[0];draw();};tl.appendChild(b);});}
  $("bkChk").onclick=function(){var sl=slots(),r=simulate(sl),T=BT[S.bk.task];shown=r;
    if(r.short){shown={lit:[]};fb($("bkfb"),"no","Kurzschluss! Es gibt einen Weg von + nach − ohne Lampe. Am echten Netzgerät würde jetzt die Strombegrenzung ansprechen.");}
    else if(!r.src)fb($("bkfb"),"no","Es fehlt eine Spannungsquelle.");
    else if(!r.lamps)fb($("bkfb"),"no","Es fehlt eine Lampe.");
    else if(r.n===0)fb($("bkfb"),"no","Keine Lampe leuchtet. Der Stromkreis ist irgendwo offen.");
    else if(T.ok(r,sl)){S.bk.done[S.bk.task]=true;save();SW.PUNKTE.add("k1",2,"k1:bk"+S.bk.task);fb($("bkfb"),"ok","Geschafft."+(S.bk.task<5?" Weiter mit dem nächsten Auftrag.":" Das war der schwerste Auftrag."));}
    else fb($("bkfb"),"warn","Es leuchtet etwas, aber der Auftrag ist noch nicht erfüllt. "+T.hint);
    draw();};
  $("bkReset").onclick=function(){S.bk.slots[S.bk.task]=BT[S.bk.task].init.slice();shown=null;$("bkfb").textContent="";save();draw();};
  draw();},
function(){return S.bk.done[0]&&S.bk.done[1]&&S.bk.done[2];});

/* 7 Elektronenmodell */
page("elektronen","in","Was fließt da eigentlich?",
'<div class="cols" style="grid-template-columns:1.3fr 1fr"><div class="card"><canvas id="cv7" aria-label="Animation: Elektronen wandern im Kreis"></canvas><div class="row"><button class="primary" id="sw7">Schalter öffnen</button><span class="pill">grüne Punkte = <span class="Q">Ladung</span> (Elektronen)</span></div></div>'+
'<div class="col"><div class="merk"><b>Merke:</b> Elektrischer Strom ist <span class="Q">bewegte Ladung</span>. In Metallen bewegen sich Elektronen. Sie sind schon überall im Draht vorhanden.</div>'+
'<div class="card" id="q-speed"></div>'+
'<div class="card"><p class="sm">Elektronen wandern von − nach +. Die <b>technische Stromrichtung</b> ist umgekehrt festgelegt: von + nach −. Die Animation zeigt die Elektronen stark beschleunigt.</p></div></div></div>',
function(){var m=Model($("cv7"),{U:9});this.model=m;$("sw7").onclick=function(){m.on=!m.on;this.textContent=m.on?"Schalter öffnen":"Schalter schließen";};
  quiz($("q-speed"),"speed","Das Licht geht sofort an. Wie schnell sind die Elektronen im Draht?",["fast Lichtgeschwindigkeit","wie der Schall","wie ein Auto","langsamer als eine Schnecke"],3,"Weniger als 1 mm pro Sekunde! Trotzdem leuchtet die Lampe sofort, weil sich alle Elektronen im ganzen Kreis gleichzeitig in Bewegung setzen. Wie bei einer Fahrradkette: Du trittst, und das Hinterrad dreht sich sofort.");});

/* 8 Wassermodell */
page("wasser","in","Das Wassermodell",
'<div class="cols" style="grid-template-columns:1.3fr 1fr"><div class="card"><canvas id="cv8" aria-label="Animation: Wasserkreislauf mit Pumpe und Wasserrad"></canvas><div class="row"><button id="w8a" class="sel">Wasserkreislauf</button><button id="w8b">Stromkreis</button></div><div class="row"><b class="U" id="w8l">Pumpe</b><input id="w8s" type="range" min="0" max="12" step="0.5" value="6" aria-label="Antrieb"></div></div>'+
'<div class="col"><div class="card"><h3>Ein Modell zum Anfassen</h3><p>Eine <span class="U">Pumpe</span> treibt Wasser durch einen geschlossenen Rohrkreis. Das Wasser treibt ein Wasserrad an und fließt vollständig zur Pumpe zurück.</p><p>Schalte zwischen beiden Ansichten um und beobachte: Was bleibt gleich?</p></div>'+
'<div class="merk"><b>Merke:</b> Je stärker die Pumpe, desto mehr Wasser strömt pro Sekunde. Je größer die <span class="U">Spannung</span>, desto größer die <span class="I">Stromstärke</span>.</div>'+
'<div class="card"><p class="sm muted">Was im Wasserkreislauf welchem Teil im Stromkreis entspricht, ordnest du gleich selbst zu.</p></div></div></div>',
function(){var m=Model($("cv8"),{U:6});m.mode="wa";this.model=m;
  function md(x){m.mode=x;$("w8a").classList.toggle("sel",x==="wa");$("w8b").classList.toggle("sel",x==="el");$("w8l").textContent=x==="wa"?"Pumpe":"Spannung U";}
  $("w8a").onclick=function(){md("wa");};$("w8b").onclick=function(){md("el");};$("w8s").oninput=function(){m.U=+this.value;};});

/* 9 Wasser und Strom zuordnen */
var WP=[["Pumpe","Spannungsquelle"],["Druckunterschied der Pumpe","Spannung U"],["Wassermenge pro Sekunde","Stromstärke I"],["Wasser","Ladung Q"],["Wasserrad","Lampe"],["Rohr","Leitung"],["Ventil","Schalter"]],WORD=[4,1,6,0,3,5,2];
page("modellcheck","ch","Wasser und Strom: Was entspricht was?",
'<div class="row"><span class="lvl">Pflicht</span><span class="muted sm">Tippe links einen Begriff an, dann rechts den passenden. Drücke am Ende auf Prüfen.</span></div>'+
'<div class="cols"><div class="card"><div class="g2"><div class="col" id="wpL" style="gap:6px"></div><div class="col" id="wpR" style="gap:6px"></div></div><div class="row"><button class="check" id="wpChk">Prüfen</button><div class="fb" id="wpfb" style="flex:1"></div></div></div>'+
'<div class="col"><div class="row"><span class="lvl bonus">Bonus: Wo hinkt das Modell?</span></div><div class="card" id="q-hinkt"></div><div class="card" id="q-verbr"></div></div></div>',
function(){var sel=null;
  function d(){var L=$("wpL"),R=$("wpR");L.innerHTML="<b>Wasserkreislauf</b>";R.innerHTML="<b>Stromkreis</b>";
    WP.forEach(function(p,i){var b=document.createElement("button"),a=S.wp[i];b.className="pairbtn"+(sel===i?" sel":"")+(S.wpChk&&a!=null?(a===i?" right":" wrong"):"");
      b.innerHTML=(a!=null?'<span class="badge">'+(i+1)+'</span>':'')+p[0];b.onclick=function(){sel=i;d();};L.appendChild(b);});
    WORD.forEach(function(j){var b=document.createElement("button"),from=null;for(var k in S.wp)if(S.wp[k]===j)from=+k;b.className="pairbtn";
      b.innerHTML=(from!=null?'<span class="badge">'+(from+1)+'</span>':'')+WP[j][1];
      b.onclick=function(){if(sel==null){fb($("wpfb"),"warn","Tippe zuerst links einen Begriff an.");return;}
        for(var k in S.wp)if(S.wp[k]===j)delete S.wp[k];S.wp[sel]=j;sel=null;S.wpChk=false;$("wpfb").textContent="";save();d();};R.appendChild(b);});}
  $("wpChk").onclick=function(){var n=0,r=0;WP.forEach(function(p,i){if(S.wp[i]!=null){n++;if(S.wp[i]===i)r++;}});
    if(n<7){fb($("wpfb"),"warn","Ordne erst alle sieben Begriffe zu.");return;}S.wpChk=true;save();d();
    fb($("wpfb"),r===7?"ok":"no",r===7?"Alle sieben Paare stimmen.":r+" von 7 richtig. Die roten Paare neu zuordnen.");};
  d();
  quiz($("q-hinkt"),"hinkt","Ein Wasserrohr bricht: Das Wasser läuft aus. Was passiert, wenn eine Leitung im Stromkreis bricht?",["Die Ladung läuft aus dem Draht.","Der Strom hört im ganzen Kreis auf.","Der Strom fließt bis zur Bruchstelle weiter."],1,"Aus einem offenen Draht läuft nichts heraus. Hier passt das Wassermodell nicht.");
  quiz($("q-verbr"),"verbr","Wie viel Wasser kommt hinter dem Wasserrad an?",["weniger, das Rad verbraucht Wasser","genauso viel wie davor","mehr, das Rad beschleunigt es"],1,"Das Rad nimmt dem Wasser Energie ab, aber kein Wasser. Merke dir das für die Lampe.");},
function(){return S.wpChk&&WP.every(function(p,i){return S.wp[i]===i;});});

/* 10 Stromstärke */
page("stromstaerke","in","Die Stromstärke",
'<div class="cols"><div class="col"><div class="card"><div class="formula"><span class="I">I</span><span>=</span><span class="frac"><span class="Q">Q</span><span>t</span></span><span style="font-size:1.1rem;font-family:var(--f-body);font-weight:400">Stromstärke = <span class="Q">Ladung</span> durch Zeit</span></div>'+
'<table><tr><th>Größe</th><th>Zeichen</th><th>Einheit</th></tr><tr><td class="I">Stromstärke</td><td class="I">I</td><td>Ampere (A)</td></tr><tr><td class="Q">Ladung</td><td class="Q">Q</td><td>Coulomb (C)</td></tr><tr><td>Zeit</td><td>t</td><td>Sekunde (s)</td></tr></table></div>'+
'<div class="merk"><b>Merke:</b> Die <span class="I">Stromstärke</span> gibt an, wie viel <span class="Q">Ladung</span> pro Sekunde durch den Leiter fließt. 1 A = 1 C pro Sekunde.</div></div>'+
'<div class="col"><div class="card"><h3>Ausprobieren</h3><div class="row"><b class="Q" style="width:5.5em">Q = <span id="fq">4</span> C</b><input id="fQ" type="range" min="0.5" max="10" step="0.5" value="4" aria-label="Ladung"></div><div class="row"><b style="width:5.5em">t = <span id="ft">2</span> s</b><input id="fT" type="range" min="1" max="10" step="1" value="2" aria-label="Zeit"></div><p class="big"><span class="I">I = <span id="fi">2,00</span> A</span></p></div>'+
'<div class="card"><h3>Stromstärken im Alltag</h3><table><tr><td>Unser Lämpchen</td><td class="I">0,1 A = 100 mA</td></tr><tr><td>Handy laden</td><td class="I">etwa 2 A</td></tr><tr><td>Wasserkocher</td><td class="I">etwa 9 A</td></tr><tr><td>Lebensgefahr ab</td><td class="I">etwa 30 mA durch den Körper</td></tr></table><p class="sm">1 A = 1000 mA</p></div></div></div>',
function(){function u(){var q=+$("fQ").value,t=+$("fT").value;$("fq").textContent=fmt(q,1);$("ft").textContent=t;$("fi").textContent=fmt(q/t,2);}$("fQ").oninput=u;$("fT").oninput=u;u();});

/* 11 Zähltor */
page("zaehltor","ch","Am Zähltor: Stromstärke bestimmen",
'<div class="cols" style="grid-template-columns:1.25fr 1fr"><div class="card"><canvas id="cv11" aria-label="Animation mit zwei Zähltoren"></canvas><div class="row"><b class="U">U</b><input id="u11" type="range" min="1" max="12" step="0.5" value="6" aria-label="Spannung"><span class="lcd" id="u11v">6.0 V</span></div>'+
'<div class="row"><button class="check" id="cnt">10 Sekunden zählen</button><span class="pill" id="cA">Tor A: 0</span><span class="pill" id="cB">Tor B: 0</span><span class="pill" id="cT">t = 0.0 s</span></div></div>'+
'<div class="col"><div class="card"><p><span class="lvl">Pflicht</span> Jeder Punkt ist ein <span class="Q">Ladungspaket von 0,02 C</span>. Stelle eine Spannung ein, zähle 10 s lang und berechne die Stromstärke.</p><div class="fb" id="cfb"></div><div class="row"><label for="iIn"><b class="I">I =</b></label><input id="iIn" type="text" inputmode="decimal"><span>mA</span><button class="check" id="iChk">Prüfen</button></div><div class="fb" id="ifb"></div></div>'+
'<div class="card"><p><span class="lvl bonus">Bonus</span> Durch unser Lämpchen fließen 0,1 A. Ein Elektron trägt nur 0,000 000 000 000 000 000 16 C. Wie viele Elektronen fließen pro Sekunde durch die Lampe?</p><div id="q-elek"></div></div></div></div>',
function(){var m=Model($("cv11"),{U:6,gates:true});this.model=m;
  m.tick=function(n,t){$("cA").textContent="Tor A: "+n;$("cB").textContent="Tor B: "+n;$("cT").textContent="t = "+t.toFixed(1)+" s";};
  m.doneCb=function(n){$("cnt").disabled=false;S.count={n:n};S.iOk=false;save();res();};
  function res(){if(!S.count)return;var n=S.count.n;fb($("cfb"),"","An beiden Toren kamen in 10 s je "+n+" Pakete vorbei. Q = "+n+" · 0,02 C = "+fmt(n*QDOT,2)+" C.");}
  $("u11").oninput=function(){m.U=+this.value;$("u11v").textContent=m.U.toFixed(1)+" V";if(m.counting){m.counting=false;$("cnt").disabled=false;fb($("cfb"),"warn","Während der Zählung nicht am Regler drehen. Starte neu.");}};
  $("cnt").onclick=function(){m.count();this.disabled=true;$("cfb").textContent="";$("ifb").textContent="";};
  $("iChk").onclick=function(){var x=num($("iIn").value);if(!S.count){fb($("ifb"),"warn","Zähle zuerst 10 Sekunden lang.");return;}if(x==null){fb($("ifb"),"warn","Gib eine Zahl ein.");return;}
    var I=S.count.n*QDOT/10*1000;
    if(Math.abs(x-I)<=Math.max(1,I*.03)){S.iOk=true;save();fb($("ifb"),"ok","Richtig: I = Q / t = "+fmt(S.count.n*QDOT,2)+" C / 10 s = "+fmt(I,0)+" mA. An Tor A und B ist sie gleich.");}
    else if(Math.abs(x-I/1000)<.002)fb($("ifb"),"no","Das ist der Wert in Ampere. Gefragt sind Milliampere.");
    else fb($("ifb"),"no","Noch nicht. Teile Q in Coulomb durch 10 s und rechne in mA um.");};
  res();
  quiz($("q-elek"),"elek","Schätze zuerst!",["etwa 600 Millionen","etwa 600 Milliarden","etwa 600 Billionen","etwa 600 Billiarden"],3,"0,1 C geteilt durch 0,000 000 000 000 000 000 16 C ergibt rund 600 000 000 000 000 000 Elektronen. Jede Sekunde!");},
function(){return S.iOk;});

/* 12 Spannung */
page("spannung","in","Die Spannung",
'<div class="cols" style="grid-template-columns:1.3fr 1fr"><div class="card"><canvas id="cv12" aria-label="Animation: mehr Spannung, mehr Strom"></canvas><div class="row"><b class="U">Spannung U</b><input id="u12" type="range" min="0" max="12" step="0.5" value="3" aria-label="Spannung"><span class="lcd" id="u12v">3.0 V</span></div></div>'+
'<div class="col"><div class="merk"><b>Merke:</b> Die <span class="U">Spannung U</span> ist der <b>Antrieb</b> des Stroms. Einheit: Volt (V). Ohne Spannung fließt kein Strom.</div>'+
'<div class="card"><p>Drehe die Spannung hoch und beobachte zwei Dinge: die <span class="Q">Ladungen</span> und die Lampe.</p><p class="sm">Mehr Antrieb bedeutet mehr <span class="Q">Ladung</span> pro Sekunde, also größere <span class="I">Stromstärke</span>. Die Lampe leuchtet heller.</p></div>'+
'<div class="card"><h3>Spannungen im Alltag</h3><table><tr><td>Batterie AA</td><td class="U">1,5 V</td></tr><tr><td>USB-Anschluss</td><td class="U">5 V</td></tr><tr><td>Autobatterie</td><td class="U">12 V</td></tr><tr><td>Steckdose</td><td class="U">230 V, lebensgefährlich</td></tr></table></div></div></div>',
function(){var m=Model($("cv12"),{U:3});this.model=m;$("u12").oninput=function(){m.U=+this.value;$("u12v").textContent=m.U.toFixed(1)+" V";};});

/* 13 Vorhersagen */
var WORDS=["?","Spannung","Stromstärke","Ladung"],VOLT=[["Steckdose",230],["Batterie AA",1.5],["Autobatterie",12],["USB-Anschluss",5]];
page("vorhersage","ch","Vorhersagen und begründen",
'<div class="cols"><div class="col"><div class="card"><p><span class="lvl">Pflicht</span> <b>Wer hat recht?</b></p><p class="sm"><b>Lena:</b> „Die Lampe verbraucht Strom. Hinter der Lampe ist die Stromstärke kleiner als davor."<br><b>Tom:</b> „Hinter der Lampe ist die Stromstärke genauso groß wie davor."</p><div id="q-tip"></div></div>'+
'<div class="card"><p><span class="lvl">Pflicht</span> <b>Tippe auf die Lücken, bis der Satz stimmt.</b></p><p>Die <button class="blank small" id="g0"></button> ist der Antrieb. Die <button class="blank small" id="g1"></button> gibt an, wie viel Ladung pro Sekunde fließt.</p><div class="row"><button class="check" id="gChk">Prüfen</button><div class="fb" id="gfb" style="flex:1"></div></div></div></div>'+
'<div class="col"><div class="card" id="q-dopp"></div>'+
'<div class="card"><p><span class="lvl bonus">Bonus</span> <b>Tippe die Spannungen von klein nach groß an.</b></p><div class="row" id="ordB"></div><p class="sm" id="ordS"></p><div class="row"><button class="check" id="ordChk">Prüfen</button><button class="small" id="ordR">Neu</button><div class="fb" id="ordfb" style="flex:1"></div></div></div></div></div>',
function(){
  quiz($("q-tip"),"tip","Dein Tipp:",["Lena hat recht","Tom hat recht"],1,"Die Auflösung liefert eure eigene Messung im Versuch.",true);
  function g(){[0,1].forEach(function(i){$("g"+i).textContent=WORDS[S.gap[i]];});}
  [0,1].forEach(function(i){$("g"+i).onclick=function(){S.gap[i]=(S.gap[i]+1)%4;S.gapOk=false;$("gfb").textContent="";save();g();};});
  $("gChk").onclick=function(){S.gapOk=S.gap[0]===1&&S.gap[1]===2;save();fb($("gfb"),S.gapOk?"ok":"no",S.gapOk?"Richtig.":"Noch nicht. Was treibt an, und was misst die Menge pro Sekunde?");};
  g();if(S.gapOk)fb($("gfb"),"ok","Richtig.");
  quiz($("q-dopp"),"dopp","Du verdoppelst die Spannung an der Lampe. Was erwartest du?",["Es fließt mehr Strom, die Lampe wird heller.","Es fließt gleich viel Strom, nur schneller.","Die Lampe wird dunkler."],0,"Mehr Antrieb, mehr Ladung pro Sekunde, hellere Lampe. Zu viel Spannung zerstört die Lampe aber.");
  function o(){var b=$("ordB");b.innerHTML="";VOLT.forEach(function(v,i){var bt=document.createElement("button");bt.textContent=v[0];bt.disabled=S.ord.indexOf(i)>=0;bt.onclick=function(){S.ord.push(i);S.ordOk=false;save();o();};b.appendChild(bt);});
    $("ordS").textContent=S.ord.length?"Deine Reihenfolge: "+S.ord.map(function(i){return VOLT[i][0];}).join(" < "):"";}
  $("ordR").onclick=function(){S.ord=[];S.ordOk=false;$("ordfb").textContent="";save();o();};
  $("ordChk").onclick=function(){if(S.ord.length<4){fb($("ordfb"),"warn","Tippe alle vier an.");return;}var ok=S.ord.every(function(x,k){return k===0||VOLT[S.ord[k-1]][1]<VOLT[x][1];});S.ordOk=ok;save();fb($("ordfb"),ok?"ok":"no",ok?"Richtig: 1,5 V < 5 V < 12 V < 230 V.":"Die Reihenfolge stimmt noch nicht.");};
  o();},
function(){return S.q.tip!=null&&S.gapOk&&S.q.dopp===0;});

/* 14 Multimeter Input */
page("multimeter","in","Sicher messen mit dem Multimeter",
'<div class="cols3"><div class="col"><div class="card"><div class="row"><button id="miU">Spannung messen</button><button id="miI">Stromstärke messen</button></div><svg id="miC" viewBox="0 0 350 220" role="img" aria-label="Schaltplan mit Messgerät"></svg><div class="merk" id="miT"></div></div></div>'+
'<svg id="miM" viewBox="0 0 240 400" width="250" role="img" aria-label="Multimeter"></svg>'+
'<div class="col"><div class="card"><h3>Vier Regeln für jede Messung</h3><ol><li>Erst entscheiden, was du misst. Dann den Drehschalter stellen.</li><li><span class="U">Spannung</span> parallel, <span class="I">Stromstärke</span> in Reihe.</li><li>Bei der Stromstärke mit dem <b>größten Messbereich</b> beginnen.</li><li>Während der Messung nicht am Drehschalter drehen.</li></ol></div>'+
'<div class="card"><h3>Sicherheit am Labortisch</h3><ul><li>Am Netzgerät höchstens <span class="U">12 V</span>.</li><li>Umbauen nur bei <b>OUTPUT aus</b>.</li><li>Die grüne Buchse am Netzgerät bleibt frei.</li><li>Nie an der Steckdose experimentieren.</li></ul></div></div></div>',
function(){function s(w){$("miU").classList.toggle("sel",w==="U");$("miI").classList.toggle("sel",w==="I");
  if(w==="U"){$("miC").innerHTML=circSvg("par","V",true);$("miM").innerHTML=mmSvg({dial:"V DC",red:"VΩ",blk:"COM"},"12.00 V");$("miT").innerHTML='<b>Spannung:</b> Der <span class="U">Spannungsmesser</span> liegt <b>parallel</b> zur Lampe. Der Stromkreis bleibt, wie er ist. Rote Leitung in <span class="U">VΩ</span>, schwarze in COM.';}
  else{$("miC").innerHTML=circSvg("ser","A",true,true);$("miM").innerHTML=mmSvg({dial:"10A",red:"10A",blk:"COM"},"0.10 A");$("miT").innerHTML='<b>Stromstärke:</b> Der <span class="I">Strommesser</span> sitzt <b>in Reihe</b>. Du trennst den Stromkreis auf und setzt das Gerät in die Lücke: Der ganze Strom fließt hindurch. Rote Leitung in <span class="I">10A</span>, schwarze in COM.';}}
  $("miU").onclick=function(){s("U");};$("miI").onclick=function(){s("I");};s("U");});

/* 15 Führerschein */
var TASK=[
 {t:"Auftrag 1: Spannung messen",d:"Miss die Spannung an der Lampe.",dial:"V DC",red:"VΩ",con:"par"},
 {t:"Auftrag 2: Stromstärke messen",d:"Miss die Stromstärke durch die Lampe. Du kennst den Wert noch nicht.",dial:"10A",red:"10A",con:"ser"},
 {t:"Auftrag 3: Genauer messen",d:"Es fließen rund 0,1 A, also weniger als 200 mA. Miss im empfindlicheren mA-Bereich.",dial:"mA",red:"mA",con:"ser"}
];
var D={dial:"OFF",red:null,blk:null,con:null,lead:"red",on:false,res:null};
function evalMM(){
  var r=D.red,b=D.blk,dl=D.dial,par=D.con==="par";
  if(!D.con)return {pre:1,msg:"Wähle erst den Anschluss: parallel oder in Reihe."};
  if(!r||!b)return {pre:1,msg:"Es fehlen noch Leitungen. Ein Messgerät braucht zwei Anschlüsse."};
  if(b!=="COM"||r==="COM")return {disp:"----",lamp:par,cls:"no",msg:"Die schwarze Leitung gehört immer in COM, die rote in die Messbuchse."};
  if(dl==="OFF")return {disp:"",lamp:par||r!=="VΩ",cls:"warn",msg:"Das Multimeter ist ausgeschaltet. Stelle den Drehschalter."};
  var volt=r==="VΩ";
  if(par){
    if(!volt)return {disp:"OL",lamp:false,short:true,cls:"no",msg:"Kurzschluss! Ein Strommesser hat fast keinen Widerstand. Parallel zur Lampe schließt er die Quelle kurz: "+(r==="mA"?"Die Sicherung im Multimeter brennt durch.":"Das Netzgerät springt in die Strombegrenzung (C.C.).")};
    if(dl==="V DC")return {disp:"12.00 V",lamp:true,ok:true,cls:"ok",msg:"Richtig gemessen: 12,00 V."};
    if(dl==="V AC")return {disp:"0.00 V",lamp:true,cls:"no",msg:"Das ist der Bereich für Wechselspannung. Unser Netzgerät liefert Gleichspannung: V DC."};
    if(dl==="Ω")return {disp:"Err",lamp:true,cls:"no",msg:"Widerstand misst man nur ohne Spannung. So kann das Gerät Schaden nehmen."};
    return {disp:"0.00",lamp:true,cls:"no",msg:"Drehschalter und Buchse passen nicht zusammen."};
  }
  if(volt){if(dl==="V DC")return {disp:"12.00 V",lamp:false,cls:"no",msg:"Die Lampe bleibt dunkel. Ein Spannungsmesser hat einen riesigen Widerstand und lässt in Reihe fast keinen Strom durch."};
    return {disp:"0.00",lamp:false,cls:"no",msg:"Lampe dunkel, Anzeige unbrauchbar. Für die Stromstärke gehört die rote Leitung in eine Strombuchse."};}
  if(dl==="10A"&&r==="10A")return {disp:"0.10 A",lamp:true,ok:true,cls:"ok",msg:"Richtig gemessen: 0,10 A."};
  if(dl==="mA"&&r==="mA")return {disp:"100.0 mA",lamp:true,ok:true,cls:"ok",msg:"Richtig gemessen: 100,0 mA. Im kleineren Bereich siehst du mehr Stellen."};
  return {disp:"0.00",lamp:true,cls:"no",msg:"Drehschalter und Buchse passen nicht zusammen: Zu 10A gehört die Buchse 10A, zu mA die Buchse mA."};
}
page("fuehrerschein","ch","Multimeter-Führerschein",
'<div class="cols3"><div class="col"><div class="card"><svg id="mmC" viewBox="0 0 350 220" role="img" aria-label="Schaltplan mit Messgerät"></svg><b>Anschluss im Stromkreis</b><div class="row"><button id="cPar">parallel zur Lampe</button><button id="cSer">in Reihe</button></div><b>Welche Leitung steckst du?</b><div class="row"><button id="lRed" style="border-color:var(--i)">rote Leitung</button><button id="lBlk">schwarze Leitung</button></div></div></div>'+
'<svg id="mm" viewBox="0 0 240 400" width="250" role="img" aria-label="Multimeter mit Drehschalter und vier Buchsen"></svg>'+
'<div class="col"><div class="card"><div class="row"><h3 id="mmT" style="flex:1"></h3><span class="pill" id="mmP"></span></div><p id="mmD"></p><p class="sm muted">Drehschalter stellen, beide Leitungen stecken, Anschluss wählen. Dann erst einschalten.</p><div class="row"><button class="check" id="outBtn">OUTPUT ein</button><span class="pill" id="outS"></span></div><div class="fb" id="mmfb"></div><button id="mmN" class="primary" hidden>Nächster Auftrag</button></div>'+
'<p class="sm muted">Übungsgerät: ein typisches Schul-Multimeter. Euer echtes Gerät kann anders beschriftet sein, die Logik bleibt gleich.</p></div></div>',
function(){
  function stop(){fb($("mmfb"),"warn","Stopp: erst OUTPUT ausschalten, dann umbauen oder umschalten.");}
  function draw(){var done=S.mm>=3,t=TASK[Math.min(S.mm,2)],res=D.on?D.res:null;
    $("mmT").textContent=done?"Führerschein bestanden":t.t;$("mmD").textContent=done?"Alle drei Messungen sitzen. Hol dir das echte Multimeter. Hier kannst du weiter ausprobieren, was bei Fehlern passiert.":t.d;
    $("mmP").textContent=Math.min(S.mm,3)+" von 3";
    $("cPar").classList.toggle("sel",D.con==="par");$("cSer").classList.toggle("sel",D.con==="ser");$("lRed").classList.toggle("sel",D.lead==="red");$("lBlk").classList.toggle("sel",D.lead==="blk");
    $("outBtn").textContent=D.on?"OUTPUT aus":"OUTPUT ein";$("outS").textContent="Netzgerät 12.0 V, Ausgang "+(D.on?(res&&res.short?"ein, C.C.":"ein"):"aus");
    $("mm").innerHTML=mmSvg(D,res?res.disp:null);
    var letter=D.red&&D.red!=="VΩ"?"A":(D.red?"V":(D.con==="ser"?"A":"V"));
    $("mmC").innerHTML=circSvg(D.con,letter,res&&res.lamp&&!res.short,res&&res.lamp&&!res.short);
    function bind(sel,fn){$("mm").querySelectorAll(sel).forEach(function(g){var f=function(){if(D.on){stop();return;}fn(g.dataset.n);draw();};g.onclick=f;g.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f();}};});}
    bind(".dl",function(n){D.dial=n;});
    bind(".sk",function(n){if(D.lead==="red"){if(D.blk===n)D.blk=null;D.red=n;D.lead="blk";}else{if(D.red===n)D.red=null;D.blk=n;D.lead="red";}});}
  function guard(fn){return function(){if(D.on){stop();return;}fn();draw();};}
  $("cPar").onclick=guard(function(){D.con="par";});$("cSer").onclick=guard(function(){D.con="ser";});
  $("lRed").onclick=guard(function(){D.lead="red";});$("lBlk").onclick=guard(function(){D.lead="blk";});
  $("outBtn").onclick=function(){
    if(D.on){D.on=false;D.res=null;$("mmfb").textContent="";draw();return;}
    var r=evalMM();if(r.pre){fb($("mmfb"),"warn",r.msg);return;}
    D.res=r;D.on=true;var msg=r.msg,cls=r.cls,t=TASK[S.mm];
    if(r.ok&&S.mm<3){
      if(D.dial===t.dial&&D.red===t.red&&D.con===t.con){msg+=" Auftrag erfüllt. Schalte OUTPUT aus.";$("mmN").hidden=false;}
      else if(S.mm===1&&D.dial==="mA"){cls="warn";msg="Der Wert stimmt, aber du hast Regel 3 verletzt: Bei unbekannter Stromstärke beginnt man im größten Bereich. Miss im 10-A-Bereich.";}
      else{cls="warn";msg+=" Saubere Messung, aber nicht die Größe aus dem Auftrag.";}}
    fb($("mmfb"),cls,msg);draw();};
  $("mmN").onclick=function(){S.mm++;save();D.on=false;D.res=null;D.dial="OFF";D.red=D.blk=D.con=null;D.lead="red";this.hidden=true;$("mmfb").textContent="";draw();};
  draw();},
function(){return S.mm>=3;});

/* 16 Versuch */
page("versuch","ex","Versuch: Messen an der Lampe",
'<div class="cols"><div class="col"><div class="card"><h3>Aufbau und Durchführung</h3><ol><li>Baut den Stromkreis: Netzgerät, Schalter, Lampe <b>12 V / 100 mA</b>.</li><li>OUTPUT ist aus. Stellt mit VOLTAGE <span class="U">12,0 V</span> ein. Die Strombegrenzung stellt eure Lehrkraft ein.</li><li>Aufbau kontrollieren lassen, dann OUTPUT ein.</li><li>Messt die <span class="U">Spannung an der Lampe</span>.</li><li>OUTPUT aus. Messt die <span class="I">Stromstärke an Stelle A</span>. Beginnt im 10-A-Bereich.</li><li>Wiederholt die Messung an <span class="I">Stelle B</span>.</li></ol></div>'+
'<div class="card"><svg viewBox="0 0 350 220" id="vC" role="img" aria-label="Schaltplan mit den Messstellen A und B" style="max-height:230px;margin:0 auto"></svg></div></div>'+
'<div class="col"><div class="card"><h3>Messprotokoll</h3><table><tr><td><label for="vU0">Spannung am Netzgerät</label></td><td><input id="vU0" type="text" inputmode="decimal"> V</td></tr><tr><td><label for="vUL" class="U">Spannung an der Lampe</label></td><td><input id="vUL" type="text" inputmode="decimal"> V</td></tr><tr><td><label for="vIA" class="I">Stromstärke an Stelle A</label></td><td><input id="vIA" type="text" inputmode="decimal"> mA</td></tr><tr><td><label for="vIB" class="I">Stromstärke an Stelle B</label></td><td><input id="vIB" type="text" inputmode="decimal"> mA</td></tr></table>'+
'<div class="row"><button class="check" id="vEval">Auswerten</button></div><div class="fb" id="vfb"></div></div>'+
'<div class="card" id="vq" hidden><label for="vQ"><b>Wie viel <span class="Q">Ladung</span> fließt bei eurer Stromstärke in 60 s durch die Lampe?</b></label><div class="row"><input id="vQ" type="text" inputmode="decimal"><span>C</span><button class="check" id="vQc">Prüfen</button></div><div class="fb" id="vqfb"></div></div></div></div>',
function(){
  $("vC").innerHTML=sym("source",40,120,90)+sym("lamp",260,120,90,{lit:true})+P("M40 90V50H260V90")+P("M40 150V190H260V150")+'<circle cx="150" cy="50" r="8" fill="var(--i)"/><text x="150" y="36" text-anchor="middle" font-size="18" font-family="Share Tech Mono, monospace" fill="var(--i)">A</text><circle cx="150" cy="190" r="8" fill="var(--i)"/><text x="150" y="214" text-anchor="middle" font-size="18" font-family="Share Tech Mono, monospace" fill="var(--i)">B</text><text class="sch-t" x="62" y="125" fill="var(--u)">12 V</text><text class="sch-t" x="282" y="114">12 V</text><text class="sch-t" x="282" y="132">100 mA</text>';
  ["vU0","vUL","vIA","vIB"].forEach(function(id){$(id).value=S.v[id]||"";$(id).oninput=function(){S.v[id]=this.value;save();};});
  $("vEval").onclick=function(){var U0=num(S.v.vU0),UL=num(S.v.vUL),IA=num(S.v.vIA),IB=num(S.v.vIB),f=$("vfb");
    if(U0==null||UL==null||IA==null||IB==null){fb(f,"warn","Tragt erst alle vier Messwerte ein.");return;}
    if(IA>0&&IA<2&&IB<2){fb(f,"warn","Eure Stromstärken sehen nach Ampere aus. Tragt sie in Milliampere ein: 0,10 A = 100 mA.");return;}
    var same=Math.abs(IA-IB)<=Math.max(5,IA*.05),txt;
    if(same){txt="Die Stromstärke ist vor und hinter der Lampe gleich ("+fmt(IA,0)+" mA und "+fmt(IB,0)+" mA). Strom wird nicht verbraucht: Die Lampe wandelt Energie um, die Ladung fließt vollständig weiter.";
      if(S.q.tip!=null)txt+=S.q.tip===1?" Tom hatte recht, und du auch.":" Tom hatte recht. Die Messung entscheidet.";}
    else txt="Eure Werte an A und B unterscheiden sich deutlich ("+fmt(IA,0)+" mA und "+fmt(IB,0)+" mA). Prüft Messbereich und Buchsen und messt noch einmal.";
    if(Math.abs(UL-U0)>1)txt+=" Auffällig: Die Spannung an der Lampe weicht um mehr als 1 V vom Netzgerät ab. Kontrolliert die Anschlüsse.";
    if(same&&(IA<70||IA>130))txt+=" Laut Aufdruck sollten bei 12 V etwa 100 mA fließen. Stimmt eure Spannung, und ist es die richtige Lampe?";
    fb(f,same?"ok":"no",txt);S.vOk=same;save();$("vq").hidden=!same;};
  $("vQc").onclick=function(){var x=num($("vQ").value),IA=num(S.v.vIA);if(x==null||IA==null){fb($("vqfb"),"warn","Gib eine Zahl ein.");return;}var Q=IA/1000*60;
    if(Math.abs(x-Q)<=Math.max(.1,Q*.03)){S.vqOk=true;save();fb($("vqfb"),"ok","Richtig: Q = I · t = "+fmt(IA/1000,3)+" A · 60 s = "+fmt(Q,1)+" C.");}
    else fb($("vqfb"),"no","Noch nicht. Rechne erst in Ampere um, dann Q = I · t.");};
  $("vq").hidden=!S.vOk;},
function(){return S.vOk;});

/* 17 Abschluss */
page("abschluss","ch","Auflösung und Exit-Ticket",
'<div class="cols"><div class="col"><div class="card"><h3>Zurück zur Powerbank</h3><p class="sm" id="pbyou"></p><div id="q-mah"></div><div id="pbSol" hidden><p class="sm">1 mAh = 1 mA · 1 h. <span class="I">Stromstärke</span> mal Zeit ergibt <span class="Q">Ladung</span>: Q = I · t. Die Powerbank speichert 10 000 mAh = 10 A · 3600 s = <span class="Q">36 000 C</span>.</p>'+
'<label for="e2"><b>Ein Akku mit 2000 mAh wird mit 0,5 A geladen. Wie lange dauert das?</b></label><div class="row"><input id="e2" type="text" inputmode="decimal"><span>h</span><button class="check" id="e2c">Prüfen</button></div><div class="fb" id="e2f"></div></div></div>'+
'<div class="card"><div class="row"><span class="big" id="score">0/4</span><div><b id="scoreT"></b><p class="sm muted">Zeig diesen Stand deiner Lehrkraft.</p></div></div><div class="row"><button class="small" id="reset">Alles zurücksetzen</button></div></div></div>'+
'<div class="col"><div class="card" id="exit" style="gap:12px"><h3>Exit-Ticket</h3></div></div></div>',
function(){
  quiz($("q-mah"),"mah","Jetzt kannst du es selbst sagen: Was gibt die Einheit mAh an?",["eine Stromstärke","eine Ladung","eine Spannung","eine Zeit"],1,"Milliampere mal Stunde ist Stromstärke mal Zeit, also eine Ladung.");
  function sol(){$("pbSol").hidden=S.q.mah!==1;}
  $("q-mah").addEventListener("click",function(){setTimeout(sol,0);});sol();
  if(S.ex.e2)fb($("e2f"),"ok","Gelöst: t = Q / I = 2000 mAh / 500 mA = 4 h.");
  $("e2c").onclick=function(){var x=num($("e2").value);if(x==null){fb($("e2f"),"warn","Gib eine Zahl ein.");return;}
    if(Math.abs(x-4)<=.05){S.ex.e2=true;save();fb($("e2f"),"ok","Richtig: t = Q / I = 2000 mAh / 500 mA = 4 h.");}else fb($("e2f"),"no","Noch nicht. Rechne 0,5 A in mA um und teile.");};
  [["x1","Wie wird ein Strommesser angeschlossen?",["parallel zum Bauteil","in Reihe mit dem Bauteil","an beide Pole der Quelle"],1,"Der ganze Strom muss durch das Messgerät fließen."],
   ["x2","Was beschreibt die Spannung?",["die Menge der Ladung","den Antrieb des Stroms","das Tempo der Elektronen"],1,"Ohne Spannung kein Strom."],
   ["x3","Die Stromstärke hinter der Lampe ist …",["kleiner als davor","gleich groß","größer als davor"],1,"Im unverzweigten Stromkreis ist sie überall gleich."],
   ["x4","In 2 s fließen 3 C. Wie groß ist I?",["6 A","1,5 A","0,67 A"],1,"I = Q / t = 3 C / 2 s = 1,5 A."]
  ].forEach(function(x){var d=document.createElement("div");$("exit").appendChild(d);quiz(d,x[0],x[1],x[2],x[3],x[4]);});
  $("reset").onclick=function(){if(this.dataset.arm){try{localStorage.removeItem(KEY);}catch(e){}location.hash="#/k1/powerbank";location.reload();}else{this.dataset.arm="1";this.textContent="Wirklich alles löschen? Noch einmal tippen";}};},
function(){return S.q.mah===1&&S.q.x1===1&&S.q.x2===1&&S.q.x3===1&&S.q.x4===1;});

/* Stand auf der Abschlussseite */
function refresh(){
  var x=["x1","x2","x3","x4"].filter(function(k){return S.q[k]===1;}).length,ch=PAGES.filter(function(p){return p.type!=="in";}),dn=ch.filter(function(p){return p.done();}).length;
  if($("score")){$("score").textContent=x+"/4";$("scoreT").textContent="Exit-Ticket · "+dn+" von "+ch.length+" Übungen abgeschlossen";}
  if($("pbyou"))$("pbyou").textContent=S.verm.trim()?"Deine Vermutung vom Anfang: „"+S.verm.trim()+"“":"Am Anfang hast du keine Vermutung notiert.";
}
SW.CHAPTERS=SW.CHAPTERS||{};
SW.CHAPTERS.k1={id:"k1",nr:1,title:"Was fließt da?",sub:"Stromkreis, Stromstärke, Spannung",pages:PAGES,S:S,save:save,refresh:refresh};
})();
