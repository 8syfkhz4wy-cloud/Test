# Brain & Beauty

Lern-App fürs Gymnasium (Schweiz), vom 1. Jahr bis zur Matura. Animierter Look mit pinkem Sonnenuntergang.

- **Heute:** je ein Tipp mit Quizfrage zu Mathematik, Chemie, Biologie, Physik und Mental, dazu ein Style-Tipp und zweimal «Wusstest du?» (Mindset und Naturwissenschaften). Das Auto fährt mit jeder Etappe weiter Richtung Strand.
- **Quiz:** Runden mit zehn Fragen, sofortiger Lösung und Auswertung. Neue Fragen kommen zuerst, «Meine Fehler» wiederholt falsch Beantwortetes, «Fachbegriffe» fragt das Nachschlagewerk ab. Darunter alle Tipps mit Suche, Merkliste und «Nochmals üben».
- **Fragen:** Lernbot (`bot.js`). Antwortet sofort und offline aus `wissen.js`, `wissen-natur.js` und `wissen-faecher.js` (1154 Begriffe aus 12 Gebieten, 118 Elemente), vergleicht Begriffe, erkennt Tippfehler, fragt ab, gibt Lernhilfe und sucht bei Wikipedia die passende Stelle im Artikel. `rechner.js` und `formeln.js` rechnen mit Rechenweg: Einheiten, Prozente, Gleichungen, Ableitungen, Integrale, Statistik, Textaufgaben mit Formeln, Geometrie, Zahlensysteme und Vektoren. Dazu Reaktionsgleichungen, Hauptstädte, Kantone und Verbformen. Kein Sprachmodell, kein Schlüssel nötig. Bei Notlagen verweist er auf 147.
- **Style:** Modetrends, Beauty und Styling
- **Prüfungen:** Countdown und Lernplan, auch langfristig für die Matura
- **Mental:** Atemübung, Blackout-Plan, Übungen zu Resilienz, Mut und Selbstbewusstsein, Mutglas
- **Sudoku:** drei Stufen, Notizen, Tipps; jedes Rätsel hat genau eine Lösung (`sudoku.js`)

Es gibt zwei Niveaus: Grundlagen und Matura-Stoff. Ab August 2028 wechselt die App von selbst, unter «Heute» lässt es sich jederzeit umstellen.

Alle Einträge, auch der Name, bleiben im Browser des Geräts. Kein Konto, kein Tracking. Nur Fachfragen an den Lernbot gehen an Wikipedia. Unter «Heute» lässt sich der Lernstand als Datei sichern und wieder laden.

## Starten

`index.html` im Browser öffnen, oder für den Offline-Modus: `python3 -m http.server` und http://localhost:8000 aufrufen.

## Aufs Handy bringen

Die App liegt unter https://8syfkhz4wy-cloud.github.io/Test/. Dort in Safari «Teilen» und «Zum Home-Bildschirm» wählen. Jeder Push stellt sie über `.github/workflows/pages.yml` neu online.

Für eine neue Version die Nummer in `sw.js` erhöhen und in `NEUES.md` einen Abschnitt `## Nummer` ergänzen. Der Release auf GitHub entsteht dann von selbst.

## Inhalte ändern

| Datei | Inhalt |
| --- | --- |
| `tips.js` | Grundlagen und Mental-Tipps |
| `tips-matura.js` | Matura-Stoff und Quizfragen zu Mental |
| `tips-staerke.js` | Resilienz, Mut, Selbstbewusstsein (hängt an Mental an) |
| `wissen.js`, `wissen-natur.js`, `wissen-faecher.js` | Nachschlagewerk des Lernbots: `Titel;Suchwörter, Erklärung, Merke, Artikel` |
| `laender.js`, `sprachen.js` | Hauptstädte und Kantone, Verbformen in Englisch und Französisch |
| `wusstest.js` | «Wusstest du?», ein Eintrag pro Tag |
| `tips-style.js` | Mode, Beauty, Styling mit Quellen (Trends pro Saison erneuern) |
| `quellen.js` | Artikel zum Nachschlagen, gleiche Reihenfolge wie die Tipps |

Pro Schulfach sind es genau 28 Tipps je Niveau. Tipps ersetzen statt verschieben, weil gespeicherte Merkzeichen an der Position hängen.

Schriften: Gabarito und Figtree (SIL Open Font License, siehe `fonts/`).
