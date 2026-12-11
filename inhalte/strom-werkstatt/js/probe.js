/* ============================================================
   PROBEARBEIT · A4-Blatt im Stil der Klassenarbeit, mit Lösungsblatt.
   Zahlen und Schaltungen wechseln mit „Neue Aufgaben“.
   ============================================================ */
(function(){
"use strict";
var $=SW.$,icon=SW.icon,SCH=SW.SCH,fx=SCH.fx,rnd=SCH.rnd,pick=SCH.pick;
var KA=(SW.CONFIG&&SW.CONFIG.ka2)||{titel:"Klassenarbeit 2"};
var P=null,showSol=false;

function tpl(id){return SCH.T.filter(function(t){return t.id===id;})[0];}
function partBr(t,p){var r={};t.segs.forEach(function(s){if(!s.br)return;[s.pts[0],s.pts[s.pts.length-1]].forEach(function(q){if(Math.abs(q[1]-p.y)<1&&Math.abs(Math.abs(q[0]-p.x)-30)<1)r[s.br]=1;});});return Object.keys(r);}
function gen(){
  var I=rnd(2,8,.5),min=pick([2,3,4,5]),mah=pick([2400,3000,4000,4500,5000]),la=pick([1,1.5,2,2.5]);
  var ti=tpl(pick(["verschachtelt","gemischtA"])),iq=SCH.make(ti,"I");
  var tu=tpl(pick(["gemischtA","gemischtC","verschachtelt"]));var uq=SCH.make(tu,"U");while(tu===ti&&uq.t.id==="verschachtelt"&&iq.t.id==="verschachtelt"){tu=tpl("gemischtC");uq=SCH.make(tu,"U");}
  var tm=tpl(pick(["parallel","gemischtC","gemischtA"])),lamps=tm.parts.filter(function(p){return p.t==="lamp";});
  var la1=pick(lamps),lv=pick(lamps.filter(function(p){return p!==la1;}));
  return {I:I,min:min,Q:+(I*min*60).toFixed(1),mah:mah,la:la,h:+(mah/1000/la).toFixed(2),iq:iq,uq:uq,tm:tm,mA:la1,mV:lv};
}
function lines(n){var h='<div class="plines">';for(var i=0;i<n;i++)h+='<i></i>';return h+'</div>';}
function aufg(nr,pts,txt,body){return '<section class="pa"><div class="pahead"><b>Aufgabe '+nr+'</b><span class="papts">___ / '+pts+' P</span></div><div class="patxt">'+txt+'</div>'+(body||"")+'</section>';}
function vals(q,list,unit){var v={};list.forEach(function(n){v[n]=fx(q.q[n])+" "+unit;});return v;}
function meterDraw(t,la,lv){
  var b=partBr(t,la)[0],seg=t.segs.filter(function(s){return s.br===b;})[0],m=SCH.mid(seg.pts);
  var h='<circle cx="'+m[0]+'" cy="'+m[1]+'" r="15" fill="var(--surface)" stroke="var(--i)" stroke-width="3"/><text x="'+m[0]+'" y="'+(m[1]+6)+'" text-anchor="middle" font-size="17" font-family="Share Tech Mono, monospace" fill="var(--i)">A</text>';
  var ys=t.parts.filter(function(q){return q.t==="lamp";}).map(function(q){return q.y;}),sy=t.parts[0].y,y=lv.y===Math.min.apply(null,ys)?lv.y-44:(lv.y+60<sy?lv.y+44:lv.y-44);h+='<path d="M'+(lv.x-30)+' '+lv.y+'V'+y+'H'+(lv.x+30)+'V'+lv.y+'" fill="none" stroke="var(--u)" stroke-width="2.5"/><circle cx="'+(lv.x-30)+'" cy="'+lv.y+'" r="4" fill="var(--u)"/><circle cx="'+(lv.x+30)+'" cy="'+lv.y+'" r="4" fill="var(--u)"/><circle cx="'+lv.x+'" cy="'+y+'" r="15" fill="var(--surface)" stroke="var(--u)" stroke-width="3"/><text x="'+lv.x+'" y="'+(y+6)+'" text-anchor="middle" font-size="17" font-family="Share Tech Mono, monospace" fill="var(--u)">V</text>';
  return h;
}
function sheet(){
  var iq=P.iq,uq=P.uq,head='<header class="phd"><div><p class="eyebrow">Grundlagen der Technik · Elektrizitätslehre</p><h1>Probearbeit zur '+KA.titel+'</h1></div><div class="pname"><span>Name: ______________________</span><span>Datum: __________</span></div></header>'+
    '<p class="phint">Hilfsmittel: Taschenrechner. Schreibe Rechnungen immer mit Formel, Einsetzen und Ergebnis mit Einheit. Gesamt: 28 Punkte.</p>';
  var h=head;
  h+=aufg(1,5,'<p>a) Erkläre, was in einem Metalldraht passiert, wenn elektrischer Strom fließt. <i>(2 P)</i></p>'+lines(2)+'<p>b) Tom behauptet: „Die Lampe verbraucht Ladung. Hinter der Lampe ist die Stromstärke deshalb kleiner als davor.“ Nimm Stellung. <i>(3 P)</i></p>'+lines(3));
  h+=aufg(2,5,'<p>a) Durch einen Föhn fließt '+P.min+' Minuten lang ein Strom von '+fx(P.I)+' A. Berechne die Ladung, die durch den Föhn fließt. <i>(2 P)</i></p>'+lines(2)+
    '<p>b) Ein Handyakku hat die Aufschrift '+String(P.mah).replace(/\B(?=(\d{3})+(?!\d))/g," ")+' mAh. Er wird mit '+fx(P.la)+' A geladen. Berechne, wie lange das Laden eines leeren Akkus dauert. <i>(3 P)</i></p>'+lines(3));
  h+=aufg(3,6,'<p>Ergänze die fehlenden Stromstärken. Schreibe zu jedem Wert kurz, wie du ihn bekommen hast.</p>','<div class="pfig">'+SCH.draw(iq.t,{labels:"I",val:vals(iq,iq.given,"A"),lit:false})+'</div><div class="pgaps">'+iq.ask.map(function(n){return '<span>'+n+' = ________</span>';}).join("")+'</div>'+lines(2));
  h+=aufg(4,6,'<p>Markiere alle Leitungen gleichen Potenzials mit derselben Farbe. Ergänze dann die fehlenden Spannungen.</p>','<div class="pfig">'+SCH.draw(uq.t,{labels:"U",val:vals(uq,uq.given,"V")})+'</div><div class="pgaps">'+uq.ask.map(function(n){return '<span>'+n+' = ________</span>';}).join("")+'</div>'+lines(1));
  h+=aufg(5,6,'<p>a) Zeichne in die Schaltung einen Strommesser ein, mit dem man die Stromstärke durch <b>'+P.mA.id+'</b> messen kann. <i>(2 P)</i><br>b) Zeichne einen Spannungsmesser ein, mit dem man die Spannung an <b>'+P.mV.id+'</b> messen kann. <i>(2 P)</i></p>','<div class="pfig">'+SCH.draw(P.tm,{names:true})+'</div><p>c) Erkläre, warum man einen Strommesser niemals parallel zu einer Lampe schalten darf. <i>(2 P)</i></p>'+lines(2));
  return '<div class="a4" id="probeSheet">'+h+'</div>';
}
function solution(){
  var iq=P.iq,uq=P.uq;
  var h='<header class="phd"><div><p class="eyebrow">Lösungen</p><h1>Probearbeit zur '+KA.titel+'</h1></div></header>';
  h+='<section class="pa"><b>Aufgabe 1</b><p>a) Im Metall gibt es frei bewegliche Elektronen. Die Spannungsquelle treibt sie an, sie bewegen sich gerichtet vom Minuspol zum Pluspol. Strom ist bewegte Ladung.</p><p>b) Tom hat nicht recht. Ladung geht im Stromkreis nicht verloren: Alle Elektronen, die in die Lampe hineinfließen, kommen auch wieder heraus. Die Lampe wandelt nur Energie um. Die Stromstärke ist vor und hinter der Lampe gleich groß.</p></section>';
  h+='<section class="pa"><b>Aufgabe 2</b><p>a) t = '+P.min+' min = '+(P.min*60)+' s; Q = I · t = '+fx(P.I)+' A · '+(P.min*60)+' s = <b>'+fx(P.Q)+' C</b></p><p>b) I = '+fx(P.la)+' A = '+(P.la*1000)+' mA; t = Q / I = '+P.mah+' mAh / '+(P.la*1000)+' mA = <b>'+fx(P.h)+' h</b></p></section>';
  h+='<section class="pa"><b>Aufgabe 3</b><div class="pfig small">'+SCH.draw(iq.t,{labels:"I",val:vals(iq,iq.given.concat(iq.ask),"A")})+'</div><p>'+iq.ask.map(function(n){return n+' = <b>'+fx(iq.q[n])+' A</b>';}).join(" · ")+'</p><p class="sm">Im unverzweigten Stück ist I überall gleich. An jedem Knoten: Summe hinein = Summe heraus.</p></section>';
  var cols={},MK=["#e5383b","#2f6fe4","#1f9d55","#e8b10c"],nets={},k=0;uq.t.segs.forEach(function(s,i){if(!(s.net in nets))nets[s.net]=MK[k++];cols[i]=nets[s.net];});
  h+='<section class="pa"><b>Aufgabe 4</b><div class="pfig small">'+SCH.draw(uq.t,{labels:"U",colors:cols,val:vals(uq,uq.given.concat(uq.ask),"V")})+'</div><p>'+uq.ask.map(function(n){return n+' = <b>'+fx(uq.q[n])+' V</b>';}).join(" · ")+'</p><p class="sm">Bauteile zwischen denselben zwei Farben haben dieselbe Spannung. Über mehrere Farbsprünge addieren sich die Spannungen.</p></section>';
  h+='<section class="pa"><b>Aufgabe 5</b><div class="pfig small">'+SCH.draw(P.tm,{names:true,extra:meterDraw(P.tm,P.mA,P.mV)})+'</div><p>a) Strommesser in Reihe in den Zweig von '+P.mA.id+' (jede Stelle in diesem unverzweigten Stück ist richtig). b) Spannungsmesser parallel zu '+P.mV.id+'.</p><p>c) Ein Strommesser hat fast keinen Widerstand. Parallel zur Lampe fließt der Strom an der Lampe vorbei durch das Messgerät: Kurzschluss, die Sicherung im Messgerät brennt durch.</p></section>';
  return '<div class="a4 sol" id="probeSol">'+h+'</div>';
}
function render(el){
  if(!P)P=gen();
  el.innerHTML='<div class="probe"><div class="hefttools noprint"><a class="back" href="#/ka2">'+icon("links",18)+'Übersicht</a><span style="flex:1"></span>'+
    '<button class="small" id="pnew">Neue Aufgaben</button><button class="small'+(showSol?" sel":"")+'" id="psol">'+(showSol?"Lösungen ausblenden":"Lösungen anzeigen")+'</button><button class="small" id="pprint">'+icon("druck",18)+' Drucken / PDF</button></div>'+
    '<p class="sm muted noprint">Druck das Blatt aus oder speichere es als PDF und bearbeite es in 45 Minuten wie eine echte Klassenarbeit. Erst danach die Lösungen ansehen.</p>'+sheet()+(showSol?solution():'')+'</div>';
  $("pnew").onclick=function(){P=gen();render(el);};
  $("psol").onclick=function(){showSol=!showSol;render(el);if(showSol)setTimeout(function(){var s=$("probeSol");if(s)s.scrollIntoView({block:"start"});},30);};
  $("pprint").onclick=function(){window.print();};
}
SW.PROBE=render;
})();
