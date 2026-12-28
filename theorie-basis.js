// Grundlagen fürs 1. Gymijahr, stehen bei jedem Fach zuvorderst. Aufbau der Zeilen wie in theorie-mathe.js beschrieben
window.BASIS = {
mathe: String.raw`
# Terme, Brüche und Gleichungen|Fast jeder Fehler in höheren Klassen ist in Wahrheit ein Rechenfehler von hier. Wer das sicher kann, gewinnt überall Zeit.|Term;Binomische Formeln;Faktorisieren;Bruch;Bruchgleichung;Gleichung;Ungleichung;Klammern auflösen;Betrag;Variable
- Klammern|Ausmultiplizieren heisst: jeder Summand mal jeder Summand. (x + 3)(x − 5) = x² − 5x + 3x − 15 = x² − 2x − 15. Steht ein Minus vor der Klammer, wechselt jedes Vorzeichen darin.
- Binomische Formeln|(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b². Das mittlere Glied 2ab ist die häufigste vergessene Stelle.
- Faktorisieren|Der Rückweg: zuerst gemeinsame Faktoren ausklammern, dann binomische Formel suchen, dann zwei Zahlen mit passendem Produkt und passender Summe. 2x² − 18 = 2(x² − 9) = 2(x − 3)(x + 3).
- Bruchterme|Kürzen darfst du nur Faktoren, nie Summanden. Darum zuerst faktorisieren: (x² − 4) / (x + 2) = (x − 2)(x + 2) / (x + 2) = x − 2, für x ≠ −2. Addieren geht nur mit gleichem Nenner.
- Gleichungen|Auf beiden Seiten dasselbe tun. Reihenfolge: Klammern auflösen, Brüche mit dem Hauptnenner wegmultiplizieren, x auf eine Seite, durch den Faktor teilen, Probe machen. Bei Bruchgleichungen zuerst notieren, welche Zahlen den Nenner null machen.
* Bei Ungleichungen dreht sich das Zeichen, wenn du mit einer negativen Zahl multiplizierst oder durch sie teilst.
* Ein Produkt ist genau dann null, wenn mindestens ein Faktor null ist.
+ Vereinfache (x² − 6x + 9) / (x² − 9).|Zähler: (x − 3)². Nenner: (x − 3)(x + 3). Gekürzt: (x − 3) / (x + 3), mit x ≠ 3 und x ≠ −3.
+ Löse 3 / (x − 1) = 2 / x.|Verboten sind 1 und 0. Über Kreuz: 3x = 2(x − 1) = 2x − 2, also x = −2. Probe: 3 / (−3) = −1 und 2 / (−2) = −1.
+ Löse 5 − 2x > 11.|−2x > 6, geteilt durch −2 mit gedrehtem Zeichen: x < −3.
~ Ein Term mit mehreren Buchstaben lässt sich oft durch geschicktes Umordnen faktorisieren: ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y). Den Betrag deutest du am besten als Abstand: «Betrag von x − 4 ist kleiner als 3» heisst, x liegt weniger als 3 von 4 entfernt, also 1 < x < 7. Wer so denkt, braucht keine Fallunterscheidung.
? (a − b)² ausgeschrieben?|a² − 2ab + b²
? Faktorisiere x² − 49.|(x − 7)(x + 7)
? Darf man in (x + 3) / 3 die 3 kürzen?|Nein, im Zähler steht eine Summe. Man kürzt nur Faktoren.
? Wann dreht sich das Ungleichheitszeichen?|Beim Multiplizieren oder Teilen mit einer negativen Zahl
? Faktorisiere x² + 7x + 10.|(x + 2)(x + 5)
? Was notierst du bei Bruchgleichungen zuerst?|Die Zahlen, die einen Nenner null machen
? Was bedeutet x · (x − 5) = 0?|x = 0 oder x = 5
! Schreib pro Zeile nur einen Schritt. Das kostet zehn Sekunden und spart die Suche nach dem Vorzeichenfehler.

# Lineare Funktionen und Gleichungssysteme|Alles, was gleichmässig wächst, ist eine Gerade. Wo sich zwei treffen, steckt die Antwort.|Lineare Funktion;Gleichungssystem;Additionsverfahren;Koordinatensystem;Funktion;Dreisatz;Prozent;Textaufgabe
- Die Gerade y = m · x + q|m ist die Steigung: Gehst du 1 nach rechts, gehst du m nach oben. q ist der Schnittpunkt mit der y-Achse. Zeichnen: q auf der y-Achse markieren, dann das Steigungsdreieck anlegen. m = −2/3 heisst 3 nach rechts und 2 nach unten.
- Gleichung finden|Aus zwei Punkten: m = Höhenunterschied durch Breitenunterschied. Danach einen Punkt einsetzen und q ausrechnen. Parallele Geraden haben gleiches m. Senkrechte erfüllen m₁ · m₂ = −1.
- Nullstelle|Setz y = 0 und löse nach x auf. Das ist die Stelle, wo die Gerade die x-Achse trifft.
- Gleichungssysteme|Zwei Unbekannte brauchen zwei Gleichungen. Einsetzen lohnt sich, wenn schon x oder y allein steht. Addieren lohnt sich, wenn du durch Multiplizieren eine Unbekannte zum Verschwinden bringst. Kommt 0 = 5 heraus, sind die Geraden parallel, bei 0 = 0 sind sie gleich.
- Textaufgaben|1. Unbekannte benennen und aufschreiben. 2. Jeden Satz in eine Gleichung übersetzen. 3. Lösen. 4. Prüfen, ob die Antwort zum Text passt, und einen Satz schreiben.
* Proportional ist nur, was durch den Ursprung geht: y = m · x.
* Prozent: neuer Wert = alter Wert · Faktor. Plus 8 % heisst mal 1.08, minus 25 % heisst mal 0.75.
+ Gerade durch A(2 / 1) und B(6 / 9)?|m = 8 / 4 = 2. Einsetzen: 1 = 2 · 2 + q, also q = −3. y = 2x − 3.
+ Abo A kostet 20 Franken plus 0.10 pro Minute, Abo B 5 Franken plus 0.25. Ab wann lohnt sich A?|20 + 0.1x = 5 + 0.25x, also 15 = 0.15x und x = 100. Ab mehr als 100 Minuten ist A günstiger.
+ Löse 3x + 2y = 16 und x − y = 2.|Zweite mal 2: 2x − 2y = 4. Addieren: 5x = 20, x = 4, y = 2. Probe: 12 + 4 = 16.
~ Ein Gleichungssystem ist Geometrie: zwei Geraden, ein Schnittpunkt. Mit drei Unbekannten werden daraus drei Ebenen im Raum. Computer lösen Systeme mit Tausenden Unbekannten nach demselben Additionsverfahren, dort heisst es Gauss-Verfahren. Es steckt in Wettermodellen und in der Statik von Brücken.
? Bedeutung von m und q in y = mx + q?|m ist die Steigung, q der y-Achsenabschnitt.
? Steigung durch (1 / 2) und (4 / 8)?|6 / 3 = 2
? Wann sind zwei Geraden senkrecht?|Wenn m₁ · m₂ = −1
? Was bedeutet 0 = 0 beim Lösen eines Systems?|Unendlich viele Lösungen, beide Gleichungen beschreiben dieselbe Gerade
? Preis steigt um 10 % und sinkt dann um 10 %. Ergebnis?|1.1 · 0.9 = 0.99, also 1 % weniger als am Anfang
? Nullstelle von y = 4x − 12?|x = 3
! Zeichne zu jeder Aufgabe eine schnelle Skizze der Geraden. Falsche Vorzeichen fallen dann sofort auf.

# Geometrie: Pythagoras, Ähnlichkeit und Körper|Wenige Sätze lösen fast alles, wenn du das richtige Dreieck findest.|Satz des Pythagoras;Kathetensatz;Strahlensatz;Ähnlichkeit;Satz des Thales;Dreieck;Viereck;Kreis;Volumen;Prisma Geometrie;Kugel;Umkreis und Inkreis;Winkel
- Winkel|Im Dreieck ergeben sie 180°, im Viereck 360°, im n-Eck (n − 2) · 180°. Scheitelwinkel sind gleich, Stufen- und Wechselwinkel an Parallelen auch. Gleichschenklig heisst: Die Basiswinkel sind gleich.
- Thales und Pythagoras|Liegt C auf dem Halbkreis über AB, ist der Winkel bei C ein rechter. Im rechtwinkligen Dreieck gilt a² + b² = c², c liegt dem rechten Winkel gegenüber. Kathetensatz: a² = c · p. Höhensatz: h² = p · q.
- Ähnlichkeit und Strahlensätze|Stimmen zwei Winkel überein, sind Dreiecke ähnlich: Alle Seiten haben dasselbe Verhältnis k. Flächen wachsen mit k², Volumen mit k³. Verdoppelst du die Kantenlänge, braucht die Schachtel viermal so viel Karton und fasst achtmal so viel.
- Flächen berechnen|Dreieck ½ · g · h, Parallelogramm g · h, Trapez ½ · (a + c) · h, Kreis π · r², Umfang 2 · π · r. Ein Sektor mit Winkel α ist der Bruchteil α / 360° davon.
- Körper|Prisma und Zylinder: Grundfläche mal Höhe. Pyramide und Kegel: ein Drittel davon. Kugel: Volumen 4/3 · π · r³, Oberfläche 4 · π · r².
* Raumdiagonale im Quader: d² = a² + b² + c²
* Im gleichseitigen Dreieck: h = a · √3 / 2 und A = a² · √3 / 4
+ Eine 5 m lange Leiter steht 1.4 m von der Wand entfernt. Wie hoch reicht sie?|h² = 25 − 1.96 = 23.04, also h = 4.8 m.
+ Dein Schatten ist 1.2 m lang, du bist 1.65 m gross. Der Schatten eines Baums misst 8 m. Wie hoch ist er?|Ähnliche Dreiecke: h / 8 = 1.65 / 1.2, also h = 11 m.
+ Ein Kegel und ein Zylinder haben gleichen Radius und gleiche Höhe. Wie oft passt der Kegel hinein?|Dreimal, denn das Kegelvolumen ist genau ein Drittel.
~ Für den Satz des Pythagoras gibt es Hunderte Beweise. Der schönste legt vier gleiche Dreiecke in ein Quadrat mit der Seite a + b. In der Mitte bleibt ein Quadrat c² frei: (a + b)² = 4 · ½ab + c². Ausmultipliziert folgt a² + b² = c². Auf einer Kugel gilt der Satz nicht mehr, dort ist die Winkelsumme im Dreieck grösser als 180°. Vom Nordpol zum Äquator und zurück sind sogar drei rechte Winkel möglich.
? Winkelsumme im Sechseck?|4 · 180° = 720°
? Was sagt der Satz des Thales?|Jeder Winkel im Halbkreis ist ein rechter.
? Seiten verdoppelt: Was passiert mit Fläche und Volumen?|Fläche mal 4, Volumen mal 8
? Volumen einer Pyramide?|Ein Drittel mal Grundfläche mal Höhe
? Diagonale im Quadrat mit Seite a?|a · √2
? Wann sind zwei Dreiecke ähnlich?|Wenn zwei Winkel übereinstimmen
? Oberfläche der Kugel?|4 · π · r²
! Such in jeder Figur zuerst rechte Winkel und zeichne die fehlende Höhe ein. Meist ist die Aufgabe dann halb gelöst.

# Wurzeln, Potenzen und Zahlen|Grosse und kleine Zahlen im Griff haben: Das brauchst du auch in Physik und Chemie jeden Tag.|Wurzel;Potenzgesetze;Wissenschaftliche Schreibweise;Mengen;Primzahl;ggT und kgV;Teilbarkeitsregeln;Quadratzahl;Zahlengerade;Punkt vor Strich
- Zahlbereiche|ℕ natürliche, ℤ ganze, ℚ rationale (als Bruch schreibbar, abbrechend oder periodisch), ℝ reelle Zahlen. Irrational sind zum Beispiel √2 und π: Ihre Kommastellen enden nie und wiederholen sich nicht.
- Wurzeln|√a ist die nicht negative Zahl, deren Quadrat a ist. √(a · b) = √a · √b, aber √(a + b) ist nicht √a + √b. Teilweise ziehen: √72 = √(36 · 2) = 6√2. Nenner rational machen: 3 / √3 = √3.
- Potenzen|aᵐ · aⁿ = aᵐ⁺ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, a⁻ⁿ = 1 / aⁿ. Vorsicht: −3² = −9, aber (−3)² = 9.
- Wissenschaftliche Schreibweise|Eine Ziffer vor dem Komma mal Zehnerpotenz: 0.00042 = 4.2 · 10⁻⁴. Multiplizieren: Zahlen mal Zahlen, Exponenten addieren. Runde das Ergebnis auf so viele Ziffern wie die ungenaueste Angabe.
- Teiler|Zerleg in Primfaktoren: 84 = 2² · 3 · 7, 90 = 2 · 3² · 5. ggT: gemeinsame Faktoren, hier 6. kgV: jeden Faktor in der höchsten Potenz, hier 1260.
* x² = 9 hat zwei Lösungen, 3 und −3. √9 ist trotzdem nur 3.
+ Vereinfache √50 + √18.|5√2 + 3√2 = 8√2
+ Licht legt 3 · 10⁸ m pro Sekunde zurück. Wie weit kommt es in einem Jahr mit rund 3.15 · 10⁷ s?|9.45 · 10¹⁵ m, also fast zehn Billionen Kilometer.
~ Der Beweis, dass √2 irrational ist, war für die Griechen ein Schock. Angenommen √2 = p / q, vollständig gekürzt. Dann ist p² = 2q², also p gerade, p = 2r. Daraus folgt q² = 2r², also ist auch q gerade. Dann war der Bruch nicht gekürzt, Widerspruch. Diese Beweisart heisst indirekter Beweis und kommt bis zur Matura immer wieder.
? Vereinfache √48.|4√3
? Ist √(9 + 16) gleich 3 + 4?|Nein, √25 = 5
? Was ist −5²?|−25, das Quadrat gehört nur zur 5
? Schreib 0.0031 wissenschaftlich.|3.1 · 10⁻³
? Was heisst rational?|Als Bruch zweier ganzer Zahlen schreibbar
? 2⁵ · 2⁻³?|2² = 4
? ggT und kgV von 12 und 18?|6 und 36
! Lern die Quadratzahlen bis 20 und die Zweierpotenzen bis 1024 auswendig. Das macht vieles im Kopf möglich.
`,
chemie: String.raw`
# Stoffe, Teilchen und Trennen|Chemie beginnt mit genauem Hinsehen: Was ist rein, was gemischt, und was tun die Teilchen?|Reinstoff;Element;Atom;Molekül;Aggregatzustand;Trennverfahren;Destillation;Chromatografie;Lösung;Suspension;Massenanteil;Gefahrensymbole
- Reinstoff oder Gemisch|Ein Reinstoff hat feste Eigenschaften wie Schmelzpunkt, Siedepunkt und Dichte. Elemente lassen sich nicht weiter zerlegen, Verbindungen schon. Gemische sind homogen (überall gleich, wie Salzwasser) oder heterogen (Teile sichtbar, wie Granit oder Schlamm).
- Teilchenmodell|Fest: Teilchen schwingen an festen Plätzen. Flüssig: dicht, aber verschiebbar. Gasförmig: weit auseinander und schnell. Erwärmen heisst schnellere Teilchen. Beim Schmelzen und Sieden bleibt die Temperatur gleich, weil die Energie zum Lösen der Anziehung gebraucht wird.
- Übergänge|Schmelzen und erstarren, verdampfen und kondensieren, sublimieren (fest zu gasförmig) und resublimieren. Trockeneis sublimiert, Reif entsteht durch Resublimieren.
- Trennen nach Eigenschaft|Filtrieren: Teilchengrösse. Dekantieren und Zentrifugieren: Dichte. Eindampfen und Destillieren: Siedepunkt. Magnet: Magnetismus. Extrahieren: Löslichkeit. Chromatografie: verschieden starkes Haften und Lösen.
- Chemisch oder physikalisch|Physikalisch: Der Stoff bleibt derselbe, nur Form oder Zustand ändert (Eis schmilzt). Chemisch: Neue Stoffe mit neuen Eigenschaften entstehen, meist mit Wärme, Licht, Gas oder Farbwechsel (Holz brennt).
* Dichte = Masse / Volumen. Wasser hat 1 g/cm³.
* Bei jeder chemischen Reaktion bleibt die Gesamtmasse gleich, auch wenn ein Gas entweicht. Man muss es nur mitwägen.
+ Wie trennst du ein Gemisch aus Sand, Salz und Eisenspänen?|Eisen mit dem Magneten herausziehen. Wasser zugeben, Salz löst sich. Filtrieren, der Sand bleibt zurück. Filtrat eindampfen, übrig bleibt Salz.
+ Eine Erwärmungskurve von Wasser hat zwei waagrechte Stücke. Was passiert dort?|Bei 0 °C schmilzt das Eis, bei 100 °C siedet das Wasser. Die zugeführte Energie trennt Teilchen, statt sie schneller zu machen.
~ Ein Modell ist kein Foto, sondern ein Werkzeug. Das Teilchenmodell mit Kugeln erklärt Zustände und Diffusion, aber nicht, warum Kochsalz leitet, wenn es geschmolzen ist. Dafür braucht es das Schalenmodell mit Ladungen. Nenn in Antworten das Modell und seine Grenze, damit zeigst du, dass du Wissenschaft verstanden hast.
? Unterschied zwischen Element und Verbindung?|Ein Element lässt sich chemisch nicht zerlegen, eine Verbindung schon.
? Homogen oder heterogen: Milch?|Heterogen, unter dem Mikroskop sieht man Fetttröpfchen
? Worauf beruht die Destillation?|Auf verschiedenen Siedepunkten
? Warum bleibt die Temperatur beim Sieden konstant?|Die Energie löst die Teilchen voneinander, statt sie schneller zu machen.
? Woran erkennst du eine chemische Reaktion?|Es entstehen neue Stoffe mit neuen Eigenschaften.
? Was ist Sublimieren?|Der direkte Übergang von fest zu gasförmig
? Wie trennt Chromatografie Farbstoffe?|Sie haften verschieden stark am Papier und lösen sich verschieden gut im Laufmittel.
! Erklär Alltag mit Teilchen: Warum riechst du Kaffee im Nebenzimmer, warum trocknet Wäsche bei 10 °C?

# Formeln und Reaktionsgleichungen|Chemikerinnen schreiben Sätze aus Symbolen. Mit vier Regeln kannst du sie lesen und selber bilden.|Periodensystem;Valenzelektronen;Oktettregel;Ion;Summenformel;Reaktionsgleichung;Chemische Reaktion;Massenerhaltung;Verbrennung;Exotherm;Aktivierungsenergie;Katalysator;Schalenmodell
- Periodensystem lesen|Die Ordnungszahl ist die Zahl der Protonen. Hauptgruppen stehen untereinander und haben gleich viele Aussenelektronen. Links und unten stehen Metalle, rechts oben Nichtmetalle, ganz rechts die Edelgase, die kaum reagieren.
- Oktettregel|Atome streben acht Aussenelektronen an, wie die Edelgase. Metalle geben ab, Nichtmetalle nehmen auf oder teilen. Natrium wird Na⁺, Chlor wird Cl⁻, Magnesium Mg²⁺, Sauerstoff O²⁻.
- Formeln von Salzen|Plus- und Minusladung müssen sich aufheben. Mg²⁺ und Cl⁻ ergeben MgCl₂, Al³⁺ und O²⁻ ergeben Al₂O₃. Trick: Ladungszahlen über Kreuz als Index schreiben und kürzen.
- Mehratomige Ionen|Auswendig lernen: OH⁻ Hydroxid, NO₃⁻ Nitrat, SO₄²⁻ Sulfat, CO₃²⁻ Carbonat, PO₄³⁻ Phosphat, NH₄⁺ Ammonium. Braucht es zwei davon, kommt eine Klammer: Ca(OH)₂.
- Gleichung aufstellen|1. Worte. 2. Formeln, die sieben zweiatomigen Elemente beachten: H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂. 3. Ausgleichen, nur mit Zahlen vor den Formeln. 4. Atome zählen.
* Index: gehört zum Stoff und wird nie verändert. Koeffizient: Zahl davor, damit gleichst du aus.
* Exotherm gibt Energie ab, endotherm nimmt sie auf. Beide können Aktivierungsenergie brauchen.
+ Gleiche aus: Al + O₂ → Al₂O₃|4 Al + 3 O₂ → 2 Al₂O₃. Links 4 Al und 6 O, rechts 4 Al und 6 O.
+ Wie heisst Fe₂(SO₄)₃ und welche Ladung hat das Eisen?|Drei Sulfat geben zusammen 6 minus, zwei Eisen also 6 plus, je 3 plus. Eisen(III)-sulfat.
+ Stell die Gleichung für die Verbrennung von Propan C₃H₈ auf.|C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Probe: rechts 6 + 4 = 10 O, links 5 · 2 = 10.
~ Lavoisier zeigte um 1780 mit der Waage, dass beim Verbrennen Sauerstoff aufgenommen wird: Verbrannte Stoffe werden schwerer, wenn man alles mitwägt. Damit war die alte Phlogistonlehre am Ende. Mendelejew liess 1869 in seinem Periodensystem Lücken und sagte Eigenschaften unbekannter Elemente voraus. Als Gallium und Germanium passten, war das Modell überzeugend. Gute Theorien wagen Vorhersagen.
? Was gibt die Ordnungszahl an?|Die Zahl der Protonen
? Formel von Calciumchlorid?|CaCl₂
? Welche sieben Elemente kommen zweiatomig vor?|H₂, N₂, O₂, F₂, Cl₂, Br₂, I₂
? Unterschied zwischen Index und Koeffizient?|Der Index gehört zur Formel, der Koeffizient steht davor und zählt Teilchen.
? Name und Ladung von SO₄?|Sulfat, 2 minus
? Gleiche aus: H₂ + O₂ → H₂O|2 H₂ + O₂ → 2 H₂O
? Was sagt die Oktettregel?|Atome streben acht Aussenelektronen an wie die Edelgase.
! Schreib die häufigsten Ionen auf Karten und üb sie wie Vokabeln. Danach sind Salzformeln reine Rechnung.
`,
biologie: String.raw`
# Körper: Verdauung, Atmung und Kreislauf|Drei Systeme mit einem gemeinsamen Ziel: Jede Zelle bekommt Nährstoffe und Sauerstoff.|Verdauung;Magensäure;Bauchspeicheldrüse;Gallenblase;Leber;Lunge;Zwerchfell;Herz;Blutgefässe;Blut;Blutdruck;Puls;Niere;Amylase;Kohlenhydrate;Fette
- Weg der Nahrung|Mund: Zähne zerkleinern, Amylase spaltet Stärke. Magen: Salzsäure tötet Keime, Pepsin spaltet Proteine. Dünndarm: Enzyme der Bauchspeicheldrüse und Galle erledigen den Rest, hier wird aufgenommen. Dickdarm: Wasser zurückgewinnen.
- Oberfläche vergrössern|Falten, Zotten und Mikrovilli geben dem Dünndarm rund 30 Quadratmeter. Die Lunge hat etwa 300 Millionen Lungenbläschen mit rund 100 Quadratmetern. Dieses Prinzip kommt in der Biologie überall vor.
- Atmung|Das Zwerchfell zieht sich zusammen und senkt sich, der Brustraum wird grösser, Luft strömt ein. In den Lungenbläschen wandert O₂ durch Diffusion ins Blut und CO₂ hinaus, immer von hoher zu tiefer Konzentration.
- Herz und Kreislauf|Die rechte Herzhälfte pumpt sauerstoffarmes Blut zur Lunge, die linke sauerstoffreiches in den Körper. Vier Klappen verhindern den Rückfluss. Arterien führen vom Herzen weg, Venen zum Herzen hin, Kapillaren sind der Ort des Austauschs.
- Blut|Rote Blutkörperchen tragen mit Hämoglobin Sauerstoff, weisse wehren ab, Blutplättchen helfen bei der Gerinnung, das Plasma transportiert Nährstoffe, Hormone, CO₂ und Wärme.
* Arterie heisst nicht sauerstoffreich: Die Lungenarterie führt sauerstoffarmes Blut.
* Herzminutenvolumen = Schlagvolumen · Puls, in Ruhe etwa 70 mL · 70 = rund 5 Liter pro Minute.
+ Beschreib den Weg eines roten Blutkörperchens ab der Körpervene.|Rechter Vorhof, rechte Kammer, Lungenarterie, Lungenkapillaren (O₂ aufnehmen), Lungenvene, linker Vorhof, linke Kammer, Aorta, Körperkapillaren (O₂ abgeben), Vene.
+ Warum ist die linke Kammer dicker als die rechte?|Sie muss das Blut durch den ganzen Körper drücken und braucht viel höheren Druck. Die rechte pumpt nur bis zur Lunge.
~ Hämoglobin bindet Sauerstoff in der Lunge gern und gibt ihn dort ab, wo viel CO₂ und Säure ist, also im arbeitenden Muskel (Bohr-Effekt). Kohlenmonoxid bindet über 200-mal stärker als Sauerstoff, darum ist es so gefährlich. In der Höhe bildet der Körper mehr rote Blutkörperchen, das nutzen Sportlerinnen im Höhentraining.
? Wo werden die meisten Nährstoffe aufgenommen?|Im Dünndarm
? Unterschied zwischen Arterie und Vene?|Arterien führen vom Herzen weg, Venen zum Herzen hin.
? Was macht die Galle?|Sie verteilt Fett in kleine Tröpfchen, damit Enzyme besser angreifen.
? Wie kommt Sauerstoff ins Blut?|Durch Diffusion in den Lungenbläschen
? Aufgabe des Zwerchfells?|Es senkt sich beim Einatmen und vergrössert den Brustraum.
? Vier Bestandteile des Bluts?|Rote und weisse Blutkörperchen, Blutplättchen, Plasma
? Wozu dienen Zotten?|Sie vergrössern die Oberfläche für die Aufnahme.
! Zeichne den doppelten Kreislauf rot und blau aus dem Kopf, bis er ohne Vorlage gelingt.

# Pflanzen, Vielfalt und Ordnung|Pflanzen machen aus Licht Nahrung, und eine gute Ordnung hilft, Millionen Arten zu überblicken.|Blütenpflanzen;Blatt Aufbau;Spaltöffnung;Xylem;Wurzel Pflanze;Bestäubung;Frucht;Keimung;Systematik;Art;Wirbeltiere;Insekten;Pilze;Moose;Kennzeichen des Lebens;Mikroskop
- Bau der Pflanze|Die Wurzel verankert und nimmt Wasser und Mineralstoffe auf. Der Stängel trägt und leitet: Xylem bringt Wasser hinauf, Phloem verteilt Zucker. Das Blatt ist die Zuckerfabrik.
- Blatt|Oben eine Wachsschicht gegen Austrocknen, darunter dicht gepackte Zellen mit vielen Chloroplasten, unten lockeres Gewebe mit Luft. Spaltöffnungen meist auf der Unterseite lassen CO₂ hinein und Wasserdampf hinaus.
- Wasser steigt hoch|Verdunstung an den Blättern erzeugt einen Sog, Wasserteilchen ziehen einander nach. So gelangt Wasser ohne Pumpe in 100 Meter hohe Bäume.
- Von der Blüte zur Frucht|Bestäubung: Pollen gelangt auf die Narbe, durch Wind oder Insekten. Befruchtung: Der Pollenschlauch wächst zur Eizelle, die Kerne verschmelzen. Aus der Samenanlage wird der Samen, aus dem Fruchtknoten die Frucht.
- Ordnung|Art, Gattung, Familie, Ordnung, Klasse, Stamm, Reich. Der wissenschaftliche Name besteht aus Gattung und Art: Homo sapiens. Fünf Klassen der Wirbeltiere: Fische, Amphibien, Reptilien, Vögel, Säugetiere. Insekten haben sechs Beine, Spinnen acht.
* Kennzeichen des Lebens: Stoffwechsel, Wachstum, Fortpflanzung, Reizbarkeit, Bewegung, Aufbau aus Zellen, Regulation. Viren erfüllen nicht alle.
* Vergrösserung des Mikroskops = Okular · Objektiv
+ Eine Pflanze steht einen Tag im Dunkeln, ein Blatt ist halb mit Folie bedeckt. Nach Licht färbt Iod nur eine Hälfte blauschwarz. Was zeigt das?|Stärke entsteht nur, wo Licht hinkam. Fotosynthese braucht also Licht. Der Tag im Dunkeln baut vorher alte Stärke ab.
+ Warum welken Pflanzen, und warum schliessen sie mittags die Spaltöffnungen?|Bei Wassermangel sinkt der Druck in den Vakuolen, das Gewebe wird schlaff. Geschlossene Spaltöffnungen sparen Wasser, bremsen aber die Fotosynthese, weil CO₂ fehlt.
~ Heute ordnet man nach Verwandtschaft, nicht nach Aussehen. DNA-Vergleiche teilen das Leben in drei Domänen: Bakterien, Archaeen und Eukaryoten. Pilze sind näher mit Tieren verwandt als mit Pflanzen. Vögel stammen von Dinosauriern ab und gehören streng genommen in dieselbe Gruppe wie die Krokodile. Solche Überraschungen zeigen, dass Systematik eine Hypothese über Geschichte ist.
? Was transportiert das Xylem?|Wasser und Mineralstoffe von der Wurzel nach oben
? Unterschied zwischen Bestäubung und Befruchtung?|Bestäubung: Pollen auf der Narbe. Befruchtung: Kerne von Pollen und Eizelle verschmelzen.
? Wozu dienen Spaltöffnungen?|Austausch von CO₂, O₂ und Wasserdampf
? Fünf Klassen der Wirbeltiere?|Fische, Amphibien, Reptilien, Vögel, Säugetiere
? Warum gelten Viren nicht als Lebewesen?|Kein eigener Stoffwechsel, keine Zellen, Vermehrung nur in Wirtszellen
? Woraus entsteht die Frucht?|Aus dem Fruchtknoten
? Okular 10-fach, Objektiv 40-fach: Vergrösserung?|400-fach
! Nimm eine Blüte auseinander, leg alle Teile auf Papier und beschrifte sie. Fünf Minuten, und du kannst es für immer.
`,
physik: String.raw`
# Messen, Einheiten und Dichte|Eine Zahl ohne Einheit sagt nichts. Hier lernst du das Handwerk, das jede Physikaufgabe braucht.|SI-Einheiten;Physikalische Grösse;Dezimalvorsätze;Messfehler;Dichte;Wissenschaftliche Schreibweise;km/h in m/s;Masse und Gewicht
- Grössen|Eine physikalische Grösse ist Zahl mal Einheit. Grundeinheiten: Meter, Kilogramm, Sekunde, Ampere, Kelvin, Mol, Candela. Alles andere setzt sich zusammen: 1 N = 1 kg · m/s².
- Umrechnen|Vorsätze: Mega 10⁶, Kilo 10³, Zenti 10⁻², Milli 10⁻³, Mikro 10⁻⁶, Nano 10⁻⁹. Bei Flächen zählt der Faktor doppelt, bei Volumen dreifach: 1 m² = 10 000 cm², 1 m³ = 1000 L. Von km/h zu m/s teilst du durch 3.6.
- Aufgaben lösen|Gegeben, gesucht, Formel, umstellen, einsetzen mit Einheiten, ausrechnen, prüfen. Stell zuerst mit Buchstaben um und setz erst am Schluss Zahlen ein.
- Dichte|ρ = m / V. Was eine kleinere Dichte hat als die Flüssigkeit, schwimmt. Wasser 1.0 g/cm³, Eis 0.92, Aluminium 2.7, Eisen 7.9, Gold 19.3. Unregelmässige Körper misst du mit dem verdrängten Wasser.
- Messfehler|Systematisch: immer in dieselbe Richtung, etwa eine falsch geeichte Waage. Zufällig: streut, wird durch Mittelwert vieler Messungen kleiner. Gib das Ergebnis mit sinnvoll vielen Ziffern und Unsicherheit an.
* 1 g/cm³ = 1000 kg/m³
* Masse in Kilogramm ist überall gleich, Gewichtskraft in Newton hängt vom Ort ab.
+ Ein Ring wiegt 11.6 g und verdrängt 0.75 cm³ Wasser. Ist er aus reinem Gold?|ρ = 11.6 / 0.75 = 15.5 g/cm³. Reines Gold hätte 19.3. Es ist eine Legierung, wie die üblichen 750er-Ringe mit rund 15.5.
+ Wie viele Kubikmeter Luft sind in einem Zimmer von 5 m · 4 m · 2.5 m, und wie schwer ist sie bei 1.2 kg/m³?|V = 50 m³, m = 60 kg. Luft im Zimmer wiegt so viel wie ein Mensch.
~ Seit 2019 hängen alle Grundeinheiten an Naturkonstanten. Das Kilogramm ist nicht mehr ein Metallzylinder in Paris, sondern über die Planck-Konstante festgelegt, der Meter über die Lichtgeschwindigkeit. Einheiten sind auch ein Prüfwerkzeug: Stimmen sie links und rechts nicht überein, ist die Formel sicher falsch. So kannst du vergessene Formeln oft rekonstruieren.
? 72 km/h in m/s?|20 m/s
? Wie viele cm² hat 1 m²?|10 000
? Formel der Dichte?|ρ = m / V
? Unterschied zwischen systematischem und zufälligem Fehler?|Systematisch: immer gleiche Richtung. Zufällig: streut um den wahren Wert.
? 1 N in Grundeinheiten?|1 kg · m/s²
? Was bedeutet Nano?|10⁻⁹, ein Milliardstel
? Wie misst du das Volumen eines Steins?|Eintauchen und das verdrängte Wasser ablesen
! Schätz vor jedem Rechnen das Ergebnis. Liegt der Taschenrechner weit daneben, hast du den Fehler schon gefunden.

# Druck, Auftrieb und einfache Maschinen|Warum schneidet ein Messer, warum schwimmt ein Schiff, warum hebt ein Hebel?|Druck;Schweredruck;Luftdruck;Auftrieb;Hydraulik;Hebel;Flaschenzug;Schiefe Ebene;Reibung;Hookesches Gesetz;Schwerpunkt;Vakuum
- Druck|p = F / A, Einheit Pascal (N/m²). Gleiche Kraft auf kleiner Fläche ergibt grossen Druck: Messer, Nadel, Absatz. 1 bar = 100 000 Pa, etwa der Luftdruck auf Meereshöhe.
- In der Tiefe|Der Druck in einer Flüssigkeit wächst mit der Tiefe: p = ρ · g · h. Pro 10 m Wasser kommt rund 1 bar dazu. Die Form des Gefässes spielt keine Rolle.
- Hydraulik|In einer eingeschlossenen Flüssigkeit ist der Druck überall gleich. Eine kleine Kraft auf einen kleinen Kolben wird zur grossen Kraft am grossen Kolben, dafür ist der Weg kürzer. So bremst ein Auto.
- Auftrieb|Nach Archimedes ist die Auftriebskraft gleich der Gewichtskraft der verdrängten Flüssigkeit. Ein Stahlschiff schwimmt, weil es mit seinem Hohlraum viel Wasser verdrängt.
- Hebel und Rollen|Kraft mal Kraftarm = Last mal Lastarm. Die Goldene Regel: Was du an Kraft sparst, musst du an Weg zulegen. Die Arbeit bleibt gleich.
* Hookesches Gesetz: F = D · s. Doppelte Kraft, doppelte Dehnung, solange die Feder nicht überdehnt ist.
+ Ein Kind mit 30 kg sitzt 2 m vom Drehpunkt der Wippe. Wo muss jemand mit 50 kg sitzen?|30 · 2 = 50 · x, also x = 1.2 m.
+ Wie gross ist der Auftrieb eines 0.5 m³ grossen Holzblocks unter Wasser?|F = 1000 · 9.81 · 0.5 = 4905 N. Wiegt der Block mit 600 kg/m³ nur 300 kg, also 2943 N, steigt er auf.
+ Eine Kolbenfläche ist 2 cm², die andere 100 cm². Du drückst mit 40 N. Welche Kraft entsteht?|Druck gleich: 40 / 2 = 20 N/cm², mal 100 = 2000 N.
~ Schwimmt ein Körper, verdrängt er genau sein eigenes Gewicht an Flüssigkeit. Vom Eisberg liegen darum rund 90 % unter Wasser: 0.92 geteilt durch 1.03 (Meerwasser) gibt 0.89. Knifflige Frage: Du sitzt mit einem Stein im Boot auf einem Teich und wirfst ihn ins Wasser. Der Wasserspiegel sinkt, denn im Boot verdrängte der Stein sein Gewicht, auf dem Grund nur noch sein Volumen.
? Formel und Einheit des Drucks?|p = F / A, Pascal
? Um wie viel steigt der Druck pro 10 m Wassertiefe?|Um rund 1 bar
? Was sagt Archimedes?|Auftrieb = Gewichtskraft der verdrängten Flüssigkeit
? Hebelgesetz?|Kraft mal Kraftarm = Last mal Lastarm
? Goldene Regel der Mechanik?|Was man an Kraft spart, muss man an Weg zulegen.
? Warum schwimmt ein Stahlschiff?|Mit dem Hohlraum ist seine mittlere Dichte kleiner als die von Wasser.
? Was besagt das Hookesche Gesetz?|Dehnung und Kraft sind proportional, F = D · s
! Such im Haushalt fünf Hebel (Schere, Flaschenöffner, Türe) und zeig bei jedem Drehpunkt, Kraft und Last.
`,
informatik: String.raw`
# Erste Programme mit Python|Programmieren heisst, ein Problem so klein zu zerlegen, dass auch eine Maschine folgen kann.|Programmieren;Programm;Variable Informatik;Verzweigung;Schleife Programmieren;Funktion Programmieren;Debugging;EVA-Prinzip;Algorithmus
- Eingabe, Verarbeitung, Ausgabe|Fast jedes Programm folgt diesem Muster. In Python: name = input("Name? ") liest Text ein, print("Hoi", name) gibt aus. Zahlen musst du umwandeln: alter = int(input("Alter? ")).
- Variablen und Typen|Eine Variable ist ein beschriftetes Fach. Ein Gleichheitszeichen weist zu: x = x + 1 heisst «nimm x, zähl 1 dazu, speichere es wieder». Typen: int (ganze Zahl), float (Kommazahl), str (Text), bool (True oder False). Zwei Gleichheitszeichen vergleichen.
- Entscheiden|if alter >= 18: führt den eingerückten Block nur aus, wenn die Bedingung stimmt. elif prüft weitere Fälle, else fängt den Rest auf. Verknüpfen mit and, or, not.
- Wiederholen|for i in range(5): läuft fünfmal, i ist dabei 0, 1, 2, 3, 4. while läuft, solange die Bedingung stimmt. Vergisst du, sie zu verändern, läuft es endlos.
- Fehler finden|Syntaxfehler: Python versteht den Satz nicht. Laufzeitfehler: Es stürzt unterwegs ab, zum Beispiel beim Teilen durch null. Logikfehler: Es läuft, rechnet aber falsch. Hilfe: Fehlermeldung von unten lesen, Zwischenwerte mit print anzeigen.
* Einrücken ist in Python Teil der Sprache: Was zum Block gehört, steht vier Leerzeichen weiter rechts.
* 7 // 2 ergibt 3 (ganzzahlig), 7 % 2 ergibt 1 (Rest). Mit x % 2 == 0 prüfst du, ob x gerade ist.
+ Was gibt das aus? summe = 0, dann for i in range(1, 5): summe = summe + i, dann print(summe)|range(1, 5) läuft über 1, 2, 3, 4. Die Summe ist 10.
+ Schreib in Worten ein Programm, das die grösste von drei Zahlen findet.|Merk dir die erste als grösste. Ist die zweite grösser, ersetz sie. Ist die dritte grösser als die bisher grösste, ersetz sie. Gib die gemerkte Zahl aus. So funktioniert es auch mit tausend Zahlen.
~ Profis lesen viel mehr Code, als sie schreiben. Darum zählen sprechende Namen (preisTotal statt p), kurze Funktionen mit einer einzigen Aufgabe und Tests, die Grenzfälle prüfen: leere Liste, null, negative Zahl. Frag dich bei jeder Schleife: Was stimmt vor jedem Durchgang? Diese Invariante ist der erste Schritt zum Beweis, dass ein Programm richtig ist.
? Was macht int("5") + 3?|8, der Text wird zuerst zur Zahl
? Was tut x = x + 1?|Es erhöht den Wert von x um 1.
? Welche Werte hat i in range(3)?|0, 1, 2
? Was ist ein Logikfehler?|Das Programm läuft, liefert aber ein falsches Ergebnis.
? Wie prüfst du, ob x durch 3 teilbar ist?|x % 3 == 0
? Wann nimmst du while statt for?|Wenn vorher nicht klar ist, wie oft wiederholt wird
? Was ergibt "3" + "4"?|"34", Texte werden aneinandergehängt
! Tipp jedes Beispiel selber ab, ändere eine Zeile und sag voraus, was passiert, bevor du startest.

# Tabellen, Daten und sicher im Netz|Praktisches Können, das du in jedem Fach brauchst: rechnen lassen, sauber darstellen, dich schützen.|Tabellenkalkulation;HTML und CSS;Internet;Sicheres Passwort;Phishing;Cookies;Cloud;Datenschutz;Urheberrecht;Prompt
- Tabellenkalkulation|Jede Formel beginnt mit =. =B2*C2 passt sich beim Hinunterziehen an (relativ). Mit Dollarzeichen bleibt ein Bezug fest: =B2*$F$1. Nützlich: SUMME, MITTELWERT, WENN, ZÄHLENWENN, SVERWEIS.
- Das richtige Diagramm|Entwicklung über Zeit: Linie. Vergleich von Gruppen: Säulen. Anteile an einem Ganzen: Kreis, höchstens fünf Stücke. Zusammenhang zweier Messwerte: Punktdiagramm. Immer Titel, Achsen und Einheiten beschriften.
- Eine Webseite|HTML gibt Struktur: <h1> Titel, <p> Absatz, <a> Link, <img> Bild. CSS bestimmt das Aussehen, JavaScript das Verhalten. Der Browser holt die Dateien per HTTPS von einem Server.
- Konten schützen|Lange, verschiedene Passwörter mit einem Passwortmanager, dazu Zwei-Faktor-Anmeldung. Phishing erkennst du an Druck, falscher Absenderadresse und Links, deren Ziel nicht passt. Im Zweifel die Seite selber eintippen.
- Bilder und Texte anderer|Urheberrecht gilt automatisch. Creative Commons erlaubt Nutzung unter Bedingungen, meist mit Namensnennung. Am eigenen Bild hast du Rechte: Fotos von anderen veröffentlichst du nur mit Zustimmung.
* WENN(Prüfung; dann; sonst): =WENN(B2>=4;"genügend";"ungenügend")
+ In D2 bis D25 stehen Noten. Welche Formeln geben den Schnitt und die Zahl der ungenügenden?|=MITTELWERT(D2:D25) und =ZÄHLENWENN(D2:D25;"<4")
+ In B1 steht der Mehrwertsteuersatz, ab A3 stehen Preise. Welche Formel kannst du hinunterziehen?|=A3*$B$1. Ohne Dollarzeichen würde der Bezug auf B2, B3 weiterrutschen und falsch rechnen.
~ KI-Werkzeuge schreiben überzeugend, auch wenn etwas falsch ist. Nutz sie zum Üben: lass dich abfragen, lass dir einen Lösungsweg erklären und such den Fehler. Prüf Fakten in einer zweiten Quelle und gib an, wo du sie eingesetzt hast, die Regeln deiner Schule gehen vor. Persönliche Daten von dir oder anderen gehören nicht in ein Eingabefeld. Der Lerngewinn entsteht dort, wo du selber denkst.
? Was macht das Dollarzeichen in $F$1?|Der Bezug bleibt beim Kopieren fest.
? Welches Diagramm für eine Entwicklung über Zeit?|Liniendiagramm
? Aufgabe von HTML, CSS und JavaScript?|Struktur, Aussehen, Verhalten
? Drei Warnzeichen für Phishing?|Zeitdruck, seltsame Absenderadresse, unpassender Link
? Was bringt Zwei-Faktor-Anmeldung?|Ein gestohlenes Passwort allein genügt nicht.
? Formel für «genügend ab 4»?|=WENN(B2>=4;"genügend";"ungenügend")
? Darfst du ein Foto deiner Freundin ohne Fragen posten?|Nein, sie hat das Recht am eigenen Bild.
! Führ deine Noten in einer eigenen Tabelle mit Gewichtung. Du lernst Formeln und siehst, welche Note du noch brauchst.
`,
deutsch: String.raw`
# Wortarten, Fälle und Satzglieder|Wer Sätze zerlegen kann, setzt Kommas richtig, versteht Fremdsprachen leichter und schreibt klarer.|Wortarten;Nomen;Verb;Adjektiv;Pronomen;Konjunktion;Präposition;Adverb;Die vier Fälle;Satzglieder;Attribut;Haupt- und Nebensatz
- Wortarten|Fünf Klassen nach der Schweizer Schulgrammatik: Verb (konjugierbar), Nomen (festes Geschlecht), Adjektiv (steigerbar, zwischen Artikel und Nomen), Pronomen (Begleiter und Stellvertreter), Partikel (unveränderlich: Präposition, Konjunktion, Adverb, Interjektion).
- Fälle|Nominativ: wer oder was? Akkusativ: wen oder was? Dativ: wem? Genitiv: wessen? Ersatzprobe mit einem männlichen Nomen: der, den, dem, des Hundes. Präpositionen verlangen feste Fälle: mit und bei den Dativ, für und ohne den Akkusativ, wegen und trotz den Genitiv.
- Wechselpräpositionen|In, an, auf, unter, über, vor, hinter, neben, zwischen: Wohin? Akkusativ (ich gehe in den Wald). Wo? Dativ (ich bin im Wald).
- Satzglieder|Verschiebeprobe: Was sich gemeinsam verschieben lässt, ist ein Satzglied. Zuerst alle Verbteile markieren, dann Subjekt (wer?), Objekte (wen, wem, wessen?), dann Adverbialien (wo, wann, warum, wie?). Attribute sind nur Teile davon.
- Haupt- und Nebensatz|Im Hauptsatz steht das konjugierte Verb an zweiter Stelle, im Nebensatz am Schluss. Nebensätze beginnen mit weil, dass, obwohl, wenn oder einem Relativpronomen. Ein Komma trennt sie immer.
* Dass mit zwei s ist nur Konjunktion. Lässt sich dieses, jenes oder welches einsetzen, schreibt man das.
+ Bestimme die Satzglieder: «Am Montag schenkte meine Schwester ihrer Freundin ein Buch.»|Am Montag: Adverbiale der Zeit. schenkte: Prädikat. meine Schwester: Subjekt. ihrer Freundin: Dativobjekt. ein Buch: Akkusativobjekt.
+ Welche Wortart hat «schnell» in «das schnelle Auto» und «Sie rennt schnell»?|Beide Male Adjektiv, in der Schweizer Schulgrammatik auch dann, wenn es das Verb näher bestimmt. Es lässt sich steigern: schneller. Seine Rolle im zweiten Satz ist Adverbiale.
~ Das Verb regiert den Satz: Es bestimmt, wie viele Mitspieler nötig sind (Valenz). Schlafen braucht einen, geben drei: wer, wem, was. Fehlt ein nötiger Mitspieler, klingt der Satz falsch. Dichterinnen spielen damit. Die Idee hilft auch in Latein und Französisch: Zuerst das Verb suchen, dann fragen, welche Ergänzungen es erwartet.
? Vier Fälle mit Frage?|Nominativ wer, Akkusativ wen, Dativ wem, Genitiv wessen
? Welcher Fall steht nach «trotz»?|Genitiv: trotz des Regens
? Wo steht das konjugierte Verb im Nebensatz?|Am Schluss
? Ist ein Attribut ein Satzglied?|Nein, es ist Teil eines Satzglieds.
? «in den Garten» oder «im Garten»: Welche Frage?|Wohin verlangt Akkusativ, wo verlangt Dativ.
? Probe für das oder dass?|Geht dieses, jenes oder welches, schreibt man das.
? Wie findest du Satzglieder?|Mit der Verschiebeprobe
! Zerleg täglich einen einzigen Satz aus einem Buch. Nach drei Wochen siehst du die Struktur von selbst.

# Zusammenfassen, beschreiben, erzählen|Die ersten Textsorten am Gymi haben klare Regeln. Wer sie kennt, holt sichere Punkte.|Textsorten;Zusammenfassung;Aufsatz;Charakterisierung;Zeitformen;Erzählperspektive;Synonym;Zitieren;Gross- und Kleinschreibung
- Zusammenfassung|Präsens, eigene Worte, keine Spannung, keine Meinung, höchstens ein Drittel der Länge. Der erste Satz nennt Titel, Autorin, Textsorte, Jahr und Kern. Direkte Rede wird zu indirekter.
- Vorgehen|Zweimal lesen, Abschnitte mit je einem Satz festhalten, Unwichtiges streichen, aus den Notizen schreiben und den Text dabei zudecken.
- Charakterisierung|Äusseres, Lebensumstände, Verhalten, Denken und Fühlen, Beziehungen, Entwicklung. Jede Aussage mit einer Textstelle belegen. Direkt: Der Erzähler sagt es. Indirekt: Du schliesst es aus dem Handeln.
- Erzählen|Ein einziger Moment genügt. Einstieg mitten im Geschehen, Wahrnehmung mit allen Sinnen, Gefühle zeigen statt benennen («Ihre Finger zitterten» statt «Sie war nervös»), Dialoge kurz halten.
- Überarbeiten|Drei Durchgänge: Aufbau (roter Faden), Sprache (starke Verben, Wiederholungen, zu lange Sätze), Rechtschreibung (rückwärts Satz für Satz).
* Gross schreibst du auch Verben und Adjektive, die zum Nomen werden: beim Lesen, etwas Schönes, das Gute.
+ Mach daraus indirekte Rede: Er sagte: «Ich habe den Zug verpasst.»|Er sagte, er habe den Zug verpasst. Konjunktiv I, Personen wechseln, keine Anführungszeichen.
+ Verbessere: «Sie ging schnell und sehr leise durch das Zimmer.»|«Sie huschte durch das Zimmer.» Ein genaues Verb ersetzt drei schwache Wörter.
~ Leserinnen glauben Einzelheiten. «Auf dem Tisch stand ein halber Becher Kaffee mit Haut» erzählt mehr als «Es war unordentlich». Hemingway verglich gutes Erzählen mit einem Eisberg: Nur ein Achtel ist sichtbar, der Rest wird gespürt. Prüf beim Überarbeiten, welche Sätze die Leserin selber schliessen könnte, und streich sie.
? Zeitform der Zusammenfassung?|Präsens, bei Vorzeitigkeit Perfekt
? Was gehört in den ersten Satz einer Zusammenfassung?|Titel, Autorin, Textsorte, Jahr, Thema
? Direkte oder indirekte Charakterisierung: «Sie half dem Alten über die Strasse.»|Indirekt, die Eigenschaft wird aus dem Handeln erschlossen
? «beim lesen» richtig?|Nein: beim Lesen, das Verb ist zum Nomen geworden
? Was heisst «zeigen statt benennen»?|Gefühle durch Verhalten und Wahrnehmung spürbar machen
? Was fehlt in einer Zusammenfassung bewusst?|Meinung, Zitate, Spannung und Einzelheiten
! Lies deinen Text am nächsten Tag laut vor. Wo du stockst, stimmt der Satz nicht.
`,
franz: String.raw`
# Grundlagen: Verben, Artikel, Satzbau|Mit den häufigsten Verben und sauberen Artikeln wirkt dein Französisch sofort sicherer.|Französische Verben auf -er;Être und avoir;Aller, faire, venir;Französische Artikel;Adjektive Französisch;Verneinung Französisch;Futur composé und Futur simple;Französische Akzente
- Présent|Verben auf -er: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Auf -ir wie finir: je finis, nous finissons. Auf -re wie vendre: je vends, il vend, nous vendons. Auswendig: être, avoir, aller, faire, pouvoir, vouloir, devoir, savoir, prendre, venir, mettre, voir, dire.
- Artikel|Bestimmt: le, la, l', les. Unbestimmt: un, une, des. Teilungsartikel für Unzählbares: du pain, de la confiture, de l'eau. Nach Mengen und Verneinung nur de: beaucoup de pain, pas de pain.
- Verschmelzen|à + le = au, à + les = aux, de + le = du, de + les = des. Mit la und l' passiert nichts: à la gare, de l'école.
- Adjektive|Sie richten sich nach dem Nomen: une grande maison, des livres intéressants. Die meisten stehen dahinter, kurze häufige davor: beau, bon, grand, petit, jeune, vieux, nouveau, joli, gros, mauvais.
- Fragen und verneinen|Drei Arten: Tu viens? Est-ce que tu viens? Viens-tu? Die Verneinung umklammert das Verb: ne … pas, ne … jamais, ne … plus, ne … rien, ne … personne.
* Nahe Zukunft: aller + Infinitiv, je vais manger. Eben geschehen: venir de + Infinitiv, je viens de manger.
+ Setz die Artikel: Je mange ___ fromage, mais je ne bois pas ___ vin.|Je mange du fromage, mais je ne bois pas de vin.
+ Übersetze: Wir sind gerade angekommen und werden die alten Freunde sehen.|Nous venons d'arriver et nous allons voir les vieux amis.
~ Viele Endungen hört man nicht: parle, parles, parlent klingen gleich. Darum trägt im Französischen das Pronomen die Information, und die Schrift musst du bewusst üben. Akzente ändern Klang und Bedeutung: ou (oder), où (wo). Der Zirkumflex erinnert oft an ein verschwundenes s: forêt und Forst, hôpital und Hospital, fête und Fest.
? Nous-Form von finir?|nous finissons
? «viel Zeit» auf Französisch?|beaucoup de temps
? à + les?|aux
? Wie sagst du «Ich habe gerade gegessen»?|Je viens de manger.
? Wo steht das Adjektiv intéressant?|Hinter dem Nomen: un livre intéressant
? Ils-Form von prendre, faire, aller?|ils prennent, ils font, ils vont
? «Ich sehe niemanden»?|Je ne vois personne.
! Lern Nomen immer mit un oder une und einem Adjektiv dazu: une longue journée. Dann sitzt das Geschlecht von selbst.
`,
englisch: String.raw`
# Grundlagen: Satzbau, Zeiten, typische Fehler|Englisch wirkt leicht, bis es genau sein muss. Diese Regeln trennen gut von sehr gut.|Simple Present;Present Progressive;Simple Past;Will oder going to;Unregelmässige Verben Englisch;Some und any;Adjective oder Adverb;False Friends;Their there they're;Relative Clauses
- Satzbau|Subject, verb, object, place, time: She plays tennis in the park on Sundays. Zwischen Verb und Objekt kommt nichts. Häufigkeit steht vor dem Vollverb: I often read, aber nach be: I am often tired.
- Fragen und Verneinung|Mit do, does, did, das Vollverb steht dann in der Grundform: Does she like it? She didn't go. Kein do bei be, have got, can, must, will.
- Simple oder progressive|Simple present für Gewohnheiten und Tatsachen, mit -s bei he, she, it. Present progressive für gerade jetzt und feste Pläne: I'm meeting Lea tonight. Zustandsverben wie know, like, want, believe stehen kaum in der ing-Form.
- Vergangenheit|Simple past bei abgeschlossener Zeit: yesterday, in 2020, two days ago. Past progressive für den Hintergrund: I was reading when he called.
- Zukunft|Will für spontane Entscheide und Vermutungen, going to für Absichten und sichtbare Anzeichen, present progressive für feste Termine.
* Adjektiv beschreibt Nomen (a quick answer), Adverb beschreibt Verben (she answered quickly). Nach look, feel, sound, taste, smell steht das Adjektiv: it tastes good.
* Zählbar: many, few. Unzählbar: much, little. Information, advice, homework, news haben keinen Plural.
+ Find the mistakes: «Yesterday I have seen a film who was very interesting.»|Yesterday I saw a film which (that) was very interesting. Abgeschlossene Zeit verlangt simple past, who gilt nur für Personen.
+ Choose: «Look at those clouds! It ___ (rain).»|It is going to rain. Man sieht die Anzeichen.
~ Vorsicht, falsche Freunde: become heisst werden (bekommen: get), actual heisst tatsächlich (aktuell: current), eventually heisst schliesslich (eventuell: possibly), sensible heisst vernünftig (sensibel: sensitive). Ab Niveau B2 zählen Kollokationen: do homework, make a decision, take a photo, heavy rain. Schreib neue Wörter darum nie allein, sondern mit ihrem häufigsten Partner auf.
? «Ich bin oft müde» auf Englisch?|I am often tired.
? Wann steht das -s im simple present?|Bei he, she, it
? some oder any in Verneinungen?|any: I don't have any time.
? who oder which für Dinge?|which oder that
? Bedeutung von eventually?|schliesslich, am Ende
? Plural von information?|Gibt es nicht: pieces of information
? «She sings beautiful» richtig?|Nein: beautifully, das Adverb beschreibt sings
! Such dir eine Serie mit englischem Ton und englischen Untertiteln und notier pro Folge drei Wendungen, nicht Einzelwörter.
`,
italienisch: String.raw`
# Grundlagen: Artikel, Verben, Satzbau|Klare Aussprache, regelmässige Endungen: Der Einstieg ins Italienische belohnt schnell.|Italienisch Grundlagen;Vokabeln lernen;Sprachniveaus;Landessprachen der Schweiz;Verb
- Aussprache|c und g klingen vor e und i weich: cena, gelato. Mit h bleiben sie hart: chiave, spaghetti. Doppelte Konsonanten spricht man hörbar lang: anno (Jahr) ist nicht ano. gn wie in Champagner, gli wie lji.
- Nomen und Artikel|Auf -o meist männlich, auf -a weiblich, auf -e beides. Plural: libro, libri; casa, case; notte, notti. Artikel: il libro, i libri; lo zaino, gli zaini (vor s mit Konsonant, z, gn, ps, y); l'amico, gli amici; la casa, le case.
- Präsens|parlare: parlo, parli, parla, parliamo, parlate, parlano. prendere: prendo, prendi, prende, prendiamo, prendete, prendono. dormire: dormo, dormi, dorme, dormiamo, dormite, dormono. Viele auf -ire schieben -isc- ein: capisco, capisci, capisce, capiamo, capite, capiscono.
- Unregelmässig und häufig|essere: sono, sei, è, siamo, siete, sono. avere: ho, hai, ha, abbiamo, avete, hanno. Dazu andare (vado), fare (faccio), stare (sto), potere (posso), volere (voglio), dovere (devo).
- Satz|Das Subjektpronomen fällt weg, die Endung genügt: Parlo italiano. Verneinung mit non vor dem Verb: Non capisco. Höflich mit Lei und dritter Person: Lei è svizzera?
* Mi piace il gelato, mi piacciono i gelati: Was gefällt, ist das Subjekt.
+ Setz in den Plural: l'amica simpatica, lo studente francese.|le amiche simpatiche, gli studenti francesi
+ Übersetze: Ich verstehe nicht, aber ich möchte es lernen.|Non capisco, ma vorrei impararlo.
~ Italienisch steht dem Latein so nahe, dass sich viele Wörter ableiten lassen: noctem wurde notte, lactem latte, octo otto (aus ct wurde tt). Die Schweiz hat mit dem Tessin und vier Bündner Südtälern eigene italienischsprachige Gebiete. Dort sagt man zum Beispiel azione für ein Sonderangebot, in Italien offerta. Wer das weiss, kann über Sprache und Kultur zugleich sprechen.
? Artikel vor zaino, amico, casa?|lo zaino, l'amico, la casa
? Noi-Form von capire?|capiamo
? «Mir gefallen die Bücher»?|Mi piacciono i libri.
? Aussprache von ch in chiave?|Hart wie k
? Io-Form von andare, fare, potere?|vado, faccio, posso
? Plural von la notte?|le notti
! Sprich alles laut und übertreib die doppelten Konsonanten. Aussprache lernt man mit dem Mund, nicht mit den Augen.
`,
latein: String.raw`
# Einstieg: Deklinieren und Übersetzen|Die Endung sagt, wer was tut. Wer sie sicher erkennt, muss beim Übersetzen nicht raten.|Latein;Lateinische Fälle;Die vier Fälle;Römisches Reich;Verb;Nomen;Vokabeln lernen
- Sechs Fälle|Nominativ (wer), Genitiv (wessen), Dativ (wem), Akkusativ (wen), Ablativ (womit, wodurch, wo, wann), Vokativ (Anrede). Weil die Endung die Rolle zeigt, ist die Wortstellung frei: Puella lupum videt und Lupum puella videt bedeuten dasselbe.
- a-Deklination|puella, puellae, puellae, puellam, puella (langes a). Plural: puellae, puellarum, puellis, puellas, puellis.
- o-Deklination|dominus, domini, domino, dominum, domino. Plural: domini, dominorum, dominis, dominos, dominis. Neutra wie templum: Nominativ und Akkusativ sind gleich, im Plural auf -a.
- Verben im Präsens|laudo, laudas, laudat, laudamus, laudatis, laudant. Die Personenendungen -o oder -m, -s, -t, -mus, -tis, -nt kehren fast überall wieder. esse: sum, es, est, sumus, estis, sunt.
- Übersetzen in fünf Schritten|1. Prädikat suchen und Person bestimmen. 2. Subjekt im Nominativ dazu. 3. Objekte. 4. Zusammengehörendes verbinden (KNG: Kasus, Numerus, Genus gleich). 5. Adverbiales und kleine Wörter, dann gutes Deutsch.
* KNG-Kongruenz heisst nicht gleiche Endung: poeta clarus, weil poeta männlich ist.
+ Übersetze: Servus domino aquam portat.|Prädikat portat (er trägt), Subjekt servus, Dativ domino, Akkusativ aquam: Der Sklave bringt dem Herrn Wasser.
+ Welche Fälle kann puellae sein?|Genitiv Singular, Dativ Singular, Nominativ (und Vokativ) Plural. Der Satz entscheidet.
~ Latein lebt weiter: Rund die Hälfte des englischen Wortschatzes stammt direkt oder über das Französische daraus. Wer portare kennt, versteht Export, transport, importare, portable. Auch auf dem Fünfliber steht es: Confoederatio Helvetica. Das Kürzel CH kommt genau daher und bevorzugt keine Landessprache.
? Endung des Akkusativs Singular?|-m: puellam, dominum
? Vier Aufgaben des Ablativs?|Womit, wodurch, wo oder woher, wann
? Personenendungen im Präsens?|-o, -s, -t, -mus, -tis, -nt
? Besonderheit der Neutra?|Nominativ und Akkusativ sind gleich, Plural auf -a
? Was heisst KNG?|Kasus, Numerus und Genus stimmen überein.
? Formen von esse im Präsens?|sum, es, est, sumus, estis, sunt
! Lern Nomen mit Genitiv und Geschlecht (rex, regis, m.) und Verben mit Stammformen. Alles andere baut darauf auf.
`,
geschichte: String.raw`
# Antike: Griechenland und Rom|Demokratie, Philosophie, Recht: Viele unserer Grundideen sind über 2000 Jahre alt, mitsamt ihren Widersprüchen.|Antike;Antikes Griechenland;Attische Demokratie;Alexander der Grosse;Römisches Reich;Gaius Julius Caesar;Helvetier;Völkerwanderung;Altes Ägypten;Christentum;Griechische Mythologie
- Athen|Viele kleine Stadtstaaten (Poleis). Solon mildert 594 v. Chr. die Not der Bauern, Kleisthenes ordnet 508 die Bürgerschaft neu, unter Perikles um 450 entscheidet die Volksversammlung. Losverfahren und Tagegeld öffnen Ämter auch Ärmeren. Ausgeschlossen: Frauen, Sklaven, Zugezogene.
- Sparta und die Kriege|Sparta war ein Kriegerstaat, gestützt auf unfreie Heloten. Gemeinsam wehrten die Griechen die Perser ab (Marathon 490, Salamis 480), danach zerfleischten sich Athen und Sparta im Peloponnesischen Krieg (431 bis 404).
- Rom: Republik|Der Sage nach 753 v. Chr. gegründet, Republik ab etwa 509. Zwei Konsuln für ein Jahr, Senat, Volksversammlungen, Volkstribunen zum Schutz der Plebejer. Prinzipien: befristet, kollegial, kontrolliert.
- Von Caesar zu Augustus|Eroberungen machen Reiche reicher und Bauern arm, Feldherren stützen sich auf eigene Heere. Caesar besiegt 58 v. Chr. die Helvetier bei Bibracte, wird Diktator und 44 v. Chr. ermordet. Octavian wird 27 v. Chr. als Augustus erster Kaiser: Die Form der Republik bleibt, die Macht liegt bei einem.
- Untergang im Westen|Wirtschaftskrise, Bürgerkriege, Druck an den Grenzen, Teilung 395. 476 wird der letzte Kaiser im Westen abgesetzt. Im Osten lebt das Reich bis 1453 weiter.
* Christentum: verfolgt, unter Konstantin 313 geduldet, unter Theodosius 380 Staatsreligion.
+ Vergleiche die attische mit der Schweizer Demokratie.|Gemeinsam: Volk entscheidet Sachfragen direkt. Verschieden: In Athen durften nur männliche Vollbürger mitreden, Ämter wurden gelost, es gab keine Grundrechte gegen die Mehrheit und keine getrennten Gewalten. In der Schweiz wählen alle ab 18 mit Bürgerrecht ein Parlament und stimmen zusätzlich ab.
+ War Augustus Retter oder Totengräber der Republik?|Retter: Er beendet hundert Jahre Bürgerkrieg und sichert Frieden. Totengräber: Er vereinigt Heer, Geld und Ämter auf sich. Ein gutes Urteil trennt seine Selbstdarstellung («Ich habe die Republik wiederhergestellt») von den wirklichen Machtverhältnissen.
~ Warum ging Rom unter? Forscher haben über 200 Gründe gesammelt. Edward Gibbon betonte im 18. Jahrhundert innere Schwäche und Christentum, neuere Arbeiten Klima, Seuchen und den Druck der Hunnen. Andere sprechen lieber von Verwandlung als von Untergang: Sprache, Recht, Kirche und Strassen blieben. Aventicum (Avenches), Augusta Raurica und Vindonissa zeigen das römische Leben in der Schweiz.
? Wer durfte in Athen abstimmen?|Nur erwachsene männliche Vollbürger
? Drei Prinzipien der römischen Republik?|Ämter auf ein Jahr, zu zweit besetzt, kontrolliert
? Was geschah 58 v. Chr. bei Bibracte?|Caesar schlug die auswandernden Helvetier.
? Wer war der erste römische Kaiser?|Augustus, ab 27 v. Chr.
? Was bedeutet 476?|Absetzung des letzten weströmischen Kaisers
? Was brachte das Jahr 313?|Konstantin duldet das Christentum.
? Was waren Heloten?|Unfreie, die für Sparta arbeiten mussten
! Zeichne einen Zeitstrahl und miss: Zwischen den Pyramiden und Caesar liegt mehr Zeit als zwischen Caesar und dir.

# Mittelalter, Reformation und Entdeckungen|Von Burgen und Klöstern zu Buchdruck und Weltmeeren: So entsteht die Neuzeit.|Mittelalter;Karl der Grosse;Kreuzzüge;Pest;Gründung der Eidgenossenschaft;Schlacht bei Morgarten;Marignano;Renaissance;Buchdruck;Kolumbus;Azteken Maya Inka;Reformation;Dreissigjähriger Krieg;Hexenverfolgung;Jeanne d'Arc
- Ordnung der Gesellschaft|Drei Stände: Klerus betet, Adel schützt, Bauern arbeiten. Lehenswesen: Der König gibt Land, der Vasall schwört Treue. Grundherrschaft: Bauern leisten Abgaben und Frondienst und sind an den Boden gebunden.
- Kirche und Kaiser|Karl der Grosse wird 800 Kaiser. Im Investiturstreit kämpfen Papst und Kaiser darum, wer Bischöfe einsetzt (Canossa 1077). Klöster bewahren Bildung und bebauen Land.
- Städte und Krisen|Ab dem 11. Jahrhundert wachsen Städte mit eigenem Recht: «Stadtluft macht frei». Zünfte regeln das Handwerk. Die Pest tötet 1347 bis 1351 etwa ein Drittel der Menschen in Europa, Juden werden grundlos beschuldigt und verfolgt.
- Alte Eidgenossenschaft|Bündnisse zur Sicherung von Frieden und Handel, 1291 der Bundesbrief, 1315 Morgarten, 1386 Sempach. Nach Siegen gegen Burgund (1476/77) endet die Expansion 1515 bei Marignano.
- Reformation|Luther kritisiert 1517 den Ablasshandel, Zwingli erneuert ab 1523 die Kirche in Zürich, Calvin später in Genf. Kern: Gnade, Glaube und Schrift allein. Der Buchdruck (um 1450) verbreitet die Ideen. Folge: Spaltung, Kriege, 1648 der Westfälische Friede, die Eidgenossenschaft scheidet aus dem Reich aus.
- Entdeckungen|1492 erreicht Kolumbus Amerika, 1498 Vasco da Gama Indien. Austausch von Pflanzen, Tieren und Krankheiten. Millionen Indigene sterben an Seuchen, Gewalt und Zwangsarbeit, danach werden Menschen aus Afrika verschleppt.
* Mittelalter: etwa 500 bis 1500. Früh bis etwa 1000, Hoch bis 1250, Spät bis 1500.
+ Warum hatte Luther Erfolg, Jan Hus hundert Jahre früher aber nicht?|Buchdruck verbreitete Flugschriften in Wochen, Fürsten schützten Luther aus eigenem Interesse gegen Kaiser und Papst, der Kaiser war mit Kriegen beschäftigt. Hus wurde 1415 in Konstanz verbrannt.
+ Darf man von der «Entdeckung» Amerikas sprechen?|Aus europäischer Sicht ja, aber dort lebten Millionen Menschen mit eigenen Reichen. Genauer: Ankunft der Europäer oder Beginn der Eroberung. Der Begriff verrät den Standpunkt.
~ Das «finstere Mittelalter» ist eine Erfindung späterer Zeiten. Renaissance-Gelehrte wollten sich davon abheben. Tatsächlich entstanden damals Universitäten, Brillen, mechanische Uhren und Kathedralen. Auch die grossen Hexenverfolgungen fallen vor allem in die Neuzeit, mit Schwerpunkt 1560 bis 1660. Anna Göldi in Glarus wurde 1782 hingerichtet, eine der letzten in Europa, und 2008 rehabilitiert.
? Die drei Stände?|Klerus, Adel, Bauern (und Bürger)
? Was ist ein Lehen?|Land oder Recht, das gegen Treue und Dienst verliehen wird
? Was kritisierte Luther 1517?|Den Ablasshandel
? Zürcher und Genfer Reformator?|Zwingli und Calvin
? Folge von Marignano 1515?|Ende der eidgenössischen Expansion
? Was brachte der Westfälische Friede 1648 der Schweiz?|Unabhängigkeit vom Heiligen Römischen Reich
? Warum verbreitete sich die Reformation schnell?|Dank Buchdruck und schützenden Fürsten
! Verbinde jedes Ereignis mit einem Ort, den du kennst: Kloster St. Gallen, Schloss Chillon, Grossmünster.
`,
geografie: String.raw`
# Karten, Gradnetz und Zeitzonen|Wer Karten liest, versteht Räume. Das ist das Handwerkszeug für alles Weitere.|Kontinente;Ozeane;Schweiz;Kantone;GPS;Jahreszeiten;Höchster Berg der Schweiz;Flüsse der Schweiz;Seen der Schweiz
- Massstab|1 : 25 000 heisst: 1 cm auf der Karte sind 250 m in der Natur, 4 cm sind 1 km. Kleine Zahl hinter dem Doppelpunkt bedeutet grosser Massstab und viele Einzelheiten.
- Höhenlinien|Sie verbinden Punkte gleicher Höhe. Liegen sie eng, ist es steil. Auf der Landeskarte 1 : 25 000 beträgt der Abstand im Flachland 10 m, in den Alpen 20 m. Ein Profil zeichnest du, indem du die Schnittpunkte auf ein Höhenraster überträgst.
- Gradnetz|Breite: 0° am Äquator bis 90° an den Polen. Länge: ab Greenwich bis 180° nach Ost und West. Bern liegt bei rund 47° Nord und 7° Ost. Ein Breitengrad entspricht überall etwa 111 km.
- Zeit|Die Erde dreht sich in 24 Stunden um 360°, also 15° pro Stunde, nach Osten. Reist du nach Osten, stellst du die Uhr vor. An der Datumsgrenze im Pazifik wechselt der Tag.
- Jahreszeiten|Die Erdachse ist um 23.5° geneigt und zeigt immer in dieselbe Richtung. Im Juni ist die Nordhalbkugel der Sonne zugewandt: steilerer Einfall, längere Tage. Der Abstand zur Sonne ist nicht der Grund, im Januar ist er sogar am kleinsten.
- Verzerrung|Eine Kugel lässt sich nicht flach drücken. Die Mercator-Karte stimmt bei den Winkeln, macht aber Flächen zu den Polen hin riesig: Grönland erscheint so gross wie Afrika, ist aber vierzehnmal kleiner.
* Die drei Grossräume der Schweiz: Jura 10 %, Mittelland 30 %, Alpen 60 % der Fläche
+ Auf der Karte 1 : 50 000 misst ein Weg 7 cm. Wie lang ist er, und wie lange brauchst du bei 4 km/h?|7 · 500 m = 3.5 km. Zeit: 3.5 / 4 h, also gut 52 Minuten, dazu Zuschlag für Höhenmeter.
+ In Bern ist es im Winter 14 Uhr. Wie spät ist es in New York (75° West)?|Bern hat MEZ mit Bezug auf 15° Ost. Unterschied 90°, also 6 Stunden: 8 Uhr morgens.
~ Jede Karte wählt aus und setzt Schwerpunkte: Europa steht in der Mitte, Norden oben, beides ist Gewohnheit, nicht Natur. Satelliten und geografische Informationssysteme (GIS) legen heute Ebenen übereinander, etwa Hangneigung, Wald und Schneehöhe zur Lawinenkarte. Swisstopo stellt viele Karten kostenlos im Netz bereit, mit einer Zeitreise zurück bis 1844.
? 1 : 25 000: Wie viel sind 4 cm?|1 km
? Was bedeuten eng liegende Höhenlinien?|Steiles Gelände
? Wie viele Längengrade pro Zeitzone?|15°
? Ursache der Jahreszeiten?|Die um 23.5° geneigte Erdachse
? Welche Verzerrung hat die Mercator-Karte?|Flächen werden zu den Polen hin stark vergrössert.
? Anteile von Jura, Mittelland und Alpen?|Rund 10, 30 und 60 %
? Grosser oder kleiner Massstab: 1 : 10 000?|Grosser Massstab, viele Einzelheiten
! Plan die nächste Wanderung nur mit Karte: Strecke messen, Höhenmeter zählen, Zeit schätzen, danach vergleichen.
`,
wirtschaft: String.raw`
# Einstieg: Geld, Budget und deine Rechte|Wirtschaft und Recht sind Alltag: Handyabo, Lohn vom Ferienjob, Onlinekauf.|Budget;Bedürfnisse;Wirtschaftskreislauf;Wirtschaftssektoren;Geld;Vertrag;Handlungsfähigkeit;Versicherung;Steuern;Influencer;Marketing;Grundrechte
- Bedürfnisse und Knappheit|Bedürfnisse sind fast unbegrenzt, Mittel nicht. Darum muss man wählen. Maslow ordnet sie: Körper, Sicherheit, Zugehörigkeit, Anerkennung, Selbstverwirklichung. Die Reihenfolge ist ein Modell, kein Gesetz.
- Einfacher Kreislauf|Haushalte geben Arbeit und erhalten Lohn, Unternehmen liefern Güter und erhalten den Kaufpreis. Güterstrom und Geldstrom laufen gegeneinander. Erweitert kommen Staat, Banken und Ausland dazu.
- Budget|Einnahmen minus fixe Ausgaben minus Rückstellungen ergibt, was frei bleibt. Zuerst sparen, dann ausgeben. Kredit und Ratenkauf machen Dinge teurer, Schulden bei Jugendlichen beginnen oft mit kleinen Abos.
- Aufgaben des Geldes|Tauschmittel, Wertaufbewahrung, Recheneinheit. Sein Wert beruht auf Vertrauen, nicht auf Gold.
- Deine Rechte|Über Taschengeld und selbst verdienten Lohn darfst du verfügen. Grössere Verträge brauchen die Zustimmung der Eltern, bis du 18 bist. Onlinekäufe kannst du in der Schweiz nicht automatisch widerrufen, anders als in der EU.
* Ökonomisches Prinzip: mit gegebenen Mitteln möglichst viel erreichen oder ein Ziel mit möglichst wenig Mitteln
+ Jemand verdient 800 Franken Lehrlingslohn, gibt 180 für Essen, 70 fürs Handy, 90 für den Zug aus und will 20 % sparen. Was bleibt frei?|800 − 160 (Sparen) − 340 = 300 Franken.
+ Ein T-Shirt kostet reduziert 27 statt 45 Franken. Wie viel Prozent Rabatt? Was ist psychologisch der Trick?|18 / 45 = 40 %. Der durchgestrichene Preis wirkt als Anker, 27 fühlt sich darum billig an, egal was das Shirt wert ist.
~ Werbung in sozialen Medien muss als solche erkennbar sein, sonst kann sie als unlauterer Wettbewerb gelten. Frag dich bei jedem Beitrag: Wer verdient daran? Tricks haben Namen: künstliche Verknappung («nur noch 2 Stück»), sozialer Beweis («schon 5000 verkauft»), Köder-Angebot. Wer sie benennen kann, fällt seltener darauf herein.
? Drei Aufgaben des Geldes?|Tauschmittel, Wertaufbewahrung, Recheneinheit
? Was fliesst im Kreislauf vom Unternehmen zum Haushalt?|Lohn und Güter. Zurück fliessen Arbeit und Kaufpreis.
? Was besagt das ökonomische Prinzip?|Grösster Nutzen mit gegebenen Mitteln oder festes Ziel mit kleinstem Aufwand
? Kann man Onlinekäufe in der Schweiz immer widerrufen?|Nein, nur wenn der Anbieter es freiwillig erlaubt
? Was ist ein Ankerpreis?|Ein hoher Vergleichspreis, der das Angebot günstig wirken lässt
? Zuerst sparen oder zuerst ausgeben?|Zuerst sparen, den Rest einteilen
! Notier zwei Wochen lang jede Ausgabe. Die Überraschung ist fast immer ein kleiner Betrag, der oft vorkommt.
`,
kunst: String.raw`
# Gestalten: Farbe, Raum und Foto|Ob Zeichnung, Handyfoto oder Outfit: Dieselben Regeln entscheiden, ob ein Bild wirkt.|Farbkreis;Goldener Schnitt Kunst;Kunstepochen;Mona Lisa;Bauhaus;RGB-Farben
- Farben mischen|Mit Wasserfarben (subtraktiv) sind Gelb, Blaugrün (Cyan) und Purpur (Magenta) die Grundfarben, zusammen werden sie dunkel. Am Bildschirm (additiv) sind es Rot, Grün und Blau, zusammen ergeben sie Weiss.
- Kontraste|Hell und dunkel, warm und kalt, komplementär (im Farbkreis gegenüber), viel und wenig, leuchtend und trüb. Ein kleiner warmer Fleck in kühler Umgebung zieht den Blick sofort an.
- Tiefe erzeugen|Überschneiden, Verkleinern, nach oben setzen, blasser und bläulicher werden lassen (Luftperspektive). Die Zentralperspektive führt alle Linien, die in die Tiefe laufen, in einen Fluchtpunkt auf dem Horizont. Der Horizont liegt immer auf Augenhöhe.
- Bildaufbau|Drittelregel: Teile das Bild zweimal längs und quer, leg Wichtiges auf die Schnittpunkte. Diagonalen wirken bewegt, Waagrechte ruhig, Dreiecke stabil. Leerraum gibt dem Motiv Kraft.
- Fotografieren|Drei Regler: Blende (kleine Zahl gibt unscharfen Hintergrund), Verschlusszeit (kurz friert ein, lang verwischt), ISO (hoch hilft bei wenig Licht, rauscht aber). Seitliches Licht zeigt Formen, Licht von vorn macht flach.
- Zeichnen lernen|Zuerst grosse Formen und Verhältnisse, dann Einzelheiten. Miss mit dem Stift bei gestrecktem Arm. Schatten in drei Stufen: Licht, Halbton, Kernschatten, dazu der Schlagschatten am Boden.
* Der Kopf ist beim Erwachsenen etwa sieben- bis achtmal in der Körperlänge enthalten, die Augen liegen auf halber Kopfhöhe.
+ Zeichne in Gedanken eine Strasse mit Häusern in Zentralperspektive. Womit beginnst du?|Horizont, dann Fluchtpunkt. Alle Kanten, die nach hinten laufen, zielen darauf. Senkrechte bleiben senkrecht, nach hinten werden die Abstände kleiner.
+ Ein Porträt im Gegenlicht ist zu dunkel. Was kannst du tun?|Auf das Gesicht tippen und dort belichten, die Person drehen, mit etwas Weissem Licht zurückwerfen oder den Umriss bewusst als Silhouette nutzen.
~ Farbe ist nie allein: Derselbe Grauton wirkt auf Schwarz heller als auf Weiss (Simultankontrast). Josef Albers, Lehrer am Bauhaus, zeigte mit einfachen Quadraten, wie stark uns die Nachbarfarbe täuscht. Johannes Itten beschrieb dort sieben Farbkontraste. Beide Ideen helfen dir auch bei Make-up und Kleidung: Nicht die Farbe selbst zählt, sondern was daneben liegt.
? Grundfarben beim Drucken und am Bildschirm?|Cyan, Magenta, Gelb beim Drucken, Rot, Grün, Blau am Bildschirm
? Was besagt die Drittelregel?|Wichtiges liegt auf den Schnittpunkten der Drittellinien.
? Wo liegt der Horizont im Bild?|Immer auf Augenhöhe der Betrachterin
? Vier Mittel, um Tiefe zu erzeugen?|Überschneiden, verkleinern, höher setzen, blasser werden lassen
? Welche Blende gibt einen unscharfen Hintergrund?|Eine kleine Blendenzahl, zum Beispiel f/1.8
? Was sind Komplementärfarben?|Farben, die sich im Farbkreis gegenüberliegen
? Wo sitzen die Augen im Kopf?|Auf halber Höhe
! Mach vom gleichen Motiv zehn Fotos mit zehn verschiedenen Standpunkten. Beim siebten wird es spannend.
`
};
