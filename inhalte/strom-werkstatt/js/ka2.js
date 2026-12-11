/* ============================================================
   ÜBEN FÜR DIE KLASSENARBEIT 2
   #/ka2            Ich-kann-Liste mit Selbsteinschätzung und Übungen
   #/ka2/ladung     Ladung: Q = I · t und „Ladung geht nicht verloren“
   #/ka2/strom      Schaltungs-Detektiv: fehlende Stromstärken
   #/ka2/spannung   Schaltungs-Detektiv: fehlende Spannungen (Marker-Methode)
   #/ka2/messen     Messgeräte richtig einzeichnen
   #/ka2/probe      Probearbeit als A4-Blatt (Drucken), mit Lösungen
   ============================================================ */
(function(){
"use strict";
var $=SW.$,num=SW.num,fb=SW.fb,icon=SW.icon,esc=SW.esc,SCH=SW.SCH,fx=SCH.fx,rnd=SCH.rnd,pick=SCH.pick;
var KA=(SW.CONFIG&&SW.CONFIG.ka2)||{titel:"Klassenarbeit 2",datum:"2026-12-15"};
var KEY="stromwerkstatt-ka2-v1";
var S=SW.store(KEY,{rate:{},ok:{ladung:0,strom:0,spannung:0,messen:0},lvl:{strom:1,spannung:1,messen:1}});
function save(){SW.keep(KEY,S);}

var ICH=[
 {id:"ladung",t:"Ich kann erklären, was elektrische Ladung ist. Ich weiß: Ladung geht im Stromkreis nicht verloren.",ue:"Ladung und Q = I · t",mh:"ladung"},
 {id:"strom",t:"Ich kann an einer gegebenen Schaltung verschiedene Stromstärken I ausrechnen, wenn ich andere Stromstärken kenne.",ue:"Schaltungs-Detektiv: Stromstärken",mh:"schaltungen"},
 {id:"spannung",t:"Ich kann an einer gegebenen Schaltung verschiedene Spannungen U ausrechnen, wenn ich andere Spannungen kenne.",ue:"Schaltungs-Detektiv: Spannungen",mh:"schaltungen"},
 {id:"messen",t:"Ich kann Spannungs- und Strommessgeräte sinnvoll in einer Schaltung einzeichnen, um gewünschte Größen zu messen. Ich weiß: Spannungsmessgeräte dürfen nicht in Reihe mit einem „Verbraucher“ geschaltet werden, Strommessgeräte nicht parallel.",ue:"Messgeräte einzeichnen",mh:"messen"}
];
var RATE=["noch unsicher","geht so","sicher"];
function stand(){var n=ICH.filter(function(i){return S.rate[i.id]===2;}).length;return "Ich-kann-Liste: "+n+" von 4 sicher";}
SW.KA2={stand:stand};

function days(){var p=KA.datum.split("-"),t=new Date(+p[0],+p[1]-1,+p[2]),n=new Date();n=new Date(n.getFullYear(),n.getMonth(),n.getDate());return Math.round((t-n)/864e5);}
function head(title,sub,back){
  return '<div class="khead">'+(back?'<a class="back" href="'+back+'">'+icon("links",18)+'Übersicht</a>':'')+'<h2>'+title+'</h2>'+(sub?'<p class="muted">'+sub+'</p>':'')+'</div>';}
function okCount(id){var n=SW.PUNKTE.by(id),G=SW.PUNKTE.GOAL,fit=n>=G;
  return '<span class="pgoal'+(fit?" fit":"")+'" title="Ziel: '+G+' Punkte">'+icon("blitz",16)+'<span class="pbar"><i style="width:'+Math.min(100,Math.round(n/G*100))+'%"></i></span>'+(fit?n+" Punkte · KA-fit":n+" / "+G+" Punkte")+'</span>';}

/* ================= Übersicht ================= */
function overview(el){
  var d=days(),cd=d<0?"":d===0?"Heute ist es so weit. Viel Erfolg!":d===1?"Morgen ist es so weit.":"Noch "+d+" Tage bis zur "+KA.titel+".";
  var p=KA.datum.split("-");
  var h='<div class="ka"><div class="kahero"><div><p class="eyebrow">'+KA.titel+' · '+(+p[2])+'.'+(+p[1])+'.'+p[0]+'</p><h2>Üben für die Klassenarbeit</h2><p class="lead">'+cd+' Schätz dich bei jedem Punkt ehrlich ein und übe dort, wo du noch unsicher bist.</p></div>'+
    '<div class="kaside"><a class="kabig" href="#/merkheft">'+icon("heft",26)+'<span><b>Merkheft</b><br>alles zum Nachlesen</span></a><a class="kabig kaquiz" href="#/ka2/quiz">'+icon("blitz",26)+'<span><b>Frag mich ab</b><br>Mini-Spiel · 3 Runden</span></a><a class="kabig kaprobe" href="#/ka2/probe">'+icon("druck",26)+'<span><b>Probearbeit</b><br>A4-Blatt im KA-Stil</span></a></div></div>'+
    '<h3 class="kalisth">Ich-kann-Liste · 05 Stromkreise: Ladung, Stromstärke, Spannung</h3><div class="ichlist">';
  ICH.forEach(function(it,i){var r=S.rate[it.id];
    h+='<div class="ich'+(r===2?" sicher":"")+'"><div class="ichn">'+(r===2?icon("haken",22):(i+1))+'</div><div class="ichb"><p class="icht">'+it.t+'</p>'+
      '<div class="row ichrow"><div class="rate" role="group" aria-label="Selbsteinschätzung">'+RATE.map(function(x,k){return '<button class="small'+(r===k?" sel r"+k:"")+'" data-id="'+it.id+'" data-r="'+k+'">'+x+'</button>';}).join("")+'</div>'+
      okCount(it.id)+'</div>'+
      '<div class="row"><a class="cta cta-ch" href="#/ka2/'+it.id+'">'+icon("ch",18)+it.ue+'</a><a class="mhlink" href="#/merkheft/'+it.mh+'">'+icon("heft",16)+'im Merkheft</a></div></div></div>';});
  h+='</div></div>';
  el.innerHTML=h;
  el.querySelectorAll(".rate button").forEach(function(b){b.onclick=function(){S.rate[b.dataset.id]=+b.dataset.r;save();overview(el);};});
}

/* ================= Ladung ================= */
var TF=[
 ["Eine Lampe verbraucht Ladung. Hinter der Lampe fließt weniger Strom als davor.",false,"Die Lampe wandelt Energie um. Die Ladung fließt vollständig weiter, die Stromstärke ist vor und hinter der Lampe gleich."],
 ["Elektrischer Strom ist bewegte Ladung.",true,"In Metallen bewegen sich die Elektronen, sie tragen negative Ladung."],
 ["Die Elektronen kommen alle aus der Batterie.",false,"Die Elektronen sind schon überall im Draht. Die Quelle setzt sie nur in Bewegung."],
 ["Die Ladung, die aus der Quelle herausfließt, kommt vollständig wieder an der Quelle an.",true,"Ladung geht im Stromkreis nicht verloren."],
 ["Öffnet man den Schalter, läuft die Ladung aus dem Draht heraus.",false,"Aus einem offenen Draht läuft nichts heraus. Die Ladung bleibt im Leiter, sie bewegt sich nur nicht mehr."],
 ["Die Einheit der Ladung ist das Coulomb (C).",true,"1 C = 1 A · 1 s."],
 ["Ladung und Stromstärke sind dasselbe.",false,"Die Stromstärke gibt an, wie viel Ladung pro Sekunde fließt: I = Q / t."],
 ["Auf einem Akku gibt „mAh“ eine Ladung an.",true,"mA mal h ist Stromstärke mal Zeit, also eine Ladung."],
 ["Elektronen bewegen sich im Draht fast mit Lichtgeschwindigkeit.",false,"Sie sind sehr langsam, weniger als 1 mm pro Sekunde. Die Lampe leuchtet trotzdem sofort, weil sich alle gleichzeitig in Bewegung setzen."]
];
function genL(){
  var k=pick([0,0,1,1,2,3]),a,b,ans,unit,txt,sol;
  if(k===0){var ma=Math.random()<.5;a=ma?rnd(50,500,10):rnd(.1,2.5,.1);var mins=Math.random()<.5;b=mins?rnd(1,10,1):rnd(5,60,5);
    var IA=ma?a/1000:a,ts=mins?b*60:b;ans=+(IA*ts).toFixed(3);unit="C";
    txt="Durch eine Lampe fließt "+(mins?b+" min":b+" s")+" lang ein Strom von "+fx(a)+(ma?" mA":" A")+". Wie viel Ladung fließt in dieser Zeit durch die Lampe?";
    sol="Q = I · t = "+fx(IA)+" A · "+ts+" s = "+fx(ans)+" C"+(ma||mins?" (vorher in A und s umrechnen)":"");}
  else if(k===1){b=rnd(2,40,2);var I=rnd(.1,3,.1);a=+(I*b).toFixed(2);ans=I;unit="A";
    txt="In "+b+" s fließen "+fx(a)+" C durch einen Draht. Wie groß ist die Stromstärke?";sol="I = Q / t = "+fx(a)+" C / "+b+" s = "+fx(I)+" A";}
  else if(k===2){a=pick([1500,2000,2400,3000,3600,4000,5000,10000]);b=pick([.5,1,1.5,2,2.5]);ans=+(a/1000/b).toFixed(2);unit="h";
    txt="Ein Akku hat "+String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" mAh. Er wird mit "+fx(b)+" A geladen. Wie lange dauert das Laden, wenn er leer war?";sol="t = Q / I = "+a+" mAh / "+(b*1000)+" mA = "+fx(ans)+" h";}
  else{a=pick([500,1000,2000,2500,3000,5000]);ans=a*3.6;unit="C";
    txt="Wie viel Coulomb sind "+String(a).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" mAh?";sol=a+" mAh = "+fx(a/1000)+" A · 3600 s = "+String(ans).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" C";}
  return {k:"num",txt:txt,ans:ans,unit:unit,sol:sol};
}
function ladung(el){
  var round=[],pos=0,right=0;
  function newRound(){var tf=TF.slice().sort(function(){return Math.random()-.5;}).slice(0,3);round=[genL(),{k:"tf",d:tf[0]},genL(),{k:"tf",d:tf[1]},genL(),{k:"tf",d:tf[2]}];pos=0;right=0;draw();}
  function draw(){
    var h=head("Ladung und Q = I · t",ICH[0].t,"#/ka2")+'<div class="cols"><div class="card">';
    if(pos>=round.length){h+='<h3>Runde geschafft</h3><p class="big">'+right+' von '+round.length+'</p><p>'+(right===round.length?"Alles richtig. Stark!":"Schau dir die Erklärungen an und probier noch eine Runde.")+'</p><div class="row"><button class="primary" id="lnew">Neue Runde</button><a class="cta cta-ch" href="#/ka2">Zur Übersicht</a></div></div>';}
    else{var t=round[pos];h+='<div class="row"><span class="pill">Aufgabe '+(pos+1)+' von '+round.length+'</span><span class="pill">'+right+' richtig</span></div>';
      if(t.k==="num")h+='<p class="task">'+t.txt+'</p><div class="row"><input type="text" id="lin" inputmode="decimal" autocomplete="off"><span>'+t.unit+'</span><button class="check" id="lchk">Prüfen</button></div>';
      else h+='<p class="task">Richtig oder falsch?</p><p class="task tfq">„'+t.d[0]+'“</p><div class="row"><button id="ltrue">richtig</button><button id="lfalse">falsch</button></div>';
      h+='<div class="fb" id="lfb"></div><button class="primary" id="lnext" hidden>Weiter</button></div>';}
    h+='<div class="col"><div class="merk"><b>Merke:</b> Elektrischer Strom ist <span class="Q">bewegte Ladung</span>. Ladung geht im Stromkreis <b>nicht verloren</b>: Was aus der Quelle herausfließt, kommt wieder an.</div>'+
      '<div class="card"><div class="formula"><span class="Q">Q</span><span>=</span><span class="I">I</span><span>·</span><span>t</span></div><p class="sm">Ladung in Coulomb (C) = Stromstärke in Ampere (A) · Zeit in Sekunden (s). Umgestellt: <span class="I">I</span> = <span class="Q">Q</span> / t und t = <span class="Q">Q</span> / <span class="I">I</span>.</p><p class="sm">1 A = 1000 mA · 1 min = 60 s · 1 h = 3600 s<br>1 mAh = 1 mA · 1 h = 3,6 C</p></div></div></div>';
    el.innerHTML=h;
    if($("lnew"))$("lnew").onclick=newRound;
    function done(ok,msg){if(round[pos]._done)return;round[pos]._done=true;fb($("lfb"),ok?"ok":"no",(ok?"Richtig. ":"Leider nicht. ")+msg);if(ok){right++;S.ok.ladung=(S.ok.ladung||0)+1;save();}SW.PUNKTE[ok?"add":"miss"]("ladung",1,null,true);
      el.querySelectorAll("#lchk,#ltrue,#lfalse").forEach(function(b){b.disabled=true;});$("lnext").hidden=false;$("lnext").focus();}
    if($("lnext"))$("lnext").onclick=function(){pos++;draw();};
    if($("lchk")){var t=round[pos],tries=0;$("lin").focus();
      var go=function(){var x=num($("lin").value);if(x==null){fb($("lfb"),"warn","Gib eine Zahl ein.");return;}
        var ok=Math.abs(x-t.ans)<=Math.max(.011,Math.abs(t.ans)*.01);
        if(ok||tries>=1)done(ok,t.sol+".");else{tries++;fb($("lfb"),"no","Noch nicht. Rechne zuerst in A und s um. Du hast noch einen Versuch.");}};
      $("lchk").onclick=go;$("lin").onkeydown=function(e){if(e.key==="Enter")go();};}
    if($("ltrue")){var d=round[pos].d;$("ltrue").onclick=function(){done(d[1]===true,d[2]);};$("lfalse").onclick=function(){done(d[1]===false,d[2]);};}
  }
  newRound();
}

/* ================= Schaltungs-Detektiv ================= */
var MARK=[["rot","#e5383b"],["blau","#2f6fe4"],["grün","#1f9d55"],["gelb","#e8b10c"],["lila","#9b4dca"],["orange","#f07f13"],["türkis","#12a4a8"]];
function levelBar(id,cur){return '<div class="row lvls" role="group" aria-label="Stufe">'+[1,2,3].map(function(l){return '<button class="small'+(cur===l?" sel":"")+'" data-l="'+l+'">Stufe '+l+'</button>';}).join("")+'<span class="muted sm">'+["","Reihe oder parallel","eine Verzweigung","mehrere Verzweigungen"][cur]+'</span></div>';}
function newTask(mode,lvl){var ts=SCH.T.filter(function(t){return t.level===lvl;});return SCH.make(pick(ts),mode);}
/* Punkte für einen gelösten Fall: Stufe + 1 Bonus beim ersten Versuch; nach „Lösung zeigen“ die Hälfte */
function award(task,area,lvl,missed,helped){if(task._paid)return;task._paid=true;var p=helped?Math.ceil(lvl/2):lvl+(missed?0:1);SW.PUNKTE.add(area,p,null,!missed&&!helped);}
var mMiss=false;
function valStr(x,u){return fx(x)+" "+u;}

function spannung(el){
  var task,step,colors,sel,tries,solved,shown,miss,usedSol;
  function reset(){task=Math.random()<.75?SCH.genU(S.lvl.spannung):newTask("U",S.lvl.spannung);step=1;colors={};sel=0;tries=0;solved={};shown=false;miss=false;usedSol=false;draw();}
  function netColors(){var m={};task.t.segs.forEach(function(s,i){if(colors[i])m[s.net]=colors[i];});return m;}
  function draw(){
    var t=task.t,val={};task.given.forEach(function(n){val[n]=valStr(task.q[n],"V");});Object.keys(solved).forEach(function(n){val[n]=valStr(task.q[n],"V");});
    var h=head("Schaltungs-Detektiv: Spannungen",ICH[2].t,"#/ka2")+levelBar("sp",S.lvl.spannung)+
      '<div class="det"><div class="card detc"><div id="circ">'+SCH.draw(t,{colors:colors,labels:"U",val:val,tapSeg:step===1,bad:shown})+'</div>';
    if(step===1)h+='<p class="sm muted">Wähle eine Farbe und tippe auf die Leitungsstücke. Leitungen, die ohne Bauteil dazwischen verbunden sind, bekommen dieselbe Farbe.</p>';
    h+='</div><div class="col">';
    if(step===1){h+='<div class="card"><p><span class="stepn">1</span><b>Markiere die Leitungen</b></p><div class="row pal">'+MARK.map(function(c,i){return '<button class="mk'+(sel===i?" sel":"")+'" data-c="'+i+'" style="--mk:'+c[1]+'" aria-label="Marker '+c[0]+'"><span></span>'+c[0]+'</button>';}).join("")+'<button class="mk'+(sel===-1?" sel":"")+'" data-c="-1" style="--mk:transparent"><span></span>Radierer</button></div>'+
      '<div class="row"><button class="check" id="cchk">Prüfen</button>'+(tries>=1?'<button class="small" id="csol">Färbung zeigen</button>':'')+'</div><div class="fb" id="cfb"></div></div>'+
      '<div class="merk"><b>Merke:</b> Alle Punkte einer Leitung <b>gleicher Farbe</b> liegen auf gleichem Potenzial. Eine Spannung gibt es nur <b>zwischen zwei verschiedenen Farben</b>.</div>';}
    else{var nc=netColors(),kn={};Object.keys(val).forEach(function(n){kn[n]=val[n].replace(" V","");});
      h+='<div class="card"><p><span class="stepn">2</span><b>Spannungs-Treppe</b></p><p class="sm">Jede Farbe ist eine Stufe. Jedes Bauteil reicht von einer Farbe zur anderen. Gleiche Farben, gleiche Spannung. Wer mehrere Stufen überspringt, hat die Summe.</p>'+SCH.ladder(t,task.v.phi,nc,kn)+'</div>'+
      '<div class="card"><p><span class="stepn">3</span><b>Ergänze die fehlenden Spannungen</b></p><div class="ask">'+task.ask.map(function(n){return '<label class="askrow'+(solved[n]?" ok":"")+'"><span class="U">'+n+' =</span><input type="text" inputmode="decimal" data-n="'+n+'" autocomplete="off" '+(solved[n]?'value="'+fx(task.q[n])+'" disabled':'')+'><span>V</span></label>';}).join("")+
      '</div><div class="row"><button class="check" id="uchk">Prüfen</button><button class="small" id="unew">Neue Schaltung</button></div><div class="fb" id="ufb"></div></div>';}
    h+='</div></div>';
    el.innerHTML=h;bindLvl("spannung");
    if(step===1){
      el.querySelectorAll(".mk").forEach(function(b){b.onclick=function(){sel=+b.dataset.c;draw();};});
      el.querySelectorAll(".tapw").forEach(function(p){p.onclick=function(){var i=+p.dataset.seg;if(sel<0)delete colors[i];else colors[i]=MARK[sel][1];shown=false;draw();};});
      $("cchk").onclick=checkColors;if($("csol"))$("csol").onclick=function(){usedSol=true;var nets={},k=0;t.segs.forEach(function(s,i){if(!(s.net in nets))nets[s.net]=MARK[k++][1];colors[i]=nets[s.net];});shown=false;draw();fb($("cfb"),"ok","So ist es richtig gefärbt. Präg dir ein, wo die Bauteile die Farben trennen.");setTimeout(function(){step=2;draw();},1600);};}
    else{var go=checkU;$("uchk").onclick=go;$("unew").onclick=reset;el.querySelectorAll(".ask input").forEach(function(i){i.onkeydown=function(e){if(e.key==="Enter")go();};});}
  }
  function checkColors(){
    var t=task.t,miss=t.segs.filter(function(s,i){return !colors[i];}).length,bad={},msg="";
    if(miss){fb($("cfb"),"warn","Es sind noch "+miss+" Leitungsstücke ohne Farbe.");return;}
    var byNet={};t.segs.forEach(function(s,i){(byNet[s.net]=byNet[s.net]||{})[colors[i]]=((byNet[s.net]||{})[colors[i]]||0)+1;});
    var main={};Object.keys(byNet).forEach(function(n){var best=null;Object.keys(byNet[n]).forEach(function(c){if(!best||byNet[n][c]>byNet[n][best])best=c;});main[n]=best;});
    t.segs.forEach(function(s,i){if(colors[i]!==main[s.net])bad[i]=true;});
    var nb=Object.keys(bad).length,used={},dup=false;Object.keys(main).forEach(function(n){if(used[main[n]])dup=true;used[main[n]]=1;});
    if(!nb&&!dup){fb($("cfb"),"ok","Perfekt markiert. Jetzt kommen die Spannungen.");setTimeout(function(){step=2;draw();},900);return;}
    tries++;shown=bad;if(!miss)SW.PUNKTE.miss();miss=true;
    msg=nb?"Die rot umrandeten Stücke passen nicht: Sie hängen ohne Bauteil dazwischen an einer anders gefärbten Leitung.":"";
    if(dup)msg+=(msg?" ":"")+"Zwei Leitungen, die durch ein Bauteil getrennt sind, haben dieselbe Farbe. Nimm für jede Leitung eine eigene Farbe.";
    draw();fb($("cfb"),"no",msg);
  }
  function checkU(){
    var t=task.t,wrong=[],empty=0;
    el.querySelectorAll(".ask input:not([disabled])").forEach(function(i){var n=i.dataset.n,x=num(i.value);if(x==null){empty++;return;}
      if(Math.abs(x-task.q[n])<=.051)solved[n]=true;else wrong.push(n);});
    if(empty&&!wrong.length&&Object.keys(solved).length<task.ask.length){draw();fb($("ufb"),"warn","Trag für jede gesuchte Spannung eine Zahl ein.");return;}
    if(wrong.length&&!miss){miss=true;SW.PUNKTE.miss();}
    var all=task.ask.every(function(n){return solved[n];});
    if(all){if(!task._paid){S.ok.spannung=(S.ok.spannung||0)+1;save();}draw();fb($("ufb"),"ok","Alle Spannungen stimmen. Fall gelöst! Weiter mit einer neuen Schaltung.");award(task,"spannung",S.lvl.spannung,miss||wrong.length>0,usedSol);return;}
    draw();
    if(wrong.length){var n=wrong[0],p=t.parts.filter(function(x){return x.u===n;})[0],same=t.parts.filter(function(x){return x!==p&&x.a===p.a&&x.b===p.b;});
      var hint=same.length?n+" hängt zwischen denselben Farben wie "+same.map(function(x){return x.u;}).join(" und ")+". Dann ist die Spannung gleich groß.":"Folge in der Treppe dem Weg von der oberen Farbe von "+n+" zur unteren. Die Sprünge unterwegs addieren sich, oder du ziehst ab, was schon bekannt ist.";
      fb($("ufb"),"no",wrong.join(", ")+(wrong.length>1?" stimmen":" stimmt")+" noch nicht. Tipp: "+hint);}
  }
  function bindLvl(k){el.querySelectorAll(".lvls button").forEach(function(b){b.onclick=function(){S.lvl[k]=+b.dataset.l;save();reset();};});}
  reset();
}

function strom(el){
  var task,solved,selNode,tries,miss;
  function reset(){task=Math.random()<.75?SCH.genI(S.lvl.strom):newTask("I",S.lvl.strom);solved={};selNode=null;tries=0;miss=false;draw();}
  function known(){var k={},t=task.t;t.il.forEach(function(l){if(task.given.indexOf(l.n)>=0||solved[l.n])k[l.br]=task.v.br[l.br];});return k;}
  function lab(br){var t=task.t,ls=t.il.filter(function(l){return l.br===br;});return ls.length?ls.map(function(l){return l.n;}).join(" = "):"Teilstrom";}
  function nodePanel(){
    var t=task.t,n=t.nodes.filter(function(x){return x.id===selNode;})[0];if(!n)return '<p class="sm muted">Tippe in der Schaltung auf einen <b>Knoten</b> (schwarzer Punkt oder Verteiler) oder auf die <b>Quelle</b>. Dann siehst du, was hinein- und was herausfließt.</p>';
    var k=known(),sum=function(a){return a.reduce(function(s,b){return s+(k[b]!=null?k[b]:0);},0);},ui=n.in.filter(function(b){return k[b]==null;}),uo=n.out.filter(function(b){return k[b]==null;});
    var si=sum(n.in),so=sum(n.out),mx=Math.max(si,so,.1)*1.15;
    function bar(list,tot){var h='<div class="bal">';list.forEach(function(b){var v=k[b];h+=v!=null?'<span style="flex:'+v+'" title="'+lab(b)+'">'+lab(b)+'<br><b>'+valStr(v,"A")+'</b></span>':'<span class="q" style="flex:'+Math.max(.0001,(mx-tot)/(list.filter(function(x){return k[x]==null;}).length||1))+'">'+lab(b)+'<br><b>?</b></span>';});return h+'</div>';}
    var h='<p><b>'+n.name+'</b></p><p class="sm">Alles, was hineinfließt, fließt auch wieder heraus.</p><div class="balw"><span class="ballab">hinein</span>'+bar(n.in,si)+'</div><div class="balw"><span class="ballab">heraus</span>'+bar(n.out,so)+'</div>';
    if(n.id==="Q")h+='<p class="sm muted">An der Quelle kommt genau so viel Strom an, wie sie abgibt.</p>';
    else if(!ui.length&&!uo.length)h+='<p class="sm '+(Math.abs(si-so)<.01?"okt":"bad")+'">'+(Math.abs(si-so)<.01?"Bilanz stimmt: "+valStr(si,"A")+" hinein, "+valStr(so,"A")+" heraus.":"Bilanz stimmt nicht.")+'</p>';
    else if(ui.length+uo.length===1)h+='<p class="sm">Hier fehlt nur noch ein Wert. Den kannst du ausrechnen.</p>';
    return h;
  }
  function draw(){
    var t=task.t,val={},k=known(),flow={},imax=0;
    t.il.forEach(function(l){if(task.given.indexOf(l.n)>=0||solved[l.n])val[l.n]=valStr(task.q[l.n],"A");});
    Object.keys(task.v.br).forEach(function(b){imax=Math.max(imax,task.v.br[b]);flow[b]=k[b]!=null?k[b]:"?";});
    var h=head("Schaltungs-Detektiv: Stromstärken",ICH[1].t,"#/ka2")+levelBar("st",S.lvl.strom)+
      '<div class="det"><div class="card detc"><div id="circ">'+SCH.draw(t,{labels:"I",val:val,flow:flow,imax:imax,tapNode:true,selNode:selNode,lit:true})+'</div>'+
      '<p class="sm muted">Rot nachgezeichnet: Hier ist die Stromstärke bekannt, die Pfeile zeigen die technische Stromrichtung (+ nach −). Schwarze Leitungen: Hier fehlt die Stromstärke noch.</p></div><div class="col">'+
      '<div class="card" id="np">'+nodePanel()+'</div>'+
      '<div class="card"><p><b>Ergänze die fehlenden Stromstärken</b></p><div class="ask">'+task.ask.map(function(n){return '<label class="askrow'+(solved[n]?" ok":"")+'"><span class="I">'+n+' =</span><input type="text" inputmode="decimal" data-n="'+n+'" autocomplete="off" '+(solved[n]?'value="'+fx(task.q[n])+'" disabled':'')+'><span>A</span></label>';}).join("")+
      '</div><div class="row"><button class="check" id="ichk">Prüfen</button><button class="small" id="inew">Neue Schaltung</button></div><div class="fb" id="ifb"></div></div>'+
      '<div class="merk"><b>Merke:</b> Im unverzweigten Leitungsstück ist die <span class="I">Stromstärke</span> überall gleich. An einem Knoten gilt: Summe hinein = Summe heraus.</div></div></div>';
    el.innerHTML=h;
    el.querySelectorAll(".lvls button").forEach(function(b){b.onclick=function(){S.lvl.strom=+b.dataset.l;save();reset();};});
    el.querySelectorAll(".tapn").forEach(function(c){var f=function(){selNode=c.dataset.node;draw();};c.onclick=f;c.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f();}};});
    $("ichk").onclick=check;$("inew").onclick=reset;el.querySelectorAll(".ask input").forEach(function(i){i.onkeydown=function(e){if(e.key==="Enter")check();};});
  }
  function check(){
    var t=task.t,wrong=[],any=false;
    el.querySelectorAll(".ask input:not([disabled])").forEach(function(i){var n=i.dataset.n,x=num(i.value);if(x==null)return;any=true;
      if(Math.abs(x-task.q[n])<=.0051+1e-9)solved[n]=true;else wrong.push(n);});
    if(!any){fb($("ifb"),"warn","Trag mindestens eine Stromstärke ein.");return;}
    if(wrong.length&&!miss){miss=true;SW.PUNKTE.miss();}
    var all=task.ask.every(function(n){return solved[n];});
    if(all){if(!task._paid){S.ok.strom=(S.ok.strom||0)+1;save();}draw();fb($("ifb"),"ok","Alle Stromstärken stimmen. Fall gelöst!");award(task,"strom",S.lvl.strom,miss||wrong.length>0,false);return;}
    var n=wrong[0];if(n){var l=t.il.filter(function(x){return x.n===n;})[0],k=known(),same=t.il.filter(function(x){return x!==l&&x.br===l.br&&k[x.br]!=null;});
      var cand=t.nodes.filter(function(x){return x.in.concat(x.out).indexOf(l.br)>=0;}),unk=function(x){var a={};x.in.concat(x.out).forEach(function(b){if(k[b]==null)a[b]=1;});return Object.keys(a).length;};cand.sort(function(a,b){return unk(a)-unk(b)||(a.id==="Q")-(b.id==="Q");});var nd=cand[0];
      selNode=nd.id;draw();
      fb($("ifb"),"no",wrong.join(", ")+(wrong.length>1?" stimmen":" stimmt")+" noch nicht. Tipp: "+(same.length?n+" liegt im selben unverzweigten Stück wie "+same[0].n+". Dort ist die Stromstärke überall gleich.":"Schau dir rechts die Bilanz "+(nd.id==="Q"?"an der Quelle":"am "+nd.name)+" an. Dort fehlt "+(unk(nd)===1?"nur ein Wert.":"noch mehr, fang mit einem anderen Wert an.")));}
    else{draw();fb($("ifb"),"ok","Die eingetragenen Werte stimmen. Es fehlen noch welche.");}
  }
  reset();
}

/* ================= Messgeräte einzeichnen ================= */
function partBr(t,p){var r={};t.segs.forEach(function(s){if(!s.br)return;var a=s.pts[0],b=s.pts[s.pts.length-1];[a,b].forEach(function(q){if(Math.abs(q[1]-p.y)<1&&Math.abs(Math.abs(q[0]-p.x)-30)<1)r[s.br]=1;});});return Object.keys(r);}
function messen(el){
  var t,task,dev,art,placed,streak,res;
  function reset(){
    var lv=S.lvl.messen;t=pick(SCH.T.filter(function(x){return x.level===lv;}));
    var lamps=t.parts.filter(function(p){return p.t==="lamp";}),L=pick(lamps),kind=pick(["I","U","I","U","Iges","Uges"]);
    task={k:kind.charAt(0),p:kind.length>1?t.parts[0]:L};dev=null;art=null;placed=null;res=null;draw();}
  function spots(){var s=[];t.segs.forEach(function(g,i){if(!g.br)return;var m=SCH.mid(g.pts);s.push({x:m[0],y:m[1],seg:i});});return s;}
  function meter(){if(!placed)return "";var c=placed.d==="A"?"var(--i)":"var(--u)";
    function ring(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="15" fill="var(--surface)" stroke="'+c+'" stroke-width="3"/><text x="'+x+'" y="'+(y+6)+'" text-anchor="middle" font-size="17" font-family="Share Tech Mono, monospace" fill="'+c+'">'+placed.d+'</text>';}
    if(placed.spot!=null){var sp=spots()[placed.spot];return '<g class="meter">'+ring(sp.x,sp.y)+'</g>';}
    var p=t.parts.filter(function(x){return x.id===placed.part;})[0],ys=t.parts.filter(function(q){return q.t==="lamp";}).map(function(q){return q.y;}),sy=t.parts[0].y,dy=p.t==="source"?-44:(p.y===Math.min.apply(null,ys)?-44:(p.y+60<sy?44:-44));
    return '<g class="meter"><path d="M'+(p.x-30)+' '+p.y+'V'+(p.y+dy)+'H'+(p.x+30)+'V'+p.y+'" fill="none" stroke="'+c+'" stroke-width="2.5"/><circle cx="'+(p.x-30)+'" cy="'+p.y+'" r="4" fill="'+c+'"/><circle cx="'+(p.x+30)+'" cy="'+p.y+'" r="4" fill="'+c+'"/>'+ring(p.x,p.y+dy)+'</g>';}
  function taskText(){var p=task.p,nm=p.t==="source"?"":p.id;
    if(task.k==="I")return p.t==="source"?"Miss die <span class=\"I\">Gesamtstromstärke</span>, also den Strom, den die Quelle liefert.":"Miss die <span class=\"I\">Stromstärke durch "+nm+"</span>.";
    return p.t==="source"?"Miss die <span class=\"U\">Spannung der Quelle</span>.":"Miss die <span class=\"U\">Spannung an "+nm+"</span>.";}
  function evaluate(){
    var ok=false,msg="",cls="no";
    if(placed.d==="A"&&placed.part){msg=placed.part==="Q"?"Kurzschluss! Ein Strommesser hat fast keinen Widerstand. Parallel zur Quelle schließt er sie kurz.":"Kurzschluss! Ein Strommesser hat fast keinen Widerstand. Parallel zu "+placed.part+" fließt der Strom an der Lampe vorbei durchs Messgerät, die Sicherung brennt durch. Strommesser immer in Reihe.";}
    else if(placed.d==="V"&&placed.spot!=null){msg="Ein Spannungsmesser in Reihe hat einen riesigen Widerstand. Es fließt fast kein Strom mehr, die Lampen gehen aus. Spannungsmesser immer parallel zum Bauteil.";}
    else if(placed.d==="A"){var b=t.segs[spots()[placed.spot].seg].br,want=partBr(t,task.p);
      if(task.k==="U")msg="Mit dem Strommesser misst du eine Stromstärke. Gefragt ist aber eine Spannung.";
      else if(want.indexOf(b)>=0){ok=true;msg="Richtig: Der Strommesser sitzt in Reihe im selben unverzweigten Stück"+(task.p.t==="source"?" wie die Quelle.":" wie "+task.p.id+".");}
      else{var on=t.parts.filter(function(p){return p.t==="lamp"&&partBr(t,p).indexOf(b)>=0;}).map(function(p){return p.id;});msg="In Reihe ist gut, aber hier misst du den Strom "+(on.length?"durch "+on.join(" und "):"in einem anderen Zweig")+". Such das Leitungsstück, durch das der gesuchte Strom fließt.";}}
    else{var p=t.parts.filter(function(x){return x.id===placed.part;})[0],w=task.p;
      if(task.k==="I")msg="Mit dem Spannungsmesser misst du eine Spannung. Gefragt ist aber eine Stromstärke.";
      else if(p===w){ok=true;msg="Richtig: Der Spannungsmesser liegt parallel "+(w.t==="source"?"zur Quelle.":"zu "+w.id+".");}
      else if(p.a===w.a&&p.b===w.b){ok=true;msg="Richtig: "+(p.t==="source"?"Die Quelle":p.id)+" hängt zwischen denselben Leitungen wie "+(w.t==="source"?"die Quelle":w.id)+". Darum ist die Spannung gleich.";}
      else msg="Parallel ist gut, aber so misst du die Spannung an "+(p.t==="source"?"der Quelle":p.id)+".";}
    if(ok){cls="ok";if(!task._paid){S.ok.messen=(S.ok.messen||0)+1;save();}award(task,"messen",S.lvl.messen,mMiss,false);}else if(!task._paid){mMiss=true;SW.PUNKTE.miss();}
    res={ok:ok,cls:cls,msg:msg};
  }
  function draw(){
    var step=!dev?1:!art?2:3,btn=function(cls,val,cur,lab,dis){return '<button class="'+cls+(cur===val?" sel":"")+'" data-v="'+val+'"'+(dis?" disabled":"")+'>'+lab+'</button>';};
    var h=head("Messgeräte einzeichnen",ICH[3].t,"#/ka2")+levelBar("me",S.lvl.messen)+
      '<div class="det"><div class="card detc">'+SCH.draw(t,{names:true,spots:art==="ser"&&!placed?spots():null,tapPart:art==="par"&&!placed,extra:meter()})+
      '<p class="sm muted">'+(placed?"":step<3?"Entscheide rechts: Welches Gerät, und wie wird es angeschlossen?":art==="ser"?"In Reihe: Tippe auf den Kreis in der Leitung, die du auftrennen willst.":"Parallel: Tippe auf das Bauteil, an dessen zwei Anschlüsse du das Gerät klemmst.")+'</p></div>'+
      '<div class="col"><div class="card"><p class="task">'+taskText()+'</p>'+
      '<p><span class="stepn">1</span><b>Welches Messgerät?</b></p><div class="row">'+btn("dev","A",dev,'<span class="I">A</span> Strommesser',placed)+btn("dev","V",dev,'<span class="U">V</span> Spannungsmesser',placed)+'</div>'+
      (dev?'<p><span class="stepn">2</span><b>Wie schließt du es an?</b></p><div class="row">'+btn("art","ser",art,"in Reihe <span class=\"sm muted\">(Leitung auftrennen)</span>",placed)+btn("art","par",art,"parallel <span class=\"sm muted\">(an zwei Punkte klemmen)</span>",placed)+'</div>':'')+
      (art&&!placed?'<p><span class="stepn">3</span><b>Wo?</b> Tippe in der Schaltung.</p>':'')+
      '<div class="fb '+(res?res.cls:"")+'" id="mfb">'+(res?esc(res.msg):"")+'</div><div class="row">'+(placed?'<button class="primary" id="mnext">'+(res&&res.ok?"Nächste Aufgabe":"Neu versuchen")+'</button>':'')+'</div></div>'+
      (placed?'<div class="card"><table><tr><th></th><th>Schaltung</th><th>Warum?</th></tr><tr><td class="I"><b>A</b> Strommesser</td><td><b>in Reihe</b></td><td class="sm">Der ganze Strom muss durch das Gerät fließen.</td></tr><tr><td class="U"><b>V</b> Spannungsmesser</td><td><b>parallel</b></td><td class="sm">Er vergleicht die Leitungen links und rechts vom Bauteil.</td></tr></table></div>':'')+'</div></div>';
    el.innerHTML=h;
    el.querySelectorAll(".lvls button").forEach(function(b){b.onclick=function(){S.lvl.messen=+b.dataset.l;save();reset();};});
    el.querySelectorAll("button.dev").forEach(function(b){b.onclick=function(){dev=b.dataset.v;draw();};});
    el.querySelectorAll("button.art").forEach(function(b){b.onclick=function(){art=b.dataset.v;draw();};});
    el.querySelectorAll(".spot").forEach(function(c){var f=function(){placed={d:dev,spot:+c.dataset.spot};evaluate();draw();};c.onclick=f;c.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f();}};});
    el.querySelectorAll(".tapp").forEach(function(c){var f=function(){placed={d:dev,part:c.dataset.part};evaluate();draw();};c.onclick=f;c.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f();}};});
    if($("mnext"))$("mnext").onclick=function(){if(res&&res.ok){mMiss=false;reset();}else{placed=null;res=null;art=null;dev=null;draw();}};
  }
  reset();
}

SW.KA2.ladung=ladung;SW.KA2.genL=genL;SW.KA2.TF=TF;SW.KA2.head=head;SW.KA2.strom=strom;SW.KA2.spannung=spannung;SW.KA2.messen=messen;
SW.VIEWS.ka2={title:"Üben für die "+KA.titel,render:function(el,rest){
  var v=rest[0];
  if(v&&SW.KA2[v]&&["stand","genL","TF","head"].indexOf(v)<0)SW.KA2[v](el);
  else if(v==="probe"&&SW.PROBE)SW.PROBE(el);
  else overview(el);
}};
})();
