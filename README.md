# Brain & Beauty

Lern-App fürs Gymnasium (Schweiz), vom 1. Jahr bis zur Matura. Animierter Look mit pinkem Sonnenuntergang.

- **Heute:** je ein Tipp mit Quizfrage zu Mathematik, Chemie, Biologie, Physik und Mental, dazu ein Style-Tipp und zweimal «Wusstest du?» (Mindset und Naturwissenschaften). Das Auto fährt mit jeder Etappe weiter Richtung Strand.
- **Quiz:** Runden mit zehn Fragen, sofortiger Lösung und Auswertung. Darunter alle Tipps mit Suche, Merkliste und «Nochmals üben».
- **Fragen:** Lernbot (`bot.js`). Antwortet sofort und offline aus `wissen.js` (275 Begriffe, 118 Elemente), vergleicht Begriffe, erkennt Tippfehler, rechnet molare Massen und ergänzt live von Wikipedia. Kein Sprachmodell, kein Schlüssel nötig. Bei Notlagen verweist er auf 147.
- **Style:** Modetrends, Beauty und Styling
- **Prüfungen:** Countdown und Lernplan, auch langfristig für die Matura
- **Mental:** Atemübung, Blackout-Plan, Übungen zu Resilienz, Mut und Selbstbewusstsein, Mutglas
- **Sudoku:** drei Stufen, Notizen, Tipps; jedes Rätsel hat genau eine Lösung (`sudoku.js`)

Es gibt zwei Niveaus: Grundlagen und Matura-Stoff. Ab August 2028 wechselt die App von selbst, unter «Heute» lässt es sich jederzeit umstellen.

Alle Einträge, auch der Name, bleiben im Browser des Geräts. Kein Konto, kein Tracking. Nur Fragen an den Lernbot gehen an Wikipedia.

## Starten

`index.html` im Browser öffnen, oder für den Offline-Modus: `python3 -m http.server` und http://localhost:8000 aufrufen.

## Aufs Handy bringen

Die App liegt unter https://8syfkhz4wy-cloud.github.io/Test/. Dort in Safari «Teilen» und «Zum Home-Bildschirm» wählen. Jeder Push stellt sie über `.github/workflows/pages.yml` neu online.

## Inhalte ändern

| Datei | Inhalt |
| --- | --- |
| `tips.js` | Grundlagen und Mental-Tipps |
| `tips-matura.js` | Matura-Stoff und Quizfragen zu Mental |
| `tips-staerke.js` | Resilienz, Mut, Selbstbewusstsein (hängt an Mental an) |
| `wissen.js` | Nachschlagewerk des Lernbots: `Titel;Suchwörter, Erklärung, Merke, Artikel` |
| `wusstest.js` | «Wusstest du?», ein Eintrag pro Tag |
| `tips-style.js` | Mode, Beauty, Styling mit Quellen (Trends pro Saison erneuern) |
| `quellen.js` | Artikel zum Nachschlagen, gleiche Reihenfolge wie die Tipps |

Pro Schulfach sind es genau 28 Tipps je Niveau. Tipps ersetzen statt verschieben, weil gespeicherte Merkzeichen an der Position hängen.

Schriften: Gabarito und Figtree (SIL Open Font License, siehe `fonts/`).
