/* ============================================================
   MERKHEFT · Der Stoff der Klassenarbeit als Heftaufschrieb (Lesen, Drucken/PDF).
   Bausteine je Abschnitt:
     ["merke","Text"]  blauer Kasten        ["achtung","Text"]  oranger Kasten
     ["text","Text"]   Absatz               ["formel","HTML","Erklärung"]
     ["tabelle",[[Kopf…],[Zeile…]]]         ["beispiel","Aufgabe",["Zeile",…]]
     ["bild","SVG/HTML","Unterschrift"]     ["zwei",[Bausteine],[Bausteine]]
   ============================================================ */
(function(){
"use strict";
var $=SW.$,icon=SW.icon,sym=SW.sym,P=SW.P,SCH=SW.SCH;
var C={rot:"#e5383b",blau:"#2f6fe4",gruen:"#1f9d55",gelb:"#e8b10c"};

function symRow(){var L=[["source","Spannungsquelle","+ und − Pol"],["lamp","Lampe","Verbraucher"],["swOpen","Schalter offen",""],["swClosed","Schalter geschlossen",""],["A","Strommesser","misst I, in Reihe"],["V","Spannungsmesser","misst U, parallel"]];
  return '<div class="mhsyms">'+L.map(function(x){return '<div><svg viewBox="-34 -22 68 44" width="92">'+sym(x[0],0,0,0)+'</svg><b>'+x[1]+'</b><span>'+x[2]+'</span></div>';}).join("")+'</div>';}
function circ(con,letter){return '<svg viewBox="0 0 350 225" class="mhc">'+SW.circSvg(con,letter,true,false)+'</svg>';}
function colored(tid,map,opt){var t=SCH.T.filter(function(x){return x.id===tid;})[0],cols={};t.segs.forEach(function(s,i){if(map[s.net])cols[i]=map[s.net];});opt=opt||{};opt.colors=cols;return SCH.draw(t,opt);}
function flowPic(){var t=SCH.T.filter(function(x){return x.id==="gemischtC";})[0],br={f:.8,u:.3,l:.5,r:.8};
  return SCH.draw(t,{labels:"I",val:{"I":"0,8 A","I₁":"0,3 A","I₂":"0,5 A","I₃":"0,8 A","I₄":"0,8 A"},flow:br,imax:.8,lit:true});}

var H=[
 {id:"stromkreis",titel:"Der Stromkreis",inhalt:[
  ["merke","Strom fließt nur im <b>geschlossenen Stromkreis</b>."],
  ["text","Jeder Stromkreis braucht eine <span class=\"U\">Spannungsquelle</span> mit Pluspol und Minuspol, <b>Leitungen</b> hin und zurück und einen <b>Verbraucher</b>, zum Beispiel eine Lampe. Ein Schalter öffnet und schließt den Weg."],
  ["achtung","<b>Kurzschluss:</b> Gibt es einen Weg von + nach − ohne Verbraucher, wird die Quelle überlastet und die Leitungen werden heiß."],
  ["bild",symRow(),"Die wichtigsten Schaltzeichen"],
  ["merke","Ein <b>Schaltplan</b> zeigt nur, <b>was womit verbunden ist</b>. Wo die Teile auf dem Tisch liegen, spielt keine Rolle."]]},
 {id:"ladung",titel:"Elektrische Ladung",inhalt:[
  ["merke","Elektrischer Strom ist <span class=\"Q\">bewegte Ladung</span>. In Metallen bewegen sich <b>Elektronen</b>. Sie sind negativ geladen und schon überall im Draht vorhanden."],
  ["zwei",[["text","Die Elektronen wandern vom <b>Minuspol zum Pluspol</b>. Die <b>technische Stromrichtung</b> ist umgekehrt festgelegt: von + nach −. Alle Pfeile in Schaltplänen zeigen die technische Stromrichtung."]],
          [["text","Die Elektronen sind sehr langsam (unter 1 mm pro Sekunde). Die Lampe leuchtet trotzdem sofort, weil sich alle Elektronen im ganzen Kreis gleichzeitig in Bewegung setzen, wie bei einer Fahrradkette."]]],
  ["merke","<b>Ladung geht im Stromkreis nicht verloren.</b> Was aus der Quelle herausfließt, kommt vollständig wieder an. Die Lampe <b>wandelt Energie um</b>, sie verbraucht keine Ladung."],
  ["achtung","Falsch ist: „Die Lampe verbraucht Strom, dahinter fließt weniger.“ Die Stromstärke ist vor und hinter der Lampe <b>gleich groß</b>."],
  ["tabelle",[["Wassermodell","Stromkreis"],["Pumpe","Spannungsquelle"],["Druckunterschied der Pumpe","Spannung U"],["Wasser","Ladung Q"],["Wassermenge pro Sekunde","Stromstärke I"],["Wasserrad","Lampe"],["Rohr","Leitung"]],"Das Wasser treibt das Rad an und fließt vollständig zurück. Genauso die Ladung."],
  ["tabelle",[["Größe","Zeichen","Einheit"],["<span class=\"Q\">Ladung</span>","<span class=\"Q\">Q</span>","Coulomb (C)"]],""]]},
 {id:"stromstaerke",titel:"Die Stromstärke",inhalt:[
  ["merke","Die <span class=\"I\">Stromstärke</span> gibt an, wie viel <span class=\"Q\">Ladung</span> pro Sekunde durch den Leiter fließt."],
  ["formel","<span class=\"I\">I</span> = <span class=\"frac\"><span class=\"Q\">Q</span><span>t</span></span>","Stromstärke = Ladung durch Zeit. Umgestellt: <span class=\"Q\">Q</span> = <span class=\"I\">I</span> · t"],
  ["tabelle",[["Größe","Zeichen","Einheit"],["<span class=\"I\">Stromstärke</span>","<span class=\"I\">I</span>","Ampere (A)"],["Zeit","t","Sekunde (s)"]],"1 A = 1000 mA · 1 A = 1 C pro Sekunde"],
  ["zwei",[["beispiel","In 2 s fließen 3 C. Wie groß ist I?",["I = Q / t = 3 C / 2 s = 1,5 A"]]],
          [["beispiel","Durch eine Lampe fließen 0,2 A für 1 min. Wie viel Ladung?",["t = 1 min = 60 s","Q = I · t = 0,2 A · 60 s = 12 C"]]]],
  ["text","<b>Akkus:</b> mAh ist Milliampere mal Stunde, also Stromstärke mal Zeit und damit eine <span class=\"Q\">Ladung</span>."],
  ["beispiel","Ein Akku mit 2000 mAh wird mit 0,5 A geladen. Wie lange dauert das?",["0,5 A = 500 mA","t = Q / I = 2000 mAh / 500 mA = 4 h"]]]},
 {id:"spannung",titel:"Die Spannung",inhalt:[
  ["merke","Die <span class=\"U\">Spannung U</span> ist der <b>Antrieb</b> des Stroms. Ohne Spannung fließt kein Strom. Je größer die Spannung, desto größer die Stromstärke."],
  ["tabelle",[["Größe","Zeichen","Einheit"],["<span class=\"U\">Spannung</span>","<span class=\"U\">U</span>","Volt (V)"]],"1 kV = 1000 V · 1 V = 1000 mV"],
  ["tabelle",[["Spannungsquelle","Spannung"],["Batterie AA (Monozelle)","1,5 V"],["USB-Anschluss","5 V"],["Autobatterie","12 V"],["Steckdose","230 V, lebensgefährlich"]],""],
  ["text","Eine Spannung gibt es immer <b>zwischen zwei Punkten</b>, zum Beispiel zwischen den beiden Anschlüssen einer Lampe. Darum zeichnet man sie als Pfeil neben das Bauteil."]]},
 {id:"messen",titel:"Messen mit dem Multimeter",inhalt:[
  ["zwei",[["bild",circ("ser","A"),"<span class=\"I\">Strommesser</span> in Reihe"],["text","Den Stromkreis auftrennen und das Gerät in die Lücke setzen. Der ganze Strom fließt hindurch. Rote Leitung in die Buchse <b>A</b> bzw. <b>mA</b>, schwarze in <b>COM</b>."]],
          [["bild",circ("par","V"),"<span class=\"U\">Spannungsmesser</span> parallel"],["text","Das Gerät an die beiden Anschlüsse des Bauteils halten. Der Stromkreis bleibt, wie er ist. Rote Leitung in <b>VΩ</b>, schwarze in <b>COM</b>."]]],
  ["merke","<span class=\"I\">Strommesser</span> immer <b>in Reihe</b>, <span class=\"U\">Spannungsmesser</span> immer <b>parallel</b>."],
  ["achtung","<b>Strommesser nie parallel!</b> Er hat fast keinen Widerstand. Parallel zu einem Bauteil oder zur Quelle entsteht ein Kurzschluss, die Sicherung im Messgerät brennt durch."],
  ["achtung","<b>Spannungsmesser nie in Reihe!</b> Er hat einen riesigen Widerstand. In Reihe fließt fast kein Strom mehr, die Lampen bleiben dunkel."],
  ["tabelle",[["Regel","Warum?"],["Erst entscheiden, was du misst, dann den Drehschalter stellen.","Falscher Bereich kann das Gerät beschädigen."],["Bei der Stromstärke im größten Bereich (10 A) beginnen.","Der Wert ist noch unbekannt."],["Während der Messung nicht am Drehschalter drehen.","Schutz des Messgeräts."],["Umbauen nur bei ausgeschaltetem Netzgerät.","Sicherheit."]],""]]},
 {id:"schaltungen",titel:"Stromstärke und Spannung in Schaltungen",inhalt:[
  ["tabelle",[["","Reihenschaltung","Parallelschaltung"],["<span class=\"I\">Stromstärke</span>","überall gleich<br><span class=\"I\">I = I₁ = I₂</span>","teilt sich auf<br><span class=\"I\">I = I₁ + I₂</span>"],["<span class=\"U\">Spannung</span>","teilt sich auf<br><span class=\"U\">U = U₁ + U₂</span>","überall gleich<br><span class=\"U\">U = U₁ = U₂</span>"]],""],
  ["merke","<b>Stromstärke:</b> Was in einen Knoten hineinfließt, fließt auch wieder heraus. Im unverzweigten Leitungsstück ist die Stromstärke überall gleich."],
  ["bild",flowPic(),"Am linken Knoten teilt sich I = 0,8 A in I₁ = 0,3 A und I₂ = 0,5 A. Am rechten Knoten fließen sie wieder zusammen: I₃ = 0,3 A + 0,5 A = 0,8 A."],
  ["merke","<b>Spannung mit der Marker-Methode:</b> Alle Leitungen, die ohne Bauteil dazwischen verbunden sind, bekommen <b>dieselbe Farbe</b>. Eine Spannung gibt es nur zwischen <b>zwei verschiedenen Farben</b>."],
  ["bild",colored("gemischtA",{p:C.rot,a:C.blau,c:C.gruen,n:C.gelb},{labels:"U",val:{"U":"12 V","U₁":"4 V","U₂":"3 V","U₃":"?","U₄":"?"}}),"Rot, blau, grün und gelb sind vier Leitungen mit je eigenem Potenzial."],
  ["beispiel","Gesucht sind U₃ und U₄.",["U₄ reicht von blau bis gelb. Von rot bis gelb sind es U = 12 V, davon liegen U₁ = 4 V zwischen rot und blau.","U₄ = 12 V − 4 V = 8 V","U₂ und U₃ reichen zusammen auch von blau bis gelb, also ebenfalls 8 V.","U₃ = 8 V − 3 V = 5 V"]],
  ["achtung","Bauteile zwischen <b>denselben zwei Farben</b> haben immer <b>dieselbe Spannung</b>, auch wenn sie im Schaltplan weit auseinander liegen."]]}
];

function block(b){
  var k=b[0];
  if(k==="merke")return '<div class="mhbox mhmerke"><span>Merke</span><p>'+b[1]+'</p></div>';
  if(k==="achtung")return '<div class="mhbox mhach"><span>Achtung</span><p>'+b[1]+'</p></div>';
  if(k==="text")return '<p class="mhtext">'+b[1]+'</p>';
  if(k==="formel")return '<div class="mhformel"><div class="formula">'+b[1]+'</div><p>'+b[2]+'</p></div>';
  if(k==="tabelle")return '<figure class="mhtab"><table>'+b[1].map(function(r,i){return '<tr>'+r.map(function(c){return i?'<td>'+c+'</td>':'<th>'+c+'</th>';}).join("")+'</tr>';}).join("")+'</table>'+(b[2]?'<figcaption>'+b[2]+'</figcaption>':'')+'</figure>';
  if(k==="beispiel")return '<div class="mhbox mhbsp"><span>Beispiel</span><p><b>'+b[1]+'</b></p>'+b[2].map(function(z){return '<p class="mhz">'+z+'</p>';}).join("")+'</div>';
  if(k==="bild")return '<figure class="mhbild">'+b[1]+(b[2]?'<figcaption>'+b[2]+'</figcaption>':'')+'</figure>';
  if(k==="zwei")return '<div class="mhzwei"><div>'+b[1].map(block).join("")+'</div><div>'+b[2].map(block).join("")+'</div></div>';
  return "";
}
function render(el,rest){
  var h='<div class="heft"><div class="hefttools"><a class="back" href="#/">'+icon("links",18)+'Start</a><span style="flex:1"></span><button class="small" id="mhprint">'+icon("druck",18)+' Drucken / PDF</button></div>'+
    '<article class="paper"><header class="mhhead"><span class="mhbadge">'+icon("blitz",24)+'</span><div><p class="eyebrow">Strom-Werkstatt · Merkheft</p><h1>Stromkreise: Ladung, Stromstärke, Spannung</h1></div></header>'+
    '<nav class="mhtoc">'+H.map(function(s,i){return '<a href="#/merkheft/'+s.id+'"><b>'+(i+1)+'</b> '+s.titel+'</a>';}).join("")+'</nav>';
  H.forEach(function(s,i){h+='<section class="mhsec" id="mh-'+s.id+'"><h2><span>'+(i+1)+'</span>'+s.titel+'</h2>'+s.inhalt.map(block).join("")+'</section>';});
  h+='<p class="mhfoot">Farbcode: <span class="U">Spannung U</span> blau · <span class="I">Stromstärke I</span> rot · <span class="Q">Ladung Q</span> grün</p></article></div>';
  el.innerHTML=h;
  $("mhprint").onclick=function(){window.print();};
  if(rest&&rest[0]){var t=$("mh-"+rest[0]);if(t)setTimeout(function(){t.scrollIntoView({block:"start"});},30);}
}
SW.MERKHEFT=H;
SW.VIEWS.merkheft={title:"Merkheft",render:render};
})();
