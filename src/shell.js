/* GT-Portal: Übersicht, Info-Karte, Inhalts-Ansicht, Update */
(function () {
  'use strict';
  const D = JSON.parse(document.getElementById('data').textContent);
  const $ = (id) => document.getElementById(id);
  const TYP = { spiel: { n: 'Spiel', c: '#19e6ff' }, zusammenfassung: { n: 'Zusammenfassung', c: '#37ff8b' }, folien: { n: 'Folien', c: '#ffb52e' } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const today = new Date().toISOString().slice(0, 10);
  const LOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="#ffb52e" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  const S = { reg: null, pending: null, inViewer: false, reloading: false, cur: null };
  window.__GT = S;

  /* ---------- Übersicht ---------- */
  function render() {
    $('ver').textContent = D.stand + ' · ' + D.version.split('-').pop();
    $('list').innerHTML = D.themen.map((t) => {
      const items = D.inhalte.filter((i) => i.thema === t.id);
      if (!items.length) return '';
      return '<section class="thema"><h2>' + esc(t.titel) + '</h2><div class="grid">' + items.map((i) => {
        const neu = i.neuBis && i.neuBis >= today && !i.gesperrt;
        return '<button class="tile' + (i.gesperrt ? ' lock' : '') + '" data-id="' + esc(i.id) + '" style="--c:' + esc(i.farbe) + '">' +
          '<span class="ic"><img src="' + esc(i.icon) + '" alt=""></span><span class="tt">' + esc(i.titel) + '</span><span class="bd">' + TYP[i.typ].n + '</span>' +
          (neu ? '<i class="neu">NEU</i>' : '') + (i.gesperrt ? '<i class="lk">' + LOCK + '</i>' : '') + '</button>';
      }).join('') + '</div></section>';
    }).join('');
  }
  const find = (id) => D.inhalte.find((i) => i.id === id);

  /* ---------- Info-Karte ---------- */
  function openSheet(id) {
    const i = find(id); if (!i) return;
    S.cur = i;
    $('sheetCard').innerHTML = '<div class="sh-top" style="--c:' + esc(i.farbe) + '"><span class="ic"><img src="' + esc(i.icon) + '" alt=""></span><div><h3>' + esc(i.titel) + '</h3><div class="bd">' + TYP[i.typ].n + '</div></div></div>' +
      '<div class="sh-txt">' + esc(i.beschreibung || '') + '</div>' + (i.gesperrt ? '<div class="sh-lock">🔒 ' + esc(i.sperrtext) + '</div>' : '') +
      '<div class="sh-btns"><button class="btn" id="shClose">Schließen</button><button class="btn primary" id="shOpen"' + (i.gesperrt ? ' disabled' : '') + '>Öffnen</button></div>';
    $('sheet').hidden = false;
  }
  const closeSheet = () => { $('sheet').hidden = true; };

  /* ---------- Inhalt in der Hülle öffnen ---------- */
  function openContent(i) {
    if (i.gesperrt) return;
    closeSheet();
    $('vTitle').textContent = i.titel;
    $('vFrame').src = 'inhalte/' + i.id + '/' + i.start;
    $('viewer').hidden = false;
    S.inViewer = true;
    try { history.pushState({ v: 1 }, ''); } catch (e) { /* egal */ }
  }
  function closeContent(fromPop) {
    if (!S.inViewer) return;
    S.inViewer = false;
    $('viewer').hidden = true;
    $('vFrame').src = 'about:blank';
    if (!fromPop) { try { history.back(); } catch (e) { /* egal */ } }
    if (S.pending) applyUpdate();
  }
  window.addEventListener('popstate', () => closeContent(true));

  /* ---------- Bedienung ---------- */
  $('list').addEventListener('click', (e) => { const t = e.target.closest('.tile'); if (t) openSheet(t.dataset.id); });
  $('sheet').addEventListener('click', (e) => {
    if (e.target === $('sheet') || e.target.id === 'shClose') closeSheet();
    else if (e.target.id === 'shOpen') openContent(S.cur);
  });
  $('vBack').addEventListener('click', () => closeContent(false));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (S.inViewer) closeContent(false); else closeSheet(); } });

  /* ---------- Toast ---------- */
  let tt = 0;
  function toast(m, ms) { const t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(() => { t.hidden = true; }, ms || 3200); }

  /* ---------- Update (Service Worker) ---------- */
  function applyUpdate() {
    if (!S.pending) return;
    try { localStorage.setItem('gt-updated', '1'); } catch (e) { /* egal */ }
    S.pending.postMessage('skip');
  }
  function onPending(sw) {
    S.pending = sw;
    if (!S.inViewer && S.tab !== 'karten' && !S.druck) applyUpdate();   // sofort – außer in einem Inhalt oder bei den Karteikarten (dann beim Wechsel)
    else $('updMsg').textContent = 'Update bereit – wird nach dem Schließen geladen.';
  }
  function setupSW() {
    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) { $('btnUpd').disabled = true; $('updMsg').textContent = 'Updates gibt es nur in der installierten Version.'; return; }
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      S.reg = reg;
      if (reg.waiting && navigator.serviceWorker.controller) onPending(reg.waiting);
      reg.addEventListener('updatefound', () => {
        const nw = reg.installing; if (!nw) return;
        if (navigator.serviceWorker.controller) $('updMsg').textContent = 'Update wird geladen …';
        nw.addEventListener('statechange', () => { if (nw.state === 'installed' && navigator.serviceWorker.controller) onPending(nw); });
      });
      reg.update().catch(() => {});
    }).catch(() => {});
    let hadCtl = !!navigator.serviceWorker.controller;      // beim allerersten Installieren nicht neu laden
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (!hadCtl) { hadCtl = true; return; } if (S.reloading) return; S.reloading = true; location.reload(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && S.reg) S.reg.update().catch(() => {}); });
  }
  $('btnUpd').addEventListener('click', () => {
    if (!S.reg) return;
    $('updMsg').textContent = 'Suche …';
    S.reg.update().then(() => setTimeout(() => {
      if (S.pending || S.reg.installing || S.reg.waiting) $('updMsg').textContent = 'Update wird geladen …';
      else $('updMsg').textContent = 'Du hast die neueste Version.';
    }, 1500)).catch(() => { $('updMsg').textContent = 'Keine Verbindung – später nochmal versuchen.'; });
  });

  /* ---------- Reiter: Apps, Heft, Karten ---------- */
  const PANES = { apps: 'home', heft: 'pHeft', karten: 'pKarten' };
  function showTab(t) {
    if (!PANES[t]) t = 'apps';
    Object.keys(PANES).forEach((k) => { const p = $(PANES[k]); p.hidden = k !== t; p.classList.toggle('aktiv', k === t); });
    document.querySelectorAll('#tabbar button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === t)));
    S.tab = t;
    try { localStorage.setItem('gt-tab', t); } catch (e) { /* egal */ }
    if (S.pending && t !== 'karten') { applyUpdate(); return; }
    if (t === 'heft') window.GTL.renderHeft($('pHeft'));
    else if (t === 'karten') window.GTL.renderKarten($('pKarten'));
    $(PANES[t]).scrollTop = 0;
  }
  S.showTab = showTab;
  $('tabbar').addEventListener('click', (e) => { const b = e.target.closest('button[data-tab]'); if (b) showTab(b.dataset.tab); });

  render();
  const druck = new URLSearchParams(location.search).get('druck');
  if (druck) {                                 // reine Druckansicht des Hefts (wird aus der Home-Bildschirm-App in Safari geöffnet)
    S.druck = true; $('tabbar').hidden = true; $('home').hidden = true;
    $('pHeft').hidden = false; $('pHeft').classList.add('aktiv');
    window.GTL.renderDruck($('pHeft'), druck);
  } else {
    let t = 'apps'; try { t = localStorage.getItem('gt-tab') || 'apps'; } catch (e) { /* egal */ }
    showTab(t);
  }
  setupSW();
  try { if (localStorage.getItem('gt-updated')) { localStorage.removeItem('gt-updated'); toast('Aktualisiert auf Version ' + D.version.split('-').pop()); } } catch (e) { /* egal */ }
})();
