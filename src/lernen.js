/* GT-Portal · Lernen: Heft (Lesen, Drucken, Ich-kann-Liste) und Karteikarten (fällige Karten, Reihe, Zufall)
   Inhalte kommen aus hefte/*.js (window.GT_HEFTE). Lernstand der Karten: localStorage "gt-karten". */
(function () {
  'use strict';
  const HEFTE = (window.GT_HEFTE || []).filter((h) => h && h.kapitel && h.kapitel.length);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const btn = (cls, html, fn) => { const b = mk('button', cls, html); b.type = 'button'; if (fn) b.addEventListener('click', fn); return b; };
  // Brüche: {Zähler|Nenner} → gestapelter Bruch (auch verschachtelt)
  const hfx = (s) => { let t = String(s == null ? '' : s), a; while ((a = t.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '<span class="fr"><span>$1</span><span>$2</span></span>')) !== t) t = a; return t; };
  const plain = (s) => String(s).replace(/<[^>]+>/g, '');

  /* ---------- Zeichenhilfen für die Skizzen (G) ---------- */
  const N = (v) => Math.round(v * 10) / 10;
  const FARB = { k: '#3d4757', b: '#1f6fd1', o: '#c46a00', g: '#2e8b57' };
  const G = {
    svg(id, w, h, inner, titel) {
      const m = (n) => '<marker id="' + id + '-' + n + '" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + FARB[n] + '"/></marker>';
      return '<svg class="hs" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + titel + '"><defs>' + Object.keys(FARB).map(m).join('') + '</defs>' + inner + '</svg>';
    },
    pf: (id, x1, y1, x2, y2, f, cls, beide) => '<line class="' + cls + '" x1="' + N(x1) + '" y1="' + N(y1) + '" x2="' + N(x2) + '" y2="' + N(y2) + '" marker-end="url(#' + id + '-' + f + ')"' + (beide ? ' marker-start="url(#' + id + '-' + f + ')"' : '') + '/>',
    t: (x, y, t, cls, an) => '<text x="' + N(x) + '" y="' + N(y) + '" text-anchor="' + (an || 'middle') + '" class="' + (cls || '') + '">' + t + '</text>',
    l: (x1, y1, x2, y2, cls) => '<line class="' + cls + '" x1="' + N(x1) + '" y1="' + N(y1) + '" x2="' + N(x2) + '" y2="' + N(y2) + '"/>',
    k: (x, y, r, fill, extra) => '<circle cx="' + N(x) + '" cy="' + N(y) + '" r="' + r + '" fill="' + fill + '" ' + (extra || '') + '/>',
    // Wagen auf der Schiene: x links, yb Schiene, Breite b, Höhe h des Aufbaus
    wagen(x, yb, b, h, txt, fill) {
      const y = yb - 12 - h;
      return '<rect x="' + x + '" y="' + y + '" width="' + b + '" height="' + h + '" rx="6" fill="' + fill + '"/>' +
        G.k(x + b * 0.22, yb - 6, 6, '#3d4757') + G.k(x + b * 0.78, yb - 6, 6, '#3d4757') + (txt ? G.t(x + b / 2, y + h / 2 + 6, txt, 'wt') : '');
    },
    feder(x1, y1, x2, y2, n, a) {
      n = n || 5; a = a || 5; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; let d = 'M' + N(x1) + ' ' + N(y1);
      for (let i = 1; i < 2 * n; i++) { const u = i / (2 * n), s = i % 2 ? a : -a; d += 'L' + N(x1 + dx * u + nx * s) + ' ' + N(y1 + dy * u + ny * s); }
      return '<path class="fe" d="' + d + 'L' + N(x2) + ' ' + N(y2) + '"/>';
    },
  };
  const skizze = (H, name) => { try { return H.skizzen && H.skizzen[name] ? H.skizzen[name](G) : '<p class="hlade">Skizze „' + name + '“ fehlt.</p>'; } catch (e) { return '<p class="hlade">Skizze „' + name + '“ fehlerhaft.</p>'; } };

  /* ---------- Heft: Blätter ---------- */
  function baustein(H, z) {
    const [typ, a, b] = z;
    if (typ === 'merke' || typ === 'achtung') return mk('div', 'hb ' + typ, '<span class="hbtag">' + (typ === 'merke' ? 'Merke' : 'Achtung') + '</span><div>' + hfx(a) + '</div>');
    if (typ === 'text') return mk('p', 'hb text', hfx(a));
    if (typ === 'formel' || typ === 'nebenformel') return mk('div', 'hb ' + (typ === 'formel' ? 'hformel' : 'hneben'), '<div class="hf">' + hfx(a) + '</div>' + (b ? '<div class="hbereich"><b>Gilt</b> ' + hfx(b) + '</div>' : ''));
    if (typ === 'groessen') return mk('table', 'hb hgr', '<tbody>' + (a || []).map((r) => '<tr>' + r.map((c) => '<td>' + hfx(c) + '</td>').join('') + '</tr>').join('') + '</tbody>');
    if (typ === 'tabelle') { const [kopf, ...rest] = a || [[]]; return mk('table', 'hb htab', '<thead><tr>' + kopf.map((c) => '<th>' + hfx(c) + '</th>').join('') + '</tr></thead><tbody>' + rest.map((r) => '<tr>' + r.map((c, i) => (i ? '<td>' : '<th>') + hfx(c) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</tbody>'); }
    if (typ === 'skizze') return mk('figure', 'hb skizze', skizze(H, a) + (b ? '<figcaption>' + hfx(b) + '</figcaption>' : ''));
    return mk('div', 'hb', hfx(a));
  }
  function blatt(H, k) {
    const b = mk('article', 'hblatt');
    b.innerHTML = '<header class="hkopf"><span class="hknr">' + k.nr + '</span><div><span class="heye">GT · Heft · ' + H.titel + ' · Kapitel ' + k.nr + '</span><h2>' + k.titel + '</h2></div></header>';
    k.abschnitte.forEach((a, i) => {
      const s = mk('section', 'habs' + (a.tief ? ' tief' : ''));
      s.appendChild(mk('h3', '', '<span class="hnr">' + k.nr + '.' + (i + 1) + '</span>' + hfx(a.titel)));
      (a.inhalt || []).forEach((z) => s.appendChild(baustein(H, z)));
      b.appendChild(s);
    });
    return b;
  }
  function ichKannBlatt(H) {
    const b = mk('article', 'hblatt ikblatt');
    b.innerHTML = '<header class="hkopf"><span class="hknr">✓</span><div><span class="heye">GT · Heft · ' + H.titel + '</span><h2>Ich-kann-Liste</h2></div></header>';
    let rows = '';
    H.kapitel.forEach((k) => {
      rows += '<tr class="ikkap"><th colspan="4"><span class="hnr">' + k.nr + '</span>' + k.titel + '</th></tr>';
      (k.ichkann || []).forEach((s) => { const tief = typeof s === 'object', t = tief ? s.t : s; rows += '<tr' + (tief ? ' class="iktief"' : '') + '><td>Ich kann ' + hfx(t) + '</td><td><i></i></td><td><i></i></td><td><i></i></td></tr>'; });
    });
    b.appendChild(mk('table', 'iktab', '<thead><tr><th></th><th>sicher</th><th>fast</th><th>noch nicht</th></tr></thead><tbody>' + rows + '</tbody>'));
    b.appendChild(mk('p', 'ikfuss', 'Kreuze ehrlich an. Wo du „fast“ oder „noch nicht“ angekreuzt hast, liest du im Heft nach und übst mit den Karteikarten.'));
    return b;
  }

  /* ---------- Drucken (iPad: aus der Home-Bildschirm-App heraus geht es nur über Safari) ---------- */
  const eigenFenster = () => window.navigator.standalone === true || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  const druckLink = (q) => new URL(location.pathname + '?druck=' + encodeURIComponent(q), location.href).href;
  function safariDialog(q) {
    const alt = document.querySelector('.hsafari'); if (alt) alt.remove();
    const ov = mk('div', 'hsafari'), box = mk('div', 'hsafari-box card', '<h3>Drucken geht nur in Safari</h3>');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    const reihe = mk('div', 'sh-btns');
    reihe.append(btn('btn primary', 'In Safari öffnen', () => { location.href = 'x-safari-' + druckLink(q); }), btn('btn', 'Schließen', () => ov.remove()));
    box.appendChild(reihe); ov.appendChild(box); ov.addEventListener('click', (e) => { if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);
  }
  function drucken(q) { if (eigenFenster()) return safariDialog(q); try { window.print(); } catch (e) { /* egal */ } }

  /* ---------- Heft-Ansicht ---------- */
  const ST = { thema: null, kap: 'k1', modus: 'heft' };
  try { Object.assign(ST, JSON.parse(localStorage.getItem('gt-heft') || '{}')); } catch (e) { /* egal */ }
  const saveST = () => { try { localStorage.setItem('gt-heft', JSON.stringify(ST)); } catch (e) { /* egal */ } };
  const aktHeft = () => HEFTE.find((h) => h.thema === ST.thema) || HEFTE[0];

  function renderHeft(root) {
    root.innerHTML = '';
    if (!HEFTE.length) { root.appendChild(mk('p', 'hlade', 'Noch kein Heft vorhanden.')); return; }
    const H = aktHeft(); ST.thema = H.thema;
    if (ST.kap !== 'alle' && !H.kapitel.some((k) => k.kap === ST.kap)) ST.kap = H.kapitel[0].kap;
    const kopf = mk('header', 'lkopf');
    kopf.appendChild(mk('div', 'ltitel', '<span class="leye">Heft</span><h1>' + H.titel + '</h1>'));
    const seg = mk('div', 'seg');
    [['heft', 'Heft'], ['ichkann', 'Ich kann']].forEach(([id, t]) => { const b = btn('', t, () => { ST.modus = id; saveST(); renderHeft(root); }); b.setAttribute('aria-pressed', String(ST.modus === id)); seg.appendChild(b); });
    kopf.appendChild(seg);
    const q = H.thema + ':' + (ST.modus === 'ichkann' ? 'ichkann' : ST.kap);
    kopf.appendChild(btn('btn small', 'Drucken / PDF', () => drucken(q)));
    root.appendChild(kopf);
    if (HEFTE.length > 1) {
      const tl = mk('nav', 'hleiste');
      HEFTE.forEach((h) => { const b = btn('chip', h.titel, () => { ST.thema = h.thema; ST.kap = h.kapitel[0].kap; saveST(); renderHeft(root); }); b.setAttribute('aria-pressed', String(h === H)); tl.appendChild(b); });
      root.appendChild(tl);
    }
    const wrap = mk('div', 'heft');
    if (ST.modus === 'ichkann') wrap.appendChild(ichKannBlatt(H));
    else {
      const leiste = mk('nav', 'hleiste');
      const chip = (id, html, title) => { const b = btn('chip', html, () => { ST.kap = id; saveST(); renderHeft(root); }); b.setAttribute('aria-pressed', String(ST.kap === id)); b.title = title; leiste.appendChild(b); };
      H.kapitel.forEach((k) => chip(k.kap, '<span class="nr">' + k.nr + '</span>' + k.titel, k.titel));
      if (H.kapitel.length > 1) chip('alle', 'Alle Kapitel', 'Alle Kapitel');
      root.appendChild(leiste);
      (ST.kap === 'alle' ? H.kapitel : H.kapitel.filter((k) => k.kap === ST.kap)).forEach((k) => wrap.appendChild(blatt(H, k)));
    }
    root.appendChild(wrap);
    saveST();
  }

  // Reine Druckansicht (?druck=thema:k1 | thema:alle | thema:ichkann)
  function renderDruck(root, q) {
    const [th, was] = String(q).split(':'), H = HEFTE.find((h) => h.thema === th) || HEFTE[0];
    root.innerHTML = '';
    const kopf = mk('header', 'lkopf');
    kopf.append(btn('btn small', '‹ Zum Portal', () => { location.href = location.pathname; }), mk('div', 'ltitel', '<span class="leye">Druckansicht</span><h1>' + (H ? H.titel : '') + '</h1>'), btn('btn small primary', 'Drucken / Als PDF sichern', () => drucken(q)));
    root.appendChild(kopf);
    root.appendChild(mk('p', 'hdruckhinweis', 'Erscheint kein Druckfenster, tippe in Safari auf <b>Teilen</b> und dann auf <b>Drucken</b>. Für eine PDF-Datei wählst du im Druckfenster <b>Teilen</b> und dann <b>In Dateien sichern</b>.'));
    const wrap = mk('div', 'heft'); root.appendChild(wrap);
    if (!H) return;
    if (was === 'ichkann') wrap.appendChild(ichKannBlatt(H));
    else (was === 'alle' || !H.kapitel.some((k) => k.kap === was) ? H.kapitel : H.kapitel.filter((k) => k.kap === was)).forEach((k) => wrap.appendChild(blatt(H, k)));
    setTimeout(() => drucken(q), 700);
  }

  /* ---------- Karteikarten ---------- */
  const KEY = 'gt-karten', TAG = 864e5;
  function kStand() { let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* egal */ } if (!s || typeof s !== 'object') s = {}; s.sel = s.sel || {}; s.srs = s.srs || {}; s.modus = s.modus || 'wieder'; return s; }
  const kSave = (s) => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* egal */ } };
  const alleKarten = () => HEFTE.flatMap((H) => H.kapitel.flatMap((k) => (k.karten || []).map((c) => Object.assign({ H, k }, c))));
  // Wiederholen in wachsenden Abständen (vereinfachtes SM-2, Abstände in Tagen); note 0 Nochmal, 1 Schwer, 2 Gut, 3 Einfach
  function wiederNeu(st, note, jetzt) {
    const o = Object.assign({ ivl: 0, ease: 2.5, reps: 0, due: 0 }, st || {});
    if (note === 0) { o.reps = 0; o.ivl = 0; o.ease = Math.max(1.3, o.ease - 0.2); o.due = jetzt + 60e3; return o; }
    if (note === 1) { o.ivl = Math.max(1, Math.round((o.ivl || 1) * 1.2)); o.ease = Math.max(1.3, o.ease - 0.15); }
    else { const gut = o.reps === 0 ? 1 : o.reps === 1 ? 3 : Math.round(o.ivl * o.ease); o.ivl = note === 3 ? Math.max(gut + 1, Math.round(gut * 1.3)) : gut; if (note === 3) o.ease += 0.15; }
    o.reps++; o.due = jetzt + o.ivl * TAG; return o;
  }
  const wiederText = (st, note) => { const o = wiederNeu(st, note, 0); return note === 0 ? '< 1 min' : o.ivl === 1 ? '1 Tag' : o.ivl + ' Tage'; };
  const faellig = (S, c, jetzt) => !S.srs[c.id] || S.srs[c.id].due <= jetzt;

  function renderKarten(root) {
    root.innerHTML = '';
    const alle = alleKarten(), S = kStand();
    alle.forEach((c) => { if (S.sel[c.id] === undefined) S.sel[c.id] = true; }); kSave(S);
    const kopf = mk('header', 'lkopf'); kopf.appendChild(mk('div', 'ltitel', '<span class="leye">Lernen</span><h1>Karteikarten</h1>')); root.appendChild(kopf);
    if (!alle.length) { root.appendChild(mk('p', 'hlade', 'Noch keine Karten vorhanden.')); return; }
    const wrap = mk('div', 'kwrap'), links = mk('section', 'kwahl card'), rechts = mk('section', 'kstart card');
    wrap.append(links, rechts); root.appendChild(wrap);
    links.appendChild(mk('h3', '', 'Karten auswählen'));
    const startB = btn('btn primary big', 'Abfrage starten');
    const zahl = mk('p', 'kzahl');
    const zaehl = () => {
      const sel = alle.filter((c) => S.sel[c.id]), jetzt = Date.now(), fae = sel.filter((c) => faellig(S, c, jetzt)).length;
      zahl.innerHTML = '<b>' + sel.length + '</b> von ' + alle.length + ' Karten gewählt' + (S.modus === 'wieder' ? ' · <b>' + fae + '</b> fällig' : '');
      startB.disabled = !sel.length || (S.modus === 'wieder' && !fae);
    };
    HEFTE.forEach((H) => {
      if (HEFTE.length > 1) links.appendChild(mk('h4', 'kthema', H.titel));
      H.kapitel.filter((k) => (k.karten || []).length).forEach((k) => {
        const grp = mk('div', 'kgrp'), kk = mk('div', 'kkopf'), lab = mk('label', 'kklab'), alleK = mk('input'); alleK.type = 'checkbox';
        lab.append(alleK, mk('span', '', '<b>Kapitel ' + k.nr + '</b> · ' + k.titel));
        const auf = btn('kauf', '', null); auf.setAttribute('aria-expanded', 'false'); auf.setAttribute('aria-label', 'Karten einzeln wählen');
        kk.append(lab, auf); grp.appendChild(kk);
        const liste = mk('div', 'kliste'); liste.hidden = true; const boxen = [];
        k.karten.forEach((c) => {
          const z = mk('label', 'kzeile'), cb = mk('input'); cb.type = 'checkbox'; cb.checked = !!S.sel[c.id]; boxen.push([cb, c.id]);
          const st = S.srs[c.id], info = st && st.reps ? '<span class="kfaell">' + (st.due <= Date.now() ? 'fällig' : 'in ' + Math.max(1, Math.round((st.due - Date.now()) / TAG)) + ' T.') + '</span>' : '<span class="kfaell neu">neu</span>';
          z.append(cb, mk('span', 'kfrage', hfx(c.v)), mk('span', '', info));
          cb.addEventListener('change', () => { S.sel[c.id] = cb.checked; kSave(S); sync(); zaehl(); });
          liste.appendChild(z);
        });
        const sync = () => { const n = boxen.filter(([cb]) => cb.checked).length; alleK.checked = n === boxen.length; alleK.indeterminate = n > 0 && n < boxen.length; auf.textContent = n + '/' + boxen.length + (liste.hidden ? ' ▾' : ' ▴'); };
        auf.addEventListener('click', () => { liste.hidden = !liste.hidden; auf.setAttribute('aria-expanded', String(!liste.hidden)); sync(); });
        alleK.addEventListener('change', () => { boxen.forEach(([cb, id]) => { cb.checked = alleK.checked; S.sel[id] = alleK.checked; }); kSave(S); sync(); zaehl(); });
        sync(); grp.appendChild(liste); links.appendChild(grp);
      });
    });
    rechts.appendChild(mk('h3', '', 'Abfrage'));
    const modi = mk('div', 'kmodi');
    [['wieder', 'Fällige Karten', 'Karten kommen wieder, wenn du sie zu vergessen beginnst. Du bewertest selbst: Nochmal, Schwer, Gut, Einfach.'],
      ['reihe', 'Alle der Reihe nach', 'Jede gewählte Karte einmal, in der Reihenfolge des Hefts.'],
      ['zufall', 'Alle gemischt', 'Jede gewählte Karte einmal, in zufälliger Reihenfolge.']].forEach(([id, t, info]) => {
      const b = btn('kmodus', '<b>' + t + '</b><span>' + info + '</span>', () => { S.modus = id; kSave(S); [...modi.children].forEach((x) => x.setAttribute('aria-pressed', String(x === b))); zaehl(); });
      b.setAttribute('aria-pressed', String(S.modus === id)); modi.appendChild(b);
    });
    rechts.append(modi, zahl, startB);
    startB.addEventListener('click', () => {
      const jetzt = Date.now(); let q = alle.filter((c) => S.sel[c.id]);
      if (S.modus === 'wieder') q = q.filter((c) => faellig(S, c, jetzt));
      if (S.modus === 'zufall') for (let i = q.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [q[i], q[j]] = [q[j], q[i]]; }
      abfrage(root, q, S.modus);
    });
    zaehl();
  }

  function abfrage(root, queue, modus) {
    const S = kStand(), gesamt = queue.length; let fertig = 0, zeigt = false;
    root.innerHTML = '';
    const kopf = mk('header', 'lkopf');
    kopf.append(btn('btn small', '‹ Auswahl', () => renderKarten(root)), mk('div', 'ltitel', '<span class="leye">Karteikarten</span><h1>' + { wieder: 'Fällige Karten', reihe: 'Der Reihe nach', zufall: 'Gemischt' }[modus] + '</h1>'));
    root.appendChild(kopf);
    const box = mk('div', 'kabfrage'); root.appendChild(box);
    const fort = mk('div', 'kfort'), karte = mk('div', 'kkarte'), knoepfe = mk('div', 'kknoepfe');
    box.append(fort, karte, knoepfe);
    function zeichne() {
      if (!queue.length) {
        fort.innerHTML = '<i style="width:100%"></i>' + gesamt + ' / ' + gesamt;
        karte.innerHTML = '<div class="kende"><b>Geschafft!</b><p>' + (modus === 'wieder' ? 'Für heute sind keine Karten mehr fällig.' : 'Du hast alle ' + gesamt + ' Karten durchgearbeitet.') + '</p></div>';
        knoepfe.innerHTML = ''; knoepfe.appendChild(btn('btn primary', 'Zur Auswahl', () => renderKarten(root)));
        return;
      }
      const c = queue[0];
      fort.innerHTML = '<i style="width:' + Math.round(100 * fertig / Math.max(1, gesamt)) + '%"></i>' + (modus === 'wieder' ? 'noch ' + queue.length : (fertig + 1) + ' / ' + gesamt);
      karte.innerHTML = '<span class="kherk">' + c.H.titel + ' · Kapitel ' + c.k.nr + '</span><div class="kv">' + hfx(c.v) + '</div>' +
        (zeigt ? '<div class="kr"><p>' + hfx(c.r) + '</p>' + (c.s ? '<div class="kskizze">' + skizze(c.H, c.s) + '</div>' : '') + '</div>' : '');
      knoepfe.innerHTML = '';
      if (!zeigt) { knoepfe.appendChild(btn('btn primary big', 'Antwort zeigen', () => { zeigt = true; zeichne(); })); return; }
      if (modus === 'wieder') {
        const st = S.srs[c.id];
        [['nochmal', 'Nochmal', 0], ['schwer', 'Schwer', 1], ['gut', 'Gut', 2], ['einfach', 'Einfach', 3]].forEach(([cls, t, n]) => {
          knoepfe.appendChild(btn('btn kbew ' + cls, t + '<small>' + wiederText(st, n) + '</small>', () => {
            S.srs[c.id] = wiederNeu(S.srs[c.id], n, Date.now()); kSave(S);
            queue.shift(); if (n === 0) queue.push(c); else fertig++;
            zeigt = false; zeichne();
          }));
        });
      } else knoepfe.appendChild(btn('btn primary big', queue.length > 1 ? 'Nächste Karte' : 'Fertig', () => { queue.shift(); fertig++; zeigt = false; zeichne(); }));
    }
    zeichne();
  }

  window.GTL = { HEFTE, renderHeft, renderKarten, renderDruck, _wieder: wiederNeu, _G: G };
})();
