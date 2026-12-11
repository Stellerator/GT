/* ============================================================
   FRAG MICH AB · Mini-Spiel quer durch den KA-Stoff
   #/ka2/quiz   3 Runden zu je 5 Fragen, jede Runde etwas schwerer.
   Fragetypen: Auswahlfragen, richtig/falsch, Schaltzeichen, Q = I · t,
   Messgeräte einbauen, Spannungs- und Strom-Detektiv (je ein Wert).
   Jede richtige Antwort bringt Punkte (Runde 1: 1, Runde 2: 2, Runde 3: 3).
   ============================================================ */
(function(){
"use strict";
var $=SW.$,num=SW.num,fb=SW.fb,icon=SW.icon,esc=SW.esc,sym=SW.sym,SCH=SW.SCH,fx=SCH.fx,pick=SCH.pick;

function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* Auswahlfragen: [Frage, richtige Antwort, falsche Antworten, Erklärung, Bereich] */
var MC=[
 ["Was gibt die Stromstärke I an?","wie viel Ladung pro Sekunde durch den Leiter fließt",["wie stark die Quelle antreibt","wie schnell sich die Elektronen bewegen","wie viel Ladung die Lampe verbraucht"],"I = Q / t: Ladung pro Zeit.","strom"],
 ["In welcher Einheit misst man die Stromstärke?","Ampere (A)",["Volt (V)","Coulomb (C)","Sekunde (s)"],"Stromstärke in Ampere, Spannung in Volt, Ladung in Coulomb.","strom"],
 ["In welcher Einheit misst man die Spannung?","Volt (V)",["Ampere (A)","Coulomb (C)","Milliamperestunden (mAh)"],"Spannung in Volt.","spannung"],
 ["In welcher Einheit misst man die Ladung?","Coulomb (C)",["Volt (V)","Ampere (A)","Watt (W)"],"1 C = 1 A · 1 s.","ladung"],
 ["Reihenschaltung: Wie groß ist die Stromstärke an den verschiedenen Stellen?","überall gleich groß",["vor der ersten Lampe am größten","hinter jeder Lampe etwas kleiner","an der Quelle null"],"Im unverzweigten Stromkreis geht keine Ladung verloren. Die Stromstärke ist überall gleich.","strom"],
 ["An einem Knoten teilt sich der Strom auf. Was gilt?","Summe hinein = Summe heraus",["heraus fließt weniger als hinein","heraus fließt mehr als hinein","jeder Zweig bekommt genau gleich viel"],"Was in den Knoten hineinfließt, fließt auch wieder heraus.","strom"],
 ["Parallelschaltung: Was ist bei allen Zweigen gleich groß?","die Spannung",["die Stromstärke","die Ladung pro Sekunde","gar nichts"],"Alle Zweige hängen zwischen denselben zwei Leitungen. Darum ist die Spannung gleich.","spannung"],
 ["Reihenschaltung: Wie ergibt sich die Spannung der Quelle aus den Teilspannungen?","als Summe der Teilspannungen",["sie ist gleich jeder Teilspannung","als Differenz der Teilspannungen","sie hat nichts damit zu tun"],"Die Teilspannungen addieren sich zur Gesamtspannung.","spannung"],
 ["Wie groß ist die Spannung zwischen zwei Punkten derselben Leitung (gleiche Markerfarbe)?","0 V",["so groß wie die Quellenspannung","halb so groß wie die Quellenspannung","das kann man nicht sagen"],"Gleiche Farbe heißt gleiches Potenzial. Ohne Bauteil dazwischen gibt es keinen Spannungssprung.","spannung"],
 ["Was beschreibt die Spannung anschaulich?","den Antrieb für die Ladungen zwischen zwei Punkten",["die Menge der Ladung im Draht","die Geschwindigkeit der Elektronen","die Ladung pro Sekunde"],"Spannung ist der Antrieb (Potenzialunterschied) zwischen zwei Punkten.","spannung"],
 ["Wie baut man einen Strommesser ein?","in Reihe: Leitung auftrennen und Messgerät dazwischen",["parallel zum Bauteil","direkt an + und − der Quelle","egal, Hauptsache er ist im Stromkreis"],"Der Strom muss durch das Messgerät fließen. Darum in Reihe.","messen"],
 ["Wie baut man einen Spannungsmesser ein?","parallel: an die zwei Punkte klemmen, zwischen denen man misst",["in Reihe mit dem Bauteil","nur direkt an die Quelle","egal, beides geht"],"Spannung herrscht zwischen zwei Punkten. Darum parallel.","messen"],
 ["Ein Strommesser wird parallel zu einer Lampe geschaltet. Was passiert?","Kurzschluss: fast der ganze Strom fließt durch das Messgerät",["Er misst die Spannung der Lampe","Die Lampe leuchtet heller","Gar nichts, er zeigt 0 A"],"Ein Strommesser hat fast keinen Widerstand. Parallel geschaltet überbrückt er die Lampe.","messen"],
 ["Ein Spannungsmesser wird in Reihe mit einer Lampe geschaltet. Was passiert?","Die Lampe leuchtet nicht, das Messgerät zeigt etwa die Quellenspannung",["Er misst den Strom durch die Lampe","Die Lampe leuchtet heller","Das Messgerät brennt durch"],"Ein Spannungsmesser lässt fast keinen Strom durch. In Reihe unterbricht er den Stromkreis.","messen"],
 ["Was gibt „mAh“ auf einem Akku an?","eine Ladung",["eine Stromstärke","eine Spannung","eine Zeit"],"Milliampere mal Stunde ist Stromstärke mal Zeit, also eine Ladung.","ladung"]
];
var SYMS=[["source","Spannungsquelle"],["lamp","Lampe"],["swOpen","Schalter (offen)"],["res","Widerstand"],["A","Strommesser"],["V","Spannungsmesser"]];
var ROUND=["Warm-up","Profi","Detektiv"];
var TYPES=["mc","tf","sym","calc","mess","detU","detI"];

/* ---------- Fragen erzeugen ---------- */
function qMC(){var m=pick(MC);var o=shuffle([m[1]].concat(m[2]));return {k:"mc",area:m[4],q:m[0],opts:o,ok:o.indexOf(m[1]),why:m[3]};}
function qTF(){var d=pick(SW.KA2.TF);return {k:"mc",area:"ladung",q:"Richtig oder falsch? „"+d[0]+"“",opts:["richtig","falsch"],ok:d[1]?0:1,why:d[2]};}
function qSym(){var s=shuffle(SYMS).slice(0,4),c=s[0];
  if(Math.random()<.5){var o=shuffle(s);return {k:"mc",area:"k1",q:"Welches Bauteil hat dieses Schaltzeichen?",pic:'<svg viewBox="-40 -26 80 52" width="200">'+sym(c[0],0,0,0)+'</svg>',opts:o.map(function(x){return x[1];}),ok:o.indexOf(c),why:"Das ist das Schaltzeichen für: "+c[1]+"."};}
  var o2=shuffle(s);return {k:"mc",area:"k1",q:"Tippe das Schaltzeichen für: "+c[1],symOpts:true,opts:o2.map(function(x){return '<svg viewBox="-34 -22 68 44" width="96">'+sym(x[0],0,0,0)+'</svg>';}),ok:o2.indexOf(c),why:"Richtig ist das Zeichen für "+c[1]+"."};}
function qCalc(){var g=SW.KA2.genL();return {k:"num",area:"ladung",q:g.txt,ans:g.ans,unit:g.unit,why:g.sol+"."};}
function qMess(lv){
  var ts=SCH.T.filter(function(t){return t.level<=lv;}),t=pick(ts),L=pick(t.parts.filter(function(p){return p.t==="lamp";})),I=Math.random()<.5;
  var right=I?"Strommesser in Reihe mit "+L.id:"Spannungsmesser parallel zu "+L.id;
  var o=shuffle(["Strommesser in Reihe mit "+L.id,"Strommesser parallel zu "+L.id,"Spannungsmesser in Reihe mit "+L.id,"Spannungsmesser parallel zu "+L.id]);
  return {k:"mc",area:"messen",q:"Du willst "+(I?"die Stromstärke durch ":"die Spannung an ")+L.id+" messen. Wie baust du das Messgerät ein?",
    pic:SCH.draw(t,{names:true,lit:true}),opts:o,ok:o.indexOf(right),
    why:I?"Der Strom muss durch das Messgerät fließen: in Reihe, im selben Leitungsstück wie "+L.id+".":"Die Spannung liegt zwischen den beiden Anschlüssen von "+L.id+": parallel."};}
function one(x){/* genau eine Größe ist gesucht, der Rest ist gegeben */
  var a=pick(x.ask);x.given=x.given.concat(x.ask.filter(function(n){return n!==a;}));x.ask=[a];return x;}
function qDetU(lv){var x=one(SCH.genU(lv)),val={};x.given.forEach(function(n){val[n]=fx(x.q[n])+" V";});val[x.ask[0]]="?";
  return {k:"num",area:"spannung",q:"Spannungs-Detektiv: Wie groß ist "+x.ask[0]+"?",pic:SCH.draw(x.t,{labels:"U",val:val}),ans:x.q[x.ask[0]],unit:"V",label:x.ask[0],
    why:"Färbe die Leitungen in Gedanken: Teilspannungen in Reihe addieren sich, parallele Bauteile haben dieselbe Spannung. "+x.ask[0]+" = "+fx(x.q[x.ask[0]])+" V."};}
function qDetI(lv){var x=one(SCH.genI(lv)),t=x.t,val={},k={},flow={},imax=0;
  t.il.forEach(function(l){if(x.given.indexOf(l.n)>=0){val[l.n]=fx(x.q[l.n])+" A";k[l.br]=x.v.br[l.br];}});val[x.ask[0]]="?";
  Object.keys(x.v.br).forEach(function(b){imax=Math.max(imax,x.v.br[b]);flow[b]=k[b]!=null?k[b]:"?";});
  return {k:"num",area:"strom",q:"Strom-Detektiv: Wie groß ist "+x.ask[0]+"?",pic:SCH.draw(t,{labels:"I",val:val,flow:flow,imax:imax}),ans:x.q[x.ask[0]],unit:"A",label:x.ask[0],
    why:"Was in einen Knoten hineinfließt, fließt wieder heraus. Im unverzweigten Stück ist die Stromstärke überall gleich. "+x.ask[0]+" = "+fx(x.q[x.ask[0]])+" A."};}
function make(type,lv){return type==="mc"?qMC():type==="tf"?qTF():type==="sym"?qSym():type==="calc"?qCalc():type==="mess"?qMess(lv):type==="detU"?qDetU(lv):qDetI(lv);}
function newRound(lv){
  /* 5 verschiedene Fragetypen; Detektiv-Fragen kommen in jeder Runde vor */
  var rest=shuffle(["mc","tf","sym","calc","mess"]).slice(0,3),types=shuffle(rest.concat(["detU","detI"]));
  var used={};return types.map(function(ty){var q,g=0;do{q=make(ty,lv);}while(used[q.q]&&g++<10);used[q.q]=1;return q;});
}

/* ---------- Spiel ---------- */
function game(el){
  var r,qs,pos,right,pts,total,totalPts,answered,res,streak;
  function start(){r=0;total=0;totalPts=0;streak=0;beginRound();}
  function beginRound(){qs=newRound(r+1);pos=0;right=0;pts=0;answered=false;res=null;draw();}
  function dots(){return '<div class="qzdots">'+qs.map(function(q,i){return '<i class="'+(i<pos||(i===pos&&answered)?(q.won?"ok":"no"):i===pos?"cur":"")+'"></i>';}).join("")+'</div>';}
  function draw(){
    var h=SW.KA2.head("Frag mich ab","Ein Mini-Spiel quer durch den Stoff der Klassenarbeit: 3 Runden, je 5 Fragen. Jede richtige Antwort bringt Punkte.","#/ka2")+'<div class="qz">';
    if(r>=3){var st=total>=13?3:total>=10?2:total>=6?1:0;
      h+='<div class="card qzend"><p class="eyebrow">Spiel beendet</p><div class="qzstars">'+[0,1,2].map(function(i){return '<span class="'+(i<st?"on":"")+'">★</span>';}).join("")+'</div>'+
        '<p class="big">'+total+' von 15 richtig</p><p class="qzwin">'+icon("blitz",24)+'<b>+'+totalPts+'</b> Punkte gewonnen</p>'+
        '<p>'+(st===3?"Spitze! Du bist bereit für die Klassenarbeit.":st===2?"Gut! Schau dir die Erklärungen zu den Fehlern noch einmal an.":"Übe die Bereiche, in denen es noch hakt, in den Übungen. Dann gleich nochmal!")+'</p>'+
        '<div class="row"><button class="check" id="qagain">Nochmal spielen</button><a class="cta cta-ch" href="#/ka2">Zur Übersicht</a></div></div></div>';
      el.innerHTML=h;$("qagain").onclick=start;return;}
    if(pos>=qs.length){
      h+='<div class="card qzend"><p class="eyebrow">Runde '+(r+1)+' · '+ROUND[r]+' geschafft</p><p class="big">'+right+' von 5 richtig</p><p class="qzwin">'+icon("blitz",24)+'<b>+'+pts+'</b> Punkte</p>'+
        '<p>'+(r<2?"Nächste Runde: "+ROUND[r+1]+". Die Fragen werden schwerer, dafür gibt es "+(r+2)+" Punkte pro richtiger Antwort.":"Das war die letzte Runde.")+'</p>'+
        '<div class="row"><button class="check" id="qnext">'+(r<2?"Runde "+(r+2)+" starten":"Ergebnis ansehen")+'</button></div></div></div>';
      el.innerHTML=h;$("qnext").onclick=function(){total+=right;totalPts+=pts;r++;if(r<3)beginRound();else draw();};return;}
    var q=qs[pos];
    h+='<div class="qzhead"><span class="pill qzr">Runde '+(r+1)+' · '+ROUND[r]+'</span>'+dots()+'<span class="pill">'+icon("blitz",16)+' '+(r+1)+' pro Frage</span>'+(streak>=2?'<span class="pill qzstreak">'+streak+'× in Folge</span>':'')+'</div>'+
      '<div class="card qzcard"><p class="qzq">'+esc(q.q)+'</p>'+(q.pic?'<div class="qzpic">'+q.pic+'</div>':'');
    if(q.k==="mc")h+='<div class="qzopts'+(q.symOpts?" sym":"")+(q.opts.length===2?" two":"")+'">'+q.opts.map(function(o,i){
        var c=answered?(i===q.ok?" right":i===res?" wrong":""):"";return '<button class="qzopt'+c+'" data-i="'+i+'"'+(answered?" disabled":"")+'>'+(q.symOpts?o:esc(o))+'</button>';}).join("")+'</div>';
    else h+='<div class="row qznum">'+(q.label?'<span class="'+(q.unit==="A"?"I":"U")+'">'+q.label+' =</span>':'')+'<input type="text" id="qin" inputmode="decimal" autocomplete="off"'+(answered?' disabled value="'+esc(String(res))+'"':'')+'><span>'+q.unit+'</span>'+(answered?'':'<button class="check" id="qchk">Prüfen</button>')+'</div>';
    h+='<div class="fb" id="qfb"></div>'+(answered?'<div class="row"><button class="primary" id="qgo">'+(pos<4?"Nächste Frage":"Runde auswerten")+'</button></div>':'')+'</div></div>';
    el.innerHTML=h;
    if(answered){fb($("qfb"),q.won?"ok":"no",(q.won?"Richtig! +"+(r+1)+(r===0?" Punkt. ":" Punkte. "):"Leider nicht. ")+q.why);$("qgo").onclick=function(){pos++;answered=false;res=null;draw();};$("qgo").focus();return;}
    if(q.k==="mc")el.querySelectorAll(".qzopt").forEach(function(b){b.onclick=function(){finish(q,+b.dataset.i===q.ok,+b.dataset.i);};});
    else{var go=function(){var x=num($("qin").value);if(x==null){fb($("qfb"),"warn","Gib eine Zahl ein.");return;}
        finish(q,Math.abs(x-q.ans)<=Math.max(.011,Math.abs(q.ans)*.01),$("qin").value);};
      $("qchk").onclick=go;$("qin").onkeydown=function(e){if(e.key==="Enter")go();};$("qin").focus();}
  }
  function finish(q,ok,val){if(q.done)return;q.done=true;q.won=ok;answered=true;res=val;
    if(ok){right++;pts+=r+1;streak++;SW.PUNKTE.add(q.area,r+1,null,true);}else{streak=0;SW.PUNKTE.miss();}
    draw();}
  start();
}
SW.KA2.quiz=game;
})();
