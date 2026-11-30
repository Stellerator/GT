// Browser-Prüfstand (Edge headless über das DevTools-Protokoll, ohne Fremdpakete)
//   node shot.js "<hash>" <breite> <höhe> <ausgabe.png> [wartezeit_ms] ["js-zum-ausführen"]
// Gibt Konsolenfehler und window.__errs aus. Exit-Code 1 bei Fehlern.
const { spawn } = require('child_process');
const fs = require('fs'), path = require('path');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\EdgeCore\\157.0.4341.46\\msedge.exe';
const [hash = '', W = '420', H = '860', out = 'shot.png', wait = '1500', jsArg = ''] = process.argv.slice(2);
const js = jsArg.startsWith('@') ? fs.readFileSync(path.join(__dirname, jsArg.slice(1)), 'utf8') : jsArg;
const file = /^https?:/.test(process.env.FILE || '') ? process.env.FILE + (hash ? '#' + hash : '') : 'file:' + '///' + path.resolve(__dirname, process.env.FILE || 'docs/index.html').replace(/\\/g, '/') + (hash ? '#' + hash : '');
const port = 9300 + Math.floor(Math.random() * 500);
const udd = path.join(__dirname, '.edge-tmp', String(port));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));

let proc = null;
// WATCHDOG: bricht nach 100 s ab (einstellbar: WD=Sekunden), falls die Seite hängt, und beendet auch den Browser
setTimeout(() => { console.log('FEHLER: Zeitüberschreitung (Seite hängt?)'); try { proc && proc.kill(); } catch (e) { /* egal */ } process.exit(2); }, (+process.env.WD || 100) * 1000);

(async () => {
  proc = spawn(EDGE, ['--headless=new', '--disable-gpu', '--no-first-run', '--remote-debugging-port=' + port, '--user-data-dir=' + udd, '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
  let ws, id = 0; const pend = new Map(), errs = [];
  try {
    let tabs = null;
    for (let i = 0; i < 60 && !tabs; i++) { try { tabs = await (await fetch('http://127.0.0.1:' + port + '/json')).json(); } catch (e) { await sleep(250); } }
    const tab = tabs.find(t => t.type === 'page');
    ws = new WebSocket(tab.webSocketDebuggerUrl);
    await new Promise(r => ws.addEventListener('open', r));
    ws.addEventListener('message', (m) => {
      const d = JSON.parse(m.data);
      if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
      else if (d.method === 'Runtime.exceptionThrown') errs.push('EXCEPTION ' + (d.params.exceptionDetails.exception ? d.params.exceptionDetails.exception.description : d.params.exceptionDetails.text));
      else if (d.method === 'Runtime.consoleAPICalled' && ['error', 'assert'].includes(d.params.type)) errs.push('console.' + d.params.type + ' ' + d.params.args.map(a => a.value || a.description).join(' '));
    });
    const send = (method, params) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
    await send('Runtime.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 2, mobile: +W < 1300 });
    await send('Page.navigate', { url: file });
    await sleep(+wait);
    if (js) {
      const r = await send('Runtime.evaluate', { expression: js, awaitPromise: true, returnByValue: true });
      if (r.result && r.result.exceptionDetails) errs.push('EVAL ' + JSON.stringify(r.result.exceptionDetails.exception || r.result.exceptionDetails.text));
      else if (r.result && r.result.result && r.result.result.value !== undefined) console.log('EVAL →', JSON.stringify(r.result.result.value));
      await sleep(400);
    }
    const e2 = await send('Runtime.evaluate', { expression: 'JSON.stringify(window.__errs||[])', returnByValue: true });
    JSON.parse(e2.result.result.value).forEach(x => errs.push('APP ' + x));
    const shot = await send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(path.join(__dirname, out), Buffer.from(shot.result.data, 'base64'));
    console.log('Bild: ' + out + (errs.length ? '' : '  (keine Fehler)'));
  } catch (e) { errs.push('HARNESS ' + e.message); }
  errs.forEach(e => console.log('FEHLER:', e));
  try { ws && ws.close(); } catch (e) { /* egal */ }
  proc.kill();
  await sleep(300);
  try { fs.rmSync(udd, { recursive: true, force: true }); } catch (e) { /* egal */ }
  process.exit(errs.length ? 1 : 0);
})();
