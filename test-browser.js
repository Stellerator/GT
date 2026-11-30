// Browser-Test (Edge headless): node test-browser.js
// Prüft: Kacheln, Info-Karte, Öffnen in der Hülle, Sperre (Redline), Service Worker, automatisches Update.
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const { start } = require('./serve.js');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\EdgeCore\\158.0.4370.33\\msedge.exe';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PORT = 8100 + Math.floor(Math.random() * 100), DBG = 9600 + Math.floor(Math.random() * 300);
const INFO = path.join(__dirname, 'inhalte', 'kupplung', 'info.json');
let ok = 0, bad = 0;
const T = (c, m) => { if (c) ok++; else { bad++; console.log('FEHLER: ' + m); } };

(async () => {
  const origInfo = fs.readFileSync(INFO, 'utf8');
  execFileSync('node', ['bauen.js'], { cwd: __dirname, stdio: 'ignore' });
  const srv = start(PORT);
  const udd = path.join(__dirname, '.edge-tmp', String(DBG));
  const proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + DBG, '--user-data-dir=' + udd, 'about:blank'], { stdio: 'ignore' });
  const kill = async () => { try { proc.kill(); } catch (e) { /* egal */ } srv.close(); fs.writeFileSync(INFO, origInfo); try { execFileSync('node', ['bauen.js'], { cwd: __dirname, stdio: 'ignore' }); } catch (e) { /* egal */ } await sleep(300); try { fs.rmSync(path.join(__dirname, '.edge-tmp'), { recursive: true, force: true }); } catch (e) { /* egal */ } };
  setTimeout(async () => { console.log('FEHLER: Zeitüberschreitung'); await kill(); process.exit(2); }, 90000);
  try {
    let tabs = null;
    for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch('http://127.0.0.1:' + DBG + '/json')).json(); } catch (e) { await sleep(250); } }
    const ws = new WebSocket(tabs.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener('open', r));
    let id = 0; const pend = new Map(), errs = [];
    ws.addEventListener('message', (m) => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); } else if (d.method === 'Runtime.exceptionThrown') errs.push(d.params.exceptionDetails.exception ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text); });
    const send = (method, params) => new Promise((r) => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async (expr) => { try { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); return r.result && r.result.result ? r.result.result.value : undefined; } catch (e) { return undefined; } };
    const shot = async (n) => { const s = await send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(__dirname, n), Buffer.from(s.result.data, 'base64')); };
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 780, deviceScaleFactor: 1, mobile: false });
    const url = 'http://127.0.0.1:' + PORT + '/';
    await send('Page.navigate', { url }); await sleep(1800);

    // 1. Übersicht
    T((await ev("document.querySelectorAll('.tile').length")) === 5, 'fünf Kacheln');
    await ev("fetch('inhalte/rueckstoss/index.html').then(r=>r.status)").then((s) => T(s === 200, 'Rückstoß-Rennen veröffentlicht'));
    T((await ev("[...document.querySelectorAll('.thema h2')].map(h=>h.textContent).join('|')")) === 'Kinematik|Impuls & Stöße|Werkzeuge', 'Themen in der Reihenfolge');
    T((await ev("document.querySelector('.tile.lock .tt').textContent")) === 'REDLINE', 'Redline gesperrt');
    T((await ev("!!document.querySelector('.tile:not(.lock) .neu')")) === true, 'Kupplung als NEU');
    await shot('t_home.png');

    // 2. Info-Karte und Öffnen
    await ev("document.querySelector('.tile:not(.lock)').click()");
    T((await ev("!document.getElementById('sheet').hidden")) === true, 'Info-Karte offen');
    T((await ev("document.querySelector('.sh-txt').textContent.length>40")) === true, 'Beschreibung sichtbar');
    await shot('t_sheet.png');
    await ev("document.getElementById('shOpen').click()"); await sleep(1500);
    T((await ev("!document.getElementById('viewer').hidden")) === true, 'Inhalt geöffnet');
    T((await ev("document.getElementById('vFrame').contentWindow.__K ? document.getElementById('vFrame').contentWindow.__K.LEVELS.length : 0")) === 10, 'Kupplung läuft im Rahmen (10 Level)');
    await shot('t_viewer.png');
    await ev("document.getElementById('vBack').click()"); await sleep(400);
    T((await ev("document.getElementById('viewer').hidden")) === true, 'zurück zur Übersicht');

    // 2b. TERM-INATOR im Rahmen (Thema Werkzeuge)
    T((await ev("[...document.querySelectorAll('.tile')].some(t=>t.textContent.includes('TERM-INATOR') && t.querySelector('.neu'))")) === true, 'TERM-INATOR-Kachel mit NEU');
    await ev("[...document.querySelectorAll('.tile')].find(t=>t.textContent.includes('TERM-INATOR')).click()");
    T((await ev("document.querySelector('.sh-txt').textContent.includes('umstellen')")) === true, 'TERM-INATOR-Beschreibung');
    await ev("document.getElementById('shOpen').click()"); await sleep(1500);
    T((await ev("(()=>{const w=document.getElementById('vFrame').contentWindow;return w.TU_STAGES?w.TU_STAGES.length:0})()")) === 29, 'TERM-INATOR läuft im Rahmen (29 Stufen)');
    T((await ev("(()=>{const w=document.getElementById('vFrame').contentWindow;w.TU_DEBUG.goStage(w.TU_DEBUG.STAGES[0]);return w.document.getElementById('ov').style.display==='flex'})()")) === true, 'TERM-INATOR: Mission 1 startet mit Lernkarte');
    await sleep(300); await shot('t_terminator.png');
    await ev("document.getElementById('vBack').click()"); await sleep(400);

    // 3. Sperre
    await ev("document.querySelector('.tile.lock').click()");
    T((await ev("document.getElementById('shOpen').disabled")) === true, 'Öffnen bei Redline gesperrt');
    T((await ev("document.querySelector('.sh-lock').textContent.includes('gesperrt')")) === true, 'Sperrtext');
    await shot('t_lock.png');
    await ev("document.getElementById('shClose').click()");
    T((await ev("fetch('inhalte/redline/index.html').then(r=>r.status)")) === 404, 'Redline-Datei nicht veröffentlicht (404)');
    T(!fs.existsSync(path.join(__dirname, 'docs', 'inhalte', 'redline', 'index.html')), 'Redline-Datei nicht in docs/');

    // 4. Service Worker
    await ev("navigator.serviceWorker.ready.then(()=>1)");
    const n1 = await ev("caches.keys().then(async k=>{const c=await caches.open(k[0]);return k.length+':'+(await c.keys()).length})");
    T(/^1:\d+$/.test(n1 || '') && +n1.split(':')[1] >= 10, 'Cache gefüllt: ' + n1);
    const v1 = await ev("document.getElementById('ver').textContent");

    // 5. Automatisches Update: Beschreibung ändern, neu bauen, Seite prüft selbst
    const info = JSON.parse(origInfo); info.beschreibung = 'UPDATE-TEST ' + info.beschreibung; fs.writeFileSync(INFO, JSON.stringify(info, null, 2));
    execFileSync('node', ['bauen.js'], { cwd: __dirname, stdio: 'ignore' });
    await ev("window.__GT.reg ? window.__GT.reg.update().then(()=>1) : 0");
    let v2 = v1;
    for (let i = 0; i < 40 && v2 === v1; i++) { await sleep(500); v2 = (await ev("document.getElementById('ver').textContent")) || v1; }
    T(v2 !== v1, 'Version hat sich automatisch aktualisiert: ' + v1 + ' → ' + v2);
    await sleep(600);
    T((await ev("document.getElementById('toast').hidden===false && document.getElementById('toast').textContent.startsWith('Aktualisiert')")) === true, 'Hinweis „Aktualisiert“');
    await ev("document.querySelector('.tile:not(.lock)').click()");
    T((await ev("document.querySelector('.sh-txt').textContent.startsWith('UPDATE-TEST')")) === true, 'neuer Inhalt sichtbar');
    T(errs.length === 0, 'keine Fehler: ' + errs.join(' | '));
  } catch (e) { bad++; console.log('FEHLER: ' + e.stack); }
  await kill();
  console.log(bad ? bad + ' FEHLER, ' + ok + ' ok' : 'alle ' + ok + ' Prüfungen ok');
  process.exit(bad ? 1 : 0);
})();
