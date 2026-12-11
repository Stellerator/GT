# GT-Durchstarten

Neue Fassung des GT-Portals (Kopie von `GT_Upload`, das Original bleibt unverändert).

## Aufbau
- **Startseite** (Haus-Symbol) im Design der Strom-Werkstatt V2, hell und dunkel, passt ohne Scrollen auf das iPad. Kacheln: Heft (mit Sprung in jedes Kapitel), Karteikarten („X Karten schon gelernt“, Knopf Weitermachen), Ich-kann-Liste, Probearbeiten, Apps. Countdown zur Klassenarbeit, dezenter Knopf „Weitermachen“ für die zuletzt geöffnete App.
- **Apps**: eigene Seite, Kacheln nach Thema. REDLINE ist freigeschaltet (`Redline_V03.html`).
- **Heft** und **Karten** wie bisher; Kapitel 5 „Beschleunigung und Kraft“ (Blatt 5) ist neu.
- **Probearbeiten**: zwei Arbeiten (je Impulserhaltung, Stöße, Kraftstoß, Beschleunigung und Kraft) im Heftstil, gestufte Hilfe (Tipp 1, Tipp 2, Lösung), Umschalter „Aufgaben | Musterlösung“: Die Musterlösung ist ein A4-Blatt im Layout der Arbeit (Lösung unter jeder Teilaufgabe, Feld `muster`). Gedruckt bzw. als PDF gesichert wird die gerade gezeigte Ansicht. Inhalt im `<script>` mit `window.GT_PROBEN` in `index.html`.
- **Elektro** (unten rechts, bewusst abgesetzt): öffnet die KA-Übungen der Strom-Werkstatt V2 unverändert (`inhalte/strom-werkstatt/`, Startadresse `#/ka2`).

## Termin der Klassenarbeit ändern
In `index.html` die Zeile `const KA = { titel: 'Klassenarbeit 2', datum: '2026-12-15' };`. Nach dem Termin verschwindet der Countdown von selbst.

## Auto-Update
Unverändert: Service Worker (`sw.js`), Abgleich mit `version.json`, Knöpfe „Nach Updates suchen“ und „Alles neu laden“.
Version jetzt `20261210-gtd01`. **Bei jeder Änderung** dieselbe neue Version an drei Stellen eintragen:
`sw.js` (VERSION), `version.json` und im `<script id="data">` in `index.html` (version, stand). Neue Dateien zusätzlich in die Liste FILES in `sw.js`.

Hinweis: `gt-portal/bauen.js` und `gt-portal/hefte/impuls.js` kennen diese Änderungen nicht. Wer dort neu baut, überschreibt diese Fassung.

Gespeichert auf dem Gerät (localStorage): `gt-karten`, `gt-heft`, `gt-tab` wie bisher; neu `gt-theme` (hell/dunkel), `gt-zuletzt` (zuletzt geöffnete App), `gt-probe` (Hilfestufen der Probearbeiten).
