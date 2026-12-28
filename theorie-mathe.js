// Theorie, Lernkarten und Tipps ab dem 2. Gymijahr. Eine Zeile pro Eintrag, das erste Zeichen sagt, was es ist:
// @ Tipp fürs ganze Fach   # Thema|Darum geht es|Begriffe aus dem Nachschlagewerk
// - Abschnitt|Text   * Merksatz oder Formel   + Aufgabe|Lösung   ~ Für die Note 6   ? Kartenfrage|Antwort   ! Tipp zum Thema
window.THEORIE = { mathe: String.raw`
@ Jeden Tag drei Aufgaben sind mehr wert als dreissig am Vorabend. Das Gehirn festigt den Lösungsweg in der Pause dazwischen.
@ Rechne eine Musterlösung erst nach, wenn du es selbst probiert hast. Deck sie zu und beginn nach zehn Minuten nochmals bei null.
@ Führ ein Fehlerheft: links die falsche Zeile, rechts die richtige und ein Satz, warum. Vor der Prüfung reicht dieses Heft.
@ Misch Aufgabentypen. In der Prüfung steht nie darüber, welche Methode gefragt ist, und genau dieses Erkennen musst du üben.
@ Mach nach jeder Aufgabe eine Probe: einsetzen, Einheit prüfen, Grössenordnung schätzen oder den Graphen skizzieren.
@ Schreib bei der Matura jeden Schritt hin. Folgefehler geben oft trotzdem Punkte, eine nackte falsche Zahl gibt keine.

# Funktionen und ihre Graphen|Eine Funktion ordnet jedem x genau ein y zu. Wer den Graphen lesen kann, versteht die halbe Analysis.|Funktion;Lineare Funktion;Funktionsgraph verschieben;Umkehrfunktion;Symmetrie Funktion;Monotonie;Asymptote;Nullstelle
- Definitions- und Wertemenge|Die Definitionsmenge D enthält alle erlaubten x-Werte. Verboten sind drei Dinge: durch null teilen, Quadratwurzeln aus negativen Zahlen und Logarithmen von null oder negativen Zahlen. Die Wertemenge W enthält alle y-Werte, die wirklich vorkommen. Bei f(x) = √(x − 3) + 1 ist D = [3; ∞) und W = [1; ∞).
- Verschieben, strecken, spiegeln|Aus f(x) wird a · f(b · (x − c)) + d. Alles ausserhalb der Klammer wirkt senkrecht und so, wie man es erwartet: + d schiebt nach oben, a streckt in y-Richtung. Alles innerhalb wirkt waagrecht und verkehrt: x − c schiebt nach rechts, b > 1 staucht. −f(x) spiegelt an der x-Achse, f(−x) an der y-Achse.
- Symmetrie|Gerade Funktionen erfüllen f(−x) = f(x) und sind achsensymmetrisch zur y-Achse, zum Beispiel x² oder cos x. Ungerade Funktionen erfüllen f(−x) = −f(x) und sind punktsymmetrisch zum Ursprung, zum Beispiel x³ oder sin x. Die meisten Funktionen sind keines von beidem.
- Umkehrfunktion|Sie macht die Funktion rückgängig. Du bekommst sie, indem du y = f(x) nach x auflöst und die Namen tauschst. Der Graph entsteht durch Spiegeln an y = x. Das geht nur, wenn jeder y-Wert höchstens einmal vorkommt. Darum schränkt man x² auf x ≥ 0 ein, bevor man die Wurzel als Umkehrung nimmt.
- Verkettung|Bei f(g(x)) wird zuerst g ausgeführt, dann f. Die Reihenfolge zählt: Mit f(x) = x² und g(x) = x + 1 ist f(g(x)) = (x + 1)², aber g(f(x)) = x² + 1.
* Nullstelle: f(x) = 0. Schnitt mit der y-Achse: f(0). Schnittpunkt zweier Graphen: f(x) = g(x).
* Gerade durch zwei Punkte: m = (y₂ − y₁) / (x₂ − x₁), dann einen Punkt in y = m · x + q einsetzen. Senkrechte Geraden: m₁ · m₂ = −1.
+ Bestimme die Umkehrfunktion von f(x) = (2x − 1) / (x + 3).|y · (x + 3) = 2x − 1, also xy − 2x = −1 − 3y und x · (y − 2) = −1 − 3y. Damit x = (3y + 1) / (2 − y). Namen tauschen: f⁻¹(x) = (3x + 1) / (2 − x). Verboten ist x = 2, das ist die waagrechte Asymptote von f.
+ Wie entsteht y = −2 · (x + 1)² + 5 aus y = x²?|Um 1 nach links, an der x-Achse spiegeln, in y-Richtung mit 2 strecken, dann um 5 nach oben. Der Scheitel liegt bei (−1 / 5), die Parabel ist nach unten offen.
~ Eine Funktion mit Umkehrung heisst bijektiv: injektiv (kein y doppelt) und surjektiv (jedes y der Zielmenge kommt vor). Jede Funktion lässt sich eindeutig in einen geraden und einen ungeraden Teil zerlegen: g(x) = (f(x) + f(−x)) / 2 und u(x) = (f(x) − f(−x)) / 2. Bei eˣ entstehen so die Hyperbelfunktionen cosh x und sinh x.
? Welche drei Rechnungen begrenzen die Definitionsmenge?|Division durch null, Quadratwurzel aus einer negativen Zahl, Logarithmus von null oder einer negativen Zahl.
? In welche Richtung verschiebt f(x − 4) den Graphen?|Um 4 nach rechts. Innerhalb der Klammer wirkt alles verkehrt.
? Wie zeigst du rechnerisch, dass f punktsymmetrisch zum Ursprung ist?|f(−x) ausrechnen und zeigen, dass −f(x) herauskommt.
? Wie findest du die Umkehrfunktion?|y = f(x) nach x auflösen, dann x und y tauschen. Vorher prüfen, dass jeder y-Wert nur einmal vorkommt.
? Wie erkennst du am Graphen, ob es eine Funktion ist?|Jede senkrechte Gerade trifft ihn höchstens einmal.
? Was gilt für die Steigungen zweier senkrechter Geraden?|Ihr Produkt ist −1. Zu m = 2 gehört −1/2.
? Berechne f(g(2)) mit f(x) = 3x und g(x) = x² − 1.|g(2) = 3, dann f(3) = 9.
! Skizziere zu jeder Aufgabe zuerst grob den Graphen. Viele Fehler siehst du dann sofort.

# Quadratische Funktionen und Gleichungen|Parabeln beschreiben Würfe, Brücken und Gewinne. Gesucht sind fast immer Scheitel, Nullstellen oder Schnittpunkte.|Quadratische Funktion;Quadratische Gleichung;Scheitelpunktform;pq-Formel;Binomische Formeln;Faktorisieren;Substitution Gleichung;Polynom;Ungleichung
- Drei Formen, drei Stärken|Die Normalform y = ax² + bx + c zeigt den y-Achsenabschnitt c. Die Scheitelform y = a(x − u)² + v zeigt den Scheitel (u / v). Die Produktform y = a(x − x₁)(x − x₂) zeigt die Nullstellen. Wähle die Form nach dem, was gegeben ist: Sind Scheitel und ein Punkt bekannt, setzt du in die Scheitelform ein und bestimmst nur noch a.
- Quadratisch ergänzen|x² + 6x + 5 = (x² + 6x + 9) − 9 + 5 = (x + 3)² − 4. Du halbierst die Zahl vor x, quadrierst sie, addierst und ziehst sie wieder ab. Steht vor x² ein Faktor, klammerst du ihn zuerst aus den x-Gliedern aus.
- Lösungsformel und Diskriminante|x = (−b ± √(b² − 4ac)) / (2a). Die Diskriminante D = b² − 4ac entscheidet: D > 0 zwei Lösungen, D = 0 genau eine, D < 0 keine reelle. Damit löst du auch Fragen wie «Für welches k berührt die Gerade die Parabel?»: gleichsetzen und D = 0 fordern.
- Satz von Vieta|Bei x² + px + q = 0 ist x₁ + x₂ = −p und x₁ · x₂ = q. So findest du ganzzahlige Lösungen im Kopf: Bei x² − 7x + 12 suchst du zwei Zahlen mit Summe 7 und Produkt 12, also 3 und 4.
- Gleichungen höheren Grades|Ausklammern, wenn ein x überall steckt. Substituieren, wenn nur x⁴ und x² vorkommen: u = x². Sonst eine Nullstelle raten (Teiler des letzten Glieds testen) und mit Polynomdivision oder Horner-Schema den Grad senken.
* Scheitel ohne Ergänzen: u = −b / (2a), v = f(u). Er liegt immer genau zwischen den Nullstellen.
* Nie durch x teilen: Die Lösung x = 0 ginge verloren. Alles auf eine Seite und ausklammern.
+ Für welche m hat die Gerade y = mx − 4 mit der Parabel y = x² genau einen Punkt gemeinsam?|x² = mx − 4, also x² − mx + 4 = 0. D = m² − 16 = 0, also m = 4 oder m = −4. Die Berührpunkte sind (2 / 4) und (−2 / 4).
+ Löse x⁴ − 5x² + 4 = 0.|u = x²: u² − 5u + 4 = 0, also (u − 1)(u − 4) = 0. u = 1 gibt x = ±1, u = 4 gibt x = ±2. Vier Lösungen.
~ Quadratische Ungleichungen löst man über das Bild: x² − x − 6 < 0 fragt, wo die Parabel (x − 3)(x + 2) unter der Achse liegt, also −2 < x < 3. Erlaubt man komplexe Zahlen, hat jede Gleichung n-ten Grades genau n Lösungen, mehrfache mitgezählt. Das ist der Fundamentalsatz der Algebra. Für den Grad 5 und höher gibt es keine allgemeine Lösungsformel mit Wurzeln, das bewiesen Abel und Galois.
? Wie lautet die Diskriminante und was sagt sie?|D = b² − 4ac. Positiv: zwei Lösungen. Null: eine. Negativ: keine reelle.
? Wie liest du den Scheitel aus y = 3(x − 2)² − 5 ab?|S(2 / −5). Das Vorzeichen in der Klammer dreht sich um.
? x-Koordinate des Scheitels ohne quadratische Ergänzung?|u = −b / (2a)
? Warum darf man x² = 5x nicht durch x teilen?|Die Lösung x = 0 geht verloren. Richtig: x(x − 5) = 0, also x = 0 oder x = 5.
? Was sagt der Satz von Vieta für x² + px + q = 0?|Summe der Lösungen = −p, Produkt = q.
? Wie löst du 2x⁴ − 3x² + 1 = 0?|Mit u = x²: 2u² − 3u + 1 = 0, u = 1 oder u = 1/2. Also x = ±1 oder x = ±√(1/2).
? Welche Bedingung gilt, wenn eine Gerade eine Parabel berührt?|Nach dem Gleichsetzen ist die Diskriminante null.
? Ergänze quadratisch: x² − 8x + 3|(x − 4)² − 13
! Setz deine Lösungen zur Probe in die ursprüngliche Gleichung ein. Das dauert zwanzig Sekunden und rettet Punkte.

# Potenzen, Exponentialfunktion und Logarithmus|Alles, was sich pro Zeitschritt um denselben Faktor ändert, wächst oder zerfällt exponentiell. Der Logarithmus fragt nach dem Exponenten.|Potenzgesetze;Exponentielles Wachstum;Logarithmus;Logarithmusgesetze;Exponentialgleichung;Eulersche Zahl;Zinseszins;Wurzelgleichung;Potenzfunktion
- Potenzgesetze verstehen|Gleiche Basis: aᵐ · aⁿ = aᵐ⁺ⁿ und aᵐ : aⁿ = aᵐ⁻ⁿ. Daraus folgen die anderen Regeln von selbst: a⁰ = 1, weil aⁿ : aⁿ = 1, und a⁻ⁿ = 1 / aⁿ. Die Wurzel ist eine Potenz mit Bruch: ⁿ√a = a^(1/n), also ist 8^(2/3) = (∛8)² = 4.
- Exponentialfunktion|f(t) = f₀ · aᵗ. Der Startwert ist f₀, a ist der Wachstumsfaktor pro Zeiteinheit. Plus 5 % heisst a = 1.05, minus 12 % heisst a = 0.88. Linear bedeutet gleiche Zunahme pro Schritt, exponentiell gleicher Faktor pro Schritt. Auf lange Sicht überholt exponentielles Wachstum jede Potenzfunktion.
- Logarithmus|log_a(b) ist die Zahl, mit der man a potenzieren muss, um b zu erhalten: log₂(32) = 5. Gesetze: log(u · v) = log u + log v, log(u / v) = log u − log v, log(uʳ) = r · log u. Es gibt kein Gesetz für log(u + v).
- Exponentialgleichungen|Steht die Unbekannte im Exponenten, isolierst du zuerst die Potenz und logarithmierst dann beide Seiten: 3 · 2ˣ = 60, also 2ˣ = 20 und x = lg 20 / lg 2 ≈ 4.32. Geht beides auf die gleiche Basis, vergleichst du die Exponenten direkt: 4ˣ = 8 wird 2²ˣ = 2³, also x = 1.5.
- Die Zahl e|e ≈ 2.71828 entsteht, wenn man 100 % Zins immer feiner aufteilt: (1 + 1/n)ⁿ nähert sich e. Besonders ist, dass eˣ seine eigene Ableitung ist. Jede Exponentialfunktion lässt sich umschreiben: aˣ = e^(x · ln a).
* Verdopplungszeit: T = ln 2 / ln a. Halbwertszeit: T = ln 0.5 / ln a.
* Faustregel: 70 durch den Prozentsatz ergibt ungefähr die Verdopplungszeit. Bei 2 % sind es rund 35 Jahre.
+ Ein Kapital von 5000 Franken wächst mit 1.5 % pro Jahr. Wann sind es 6000 Franken?|5000 · 1.015ᵗ = 6000, also 1.015ᵗ = 1.2. t = ln 1.2 / ln 1.015 ≈ 12.2. Nach 13 ganzen Jahren ist der Betrag überschritten.
+ Löse lg(x) + lg(x − 3) = 1.|lg(x(x − 3)) = 1, also x² − 3x = 10 und (x − 5)(x + 2) = 0. x = −2 ist verboten, weil lg(−2) nicht existiert. Lösung: x = 5.
~ Begrenztes und logistisches Wachstum sind realistischer als rein exponentielles. Logistisch gilt f'(t) = k · f · (S − f): Am Anfang wächst der Bestand fast exponentiell, bei der Hälfte der Kapazität S am schnellsten, danach immer langsamer. Auf einer logarithmischen Skala wird exponentielles Wachstum zu einer Geraden, ihre Steigung verrät den Wachstumsfaktor.
? Schreibe ∛(x²) als Potenz.|x^(2/3)
? Was ist log₅(1/25)?|−2, denn 5⁻² = 1/25.
? Ein Bestand sinkt jedes Jahr um 8 %. Wie heisst der Faktor nach t Jahren?|0.92ᵗ
? Wie erkennst du exponentielles Wachstum in einer Tabelle?|Der Quotient aufeinanderfolgender Werte ist bei gleichen Zeitschritten konstant.
? Vereinfache: ln(e³ · x)|3 + ln x
? Wie wechselst du die Basis eines Logarithmus?|log_a(b) = ln b / ln a
? Warum musst du bei Logarithmusgleichungen immer prüfen?|Beim Zusammenfassen entstehen Scheinlösungen. Jedes Argument muss positiv sein.
? Halbwertszeit 6 Stunden: Wie viel bleibt nach 24 Stunden?|Vier Halbwertszeiten, also (1/2)⁴ = 1/16 = 6.25 %.
! Schreib bei jedem Prozentsatz sofort den Faktor daneben. Damit löst du Wachstum, Zerfall und Zinsen mit einer einzigen Formel.

# Trigonometrie|Sinus, Kosinus und Tangens verbinden Winkel mit Längen und beschreiben alles, was schwingt.|Sinus;Trigonometrische Funktionen;Sinussatz und Kosinussatz;Bogenmass;Trigonometrischer Pythagoras;Additionstheoreme;Satz des Pythagoras;Kreissektor;Strahlensatz
- Vom Dreieck zum Einheitskreis|Im rechtwinkligen Dreieck gilt sin = Gegenkathete / Hypotenuse, cos = Ankathete / Hypotenuse, tan = Gegenkathete / Ankathete. Der Einheitskreis erweitert das auf alle Winkel: Der Punkt zum Winkel α hat die Koordinaten (cos α / sin α). Daraus liest du Vorzeichen und Symmetrien ab, ohne etwas auswendig zu lernen.
- Bogenmass|Das Bogenmass ist die Länge des Bogens auf dem Einheitskreis. 180° entsprechen π. Umrechnen: Grad · π / 180. In der Analysis braucht man das Bogenmass, nur dann ist die Ableitung von sin x genau cos x.
- Beliebige Dreiecke|Sinussatz: a / sin α = b / sin β = c / sin γ. Er passt, wenn eine Seite und ihr Gegenwinkel bekannt sind. Kosinussatz: c² = a² + b² − 2ab · cos γ. Er passt bei drei Seiten oder bei zwei Seiten mit eingeschlossenem Winkel. Fläche: A = ½ · a · b · sin γ.
- Die Falle beim Sinussatz|sin α = 0.5 hat zwei Lösungen im Dreieck: 30° und 150°. Sind zwei Seiten und ein Winkel gegeben, der nicht eingeschlossen ist, kann es zwei verschiedene Dreiecke geben. Prüfe, ob die Winkelsumme 180° möglich bleibt und ob der grösseren Seite der grössere Winkel gegenüberliegt.
- Schwingungen|f(x) = a · sin(b(x − c)) + d: Amplitude a, Periode 2π / b, Verschiebung c nach rechts, Mittellage d. Die Mittellage ist der Mittelwert von Maximum und Minimum, die Amplitude die halbe Differenz.
* sin²x + cos²x = 1 und tan x = sin x / cos x
* sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. Kosinus rückwärts gelesen: cos 60° = 1/2.
+ In einem Dreieck ist a = 7, b = 5 und γ = 60°. Wie lang ist c?|c² = 49 + 25 − 2 · 7 · 5 · 0.5 = 39, also c ≈ 6.24.
+ Die Wassertiefe schwankt zwischen 2 m und 6 m, Hochwasser ist alle 12 Stunden, das erste um 3 Uhr. Finde eine Funktion.|Mittellage 4, Amplitude 2, b = 2π / 12 = π/6. Mit Kosinus, der beim Maximum beginnt: h(t) = 2 · cos(π/6 · (t − 3)) + 4.
~ Die Additionstheoreme, etwa sin(α + β) = sin α cos β + cos α sin β, folgen elegant aus der Euler-Formel e^(iφ) = cos φ + i · sin φ, weil e^(i(α+β)) = e^(iα) · e^(iβ) ist. Nach Fourier lässt sich jede periodische Schwingung als Summe von Sinuskurven schreiben. Darauf beruhen MP3 und die Klanganalyse.
? Wann nimmst du den Kosinussatz?|Wenn drei Seiten oder zwei Seiten mit dem eingeschlossenen Winkel gegeben sind.
? Rechne 135° ins Bogenmass um.|135 · π / 180 = 3π/4
? Welche Periode hat sin(4x)?|2π / 4 = π/2
? Warum liefert der Sinussatz manchmal zwei Dreiecke?|sin α = sin(180° − α), also passen ein spitzer und ein stumpfer Winkel.
? Welche Koordinaten hat der Punkt zum Winkel α auf dem Einheitskreis?|(cos α / sin α)
? Alle Lösungen von sin x = 1/2 in [0; 2π)?|x = π/6 und x = 5π/6
? Fläche eines Dreiecks aus zwei Seiten und dem eingeschlossenen Winkel?|A = ½ · a · b · sin γ
? cos x = 0.6 und x im vierten Quadranten. Wie gross ist sin x?|−0.8, denn sin²x = 1 − 0.36 = 0.64, und unten ist der Sinus negativ.
! Prüfe vor jeder Aufgabe, ob der Taschenrechner auf DEG oder RAD steht. sin 30 muss bei DEG 0.5 geben.

# Folgen, Reihen und Grenzwerte|Was passiert, wenn man unendlich lang weitermacht? Diese Frage führt direkt zur Ableitung und zum Integral.|Folgen und Reihen;Grenzwert;Geometrische Reihe;Stetigkeit;Vollständige Induktion;Fibonacci-Folge;Unendlichkeit;Regel von de l'Hospital
- Arithmetisch und geometrisch|Eine arithmetische Folge hat eine konstante Differenz d: aₙ = a₁ + (n − 1) · d. Eine geometrische hat einen konstanten Quotienten q: aₙ = a₁ · qⁿ⁻¹. Prüfe immer zuerst Differenz und Quotient der ersten Glieder.
- Summen|Arithmetisch: sₙ = n · (a₁ + aₙ) / 2, also Anzahl mal Durchschnitt aus erstem und letztem Glied. Geometrisch: sₙ = a₁ · (1 − qⁿ) / (1 − q). Den Trick dahinter solltest du herleiten können: sₙ aufschreiben, mit q multiplizieren und beides voneinander abziehen, dann fällt fast alles weg.
- Unendliche Summen|Ist der Betrag von q kleiner als 1, geht qⁿ gegen null, und die Reihe hat einen endlichen Wert: s = a₁ / (1 − q). Darum ist 1 + ½ + ¼ + … = 2 und 0.999… = 0.9 / (1 − 0.1) = 1. Das ist keine Näherung, sondern exakt.
- Grenzwerte berechnen|Bei Brüchen aus Polynomen teilst du durch die höchste Potenz des Nenners. Zählergrad kleiner: Grenzwert 0. Gleich: Quotient der Leitkoeffizienten. Grösser: kein endlicher Grenzwert. Entsteht 0/0, kürzt du zuerst: (x² − 9)/(x − 3) = x + 3, also Grenzwert 6 für x → 3.
- Stetigkeit|Eine Funktion ist an einer Stelle stetig, wenn Grenzwert von links, Grenzwert von rechts und Funktionswert übereinstimmen. Anschaulich hat der Graph dort keinen Sprung und kein Loch.
* 1 + 2 + 3 + … + n = n(n + 1) / 2
* Wächst n, gewinnt in dieser Reihenfolge: ln n, n, n², 2ⁿ, n!
+ Ein Ball fällt aus 2 m und springt jedes Mal auf 60 % der Höhe zurück. Welchen Weg legt er insgesamt zurück?|Einmal 2 m hinunter, dann jede Höhe hinauf und hinunter: 2 + 2 · (1.2 + 0.72 + …) = 2 + 2 · 1.2 / (1 − 0.6) = 2 + 6 = 8 m.
+ Bestimme den Grenzwert von (3n² − 5n) / (2n² + 7) für n → ∞.|Durch n² teilen: (3 − 5/n) / (2 + 7/n²) geht gegen 3/2.
~ Präzise heisst «aₙ hat den Grenzwert a»: Zu jeder noch so kleinen Zahl ε > 0 gibt es ein N, sodass alle Glieder ab dem N-ten weniger als ε von a entfernt sind. Dass die Glieder gegen null gehen, genügt nicht für eine endliche Summe: Die harmonische Reihe 1 + 1/2 + 1/3 + 1/4 + … wächst über alle Grenzen, weil sich immer wieder Gruppen bilden lassen, die mindestens 1/2 ergeben. Behauptungen für alle n beweist man mit vollständiger Induktion: Anfang prüfen, dann von n auf n + 1 schliessen.
? Wann hat eine unendliche geometrische Reihe einen endlichen Wert, und welchen?|Wenn der Betrag von q kleiner als 1 ist: s = a₁ / (1 − q).
? Wie prüfst du, ob 3, 6, 12, 24 arithmetisch oder geometrisch ist?|Quotienten bilden: immer 2, also geometrisch mit q = 2.
? Berechne 1 + 2 + … + 100.|100 · 101 / 2 = 5050
? Grenzwert von (5x³ + 1) / (2x³ − x) für x → ∞?|5/2, denn Zähler- und Nennergrad sind gleich.
? Warum ist 0.999… = 1?|Geometrische Reihe: 0.9 / (1 − 0.1) = 1.
? Welche zwei Schritte hat die vollständige Induktion?|Verankerung für das erste n, dann Schritt von n auf n + 1 unter Annahme, dass es für n stimmt.
? Was tust du beim Ausdruck 0/0?|Faktorisieren und kürzen, erst dann einsetzen. An der Uni auch de l'Hospital.
! Schreib bei Textaufgaben die ersten drei Glieder auf, bevor du eine Formel wählst. Die häufigste Falle ist, ob man bei n = 0 oder n = 1 beginnt.

# Ableiten|Die Ableitung misst, wie schnell sich etwas gerade ändert. Geometrisch ist sie die Steigung der Tangente.|Ableitung;Differenzenquotient;Tangente;Kettenregel;Ableitung Sinus;Grenzwert;Stetigkeit
- Die Idee|Die mittlere Änderungsrate (f(x + h) − f(x)) / h ist die Steigung der Sekante. Lässt man h gegen null gehen, wird daraus die momentane Änderungsrate f'(x), die Steigung der Tangente. Beispiel x²: ((x + h)² − x²) / h = 2x + h, also f'(x) = 2x. Diese Herleitung wird an der Matura gern gefragt.
- Grundregeln|Potenzregel: (xⁿ)' = n · xⁿ⁻¹, auch für negative und gebrochene n. Faktoren bleiben stehen, Summen leitet man einzeln ab, Konstanten fallen weg. Schreib Brüche und Wurzeln zuerst als Potenz: 1/x² = x⁻², Ableitung −2x⁻³. √x = x^(1/2), Ableitung 1 / (2√x).
- Produkt-, Quotienten- und Kettenregel|(u · v)' = u'v + uv'. (u / v)' = (u'v − uv') / v². Kette: (f(g(x)))' = f'(g(x)) · g'(x), also äussere Ableitung mal innere Ableitung. Beispiel: (sin(3x²))' = cos(3x²) · 6x.
- Wichtige Ableitungen|(eˣ)' = eˣ, (ln x)' = 1/x, (sin x)' = cos x, (cos x)' = −sin x, (aˣ)' = aˣ · ln a.
- Tangente und Normale|Tangente an der Stelle a: y = f'(a) · (x − a) + f(a). Die Normale steht senkrecht dazu und hat die Steigung −1 / f'(a). Den Winkel zur x-Achse gibt tan α = f'(a).
* Bedeutung in der Physik: Ort ableiten gibt Geschwindigkeit, Geschwindigkeit ableiten gibt Beschleunigung.
* An einem Knick gibt es keine Ableitung, zum Beispiel beim Betrag von x bei 0. Stetig allein genügt also nicht.
+ Leite f(x) = x² · e^(−2x) ab und vereinfache.|Produkt- und Kettenregel: f'(x) = 2x · e^(−2x) + x² · (−2) · e^(−2x) = 2x(1 − x) · e^(−2x). Ausgeklammert siehst du die Nullstellen 0 und 1 sofort.
+ Welche Tangente an f(x) = x² geht durch den Punkt P(1 / −3)?|Berührstelle a: y = 2a(x − a) + a² = 2ax − a². P einsetzen: −3 = 2a − a², also a² − 2a − 3 = 0 und a = 3 oder a = −1. Tangenten: y = 6x − 9 und y = −2x − 1.
~ Die Ableitung ist die beste lineare Näherung: f(x + h) ≈ f(x) + f'(x) · h. So schätzt man √4.1 ≈ 2 + 0.1/4 = 2.025, der genaue Wert ist 2.0248. Setzt man dieses Verfahren mit höheren Ableitungen fort, entsteht die Taylor-Reihe, etwa eˣ = 1 + x + x²/2! + x³/3! + …
? Wie ist f'(x) als Grenzwert definiert?|Grenzwert von (f(x + h) − f(x)) / h für h → 0
? Ableitung von 1/x³?|x⁻³ ableiten: −3x⁻⁴ = −3/x⁴
? Leite (2x + 1)⁵ ab.|5(2x + 1)⁴ · 2 = 10(2x + 1)⁴
? Leite x · ln x ab.|ln x + 1
? Gleichung der Tangente an f bei x = a?|y = f'(a) · (x − a) + f(a)
? Wie heisst die Quotientenregel?|(u / v)' = (u'v − uv') / v²
? Ableitung von e^(x²)?|2x · e^(x²)
? Nenne eine Funktion, die bei 0 stetig, aber nicht ableitbar ist.|Der Betrag von x. Links ist die Steigung −1, rechts +1.
? Was gibt die Ableitung von V(t), wenn V das Wasservolumen in einem Becken ist?|Die momentane Zuflussrate, zum Beispiel in Litern pro Minute.
! Sag beim Ableiten laut: «Was ist aussen, was ist innen?» Die vergessene innere Ableitung ist der häufigste Fehler überhaupt.

# Kurvendiskussion und Extremwertaufgaben|Mit Ableitungen findest du Hochpunkte, Tiefpunkte und Wendepunkte, und damit das beste Ergebnis unter gegebenen Bedingungen.|Kurvendiskussion;Extremwertaufgabe;Wendepunkt;Monotonie;Nullstelle;Asymptote;Newton-Verfahren;Symmetrie Funktion
- Was welche Ableitung verrät|f' > 0: Der Graph steigt. f' < 0: Er fällt. f'' > 0: Linkskurve, der Graph ist wie eine Schale gewölbt. f'' < 0: Rechtskurve. Lies bei Aufgaben genau, ob der Graph von f oder der von f' abgebildet ist.
- Extrempunkte|Notwendig ist f'(x) = 0. Hinreichend ist zusätzlich f''(x) > 0 für ein Minimum oder f''(x) < 0 für ein Maximum. Ist auch f'' = 0, prüfst du, ob f' das Vorzeichen wechselt. Bei x³ tut sie das bei 0 nicht, dort liegt ein Sattelpunkt.
- Wendepunkte|Notwendig ist f''(x) = 0, hinreichend f'''(x) ≠ 0 oder ein Vorzeichenwechsel von f''. Im Wendepunkt ist die Steigung am grössten oder am kleinsten. In Sachaufgaben heisst das: stärkste Zunahme oder stärkste Abnahme.
- Reihenfolge der Kurvendiskussion|Definitionsmenge, Symmetrie, Nullstellen und y-Achsenabschnitt, Verhalten am Rand und Asymptoten, Extrempunkte, Wendepunkte, Skizze. Berechne immer auch die y-Werte, und zwar mit f, nicht mit f'.
- Extremwertaufgaben in fünf Schritten|Skizze mit Bezeichnungen. Zielgrösse als Formel. Nebenbedingung suchen und damit auf eine einzige Variable reduzieren. Ableiten und null setzen. Definitionsbereich und Ränder prüfen, dann in einem Satz antworten.
* Senkrechte Asymptote: Nenner null, Zähler nicht null. Beide null: Kürzen, dann ist es oft nur ein Loch.
* Beim ganzen Intervall auch die Randwerte vergleichen: Das absolute Maximum kann am Rand liegen.
+ Untersuche f(x) = x³ − 3x² auf Extrem- und Wendepunkte.|f' = 3x² − 6x = 3x(x − 2), also x = 0 und x = 2. f'' = 6x − 6: f''(0) = −6, Hochpunkt (0 / 0). f''(2) = 6, Tiefpunkt (2 / −4). f'' = 0 bei x = 1, Wendepunkt (1 / −2).
+ Aus einem quadratischen Karton von 30 cm Seitenlänge schneidest du an jeder Ecke ein Quadrat weg und faltest eine offene Schachtel. Wann ist das Volumen maximal?|V(x) = x(30 − 2x)² mit 0 < x < 15. V' = (30 − 2x)² − 4x(30 − 2x) = (30 − 2x)(30 − 6x) = 0, also x = 5 (x = 15 gibt null Volumen). V(5) = 5 · 20² = 2000 cm³.
+ Eine Funktion dritten Grades hat im Ursprung einen Wendepunkt und bei x = 1 einen Hochpunkt mit y = 2. Bestimme sie.|Wendepunkt im Ursprung: f(x) = ax³ + cx. f(1) = a + c = 2 und f'(1) = 3a + c = 0. Also a = −1, c = 3: f(x) = −x³ + 3x.
~ Bei Funktionenscharen f_k liegen alle Hochpunkte oft auf einer Ortskurve: Koordinaten in Abhängigkeit von k ausrechnen, die x-Gleichung nach k auflösen und in y einsetzen. Lässt sich f' = 0 nicht auflösen, hilft das Newton-Verfahren: x neu = x − f(x) / f'(x). Es verdoppelt pro Schritt ungefähr die Zahl der richtigen Stellen, kann aber bei schlechtem Start wegspringen.
? Notwendige und hinreichende Bedingung für einen Hochpunkt?|f'(x) = 0 und f''(x) < 0, oder f' wechselt von plus zu minus.
? Was ist ein Sattelpunkt?|Ein Wendepunkt mit waagrechter Tangente: f' = 0, aber f' wechselt das Vorzeichen nicht.
? Was bedeutet ein Wendepunkt in einer Wachstumsaufgabe?|Zeitpunkt der stärksten Zunahme oder Abnahme.
? Woran erkennst du im Graphen von f', wo f ein Minimum hat?|f' schneidet die x-Achse von minus nach plus.
? Welche fünf Schritte hat eine Extremwertaufgabe?|Skizze, Zielfunktion, Nebenbedingung einsetzen, ableiten und null setzen, Ränder prüfen und antworten.
? f'' ist überall positiv. Wie sieht der Graph aus?|Durchgehend Linkskurve, nach oben offen, höchstens ein Tiefpunkt.
? Mit welcher Funktion berechnest du den y-Wert des Extrempunkts?|Mit f selber, nicht mit f'.
? Wie viele Extremstellen hat eine Funktion dritten Grades höchstens?|Zwei, denn f' ist quadratisch.
! Mach eine Vorzeichentabelle für f'. Damit siehst du Steigen, Fallen und Art der Extrempunkte auf einen Blick, auch wenn f'' mühsam ist.

# Integralrechnung|Das Integral addiert unendlich viele kleine Beiträge: Flächen, Volumen, Wege aus Geschwindigkeiten.|Integral;Hauptsatz der Differential- und Integralrechnung;Partielle Integration;Rotationskörper;Volumen;Differentialgleichung
- Zwei Bedeutungen, ein Satz|Eine Stammfunktion F erfüllt F' = f. Das bestimmte Integral von a bis b ist der Grenzwert von Rechteckssummen, also eine Fläche mit Vorzeichen. Der Hauptsatz verbindet beides: Das Integral von a bis b über f ist F(b) − F(a).
- Stammfunktionen|xⁿ wird zu xⁿ⁺¹ / (n + 1), ausser bei n = −1: 1/x wird zu ln vom Betrag von x. eˣ bleibt eˣ, cos x wird sin x, sin x wird −cos x. Ist innen linear, teilst du durch die innere Ableitung: e^(3x) wird zu e^(3x) / 3. Beim unbestimmten Integral gehört + C dazu.
- Flächen|Flächen unter der x-Achse zählen negativ. Für den Flächeninhalt suchst du zuerst die Nullstellen, integrierst stückweise und addierst die Beträge. Zwischen zwei Kurven: Schnittpunkte berechnen, dann «obere minus untere» integrieren. Die x-Achse spielt dabei keine Rolle mehr.
- Rotationskörper|Dreht sich der Graph um die x-Achse, ist jeder Schnitt ein Kreis mit Radius f(x). Volumen: V = π · Integral von a bis b über f(x)². Nicht vergessen: zuerst quadrieren, dann integrieren. Das Quadrat der Differenz ist nicht die Differenz der Quadrate.
- Bedeutung in Anwendungen|Das Integral einer Rate ergibt die gesamte Änderung: Geschwindigkeit integriert gibt den Weg, Leistung integriert die Energie, Zufluss integriert die Wassermenge. Der Mittelwert einer Funktion ist Integral geteilt durch Intervalllänge.
* Probe jeder Stammfunktion: ableiten. Kommt f heraus, stimmt sie.
* Partielle Integration: Integral von u' · v = u · v − Integral von u · v'. Wähle v so, dass es beim Ableiten einfacher wird.
+ Welche Fläche schliessen f(x) = x² und g(x) = x + 2 ein?|Schnitt: x² − x − 2 = 0, also x = −1 und x = 2. Integral über x + 2 − x²: Stammfunktion x²/2 + 2x − x³/3. Bei 2: 2 + 4 − 8/3 = 10/3. Bei −1: 1/2 − 2 + 1/3 = −7/6. Fläche = 10/3 + 7/6 = 4.5.
+ Berechne das Integral von x · eˣ von 0 bis 1.|Partiell mit v = x und u' = eˣ: x · eˣ − eˣ. Bei 1: e − e = 0. Bei 0: 0 − 1 = −1. Ergebnis: 1.
+ Zeige mit einem Rotationsintegral die Kugelformel.|Halbkreis f(x) = √(r² − x²). V = π · Integral von −r bis r über (r² − x²) = π · (2r³ − 2r³/3) = 4/3 · π · r³.
~ Uneigentliche Integrale reichen bis unendlich und können trotzdem endlich sein: Das Integral von 1 bis ∞ über 1/x² ist 1, das über 1/x dagegen unendlich. Dreht man 1/x für x ≥ 1 um die Achse, entsteht Gabriels Horn mit endlichem Volumen π und unendlicher Oberfläche. Manche Funktionen haben keine Stammfunktion aus bekannten Funktionen, zum Beispiel e^(−x²). Darum gibt es für die Normalverteilung Tabellen.
? Wie lautet der Hauptsatz?|Das Integral von a bis b über f ist F(b) − F(a), wobei F' = f gilt.
? Stammfunktion von 1/x?|ln vom Betrag von x, plus C
? Warum kann ein Integral 0 sein, obwohl eine Fläche da ist?|Teile unter der x-Achse zählen negativ und heben die positiven auf.
? Fläche zwischen zwei Kurven?|Schnittpunkte suchen, dann obere minus untere Funktion integrieren.
? Volumen bei Rotation um die x-Achse?|V = π mal Integral über f(x)²
? Stammfunktion von cos(2x)?|sin(2x) / 2 + C
? Mittelwert von f auf [a; b]?|1 / (b − a) mal Integral von a bis b
? Wie prüfst du eine Stammfunktion?|Ableiten und mit f vergleichen.
? Integral der Geschwindigkeit über die Zeit?|Zurückgelegte Verschiebung, bei Rückwärtsfahrt mit negativen Anteilen.
! Skizziere bei Flächenaufgaben immer. Ohne Skizze übersieht man leicht einen Vorzeichenwechsel in der Mitte.

# Vektorgeometrie|Punkte, Geraden und Ebenen im Raum lassen sich mit Vektoren berechnen, ganz ohne räumliches Vorstellungstalent.|Vektor;Skalarprodukt;Vektorprodukt;Betrag eines Vektors;Winkel zwischen Vektoren;Lagebeziehung von Geraden;Ebenengleichung;Hessesche Normalform;Lineare Abhängigkeit;Kreisgleichung;Determinante;Gleichungssystem
- Grundlagen|Der Vektor von A nach B ist «Spitze minus Fuss»: b − a. Seine Länge ist die Wurzel aus der Summe der Quadrate. Ein Einheitsvektor entsteht, wenn man durch die Länge teilt. Der Mittelpunkt einer Strecke ist ½(a + b), der Schwerpunkt eines Dreiecks ⅓(a + b + c).
- Skalarprodukt|a · b = a₁b₁ + a₂b₂ + a₃b₃ ergibt eine Zahl, und zwar Länge mal Länge mal Kosinus des Zwischenwinkels. Ist es null, stehen die Vektoren senkrecht. Damit berechnest du Winkel und prüfst rechte Winkel.
- Vektorprodukt|a × b ergibt einen Vektor, der auf beiden senkrecht steht. Seine Länge ist die Fläche des aufgespannten Parallelogramms, die Hälfte davon die Dreiecksfläche. Es ist der schnellste Weg zum Normalenvektor einer Ebene.
- Geraden|Parameterform: r = a + t · v, also Stützpunkt plus Vielfaches der Richtung. Zwei Geraden im Raum sind identisch, parallel, schneidend oder windschief. Prüfe zuerst die Richtungen: Sind sie Vielfache voneinander? Wenn nicht, setzt du gleich. Geht das Gleichungssystem auf, schneiden sie sich, sonst sind sie windschief.
- Ebenen|Koordinatenform: ax + by + cz + d = 0. Die Zahlen a, b, c sind direkt der Normalenvektor. Von drei Punkten kommst du so dahin: zwei Richtungsvektoren, Vektorprodukt, einen Punkt für d einsetzen. Winkel zwischen Ebenen sind Winkel zwischen Normalen, der Winkel zwischen Gerade und Ebene braucht den Sinus.
- Abstände|Punkt zu Ebene mit der Hesseschen Normalform: Betrag von (ax₀ + by₀ + cz₀ + d) geteilt durch die Länge des Normalenvektors. Punkt zu Gerade: Betrag von (AP × v) geteilt durch Betrag von v. Den Fusspunkt findest du mit einer Hilfsgeraden in Normalenrichtung.
* cos φ = (a · b) / (Betrag von a · Betrag von b)
* Kugel mit Mittelpunkt M(u / v / w): (x − u)² + (y − v)² + (z − w)² = r²
+ Bestimme die Ebene durch A(1 / 0 / 0), B(0 / 2 / 0), C(0 / 0 / 3).|AB = (−1 / 2 / 0), AC = (−1 / 0 / 3). AB × AC = (6 / 3 / 2). Punkt A einsetzen: 6x + 3y + 2z − 6 = 0. Probe mit B: 6 − 6 = 0 und mit C: 6 − 6 = 0.
+ Wie weit ist P(4 / 1 / 3) von der Ebene 2x − y + 2z − 4 = 0 entfernt?|Einsetzen: 8 − 1 + 6 − 4 = 9. Länge des Normalenvektors: √(4 + 1 + 4) = 3. Abstand 3.
+ Schneiden sich g: (1 / 2 / 0) + t(1 / 1 / 1) und h: (3 / 1 / 2) + s(0 / 3 / 0)?|Gleichsetzen: 1 + t = 3, also t = 2. z: 2 = 2 stimmt. y: 2 + 2 = 1 + 3s, also s = 1. Schnittpunkt (3 / 4 / 2).
~ Das Spatprodukt (a × b) · c gibt das Volumen des aufgespannten Spats, ein Sechstel davon das Tetraedervolumen. Es ist gleich der Determinante der drei Vektoren. Ist es null, liegen die drei in einer Ebene, sie sind linear abhängig. Lineare Algebra arbeitet mit denselben Ideen in beliebig vielen Dimensionen, so vergleichen Suchmaschinen und Sprachmodelle Texte über Winkel zwischen Vektoren.
? Wie prüfst du, ob zwei Vektoren senkrecht stehen?|Skalarprodukt gleich null
? Was ergibt das Vektorprodukt geometrisch?|Einen Vektor senkrecht auf beiden, Länge = Fläche des Parallelogramms.
? Wo liest du den Normalenvektor von 3x − 2z + 5 = 0 ab?|n = (3 / 0 / −2)
? Wann heissen zwei Geraden windschief?|Wenn sie weder parallel sind noch einen Schnittpunkt haben. Das gibt es nur im Raum.
? Wie rechnest du den Winkel zwischen Gerade und Ebene?|Mit dem Sinus: sin φ = Betrag von (v · n) geteilt durch das Produkt der Längen.
? Fläche des Dreiecks ABC im Raum?|½ mal Betrag von AB × AC
? Abstand eines Punkts von einer Ebene?|Punkt in die Koordinatenform einsetzen, Betrag nehmen, durch die Länge von n teilen.
? Mittelpunkt und Radius von x² + y² + z² − 4x + 2z = 4?|Ergänzen: (x − 2)² + y² + (z + 1)² = 9. M(2 / 0 / −1), r = 3.
? Wie findest du den Durchstosspunkt einer Geraden durch eine Ebene?|Geradenkoordinaten in die Ebenengleichung einsetzen, nach t auflösen, t zurück in die Gerade.
! Kontrolliere jedes Vektorprodukt mit zwei schnellen Skalarprodukten: Beide müssen null ergeben.

# Kombinatorik und Wahrscheinlichkeit|Geschicktes Zählen und Bäume bringen Ordnung in den Zufall.|Kombinatorik;Wahrscheinlichkeit;Baumdiagramm;Ziehen mit Zurücklegen;Bedingte Wahrscheinlichkeit;Satz von Bayes;Laplace-Experiment;Pascalsches Dreieck;Mengen
- Zwei Fragen entscheiden|Spielt die Reihenfolge eine Rolle? Darf sich etwas wiederholen? Mit Reihenfolge und Wiederholung: nᵏ. Mit Reihenfolge ohne Wiederholung: n · (n − 1) · … mit k Faktoren. Alle n anordnen: n!. Ohne Reihenfolge ohne Wiederholung: «n tief k» = n! / (k! · (n − k)!).
- Laplace|Sind alle Ergebnisse gleich wahrscheinlich, gilt P = günstige durch mögliche. Wichtig ist, dass du Zähler und Nenner gleich zählst, beide mit oder beide ohne Reihenfolge.
- Baumdiagramm|Entlang eines Pfads multiplizieren, verschiedene Pfade addieren. «Mindestens einmal» rechnest du fast immer über das Gegenereignis: 1 − P(kein Mal).
- Bedingte Wahrscheinlichkeit|P(A unter der Bedingung B) = P(A und B) / P(B). Zwei Ereignisse sind unabhängig, wenn die Bedingung nichts ändert, also wenn P(A und B) = P(A) · P(B). Verwechsle nie P(A unter B) mit P(B unter A).
- Vierfeldertafel und Bayes|Nimm bei Tests 10 000 erfundene Personen und fülle die Tafel mit ganzen Zahlen. So siehst du sofort, wie viele positive Tests wirklich von Kranken stammen. Bayes ist genau diese Rechnung als Formel.
- Erwartungswert|Jeden Wert mal seine Wahrscheinlichkeit nehmen und addieren. Ein Spiel ist fair, wenn der Erwartungswert des Gewinns null ist.
* 42 tief 6 = 5 245 786. So viele Tipps gibt es im Schweizer Lotto schon ohne die Glückszahl.
* Gegenereignis: P(mindestens eins) = 1 − (1 − p)ⁿ
+ Eine Krankheit hat 1 % der Leute. Der Test erkennt 95 % der Kranken und ist bei 5 % der Gesunden falsch positiv. Du bist positiv. Wie wahrscheinlich bist du krank?|Von 10 000 sind 100 krank, davon 95 positiv. Von 9900 Gesunden sind 495 positiv. Also 95 / 590 ≈ 16 %. Die seltene Krankheit macht falsche Treffer häufiger als echte.
+ Wie oft musst du würfeln, damit du mit mindestens 99 % eine Sechs hast?|1 − (5/6)ⁿ ≥ 0.99, also (5/6)ⁿ ≤ 0.01 und n ≥ ln 0.01 / ln(5/6) ≈ 25.3. Du brauchst 26 Würfe.
+ Aus 5 Mädchen und 4 Jungen wird ein Dreierteam gelost. Wie wahrscheinlich sind genau zwei Mädchen dabei?|(5 tief 2 · 4 tief 1) / (9 tief 3) = 10 · 4 / 84 = 10/21 ≈ 47.6 %
~ Intuition täuscht hier besonders oft. Beim Geburtstagsproblem reichen 23 Personen für über 50 % Trefferchance, weil es 253 Paare gibt. Beim Ziegenproblem verdoppelt Wechseln die Chance von 1/3 auf 2/3. Beide Male hilft es, sauber alle Fälle aufzuschreiben. Kolmogorow gründete 1933 die ganze Theorie auf drei Axiome: Wahrscheinlichkeiten sind nicht negativ, das sichere Ereignis hat 1, und bei unvereinbaren Ereignissen addiert man.
? Welche zwei Fragen stellst du bei jeder Zählaufgabe?|Zählt die Reihenfolge? Darf sich etwas wiederholen?
? Wie viele Möglichkeiten gibt es, 7 Bücher ins Regal zu stellen?|7! = 5040
? Wie rechnest du «mindestens einmal»?|1 minus Wahrscheinlichkeit für «kein Mal»
? Definition der bedingten Wahrscheinlichkeit?|P(A unter B) = P(A und B) / P(B)
? Wann sind A und B unabhängig?|Wenn P(A und B) = P(A) · P(B)
? Berechne 8 tief 2.|8 · 7 / 2 = 28
? Warum sind bei seltenen Krankheiten viele positive Tests falsch?|Die vielen Gesunden erzeugen auch bei kleiner Fehlerrate mehr falsche Treffer, als es echte Kranke gibt.
? Wann ist ein Glücksspiel fair?|Wenn der Erwartungswert von Gewinn minus Einsatz null ist.
? Wie viele verschiedene Wörter entstehen aus ANNA?|4! / (2! · 2!) = 6
! Rechne bei bedingten Wahrscheinlichkeiten mit 1000 oder 10 000 Personen statt mit Prozenten. Das Bild im Kopf wird klarer und der Fehler seltener.

# Binomial- und Normalverteilung, Statistik|Wie stark schwankt der Zufall, und ab wann ist ein Ergebnis kein Zufall mehr?|Binomialverteilung;Normalverteilung;Hypothesentest;Mittelwert;Median;Varianz;Regression;Relative Häufigkeit
- Binomialverteilung|Sie passt, wenn ein Versuch n-mal unabhängig wiederholt wird und jedes Mal nur Treffer oder Niete mit gleichem p möglich ist. P(X = k) = (n tief k) · pᵏ · (1 − p)ⁿ⁻ᵏ. Der Binomialkoeffizient zählt, an welchen Stellen die k Treffer stehen können.
- Kennzahlen|Erwartungswert μ = n · p, Standardabweichung σ = √(n · p · (1 − p)). Bei 100 Münzwürfen ist μ = 50 und σ = 5. Werte zwischen 40 und 60 sind also völlig normal.
- Normalverteilung|Viele kleine unabhängige Einflüsse ergeben zusammen eine Glockenkurve. Innerhalb von 1σ liegen rund 68 %, von 2σ rund 95 %, von 3σ rund 99.7 %. Jeder Wert lässt sich standardisieren: z = (x − μ) / σ sagt, wie viele Standardabweichungen er vom Mittelwert weg ist.
- Lage und Streuung|Der Mittelwert reagiert stark auf Ausreisser, der Median kaum. Bei Löhnen ist darum der Median ehrlicher. Die Varianz ist der Mittelwert der quadrierten Abweichungen, die Standardabweichung ihre Wurzel.
- Hypothesentest|Die Nullhypothese H₀ nimmt an, dass nichts Besonderes los ist. Man legt vor dem Versuch das Signifikanzniveau fest, meist 5 %, und bestimmt die Werte, die unter H₀ so unwahrscheinlich sind, dass man sie verwirft. Fehler 1. Art: H₀ verworfen, obwohl sie stimmt. Fehler 2. Art: H₀ beibehalten, obwohl sie falsch ist.
- Zusammenhang|Der Korrelationskoeffizient r liegt zwischen −1 und 1 und misst, wie gut Punkte auf einer Geraden liegen. Er sagt nichts über Ursache und Wirkung. Glaceverkauf und Sonnenbrand hängen zusammen, weil beide von der Sonne kommen.
* Faustregel: Ist σ > 3, darf man die Binomial- durch die Normalverteilung annähern.
* «Nicht signifikant» heisst nicht «bewiesen, dass kein Effekt da ist».
+ Eine Prüfung hat 10 Fragen mit je 4 Antworten. Wie wahrscheinlich hat man durch Raten genau 5 richtig?|n = 10, p = 0.25: 252 · 0.25⁵ · 0.75⁵ ≈ 0.058, also rund 5.8 %.
+ Jemand behauptet, eine Münze sei fair. In 100 Würfen kommt 62-mal Kopf. Was sagst du auf dem 5-%-Niveau?|μ = 50, σ = 5. z = (62 − 50) / 5 = 2.4. Das liegt ausserhalb von 1.96 Standardabweichungen, also verwirft man H₀. Die Münze ist vermutlich nicht fair, sicher ist es nicht.
+ Körpergrössen sind normalverteilt mit μ = 165 cm und σ = 6 cm. Wie viele Prozent sind grösser als 177 cm?|177 = μ + 2σ. Ausserhalb von 2σ liegen rund 5 %, auf einer Seite die Hälfte: etwa 2.5 % (genauer 2.3 %).
~ Der zentrale Grenzwertsatz erklärt, warum die Glockenkurve überall auftaucht: Die Summe vieler unabhängiger Zufallsgrössen ist annähernd normalverteilt, egal wie die einzelnen verteilt sind. Die Streuung eines Mittelwerts sinkt mit 1/√n. Für halb so grosse Unsicherheit braucht man also viermal so viele Daten. Testet man zwanzig Hypothesen auf dem 5-%-Niveau, ist im Schnitt eine zufällig signifikant. Dieses Mehrfachtesten steckt hinter vielen falschen Schlagzeilen.
? Drei Bedingungen für die Binomialverteilung?|Feste Anzahl Versuche, nur Treffer oder Niete, gleiches p und Unabhängigkeit.
? μ und σ bei n = 400 und p = 0.1?|μ = 40, σ = √36 = 6
? Wie viel Prozent liegen bei der Normalverteilung innerhalb von 2σ?|Rund 95 %
? Was ist ein Fehler 1. Art?|Die Nullhypothese wird verworfen, obwohl sie stimmt.
? Wann ist der Median besser als der Mittelwert?|Bei Ausreissern oder schiefen Verteilungen, zum Beispiel bei Löhnen.
? Was bedeutet z = −1.5?|Der Wert liegt 1.5 Standardabweichungen unter dem Mittelwert.
? r = 0.9 zwischen A und B. Was folgt daraus nicht?|Dass A die Ursache von B ist.
? Du willst die Unsicherheit eines Mittelwerts halbieren. Wie viele Daten brauchst du?|Viermal so viele, denn sie sinkt mit 1/√n.
! Schreib bei jeder Aufgabe zuerst X = «Anzahl …», dann n, p und die gesuchte Ungleichung hin. «Höchstens 3» und «weniger als 3» sind nicht dasselbe.

# Komplexe Zahlen und Differentialgleichungen|Zwei Themen aus dem Schwerpunktfach, die zeigen, wohin die Reise geht.|Komplexe Zahlen;Differentialgleichung;Eulersche Zahl;Matrix;Taylor-Reihe
- Die imaginäre Einheit|i² = −1. Eine komplexe Zahl z = a + bi hat Realteil a und Imaginärteil b und ist ein Punkt in der Ebene. Addiert wird wie bei Vektoren, multipliziert wie mit Klammern, wobei i² durch −1 ersetzt wird. Geteilt wird, indem man mit der konjugierten Zahl a − bi erweitert.
- Polarform|z = r · (cos φ + i · sin φ) = r · e^(iφ) mit r = √(a² + b²). Beim Multiplizieren werden die Beträge multipliziert und die Winkel addiert. Multiplikation mit i ist also eine Drehung um 90°.
- Wurzeln|zⁿ = w hat genau n Lösungen. Sie liegen gleichmässig verteilt auf einem Kreis und bilden ein regelmässiges n-Eck. Darum hat z³ = 1 neben 1 auch zwei komplexe Lösungen.
- Differentialgleichungen|Gesucht ist hier keine Zahl, sondern eine Funktion, die eine Gleichung mit ihrer Ableitung erfüllt. y' = k · y beschreibt Wachstum proportional zum Bestand und hat die Lösungen y = C · e^(kt). Die Konstante C bestimmst du aus dem Anfangswert.
- Trennen der Variablen|Schreib y' als dy/dx, bring alle y auf die eine und alle x auf die andere Seite und integriere beide. Beispiel: dy/dx = x · y wird dy/y = x dx, also ln y = x²/2 + c und y = C · e^(x²/2).
* Newtonsche Abkühlung: T' = −k · (T − T_U). Lösung: T(t) = T_U + (T₀ − T_U) · e^(−kt)
* y'' = −ω² · y beschreibt jede harmonische Schwingung: y = A · sin(ωt + φ)
+ Berechne (3 + 2i) / (1 − i).|Mit 1 + i erweitern: (3 + 2i)(1 + i) / 2 = (3 + 3i + 2i − 2) / 2 = (1 + 5i) / 2 = 0.5 + 2.5i.
+ Kaffee mit 90 °C steht in einem Raum von 20 °C und hat nach 10 Minuten 60 °C. Wann hat er 40 °C?|T = 20 + 70 · e^(−kt). 40 = 70 · e^(−10k), also k = ln(1.75) / 10 ≈ 0.056. 20 = 70 · e^(−kt), also t = ln(3.5) / 0.056 ≈ 22.4 Minuten.
~ Eulers Identität e^(iπ) + 1 = 0 verbindet die fünf wichtigsten Zahlen der Mathematik. Fast jedes Naturgesetz ist eine Differentialgleichung: Newtons F = m · a, die Maxwell-Gleichungen, die Schrödingergleichung. Nur wenige lassen sich exakt lösen. Den Rest berechnen Computer in kleinen Schritten, im einfachsten Fall mit dem Euler-Verfahren: neuer Wert = alter Wert + Schrittweite · Ableitung.
? Was ist i⁷?|i⁴ = 1, also i⁷ = i³ = −i
? Wie teilst du durch eine komplexe Zahl?|Mit der konjugierten Zahl des Nenners erweitern.
? Was bewirkt die Multiplikation mit e^(iφ)?|Eine Drehung um den Winkel φ um den Ursprung.
? Allgemeine Lösung von y' = k · y?|y = C · e^(kt)
? Betrag von 3 − 4i?|√(9 + 16) = 5
? Wie viele Lösungen hat z⁵ = 32 in den komplexen Zahlen?|Fünf. Sie bilden ein regelmässiges Fünfeck mit Radius 2.
? Idee der Trennung der Variablen?|Alle y mit dy auf eine Seite, alle x mit dx auf die andere, dann beide Seiten integrieren.
! Zeichne komplexe Zahlen immer in die Ebene. Vieles, was gerechnet kompliziert ist, wird als Drehung offensichtlich.
` };
