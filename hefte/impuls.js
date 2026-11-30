/* GT · Heft „Impuls & Stöße“
   =====================================================================
   Inhalt für Heft und Karteikarten. Grundlage: Blatt 1 (Trägheit und Impuls),
   Blatt 2 (Impulserhaltung), Blatt 3 (Unelastischer Stoß). Nur Theorie, keine Aufgaben.

   Bausteine (jeweils eine Liste in eckigen Klammern):
     ["merke",       "Text"]                                blauer Kasten
     ["text",        "Text"]                                normaler Absatz
     ["formel",      "Formel", "Wann gilt sie?"]            wichtige Formel: dick gerahmt
     ["nebenformel", "Formel", "Wann gilt sie?"]            weniger wichtige Formel: ohne Rahmen
     ["groessen",    [["Zeichen","Größe","Einheit"], …]]    Tabelle der Größen
     ["tabelle",     [["Kopf 1","Kopf 2",…], [Zeile], …]]   Tabelle mit Kopfzeile
     ["skizze",      "name", "Bildunterschrift"]            Skizze (unten in skizzen)
     ["achtung",     "Text"]                                oranger Kasten für typische Fehler

   Karteikarten je Kapitel: karten: [{id:"…", v:"Vorderseite", r:"Rückseite", s:"skizze"}]
   Die id nie ändern (daran hängt der Lernstand). s ist freiwillig.
   Brüche: {Zähler|Nenner}. Tiefgestellt: <sub>…</sub>. Fett: <b>…</b>.
   Abschnitt mit tief:true = Vertiefung, tritt optisch zurück.
   Schreibweise wie auf den Blättern: v = Geschwindigkeit vorher, u = Geschwindigkeit nachher,
   Bezugsrichtung s.
   ===================================================================== */
(window.GT_HEFTE = window.GT_HEFTE || []).push({
  thema: "impuls",
  titel: "Impuls & Stöße",
  kapitel: [
  /* ================================ Kapitel 1 ================================ */
  { kap: "k1", nr: 1, titel: "Trägheit und Impuls",
    ichkann: [
      "mit der Trägheit erklären, warum sich ein Teil eines Körpers weiterbewegt.",
      "den Impuls mit p = m · v berechnen und die Einheit angeben.",
      "km/h in m/s umrechnen.",
      "eine Bezugsrichtung festlegen und Impulse mit Vorzeichen angeben.",
      "den Gesamtimpuls mehrerer Körper berechnen.",
      "die Impulsänderung Δp = p<sub>2</sub> − p<sub>1</sub> berechnen, auch wenn sich die Richtung umkehrt."
    ],
    abschnitte: [
      { titel: "Trägheit", inhalt: [
        ["merke", "<b>Trägheit:</b> Jeder Körper behält seine Geschwindigkeit bei – Betrag und Richtung –, solange keine Kraft auf ihn wirkt. Ein ruhender Körper bleibt in Ruhe."],
        ["merke", "Je größer die <b>Masse</b>, desto träger ist ein Körper: Es ist schwerer, ihn zu beschleunigen, abzubremsen oder umzulenken."],
        ["skizze", "traegheit", "Der Anschlag bremst nur den Wagen. Auf den Klotz wirkt diese Kraft nicht – er behält seine Geschwindigkeit und rutscht nach vorn."],
        ["text", "Mit der Trägheit erklärst du, warum sich ein Teil weiterbewegt: Die Kraft wirkt nur auf einen Teil, zum Beispiel auf die Füße oder den Stiel. Der andere Teil behält seine Geschwindigkeit bei. Typische Beispiele: Gurt und Kopfstütze im Auto, die Tischdecke, die man unter dem Geschirr wegzieht, der Ketchup, der beim Abstoppen der Flasche herauskommt."],
        ["achtung", "Trägheit ist <b>keine Kraft</b>. Nichts „schleudert“ den Klotz nach vorn. Er fährt einfach weiter, während der Wagen unter ihm abgebremst wird."]
      ]},
      { titel: "Der Impuls", inhalt: [
        ["merke", "Der <b>Impuls</b> beschreibt die „Wucht“ eines bewegten Körpers. Er hängt von der Masse <b>und</b> von der Geschwindigkeit ab."],
        ["formel", "p = m · v", "für jeden bewegten Körper. Ein ruhender Körper (v = 0) hat den Impuls 0."],
        ["groessen", [["p", "Impuls", "kg · {m|s}"], ["m", "Masse", "kg"], ["v", "Geschwindigkeit", "{m|s}"]]],
        ["skizze", "impuls", "Ein schwerer, langsamer Körper kann denselben Impuls haben wie ein leichter, schneller."],
        ["merke", "Der Impuls ist eine <b>gerichtete Größe</b>: Er zeigt immer in dieselbe Richtung wie die Geschwindigkeit. Man zeichnet ihn als Pfeil."],
        ["nebenformel", "1 {m|s} = 3,6 {km|h}", "zum Umrechnen: km/h geteilt durch 3,6 ergibt m/s. Beispiel: 72 km/h = 20 m/s."],
        ["achtung", "Vor dem Rechnen die Geschwindigkeit in <b>m/s</b> umrechnen. Mit km/h kommt die Einheit kg · m/s nicht heraus."]
      ]},
      { titel: "Richtung, Vorzeichen und Gesamtimpuls", inhalt: [
        ["merke", "Zuerst legst du eine <b>Bezugsrichtung s</b> fest und zeichnest sie als Pfeil ein. Bewegung <b>in</b> Bezugsrichtung: v und p sind <b>positiv</b>. Bewegung <b>gegen</b> die Bezugsrichtung: v und p sind <b>negativ</b>."],
        ["skizze", "vorzeichen", "Wagen A fährt in Richtung s, Wagen B dagegen."],
        ["formel", "p<sub>ges</sub> = p<sub>1</sub> + p<sub>2</sub> + …", "für mehrere Körper. Alle Impulse werden <b>mit Vorzeichen</b> addiert."],
        ["merke", "Welche Bezugsrichtung du wählst, ist egal. Drehst du sie um, drehen sich alle Vorzeichen um. Die Beträge und das Ergebnis bleiben gleich."],
        ["achtung", "Ein Gesamtimpuls von 0 heißt nicht, dass sich nichts bewegt. Zwei Körper mit gleich großen, entgegengesetzten Impulsen haben zusammen den Impuls 0."]
      ]},
      { titel: "Impulsänderung", inhalt: [
        ["formel", "Δp = p<sub>2</sub> − p<sub>1</sub>", "immer: Δ heißt <b>nachher minus vorher</b>. p<sub>1</sub> ist der Impuls vorher, p<sub>2</sub> der Impuls nachher."],
        ["skizze", "wand", "Ein Ball prallt gleich schnell von der Wand zurück. Weil sich die Richtung umkehrt, ist die Impulsänderung doppelt so groß wie der Impuls vorher."],
        ["achtung", "Gleich schnell heißt nicht gleicher Impuls. Kehrt sich die Richtung um, wechselt das Vorzeichen, und Δp ist <b>nicht</b> 0."]
      ]}
    ],
    karten: [
      { id: "imp-k1-traeg", v: "Was bedeutet <b>Trägheit</b>?", r: "Ein Körper behält seine Geschwindigkeit bei – Betrag und Richtung –, solange keine Kraft auf ihn wirkt. Ein ruhender Körper bleibt in Ruhe." },
      { id: "imp-k1-masse", v: "Wovon hängt ab, wie träge ein Körper ist?", r: "Von seiner <b>Masse</b>. Je größer die Masse, desto schwerer lässt sich die Geschwindigkeit ändern." },
      { id: "imp-k1-koffer", v: "Ein Auto bremst stark. Ein Koffer auf der Rückbank rutscht nach vorn. Warum?", r: "Die Bremskraft wirkt auf das Auto, nicht auf den Koffer. Der Koffer behält wegen seiner Trägheit seine Geschwindigkeit und bewegt sich weiter, während das Auto langsamer wird.", s: "traegheit" },
      { id: "imp-k1-keinekraft", v: "Ist die Trägheit eine Kraft?", r: "Nein. Trägheit ist eine Eigenschaft jedes Körpers. Nichts schleudert den Koffer nach vorn – er fährt einfach weiter." },
      { id: "imp-k1-formel", v: "Wie berechnest du den <b>Impuls</b>?", r: "p = m · v<br>Impuls = Masse mal Geschwindigkeit" },
      { id: "imp-k1-einheit", v: "Welche Einheit hat der Impuls?", r: "kg · m/s" },
      { id: "imp-k1-richtung", v: "In welche Richtung zeigt der Impuls?", r: "In dieselbe Richtung wie die Geschwindigkeit. Der Impuls ist eine gerichtete Größe." },
      { id: "imp-k1-gleich", v: "Kann ein Tennisball denselben Impuls haben wie ein Auto?", r: "Ja, wenn er viel schneller ist. Der Impuls hängt von der Masse <b>und</b> der Geschwindigkeit ab.", s: "impuls" },
      { id: "imp-k1-kmh", v: "Wie rechnest du km/h in m/s um?", r: "Durch 3,6 teilen.<br>Beispiel: 72 km/h : 3,6 = 20 m/s" },
      { id: "imp-k1-bezug", v: "Wozu legst du eine <b>Bezugsrichtung</b> fest?", r: "Damit das Vorzeichen die Richtung angibt: in Bezugsrichtung positiv, dagegen negativ.", s: "vorzeichen" },
      { id: "imp-k1-umkehr", v: "Was ändert sich, wenn du die Bezugsrichtung umdrehst?", r: "Alle Vorzeichen drehen sich um. Die Beträge und die Aussage des Ergebnisses bleiben gleich." },
      { id: "imp-k1-ges", v: "Wie berechnest du den <b>Gesamtimpuls</b> mehrerer Körper?", r: "Alle Impulse mit Vorzeichen addieren:<br>p<sub>ges</sub> = p<sub>1</sub> + p<sub>2</sub> + …" },
      { id: "imp-k1-null", v: "Zwei Körper bewegen sich, ihr Gesamtimpuls ist trotzdem 0. Wie geht das?", r: "Ihre Impulse sind gleich groß und entgegengesetzt gerichtet. In der Summe heben sie sich auf." },
      { id: "imp-k1-delta", v: "Was bedeutet <b>Δp</b>?", r: "Die Impulsänderung: nachher minus vorher.<br>Δp = p<sub>2</sub> − p<sub>1</sub>" },
      { id: "imp-k1-wand", v: "Ein Ball prallt gleich schnell von einer Wand zurück. Ist Δp = 0?", r: "Nein. Die Richtung kehrt sich um, deshalb wechselt das Vorzeichen. Δp ist doppelt so groß wie der Impuls vorher.", s: "wand" }
    ]
  },
  /* ================================ Kapitel 2 ================================ */
  { kap: "k2", nr: 2, titel: "Impulserhaltung",
    ichkann: [
      "erklären, wann ein System abgeschlossen ist.",
      "den Impulserhaltungssatz nennen und anwenden.",
      "den Rückstoß mit dem Impuls erklären und berechnen.",
      "beachten, dass sich die Masse nach einem Ausstoß ändert.",
      "erklären, warum eine Rakete keine Luft braucht.",
      { t: "begründen, warum Δp<sub>1</sub> = −Δp<sub>2</sub> gilt.", tief: true }
    ],
    abschnitte: [
      { titel: "Abgeschlossenes System", inhalt: [
        ["merke", "Ein <b>System</b> sind die Körper, die du gemeinsam betrachtest. Es ist <b>abgeschlossen</b>, wenn von außen keine Kraft darauf wirkt oder sich die äußeren Kräfte gegenseitig aufheben."],
        ["skizze", "system", "Kräfte zwischen den Körpern des Systems sind erlaubt. Sie dürfen auch sehr groß sein."],
        ["text", "Gut als abgeschlossen gelten: Körper im Weltall weit weg von Himmelskörpern, Wagen, die reibungsfrei rollen, Menschen auf glattem Eis und kurze Stöße, bei denen die Reibung kaum Zeit hat zu wirken."]
      ]},
      { titel: "Der Impulserhaltungssatz", inhalt: [
        ["formel", "p<sub>vorher</sub> = p<sub>nachher</sub>", "in einem abgeschlossenen System. Gemeint ist jeweils der <b>Gesamtimpuls</b> aller Körper."],
        ["merke", "Impuls kann von einem Körper auf einen anderen übergehen. Er kann aber weder entstehen noch verschwinden."],
        ["achtung", "Erhalten bleibt der <b>Gesamtimpuls</b>, nicht der Impuls jedes einzelnen Körpers. Die Körper geben sich gegenseitig Impuls ab."]
      ]},
      { titel: "Warum bleibt der Impuls erhalten?", tief: true, inhalt: [
        ["merke", "Zwei Körper drücken gleich stark und gleich lange aufeinander, aber in entgegengesetzte Richtungen (Wechselwirkung). Deshalb gewinnt der eine genau so viel Impuls, wie der andere verliert."],
        ["nebenformel", "Δp<sub>1</sub> = −Δp<sub>2</sub>", "für zwei Körper, die nur miteinander wechselwirken."]
      ]},
      { titel: "Rückstoß", inhalt: [
        ["merke", "<b>Rückstoß:</b> Zwei Körper ruhen zuerst gemeinsam und stoßen sich dann voneinander ab. Der Gesamtimpuls ist vorher 0, also auch nachher. Die beiden Impulse sind danach <b>gleich groß</b> und <b>entgegengesetzt</b>."],
        ["skizze", "rueckstoss", "Gleich lange Impulspfeile – aber der leichte Wagen ist viel schneller."],
        ["formel", "0 = m<sub>1</sub> · u<sub>1</sub> + m<sub>2</sub> · u<sub>2</sub>", "wenn beide Körper vorher ruhen. u<sub>1</sub> und u<sub>2</sub> sind die Geschwindigkeiten nachher, mit Vorzeichen."],
        ["merke", "Der Körper mit der <b>kleineren Masse</b> bekommt die <b>größere Geschwindigkeit</b>. Beim Gewehr fliegt die leichte Kugel sehr schnell weg, das schwere Gewehr bewegt sich nur langsam zurück."],
        ["achtung", "Wird ein Teil ausgestoßen oder weggeworfen, fehlt seine Masse danach: Masse nachher = Masse vorher − ausgestoßene Masse."]
      ]},
      { titel: "Die Rakete", inhalt: [
        ["merke", "Eine Rakete stößt Gas mit großer Geschwindigkeit nach hinten aus. Das Gas bekommt Impuls nach hinten, die Rakete genau so viel Impuls nach vorn."],
        ["skizze", "rakete", "Rakete und Gas bilden zusammen ein abgeschlossenes System mit dem Gesamtimpuls 0."],
        ["achtung", "Die Rakete stößt sich <b>nicht</b> an der Luft ab. Sie funktioniert auch im luftleeren Weltall. Der Rückstoß entsteht allein durch das ausgestoßene Gas."]
      ]}
    ],
    karten: [
      { id: "imp-k2-system", v: "Wann ist ein System <b>abgeschlossen</b>?", r: "Wenn von außen keine Kraft auf die Körper wirkt oder sich die äußeren Kräfte aufheben. Kräfte zwischen den Körpern sind erlaubt.", s: "system" },
      { id: "imp-k2-beispiele", v: "Nenne Situationen, die man als abgeschlossenes System behandeln kann.", r: "Weltall weit weg von Himmelskörpern, reibungsfrei rollende Wagen, glattes Eis, kurze Stöße." },
      { id: "imp-k2-satz", v: "Wie lautet der <b>Impulserhaltungssatz</b>?", r: "In einem abgeschlossenen System bleibt der Gesamtimpuls erhalten:<br>p<sub>vorher</sub> = p<sub>nachher</sub>" },
      { id: "imp-k2-einzeln", v: "Bleibt der Impuls jedes einzelnen Körpers erhalten?", r: "Nein, nur der Gesamtimpuls. Die Körper geben sich gegenseitig Impuls ab." },
      { id: "imp-k2-warum", v: "Warum gewinnt der eine Körper genau so viel Impuls, wie der andere verliert?", r: "Beide drücken gleich stark und gleich lange aufeinander, aber in entgegengesetzte Richtungen:<br>Δp<sub>1</sub> = −Δp<sub>2</sub>" },
      { id: "imp-k2-rueck", v: "Was ist <b>Rückstoß</b>?", r: "Zwei Körper ruhen gemeinsam und stoßen sich ab. Der Gesamtimpuls bleibt 0, also haben sie danach gleich große, entgegengesetzte Impulse.", s: "rueckstoss" },
      { id: "imp-k2-formel", v: "Welche Gleichung gilt beim Rückstoß, wenn beide Körper vorher ruhen?", r: "0 = m<sub>1</sub> · u<sub>1</sub> + m<sub>2</sub> · u<sub>2</sub>" },
      { id: "imp-k2-leicht", v: "Wer wird beim Abstoßen schneller: der leichte oder der schwere Körper?", r: "Der leichte. Beide Impulse sind gleich groß, also braucht die kleinere Masse die größere Geschwindigkeit." },
      { id: "imp-k2-skater", v: "Jemand steht auf einem Skateboard und wirft einen Ball nach vorn. Was passiert?", r: "Er rollt nach hinten. Der Ball bekommt Impuls nach vorn, der Werfer gleich viel Impuls nach hinten." },
      { id: "imp-k2-masse", v: "Worauf musst du bei der Masse achten, wenn etwas ausgestoßen wird?", r: "Der ausgestoßene Teil fehlt danach:<br>Masse nachher = Masse vorher − ausgestoßene Masse" },
      { id: "imp-k2-rakete", v: "Wie kommt eine Rakete voran?", r: "Sie stößt Gas schnell nach hinten aus. Das Gas bekommt Impuls nach hinten, die Rakete gleich viel nach vorn.", s: "rakete" },
      { id: "imp-k2-luft", v: "Stößt sich eine Rakete an der Luft ab?", r: "Nein. Sie funktioniert auch im luftleeren Weltall. Der Rückstoß entsteht allein durch das ausgestoßene Gas." }
    ]
  },
  /* ================================ Kapitel 3 ================================ */
  { kap: "k3", nr: 3, titel: "Stöße",
    ichkann: [
      "erklären, warum bei Stößen der Impuls erhalten bleibt.",
      "vollständig unelastische Stöße erkennen.",
      "die gemeinsame Geschwindigkeit u nach dem Stoß berechnen, auch wenn sich die Körper entgegenkommen.",
      "am Vorzeichen von u die Richtung nach dem Stoß ablesen.",
      "elastische und unelastische Stöße unterscheiden."
    ],
    abschnitte: [
      { titel: "Was ist ein Stoß?", inhalt: [
        ["merke", "Bei einem <b>Stoß</b> drücken zwei Körper für kurze Zeit sehr stark aufeinander. Äußere Kräfte wie die Reibung spielen in dieser kurzen Zeit kaum eine Rolle. Deshalb gilt: Der <b>Gesamtimpuls bleibt erhalten</b>."],
        ["tabelle", [["", "vollständig unelastisch", "elastisch"], ["nach dem Stoß", "Körper bleiben verbunden", "Körper trennen sich wieder"], ["Verformung", "bleibt", "geht ganz zurück"], ["Impuls", "bleibt erhalten", "bleibt erhalten"], ["Bewegungsenergie", "ein Teil wird umgewandelt", "bleibt erhalten"]]],
        ["text", "Die meisten Stöße im Alltag liegen irgendwo dazwischen."]
      ]},
      { titel: "Der vollständig unelastische Stoß", inhalt: [
        ["merke", "<b>Vollständig unelastischer Stoß:</b> Die Körper bleiben nach dem Stoß verbunden und bewegen sich mit derselben Geschwindigkeit <b>u</b> weiter. Beispiele: Auffahrunfall mit Knautschzone, Tackle, Aufspringen, Andocken."],
        ["skizze", "unelastisch", "Vor dem Stoß zwei Geschwindigkeiten v<sub>1</sub> und v<sub>2</sub>, nach dem Stoß eine gemeinsame Geschwindigkeit u."],
        ["formel", "m<sub>1</sub> · v<sub>1</sub> + m<sub>2</sub> · v<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>) · u", "beim vollständig unelastischen Stoß. Links steht der Gesamtimpuls vorher, rechts der Gesamtimpuls nachher."],
        ["formel", "u = {m<sub>1</sub> · v<sub>1</sub> + m<sub>2</sub> · v<sub>2</sub>|m<sub>1</sub> + m<sub>2</sub>}", "dieselbe Gleichung, nach u aufgelöst."],
        ["groessen", [["v<sub>1</sub>, v<sub>2</sub>", "Geschwindigkeiten vor dem Stoß", "{m|s}"], ["u", "gemeinsame Geschwindigkeit nach dem Stoß", "{m|s}"], ["m<sub>1</sub>, m<sub>2</sub>", "Massen der Körper", "kg"]]],
        ["merke", "<b>Vorzeichen:</b> v und u in Richtung s positiv, dagegen negativ. Ein ruhender Körper hat v = 0."],
        ["merke", "<b>Kontrolle:</b> Stößt ein Körper auf einen ruhenden, ist u kleiner als v<sub>1</sub>. Derselbe Impuls verteilt sich jetzt auf mehr Masse."],
        ["merke", "Kommen sich die Körper entgegen, zeigt das <b>Vorzeichen von u</b>, wer sich durchsetzt: Das Paket bewegt sich in die Richtung des Körpers, der vorher den größeren Impuls (Betrag) hatte. Ist u = 0, bleiben beide stehen."],
        ["achtung", "Kommt Körper 2 entgegen, setzt du v<sub>2</sub> <b>negativ</b> ein. Wer das Minus vergisst, bekommt eine viel zu große Geschwindigkeit u."],
        ["text", "Beim unelastischen Stoß wird ein Teil der Bewegungsenergie in Verformung und Wärme umgewandelt. Die Knautschzone eines Autos nutzt genau das. Der Impuls bleibt trotzdem vollständig erhalten."]
      ]},
      { titel: "Der elastische Stoß", inhalt: [
        ["merke", "<b>Elastischer Stoß:</b> Die Körper prallen voneinander ab und trennen sich wieder. Ihre Verformung geht vollständig zurück. <b>Impuls und Bewegungsenergie</b> bleiben erhalten. Beispiele: Billardkugeln, Stahlkugeln am Kugelstoßpendel, annähernd ein Flummi."],
        ["skizze", "elastisch", "Gleich schwere Kugeln: Die stoßende Kugel bleibt liegen, die ruhende rollt mit derselben Geschwindigkeit weiter."],
        ["merke", "Sonderfall <b>gleiche Massen</b>, ein Körper ruht: Die Körper tauschen ihre Geschwindigkeiten."],
        ["merke", "Prallt ein leichter Körper auf einen sehr schweren, ruhenden Körper (Ball gegen Wand), kehrt er fast mit derselben Geschwindigkeit um. Der schwere Körper bewegt sich kaum."]
      ]}
    ],
    karten: [
      { id: "imp-k3-stoss", v: "Warum bleibt bei einem Stoß der Impuls erhalten?", r: "Die Körper drücken nur kurz und stark aufeinander. Äußere Kräfte wie die Reibung spielen in dieser kurzen Zeit kaum eine Rolle." },
      { id: "imp-k3-unel", v: "Was ist ein <b>vollständig unelastischer Stoß</b>?", r: "Die Körper bleiben nach dem Stoß verbunden und bewegen sich mit derselben Geschwindigkeit u weiter.", s: "unelastisch" },
      { id: "imp-k3-bsp", v: "Nenne Beispiele für vollständig unelastische Stöße.", r: "Auffahrunfall, bei dem sich die Autos verhaken, Tackle, Aufspringen auf ein Board, Andocken im All." },
      { id: "imp-k3-bilanz", v: "Wie lautet die Impulsbilanz beim vollständig unelastischen Stoß?", r: "m<sub>1</sub> · v<sub>1</sub> + m<sub>2</sub> · v<sub>2</sub> = (m<sub>1</sub> + m<sub>2</sub>) · u" },
      { id: "imp-k3-u", v: "Wie berechnest du die gemeinsame Geschwindigkeit <b>u</b>?", r: "u = {m<sub>1</sub> · v<sub>1</sub> + m<sub>2</sub> · v<sub>2</sub>|m<sub>1</sub> + m<sub>2</sub>}" },
      { id: "imp-k3-kleiner", v: "Ein Körper stößt auf einen ruhenden und bleibt hängen. Warum ist u kleiner als v<sub>1</sub>?", r: "Derselbe Impuls verteilt sich auf mehr Masse." },
      { id: "imp-k3-minus", v: "Zwei Körper kommen sich entgegen. Wie setzt du v<sub>2</sub> ein?", r: "Mit negativem Vorzeichen, wenn die Bezugsrichtung s in Richtung von v<sub>1</sub> zeigt." },
      { id: "imp-k3-durch", v: "Zwei Körper prallen frontal zusammen und bleiben verbunden. Woran erkennst du, wer sich durchsetzt?", r: "Am Vorzeichen von u. Das Paket bewegt sich in die Richtung des Körpers, der vorher den größeren Impuls (Betrag) hatte." },
      { id: "imp-k3-energie", v: "Was passiert beim unelastischen Stoß mit der Bewegungsenergie?", r: "Ein Teil wird in Verformung und Wärme umgewandelt, zum Beispiel in der Knautschzone. Der Impuls bleibt trotzdem erhalten." },
      { id: "imp-k3-el", v: "Was ist ein <b>elastischer Stoß</b>?", r: "Die Körper prallen ab und trennen sich wieder. Die Verformung geht ganz zurück. Impuls und Bewegungsenergie bleiben erhalten." },
      { id: "imp-k3-elbsp", v: "Nenne Beispiele für (fast) elastische Stöße.", r: "Billardkugeln, Stahlkugeln am Kugelstoßpendel, ein Flummi." },
      { id: "imp-k3-tausch", v: "Zwei gleich schwere Kugeln, eine ruht. Was passiert beim elastischen Stoß?", r: "Sie tauschen die Geschwindigkeiten: Die stoßende Kugel bleibt liegen, die ruhende rollt mit derselben Geschwindigkeit weiter.", s: "elastisch" },
      { id: "imp-k3-unterschied", v: "Was unterscheidet einen elastischen von einem vollständig unelastischen Stoß?", r: "Elastisch: Die Körper trennen sich, die Bewegungsenergie bleibt erhalten.<br>Vollständig unelastisch: Die Körper bleiben verbunden, ein Teil der Bewegungsenergie wird umgewandelt.<br>Bei beiden bleibt der Impuls erhalten." }
    ]
  },
  /* ================================ Kapitel 4 ================================ */
  { kap: "k4", nr: 4, titel: "Kraftstoß",
    ichkann: [
      "den Kraftstoß definieren und F̄ · Δt = Δp anwenden.",
      "die mittlere Kraft aus Δp und Δt berechnen.",
      "aus einem F-t-Diagramm Δt, F̄ und Δp bestimmen.",
      "erklären, wie Knautschzone, Gurt und Airbag die Kraft verringern.",
      "den Kraftstoß als Impuls deuten, den zwei Körper austauschen."
    ],
    abschnitte: [
      { titel: "Kraft und Impulsänderung", inhalt: [
        ["merke", "Damit sich der Impuls eines Körpers ändert, muss eine <b>Kraft</b> eine gewisse <b>Zeit</b> lang auf ihn wirken. Das Produkt aus mittlerer Kraft und Zeitdauer heißt <b>Kraftstoß</b>."],
        ["formel", "F̄ · Δt = Δp", "für jeden Körper, auf den während der Zeit Δt eine Kraft wirkt. Der Kraftstoß ist genau so groß wie die Impulsänderung."],
        ["groessen", [["F̄", "mittlere Kraft während Δt", "N"], ["Δt", "Zeitdauer der Krafteinwirkung", "s"], ["Δp", "Impulsänderung", "kg · {m|s}"]]],
        ["nebenformel", "F̄ = {Δp|Δt}", "zum Berechnen der mittleren Kraft. Bei konstanter Kraft ist F̄ einfach die Kraft F."],
        ["nebenformel", "1 N · s = 1 kg · {m|s}", "Kraftstoß und Impuls haben dieselbe Einheit."],
        ["text", "Das passt zu F = m · a: Mit a = {Δv|Δt} wird F · Δt = m · Δv = Δp."],
        ["merke", "Treffen zwei Körper aufeinander, wirken die Kräfte gleich lange, gleich stark und entgegengesetzt. Beide erhalten deshalb einen gleich großen, entgegengesetzten Kraftstoß: Der Kraftstoß ist der <b>Impuls, den die Körper austauschen</b>."],
        ["achtung", "Δt in <b>Sekunden</b> einsetzen: 100 ms = 0,1 s."]
      ]},
      { titel: "Das F-t-Diagramm", inhalt: [
        ["merke", "Die <b>Fläche unter der Kurve</b> im F-t-Diagramm ist der Kraftstoß und damit die Impulsänderung Δp."],
        ["skizze", "kraftstoss", "Das Rechteck F̄ · Δt hat dieselbe Fläche wie die Fläche unter dem Buckel."],
        ["merke", "Die <b>mittlere Kraft F̄</b> ist die Höhe eines Rechtecks über der Zeit Δt, das dieselbe Fläche hat wie die Fläche unter der Kurve."],
        ["text", "So wertest du ein F-t-Diagramm aus: Die Breite des Kraftverlaufs ist Δt. Aus der mittleren Kraft und Δt erhältst du Δp = F̄ · Δt. Mit der Masse folgt daraus die Geschwindigkeitsänderung."],
        ["achtung", "Die Spitze der Kurve ist <b>nicht</b> die mittlere Kraft. Bei einem buckelförmigen Verlauf wie beim Crashtest ist die Spitze etwa doppelt so groß wie F̄."]
      ]},
      { titel: "Knautschzone, Gurt und Airbag", inhalt: [
        ["merke", "Bei einem Unfall ist die Impulsänderung festgelegt: Δp = m · Δv. Knautschzone, Gurt und Airbag <b>verlängern die Zeit Δt</b>, in der der Körper abgebremst wird. Dadurch wird die mittlere Kraft F̄ = {Δp|Δt} <b>kleiner</b>."],
        ["skizze", "knautsch", "Gleiche Fläche, also gleiches Δp. Dreimal so lange Zeit, also nur ein Drittel der Kraft."],
        ["text", "Bei echten Crashtests gegen eine starre Wand mit 56 km/h dauert das Abbremsen des Autos etwa 120 ms. Ohne Gurt prallt der Körper dagegen in wenigen Hundertstelsekunden auf Lenkrad oder Armaturenbrett."],
        ["text", "Das gleiche Prinzip im Alltag: Turnmatte, beim Landen in die Knie gehen, einen Ball mit nachgebenden Händen fangen, Fahrradhelm."],
        ["achtung", "Ein Auto soll sich beim Unfall verformen. Ein ganz steifes Auto würde in sehr kurzer Zeit stehen bleiben – die Kraft auf die Insassen wäre viel größer."]
      ]}
    ],
    karten: [
      { id: "imp-k4-def", v: "Was ist der <b>Kraftstoß</b>?", r: "Das Produkt aus mittlerer Kraft und Zeitdauer: F̄ · Δt. Er ist genau so groß wie die Impulsänderung Δp." },
      { id: "imp-k4-formel", v: "Wie hängen Kraft und Impulsänderung zusammen?", r: "F̄ · Δt = Δp<br>also F̄ = {Δp|Δt}" },
      { id: "imp-k4-einheit", v: "Welche Einheit hat der Kraftstoß?", r: "N · s. Das ist dasselbe wie kg · m/s, die Einheit des Impulses." },
      { id: "imp-k4-newton", v: "Wie folgt F · Δt = Δp aus F = m · a?", r: "Mit a = {Δv|Δt} wird F = m · {Δv|Δt}, also F · Δt = m · Δv = Δp." },
      { id: "imp-k4-flaeche", v: "Was bedeutet die Fläche unter der Kurve im F-t-Diagramm?", r: "Sie ist der Kraftstoß, also die Impulsänderung Δp.", s: "kraftstoss" },
      { id: "imp-k4-mittel", v: "Was ist die <b>mittlere Kraft</b> F̄?", r: "Die Höhe eines Rechtecks über Δt, das dieselbe Fläche hat wie die Fläche unter der Kurve. Eine konstante Kraft F̄ würde denselben Kraftstoß bewirken." },
      { id: "imp-k4-spitze", v: "Ist die Spitze der F-t-Kurve die mittlere Kraft?", r: "Nein. Bei einem buckelförmigen Verlauf wie beim Crashtest ist die Spitze etwa doppelt so groß wie F̄." },
      { id: "imp-k4-ablesen", v: "Was liest du aus einem F-t-Diagramm ab, um Δp zu bestimmen?", r: "Die Dauer Δt (Breite des Kraftverlaufs) und die mittlere Kraft F̄. Dann gilt Δp = F̄ · Δt." },
      { id: "imp-k4-knautsch", v: "Warum schützt die <b>Knautschzone</b>?", r: "Δp ist beim Unfall festgelegt. Die Knautschzone verlängert Δt – dadurch wird die mittlere Kraft F̄ = Δp / Δt kleiner.", s: "knautsch" },
      { id: "imp-k4-gurt", v: "Wie schützen Gurt und Airbag?", r: "Wie die Knautschzone: Sie bremsen den Körper über eine längere Zeit ab. Längeres Δt bei gleichem Δp bedeutet eine kleinere Kraft." },
      { id: "imp-k4-doppelt", v: "Das Abbremsen dauert doppelt so lange. Was passiert mit der mittleren Kraft?", r: "Sie halbiert sich, denn Δp bleibt gleich: F̄ = Δp / Δt." },
      { id: "imp-k4-alltag", v: "Nenne Alltagsbeispiele, bei denen Δt verlängert wird, um die Kraft zu verringern.", r: "Turnmatte, beim Landen in die Knie gehen, Ball mit nachgebenden Händen fangen, Fahrradhelm." },
      { id: "imp-k4-austausch", v: "Zwei Körper stoßen zusammen. Welchen Kraftstoß erhalten sie?", r: "Gleich große, entgegengesetzte Kraftstöße: Die Kräfte sind gleich stark, entgegengesetzt und wirken gleich lange. Der eine gewinnt so viel Impuls, wie der andere verliert." },
      { id: "imp-k4-ms", v: "Worauf musst du beim Einsetzen von Δt achten?", r: "Δt in Sekunden einsetzen: 100 ms = 0,1 s." }
    ]
  }
  ],

  /* ============================== Skizzen ==============================
     G = Zeichenhilfen aus dem Portal: svg, pf (Pfeil), t (Text), l (Linie), k (Kreis), wagen, feder.
     Farben der Pfeile: "k" grau-schwarz, "b" blau, "o" orange, "g" grün. */
  skizzen: {
    traegheit(G) { const id = "s-traeg"; let g = "";
      g += G.t(165, 22, "Wagen fährt", "gr") + G.l(20, 170, 300, 170, "k");
      g += G.wagen(60, 170, 150, 44, "", "#9cc1ef") + `<rect x="95" y="78" width="60" height="36" rx="3" fill="#c46a00"/>` + G.t(125, 101, "Klotz", "wt");
      g += G.pf(id, 80, 56, 180, 56, "b", "pb") + G.t(130, 46, "v", "bt") + G.t(160, 196, "Wagen und Klotz gleich schnell", "st");
      g += G.t(480, 22, "Wagen wird gestoppt", "gr") + G.l(340, 170, 620, 170, "k") + `<rect x="590" y="96" width="14" height="74" fill="#9aa5b5"/>`;
      g += G.wagen(440, 170, 150, 44, "", "#9cc1ef") + `<rect x="475" y="78" width="60" height="36" rx="3" class="md"/>` + `<rect x="520" y="78" width="60" height="36" rx="3" fill="#c46a00"/>` + G.t(550, 101, "Klotz", "wt");
      g += G.pf(id, 500, 56, 586, 56, "o", "m") + G.t(543, 46, "Klotz fährt weiter", "mt") + G.t(480, 196, "Anschlag bremst nur den Wagen", "st");
      return G.svg(id, 640, 206, g, "Trägheit: Klotz auf einem Wagen"); },
    impuls(G) { const id = "s-imp"; let g = "";
      g += G.t(190, 18, "Geschwindigkeit", "st") + G.t(420, 18, "Impuls p = m · v", "st");
      g += `<rect x="30" y="34" width="110" height="56" rx="6" fill="#1f6fd1"/>` + G.t(85, 67, "große Masse", "wt");
      g += G.pf(id, 150, 62, 200, 62, "k", "k") + G.t(175, 52, "v klein", "st");
      g += G.k(85, 140, 13, "#c46a00") + G.t(85, 172, "kleine Masse", "st");
      g += G.pf(id, 108, 140, 290, 140, "k", "k") + G.t(199, 130, "v groß", "st");
      g += G.pf(id, 320, 62, 520, 62, "b", "pbd2") + G.t(530, 67, "p", "bt", "start");
      g += G.pf(id, 320, 140, 520, 140, "o", "md2") + G.t(530, 145, "p", "mt", "start");
      g += G.t(420, 192, "gleich lange Pfeile: gleicher Impuls", "st");
      return G.svg(id, 640, 202, g, "Gleicher Impuls bei verschiedener Masse"); },
    vorzeichen(G) { const id = "s-vz"; let g = "";
      g += G.pf(id, 40, 30, 150, 30, "k", "ax") + G.t(160, 35, "Bezugsrichtung s", "gr", "start");
      g += G.l(30, 160, 610, 160, "k");
      g += G.wagen(115, 160, 120, 40, "A", "#1f6fd1") + G.pf(id, 245, 128, 310, 128, "b", "pb");
      g += G.wagen(420, 160, 120, 40, "B", "#c46a00") + G.pf(id, 410, 128, 345, 128, "o", "m");
      g += G.t(175, 188, "in Richtung s: v > 0, p > 0", "bt") + G.t(480, 188, "gegen s: v < 0, p < 0", "mt");
      return G.svg(id, 640, 200, g, "Vorzeichen und Bezugsrichtung"); },
    wand(G) { const id = "s-wand"; let g = "";
      g += G.pf(id, 30, 24, 120, 24, "k", "ax") + G.t(128, 29, "s", "gr", "start");
      g += `<rect x="560" y="42" width="16" height="176" fill="#9aa5b5"/>` + G.t(568, 236, "Wand", "st");
      g += G.t(30, 75, "vorher", "gr", "start") + G.k(530, 70, 14, "#1f6fd1") + G.pf(id, 360, 70, 510, 70, "b", "pb") + G.t(435, 58, "p₁", "bt");
      g += G.t(30, 135, "nachher", "gr", "start") + G.k(530, 130, 14, "#1f6fd1") + G.pf(id, 510, 130, 360, 130, "o", "m") + G.t(435, 118, "p₂ = −p₁", "mt");
      g += G.t(30, 195, "Änderung", "gr", "start") + G.pf(id, 510, 190, 210, 190, "g", "pgn") + G.t(360, 178, "Δp = p₂ − p₁: doppelt so lang", "gnt");
      return G.svg(id, 640, 244, g, "Impulsänderung beim Abprallen"); },
    system(G) { const id = "s-sys"; let g = "";
      g += `<rect x="60" y="24" width="520" height="160" rx="18" class="g"/>` + G.t(80, 48, "System", "gr", "start");
      g += G.l(90, 160, 550, 160, "k");
      g += G.wagen(150, 160, 125, 42, "1", "#1f6fd1") + G.wagen(325, 160, 125, 42, "2", "#c46a00") + G.feder(275, 131, 325, 131, 5, 7);
      g += G.pf(id, 250, 84, 180, 84, "b", "pb") + G.t(215, 74, "Kraft auf 1", "bt");
      g += G.pf(id, 350, 84, 420, 84, "o", "m") + G.t(385, 74, "Kraft auf 2", "mt");
      g += G.t(320, 206, "Innere Kräfte: gleich groß, entgegengesetzt. Von außen wirkt keine Kraft.", "st");
      return G.svg(id, 640, 216, g, "Abgeschlossenes System"); },
    rueckstoss(G) { const id = "s-rueck"; let g = "";
      g += G.t(30, 30, "vorher", "gr", "start") + G.t(610, 30, "beide ruhen: Gesamtimpuls 0", "st", "end");
      g += G.l(120, 100, 520, 100, "k") + G.wagen(170, 100, 150, 46, "m₁", "#1f6fd1") + G.feder(320, 70, 344, 70, 3, 6) + G.wagen(344, 100, 90, 34, "m₂", "#c46a00");
      g += G.t(30, 140, "nachher", "gr", "start");
      g += G.l(20, 210, 620, 210, "k") + G.wagen(100, 210, 150, 46, "m₁", "#1f6fd1") + G.wagen(430, 210, 90, 34, "m₂", "#c46a00");
      g += G.pf(id, 94, 180, 60, 180, "k", "k") + G.t(77, 170, "u₁", "st") + G.pf(id, 526, 190, 612, 190, "k", "k") + G.t(569, 180, "u₂", "st");
      g += G.pf(id, 250, 236, 150, 236, "b", "pb") + G.t(258, 241, "p₁", "bt", "start") + G.pf(id, 430, 236, 530, 236, "o", "m") + G.t(422, 241, "p₂", "mt", "end");
      return G.svg(id, 640, 250, g, "Rückstoß zweier Wagen"); },
    rakete(G) { const id = "s-rak"; let g = "";
      g += G.t(320, 30, "vorher in Ruhe: Gesamtimpuls 0", "st");
      g += `<ellipse cx="250" cy="102" rx="44" ry="26" fill="#f6d2a8"/><ellipse cx="200" cy="102" rx="30" ry="18" fill="#fae5cc"/>`;
      g += `<path d="M300 84 L270 62 L290 84 Z M300 120 L270 142 L290 120 Z" fill="#1f6fd1"/>`;
      g += `<rect x="290" y="80" width="170" height="44" rx="10" fill="#dfeafa" stroke="#3d4757" stroke-width="1.8"/><path d="M460 80 L516 102 L460 124 Z" fill="#1f6fd1"/>` + G.t(375, 107, "Rakete", "gr");
      g += G.t(235, 107, "Gas", "mt");
      g += G.pf(id, 230, 165, 110, 165, "o", "m") + G.t(170, 155, "p Gas", "mt");
      g += G.pf(id, 410, 165, 530, 165, "b", "pb") + G.t(470, 155, "p Rakete", "bt");
      g += G.t(320, 200, "nachher: gleich große, entgegengesetzte Impulse", "st");
      return G.svg(id, 640, 212, g, "Rückstoß einer Rakete"); },
    unelastisch(G) { const id = "s-unel"; let g = "";
      g += G.t(160, 22, "vor dem Stoß", "gr") + G.l(20, 150, 300, 150, "k");
      g += G.wagen(40, 150, 90, 40, "m₁", "#1f6fd1") + G.wagen(190, 150, 90, 40, "m₂", "#c46a00");
      g += G.pf(id, 55, 70, 125, 70, "b", "pb") + G.t(90, 60, "v₁", "bt") + G.pf(id, 265, 70, 205, 70, "o", "m") + G.t(235, 60, "v₂", "mt");
      g += G.t(480, 22, "nach dem Stoß", "gr") + G.l(340, 150, 620, 150, "k");
      g += G.wagen(390, 150, 90, 40, "m₁", "#1f6fd1") + G.wagen(480, 150, 90, 40, "m₂", "#c46a00");
      g += G.pf(id, 440, 70, 520, 70, "g", "pgn") + G.t(480, 60, "u", "gnt");
      g += G.pf(id, 250, 186, 390, 186, "k", "ax") + G.t(398, 191, "s", "gr", "start");
      return G.svg(id, 640, 200, g, "Vollständig unelastischer Stoß"); },
    elastisch(G) { const id = "s-el"; let g = "";
      g += G.t(30, 66, "vorher", "gr", "start") + G.l(130, 84, 620, 84, "k");
      g += G.k(220, 64, 20, "#1f6fd1") + G.t(220, 69, "1", "wt") + G.pf(id, 248, 64, 318, 64, "b", "pb") + G.t(283, 52, "v", "bt");
      g += G.k(400, 64, 20, "#c46a00") + G.t(400, 69, "2", "wt") + G.t(400, 34, "ruht", "st");
      g += G.t(30, 156, "nachher", "gr", "start") + G.l(130, 174, 620, 174, "k");
      g += G.k(360, 154, 20, "#1f6fd1") + G.t(360, 159, "1", "wt") + G.t(360, 124, "ruht", "st");
      g += G.k(480, 154, 20, "#c46a00") + G.t(480, 159, "2", "wt") + G.pf(id, 508, 154, 578, 154, "o", "m") + G.t(543, 142, "v", "mt");
      g += G.t(375, 204, "gleiche Massen: Die Geschwindigkeiten werden getauscht", "st");
      return G.svg(id, 640, 214, g, "Elastischer Stoß gleich schwerer Kugeln"); },
    // Buckel F(t) = Fmax · sin²(π t/Δt) als Pfad (x0..x1, Höhe h über der Achse y0)
    _buckel(x0, x1, y0, h) { let d = "M" + x0 + " " + y0; for (let i = 1; i <= 80; i++) { const u = i / 80; d += "L" + (x0 + (x1 - x0) * u).toFixed(1) + " " + (y0 - h * Math.pow(Math.sin(Math.PI * u), 2)).toFixed(1); } return d; },
    kraftstoss(G) { const id = "s-kst", y0 = 220, x0 = 80, x1 = 440, h = 160, B = this._buckel(x0, x1, y0, h); let g = "";
      g += G.pf(id, 60, y0, 600, y0, "k", "ax") + G.pf(id, 60, y0 + 10, 60, 24, "k", "ax") + G.t(606, y0 + 5, "t", "gr", "start") + G.t(70, 30, "F", "gr", "start");
      g += '<path d="' + B + 'L' + x1 + ' ' + y0 + 'Z" fill="#dfeafa"/><path class="pb" d="' + B + '"/>';
      g += '<rect x="' + x0 + '" y="' + (y0 - h / 2) + '" width="' + (x1 - x0) + '" height="' + (h / 2) + '" class="md"/>' + G.l(x0, y0 - h / 2, x1, y0 - h / 2, "m") + G.t(x1 + 10, y0 - h / 2 + 5, "F̄", "mt", "start");
      g += G.t(260, y0 - 30, "Fläche = Kraftstoß = Δp", "bt");
      g += G.pf(id, x0, y0 + 22, x1, y0 + 22, "k", "k", true) + G.t(260, y0 + 42, "Δt", "gr");
      g += G.l(300, y0 - h, x1 + 50, y0 - h, "g") + G.t(x1 + 56, y0 - h + 5, "Spitze ≈ 2 · F̄", "st", "start");
      return G.svg(id, 640, 270, g, "Kraftstoß im F-t-Diagramm"); },
    knautsch(G) { const id = "s-kn", y0 = 220, x0 = 80; let g = "";
      g += G.pf(id, 60, y0, 600, y0, "k", "ax") + G.pf(id, 60, y0 + 10, 60, 20, "k", "ax") + G.t(606, y0 + 5, "t", "gr", "start") + G.t(70, 26, "F", "gr", "start");
      const kurz = this._buckel(x0, x0 + 120, y0, 180), lang = this._buckel(x0, x0 + 360, y0, 60);
      g += '<path d="' + lang + 'L' + (x0 + 360) + ' ' + y0 + 'Z" fill="#dfeafa"/><path class="pb" d="' + lang + '"/><path class="m" d="' + kurz + '"/>';
      g += G.t(x0 + 75, 46, "ohne Knautschzone: kurz und heftig", "mt", "start") + G.t(x0 + 290, y0 - 72, "mit Knautschzone: lang und flach", "bt", "start");
      g += G.pf(id, x0, y0 + 20, x0 + 120, y0 + 20, "o", "m", true) + G.t(x0 + 60, y0 + 40, "Δt", "mt");
      g += G.pf(id, x0, y0 + 52, x0 + 360, y0 + 52, "b", "pb", true) + G.t(x0 + 180, y0 + 72, "3 · Δt", "bt");
      return G.svg(id, 640, 300, g, "Knautschzone verlängert die Zeit"); }
  }
});
