// Baut das Portal:  node bauen.js   →  docs/  (das wird veröffentlicht, z. B. über GitHub Pages)
// Liest themen.json und inhalte/*/info.json. Gesperrte Inhalte werden NICHT kopiert (nur Kachel + Icon).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = __dirname, OUT = path.join(ROOT, 'docs');
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const fail = (m) => { console.error('FEHLER: ' + m); process.exit(1); };
const TYPEN = ['spiel', 'zusammenfassung', 'folien'];
const FARBE = { spiel: '#19e6ff', zusammenfassung: '#37ff8b', folien: '#ffb52e' };

const themen = JSON.parse(rd('themen.json'));
const files = new Map();                       // Pfad im Portal → Inhalt
const inhalte = [];
for (const d of fs.readdirSync(path.join(ROOT, 'inhalte'), { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('_')) continue;
  const id = d.name, dir = path.join(ROOT, 'inhalte', id);
  if (!fs.existsSync(path.join(dir, 'info.json'))) fail('inhalte/' + id + ': info.json fehlt');
  let info; try { info = JSON.parse(fs.readFileSync(path.join(dir, 'info.json'), 'utf8')); } catch (e) { fail('inhalte/' + id + '/info.json ist kein gültiges JSON: ' + e.message); }
  if (info.sichtbar === false) { console.log('  versteckt: ' + id); continue; }
  if (!info.titel) fail(id + ': "titel" fehlt');
  if (!themen.some((t) => t.id === info.thema)) fail(id + ': Thema "' + info.thema + '" steht nicht in themen.json');
  if (!TYPEN.includes(info.typ)) fail(id + ': "typ" muss ' + TYPEN.join(' / ') + ' sein');
  const start = info.start || 'index.html';
  if (info.quelle && !info.gesperrt) {            // Datei von außerhalb des Portals übernehmen (z. B. das fertig gebaute Spiel)
    const q = path.resolve(dir, info.quelle);
    if (!fs.existsSync(q)) fail(id + ': quelle nicht gefunden: ' + q);
    fs.copyFileSync(q, path.join(dir, start));
  }
  if (info.gesperrt) {                             // nur das Icon wird veröffentlicht, sonst nichts
    if (info.icon && fs.existsSync(path.join(dir, info.icon))) files.set('inhalte/' + id + '/' + info.icon, fs.readFileSync(path.join(dir, info.icon)));
  } else {
    if (!fs.existsSync(path.join(dir, start))) fail(id + ': Startdatei fehlt: inhalte/' + id + '/' + start);
    (function w(d2dir, base) {
      fs.readdirSync(d2dir, { withFileTypes: true }).forEach((e) => {
        const p = path.join(d2dir, e.name);
        if (e.isDirectory()) w(p, base + e.name + '/');
        else if (base + e.name !== 'info.json') files.set('inhalte/' + id + '/' + base + e.name, fs.readFileSync(p));
      });
    })(dir, '');
  }
  const iconOk = info.icon && fs.existsSync(path.join(dir, info.icon));
  inhalte.push({
    id, titel: info.titel, thema: info.thema, typ: info.typ, beschreibung: info.beschreibung || '', start,
    icon: iconOk ? 'inhalte/' + id + '/' + info.icon : 'assets/standard-' + info.typ + '.svg',
    farbe: info.farbe || FARBE[info.typ], neuBis: info.neuBis || '', gesperrt: !!info.gesperrt,
    sperrtext: info.sperrtext || 'Momentan gesperrt.', reihenfolge: info.reihenfolge == null ? 100 : info.reihenfolge,
  });
}
const tIdx = (id) => themen.findIndex((t) => t.id === id);
inhalte.sort((a, b) => tIdx(a.thema) - tIdx(b.thema) || a.reihenfolge - b.reihenfolge || a.titel.localeCompare(b.titel, 'de'));

// Bilder und Symbole der Hülle
for (const f of fs.readdirSync(path.join(ROOT, 'assets')).filter((n) => !n.endsWith('.html'))) files.set('assets/' + f, fs.readFileSync(path.join(ROOT, 'assets', f)));
files.set('manifest.webmanifest', Buffer.from(JSON.stringify({
  name: 'GT', short_name: 'GT', start_url: './', scope: './', display: 'standalone', orientation: 'any',
  background_color: '#07051a', theme_color: '#07051a',
  icons: [{ src: 'assets/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'assets/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2)));
files.set('.nojekyll', Buffer.from(''));

// Version = Inhalts-Hash (ändert sich nur, wenn sich wirklich etwas ändert)
const h = crypto.createHash('sha1');
[...files.keys()].sort().forEach((k) => { h.update(k); h.update(files.get(k)); });
// Hefte (Inhalt für Heft und Karteikarten): hefte/*.js, werden in die Seite eingebaut
const hefteDir = path.join(ROOT, 'hefte');
const hefte = fs.existsSync(hefteDir) ? fs.readdirSync(hefteDir).filter((n) => n.endsWith('.js') && !n.startsWith('_')).sort().map((n) => rd('hefte/' + n)).join('\n;\n') : '';
const shellSrc = ['shell.html', 'shell.css', 'shell.js', 'lernen.css', 'lernen.js', 'sw.template.js'].map((f) => rd('src/' + f)).join('') + hefte;
h.update(shellSrc); h.update(JSON.stringify([themen, inhalte]));
const hash = h.digest('hex').slice(0, 7);
let stand = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + new Date().toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
let datum = new Date().toISOString().slice(0, 10).replace(/-/g, '');
try { const old = JSON.parse(fs.readFileSync(path.join(OUT, 'version.json'), 'utf8')); if (old.hash === hash) { stand = old.stand; datum = old.datum; } } catch (e) { /* erster Bau */ }
const version = datum + '-' + hash;

const data = JSON.stringify({ version, stand, themen, inhalte }).replace(/</g, '\\u003c');
const scriptSicher = (t) => t.replace(/<\/script/gi, '<\\/script');
const index = rd('src/shell.html').replace('{{CSS}}', () => rd('src/shell.css')).replace('{{LCSS}}', () => rd('src/lernen.css'))
  .replace('{{HEFTE}}', () => scriptSicher(hefte)).replace('{{JS}}', () => scriptSicher(rd('src/lernen.js') + '\n' + rd('src/shell.js'))).replace('{{DATA}}', () => data);
files.set('index.html', Buffer.from(index));
files.set('version.json', Buffer.from(JSON.stringify({ version, hash, stand, datum })));
const precache = ['./', ...[...files.keys()].filter((k) => k !== '.nojekyll' && k !== 'version.json').sort()];
files.set('sw.js', Buffer.from(rd('src/sw.template.js').replace('__VERSION__', version).replace('__FILES__', JSON.stringify(precache))));

// Zielordner leeren (ein vorhandener .git-Ordner bleibt) und neu schreiben
const writeTree = (dir) => {
  fs.mkdirSync(dir, { recursive: true });
  for (const n of fs.readdirSync(dir)) if (n !== '.git') fs.rmSync(path.join(dir, n), { recursive: true, force: true });
  for (const [k, v] of files) { const p = path.join(dir, k); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, v); }
};
writeTree(OUT);                                          // docs/  (für GitHub Pages aus /docs)
const UPLOAD = path.join(ROOT, '..', 'GT_Upload');
writeTree(UPLOAD);                                       // GT_Upload/  = genau die Dateien zum Hochladen (Pages aus Hauptverzeichnis)
const kb = Math.round([...files.values()].reduce((a, b) => a + b.length, 0) / 1024);
console.log('gebaut: docs/ und ..\\GT_Upload\\  Version ' + version + '  (' + files.size + ' Dateien, ' + kb + ' KB)');
try { const w = { GT_HEFTE: [] }; new Function('window', hefte)(w); w.GT_HEFTE.forEach((H) => console.log('  Heft ' + H.titel + ': ' + H.kapitel.length + ' Kapitel, ' + H.kapitel.reduce((a, k) => a + (k.karten || []).length, 0) + ' Karten')); } catch (e) { fail('Heft fehlerhaft: ' + e.message); }
inhalte.forEach((i) => console.log('  ' + (i.gesperrt ? '🔒' : '✓ ') + ' ' + i.thema + ' · ' + i.titel + ' (' + i.typ + ')'));
