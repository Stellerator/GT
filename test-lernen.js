// Browser-Test Heft + Karteikarten (Edge headless): node test-lernen.js
// Prüft: Reiterleiste, Heft (Kapitel, Skizzen, Formeln, Ich-kann), Druck-PDF, Karteikarten (Auswahl, fällige Karten, Reihe), iPad-Hochformat.
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const { start } = require('./serve.js');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\EdgeCore\\158.0.4370.33\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PORT = 8200 + Math.floor(Math.random() * 100), DBG = 9900 + Math.floor(Math.random() * 90);
const SHOTS = path.join(__dirname, 'test-bilder'); fs.mkdirSync(SHOTS, { recursive: true });
let ok = 0, bad = 0;
const T = (c, m) => { if (c) ok++; else { bad++; console.log('FEHLER: ' + m); } };

(async () => {
  execFileSync('node', ['bauen.js'], { cwd: __dirname, stdio: 'ignore' });
  const srv = start(PORT);
  const udd = path.join(__dirname, '.edge-tmp', String(DBG));
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + DBG, '--user-data-dir=' + udd, 'about:blank'], { stdio: 'ignore' });
  const kill = async () => { try { proc.kill(); } catch (e) { /* egal */ } srv.close(); await sleep(300); try { fs.rmSync(path.join(__dirname, '.edge-tmp'), { recursive: true, force: true }); } catch (e) { /* egal */ } };
  setTimeout(async () => { console.log('FEHLER: Zeitüberschreitung'); await kill(); process.exit(2); }, 120000);
  try {
    let tabs = null;
    for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch('http://127.0.0.1:' + DBG + '/json')).json(); } catch (e) { await sleep(250); } }
    const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0; const pend = new Map(), errs = [];
    ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text); });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (expr) => { try { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result && r.result.result ? r.result.result.value : undefined; } catch (e) { return undefined; } };
    const shot = async (n, voll) => { const p = { format: 'png' }; if (voll) { p.captureBeyondViewport = true; } const s = await send('Page.captureScreenshot', p); fs.writeFileSync(path.join(SHOTS, n), Buffer.from(s.result.data, 'base64')); };
    const groesse = (w, h) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
    await send('Runtime.enable'); await send('Page.enable');
    await send('Page.addScriptToEvaluateOnNewDocument', { source: 'window.print=()=>{window.__gedruckt=(window.__gedruckt||0)+1}' });
    await groesse(1180, 820);                                   // iPad 11" quer
    const url = 'http://127.0.0.1:' + PORT + '/';
    await send('Page.navigate', { url }); await sleep(1500);
    await ev("localStorage.clear()"); await send('Page.navigate', { url }); await sleep(1500);

    // 1. Reiterleiste
    T((await ev("document.querySelectorAll('#tabbar button').length")) === 3, 'drei Reiter');
    T((await ev("!document.getElementById('home').hidden && document.querySelectorAll('.tile').length")) === 5, 'Start auf Apps mit 5 Kacheln');
    await shot('l_apps.png');

    // 2. Heft
    await ev("document.querySelector('[data-tab=heft]').click()"); await sleep(300);
    T((await ev("document.getElementById('home').hidden && !document.getElementById('pHeft').hidden")) === true, 'Heft sichtbar, Apps versteckt');
    T((await ev("document.querySelectorAll('#pHeft .hleiste .chip').length")) === 5, '4 Kapitel + Alle');
    T((await ev("document.querySelectorAll('#pHeft .hblatt').length")) === 1, 'ein Blatt (Kapitel 1)');
    await ev("[...document.querySelectorAll('#pHeft .hleiste .chip')].pop().click()"); await sleep(300);
    T((await ev("document.querySelectorAll('#pHeft .hblatt').length")) === 4, 'Alle Kapitel: 4 Blätter');
    T((await ev("document.querySelectorAll('#pHeft svg.hs').length")) === 11, '11 Skizzen');
    T((await ev("document.querySelectorAll('#pHeft .hlade').length")) === 0, 'keine fehlende Skizze');
    T((await ev("document.querySelectorAll('#pHeft .hformel').length")) >= 7, 'gerahmte Formeln');
    T((await ev("document.querySelectorAll('#pHeft .fr').length")) >= 2, 'Brüche gesetzt');
    T((await ev("/\\{|\\|/.test([...document.querySelectorAll('#pHeft .hf')].map(e=>e.textContent).join(''))")) === false, 'kein roher Bruch-Code');
    T((await ev("document.querySelectorAll('#pHeft .habs.tief').length")) === 1, 'ein Vertiefungsabschnitt');
    T((await ev("document.body.innerText.includes('Formelsammlung')")) === false, 'kein Verweis auf Formelsammlung');
    // Skizzen: Texte innerhalb des Bildes (kein Abschneiden)
    const raus = await ev("[...document.querySelectorAll('#pHeft svg.hs')].flatMap(s=>{const vb=s.viewBox.baseVal;return [...s.querySelectorAll('text,rect,circle,line,path,ellipse')].filter(e=>{const b=e.getBBox();return b.x<-2||b.y<-2||b.x+b.width>vb.width+2||b.y+b.height>vb.height+2}).map(e=>s.getAttribute('aria-label')+': '+(e.textContent||e.tagName))})");
    T(Array.isArray(raus) && raus.length === 0, 'Skizzen-Elemente im Bild: ' + JSON.stringify(raus));
    // überlappende Texte in Skizzen
    const ueber = await ev("[...document.querySelectorAll('#pHeft svg.hs')].flatMap(s=>{const t=[...s.querySelectorAll('text')].map(e=>[e,e.getBBox()]);const r=[];for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const a=t[i][1],b=t[j][1];if(a.x<b.x+b.width-1&&b.x<a.x+a.width-1&&a.y<b.y+b.height-1&&b.y<a.y+a.height-1)r.push(s.getAttribute('aria-label')+': '+t[i][0].textContent+' / '+t[j][0].textContent)}return r})");
    T(Array.isArray(ueber) && ueber.length === 0, 'keine überlappenden Skizzentexte: ' + JSON.stringify(ueber));
    for (let k = 1; k <= 4; k++) {
      await ev("document.querySelectorAll('#pHeft .hleiste .chip')[" + (k - 1) + "].click()"); await sleep(250);
      const h = await ev("document.getElementById('pHeft').scrollHeight");
      await groesse(1180, Math.min(h + 20, 9000)); await sleep(250); await shot('l_heft_k' + k + '.png'); await groesse(1180, 820);
    }
    // Ich-kann
    await ev("[...document.querySelectorAll('#pHeft .seg button')].find(b=>b.textContent==='Ich kann').click()"); await sleep(250);
    T((await ev("document.querySelectorAll('#pHeft .iktab tbody tr:not(.ikkap)').length")) === 22, 'Ich-kann: 22 Sätze');
    await shot('l_ichkann.png');
    await ev("[...document.querySelectorAll('#pHeft .seg button')].find(b=>b.textContent==='Heft').click()"); await sleep(200);
    // Zustand bleibt nach Neuladen
    await send('Page.navigate', { url }); await sleep(1500);
    T((await ev("!document.getElementById('pHeft').hidden && document.querySelector('#pHeft .chip[aria-pressed=true]').textContent.includes('Kraftstoß')")) === true, 'Reiter und Kapitel bleiben nach Neuladen');

    // 3. Druckansicht als PDF
    await send('Page.navigate', { url: url + '?druck=impuls:alle' }); await sleep(1800);
    T((await ev("document.getElementById('tabbar').hidden && document.querySelectorAll('#pHeft .hblatt').length")) === 4, 'Druckansicht: 4 Blätter, ohne Reiter');
    T((await ev("window.__gedruckt")) === 1, 'Druckansicht ruft Drucken selbst auf');
    const pdf = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
    fs.writeFileSync(path.join(SHOTS, 'l_heft.pdf'), Buffer.from(pdf.result.data, 'base64'));
    await send('Page.navigate', { url: url + '?druck=impuls:ichkann' }); await sleep(1500);
    const pdf2 = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: true });
    fs.writeFileSync(path.join(SHOTS, 'l_ichkann.pdf'), Buffer.from(pdf2.result.data, 'base64'));

    // 4. Karteikarten
    await send('Page.navigate', { url }); await sleep(1500);
    await ev("document.querySelector('[data-tab=karten]').click()"); await sleep(300);
    T((await ev("document.querySelectorAll('#pKarten .kgrp').length")) === 4, 'Karten: 4 Kapitelgruppen');
    T((await ev("document.querySelector('#pKarten .kzahl').textContent")) === '54 von 54 Karten gewählt · 54 fällig', 'alle 54 gewählt und fällig');
    await shot('l_karten_wahl.png');
    await ev("document.querySelectorAll('#pKarten .kklab input')[1].click()"); await sleep(100);
    T((await ev("document.querySelector('#pKarten .kzahl').textContent")) === '42 von 54 Karten gewählt · 42 fällig', 'Kapitel 2 abgewählt (12 Karten)');
    await ev("document.querySelectorAll('#pKarten .kauf')[0].click()"); await sleep(100);
    T((await ev("document.querySelectorAll('#pKarten .kliste')[0].hidden")) === false, 'Einzelauswahl aufklappbar');
    await ev("document.querySelector('#pKarten .kstart .btn.big').click()"); await sleep(250);
    T((await ev("document.querySelector('#pKarten .kherk').textContent")) === 'Impuls & Stöße · Kapitel 1', 'erste Karte aus Kapitel 1');
    await ev("document.querySelector('#pKarten .kknoepfe .btn').click()"); await sleep(200);
    T((await ev("document.querySelectorAll('#pKarten .kbew').length")) === 4, 'fällige Karten: 4 Bewertungen');
    await shot('l_karte_antwort.png');
    await ev("document.querySelector('#pKarten .kbew.gut').click()"); await sleep(150);
    T((await ev("JSON.parse(localStorage.getItem('gt-karten')).srs['imp-k1-traeg'].ivl")) === 1, 'Lernstand gespeichert (1 Tag)');
    T((await ev("document.querySelector('#pKarten .kfort').textContent")) === 'noch 41', 'eine Karte weniger');
    // Nochmal: Karte kommt ans Ende
    await ev("document.querySelector('#pKarten .kknoepfe .btn').click()"); await sleep(100);
    await ev("document.querySelector('#pKarten .kbew.nochmal').click()"); await sleep(100);
    T((await ev("document.querySelector('#pKarten .kfort').textContent")) === 'noch 41', 'Nochmal: Karte bleibt im Stapel');
    // Karte mit Skizze und Bruch
    T((await ev("(()=>{const w=window.GT_HEFTE[0].kapitel[2].karten.find(c=>c.id==='imp-k3-u');return !!w})()")) === true, 'Karte u-Formel vorhanden');
    // Reihe-Modus komplett durch Kapitel 3
    await ev("document.querySelector('#pKarten .lkopf .btn').click()"); await sleep(200);
    await ev("document.querySelectorAll('#pKarten .kklab input')[0].click(); document.querySelectorAll('#pKarten .kklab input')[3].click(); document.querySelectorAll('#pKarten .kmodus')[1].click()"); await sleep(100);
    T((await ev("document.querySelector('#pKarten .kzahl').textContent")) === '13 von 54 Karten gewählt', 'nur Kapitel 3 (13 Karten)');
    await ev("document.querySelector('#pKarten .kstart .btn.big').click()"); await sleep(200);
    let skizzeGesehen = false;
    for (let i = 0; i < 13; i++) {
      await ev("document.querySelector('#pKarten .kknoepfe .btn').click()"); await sleep(60);
      if (await ev("!!document.querySelector('#pKarten .kskizze svg')")) { if (!skizzeGesehen) await shot('l_karte_skizze.png'); skizzeGesehen = true; }
      if (await ev("document.querySelector('#pKarten .kr .fr')!==null")) await shot('l_karte_bruch.png');
      await ev("document.querySelector('#pKarten .kknoepfe .btn').click()"); await sleep(60);
    }
    T(skizzeGesehen, 'Karte mit Skizze gezeigt');
    T((await ev("document.querySelector('#pKarten .kende b').textContent")) === 'Geschafft!', 'Reihe: Ende erreicht');

    // 5. iPad hochkant und Handy
    await groesse(820, 1180); await ev("document.querySelector('[data-tab=heft]').click()"); await sleep(300); await shot('l_hoch_heft.png');
    await ev("document.querySelector('[data-tab=karten]').click()"); await sleep(300); await shot('l_hoch_karten.png');
    await groesse(390, 844); await ev("document.querySelector('[data-tab=heft]').click()"); await sleep(300); await shot('l_handy_heft.png');
    T((await ev("document.getElementById('pHeft').scrollWidth <= 392")) === true, 'Handy: kein waagerechtes Scrollen');
    await ev("document.querySelector('[data-tab=apps]').click()"); await sleep(200);
    T((await ev("!document.getElementById('home').hidden")) === true, 'zurück zu Apps');
    T(errs.length === 0, 'keine Fehler: ' + errs.join(' | '));
  } catch (e) { bad++; console.log('FEHLER: ' + e.stack); }
  await kill();
  console.log(bad ? bad + ' FEHLER, ' + ok + ' ok' : 'alle ' + ok + ' Prüfungen ok');
  process.exit(bad ? 1 : 0);
})();
