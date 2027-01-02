# Brain & Beauty

Lern-App fürs Gymnasium (Schweiz), vom 1. Jahr bis zur Matura. Animierter Look mit pinkem Sonnenuntergang.

- **Heute:** je ein Tipp mit Quizfrage zu Mathematik, Chemie, Biologie, Physik, Informatik und Mental, dazu ein Style-Tipp und zweimal «Wusstest du?» (Mindset und Naturwissenschaften). «Genauer erklärt» zeigt zu jedem Schultipp den Zusammenhang, ein Beispiel, den typischen Fehler und eine Prüfungsfrage mit Lösung, bei Mental steht «Warum das wirkt». Das Auto fährt mit jeder Etappe weiter Richtung Strand.
- **Lernen:** Theorie, Karten und Quiz unter einem Knopf (`lernen.js`). 128 Kapitel in 15 Fächern, vom 1. Gymijahr bis zur Matura, mit 468 Formeln und Bauplänen, 277 Grafiken, 43 Reglern zum Ausprobieren, Merksätzen, Vertiefung, 185 Beispielen Schritt für Schritt, typischen Fehlern, 549 Aufgaben samt Lösung und «Für die Note 6». Dazu 2307 Lernkarten, die in wachsenden Abständen wiederkommen (3, 7, 16, 35, 90 Tage). «Jetzt du» stellt in jedem Kapitel immer neue Aufgaben mit Tipps und Lösungsweg, pro Fach gibt es dazu «Gemischt üben» (`#lernen/<fach>/ueben`) und eine Formelsammlung (`#lernen/<fach>/formeln`).
- **Quiz (unter Lernen):** Runden mit zehn Fragen, sofortiger Lösung und Auswertung. Neue Fragen kommen zuerst, dazu drei zur Wiederholung, die am längsten her sind. «Meine Fehler» wiederholt falsch Beantwortetes, «Fachbegriffe» fragt das Nachschlagewerk ab. Darunter alle Tipps mit Suche, Merkliste und «Nochmals üben».
- **Fragen:** Lernbot (`bot.js`). Antwortet sofort und offline aus `wissen.js`, `wissen-natur.js` und `wissen-faecher.js` (1233 Begriffe aus 12 Gebieten, 118 Elemente). Jeder Begriff hat in `tiefe-natur.js` oder `tiefe-faecher.js` eine Vertiefung, die wichtigsten auch auf Uni-Niveau («Weiter gedacht»). Er stellt offene Prüfungsfragen mit Lösung, vergleicht Begriffe, erkennt Tippfehler, fragt ab, gibt Lernhilfe und sucht bei Wikipedia die passende Stelle im Artikel. `rechner.js`, `algebra.js` und `formeln.js` rechnen mit Rechenweg: Einheiten, Brüche, Prozente, Dreisatz, Terme, Gleichungen, Geraden, Ableitungen, Integrale, Statistik, Textaufgaben mit Formeln, Geometrie, Zahlensysteme und Vektoren. `algebra.js` stellt auch Übungsaufgaben mit neuen Zahlen. `formeln.js` stellt auch Formeln um und erkennt bekannte Formeln. `fakten.js` beantwortet kurze Fragen direkt (Wer, Wann, Wie viele, Wie heiss) mit rund 650 Einträgen zu Personen, Werken, Stoffen, Bergen und Planeten und versteht einfaches Schweizerdeutsch. Dazu Reaktionsgleichungen, Atombau, Hauptstädte, Kantone, Orte und Verbformen. Kein Sprachmodell, kein Schlüssel nötig. Bei Notlagen verweist er auf 147.
- **Style:** Modetrends, Beauty und Styling
- **Prüfungen:** Countdown, Lernplan und direkt üben, auch langfristig für die Matura
- **Mental:** drei Atemübungen, acht geführte Entspannungsübungen mit Vorlesen, Stress-Check mit Verlauf, Sorgen sortieren, Blackout-Plan, Übungen zu Resilienz, Mut und Selbstbewusstsein, Mutglas
- **Denken:** drei Teile unter einem Knopf.
  - *Logik* (`denken.js`): elf Arten von Rätseln mit je fünf Stufen, dazu «Gemischt trainieren» und das Rätsel des Tages. Zahlenreihen, Muster, Figuren, Schlüsse, Lügenrätsel, Logikrätsel und Symbolwaage entstehen immer neu und werden durchgerechnet, bis genau eine Lösung bleibt.
  - *Wissen*: 237 Fragen zur Allgemeinbildung aus elf Gebieten, dazu Hauptstädte und Kantone. Jeden Tag fünf Fragen, Falsches kommt am nächsten Tag wieder.
  - *Sudoku* (`sudoku.js`): drei Stufen, Notizen, Tipps; jedes Rätsel hat genau eine Lösung

Es gibt zwei Niveaus: Grundlagen und Matura-Stoff. Ab August 2028 wechselt die App von selbst, unter «Heute» lässt es sich jederzeit umstellen.

Alle Einträge, auch der Name, bleiben im Browser des Geräts. Kein Konto, kein Tracking. Nur Fachfragen an den Lernbot gehen an Wikipedia. Unter «Heute» lässt sich der Lernstand als Datei sichern und wieder laden.

## Starten

`index.html` im Browser öffnen, oder für den Offline-Modus: `python3 -m http.server` und http://localhost:8000 aufrufen.

## Aufs Handy bringen

Die App liegt unter https://8syfkhz4wy-cloud.github.io/Test/. Dort in Safari «Teilen» und «Zum Home-Bildschirm» wählen. Jeder Push stellt sie über `.github/workflows/pages.yml` neu online.

Für eine neue Version die Nummer in `sw.js` und `version.js` erhöhen und in `NEUES.md` einen Abschnitt `## Nummer` ergänzen. Der Release auf GitHub entsteht dann von selbst. Dieselbe Nummer steht unten in der App.

Die App startet immer aus dem Speicher des Geräts (`sw.js`). Neue Versionen lädt sie im Hintergrund als Ganzes. Darum braucht jede Änderung an der App eine neue Nummer in `sw.js`, sonst kommt sie bei installierten Apps nicht an. Der Workflow meldet einen Fehler, wenn das vergessen geht. Kommt eine Datei dazu, gehört sie in `sw.js` in die Liste `FILES`.

## Inhalte ändern

| Datei | Inhalt |
| --- | --- |
| `tips.js` | Grundlagen und Mental-Tipps |
| `tips-matura.js` | Matura-Stoff und Quizfragen zu Mental |
| `tips-informatik.js` | Informatik, beide Niveaus, mit Quellen |
| `ruhe.js` | Stress und Entspannung: Tipps (hängen an Mental an), geführte Übungen, Stress-Check |
| `tips-staerke.js` | Resilienz, Mut, Selbstbewusstsein (hängt an Mental an) |
| `wissen.js`, `wissen-natur.js`, `wissen-faecher.js` | Nachschlagewerk des Lernbots: `Titel;Suchwörter, Erklärung, Merke, Artikel` |
| `tiefe-natur.js`, `tiefe-faecher.js` | Vertiefung zu den Begriffen, Zuordnung über den Titel: `Titel, Zusammenhang, Beispiel, Typischer Fehler, Prüfungsfrage, Lösung, Tipps, Weiter gedacht`; am Schluss «Warum das wirkt» zu den Mental-Tipps |
| `fakten.js` | Kurze Antworten: `Muster, Antwort, Erklärung, Begriff, Artikel`, dazu Personen, Werke, Stoffwerte, Berge, Planeten und die Mundart-Wörter |
| `laender.js`, `sprachen.js` | Hauptstädte und Kantone, Verbformen, Steigerung und Mehrzahl |
| `theorie-*.js` | Kapitel, Lernkarten und Tipps pro Fach, Aufbau der Zeilen steht oben in `theorie-mathe.js`. Der Stand einer Karte hängt an der Frage: Wer sie umformuliert, setzt die Karte zurück |
| `theorie-basis.js` | Kapitel fürs 1. Gymijahr, stehen pro Fach vor den übrigen |
| `vertieft-*.js` | Vertiefung zu jedem Kapitel: Erklärungen, Beispiele, typische Fehler, Aufgaben, Karten. Zuordnung über den Kapiteltitel, Aufbau der Zeilen steht oben in `vertieft-mathe.js` |
| `bilder.js` | Zeichnungen zur Theorie als SVG, zugeordnet über Fach und Titel des Abschnitts. Abschnittstitel mit Bild sind pro Fach eindeutig |
| `bilder-*.js` | Weitere Zeichnungen, dazu Werkzeug für Abläufe, Tabellen, Zeitstrahlen und Baupläne (oben in `bilder-mathe.js`) |
| `satz.js` | Formelsatz ohne Bibliothek: `[a//b]` Bruch, `√[x]`, `∫[a;b]`, `x^(2n)`, `x_(1)` |
| `formelblatt.js` | Formeln und Baupläne pro Kapitel: Name, Formel, Erklärung |
| `labor.js` | Grafiken mit Schiebereglern pro Kapitel |
| `ueben.js` | Aufgaben mit immer neuen Zahlen und Beispielen, dazu Aufgaben aus Formeln, Grafiken und Karten |
| `denkfragen.js` | Wortpaare, Denkfallen, Argumente und Knobelaufgaben: `Stufe Frage, richtig, falsch, falsch, Erklärung`. Der Stand hängt an der Frage |
| `weltwissen.js` | Allgemeinbildung pro Gebiet: `Frage, richtig, falsch, falsch, Erklärung`. Der Stand hängt an der Frage |
| `wusstest.js` | «Wusstest du?», ein Eintrag pro Tag |
| `tips-style.js` | Mode, Beauty, Styling mit Quellen (Trends pro Saison erneuern) |
| `quellen.js` | Artikel zum Nachschlagen für die übrigen Fächer, gleiche Reihenfolge wie die Tipps |

Pro Schulfach sind es genau 28 Tipps je Niveau. Tipps ersetzen statt verschieben, weil gespeicherte Merkzeichen an der Position hängen.

Schriften: Gabarito und Figtree (SIL Open Font License, siehe `fonts/`).
