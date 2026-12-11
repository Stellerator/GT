/* ============================================================
   SCHALTUNGEN · Vorlagen und Zeichnen für den Schaltungs-Detektiv,
   das Messgeräte-Training, das Merkheft und die Probearbeit.

   Eine Vorlage beschreibt:
     segs   Leitungsstücke {net, br, pts}. pts laufen in technischer Stromrichtung (+ → −).
            net = Leitung gleichen Potenzials, br = Zweig (gleiche Stromstärke), br:null = Verteilerschiene.
     parts  Bauteile {id, t:"lamp"|"source", x, y, a, b, u}. a = Anschluss mit höherem Potenzial.
     nodes  Knoten {id, x, y, in:[Zweige], out:[Zweige], bus:[x,y,x,y]}
     il     Stromstärke-Beschriftungen {n, br, x, y, d}   d = Richtung des Pfeils (r,l,u,d)
     vals   Zufallswerte: {phi:{net:V}, br:{Zweig:A}}
     vU, vI Varianten: welche Größen gegeben sind (der Rest wird gesucht)
   ============================================================ */
(function(){
"use strict";
var sym=SW.sym,fmt=SW.fmt;

function rnd(a,b,st){var n=Math.round((b-a)/st);return +(a+st*Math.floor(Math.random()*(n+1))).toFixed(2);}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function fx(x){var r=Math.round(x*100)/100;return String(r).replace(".",",");}

var T=[];
/* ---------- Stufe 1: Reihenschaltung ---------- */
T.push({id:"reihe",name:"Reihenschaltung",level:1,w:660,h:330,
  segs:[{net:"p",br:"m",pts:[[300,250],[80,250],[80,70],[150,70]]},{net:"a",br:"m",pts:[[210,70],[300,70]]},{net:"b",br:"m",pts:[[360,70],[450,70]]},{net:"n",br:"m",pts:[[510,70],[580,70],[580,250],[360,250]]}],
  parts:[{id:"Q",t:"source",x:330,y:250,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:180,y:70,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:330,y:70,a:"a",b:"b",u:"U₂"},{id:"L3",t:"lamp",x:480,y:70,a:"b",b:"n",u:"U₃"}],
  dots:[],nodes:[{id:"Q",x:330,y:250,in:["m"],out:["m"],name:"Quelle"}],
  il:[{n:"I",br:"m",x:190,y:250,d:"l"},{n:"I₁",br:"m",x:255,y:70,d:"r"},{n:"I₂",br:"m",x:405,y:70,d:"r"},{n:"I₃",br:"m",x:580,y:160,d:"d"}],
  vals:function(){var u1=rnd(1,6,.5),u2=rnd(1,6,.5),u3=rnd(1,6,.5);return {phi:{n:0,b:u3,a:u2+u3,p:u1+u2+u3},br:{m:rnd(.1,1.5,.1)}};},
  vU:[["U","U₁","U₂"],["U₁","U₂","U₃"],["U","U₂","U₃"]],vI:[["I"],["I₂"],["I₃"]]});
/* ---------- Stufe 1: Parallelschaltung ---------- */
T.push({id:"parallel",name:"Parallelschaltung",level:1,w:660,h:360,
  segs:[{net:"p",br:"f",pts:[[300,290],[120,290],[120,230]]},{net:"p",br:null,pts:[[120,230],[120,60]]},
    {net:"p",br:"b1",pts:[[120,60],[300,60]]},{net:"n",br:"b1",pts:[[360,60],[540,60]]},
    {net:"p",br:"b2",pts:[[120,145],[300,145]]},{net:"n",br:"b2",pts:[[360,145],[540,145]]},
    {net:"p",br:"b3",pts:[[120,230],[300,230]]},{net:"n",br:"b3",pts:[[360,230],[540,230]]},
    {net:"n",br:null,pts:[[540,60],[540,230]]},{net:"n",br:"r",pts:[[540,230],[540,290],[360,290]]}],
  parts:[{id:"Q",t:"source",x:330,y:290,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:330,y:60,a:"p",b:"n",u:"U₁"},{id:"L2",t:"lamp",x:330,y:145,a:"p",b:"n",u:"U₂"},{id:"L3",t:"lamp",x:330,y:230,a:"p",b:"n",u:"U₃"}],
  dots:[[120,145],[120,230],[540,145],[540,230]],
  nodes:[{id:"K1",x:120,y:145,bus:[120,60,120,230],in:["f"],out:["b1","b2","b3"],name:"Knoten links"},{id:"K2",x:540,y:145,bus:[540,60,540,230],in:["b1","b2","b3"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:290,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:200,y:290,d:"l"},{n:"I₁",br:"b1",x:200,y:60,d:"r"},{n:"I₂",br:"b2",x:200,y:145,d:"r"},{n:"I₃",br:"b3",x:200,y:230,d:"r"},{n:"I₄",br:"r",x:470,y:290,d:"l"}],
  vals:function(){var u=pick([4.5,6,9,12]);return {phi:{p:u,n:0},br:{b1:rnd(.1,1,.1),b2:rnd(.1,1,.1),b3:rnd(.1,1,.1)}};},
  vU:[["U"],["U₂"],["U₃"]],vI:[["I₁","I₂","I₃"],["I","I₁","I₂"],["I₄","I₂","I₃"]]});
/* ---------- Stufe 2: Reihe vor Parallelzweig (wie Aufgabe A im Skript) ---------- */
T.push({id:"gemischtA",name:"Gemischte Schaltung",level:2,w:680,h:340,
  segs:[{net:"p",br:"f",pts:[[300,260],[70,260],[70,70],[120,70]]},{net:"a",br:"f",pts:[[180,70],[230,70]]},
    {net:"a",br:"up",pts:[[230,70],[290,70]]},{net:"c",br:"up",pts:[[350,70],[410,70]]},{net:"n",br:"up",pts:[[470,70],[530,70]]},
    {net:"a",br:"lo",pts:[[230,70],[230,150],[350,150]]},{net:"n",br:"lo",pts:[[410,150],[530,150],[530,70]]},
    {net:"n",br:"r",pts:[[530,70],[610,70],[610,260],[360,260]]}],
  parts:[{id:"Q",t:"source",x:330,y:260,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:150,y:70,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:320,y:70,a:"a",b:"c",u:"U₂"},{id:"L3",t:"lamp",x:440,y:70,a:"c",b:"n",u:"U₃"},{id:"L4",t:"lamp",x:380,y:150,a:"a",b:"n",u:"U₄"}],
  dots:[[230,70],[530,70]],
  nodes:[{id:"K1",x:230,y:70,in:["f"],out:["up","lo"],name:"Knoten links"},{id:"K2",x:530,y:70,in:["up","lo"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:260,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:190,y:260,d:"l"},{n:"I₁",br:"f",x:205,y:70,d:"r"},{n:"I₂",br:"up",x:380,y:70,d:"r"},{n:"I₃",br:"lo",x:290,y:150,d:"r"},{n:"I₄",br:"r",x:610,y:165,d:"d"}],
  vals:function(){var u1=rnd(1,8,.5),u2=rnd(1,5,.5),u3=rnd(1,5,.5);return {phi:{n:0,c:u3,a:u2+u3,p:u1+u2+u3},br:{up:rnd(.1,1.2,.1),lo:rnd(.1,1.2,.1)}};},
  vU:[["U","U₁","U₂"],["U₁","U₃","U₄"],["U","U₄","U₃"]],vI:[["I","I₂"],["I₄","I₃"],["I₁","I₂"]]});
/* ---------- Stufe 2: Parallelzweig vor Reihe ---------- */
T.push({id:"gemischtC",name:"Gemischte Schaltung",level:2,w:680,h:340,
  segs:[{net:"p",br:"f",pts:[[300,260],[70,260],[70,60],[150,60]]},
    {net:"p",br:"u",pts:[[150,60],[220,60]]},{net:"m",br:"u",pts:[[280,60],[350,60]]},
    {net:"p",br:"l",pts:[[150,60],[150,150],[220,150]]},{net:"m",br:"l",pts:[[280,150],[350,150],[350,60]]},
    {net:"m",br:"r",pts:[[350,60],[430,60]]},{net:"n",br:"r",pts:[[490,60],[610,60],[610,260],[360,260]]}],
  parts:[{id:"Q",t:"source",x:330,y:260,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:250,y:60,a:"p",b:"m",u:"U₁"},{id:"L2",t:"lamp",x:250,y:150,a:"p",b:"m",u:"U₂"},{id:"L3",t:"lamp",x:460,y:60,a:"m",b:"n",u:"U₃"}],
  dots:[[150,60],[350,60]],
  nodes:[{id:"K1",x:150,y:60,in:["f"],out:["u","l"],name:"Knoten links"},{id:"K2",x:350,y:60,in:["u","l"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:260,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:190,y:260,d:"l"},{n:"I₁",br:"u",x:185,y:60,d:"r"},{n:"I₂",br:"l",x:185,y:150,d:"r"},{n:"I₃",br:"r",x:395,y:60,d:"r"},{n:"I₄",br:"r",x:610,y:165,d:"d"}],
  vals:function(){var up=rnd(1,6,.5),u3=rnd(1,6,.5);return {phi:{n:0,m:u3,p:up+u3},br:{u:rnd(.1,1.2,.1),l:rnd(.1,1.2,.1)}};},
  vU:[["U","U₃"],["U₁","U₃"],["U","U₂"]],vI:[["I","I₁"],["I₃","I₂"],["I₁","I₂"]]});
/* ---------- Stufe 3: verschachtelt (wie Aufgabe B im Skript) ---------- */
T.push({id:"verschachtelt",name:"Verschachtelte Schaltung",level:3,w:740,h:370,
  segs:[{net:"p",br:"f",pts:[[340,300],[60,300],[60,140],[120,140]]},{net:"p",br:null,pts:[[120,50],[120,230]]},
    {net:"p",br:"t",pts:[[120,50],[340,50]]},{net:"n",br:"t",pts:[[400,50],[620,50]]},
    {net:"p",br:"m",pts:[[120,140],[170,140]]},{net:"k",br:"m",pts:[[230,140],[290,140]]},
    {net:"k",br:"a5",pts:[[290,140],[290,105],[370,105]]},{net:"n",br:"a5",pts:[[430,105],[510,105],[510,140]]},
    {net:"k",br:"a6",pts:[[290,140],[290,175],[370,175]]},{net:"n",br:"a6",pts:[[430,175],[510,175],[510,140]]},
    {net:"n",br:"m",pts:[[510,140],[620,140]]},
    {net:"p",br:"b",pts:[[120,230],[340,230]]},{net:"n",br:"b",pts:[[400,230],[620,230]]},
    {net:"n",br:null,pts:[[620,50],[620,230]]},{net:"n",br:"r",pts:[[620,140],[680,140],[680,300],[400,300]]}],
  parts:[{id:"Q",t:"source",x:370,y:300,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:370,y:50,a:"p",b:"n",u:"U₁"},{id:"L2",t:"lamp",x:200,y:140,a:"p",b:"k",u:"U₂"},
    {id:"L3",t:"lamp",x:400,y:105,a:"k",b:"n",u:"U₃"},{id:"L4",t:"lamp",x:400,y:175,a:"k",b:"n",u:"U₄"},{id:"L5",t:"lamp",x:370,y:230,a:"p",b:"n",u:"U₅"}],
  dots:[[120,140],[290,140],[510,140],[620,140]],
  nodes:[{id:"K1",x:120,y:140,bus:[120,50,120,230],in:["f"],out:["t","m","b"],name:"Knoten links"},{id:"K2",x:290,y:140,in:["m"],out:["a5","a6"],name:"Knoten Mitte links"},
    {id:"K3",x:510,y:140,in:["a5","a6"],out:["m"],name:"Knoten Mitte rechts"},{id:"K4",x:620,y:140,bus:[620,50,620,230],in:["t","m","b"],out:["r"],name:"Knoten rechts"},{id:"Q",x:370,y:300,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:200,y:300,d:"l"},{n:"I₁",br:"t",x:230,y:50,d:"r"},{n:"I₂",br:"m",x:565,y:140,d:"r"},{n:"I₃",br:"a5",x:335,y:105,d:"r"},{n:"I₄",br:"a6",x:335,y:175,d:"r"},{n:"I₅",br:"b",x:230,y:230,d:"r"},{n:"I₆",br:"r",x:680,y:220,d:"d"}],
  vals:function(){var u=pick([6,9,12,12.8,24]),uk=rnd(1,u-1,.5);return {phi:{p:u,k:uk,n:0},br:{t:rnd(.1,1.5,.1),b:rnd(.1,1.5,.1),a5:rnd(.1,.9,.1),a6:rnd(.1,.9,.1)}};},
  vU:[["U₁","U₄"],["U","U₂"],["U₅","U₃"]],vI:[["I₁","I₅","I₄","I₆"],["I","I₂","I₃","I₁"],["I₁","I₅","I₃","I₄"]]});


/* ================= Weitere Schaltungen ================= */
/* Stufe 1: Reihe mit Lampe in der unteren Leitung */
T.push({id:"reihe2",name:"Reihenschaltung",level:1,w:660,h:330,
  segs:[{net:"p",br:"m",pts:[[390,250],[230,250]]},{net:"a",br:"m",pts:[[170,250],[80,250],[80,70],[150,70]]},{net:"b",br:"m",pts:[[210,70],[350,70]]},{net:"n",br:"m",pts:[[410,70],[580,70],[580,250],[450,250]]}],
  parts:[{id:"Q",t:"source",x:420,y:250,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:180,y:70,a:"a",b:"b",u:"U₁"},{id:"L2",t:"lamp",x:380,y:70,a:"b",b:"n",u:"U₂"},{id:"L3",t:"lamp",x:200,y:250,a:"p",b:"a",u:"U₃"}],
  dots:[],nodes:[{id:"Q",x:420,y:250,in:["m"],out:["m"],name:"Quelle"}],
  il:[{n:"I",br:"m",x:310,y:250,d:"l"},{n:"I₁",br:"m",x:80,y:160,d:"u"},{n:"I₂",br:"m",x:280,y:70,d:"r"},{n:"I₃",br:"m",x:580,y:160,d:"d"}],
  vals:function(){var u1=rnd(1,6,.5),u2=rnd(1,6,.5),u3=rnd(1,6,.5);return {phi:{n:0,b:u2,a:u1+u2,p:u1+u2+u3},br:{m:rnd(.1,1.5,.1)}};},
  vU:[["U","U₁","U₃"],["U₁","U₂","U₃"],["U","U₂","U₃"]],vI:[["I"],["I₁"],["I₃"]]});
/* Stufe 1: zwei Lampen parallel */
T.push({id:"parallel2",name:"Parallelschaltung",level:1,w:660,h:330,
  segs:[{net:"p",br:"f",pts:[[300,260],[120,260],[120,170]]},{net:"p",br:null,pts:[[120,170],[120,70]]},
    {net:"p",br:"b1",pts:[[120,70],[300,70]]},{net:"n",br:"b1",pts:[[360,70],[540,70]]},
    {net:"p",br:"b2",pts:[[120,170],[300,170]]},{net:"n",br:"b2",pts:[[360,170],[540,170]]},
    {net:"n",br:null,pts:[[540,70],[540,170]]},{net:"n",br:"r",pts:[[540,170],[540,260],[360,260]]}],
  parts:[{id:"Q",t:"source",x:330,y:260,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:330,y:70,a:"p",b:"n",u:"U₁"},{id:"L2",t:"lamp",x:330,y:170,a:"p",b:"n",u:"U₂"}],
  dots:[[120,170],[540,170]],
  nodes:[{id:"K1",x:120,y:120,bus:[120,70,120,170],in:["f"],out:["b1","b2"],name:"Knoten links"},{id:"K2",x:540,y:120,bus:[540,70,540,170],in:["b1","b2"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:260,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:210,y:260,d:"l"},{n:"I₁",br:"b1",x:210,y:70,d:"r"},{n:"I₂",br:"b2",x:210,y:170,d:"r"},{n:"I₃",br:"r",x:460,y:260,d:"l"}],
  vals:function(){var u=pick([4.5,6,9,12,24]);return {phi:{p:u,n:0},br:{b1:rnd(.1,1.5,.1),b2:rnd(.1,1.5,.1)}};},
  vU:[["U"],["U₁"],["U₂"]],vI:[["I₁","I₂"],["I","I₁"],["I₃","I₂"]]});
/* Stufe 2: Lampe in der Zuleitung, dann zwei Lampen parallel */
T.push({id:"gemischtD",name:"Gemischte Schaltung",level:2,w:680,h:345,
  segs:[{net:"p",br:"f",pts:[[400,280],[250,280]]},{net:"a",br:"f",pts:[[190,280],[80,280],[80,70],[160,70]]},
    {net:"a",br:"u",pts:[[160,70],[300,70]]},{net:"n",br:"u",pts:[[360,70],[500,70]]},
    {net:"a",br:"l",pts:[[160,70],[160,160],[300,160]]},{net:"n",br:"l",pts:[[360,160],[500,160],[500,70]]},
    {net:"n",br:"r",pts:[[500,70],[600,70],[600,280],[460,280]]}],
  parts:[{id:"Q",t:"source",x:430,y:280,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:220,y:280,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:330,y:70,a:"a",b:"n",u:"U₂"},{id:"L3",t:"lamp",x:330,y:160,a:"a",b:"n",u:"U₃"}],
  dots:[[160,70],[500,70]],
  nodes:[{id:"K1",x:160,y:70,in:["f"],out:["u","l"],name:"Knoten links"},{id:"K2",x:500,y:70,in:["u","l"],out:["r"],name:"Knoten rechts"},{id:"Q",x:430,y:280,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:325,y:280,d:"l"},{n:"I₁",br:"f",x:80,y:175,d:"u"},{n:"I₂",br:"u",x:230,y:70,d:"r"},{n:"I₃",br:"l",x:230,y:160,d:"r"},{n:"I₄",br:"r",x:600,y:175,d:"d"}],
  vals:function(){var u1=rnd(1,8,.5),up=rnd(1,8,.5);return {phi:{n:0,a:up,p:up+u1},br:{u:rnd(.1,1.2,.1),l:rnd(.1,1.2,.1)}};},
  vU:[["U","U₁"],["U₂","U₁"],["U","U₃"]],vI:[["I","I₂"],["I₂","I₃"],["I₄","I₃"]]});
/* Stufe 2: oben zwei Lampen in Reihe, unten eine Lampe */
T.push({id:"gemischtE",name:"Gemischte Schaltung",level:2,w:680,h:310,
  segs:[{net:"p",br:"f",pts:[[300,260],[70,260],[70,70],[130,70]]},
    {net:"p",br:"up",pts:[[130,70],[190,70]]},{net:"a",br:"up",pts:[[250,70],[330,70]]},{net:"n",br:"up",pts:[[390,70],[490,70]]},
    {net:"p",br:"lo",pts:[[130,70],[130,160],[280,160]]},{net:"n",br:"lo",pts:[[340,160],[490,160],[490,70]]},
    {net:"n",br:"r",pts:[[490,70],[600,70],[600,260],[360,260]]}],
  parts:[{id:"Q",t:"source",x:330,y:260,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:220,y:70,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:360,y:70,a:"a",b:"n",u:"U₂"},{id:"L3",t:"lamp",x:310,y:160,a:"p",b:"n",u:"U₃"}],
  dots:[[130,70],[490,70]],
  nodes:[{id:"K1",x:130,y:70,in:["f"],out:["up","lo"],name:"Knoten links"},{id:"K2",x:490,y:70,in:["up","lo"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:260,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:190,y:260,d:"l"},{n:"I₁",br:"up",x:290,y:70,d:"r"},{n:"I₂",br:"up",x:440,y:70,d:"r"},{n:"I₃",br:"lo",x:210,y:160,d:"r"},{n:"I₄",br:"r",x:600,y:165,d:"d"}],
  vals:function(){var u1=rnd(1,6,.5),u2=rnd(1,6,.5);return {phi:{n:0,a:u2,p:u1+u2},br:{up:rnd(.1,1.2,.1),lo:rnd(.1,1.2,.1)}};},
  vU:[["U","U₁"],["U₃","U₂"],["U₁","U₂"]],vI:[["I","I₃"],["I₂","I₄"],["I₁","I₃"]]});
/* Stufe 2: Lampe, Parallelpaar, Lampe in der Rückleitung */
T.push({id:"gemischtF",name:"Gemischte Schaltung",level:2,w:680,h:340,
  segs:[{net:"p",br:"f",pts:[[300,280],[70,280],[70,70],[120,70]]},{net:"a",br:"f",pts:[[180,70],[240,70]]},
    {net:"a",br:"u",pts:[[240,70],[300,70]]},{net:"b",br:"u",pts:[[360,70],[430,70]]},
    {net:"a",br:"l",pts:[[240,70],[240,160],[300,160]]},{net:"b",br:"l",pts:[[360,160],[430,160],[430,70]]},
    {net:"b",br:"r",pts:[[430,70],[610,70],[610,280],[530,280]]},{net:"n",br:"r",pts:[[470,280],[360,280]]}],
  parts:[{id:"Q",t:"source",x:330,y:280,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:150,y:70,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:330,y:70,a:"a",b:"b",u:"U₂"},{id:"L3",t:"lamp",x:330,y:160,a:"a",b:"b",u:"U₃"},{id:"L4",t:"lamp",x:500,y:280,a:"b",b:"n",u:"U₄"}],
  dots:[[240,70],[430,70]],
  nodes:[{id:"K1",x:240,y:70,in:["f"],out:["u","l"],name:"Knoten links"},{id:"K2",x:430,y:70,in:["u","l"],out:["r"],name:"Knoten rechts"},{id:"Q",x:330,y:280,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:190,y:280,d:"l"},{n:"I₁",br:"f",x:70,y:175,d:"u"},{n:"I₂",br:"u",x:395,y:70,d:"r"},{n:"I₃",br:"l",x:395,y:160,d:"r"},{n:"I₄",br:"r",x:610,y:175,d:"d"},{n:"I₅",br:"r",x:415,y:280,d:"l"}],
  vals:function(){var u1=rnd(1,5,.5),up=rnd(1,5,.5),u4=rnd(1,5,.5);return {phi:{n:0,b:u4,a:u4+up,p:u4+up+u1},br:{u:rnd(.1,1.2,.1),l:rnd(.1,1.2,.1)}};},
  vU:[["U","U₁","U₄"],["U₂","U₁","U₄"],["U","U₃","U₁"]],vI:[["I","I₂"],["I₅","I₃"],["I₁","I₃"]]});
/* Stufe 3: zwei Parallelpaare hintereinander */
T.push({id:"doppelt",name:"Zwei Parallelpaare",level:3,w:780,h:340,
  segs:[{net:"p",br:"f",pts:[[370,280],[60,280],[60,70],[130,70]]},
    {net:"p",br:"u1",pts:[[130,70],[190,70]]},{net:"a",br:"u1",pts:[[250,70],[320,70]]},
    {net:"p",br:"l1",pts:[[130,70],[130,160],[190,160]]},{net:"a",br:"l1",pts:[[250,160],[320,160],[320,70]]},
    {net:"a",br:"mid",pts:[[320,70],[440,70]]},
    {net:"a",br:"u2",pts:[[440,70],[510,70]]},{net:"n",br:"u2",pts:[[570,70],[640,70]]},
    {net:"a",br:"l2",pts:[[440,70],[440,160],[510,160]]},{net:"n",br:"l2",pts:[[570,160],[640,160],[640,70]]},
    {net:"n",br:"r",pts:[[640,70],[720,70],[720,280],[430,280]]}],
  parts:[{id:"Q",t:"source",x:400,y:280,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:220,y:70,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:220,y:160,a:"p",b:"a",u:"U₂"},{id:"L3",t:"lamp",x:540,y:70,a:"a",b:"n",u:"U₃"},{id:"L4",t:"lamp",x:540,y:160,a:"a",b:"n",u:"U₄"}],
  dots:[[130,70],[320,70],[440,70],[640,70]],
  nodes:[{id:"K1",x:130,y:70,in:["f"],out:["u1","l1"],name:"Knoten 1"},{id:"K2",x:320,y:70,in:["u1","l1"],out:["mid"],name:"Knoten 2"},{id:"K3",x:440,y:70,in:["mid"],out:["u2","l2"],name:"Knoten 3"},{id:"K4",x:640,y:70,in:["u2","l2"],out:["r"],name:"Knoten 4"},{id:"Q",x:400,y:280,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:220,y:280,d:"l"},{n:"I₁",br:"u1",x:285,y:70,d:"r"},{n:"I₂",br:"l1",x:160,y:160,d:"r"},{n:"I₃",br:"mid",x:380,y:70,d:"r"},{n:"I₄",br:"u2",x:605,y:70,d:"r"},{n:"I₅",br:"l2",x:475,y:160,d:"r"},{n:"I₆",br:"r",x:720,y:175,d:"d"}],
  vals:function(){var a=rnd(.2,1,.1),b=rnd(.2,1,.1),c=rnd(.1,+(a+b-.1).toFixed(1),.1);return {phi:{n:0,a:rnd(1,6,.5),p:0},br:{u1:a,l1:b,u2:c},fix:function(ph){ph.p=ph.a+rnd(1,6,.5);}};},
  vU:[["U","U₁","U₃"],["U₂","U₄"],["U","U₁"]],vI:[["I₁","I₂","I₄"],["I","I₂","I₅"],["I₃","I₁","I₅"]]});
/* Stufe 3: drei Zweige, unten weiter verzweigt */
T.push({id:"leiter",name:"Verschachtelte Schaltung",level:3,w:740,h:385,
  segs:[{net:"p",br:"f",pts:[[340,320],[60,320],[60,120],[120,120]]},{net:"p",br:null,pts:[[120,50],[120,230]]},
    {net:"p",br:"t",pts:[[120,50],[230,50]]},{net:"a",br:"t",pts:[[290,50],[450,50]]},{net:"n",br:"t",pts:[[510,50],[620,50]]},
    {net:"p",br:"m",pts:[[120,120],[340,120]]},{net:"n",br:"m",pts:[[400,120],[620,120]]},
    {net:"p",br:"b",pts:[[120,230],[170,230]]},{net:"k",br:"b",pts:[[230,230],[290,230]]},
    {net:"k",br:"c5",pts:[[290,230],[290,195],[370,195]]},{net:"n",br:"c5",pts:[[430,195],[510,195],[510,230]]},
    {net:"k",br:"c6",pts:[[290,230],[290,265],[370,265]]},{net:"n",br:"c6",pts:[[430,265],[510,265],[510,230]]},
    {net:"n",br:"b",pts:[[510,230],[620,230]]},{net:"n",br:null,pts:[[620,50],[620,230]]},
    {net:"n",br:"r",pts:[[620,120],[680,120],[680,320],[400,320]]}],
  parts:[{id:"Q",t:"source",x:370,y:320,a:"p",b:"n",u:"U"},{id:"L1",t:"lamp",x:260,y:50,a:"p",b:"a",u:"U₁"},{id:"L2",t:"lamp",x:480,y:50,a:"a",b:"n",u:"U₂"},{id:"L3",t:"lamp",x:370,y:120,a:"p",b:"n",u:"U₃"},
    {id:"L4",t:"lamp",x:200,y:230,a:"p",b:"k",u:"U₄"},{id:"L5",t:"lamp",x:400,y:195,a:"k",b:"n",u:"U₅"},{id:"L6",t:"lamp",x:400,y:265,a:"k",b:"n",u:"U₆"}],
  dots:[[120,120],[620,120],[290,230],[510,230]],
  nodes:[{id:"K1",x:120,y:120,bus:[120,50,120,230],in:["f"],out:["t","m","b"],name:"Knoten links"},{id:"K2",x:290,y:230,in:["b"],out:["c5","c6"],name:"Knoten unten links"},
    {id:"K3",x:510,y:230,in:["c5","c6"],out:["b"],name:"Knoten unten rechts"},{id:"K4",x:620,y:120,bus:[620,50,620,230],in:["t","m","b"],out:["r"],name:"Knoten rechts"},{id:"Q",x:370,y:320,in:["r"],out:["f"],name:"Quelle"}],
  il:[{n:"I",br:"f",x:200,y:320,d:"l"},{n:"I₁",br:"t",x:370,y:50,d:"r"},{n:"I₂",br:"m",x:230,y:120,d:"r"},{n:"I₃",br:"b",x:565,y:230,d:"r"},{n:"I₄",br:"c5",x:335,y:195,d:"r"},{n:"I₅",br:"c6",x:335,y:265,d:"r"},{n:"I₆",br:"r",x:680,y:280,d:"d"}],
  vals:function(){var u=pick([9,12,12.6,18,24]),uk=rnd(1,u-1,.5),u1=rnd(1,u-1,.5);return {phi:{p:u,a:u-u1,k:uk,n:0},br:{t:rnd(.1,1.2,.1),m:rnd(.1,1.2,.1),c5:rnd(.1,.8,.1),c6:rnd(.1,.8,.1)}};},
  vU:[["U","U₁","U₅"],["U₃","U₂","U₄"],["U₁","U₂","U₆"]],vI:[["I₁","I₂","I₄","I₅"],["I","I₁","I₂","I₄"],["I₆","I₃","I₂","I₅"]]});

/* fehlende Zweigwerte ergänzen (Summen an den Knoten) */
function complete(t,v){
  var br=v.br,changed=true,guard=0;
  while(changed&&guard++<20){changed=false;
    t.nodes.forEach(function(n){var all=n.in.concat(n.out),unk=all.filter(function(b){return br[b]==null;});
      if(unk.length!==1||n.in.indexOf(unk[0])>=0&&n.out.indexOf(unk[0])>=0)return;
      var si=n.in.reduce(function(s,b){return s+(br[b]||0);},0),so=n.out.reduce(function(s,b){return s+(br[b]||0);},0);
      br[unk[0]]=+(n.in.indexOf(unk[0])>=0?so-si:si-so).toFixed(2);changed=true;});}
  return v;
}
/* Eine Aufgabe: Vorlage, Werte, gegebene und gesuchte Größen */
function make(t,mode){
  var v=complete(t,t.vals()),q={};if(v.fix)v.fix(v.phi);
  t.parts.forEach(function(p){q[p.u]=+(v.phi[p.a]-v.phi[p.b]).toFixed(2);});
  t.il.forEach(function(l){q[l.n]=v.br[l.br];});
  var names=mode==="U"?t.parts.map(function(p){return p.u;}):t.il.map(function(l){return l.n;});
  var giv=pick(mode==="U"?t.vU:t.vI);
  return {t:t,mode:mode,v:v,q:q,given:giv,ask:names.filter(function(n){return giv.indexOf(n)<0;})};
}

/* ================= Schaltungs-Generator für Spannungen =================
   Baut aus Blöcken eine geschlossene Schaltung: oben eine Reihe von Blöcken (einzelne Lampe
   oder Parallelgruppe mit 2–3 Zweigen zu je 1–2 Lampen), unten die Quelle, wahlweise eine
   Lampe in der Rückleitung. Danach werden so wenige Spannungen vorgegeben, dass alles
   gerade noch eindeutig bestimmbar ist (plus ein paar zusätzliche, je nach Stufe). */
function genPlan(level){
  var r=Math.random,blocks=[],bottom=false;
  function grp(k,maxL){var b=[];for(var i=0;i<k;i++)b.push(1+(maxL>1&&r()<.45?1:0));return {t:"par",br:b};}
  if(level===1){
    if(r()<.5){var n=2+Math.floor(r()*2);for(var i=0;i<n;i++)blocks.push({t:"one"});bottom=r()<.5;}
    else blocks.push(grp(2+(r()<.4?1:0),1));
  }else if(level===2){
    var g=grp(2+(r()<.35?1:0),2),pre=r()<.7,post=r()<.6;if(!pre&&!post)pre=true;
    if(pre)blocks.push({t:"one"});blocks.push(g);if(post)blocks.push({t:"one"});bottom=r()<.35;
  }else{
    var g1=grp(2+(r()<.5?1:0),2),g2=grp(2,2),mid=r()<.6;
    blocks.push(g1);if(mid)blocks.push({t:"one"});blocks.push(g2);if(r()<.4)blocks.unshift({t:"one"});bottom=r()<.4;
  }
  return {blocks:blocks,bottom:bottom};
}
function sub(n){return String(n).replace(/\d/g,function(c){return "₀₁₂₃₄₅₆₇₈₉".charAt(+c);});}
function shuffle(a){return a.sort(function(){return Math.random()-.5;});}
/* Teilt eine Gesamtstromstärke (in Zehntel A) zufällig in k positive Teile */
function split10(tot,k){var cuts=[];while(cuts.length<k-1){var c=1+Math.floor(Math.random()*(tot-1));if(cuts.indexOf(c)<0)cuts.push(c);}
  cuts.sort(function(x,y){return x-y;});var r=[],last=0;cuts.concat([tot]).forEach(function(c){r.push(c-last);last=c;});return r.map(function(x){return x/10;});}
var LW=110,PAD=50,GX=30;
function widthOf(pl){var x=60;pl.blocks.forEach(function(b,bi){x+=b.t==="one"?LW+GX:(bi===0?60:pl.blocks[bi-1].t==="par"?110:50)+LW*Math.max.apply(null,b.br)+2*PAD;});var w=x+80;return pl.bottom?Math.max(w,560):w;}
function lampsOf(pl){var n=pl.bottom?1:0;pl.blocks.forEach(function(b){n+=b.t==="one"?1:b.br.reduce(function(a,c){return a+c;},0);});return n;}
/* Baut eine komplette Schaltung mit Potenzialen (U) und Zweigströmen (I) */
function genCirc(level){
  var plan,cap=[0,4,6,8][level];
  do{plan=genPlan(level);}while(lampsOf(plan)>cap||widthOf(plan)>900);
  var Y0=70,DY=90,rows=1,X=60;
  plan.blocks.forEach(function(b){if(b.t==="par")rows=Math.max(rows,b.br.length);});
  var YB=Y0+DY*(rows-1)+(rows>1?100:150);
  var segs=[],parts=[],dots=[],nodes=[],labs=[],phiRel={p:0},br={},netN=0,lampN=0,brN=0,grpN=0;
  function net(){return "n"+(netN++);}
  function lamp(x,y,a,b){lampN++;parts.push({id:"L"+lampN,t:"lamp",x:x,y:y,a:a,b:b,u:"U"+sub(lampN)});}
  function add(n,b,pts){segs.push({net:n,br:b,pts:pts});}
  var groups=plan.blocks.filter(function(b){return b.t==="par";}),kmax=0;groups.forEach(function(g){kmax=Math.max(kmax,g.br.length);});
  var I10=Math.max(kmax+1,3)+Math.floor(Math.random()*(19-Math.max(kmax+1,3))),Itot=I10/10;
  var drops=plan.blocks.map(function(){return rnd(1,6,.5);}),dBot=plan.bottom?rnd(1,5,.5):0;
  var cur="p",mb="m0",first=[[0,YB],[X,YB],[X,Y0]],path=first,x=X,pendLab=null;
  br[mb]=Itot;
  function startAt(xs){if(pendLab){labs.push({br:pendLab.br,x:Math.round((pendLab.x+xs)/2),y:Y0,d:"r"});pendLab=null;}}
  plan.blocks.forEach(function(b,bi){
    var d=drops[bi];
    if(b.t==="one"){var cx=x+LW/2+GX;startAt(cx-30);path.push([cx-30,Y0]);add(cur,mb,path);var nn=net();phiRel[nn]=phiRel[cur]-d;lamp(cx,Y0,cur,nn);cur=nn;path=[[cx+30,Y0]];x=cx+LW/2;
      if(!groups.length&&bi<plan.blocks.length-1)pendLab={br:mb,x:cx+30};}
    else{
      grpN++;var m=Math.max.apply(null,b.br),xj=x+(bi===0?60:plan.blocks[bi-1].t==="par"?110:50),xr=xj+LW*m+2*PAD,nOut=net(),yl=Y0+DY*(b.br.length-1);phiRel[nOut]=phiRel[cur]-d;
      startAt(xj);path.push([xj,Y0]);add(cur,mb,path);dots.push([xj,Y0]);dots.push([xr,Y0]);
      var afterG=bi>0&&plan.blocks[bi-1].t==="par",cs=split10(I10,b.br.length),rowBr=[];
      b.br.forEach(function(nl,ri){
        var y=Y0+DY*ri,rb="b"+(brN++);rowBr.push(rb);br[rb]=cs[ri];
        if(ri>0){add(cur,null,[[xj,y-DY],[xj,y]]);if(ri<b.br.length-1)dots.push([xj,y]);}
        var step=LW*m/nl,cn=cur,pts=[[xj,y]];
        var splits=nl===2?[rnd(.5,d-.5>.5?d-.5:.5,.5)]:[];
        for(var k=0;k<nl;k++){var cx=xj+PAD+step*(k+.5);if(k===0&&!(ri===0&&afterG))labs.push({br:rb,x:Math.round(cx-62),y:y,d:"r"});if(k===nl-1&&ri===0&&afterG)labs.push({br:rb,x:Math.round(Math.min(cx+62,xr-37)),y:y,d:"r"});
          pts.push([cx-30,y]);add(cn,rb,pts);
          var nx=k===nl-1?nOut:net();if(k<nl-1)phiRel[nx]=phiRel[cn]-splits[k];lamp(cx,y,cn,nx);cn=nx;pts=[[cx+30,y]];}
        pts.push([xr,y]);add(nOut,rb,pts);
        if(ri>0){add(nOut,null,[[xr,y],[xr,y-DY]]);if(ri<b.br.length-1)dots.push([xr,y]);}
      });
      var nm=groups.length===1?["Knoten links","Knoten rechts"]:grpN===1?["Knoten links","Knoten Mitte links"]:["Knoten Mitte rechts","Knoten rechts"];
      var nb="m"+grpN;br[nb]=Itot;
      nodes.push({id:"K"+(2*grpN-1),x:xj,y:(Y0+yl)/2,bus:[xj,Y0,xj,yl],in:[mb],out:rowBr,name:nm[0]});
      nodes.push({id:"K"+(2*grpN),x:xr,y:(Y0+yl)/2,bus:[xr,Y0,xr,yl],in:rowBr,out:[nb],name:nm[1]});
      mb=nb;cur=nOut;path=[[xr,Y0]];x=xr;pendLab={br:mb,x:xr};
    }
  });
  var W=x+80;if(plan.bottom)W=Math.max(W,560);
  var XR=W-20,xs0=Math.round((X+XR)/2/10)*10-(plan.bottom?60:0);
  first[0]=[xs0-30,YB];
  if(pendLab){pendLab=null;}
  labs.push({br:mb,x:XR,y:Math.round((rows>1?Y0+DY*(rows-1)+YB:Y0+YB)/2/5)*5,d:"d"});
  path.push([XR,Y0]);path.push([XR,YB]);
  if(plan.bottom){var bx=Math.round((xs0+XR)/2);path.push([bx+30,YB]);add(cur,mb,path);var nn2=net();phiRel[nn2]=phiRel[cur]-dBot;lamp(bx,YB,cur,nn2);cur=nn2;path=[[bx-30,YB]];}
  path.push([xs0+30,YB]);add(cur,mb,path);
  parts.unshift({id:"Q",t:"source",x:xs0,y:YB,a:"p",b:cur,u:"U"});
  nodes.push({id:"Q",x:xs0,y:YB,in:[mb],out:["m0"],name:"Quelle"});
  labs.unshift({br:"m0",x:Math.round((X+xs0-30)/2),y:YB,d:"l"});
  var il=labs.map(function(l,i){return {n:"I"+(i?sub(i):""),br:l.br,x:l.x,y:l.y,d:l.d};});
  var phi={},base=phiRel[cur];Object.keys(phiRel).forEach(function(k){phi[k]=+(phiRel[k]-base).toFixed(2);});
  var t={id:"gen",name:"Zufallsschaltung",level:level,w:W,h:YB+60,segs:segs,parts:parts,dots:dots,nodes:nodes,il:il};
  var q={};parts.forEach(function(p){q[p.u]=+(phi[p.a]-phi[p.b]).toFixed(2);});il.forEach(function(l){q[l.n]=br[l.br];});
  return {t:t,v:{phi:phi,br:br},q:q};
}
/* Wählt möglichst wenige gegebene Größen, so dass alles bestimmbar ist; dann so viele dazu, dass höchstens maxAsk gesucht sind */
function chooseGiven(names,solvable,level){
  var giv={};names.forEach(function(n){giv[n]=1;});
  shuffle(names.slice()).forEach(function(n){delete giv[n];if(!solvable(giv))giv[n]=1;});
  var maxAsk=level===1?2:level===2?3:4,rest=shuffle(names.filter(function(n){return !giv[n];}));
  while(rest.length>maxAsk)giv[rest.pop()]=1;
  return {given:names.filter(function(n){return giv[n];}),ask:names.filter(function(n){return !giv[n];})};
}
function genU(level){
  var c=genCirc(level),t=c.t,parts=t.parts;
  function solvable(giv){var par={};function f(x){while(par[x]!=null&&par[x]!==x)x=par[x];return x;}
    parts.forEach(function(p){if(giv[p.u]){var a=f(p.a),b=f(p.b);if(a!==b)par[a]=b;}});
    return parts.every(function(p){return f(p.a)===f(p.b);});}
  var g=chooseGiven(parts.map(function(p){return p.u;}),solvable,level);
  return {t:t,mode:"U",v:c.v,q:c.q,given:g.given,ask:g.ask};
}
function genI(level){
  var c=genCirc(level),t=c.t;
  function solvable(giv){var k={};t.il.forEach(function(l){if(giv[l.n])k[l.br]=1;});var ch=true;
    while(ch){ch=false;t.nodes.forEach(function(n){var all=n.in.concat(n.out),u=all.filter(function(b){return !k[b];});
      if(u.length===1&&!(n.in.indexOf(u[0])>=0&&n.out.indexOf(u[0])>=0)){k[u[0]]=1;ch=true;}});}
    return t.il.every(function(l){return k[l.br];});}
  var g=chooseGiven(t.il.map(function(l){return l.n;}),solvable,level);
  return {t:t,mode:"I",v:c.v,q:c.q,given:g.given,ask:g.ask};
}

/* ---------- Zeichnen ---------- */
function ptsD(p){return "M"+p.map(function(x){return x[0]+" "+x[1];}).join("L");}
function mid(p){/* Mitte des längsten Teilstücks */
  var best=0,m=p[0];for(var i=1;i<p.length;i++){var dx=p[i][0]-p[i-1][0],dy=p[i][1]-p[i-1][1],l=Math.abs(dx)+Math.abs(dy);if(l>best){best=l;m=[(p[i][0]+p[i-1][0])/2,(p[i][1]+p[i-1][1])/2];}}return m;}
function arrowI(l,txt,cls,W){
  /* Beschriftungspfeil neben der Leitung (wie im Heft): waagrecht darüber, senkrecht seitlich */
  var dx={r:1,l:-1,u:0,d:0}[l.d],dy={r:0,l:0,u:-1,d:1}[l.d],inside=dy&&W&&l.x>W/2,ox=dy?(inside?-12:12):0,oy=dy?0:-12;
  var x=l.x+ox,y=l.y+oy,x1=x-dx*15,y1=y-dy*15,x2=x+dx*15,y2=y+dy*15;
  var h='<g class="iarr '+(cls||"")+'"><path d="M'+x1+' '+y1+'L'+(x2-dx*4)+' '+(y2-dy*4)+'" stroke="var(--i)" stroke-width="2.5"/><g class="farr">'+head(x2-dx*4,y2-dy*4,dx,dy)+'</g>';
  var tx=dy?(inside?x-10:x+10):x,ty=dy?y+5:y-9,anc=dy?(inside?"end":"start"):"middle";
  h+='<text x="'+tx+'" y="'+ty+'" text-anchor="'+anc+'" class="qlab" fill="var(--i)">'+txt+'</text></g>';return h;
}
function arrowU(p,txt,cls,t){
  /* Spannungspfeil zeigt vom höheren zum niedrigeren Potenzial (+ nach −) */
  var below=p.t==="source",y=below?p.y+30:p.y-27,left=1;
  if(t&&p.t!=="source")t.segs.forEach(function(s){[s.pts[0],s.pts[s.pts.length-1]].forEach(function(q){if(Math.abs(q[1]-p.y)<1&&Math.abs(q[0]-(p.x-30))<1)left=s.net===p.a?1:-1;});});
  var x1=p.x-26*left,x2=p.x+26*left;
  return '<g class="uarr '+(cls||"")+'"><path d="M'+x1+' '+y+'L'+(x2-6*left)+' '+y+'" stroke="var(--u)" stroke-width="2.5"/><path d="M'+x2+' '+y+'l'+(-9*left)+' -5v10z" fill="var(--u)"/><text x="'+p.x+'" y="'+(below?y+19:y-7)+'" text-anchor="middle" class="qlab" fill="var(--u)">'+txt+'</text></g>';
}
/* Stromfluss: bekannte Zweige werden rot nachgezeichnet, je gerades Stück eine Pfeilspitze (überall gleich groß).
   avoid: Punkte der Beschriftungspfeile, dort keine zweite Spitze. */
function head(x,y,ux,uy){var px=-uy,py=ux;return '<path d="M'+(x+ux*6)+' '+(y+uy*6)+'L'+(x-ux*5+px*6.5)+' '+(y-uy*5+py*6.5)+'L'+(x-ux*5-px*6.5)+' '+(y-uy*5-py*6.5)+'z"/>';}
function arrowsAlong(p,avoid){
  var h='<path class="fwire" d="'+ptsD(p)+'"/><g class="farr">';
  for(var i=1;i<p.length;i++){var x0=p[i-1][0],y0=p[i-1][1],dx=p[i][0]-x0,dy=p[i][1]-y0,L=Math.abs(dx)+Math.abs(dy);if(L<56)continue;
    var ux=dx/L,uy=dy/L,x=x0+dx/2,y=y0+dy/2;
    if((avoid||[]).some(function(a){return Math.abs(a[0]-x)+Math.abs(a[1]-y)<40;}))continue;
    h+=head(x,y,ux,uy);}
  return h+'</g>';
}
/* opt: colors{segIndex:farbe}, flow{br:true}, imax, labels:"U"|"I"|"none", val{name:text}, tapSeg, tapNode, tapPart, spots, sel, extra, names */
function draw(t,opt){
  opt=opt||{};var h='<svg class="circ" viewBox="0 0 '+t.w+' '+t.h+'" role="img" aria-label="Schaltplan">';
  t.nodes.forEach(function(n){if(n.bus&&opt.selNode===n.id)h+='<rect x="'+(n.bus[0]-14)+'" y="'+(n.bus[1]-14)+'" width="28" height="'+(n.bus[3]-n.bus[1]+28)+'" rx="14" fill="var(--glow)" opacity=".55"/>';});
  t.segs.forEach(function(s,i){var c=opt.colors&&opt.colors[i];h+='<path d="'+ptsD(s.pts)+'" class="wire'+(c?" col":"")+(opt.bad&&opt.bad[i]?" bad":"")+'" style="'+(c?"stroke:"+c:"")+'"/>';});
  if(opt.flow){var av=opt.labels==="I"?t.il.map(function(l){return [l.x,l.y];}):[];t.segs.forEach(function(s){if(!s.br)return;var st=opt.flow[s.br];if(st==null||st==="?")return;h+=arrowsAlong(s.pts,av);});}
  t.parts.forEach(function(p){h+=sym(p.t,p.x,p.y,0,{lit:opt.lit});
    if(opt.names&&p.t==="lamp")h+='<text x="'+p.x+'" y="'+(p.y+30)+'" text-anchor="middle" class="pname">'+p.id+'</text>';});
  (t.dots||[]).forEach(function(d){h+='<circle cx="'+d[0]+'" cy="'+d[1]+'" r="4.5" fill="var(--ink)"/>';});
  if(opt.extra)h+=opt.extra;
  if(opt.labels==="U")t.parts.forEach(function(p){var v=opt.val&&opt.val[p.u];h+=arrowU(p,p.u+(v!=null?" = "+v:""),opt.hl===p.u?"hl":"",t);});
  if(opt.labels==="I")t.il.forEach(function(l){var v=opt.val&&opt.val[l.n];h+=arrowI(l,l.n+(v!=null?" = "+v:""),opt.hl===l.n?"hl":"",t.w);});
  if(opt.tapSeg)t.segs.forEach(function(s,i){h+='<path d="'+ptsD(s.pts)+'" class="tapw" data-seg="'+i+'"/>';});
  if(opt.tapNode)t.nodes.forEach(function(n){h+='<circle cx="'+n.x+'" cy="'+n.y+'" r="'+(n.id==="Q"?28:16)+'" class="tapn'+(opt.selNode===n.id?" on":"")+'" data-node="'+n.id+'" tabindex="0" role="button" aria-label="'+n.name+' ansehen"/>';});
  if(opt.spots)opt.spots.forEach(function(sp,i){h+='<circle cx="'+sp.x+'" cy="'+sp.y+'" r="13" class="spot" data-spot="'+i+'" tabindex="0" role="button" aria-label="Messstelle '+(i+1)+'"/>';});
  if(opt.tapPart)t.parts.forEach(function(p){h+='<rect x="'+(p.x-32)+'" y="'+(p.y-22)+'" width="64" height="44" rx="10" class="tapp" data-part="'+p.id+'" tabindex="0" role="button" aria-label="'+(p.t==="source"?"Quelle":p.id)+'"/>';});
  return h+'</svg>';
}
/* Spannungs-Treppe: Farben nach Potenzial, Bauteile als Klammern */
function ladder(t,phi,colOf,known,opt){
  opt=opt||{};var nets=Object.keys(phi).sort(function(a,b){return phi[b]-phi[a];}),L=nets.length,top=24,step=Math.min(70,200/(L-1)),W=60+t.parts.length*62,H=top*2+step*(L-1);
  var y={};nets.forEach(function(n,i){y[n]=top+i*step;});
  var h='<svg class="ladder" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Spannungs-Treppe">';
  nets.forEach(function(n){h+='<rect x="6" y="'+(y[n]-6)+'" width="'+(W-12)+'" height="12" rx="6" fill="'+colOf[n]+'"/>';});
  var parts=t.parts.slice().sort(function(a,b){return (a.t==="source")-(b.t==="source")||(y[a.a]-y[b.a])||(y[b.b]-y[a.b]);});
  parts.forEach(function(p,i){var x=40+i*62,y1=y[p.a],y2=y[p.b],k=known[p.u],src=p.t==="source";
    h+='<path d="M'+(x-8)+' '+y1+'H'+x+'V'+y2+'H'+(x-8)+'" fill="none" stroke="'+(src?"var(--ink)":"var(--u)")+'" stroke-width="3"/>';
    h+='<text x="'+(x+5)+'" y="'+((y1+y2)/2-3)+'" class="qlab" fill="var(--u)">'+p.u+'</text><text x="'+(x+5)+'" y="'+((y1+y2)/2+15)+'" class="qval">'+(k!=null?k:"?")+'</text>';});
  return h+'</svg>';
}

SW.SCH={T:T,make:make,genU:genU,genI:genI,genCirc:genCirc,draw:draw,ladder:ladder,fx:fx,rnd:rnd,pick:pick,mid:mid,ptsD:ptsD,complete:complete};
})();
