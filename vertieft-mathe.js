// Vertiefung zu jedem Kapitel, Zuordnung über Fach und Kapiteltitel. Eine Zeile pro Eintrag:
// # Kapitel   - Abschnitt|Text   = Beispiel|Schritt|Schritt|…   x So nicht|Sondern   + Aufgabe|Lösung   ? Kartenfrage|Antwort
window.VERTIEFT = { mathe: String.raw`
# Terme, Brüche und Gleichungen
- Warum die Regeln stimmen|Alle Klammerregeln folgen aus einem einzigen Gesetz: a · (b + c) = a · b + a · c. Du siehst es an einem Rechteck: Ist es a hoch und (b + c) breit, besteht es aus zwei kleineren Rechtecken. Bei (a + b)² ist es ein Quadrat aus vier Teilen: a², b² und zweimal a · b. Wer das Bild im Kopf hat, vergisst das Mittelglied 2ab nie mehr. Auch «minus mal minus gibt plus» ist kein Zufall. Aus 0 = (−3) · 0 = (−3) · (4 + (−4)) = −12 + (−3) · (−4) folgt, dass (−3) · (−4) genau 12 sein muss, sonst würde das Gesetz nicht mehr gelten.
- Bruchterme sicher addieren|Zuerst jeden Nenner faktorisieren, dann den Hauptnenner bilden: Jeder Faktor kommt so oft vor, wie er in einem einzelnen Nenner höchstens steht. Dann jeden Bruch erweitern, die Zähler in Klammern setzen, zusammenfassen und erst ganz am Schluss kürzen. Die Klammern sind wichtig, weil ein Minus vor dem Bruch den ganzen Zähler betrifft.
- Äquivalent umformen oder nicht?|Addieren, Subtrahieren und Multiplizieren mit einer Zahl ungleich null ändern die Lösungen nicht. Quadrieren und Multiplizieren mit einem Term, der x enthält, können dagegen falsche Lösungen erzeugen. Teilen durch einen Term mit x kann Lösungen verschlucken: Aus x² = 5x wird nach dem Teilen durch x nur x = 5, die Lösung x = 0 ist weg. Darum nie durch x teilen, sondern alles auf eine Seite bringen und ausklammern.
- Formeln umstellen|In Physik und Chemie löst du ständig nach einer anderen Grösse auf. Behandle alle übrigen Buchstaben wie Zahlen. Kommt die gesuchte Grösse mehrmals vor, bring alle Glieder mit ihr auf eine Seite, klammere sie aus und teile durch die Klammer.
= Zwei Bruchterme addieren: 3 / (x² − 4) + 1 / (x + 2)|Nenner faktorisieren: x² − 4 = (x − 2)(x + 2). Der Hauptnenner ist (x − 2)(x + 2).|Zweiten Bruch mit (x − 2) erweitern: (x − 2) / ((x − 2)(x + 2)).|Zähler addieren: 3 + x − 2 = x + 1.|Ergebnis: (x + 1) / (x² − 4), mit x ≠ 2 und x ≠ −2. Kürzen geht nicht, weil x + 1 kein Faktor des Nenners ist.
= Formel umstellen: 1/f = 1/g + 1/b nach b|Den Teil mit b isolieren: 1/b = 1/f − 1/g.|Rechts auf einen Nenner bringen: 1/b = (g − f) / (f · g).|Erst jetzt den Kehrwert beider Seiten bilden: b = f · g / (g − f).|Probe mit f = 2 und g = 6: b = 12 / 4 = 3, und 1/6 + 1/3 = 1/2 stimmt.
x (x + 3)² = x² + 9|(x + 3)² = x² + 6x + 9. Test mit x = 1: 16 ist nicht 10.
x 1/f − 1/g mit Kehrwert: f − g|Den Kehrwert darf man nur von der ganzen Seite nehmen, nie Glied für Glied.
x 5 − (x − 2) = 5 − x − 2|Das Minus gilt für beide Glieder: 5 − x + 2 = 7 − x.
+ Löse x / (x − 3) − 3 / (x + 3) = 18 / (x² − 9).|Hauptnenner (x − 3)(x + 3), verboten sind 3 und −3. x(x + 3) − 3(x − 3) = 18, also x² + 3x − 3x + 9 = 18 und x² = 9. Beide Kandidaten 3 und −3 sind verboten. Die Gleichung hat keine Lösung.
+ Löse die Formel A = (a + c) / 2 · h nach c auf.|2A = (a + c) · h, also 2A / h = a + c und c = 2A / h − a.
+ Beweise: Das Produkt zweier Zahlen, die sich um 2 unterscheiden, ist um 1 kleiner als das Quadrat der Zahl dazwischen.|Die mittlere Zahl sei n. Dann ist (n − 1)(n + 1) = n² − 1. Beispiel: 19 · 21 = 399 = 20² − 1. So rechnest du solche Produkte im Kopf.
? Was geht verloren, wenn du x² = 5x durch x teilst?|Die Lösung x = 0 geht verloren. Besser: x² − 5x = 0, also x(x − 5) = 0.
? Welche Umformungen können falsche Lösungen erzeugen?|Quadrieren und Multiplizieren mit einem Term, der null werden kann. Darum am Schluss Probe machen.
? Wie rechnest du 98 · 102 im Kopf?|(100 − 2)(100 + 2) = 10 000 − 4 = 9996

# Lineare Funktionen und Gleichungssysteme
- Was die Steigung wirklich sagt|m ist eine Änderungsrate: Um wie viel ändert sich y, wenn x um 1 wächst? Darum hat sie immer eine Einheit. Bei Kosten sind es Franken pro Stück, beim Weg Meter pro Sekunde. Strassenschilder geben sie in Prozent an: 12 % heisst 12 m Höhe auf 100 m waagrecht, der Winkel ist tan⁻¹(0.12) ≈ 6.8°. Eine Steigung von 100 % ist also kein senkrechter Fels, sondern genau 45°.
- Linear erkennen|Eine Tabelle gehört zu einer linearen Funktion, wenn bei gleichen Schritten in x auch die Schritte in y gleich sind. Proportional ist der Spezialfall mit q = 0: Dann ist zusätzlich y / x immer gleich. Wächst y dagegen immer um denselben Faktor, ist es exponentiell. Dieser Vergleich ist in fast jeder Modellierungsaufgabe der erste Schritt.
- Bild und Rechnung verbinden|Jede lineare Gleichung mit zwei Unbekannten ist eine Gerade, jedes Paar (x / y) auf ihr eine Lösung. Ein System lösen heisst, den gemeinsamen Punkt suchen. Gleiche Steigung und verschiedenes q: parallel, keine Lösung. Gleiche Gerade: unendlich viele. Eine Skizze zeigt dir vorher, ob dein Ergebnis sein kann.
- Mischungen und Bewegungen|Bei Mischungen gibt es zwei Gleichungen: eine für die Gesamtmenge, eine für den reinen Stoff. Bei Begegnungen ist oft die Zeit gleich, und die Wege addieren sich. Eine kleine Tabelle mit den Spalten «Menge, Gehalt, reiner Stoff» oder «Tempo, Zeit, Weg» liefert dir die Gleichungen fast von selbst.
= Mischung: 20 L mit 30 % aus Lösungen mit 20 % und 45 %|x Liter der 20-%-Lösung, y Liter der 45-%-Lösung.|Menge: x + y = 20. Reiner Stoff: 0.2x + 0.45y = 0.3 · 20 = 6.|Aus der ersten Gleichung x = 20 − y einsetzen: 4 − 0.2y + 0.45y = 6.|0.25y = 2, also y = 8 und x = 12.|Probe: 0.2 · 12 + 0.45 · 8 = 2.4 + 3.6 = 6. Stimmt.
= Senkrechte durch einen Punkt|Gegeben ist g: y = 2x − 1 und P(4 / 2). Gesucht ist die Senkrechte zu g durch P.|Steigung: m = −1/2, denn 2 · (−1/2) = −1.|P einsetzen: 2 = −1/2 · 4 + q, also q = 4. Senkrechte: y = −x/2 + 4.|Schnitt mit g: 2x − 1 = −x/2 + 4, also 2.5x = 5 und x = 2, y = 3.|Der Abstand von P zu g ist die Strecke von (4 / 2) nach (2 / 3): √(4 + 1) = √5 ≈ 2.24.
x m = Breite durch Höhe|Immer Höhenunterschied durch Breitenunterschied, und zwar beide Male in derselben Richtung gerechnet.
x x = 3 ist eine Funktion mit unendlicher Steigung|Die senkrechte Gerade ist gar keine Funktion, weil zu einem x unendlich viele y gehören.
+ Zwei Züge starten gleichzeitig in 210 km Entfernung aufeinander zu, einer mit 80 km/h, der andere mit 60 km/h. Wann und wo treffen sie sich?|80t + 60t = 210, also t = 1.5 h. Der schnellere ist dann 120 km gefahren, der langsamere 90 km.
+ Für welches k hat das System x + 2y = 3 und 2x + ky = 8 keine Lösung?|Die Geraden müssen parallel sein: Die Vorzahlen stehen im gleichen Verhältnis, also k = 4. Dann steht links das Doppelte, rechts aber 8 statt 6. Widerspruch, keine Lösung.
+ Löse: x + y + z = 6, x − y = 1, y + z = 3.|Dritte in die erste: x + 3 = 6, also x = 3. Dann y = 2 und z = 1.
? Was heisst 100 % Steigung?|45°, also gleich viel Höhe wie waagrechte Strecke
? Woran erkennst du an einer Tabelle, dass eine Funktion linear ist?|Bei gleichen x-Schritten sind die y-Schritte immer gleich gross.
? Zwei Gleichungen für eine Mischungsaufgabe?|Eine für die Gesamtmenge, eine für die Menge des reinen Stoffs

# Geometrie: Pythagoras, Ähnlichkeit und Körper
- Pythagoras beweisen|Leg vier gleiche rechtwinklige Dreiecke mit den Seiten a, b, c so in ein Quadrat der Seite a + b, dass innen ein schräges Quadrat mit Seite c frei bleibt. Fläche auf zwei Arten: (a + b)² = c² + 4 · ½ab. Links steht a² + 2ab + b², rechts c² + 2ab, also bleibt a² + b² = c². Solche Beweise mit zwei Rechnungen für dieselbe Fläche kommen in Prüfungen oft vor.
- Die Umkehrung und Pythagoras im Raum|Gilt a² + b² = c², dann ist der Winkel gegenüber c ein rechter. Ist c² grösser, ist er stumpf, ist c² kleiner, spitz. Im Quader wendest du den Satz zweimal an: zuerst für die Diagonale des Bodens, dann für die Raumdiagonale. Zusammen gibt das d = √(a² + b² + c²).
- Ähnliche Dreiecke finden|Such nach gemeinsamen Winkeln, rechten Winkeln und Parallelen. Schreib die Dreiecke so auf, dass gleiche Winkel an gleicher Stelle stehen, dann stimmen die Verhältnisse automatisch. Die Höhe im rechtwinkligen Dreieck teilt es in zwei kleinere, die beide dem grossen ähnlich sind. Genau daraus folgen Höhensatz und Kathetensatz.
- Warum Tiere nicht beliebig gross werden|Verdoppelt man alle Längen, wächst die Fläche auf das Vierfache, das Volumen auf das Achtfache. Ein doppelt so grosses Tier wiegt achtmal so viel, seine Knochen haben aber nur den vierfachen Querschnitt. Darum hat der Elefant dicke Beine, und darum kühlen kleine Tiere schneller aus: Sie haben viel Oberfläche pro Volumen.
= Höhe und Volumen einer Pyramide|Eine quadratische Pyramide hat die Grundkante 6 cm und die Seitenkante 5 cm.|Diagonale des Bodens: 6√2 ≈ 8.49 cm, die Hälfte ist 3√2 ≈ 4.24 cm.|Rechtwinkliges Dreieck aus Höhe, halber Diagonale und Seitenkante: h² = 25 − 18 = 7.|h = √7 ≈ 2.65 cm.|V = 1/3 · 36 · 2.65 ≈ 31.7 cm³.
= Mit Ähnlichkeit messen|In einem rechtwinkligen Dreieck sind die Katheten 6 und 8. Wie lang ist die Höhe auf die Hypotenuse?|c = √(36 + 64) = 10.|Die Fläche ist ½ · 6 · 8 = 24, aber auch ½ · 10 · h.|Also h = 4.8.|Abschnitte mit dem Kathetensatz: 36 = 10 · p, p = 3.6 und q = 6.4. Probe mit dem Höhensatz: 3.6 · 6.4 = 23.04 = 4.8².
x Doppelter Radius gibt doppelte Kreisfläche|Die Fläche wächst mit dem Quadrat: viermal so gross. Zwei kleine Pizzas mit 20 cm sind zusammen nur halb so viel wie eine mit 40 cm.
x Pythagoras in jedem Dreieck|Er gilt nur beim rechten Winkel. Sonst brauchst du den Kosinussatz.
+ Eine Kugel und ein Würfel haben beide 1 L Volumen. Wer hat die kleinere Oberfläche?|Würfel: Kante 10 cm, Oberfläche 600 cm². Kugel: r³ = 3 · 1000 / (4π) ≈ 238.7, r ≈ 6.20 cm, Oberfläche 4πr² ≈ 484 cm². Die Kugel hat immer die kleinste Oberfläche, darum sind Seifenblasen rund.
+ Auf einer Karte 1 : 25 000 ist ein See 8 cm² gross. Wie gross ist er wirklich?|1 cm entspricht 250 m, 1 cm² also 250² = 62 500 m². Mal 8 sind 500 000 m² oder 0.5 km².
+ Wie weit siehst du von einem 50 m hohen Turm aufs Meer? (Erdradius 6370 km)|Sehstrahl und Radius stehen senkrecht: d² = (R + h)² − R² ≈ 2Rh. d ≈ √(2 · 6 370 000 · 50) ≈ 25 240 m, also gut 25 km.
? Alle Längen werden verdreifacht. Fläche und Volumen?|Fläche mal 9, Volumen mal 27
? Raumdiagonale eines Quaders?|√(a² + b² + c²)
? c² ist grösser als a² + b². Was weisst du über das Dreieck?|Der Winkel gegenüber c ist stumpf, also grösser als 90°.

# Wurzeln, Potenzen und Zahlen
- Warum √2 kein Bruch ist|Angenommen, √2 = p/q sei vollständig gekürzt. Dann ist p² = 2q², also p gerade. Schreib p = 2r, dann wird 4r² = 2q² und q² = 2r², also ist auch q gerade. Beide gerade widerspricht «gekürzt». Die Annahme war falsch. Dieser Widerspruchsbeweis ist über 2000 Jahre alt und das Muster für viele spätere Beweise: Gegenteil annehmen, folgern, Widerspruch finden.
- Regeln verlängern statt auswendig lernen|2³ = 8, 2² = 4, 2¹ = 2. Jeder Schritt nach unten halbiert. Führ das fort: 2⁰ = 1, 2⁻¹ = ½, 2⁻² = ¼. Die Definitionen sind so gewählt, dass die Muster weitergehen. Gleich ist es bei Wurzeln: Soll (a^(1/2))² = a¹ gelten, muss a^(1/2) = √a sein. Damit wird aus jeder Wurzelaufgabe eine Potenzaufgabe.
- Wurzelgleichungen|Die Wurzel isolieren, quadrieren, lösen und unbedingt die Probe machen. Quadrieren macht aus einer falschen Aussage wie −3 = 3 die wahre Aussage 9 = 9, darum schleichen sich Scheinlösungen ein.
- Schätzen mit Zehnerpotenzen|Wissenschaftlerinnen prüfen Ergebnisse zuerst auf die Grössenordnung. Wie viele Atemzüge machst du im Leben? Etwa 15 pro Minute, das Jahr hat rund 5 · 10⁵ Minuten, achtzig Jahre: 15 · 5 · 10⁵ · 80 = 6 · 10⁸. Ob es 500 oder 700 Millionen sind, ist egal, aber Tausend oder eine Billion wären sicher falsch.
= Wurzelgleichung lösen: √(x + 7) = x − 5|Beide Seiten quadrieren: x + 7 = x² − 10x + 25.|Ordnen: x² − 11x + 18 = 0.|Faktorisieren: (x − 2)(x − 9) = 0, also x = 2 oder x = 9.|Probe x = 9: √16 = 4 und 9 − 5 = 4, stimmt.|Probe x = 2: √9 = 3, aber 2 − 5 = −3, falsch. Einzige Lösung ist x = 9.
= Nenner rational machen: 6 / (3 − √3)|Mit dem Partner aus der dritten binomischen Formel erweitern, hier 3 + √3.|Zähler: 6 · (3 + √3) = 18 + 6√3.|Nenner: 3² − (√3)² = 9 − 3 = 6.|Ergebnis: 3 + √3 ≈ 4.73.
x √(a² + b²) = a + b|√(9 + 16) = 5, nicht 7. Aus Summen zieht man keine Wurzel Stück für Stück.
x √(x²) = x|Richtig ist der Betrag von x. Für x = −4 ist √16 = 4.
x (2a)³ = 2a³|Der Exponent gilt für die ganze Klammer: 8a³.
+ Schreib ³√(x²) · √x als eine einzige Potenz.|x^(2/3) · x^(1/2) = x^(7/6), denn 4/6 + 3/6 = 7/6.
+ Ein Blatt Papier ist 0.1 mm dick. Wie oft müsstest du es falten, bis es bis zum Mond reicht (384 000 km)?|384 000 km = 3.84 · 10¹¹ mm. 0.1 · 2ⁿ ≥ 3.84 · 10¹¹, also 2ⁿ ≥ 3.84 · 10¹². Mit 2¹⁰ ≈ 10³ ist 2⁴⁰ ≈ 1.1 · 10¹², 2⁴¹ ≈ 2.2 · 10¹², 2⁴² ≈ 4.4 · 10¹². Also 42-mal.
+ Zeige, dass 0.272727… ein Bruch ist.|x = 0.2727…, 100x = 27.2727…, Differenz: 99x = 27, also x = 27/99 = 3/11.
? Warum ist √(x²) nicht einfach x?|Für negative x wäre das Ergebnis negativ. Richtig ist der Betrag von x.
? Womit erweiterst du bei 1 / (√5 − 2)?|Mit √5 + 2, dann ist der Nenner 5 − 4 = 1.
? Wie macht man aus einer periodischen Zahl einen Bruch?|Mit einer Zehnerpotenz multiplizieren, subtrahieren, sodass die Periode wegfällt, dann auflösen

# Funktionen und ihre Graphen
- Funktionen als Maschinen und als Geschichten|Eine Funktion kannst du auf vier Arten darstellen: als Formel, Tabelle, Graph oder Text. In Prüfungen wird oft genau das Wechseln verlangt. Übe darum, zu einem Graphen eine Geschichte zu erzählen: Der Wasserstand steigt schnell, dann langsamer, bleibt gleich und sinkt. Steil heisst rasche Änderung, waagrecht keine Änderung, ein Knick heisst, dass sich die Rate schlagartig ändert.
- Warum «innen» alles verkehrt wirkt|Bei f(x − 3) bekommt die Funktion einen um 3 kleineren Wert. Damit dasselbe herauskommt wie vorher, muss x um 3 grösser sein. Also rückt alles nach rechts. Bei f(2x) erreicht das Innere jeden Wert doppelt so schnell, der Graph wird auf die Hälfte gestaucht. Merke: Aussen verändert man das Ergebnis, innen die Eingabe.
- Gebrochenrationale Funktionen|Bei f(x) = Zähler / Nenner entscheidet der Nenner über Lücken und Pole. Wird nur er null, gibt es einen Pol mit senkrechter Asymptote. Werden beide null, kürzt du und findest oft eine hebbare Lücke. Weit aussen zählt nur das höchste Glied: Ist der Zählergrad um genau 1 grösser, gibt es eine schräge Asymptote, die du mit Polynomdivision findest.
- Monotonie und Umkehrbarkeit|Steigt eine Funktion auf einem Intervall streng, kommt jeder y-Wert nur einmal vor, und sie lässt sich dort umkehren. Definitions- und Wertemenge tauschen dabei die Rollen. Die Umkehrung ist nicht der Kehrwert: f⁻¹(x) ist etwas anderes als 1 / f(x).
= Eine gebrochene Funktion skizzieren: f(x) = (2x − 6) / (x + 1)|Definitionsmenge: x ≠ −1. Der Zähler ist dort −8, also Pol mit senkrechter Asymptote x = −1.|Nullstelle: 2x − 6 = 0, also x = 3. y-Achse: f(0) = −6.|Weit aussen: 2x / x = 2, waagrechte Asymptote y = 2.|Umschreiben zeigt alles: (2(x + 1) − 8) / (x + 1) = 2 − 8 / (x + 1). Es ist eine verschobene, gespiegelte und gestreckte Hyperbel.|Links vom Pol liegt der Graph über y = 2, rechts darunter.
= Transformationen in der richtigen Reihenfolge|Gesucht: Wie entsteht y = √(−2x + 6) aus y = √x?|Innen ausklammern: −2x + 6 = −2(x − 3).|In x-Richtung mit Faktor ½ stauchen, an der y-Achse spiegeln.|Dann um 3 nach rechts schieben.|Kontrolle: Definitionsmenge −2x + 6 ≥ 0, also x ≤ 3. Der Graph beginnt bei (3 / 0) und läuft nach links.
x f(x + 2) schiebt nach rechts|Nach links: x + 2 = 0 bei x = −2.
x f⁻¹(x) = 1 / f(x)|f⁻¹ macht f rückgängig. Bei f(x) = 2x ist f⁻¹(x) = x/2, der Kehrwert wäre 1/(2x).
+ Bestimme die schräge Asymptote von f(x) = (x² + 3x − 2) / (x + 1).|Polynomdivision: x² + 3x − 2 = (x + 1)(x + 2) − 4. Also f(x) = x + 2 − 4 / (x + 1). Asymptote: y = x + 2.
+ Ist f(x) = x³ − 4x gerade, ungerade oder keines davon?|f(−x) = −x³ + 4x = −f(x), also ungerade: punktsymmetrisch zum Ursprung. Nullstellen 0, 2 und −2.
+ f(x) = 3x − 1 und g(x) = x² + 2. Für welche x gilt f(g(x)) = g(f(x))?|f(g(x)) = 3x² + 5. g(f(x)) = 9x² − 6x + 3. Gleichsetzen: 6x² − 6x − 2 = 0, also x = (3 ± √21) / 6, das sind etwa 1.26 und −0.26.
? Zähler und Nenner werden an derselben Stelle null. Was ist dort?|Meist eine hebbare Lücke. Kürzen und den Grenzwert berechnen.
? Wann hat eine gebrochene Funktion eine schräge Asymptote?|Wenn der Zählergrad um genau 1 grösser ist als der Nennergrad
? Was passiert bei f(2x) mit dem Graphen?|Er wird in x-Richtung auf die Hälfte gestaucht.

# Quadratische Funktionen und Gleichungen
- Woher die Lösungsformel kommt|Sie ist nichts anderes als quadratisches Ergänzen mit Buchstaben. ax² + bx + c = 0 durch a teilen, c/a hinüberbringen, (b / 2a)² addieren: (x + b / 2a)² = (b² − 4ac) / 4a². Wurzel ziehen gibt ±, dann b / 2a subtrahieren. Du siehst jetzt auch, warum die Parabel symmetrisch zu x = −b / 2a ist: Beide Lösungen liegen gleich weit links und rechts davon.
- Den Scheitel schnell finden|x_S = −b / 2a, dann einsetzen. Kennst du die Nullstellen, liegt der Scheitel genau in der Mitte dazwischen. Das hilft bei jeder Optimierung ohne Ableitung: Umsatz, Fläche oder Wurfhöhe sind oft Parabeln, und der Scheitel ist das Maximum.
- Quadratische Ungleichungen|Nie einfach «Wurzel ziehen». Bring alles auf eine Seite, bestimme die Nullstellen und denk an das Bild: Eine nach oben offene Parabel ist zwischen den Nullstellen negativ und ausserhalb positiv. x² − 5x + 4 < 0 gilt also für 1 < x < 4.
- Aufgaben mit Parameter|Fragen wie «Für welche k gibt es genau eine Lösung?» führst du auf D = 0 zurück. Achte auf den Sonderfall, dass der Faktor vor x² selbst null wird, dann ist die Gleichung gar nicht quadratisch, sondern linear.
= Parabel aus drei Angaben|Gesucht ist die Parabel mit Scheitel (2 / −3), die durch P(4 / 5) geht.|Scheitelform: y = a(x − 2)² − 3.|P einsetzen: 5 = a · 4 − 3, also a = 2.|y = 2(x − 2)² − 3 = 2x² − 8x + 5.|Nullstellen: (x − 2)² = 1.5, also x ≈ 0.78 und x ≈ 3.22. Mitte ist 2, passt zum Scheitel.
= Wurf: Wie hoch und wie weit?|Ein Ball fliegt nach h(x) = −0.05x² + x + 1.8 (Meter).|Scheitel: x = −1 / (2 · (−0.05)) = 10.|Höhe: −5 + 10 + 1.8 = 6.8 m.|Landung: −0.05x² + x + 1.8 = 0, mal −20: x² − 20x − 36 = 0.|x = 10 + √136 ≈ 21.7. Die negative Lösung hat hier keinen Sinn.
x x² = 9, also x = 3|Es gibt zwei Lösungen: 3 und −3. √9 ist zwar nur 3, aber die Gleichung verlangt beide.
x (x − 2)(x + 5) = 7, also x − 2 = 7 oder x + 5 = 7|Der Satz vom Nullprodukt gilt nur bei null. Zuerst ausmultiplizieren und alles auf eine Seite.
+ Für welche k hat kx² + 4x + 1 = 0 genau eine Lösung?|Für k ≠ 0: D = 16 − 4k = 0, also k = 4. Für k = 0 bleibt 4x + 1 = 0, auch genau eine Lösung. Antwort: k = 4 oder k = 0.
+ Ein Rechteck hat Umfang 40 m. Welche Seitenlängen geben die grösste Fläche?|A(x) = x(20 − x). Nullstellen 0 und 20, Scheitel bei x = 10. Quadrat mit 100 m².
+ Ein Ticket kostet 20 Franken, es kommen 300 Leute. Pro Franken Erhöhung kommen 10 weniger. Welcher Preis bringt den grössten Umsatz?|U(x) = (20 + x)(300 − 10x). Nullstellen −20 und 30, Mitte 5. Preis 25 Franken, 250 Leute, Umsatz 6250 statt 6000 Franken.
? x-Koordinate des Scheitels von y = ax² + bx + c?|x = −b / (2a), genau in der Mitte der Nullstellen
? Wo ist eine nach oben offene Parabel negativ?|Zwischen den beiden Nullstellen
? Wie leitet man die Lösungsformel her?|Durch quadratisches Ergänzen von ax² + bx + c = 0

# Potenzen, Exponentialfunktion und Logarithmus
- Verdopplungs- und Halbwertszeit|Bei exponentiellem Wachstum dauert jede Verdopplung gleich lang, egal wie gross der Bestand ist. T = ln 2 / ln a. Praktische Faustregel für kleine Prozentsätze: 70 geteilt durch die Prozentzahl. Bei 2 % pro Jahr verdoppelt sich etwas in rund 35 Jahren. Beim Zerfall heisst dieselbe Rechnung Halbwertszeit: N(t) = N₀ · (½)^(t/T).
- Logarithmen als Zahlensinn|Der Zehnerlogarithmus zählt grob die Stellen: lg 1000 = 3, lg 5000 ≈ 3.7. Darum macht er riesige Bereiche übersichtlich. Skalen wie pH, Dezibel und Magnitude sind logarithmisch: Ein Schritt bedeutet immer denselben Faktor. Auf logarithmischem Papier wird exponentielles Wachstum zu einer Geraden, so erkennt man es in Daten.
- Basiswechsel|log_a(b) = ln b / ln a. Damit rechnest du jeden Logarithmus mit dem Taschenrechner. Der Grund: Aus aˣ = b folgt durch Logarithmieren x · ln a = ln b. Beispiel: log_2(10) = ln 10 / ln 2 ≈ 2.303 / 0.693 ≈ 3.32. Probe: 2^(3.32) ≈ 10.
- Grenzen des Wachstums|Kein echter Bestand wächst ewig exponentiell. Ein Modell mit Grenze G ist beschränktes Wachstum: f(t) = G − (G − f₀) · e^(−kt), zum Beispiel beim Erwärmen auf Zimmertemperatur. Das logistische Wachstum startet fast exponentiell, ist bei G/2 am schnellsten und flacht dann ab. So verlaufen Bakterienkulturen und die Verbreitung neuer Apps.
= Wachstumsfunktion aus zwei Messungen|Eine Kultur hat nach 2 Stunden 1200 und nach 5 Stunden 4050 Bakterien.|Ansatz: f(t) = f₀ · aᵗ. Die beiden Gleichungen dividieren: a³ = 4050 / 1200 = 3.375.|a = ³√3.375 = 1.5, also plus 50 % pro Stunde.|f₀ = 1200 / 1.5² ≈ 533.|Verdopplungszeit: ln 2 / ln 1.5 ≈ 1.71 Stunden.
= Exponentialgleichung mit Substitution: 4ˣ − 6 · 2ˣ + 8 = 0|4ˣ = (2ˣ)². Setz u = 2ˣ.|u² − 6u + 8 = 0, also (u − 2)(u − 4) = 0.|u = 2 gibt x = 1, u = 4 gibt x = 2.|Probe x = 2: 16 − 24 + 8 = 0, stimmt. Wäre ein u negativ, gäbe es dazu kein x.
x log(a + b) = log a + log b|Nur log(a · b) lässt sich zerlegen. log(a + b) bleibt stehen.
x +20 % und danach −20 % hebt sich auf|1.2 · 0.8 = 0.96, also bleiben 4 % Verlust. Prozentsätze multipliziert man als Faktoren.
+ In einer Knochenprobe sind noch 30 % des ursprünglichen C-14 (Halbwertszeit 5730 Jahre). Wie alt ist sie?|0.3 = (½)^(t/5730), also t = 5730 · ln 0.3 / ln 0.5 ≈ 9950 Jahre.
+ Löse 5^(2x − 1) = 3ˣ.|(2x − 1) · ln 5 = x · ln 3, also x(2 ln 5 − ln 3) = ln 5 und x = ln 5 / ln(25/3) ≈ 0.759.
+ Wie viel stärker ist ein Beben der Magnitude 7 als eines mit 5, gemessen am Ausschlag und an der Energie?|Zwei Stufen: Ausschlag 10² = 100-mal grösser, Energie etwa 32² ≈ 1000-mal.
? Faustregel für die Verdopplungszeit bei p Prozent?|Rund 70 geteilt durch p
? log₃(20) mit dem Taschenrechner?|ln 20 / ln 3 ≈ 2.73
? Wann wächst ein logistischer Bestand am schnellsten?|Bei der Hälfte der Grenze G

# Trigonometrie
- Exakte Werte herleiten|Halbiere ein gleichseitiges Dreieck mit Seite 2: Es entsteht ein rechtwinkliges Dreieck mit den Seiten 1, √3 und 2. Daraus liest du ab: sin 30° = ½, cos 30° = √3/2, tan 60° = √3. Aus dem halben Quadrat mit Seite 1 folgt sin 45° = cos 45° = 1/√2 = √2/2. Mit zwei Skizzen kennst du die ganze Tabelle.
- Die drei wichtigsten Beziehungen|sin²x + cos²x = 1 ist Pythagoras im Einheitskreis. tan x = sin x / cos x. cos x = sin(90° − x), denn die beiden spitzen Winkel ergänzen sich. Dazu die Additionssätze: sin(a + b) = sin a · cos b + cos a · sin b und cos(a + b) = cos a · cos b − sin a · sin b. Mit a = b bekommst du sin 2a = 2 · sin a · cos a.
- Trigonometrische Gleichungen|Zuerst auf eine einzige Funktion bringen, meist mit sin² = 1 − cos². Dann die Grundlösungen am Einheitskreis suchen: Beim Sinus sind es x und 180° − x, beim Kosinus x und −x, beim Tangens nur x plus Vielfache von 180°. Am Schluss die Periode addieren und den verlangten Bereich beachten.
- Vermessen in der Praxis|Aus einer Strecke und zwei Winkeln folgt jede Entfernung. So wurde die Schweiz vermessen: eine genau gemessene Grundlinie, danach nur noch Winkel zwischen Berggipfeln. Bei Höhenaufgaben zeichnest du zuerst die Seitenansicht und trägst Augenhöhe und Winkel ein.
= Turmhöhe mit zwei Winkeln|Von A siehst du die Spitze unter 28°, 50 m näher bei B unter 45°. Die Augenhöhe wird vernachlässigt.|h = Höhe, x = Abstand von B zum Turm. tan 45° = h / x, also x = h.|tan 28° = h / (h + 50).|h = (h + 50) · 0.5317, also h · 0.4683 = 26.59.|h ≈ 56.8 m.
= Löse 2 sin²x + cos x = 1 für 0° ≤ x < 360°|sin²x = 1 − cos²x einsetzen: 2 − 2cos²x + cos x = 1.|Mit u = cos x: 2u² − u − 1 = 0, also (2u + 1)(u − 1) = 0.|u = 1: x = 0°.|u = −½: x = 120° und x = 240°.|Lösungen: 0°, 120°, 240°.
x Taschenrechner auf dem falschen Winkelmass|sin 30 gibt im Bogenmass −0.988. Prüf vor jeder Prüfung: sin 30° muss 0.5 sein.
x sin(a + b) = sin a + sin b|sin 90° = 1, aber sin 45° + sin 45° ≈ 1.41.
+ Ein Schiff fährt 12 km nach Osten, dreht um 40° nach links und fährt 9 km weiter. Wie weit ist es vom Start entfernt?|Der Innenwinkel beim Drehpunkt ist 180° − 40° = 140°. d² = 144 + 81 − 2 · 12 · 9 · cos 140° ≈ 225 + 165.5, also d ≈ 19.8 km.
+ Zeige: (sin x + cos x)² = 1 + sin 2x.|Ausmultiplizieren: sin²x + 2 sin x cos x + cos²x = 1 + sin 2x.
+ In einem Dreieck ist a = 6, b = 8, α = 40°. Wie viele Dreiecke gibt es?|sin β = 8 · sin 40° / 6 ≈ 0.857, also β ≈ 59.0° oder 121.0°. Beide lassen Platz: 40° + 121° < 180°. Zwei Dreiecke.
? sin 60°, cos 60°, tan 45°?|√3/2, ½ und 1
? Was ist sin²x + cos²x, und warum?|1, das ist Pythagoras im Einheitskreis.
? Zweite Lösung von sin x = 0.5 neben 30°?|150°, denn sin x = sin(180° − x)

# Folgen, Reihen und Grenzwerte
- Die Summenformeln verstehen|Der junge Gauss soll 1 + 2 + … + 100 so gerechnet haben: Erste und letzte Zahl zusammen geben 101, zweite und zweitletzte auch, fünfzig Paare, also 5050. Genau das sagt sₙ = n · (a₁ + aₙ) / 2. Bei der geometrischen Reihe schreibst du sₙ und darunter q · sₙ. Beim Subtrahieren heben sich alle Glieder ausser dem ersten und dem letzten auf. Zurück bleibt sₙ · (1 − q) = a₁ − a₁qⁿ.
- Rekursiv und explizit|Explizit heisst, du kannst a₁₀₀ direkt berechnen. Rekursiv heisst, jedes Glied entsteht aus dem vorherigen, zum Beispiel aₙ₊₁ = 0.5 · aₙ + 3. Solche Folgen beschreiben Medikamente: Jeden Tag wird die Hälfte abgebaut, dann kommt eine Dosis dazu. Der Grenzwert g erfüllt g = 0.5g + 3, also g = 6. Diese Gleichung mit «alt gleich neu» heisst Fixpunktgleichung.
- Vollständige Induktion|Damit beweist du Aussagen für alle natürlichen n. Verankerung: Es stimmt für n = 1. Schritt: Wenn es für n stimmt, dann auch für n + 1. Wie bei Dominosteinen folgt daraus alles Weitere. Beide Teile sind nötig, ein Schritt ohne ersten Stein beweist nichts.
- Was «gegen unendlich» genau heisst|Eine Folge hat den Grenzwert g, wenn sie jeder noch so kleinen Umgebung von g ab einem bestimmten Glied nicht mehr entkommt. Sie muss g nie erreichen. Eine Folge kann beschränkt sein und trotzdem keinen Grenzwert haben, zum Beispiel 1, −1, 1, −1.
= Sparen mit Zins: 100 Franken jeden Monat|Du zahlst am Ende jedes Monats 100 Franken ein, der Zins beträgt 0.2 % pro Monat, 5 Jahre lang.|Die letzte Einzahlung trägt keinen Zins, die erste 59 Monate lang.|Summe: 100 · (1 + 1.002 + … + 1.002⁵⁹), geometrisch mit q = 1.002 und n = 60.|100 · (1.002⁶⁰ − 1) / 0.002 ≈ 100 · 0.12737 / 0.002.|Rund 6368 Franken, davon 6000 selber eingezahlt.
= Induktion: 1 + 3 + 5 + … + (2n − 1) = n²|Verankerung n = 1: links 1, rechts 1² = 1.|Annahme: Für ein n stimmt die Formel.|Für n + 1 kommt die nächste ungerade Zahl 2n + 1 dazu.|n² + 2n + 1 = (n + 1)², genau die Formel für n + 1.|Also gilt sie für alle n. Im Bild: Um ein Quadrat legt man jeweils einen Winkel aus 2n + 1 Punkten.
x Werden die Glieder immer kleiner, hat die Summe einen Grenzwert|Die harmonische Reihe 1 + ½ + ⅓ + ¼ + … wächst über jede Grenze, obwohl die Glieder gegen null gehen.
x a₁₀ = a₁ + 10d|Vom ersten bis zum zehnten Glied sind es nur neun Schritte: a₁ + 9d.
+ Ein Medikament: 8 mg pro Tag, der Körper baut täglich 40 % ab. Welche Menge stellt sich direkt nach der Einnahme ein?|g = 0.6g + 8, also 0.4g = 8 und g = 20 mg.
+ Von einer arithmetischen Folge kennst du a₄ = 11 und a₁₀ = 29. Berechne s₂₀.|6d = 18, d = 3, a₁ = 11 − 9 = 2, a₂₀ = 2 + 57 = 59. s₂₀ = 20 · (2 + 59) / 2 = 610.
+ Berechne den Grenzwert von (x² + x − 6) / (x − 2) für x gegen 2.|0/0, also faktorisieren: (x − 2)(x + 3) / (x − 2) = x + 3. Grenzwert 5.
? Welche zwei Teile hat ein Induktionsbeweis?|Verankerung für das erste n und Schluss von n auf n + 1
? Wie findest du den Grenzwert von aₙ₊₁ = 0.8aₙ + 4?|g = 0.8g + 4 lösen: g = 20
? Glieder gehen gegen null. Hat die Reihe sicher einen Grenzwert?|Nein, Gegenbeispiel ist die harmonische Reihe 1 + ½ + ⅓ + …

# Ableiten
- Die Ableitung in jeder Sprache|Geometrisch: Steigung der Tangente. Physikalisch: momentane Änderungsrate, also Geschwindigkeit, wenn f der Weg ist. Wirtschaftlich: Grenzkosten, also was das nächste Stück ungefähr kostet. Lineare Näherung: f(x + h) ≈ f(x) + f'(x) · h. Mit diesem letzten Blick schätzt du √4.1 im Kopf: 2 + 0.1 / (2 · 2) = 2.025, genau sind es 2.0248.
- Wann es keine Ableitung gibt|An einem Knick kommt von links eine andere Steigung als von rechts, zum Beispiel beim Betrag von x an der Stelle 0. An einem Sprung und bei einer senkrechten Tangente (³√x bei 0) gibt es auch keine. Differenzierbar heisst immer auch stetig, umgekehrt gilt das nicht. Bei zusammengesetzten Funktionen prüfst du beides: gleicher Wert und gleiche Steigung.
- Warum die Produktregel zwei Teile hat|Stell dir ein Rechteck mit den Seiten u und v vor, die beide ein wenig wachsen. Die neue Fläche kommt als Streifen u' · v an der einen Seite und als Streifen u · v' an der anderen dazu. Das winzige Eck u' · v' fällt im Grenzwert weg.
- Kettenregel als Zahnräder|Dreht sich das zweite Rad dreimal so schnell wie das erste und das dritte doppelt so schnell wie das zweite, dreht das dritte sechsmal so schnell. Raten multiplizieren sich. Beim Ableiten arbeitest du dich von aussen nach innen und hängst bei jeder Schicht einen Faktor an.
= Ableiten mit der Definition: f(x) = 1/x|Differenzenquotient: (1/(x + h) − 1/x) / h.|Zähler auf einen Nenner: (x − (x + h)) / (x(x + h)) = −h / (x(x + h)).|Durch h teilen: −1 / (x(x + h)).|h gegen 0: f'(x) = −1/x². Passt zur Potenzregel mit x⁻¹.
= Drei Regeln auf einmal: f(x) = x · ln(x² + 1)|Aussen ein Produkt: u = x, v = ln(x² + 1).|u' = 1. Für v brauchst du die Kettenregel: v' = 2x / (x² + 1).|f'(x) = ln(x² + 1) + 2x² / (x² + 1).|Kontrolle bei x = 0: f'(0) = 0, der Graph startet waagrecht.
x (u · v)' = u' · v'|Gegenbeispiel x · x: Die Ableitung ist 2x, nicht 1 · 1.
x (e^(3x))' = 3x · e^(3x − 1)|Die Potenzregel gilt nur, wenn x in der Basis steht. Richtig: 3 · e^(3x).
x (cos 2x)' = −sin 2x|Die innere Ableitung fehlt: −2 · sin 2x.
+ Bestimme a und b so, dass f(x) = x² für x ≤ 1 und f(x) = ax + b für x > 1 überall differenzierbar ist.|Gleiche Steigung: a = 2. Gleicher Wert: a + b = 1, also b = −1. Die Gerade y = 2x − 1 ist die Tangente.
+ Unter welchem Winkel schneiden sich f(x) = x² und g(x) = √x im Punkt (1 / 1)?|f'(1) = 2, also 63.43°. g'(1) = ½, also 26.57°. Schnittwinkel 36.9°.
+ Ein Ballon wird mit 100 cm³ pro Sekunde aufgeblasen. Wie schnell wächst der Radius bei r = 10 cm?|V = 4/3 πr³, abgeleitet nach der Zeit: V' = 4πr² · r'. r' = 100 / (400π) ≈ 0.08 cm pro Sekunde.
? Lineare Näherung mit der Ableitung?|f(x + h) ≈ f(x) + f'(x) · h
? Wo ist der Betrag von x nicht ableitbar, und warum?|Bei 0, dort ist ein Knick: links Steigung −1, rechts +1.
? Folgt aus «stetig» auch «differenzierbar»?|Nein, umgekehrt schon. Ein Knick ist stetig, aber nicht differenzierbar.

# Kurvendiskussion und Extremwertaufgaben
- f, f' und f'' nebeneinander|Zeichne die drei Graphen untereinander mit gleicher x-Achse. Wo f einen Hochpunkt hat, geht f' von plus nach minus durch null. Wo f am steilsten ist, hat f' ein Extremum und f'' eine Nullstelle. Prüfungsfragen zeigen oft nur f' und fragen nach f. Übersetze dann Satz für Satz: f' liegt über der x-Achse, also steigt f.
- Lokal oder global|Eine Nullstelle von f' liefert nur lokale Extrema. Auf einem abgeschlossenen Intervall musst du auch die Ränder ausrechnen, das grösste aller Ergebnisse ist das globale Maximum. Bei Sachaufgaben liegt die Lösung überraschend oft am Rand.
- Funktionen aus Bedingungen bauen|Jede Angabe wird zu einer Gleichung: Punkt (1 / 2) heisst f(1) = 2. Hochpunkt bei x = 3 heisst f'(3) = 0. Wendepunkt bei x = 0 heisst f''(0) = 0. «Berührt die x-Achse bei 4» heisst f(4) = 0 und f'(4) = 0. Du brauchst so viele Gleichungen, wie es Unbekannte gibt, bei Grad 3 also vier. Am Schluss prüfen, ob es wirklich ein Maximum ist.
- Kurvenscharen|Enthält die Funktion einen Parameter, zum Beispiel f(x) = x² − 2ax, behandelst du a wie eine Zahl. Der Tiefpunkt liegt bei (a / −a²). Fragt man nach der Kurve aller Tiefpunkte, löst du x = a nach a auf und setzt ein: y = −x². Sie heisst Ortskurve.
= Dose mit möglichst wenig Blech|Eine zylindrische Dose soll 330 cm³ fassen. Gesucht ist die kleinste Oberfläche.|Zielgrösse: O = 2πr² + 2πrh. Nebenbedingung: πr²h = 330, also h = 330 / (πr²).|Einsetzen: O(r) = 2πr² + 660 / r.|O'(r) = 4πr − 660 / r² = 0, also r³ = 660 / (4π) ≈ 52.5 und r ≈ 3.74 cm.|h = 330 / (π · 14.0) ≈ 7.49 cm, also genau so hoch wie breit. O'' ist positiv, also Minimum.
= Kurvendiskussion: f(x) = x · e^(−x)|Definiert für alle x, einzige Nullstelle x = 0. Für x gegen ∞ gewinnt e^(−x), f geht gegen 0. Für x gegen −∞ geht f gegen −∞.|f'(x) = e^(−x) · (1 − x), null bei x = 1. Vorzeichen von plus nach minus: Hochpunkt (1 / 1/e), rund (1 / 0.37).|f''(x) = e^(−x) · (x − 2), null bei x = 2 mit Vorzeichenwechsel: Wendepunkt (2 / 2/e²), rund (2 / 0.27).|Bild: steiler Anstieg, Gipfel, langes Ausklingen. So verläuft die Menge eines Medikaments im Blut.
x f'(a) = 0, also Extrempunkt|Nur ein Kandidat. x³ hat bei 0 eine waagrechte Tangente, aber kein Extremum.
x Den y-Wert mit f' ausrechnen|f' liefert Steigungen. Punkte auf dem Graphen bekommst du nur mit f.
+ Welcher Punkt auf y = √x liegt am nächsten bei (4 / 0)?|Abstand im Quadrat: d² = (x − 4)² + x = x² − 7x + 16. Ableitung 2x − 7 = 0, x = 3.5. Punkt (3.5 / 1.87), Abstand √3.75 ≈ 1.94. Das Quadrat zu minimieren genügt und spart die Wurzel.
+ Ein Bauer zäunt mit 60 m Zaun ein rechteckiges Feld an einem Fluss ein, die Flussseite bleibt offen. Grösste Fläche?|A = x(60 − 2x), Scheitel bei x = 15. Seiten 15 m und 30 m, Fläche 450 m².
+ Bestimme das globale Maximum und Minimum von f(x) = x³ − 3x auf dem Intervall von 0 bis 3.|f' = 3x² − 3, null bei x = 1: f(1) = −2. Ränder: f(0) = 0, f(3) = 18. Minimum −2 bei x = 1, Maximum 18 am Rand x = 3.
? «Berührt die x-Achse bei 4»: welche Gleichungen?|f(4) = 0 und f'(4) = 0
? Was musst du auf einem Intervall ausser f' = 0 noch prüfen?|Die Funktionswerte an beiden Rändern
? Wo ist ein Graph am steilsten?|Im Wendepunkt, dort hat f' ein Extremum.

# Integralrechnung
- Vom Rechteck zum Integral|Teile die Fläche in n schmale Streifen. Die Untersumme liegt immer darunter, die Obersumme darüber. Werden die Streifen schmaler, treffen sich beide beim gleichen Wert. Das Zeichen ∫ ist ein langes S für Summe, dx die winzige Breite. Der Hauptsatz ist einleuchtend, wenn du an Wasser denkst: Kennst du zu jeder Zeit den Zufluss (Ableitung), bekommst du aus der Summe aller Zuflüsse die Änderung des Wasserstands.
- Partielle Integration und Substitution|Beide sind umgekehrte Ableitungsregeln. Partiell kommt von der Produktregel: Integral von u' · v = u · v − Integral von u · v'. Wähle als v, was beim Ableiten einfacher wird, etwa x oder ln x. Substitution kommt von der Kettenregel: Steht die Ableitung des Inneren schon als Faktor da, setzt du u = Inneres. Bei bestimmten Integralen musst du die Grenzen mitübersetzen.
- Uneigentliche Integrale|Die Fläche unter 1/x² von 1 bis unendlich ist endlich: −1/x von 1 bis b gibt 1 − 1/b, für grosses b also 1. Unter 1/x ist sie dagegen unendlich, weil ln b immer weiter wächst. Der Unterschied ist im Bild kaum zu sehen, nur die Rechnung entscheidet.
- Numerisch rechnen|Für viele Funktionen, etwa e^(−x²), gibt es keine Stammfunktion aus bekannten Bausteinen. Dann nähert man an: Trapezregel mit geraden Strecken oder Simpson mit Parabelbögen. So rechnet auch dein Taschenrechner.
= Substitution mit Grenzen: ∫ x · √(x² + 9) dx von 0 bis 4|Inneres: u = x² + 9, du = 2x dx, also x dx = ½ du.|Neue Grenzen: x = 0 gibt u = 9, x = 4 gibt u = 25.|½ · ∫ √u du = ½ · 2/3 · u^(3/2) = 1/3 · u^(3/2).|Einsetzen: 1/3 · (125 − 27) = 98/3 ≈ 32.7.
= Fläche mit Vorzeichenwechsel|Fläche zwischen f(x) = x³ − 4x und der x-Achse.|Nullstellen: x(x² − 4) = 0, also −2, 0, 2.|Stammfunktion: F(x) = x⁴/4 − 2x².|Von −2 bis 0: F(0) − F(−2) = 0 − (4 − 8) = 4. Von 0 bis 2: −4.|Fläche = 4 + 4 = 8. Das Integral über alles wäre 0, weil f ungerade ist.
x ∫ f · g = ∫ f · ∫ g|Es gibt keine einfache Produktregel. Nimm partielle Integration oder multipliziere zuerst aus.
x ∫ cos(5x) dx = 5 · sin(5x) + C|Beim Integrieren teilst du durch die innere Ableitung: sin(5x) / 5 + C. Kontrolle durch Ableiten.
+ Ein Auto bremst nach v(t) = 20 − 4t (m/s). Wie lang ist der Bremsweg?|Stillstand bei t = 5. Weg: ∫ (20 − 4t) dt = 20t − 2t², bei 5: 100 − 50 = 50 m.
+ Berechne ∫ ln x dx.|Partiell mit u' = 1 und v = ln x: x · ln x − ∫ x · 1/x dx = x · ln x − x + C.
+ Der Graph von y = √x dreht sich zwischen 0 und 4 um die x-Achse. Volumen?|V = π · ∫ x dx = π · 16/2 = 8π ≈ 25.1.
? Welche Ableitungsregel steckt hinter der Substitution?|Die Kettenregel
? Wähl v bei ∫ x · cos x dx.|v = x, denn beim Ableiten wird daraus 1.
? Wie kontrollierst du jede Stammfunktion?|Ableiten, es muss wieder die Ausgangsfunktion herauskommen.

# Vektorgeometrie
- Was das Skalarprodukt misst|a · b sagt, wie stark zwei Vektoren in dieselbe Richtung zeigen. Positiv heisst spitzer Winkel, null rechter, negativ stumpfer. In der Physik ist die Arbeit genau das: Kraft mal Weg, aber nur mit dem Anteil in Wegrichtung. Dieser Anteil ist die Projektion: Länge des Schattens von a auf b = a · b / Länge von b.
- Lagen systematisch prüfen|Gerade und Ebene: Setz die Gerade in die Koordinatenform ein. Eine Lösung für t heisst Schnittpunkt, ein Widerspruch parallel, eine wahre Aussage wie 0 = 0 bedeutet, dass die Gerade in der Ebene liegt. Zwei Ebenen: Normalenvektoren vergleichen. Sind sie keine Vielfachen, gibt es eine Schnittgerade, deren Richtung das Vektorprodukt der beiden Normalen ist.
- Spiegeln und Fusspunkt|Fast jede Abstandsaufgabe lässt sich mit einer Hilfsgeraden lösen. Leg durch den Punkt P die Gerade in Richtung des Normalenvektors, schneide sie mit der Ebene, das gibt den Fusspunkt F. Der Spiegelpunkt liegt doppelt so weit: P' = P + 2 · (F − P).
- Kugel|Alle Punkte mit Abstand r vom Mittelpunkt M: (x − m₁)² + (y − m₂)² + (z − m₃)² = r². Ob eine Ebene die Kugel schneidet, sagt der Abstand von M zur Ebene: kleiner als r heisst Schnittkreis mit Radius √(r² − d²), gleich r Berührung.
= Winkel zwischen zwei Vektoren|a = (2 / −1 / 2), b = (3 / 0 / 4).|Skalarprodukt: 6 + 0 + 8 = 14.|Längen: √(4 + 1 + 4) = 3 und √(9 + 16) = 5.|cos φ = 14 / 15 ≈ 0.933, also φ ≈ 21.0°.
= Punkt an einer Ebene spiegeln|P(5 / 1 / 4), Ebene x + 2y + 2z − 6 = 0.|Hilfsgerade: (5 + t / 1 + 2t / 4 + 2t).|Einsetzen: 5 + t + 2 + 4t + 8 + 4t − 6 = 0, also 9t = −9 und t = −1.|Fusspunkt F(4 / −1 / 2), Abstand = Länge von (1 / 2 / 2) = 3.|Spiegelpunkt mit t = −2: P'(3 / −3 / 0).
x Geraden sind parallel, wenn die Stützpunkte verschieden sind|Parallel hängt nur von den Richtungsvektoren ab. Sie müssen Vielfache voneinander sein.
x Denselben Parameter t für beide Geraden nehmen|Jede Gerade braucht ihren eigenen, sonst findest du nur zufällig einen Schnittpunkt.
+ Fläche des Dreiecks A(1 / 0 / 0), B(3 / 2 / 1), C(0 / 1 / 2)?|AB = (2 / 2 / 1), AC = (−1 / 1 / 2). AB × AC = (3 / −5 / 4), Länge √50. Fläche ≈ 3.54.
+ Unter welchem Winkel trifft die Gerade mit Richtung (1 / 2 / 2) auf die xy-Ebene?|Normale (0 / 0 / 1). sin φ = 2 / 3, also φ ≈ 41.8°. Beim Winkel zur Ebene nimmst du den Sinus, weil die Normale senkrecht steht.
+ Schneidet die Ebene 2x + y + 2z = 15 die Kugel um (1 / 1 / 0) mit Radius 5?|Abstand: Betrag von (2 + 1 + 0 − 15) / 3 = 4. Kleiner als 5, also ja, Schnittkreis mit Radius √(25 − 16) = 3.
? Das Skalarprodukt ist negativ. Was heisst das?|Der Winkel zwischen den Vektoren ist stumpf, grösser als 90°.
? Richtung der Schnittgeraden zweier Ebenen?|Vektorprodukt der beiden Normalenvektoren
? Winkel zwischen Gerade und Ebene: Sinus oder Kosinus?|Sinus, weil man mit dem Normalenvektor rechnet, der senkrecht auf der Ebene steht

# Kombinatorik und Wahrscheinlichkeit
- Zählen durch Auswählen und Ordnen|Fast jede Zählaufgabe lässt sich in Schritte zerlegen: Wie viele Möglichkeiten gibt es zuerst, wie viele danach? Schritte multiplizieren sich, getrennte Fälle addieren sich. «n tief k» entsteht so: k Plätze der Reihe nach füllen gibt n · (n − 1) · …, dann durch k! teilen, weil jede Auswahl in k! Reihenfolgen gezählt wurde.
- Wiederholte Buchstaben und Sperren|Bei gleichen Elementen teilst du durch deren Vertauschungen: ANANAS hat 6! / (3! · 2!) = 60 Anordnungen. Müssen zwei Personen nebeneinandersitzen, behandelst du sie als Block und zählst dessen innere Reihenfolge mit. Sollen sie nicht nebeneinandersitzen, ziehst du diese Fälle vom Ganzen ab.
- Unabhängig ist nicht unvereinbar|Unvereinbar heisst: Beides zusammen geht nicht, P(A und B) = 0. Unabhängig heisst: Das eine ändert die Wahrscheinlichkeit des anderen nicht. Zwei unvereinbare Ereignisse mit positiver Wahrscheinlichkeit sind sogar stark abhängig, denn tritt eines ein, ist das andere ausgeschlossen. Allgemein gilt P(A oder B) = P(A) + P(B) − P(A und B).
- Wie Wahrscheinlichkeiten täuschen|Der Zufall hat kein Gedächtnis: Nach fünfmal Rot ist Schwarz nicht «fällig». Das Gesetz der grossen Zahlen sagt nur, dass sich die relative Häufigkeit auf lange Sicht dem wahren Wert nähert. Frühere Ausreisser werden nicht ausgeglichen, sie gehen in der Menge unter.
= Bedingte Wahrscheinlichkeit mit der Vierfeldertafel|60 % einer Klasse lernen mit Karten. Davon bestehen 90 %, von den anderen 70 %. Jemand hat bestanden. Wie wahrscheinlich hat diese Person mit Karten gelernt?|Nimm 100 Personen: 60 mit Karten, davon bestehen 54.|40 ohne Karten, davon bestehen 28.|Bestanden haben insgesamt 82.|P = 54 / 82 ≈ 65.9 %.
= Lotto: Wie wahrscheinlich sind genau 4 Richtige bei 6 aus 42?|4 der 6 richtigen Zahlen: 6 tief 4 = 15.|2 der 36 falschen Zahlen: 36 tief 2 = 630.|Alle Möglichkeiten: 42 tief 6 = 5 245 786.|P = 15 · 630 / 5 245 786 ≈ 0.0018, also etwa 1 zu 555.
x «Mindestens eine Sechs in 6 Würfen» = 6 · 1/6 = 100 %|Wahrscheinlichkeiten sich überschneidender Ereignisse addiert man nicht. Richtig: 1 − (5/6)⁶ ≈ 66.5 %.
x P(positiv unter krank) = P(krank unter positiv)|Das sind verschiedene Fragen mit verschiedener Grundmenge. Bei seltenen Krankheiten liegen Welten dazwischen.
+ Acht Leute stossen miteinander an, jeder mit jedem. Wie oft klingt es?|8 tief 2 = 28.
+ Fünf Personen setzen sich in eine Reihe, Ana und Ben wollen nebeneinander sitzen. Wie viele Möglichkeiten?|Block AB: 4 Einheiten, 4! = 24, mal 2 für die Reihenfolge im Block: 48 von 120.
+ Ein Spiel kostet 2 Franken. Mit 1/6 gewinnst du 8 Franken, mit 1/3 gewinnst du 1 Franken, sonst nichts. Lohnt es sich?|Erwartete Auszahlung: 8/6 + 1/3 = 1.67 Franken. Minus Einsatz: −0.33 Franken pro Spiel. Es lohnt sich nicht.
? Wie viele Anordnungen haben die Buchstaben von OTTO?|4! / (2! · 2!) = 6
? P(A oder B) allgemein?|P(A) + P(B) − P(A und B)
? Nach zehnmal Kopf: Wie wahrscheinlich ist Zahl?|Immer noch 50 %, die Münze hat kein Gedächtnis.

# Binomial- und Normalverteilung, Statistik
- Woher μ und σ kommen|Ein einzelner Versuch bringt im Schnitt p Treffer und hat die Varianz p · (1 − p). Bei unabhängigen Versuchen addieren sich Mittelwerte und Varianzen: n · p und n · p · (1 − p). Die Standardabweichung ist die Wurzel daraus. Darum wächst sie nur mit √n. Bei viermal so vielen Würfen streut die Anzahl doppelt so weit, der Anteil aber nur noch halb so stark.
- Vom Zählen zur Glocke|Ist σ grösser als etwa 3, lässt sich die Binomial- durch die Normalverteilung ersetzen. Weil man von Balken zu einer glatten Kurve wechselt, korrigiert man um 0.5: P(X ≤ 60) wird zur Fläche bis 60.5. Eine Wahrscheinlichkeit ist dann immer eine Fläche, für genau einen Wert wäre sie null.
- Einen Test sauber aufbauen|1. H₀ und H₁ formulieren, ein- oder zweiseitig. 2. Signifikanzniveau und Stichprobengrösse vorher festlegen. 3. Verwerfungsbereich berechnen. 4. Erst jetzt Daten erheben. 5. Entscheiden und in Worten sagen, was das bedeutet. Ein nicht signifikantes Ergebnis beweist H₀ nicht, es fehlen nur genug Hinweise dagegen.
- Vertrauensintervall|Bei einer Umfrage mit n Personen und Anteil p liegt der wahre Wert mit rund 95 % im Bereich p ± 1.96 · √(p(1 − p) / n). Bei 1000 Befragten und 50 % sind das ±3.1 Prozentpunkte. Zeigt eine Umfrage 51 zu 49, ist also gar nichts entschieden.
= Einseitiger Test Schritt für Schritt|Eine Firma sagt, höchstens 5 % der Lampen seien defekt. In 200 geprüften sind 17 defekt.|H₀: p = 0.05. H₁: p > 0.05. Niveau 5 %, einseitig.|μ = 10, σ = √(200 · 0.05 · 0.95) ≈ 3.08.|Grenze: μ + 1.645σ ≈ 15.1. Ab 16 Defekten wird H₀ verworfen.|17 liegt darüber: Die Behauptung ist nicht glaubwürdig. Das Risiko, der Firma unrecht zu tun, beträgt höchstens rund 5 %.
= Mit der Standardisierung rechnen|Prüfungspunkte: μ = 62, σ = 8. Wie viele Prozent haben zwischen 54 und 78 Punkte?|z₁ = (54 − 62) / 8 = −1, z₂ = (78 − 62) / 8 = 2.|Zwischen −1 und 0 liegen rund 34.1 %, zwischen 0 und 2 rund 47.7 %.|Zusammen 81.8 %.
x Signifikant heisst wichtig|Es heisst nur, dass der Unterschied schwer mit Zufall zu erklären ist. Bei riesigen Stichproben wird auch ein winziger, belangloser Unterschied signifikant.
x Der p-Wert ist die Wahrscheinlichkeit, dass H₀ stimmt|Er sagt, wie wahrscheinlich so extreme Daten wären, wenn H₀ stimmt.
+ Ein Basketballer trifft 80 % der Freiwürfe. Wie wahrscheinlich trifft er mindestens 9 von 10?|P(9) = 10 · 0.8⁹ · 0.2 ≈ 0.268, P(10) = 0.8¹⁰ ≈ 0.107. Zusammen rund 37.6 %.
+ Wie viele Leute musst du befragen, damit ein Anteil auf ±2 Prozentpunkte genau ist (95 %, schlechtester Fall p = 0.5)?|1.96 · √(0.25 / n) = 0.02, also n = 0.25 · (1.96 / 0.02)² = 2401.
+ Daten: 4, 5, 5, 6, 30. Vergleiche Mittelwert, Median und sag, welcher passt.|Mittelwert 10, Median 5. Der Ausreisser 30 zieht den Mittelwert hoch, der Median beschreibt die Gruppe besser.
? Stichprobe viermal so gross: Was passiert mit der Unsicherheit?|Sie halbiert sich, denn sie sinkt mit 1/√n.
? Was sagt ein p-Wert von 0.03?|Stimmt H₀, wären so extreme Daten nur in 3 % der Fälle zu erwarten.
? Beweist ein nicht signifikanter Test die Nullhypothese?|Nein, es gibt nur zu wenig Hinweise gegen sie.

# Komplexe Zahlen und Differentialgleichungen
- Warum man sie erfand|Im 16. Jahrhundert fand Cardano eine Formel für Gleichungen dritten Grades. Manchmal standen mitten in der Rechnung Wurzeln aus negativen Zahlen, obwohl am Schluss eine normale Lösung herauskam. Bombelli rechnete einfach weiter, und es stimmte. Heute weiss man: In den komplexen Zahlen hat jedes Polynom vom Grad n genau n Nullstellen, mehrfache mitgezählt. Das ist der Fundamentalsatz der Algebra.
- Quadratische Gleichungen mit D < 0|x² − 4x + 13 = 0 hat D = 16 − 52 = −36. Mit √(−36) = 6i folgt x = 2 ± 3i. Bei reellen Vorzahlen treten komplexe Lösungen immer als konjugiertes Paar auf. Geometrisch: Die Parabel verfehlt die x-Achse, der Realteil 2 ist die x-Koordinate des Scheitels.
- Richtungsfeld und Lösungskurven|y' = f(x, y) gibt zu jedem Punkt der Ebene eine Steigung an. Zeichnet man überall kleine Striche, sieht man, wie die Lösungen fliessen, noch bevor man rechnet. Ein Anfangswert wählt eine einzige Kurve aus. Wo y' = 0 ist, liegen Gleichgewichte: Führen benachbarte Kurven dorthin, sind sie stabil.
- Welche Gleichung passt?|Änderung proportional zum Bestand: y' = ky. Proportional zum Abstand von einer Grenze: y' = k(G − y), so kühlt Tee ab. Logistisch: y' = k · y · (G − y). Schwingung: y'' = −ω²y mit Lösungen aus Sinus und Kosinus. In der Prüfung übersetzt du zuerst den Satz «die Änderung ist proportional zu …» in eine solche Gleichung.
= Potenz mit der Polarform: (1 + i)⁸|Betrag: r = √(1 + 1) = √2. Winkel: 45°.|Potenzieren: Betrag hoch 8, Winkel mal 8.|r = (√2)⁸ = 16, Winkel 360°, also 0°.|Ergebnis: 16. Kontrolle: (1 + i)² = 2i, (2i)² = −4, (−4)² = 16.
= Anfangswertproblem durch Trennen|y' = 2x · y mit y(0) = 3.|dy / y = 2x dx.|Integrieren: ln y = x² + c, also y = C · e^(x²).|y(0) = C = 3. Lösung: y = 3 · e^(x²).|Probe: y' = 3 · 2x · e^(x²) = 2x · y, stimmt.
x √(−4) · √(−9) = √36 = 6|Die Wurzelregel gilt nur für nicht negative Zahlen. 2i · 3i = 6i² = −6.
x Die Konstante C erst am Schluss addieren|Sie entsteht beim Integrieren und wird durch das Umformen oft zum Faktor. y = e^(x²) + C wäre falsch.
+ Löse z² + 2z + 5 = 0 und zeichne die Lösungen.|D = 4 − 20 = −16. z = −1 ± 2i. Zwei Punkte links der imaginären Achse, gespiegelt an der reellen Achse.
+ Bestimme alle Lösungen von z³ = 8.|Betrag 2, Winkel 0°, 120°, 240°: z = 2, z = −1 + √3 · i, z = −1 − √3 · i. Sie bilden ein gleichseitiges Dreieck.
+ In einen Tank mit 100 L Wasser fliesst Salzlösung mit 10 g/L, 5 L pro Minute, gleich viel fliesst gemischt ab. Stell die Gleichung für die Salzmenge auf.|Zufluss 50 g pro Minute, Abfluss 5 · y / 100. Also y' = 50 − 0.05y = 0.05 · (1000 − y). Lösung mit y(0) = 0: y = 1000 · (1 − e^(−0.05t)).
? Was sagt der Fundamentalsatz der Algebra?|Jedes Polynom vom Grad n hat in den komplexen Zahlen genau n Nullstellen, mehrfache mitgezählt.
? Lösungen von x² + 9 = 0?|x = 3i und x = −3i
? Welche Differentialgleichung beschreibt das Abkühlen von Tee?|y' = k · (G − y), G ist die Raumtemperatur.
`};
