# GT-Portal

Übersichtsseite „GT“ für den Home-Bildschirm des iPad. Kacheln nach Thema sortiert, Beschreibung beim Antippen, Spiele und Seiten öffnen in der Hülle (Knopf „‹ Übersicht“).

## Neuen Inhalt hinzufügen
1. Ordner `inhalte/<name>/` anlegen (Name ohne Leerzeichen).
2. Dort `info.json` und die Inhalte ablegen (Startdatei `index.html`, optional `icon.svg`).
3. `node bauen.js` ausführen.
4. `docs/` mit committen und pushen. Die Seite aktualisiert sich auf den iPads selbst.

```json
{
  "titel": "KUPPLUNG",
  "thema": "impuls",
  "typ": "spiel",
  "beschreibung": "Text für die Info-Karte.",
  "start": "index.html",
  "icon": "icon.svg",
  "farbe": "#ff2fd0",
  "neuBis": "2026-12-15",
  "reihenfolge": 10,
  "quelle": "../../../Kupplung_V01.html",
  "gesperrt": false,
  "sperrtext": "…",
  "sichtbar": true
}
```

| Feld | Bedeutung |
|---|---|
| `thema` | muss in `themen.json` stehen |
| `typ` | `spiel`, `zusammenfassung` oder `folien` |
| `start`, `icon`, `farbe` | optional (Standard: `index.html`, Standard-Symbol je Typ, Farbe je Typ) |
| `neuBis` | bis zu diesem Datum Abzeichen NEU |
| `reihenfolge` | kleiner = weiter vorn |
| `quelle` | Datei von außerhalb des Portals wird beim Bauen als Startdatei übernommen |
| `gesperrt` | `true` = Kachel mit Schloss, die Dateien werden NICHT veröffentlicht |
| `sperrtext` | Text auf der Info-Karte einer gesperrten Kachel |
| `sichtbar` | `false` = Inhalt komplett verstecken (Entwurf) |

## Neues Oberthema
In `themen.json` eintragen (Reihenfolge = Reihenfolge auf der Seite). Leere Themen werden nicht angezeigt.

## Sperren und Freischalten
Eine gesperrte Kachel wird nur angezeigt. Ihre Dateien kommen nicht nach `docs/` und damit nicht ins Netz.
Freischalten: `"gesperrt": true` löschen, `node bauen.js`, pushen. Mit `quelle` wird die aktuelle Fassung automatisch übernommen (bei REDLINE schon eingetragen).

## Veröffentlichen (GitHub Pages)
Repository, Settings, Pages, Branch `main`, Ordner `/docs`. Die Adresse ist öffentlich erreichbar, ein Passwortschutz ist bei Pages nicht möglich. Deshalb nur Eigenes veröffentlichen.

## Auf dem iPad
Adresse in **Safari** öffnen, Teilen, „Zum Home-Bildschirm“. Danach nur noch von dort starten. Die Home-Bildschirm-App hat einen eigenen Speicher, getrennt von Safari; Spielstände aus Safari sind dort nicht vorhanden.

Updates: Die App sucht beim Öffnen selbst nach einer neuen Version und lädt sie, solange man auf der Übersicht ist (in einem geöffneten Inhalt erst nach dem Schließen). Zusätzlich gibt es unten den Knopf „Nach Updates suchen“. Nach dem Laden ist alles auch ohne WLAN verfügbar.

## Heft und Karteikarten (Reiter „Heft“ und „Karten“)
Unten gibt es drei Reiter: **Apps** (die Kacheln), **Heft** und **Karten**.
Inhalt steht in `hefte/<thema>.js`, z. B. `hefte/impuls.js` (Bausteine merke, formel, skizze … – Anleitung oben in der Datei).
Ein neues Heft für ein anderes Thema: Datei kopieren, `thema`, `titel`, Kapitel und Skizzen anpassen, `node bauen.js`.
Die `id` einer Karteikarte nie ändern, daran hängt der Lernstand (gespeichert auf dem Gerät unter `gt-karten`).
Drucken: Knopf „Drucken / PDF“. Aus der Home-Bildschirm-App heraus öffnet sich dafür Safari (`?druck=impuls:k1`).

## Werkzeuge
- `node serve.js` startet einen Testserver für `docs/` (Port 8099).
- `node test-browser.js` ist der Browser-Test (Kacheln, Öffnen, Sperre, Service Worker, automatisches Update).
- `node test-lernen.js` prüft Heft, Druck-PDF und Karteikarten; Bilder und PDFs landen in `test-bilder/`.
