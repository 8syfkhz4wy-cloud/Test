// Theorie für Physik und Informatik, Aufbau der Zeilen wie in theorie-mathe.js beschrieben
THEORIE.physik = String.raw`
@ Löse immer zuerst mit Buchstaben und setz Zahlen erst am Schluss ein. So siehst du Kürzungen, und Folgefehler bleiben klein.
@ Rechne die Einheiten mit. Kommt bei einer Geschwindigkeit m · s heraus, stimmt die Formel nicht.
@ Zeichne bei jeder Mechanikaufgabe eine Skizze mit allen Kräften. Beschrifte, welcher Körper auf welchen wirkt.
@ Frag bei jeder Aufgabe: Gilt hier ein Erhaltungssatz? Energie und Impuls sparen oft seitenlange Rechnung.
@ Lern zu jeder Formel den Gültigkeitsbereich: s = ½ · a · t² gilt nur bei konstanter Beschleunigung aus der Ruhe.
@ Schätz das Ergebnis vorher. Ein Auto mit 3000 m/s oder ein Mensch mit 5 kW Dauerleistung ist ein Rechenfehler.

# Bewegungen|Ort, Geschwindigkeit und Beschleunigung hängen über Steigung und Fläche in Diagrammen zusammen.|Kinematik;Geschwindigkeit;Beschleunigung;Freier Fall;Wurf;Gleichförmige Bewegung;Weg-Zeit-Diagramm;Bremsweg;Vektor;Bezugssystem
- Diagramme|Die Steigung im s-t-Diagramm ist die Geschwindigkeit, die Steigung im v-t-Diagramm die Beschleunigung. Die Fläche unter der v-t-Kurve ist der Weg. Mit dieser Regel löst du viele Aufgaben ohne Formel.
- Gleichmässig beschleunigt|v = v₀ + a · t, s = v₀ · t + ½ · a · t², v² = v₀² + 2 · a · s. Die dritte Formel hilft, wenn keine Zeit gegeben ist. Bremsen heisst negative Beschleunigung, wenn die Fahrtrichtung positiv gewählt ist.
- Freier Fall|Ohne Luft fallen alle Körper mit g = 9.81 m/s² gleich schnell: h = ½ · g · t² und v = √(2 · g · h). Mit Luftwiderstand steigt die Geschwindigkeit nur bis zu einem Grenzwert, bei dem der Widerstand gleich gross ist wie die Gewichtskraft.
- Wurf|Waagrechte und senkrechte Bewegung laufen unabhängig voneinander. Waagrecht bleibt v konstant, senkrecht wirkt g. Beim schiefen Wurf: vₓ = v₀ · cos α, v_y = v₀ · sin α − g · t. Reichweite auf gleicher Höhe: R = v₀² · sin(2α) / g, am grössten bei 45°.
* Doppelte Geschwindigkeit, vierfacher Bremsweg: s = v² / (2a)
* km/h durch 3.6 ergibt m/s.
+ Ein Auto fährt 90 km/h, die Reaktionszeit ist 1 s, die Verzögerung 7 m/s². Wie lang ist der Anhalteweg?|v = 25 m/s. Reaktionsweg 25 m, Bremsweg 625 / 14 ≈ 44.6 m. Zusammen rund 70 m.
+ Ein Ball rollt mit 3 m/s über eine 0.8 m hohe Tischkante. Wo landet er?|t = √(2 · 0.8 / 9.81) = 0.404 s. x = 3 · 0.404 ≈ 1.21 m von der Kante entfernt. Die Fallzeit hängt nicht von den 3 m/s ab.
~ Dass s die Fläche unter v(t) ist, bedeutet mathematisch: v ist die Ableitung von s und s das Integral von v. Damit rechnest du auch bei veränderlicher Beschleunigung, wo die Schulformeln nicht mehr gelten. Beim Wurf ergibt das Einsetzen von t = x / vₓ die Bahn y = x · tan α − g · x² / (2 · v₀² · cos²α), also eine Parabel.
? Was ist die Fläche unter der v-t-Kurve?|Der zurückgelegte Weg
? Welche Formel verbindet v, a und s ohne Zeit?|v² = v₀² + 2 · a · s
? Welche Beschleunigung hat ein senkrecht hochgeworfener Ball im höchsten Punkt?|9.81 m/s² nach unten. Nur die Geschwindigkeit ist dort null.
? Bei welchem Winkel fliegt ein Ball ohne Luft am weitesten?|45°, wenn Start und Landung auf gleicher Höhe sind.
? Ein Stein fällt 3 s lang. Wie tief?|½ · 9.81 · 9 ≈ 44 m
? Warum landen ein fallender und ein waagrecht geworfener Ball gleichzeitig?|Die senkrechte Bewegung ist bei beiden gleich und unabhängig von der waagrechten.
? 108 km/h in m/s?|30 m/s
! Wähl zuerst eine positive Richtung und schreib sie auf. Die meisten Vorzeichenfehler verschwinden damit.

# Kräfte und Newton|Kräfte ändern Bewegungen. Drei Gesetze reichen, um vom Aufzug bis zur Rakete alles zu erklären.|Kraft;Newtonsche Gesetze;Reibung;Schiefe Ebene;Freikörperbild;Hookesches Gesetz;Masse und Gewicht;Luftwiderstand;Kreisbewegung;Looping;Hebel;Flaschenzug;Schwerpunkt
- Die drei Gesetze|Trägheit: Ohne resultierende Kraft bleibt die Geschwindigkeit nach Betrag und Richtung gleich. Grundgesetz: F_res = m · a. Wechselwirkung: Übt A auf B eine Kraft aus, übt B auf A eine gleich grosse, entgegengesetzte aus. Beide greifen an verschiedenen Körpern an und heben sich darum nicht auf.
- Freikörperbild|Körper herauslösen, alle Kräfte auf ihn einzeichnen: Gewicht, Normalkraft, Reibung, Seil, Feder. Achsen in Richtung der Bewegung legen. Dann pro Achse F_res = m · a aufstellen. Quer zur Bewegung ist die Summe meist null.
- Schiefe Ebene|Die Gewichtskraft zerfällt in die Hangabtriebskraft m · g · sin α und die Komponente senkrecht dazu m · g · cos α. Normalkraft gleich gross wie diese. Ohne Reibung ist a = g · sin α.
- Reibung|Haftreibung passt sich an bis zu einem Höchstwert µ_H · F_N. Gleitreibung ist µ_G · F_N und kleiner. Sie hängt nicht von der Auflagefläche ab. Reibung ist auch nützlich: Ohne sie könntest du nicht gehen.
- Kreisbewegung|Auch bei konstantem Tempo ist es eine Beschleunigung, denn die Richtung ändert. Die Zentripetalkraft F = m · v² / r zeigt zur Mitte. Sie ist keine zusätzliche Kraft, sondern wird von Seil, Reibung oder Gravitation geliefert.
* Hebelgesetz: F₁ · a₁ = F₂ · a₂, wobei a der senkrechte Abstand zur Drehachse ist.
* Masse in kg ist überall gleich, Gewichtskraft in N hängt vom Ort ab.
+ Eine Person mit 60 kg steht im Lift auf einer Waage. Der Lift beschleunigt mit 2 m/s² nach oben. Was zeigt sie?|F_N − m · g = m · a, also F_N = 60 · (9.81 + 2) = 709 N. Die Waage zeigt 709 / 9.81 ≈ 72 kg.
+ Bei welchem Winkel beginnt ein Klotz mit µ_H = 0.5 zu rutschen?|Grenzfall: m · g · sin α = 0.5 · m · g · cos α, also tan α = 0.5 und α ≈ 26.6°. Die Masse kürzt sich weg.
+ Wie schnell muss eine Achterbahn mindestens oben im Looping mit r = 10 m sein?|Im Grenzfall liefert allein das Gewicht die Zentripetalkraft: m · g = m · v² / r. v = √(9.81 · 10) ≈ 9.9 m/s.
~ Zentrifugalkraft gibt es nur für Mitfahrende im drehenden Bezugssystem. Von aussen gesehen willst du einfach geradeaus weiter, und die Autotür drückt dich in die Kurve. Solche Scheinkräfte haben keinen Partner nach dem dritten Gesetz. Auch die Corioliskraft, die Tiefdruckgebiete drehen lässt, ist eine Scheinkraft der rotierenden Erde.
? Warum heben sich Kraft und Gegenkraft nicht auf?|Sie greifen an zwei verschiedenen Körpern an.
? Hangabtriebskraft auf der schiefen Ebene?|m · g · sin α
? Ein Zug fährt konstant 200 km/h geradeaus. Wie gross ist die resultierende Kraft?|Null. Antrieb und Widerstände heben sich auf.
? Wohin zeigt die Beschleunigung bei gleichmässiger Kreisbewegung?|Zum Mittelpunkt
? Was liefert die Zentripetalkraft, wenn ein Auto eine flache Kurve fährt?|Die Haftreibung zwischen Reifen und Strasse
? Was misst eine Waage im beschleunigten Lift?|Die Normalkraft, also m · (g + a) bei Beschleunigung nach oben
? Hooke in einem Satz?|F = D · s: Die Verlängerung einer Feder ist proportional zur Kraft, solange sie nicht überdehnt wird.
? Warum rutscht ein schwerer Klotz nicht früher als ein leichter?|Gewicht und Reibung wachsen gleich mit der Masse, sie kürzt sich weg.
! Frag bei jedem Pfeil: Wer übt diese Kraft aus? Findest du niemanden, gehört der Pfeil nicht ins Bild.

# Energie, Arbeit und Leistung|Energie geht nie verloren, sie wandelt sich nur um. Das ist das stärkste Werkzeug der ganzen Physik.|Energie;Arbeit;Leistung;Kinetische Energie;Potentielle Energie;Spannenergie;Wirkungsgrad;Perpetuum mobile;Pendel;Wasserkraftwerk
- Formen|Lageenergie m · g · h, Bewegungsenergie ½ · m · v², Spannenergie ½ · D · s². Einheit Joule, 1 J = 1 N · m. Bei der Lageenergie wählst du die Nullhöhe selber, nur Unterschiede zählen.
- Arbeit|W = F · s · cos φ, nur der Anteil der Kraft in Wegrichtung zählt. Eine Tasche waagrecht tragen ist physikalisch keine Arbeit an der Tasche, obwohl du müde wirst. Bei veränderlicher Kraft ist die Arbeit die Fläche im F-s-Diagramm, bei der Feder ein Dreieck.
- Energieerhaltung|Ohne Reibung gilt: Summe vorher = Summe nachher. Mit Reibung wird ein Teil zu innerer Energie: E vorher = E nachher + F_R · s. Schreib immer zwei klar benannte Zustände hin.
- Leistung und Wirkungsgrad|P = W / t = F · v, Einheit Watt. Wirkungsgrad = genutzte durch zugeführte Energie, immer kleiner als 1. 1 kWh = 3.6 MJ ist eine Energie, keine Leistung.
* Aus m · g · h = ½ · m · v² folgt v = √(2 · g · h), unabhängig von Masse und Weg.
* Mehrere Umwandlungen hintereinander: Wirkungsgrade multiplizieren.
+ Eine Feder mit D = 200 N/m wird 10 cm gespannt und schiesst eine Kugel von 20 g senkrecht hoch. Wie hoch fliegt sie?|½ · 200 · 0.1² = 1 J. h = 1 / (0.02 · 9.81) ≈ 5.1 m über dem gespannten Zustand.
+ Ein Velofahrer mit Velo (80 kg) fährt mit 15 km/h eine Steigung von 6 % hoch. Welche Leistung braucht er mindestens gegen die Schwerkraft?|v = 4.17 m/s, Höhengewinn pro Sekunde etwa 0.06 · 4.17 = 0.25 m. P = 80 · 9.81 · 0.25 ≈ 196 W.
+ Ein Wasserkraftwerk nutzt 10 m³/s aus 300 m Höhe mit 90 % Wirkungsgrad. Leistung?|P = 0.9 · 10 000 · 9.81 · 300 ≈ 26.5 MW
~ Hinter jeder Erhaltungsgrösse steckt nach Emmy Noether eine Symmetrie. Energie bleibt erhalten, weil die Naturgesetze heute dieselben sind wie morgen. Impuls bleibt erhalten, weil sie hier dieselben sind wie dort. Drehimpuls bleibt erhalten, weil keine Richtung bevorzugt ist. Sie fand dies 1918, zu einer Zeit, als Frauen an der Uni kaum lehren durften.
? Ein Auto fährt doppelt so schnell. Wie ändert sich die Bewegungsenergie?|Sie wird viermal so gross.
? Wann verrichtet eine Kraft keine Arbeit?|Wenn sie senkrecht zum Weg wirkt oder kein Weg zurückgelegt wird.
? Leistung aus Kraft und Geschwindigkeit?|P = F · v
? Unterschied zwischen kW und kWh?|kW ist Leistung, kWh ist Energie: 1 kW während einer Stunde.
? Wirkungsgrad zweier Maschinen mit 80 % und 50 % hintereinander?|0.8 · 0.5 = 40 %
? Wie gross ist die Arbeit der Zentripetalkraft auf einer Kreisbahn?|Null, sie steht immer senkrecht zur Bewegung.
? Wie viel Energie steckt in einer Feder mit D = 100 N/m, die 20 cm gedehnt ist?|½ · 100 · 0.04 = 2 J
! Schreib «Zustand 1» und «Zustand 2» hin und darunter alle Energien. Danach ist die Gleichung nur noch Abschreiben.

# Impuls und Stösse|Bei Stössen bleibt der Impuls immer erhalten, die Bewegungsenergie nur manchmal.|Impuls;Kraftstoss;Unelastischer Stoss;Rakete;Drehimpuls;Kreisel
- Impuls|p = m · v ist ein Vektor. Eine Kraft über eine Zeit ändert ihn: F · Δt = Δp (Kraftstoss). Airbag, Helm und Knie beim Landen verlängern Δt, dadurch sinkt die Kraft.
- Impulserhaltung|Wirken keine äusseren Kräfte, bleibt der Gesamtimpuls gleich. Er gilt bei jedem Stoss, auch wenn Blech verbeult wird. Rückstoss, Rakete und Tintenfisch funktionieren so.
- Unelastischer Stoss|Bleiben die Körper zusammen, ist v' = (m₁ · v₁ + m₂ · v₂) / (m₁ + m₂). Ein Teil der Bewegungsenergie wird zu Wärme und Verformung.
- Elastischer Stoss|Impuls und Bewegungsenergie bleiben erhalten. Nützlich: Die Relativgeschwindigkeit kehrt sich um, v₁ − v₂ = −(v₁' − v₂'). Trifft eine Kugel eine gleich schwere ruhende, tauschen sie die Geschwindigkeiten.
* In zwei Dimensionen gilt die Impulserhaltung für x und y einzeln.
* Drehimpuls L = J · ω: Zieht die Eiskunstläuferin die Arme an, wird J kleiner und sie dreht schneller.
+ Ein Wagen mit 1200 kg und 20 m/s fährt auf einen stehenden mit 800 kg auf, beide bleiben verhakt. Geschwindigkeit und Energieverlust?|v' = 24 000 / 2000 = 12 m/s. Vorher ½ · 1200 · 400 = 240 kJ, nachher ½ · 2000 · 144 = 144 kJ. 96 kJ, also 40 %, gehen in Verformung und Wärme.
+ Ein Ball von 0.4 kg trifft mit 15 m/s auf eine Wand und kommt mit 10 m/s zurück. Der Kontakt dauert 0.02 s. Mittlere Kraft?|Δp = 0.4 · (10 + 15) = 10 kg · m/s, weil sich die Richtung umkehrt. F = 10 / 0.02 = 500 N.
~ Beim ballistischen Pendel braucht man beide Sätze nacheinander: Eine Kugel bleibt im Holzklotz stecken (Impulssatz, Energie geht verloren), dann schwingt der Klotz hoch (Energiesatz, Impuls bleibt nicht erhalten). Wer die Energie von Anfang an gleichsetzt, bekommt eine viel zu kleine Geschwindigkeit. Die Raketengleichung v = u · ln(m₀ / m) zeigt, warum Raketen fast nur aus Treibstoff bestehen.
? Wann ist der Gesamtimpuls erhalten?|Wenn keine äussere Kraft wirkt, bei jedem Stoss, elastisch oder nicht.
? Warum schützt ein Airbag?|Er verlängert die Bremszeit, dadurch sinkt die Kraft bei gleicher Impulsänderung.
? Zwei gleich schwere Kugeln stossen elastisch, eine ruhte. Was passiert?|Die erste bleibt stehen, die zweite fliegt mit ihrer Geschwindigkeit weiter.
? Was bleibt beim unelastischen Stoss nicht erhalten?|Die Bewegungsenergie
? Einheit des Impulses?|kg · m/s oder gleichwertig N · s
? Wie fliegt eine Rakete im leeren Raum?|Sie stösst Gas nach hinten, dessen Impuls gleicht ihren eigenen aus.
? Impulsänderung, wenn 2 kg von +3 m/s auf −3 m/s gehen?|−12 kg · m/s, der Betrag ist 12, nicht 0.
! Achte beim Rückprall aufs Vorzeichen: Die Geschwindigkeiten werden addiert, nicht abgezogen.

# Gravitation und Himmelsmechanik|Dieselbe Kraft lässt den Apfel fallen und hält den Mond auf seiner Bahn.|Gravitation;Keplersche Gesetze;Satellit;Fluchtgeschwindigkeit;Kreisbewegung;Isaac Newton;Gezeiten;Sonnensystem;Schwarzes Loch
- Gravitationsgesetz|F = G · m₁ · m₂ / r² mit G = 6.67 · 10⁻¹¹ N · m²/kg². r ist der Abstand der Mittelpunkte. Doppelter Abstand, ein Viertel der Kraft. An der Oberfläche folgt g = G · M / R².
- Kepler|1. Planeten laufen auf Ellipsen mit der Sonne in einem Brennpunkt. 2. Der Strahl zur Sonne überstreicht in gleichen Zeiten gleiche Flächen, in Sonnennähe geht es also schneller. 3. T² / a³ ist für alle Körper um dieselbe Zentralmasse gleich.
- Kreisbahnen|Die Gravitation ist die Zentripetalkraft: G · M · m / r² = m · v² / r, also v = √(G · M / r). Höhere Satelliten sind langsamer. Aus v oder T eines Mondes lässt sich die Masse des Planeten berechnen.
- Energie im Feld|Weit weg von der Erde gilt m · g · h nicht mehr. Die potentielle Energie ist E = −G · M · m / r. Die Fluchtgeschwindigkeit √(2 · G · M / R) beträgt für die Erde 11.2 km/s.
* Astronauten in der Raumstation sind schwerelos, weil sie zusammen mit ihr frei fallen, nicht weil es dort keine Gravitation gäbe. In 400 km Höhe beträgt g noch rund 8.7 m/s².
+ Auf welcher Höhe kreist ein geostationärer Satellit? G · M = 3.986 · 10¹⁴ m³/s², Erdradius 6370 km.|T = 86 164 s. r³ = G · M · T² / (4π²) = 7.50 · 10²², also r ≈ 42 160 km. Höhe rund 35 800 km.
+ Mars braucht 1.88 Jahre um die Sonne. Wie gross ist sein mittlerer Abstand?|Mit dem dritten Keplerschen Gesetz in Erdeinheiten: a³ = 1.88² = 3.53, a ≈ 1.52 astronomische Einheiten.
~ Newton zeigte mit dem Mond, dass sein Gesetz stimmt: Der Mond ist 60 Erdradien entfernt, also müsste er 3600-mal schwächer fallen als ein Apfel. Aus Umlaufzeit und Abstand ergibt sich 0.0027 m/s², genau 9.81 / 3600. Die Merkurbahn passte trotzdem nicht ganz. Erst Einstein erklärte die kleine Abweichung: Masse krümmt die Raumzeit.
? Wie ändert sich die Gravitationskraft beim dreifachen Abstand?|Sie sinkt auf ein Neuntel.
? Zweites Keplersches Gesetz in Alltagsworten?|Nahe an der Sonne ist der Planet schneller, weit weg langsamer.
? Warum ist man in der Raumstation schwerelos?|Station und Mensch fallen gemeinsam frei um die Erde.
? Wie bestimmt man die Masse der Sonne?|Aus Abstand und Umlaufzeit eines Planeten: M = 4π² · r³ / (G · T²)
? Hängt die Bahngeschwindigkeit eines Satelliten von seiner Masse ab?|Nein, sie kürzt sich weg.
? Fluchtgeschwindigkeit der Erde?|11.2 km/s
? Was gilt bei geostationären Satelliten?|Umlaufzeit gleich Erddrehung, Bahn über dem Äquator, Höhe rund 35 800 km
! Achtung Abstand: r misst man vom Mittelpunkt. Zur Höhe über Boden gehört immer der Radius dazu.

# Wärme und Gase|Temperatur ist Bewegung der Teilchen. Aus dieser Idee folgen Gasgesetze, Motoren und die Richtung der Zeit.|Temperatur;Wärme;Ideales Gas;Zustandsänderungen;Thermodynamik;Wärmekraftmaschine;Wärmeübertragung;Kühlschrank;Wärmeausdehnung;Verdunstung;Luftfeuchtigkeit;Brownsche Bewegung;Schwarzkörperstrahlung
- Temperatur und Wärme|Temperatur misst die mittlere Bewegungsenergie der Teilchen, Wärme ist übertragene Energie. Q = m · c · ΔT. Beim Schmelzen und Verdampfen bleibt die Temperatur gleich, die Energie Q = m · L trennt die Teilchen. Einen Liter Wasser zu verdampfen braucht fast siebenmal so viel Energie, wie ihn von 20 °C auf 100 °C zu erhitzen: 2256 gegen 334 kJ.
- Ideales Gas|p · V = n · R · T mit R = 8.31 J/(mol · K) und T in Kelvin. Isotherm (T gleich): p · V konstant. Isobar (p gleich): V / T konstant. Isochor (V gleich): p / T konstant.
- Erster Hauptsatz|ΔU = Q + W: Die innere Energie ändert durch Wärme und durch Arbeit am Gas. Beim schnellen Zusammendrücken (adiabatisch, Q = 0) wird das Gas heiss, das nutzt der Dieselmotor. Beim Ausdehnen kühlt es ab, so entstehen Wolken.
- Zweiter Hauptsatz|Wärme fliesst von selbst nur von warm nach kalt. Die Entropie eines abgeschlossenen Systems nimmt nie ab. Darum kann keine Maschine Wärme vollständig in Arbeit umwandeln. Höchster Wirkungsgrad nach Carnot: 1 − T_kalt / T_warm.
- Übertragung|Leitung von Teilchen zu Teilchen, Konvektion mit strömendem Stoff, Strahlung auch durch leeren Raum. Die abgestrahlte Leistung wächst mit T⁴.
* 0 K = −273.15 °C ist der absolute Nullpunkt.
* Eine Wärmepumpe holt mit 1 kWh Strom etwa 3 bis 4 kWh Wärme ins Haus, weil sie Wärme verschiebt, statt sie zu erzeugen.
+ Ein Reifen hat bei 10 °C einen absoluten Druck von 3.0 bar. Wie viel bei 50 °C und gleichem Volumen?|p₂ = 3.0 · 323 / 283 ≈ 3.42 bar. Mit Celsius gerechnet käme das Fünffache heraus, das wäre falsch.
+ 200 g Eis von 0 °C kommen in 1 kg Wasser von 30 °C. Endtemperatur? L = 334 kJ/kg|Schmelzen: 0.2 · 334 = 66.8 kJ. Bilanz: 4.18 · 1 · (30 − T) = 66.8 + 4.18 · 0.2 · T. 125.4 − 66.8 = 5.016 · T, also T ≈ 11.7 °C.
~ Boltzmann deutete die Entropie statistisch: S = k · ln W, wobei W zählt, auf wie viele Arten derselbe Zustand möglich ist. Unordnung gewinnt, weil es viel mehr ungeordnete Anordnungen gibt. Dass alle Luft in eine Zimmerecke strömt, ist nicht verboten, nur unvorstellbar unwahrscheinlich. Daraus entsteht der Unterschied zwischen gestern und morgen.
? Zustandsgleichung des idealen Gases?|p · V = n · R · T, T in Kelvin
? Warum bleibt die Temperatur beim Sieden konstant?|Die Energie trennt die Teilchen voneinander, statt sie schneller zu machen.
? Erster Hauptsatz?|ΔU = Q + W, Energie bleibt erhalten.
? Was besagt der zweite Hauptsatz?|Wärme fliesst von selbst nur von warm nach kalt, die Entropie nimmt in abgeschlossenen Systemen nie ab.
? Carnot-Wirkungsgrad zwischen 600 K und 300 K?|1 − 300 / 600 = 50 %
? Drei Arten der Wärmeübertragung?|Leitung, Konvektion, Strahlung
? Ein Gas wird bei gleicher Temperatur auf halbes Volumen gedrückt. Druck?|Doppelt so gross
? Warum kühlt Schweiss?|Beim Verdunsten nimmt Wasser Energie aus der Haut mit.
! Rechne bei Gasen immer zuerst in Kelvin um und schreib es gross an den Rand.

# Elektrische Felder und Stromkreise|Ladungen erzeugen Felder, Felder bewegen Ladungen. Bewegte Ladung im Draht ist Strom.|Elektrische Ladung;Elektrisches Feld;Elektrische Spannung;Elektrischer Strom;Elektrischer Widerstand;Kirchhoffsche Regeln;Reihenschaltung;Kondensator;Elektrische Leistung;Spezifischer Widerstand;Spannungsteiler;Voltmeter und Amperemeter;Stromkreis;Halbleiter
- Coulomb und Feld|F = k · q₁ · q₂ / r² mit k = 8.99 · 10⁹ N · m²/C². Die Feldstärke E = F / q sagt, welche Kraft pro Ladung wirkt. Feldlinien gehen von Plus nach Minus. Im Plattenkondensator ist das Feld überall gleich: E = U / d.
- Spannung|U = W / q: Energie pro Ladung. Eine Ladung, die durch die Spannung U beschleunigt wird, gewinnt q · U. 1 eV = 1.6 · 10⁻¹⁹ J ist die Energie eines Elektrons nach 1 V.
- Stromkreis|I = Q / t, U = R · I. Serie: gleicher Strom, Spannungen und Widerstände addieren sich. Parallel: gleiche Spannung, Ströme addieren sich, 1/R = 1/R₁ + 1/R₂. Der Gesamtwiderstand ist parallel immer kleiner als der kleinste einzelne.
- Kirchhoff|Knotenregel: Was hineinfliesst, fliesst hinaus (Ladung bleibt erhalten). Maschenregel: In jedem Umlauf ist die Summe der Spannungen null (Energie bleibt erhalten).
- Leistung und Kondensator|P = U · I = R · I² = U² / R. Der Kondensator speichert Q = C · U und Energie ½ · C · U². Beim Entladen über R sinkt die Spannung exponentiell mit der Zeitkonstante τ = R · C. Nach 5τ ist er praktisch leer.
* Amperemeter in Serie mit kleinem Innenwiderstand, Voltmeter parallel mit grossem.
* Draht: R = ρ · l / A. Doppelt so lang: doppelter Widerstand. Doppelter Durchmesser: ein Viertel.
+ R₁ = 4 Ω liegt in Serie mit der Parallelschaltung von R₂ = 6 Ω und R₃ = 3 Ω an 12 V. Berechne alle Ströme.|Parallel: 6 · 3 / 9 = 2 Ω. Total 6 Ω, I = 2 A. Am Parallelteil liegen 2 · 2 = 4 V. I₂ = 4/6 = 0.67 A, I₃ = 4/3 = 1.33 A. Summe 2 A stimmt.
+ Ein Elektron wird mit 200 V beschleunigt. Wie schnell wird es?|½ · m · v² = e · U, v = √(2 · 1.6 · 10⁻¹⁹ · 200 / 9.11 · 10⁻³¹) ≈ 8.4 · 10⁶ m/s, knapp 3 % der Lichtgeschwindigkeit.
~ Reale Batterien haben einen Innenwiderstand: U = U₀ − R_i · I. Bei grossem Strom sinkt darum die Klemmenspannung, etwa das Licht im Auto beim Starten. Die grösste Leistung gibt die Quelle ab, wenn der äussere Widerstand gleich dem inneren ist. Übrigens wandern Elektronen im Kupferdraht oft nur Bruchteile eines Millimeters pro Sekunde. Schnell ist das Feld, das sie alle fast gleichzeitig anschiebt.
? Definition der Spannung?|Energie pro Ladung: U = W / q, 1 V = 1 J/C
? Was gilt in der Parallelschaltung?|Gleiche Spannung, Ströme addieren sich, Gesamtwiderstand kleiner als der kleinste.
? Welche Erhaltungssätze stecken in den Kirchhoffschen Regeln?|Knoten: Ladung. Masche: Energie.
? Feldstärke bei 100 V und 2 cm Plattenabstand?|100 / 0.02 = 5000 V/m
? Wie schliesst man ein Amperemeter an?|In Serie, damit der ganze Strom hindurchfliesst.
? Zwei Widerstände von 10 Ω parallel?|5 Ω
? Was bedeutet die Zeitkonstante τ = R · C?|Nach dieser Zeit ist die Spannung beim Entladen auf rund 37 % gesunken.
? Leistung eines Geräts mit 230 V und 4 A?|920 W
! Zeichne die Schaltung um, bis Serie und Parallel offensichtlich sind. Fass dann von innen nach aussen zusammen.

# Magnetismus und Induktion|Ströme erzeugen Magnetfelder, veränderliche Magnetfelder erzeugen Spannung. So kommt der Strom ins Haus.|Magnetismus;Elektromagnet;Lorentzkraft;Elektromagnetische Induktion;Transformator;Wechselstrom;Wirbelstrom;Selbstinduktion;Hall-Effekt;Massenspektrometer;Schwingkreis;Maxwell-Gleichungen;Stromnetz
- Magnetfelder von Strömen|Um einen Draht bilden die Feldlinien Kreise (rechte Hand: Daumen in Stromrichtung). In der langen Spule ist das Feld gleichmässig: B = µ₀ · N · I / l. Ein Eisenkern verstärkt es stark.
- Lorentzkraft|Auf bewegte Ladungen wirkt F = q · v · B · sin α, senkrecht zu v und B. Auf einen Draht: F = B · I · l. Weil die Kraft senkrecht zur Bewegung steht, ändert sie nur die Richtung: Teilchen laufen im Kreis mit r = m · v / (q · B). So trennt das Massenspektrometer Isotope.
- Induktion|Ändert sich der magnetische Fluss Φ = B · A · cos α durch eine Spule, entsteht U = −N · ΔΦ / Δt. Es genügt, B, A oder den Winkel zu ändern. Ein starkes, aber konstantes Feld bewirkt nichts.
- Regel von Lenz|Der Induktionsstrom wirkt seiner Ursache entgegen. Das folgt aus der Energieerhaltung: Sonst gäbe es Energie gratis. Wirbelstrombremsen nutzen das ohne Berührung.
- Wechselstrom und Trafo|Eine drehende Spule liefert eine sinusförmige Spannung. Netz: 230 V Effektivwert, 50 Hz, Scheitelwert 230 · √2 ≈ 325 V. Trafo: U₁ / U₂ = N₁ / N₂. Hochspannung macht den Strom klein, und Leitungsverluste wachsen mit I².
* Ein Trafo funktioniert nur mit Wechselstrom, weil sich der Fluss ändern muss.
+ Eine Leitung mit 5 Ω soll 1 MW übertragen. Vergleiche die Verluste bei 10 kV und bei 100 kV.|10 kV: I = 100 A, Verlust 5 · 100² = 50 kW (5 %). 100 kV: I = 10 A, Verlust 500 W (0.05 %). Zehnfache Spannung, hundertmal kleinere Verluste.
+ Eine Spule mit 200 Windungen und 4 cm² Fläche liegt in einem Feld, das in 0.1 s von 0.5 T auf 0 sinkt. Induzierte Spannung?|ΔΦ = 0.5 · 4 · 10⁻⁴ = 2 · 10⁻⁴ Wb. U = 200 · 2 · 10⁻⁴ / 0.1 = 0.4 V.
~ Maxwell fasste 1865 alles zusammen: Veränderliche Magnetfelder erzeugen elektrische und umgekehrt. Beide zusammen können sich als Welle durch den leeren Raum ausbreiten. Aus zwei Laborkonstanten berechnete er ihre Geschwindigkeit und fand die des Lichts. Damit war klar, dass Licht eine elektromagnetische Welle ist.
? Was braucht es für eine Induktionsspannung?|Eine Änderung des magnetischen Flusses durch die Spule
? Lenzsche Regel?|Der Induktionsstrom wirkt seiner Ursache entgegen.
? Warum ändert die Lorentzkraft das Tempo nicht?|Sie steht senkrecht zur Bewegung und verrichtet keine Arbeit.
? Warum überträgt man Strom mit Hochspannung?|Kleinerer Strom, und die Verluste wachsen mit dem Quadrat des Stroms.
? Trafo mit 1000 und 50 Windungen an 230 V. Ausgangsspannung?|230 · 50 / 1000 = 11.5 V
? Scheitelspannung bei 230 V effektiv?|230 · √2 ≈ 325 V
? Radius der Kreisbahn eines Teilchens im Magnetfeld?|r = m · v / (q · B)
? Warum fällt ein Magnet langsam durch ein Kupferrohr?|Er induziert Wirbelströme, deren Feld ihn bremst.
! Nimm die rechte Hand ernst und übe sie: Daumen Ursache (Strom), Zeigefinger Feld, Mittelfinger Kraft. Bei Elektronen dreht die Richtung um.

# Schwingungen und Wellen|Schall, Licht, Erdbeben und Musik folgen denselben Regeln.|Schwingung;Harmonische Schwingung;Pendel;Resonanz;Dämpfung;Welle;Interferenz;Stehende Welle;Schall;Lautstärke;Dopplereffekt;Musikinstrumente;Optisches Gitter;Polarisation;Echo
- Harmonische Schwingung|Sie entsteht, wenn die Rückstellkraft proportional zur Auslenkung ist. x(t) = A · sin(ω · t) mit ω = 2π · f = 2π / T. Federpendel: T = 2π · √(m / D). Fadenpendel bei kleinen Winkeln: T = 2π · √(l / g), unabhängig von der Masse.
- Resonanz|Regt man ein System mit seiner Eigenfrequenz an, wird die Schwingung gross. Dämpfung begrenzt sie. Schaukeln, Instrumente und Mikrofone nutzen Resonanz, Brücken und Hochhäuser müssen sie vermeiden.
- Wellen|Eine Welle transportiert Energie, keinen Stoff. v = λ · f. Beim Übergang in ein anderes Medium bleibt f gleich, v und λ ändern sich. Transversal: Schwingung quer zur Ausbreitung (Licht), longitudinal: in Richtung der Ausbreitung (Schall). Nur transversale Wellen lassen sich polarisieren.
- Interferenz|Gangunterschied ein ganzes Vielfaches von λ: Verstärkung. Halbzahlig: Auslöschung. Am Doppelspalt und am Gitter gilt für helle Stellen d · sin α = n · λ.
- Stehende Wellen|Hin- und rücklaufende Welle überlagern sich, es entstehen Knoten und Bäuche. Saite: λ = 2l / n. Pfeife mit einem geschlossenen Ende: nur ungerade Obertöne. Das Muster der Obertöne macht den Klang eines Instruments.
* Doppler: Kommt die Quelle näher, steigt die Frequenz, entfernt sie sich, sinkt sie.
* 10 dB mehr bedeuten zehnfache Schallintensität und klingen etwa doppelt so laut.
+ Welche Länge hat ein Pendel mit T = 2 s?|l = g · T² / (4π²) = 9.81 · 4 / 39.5 ≈ 0.99 m. Das Sekundenpendel ist fast genau einen Meter lang.
+ Licht trifft auf ein Gitter mit 500 Linien pro Millimeter. Das erste Maximum erscheint bei 18.5°. Wellenlänge?|d = 1 mm / 500 = 2.0 · 10⁻⁶ m. λ = d · sin 18.5° = 2.0 · 10⁻⁶ · 0.317 ≈ 635 nm, also rotes Licht.
~ Die Schwingungsgleichung m · x'' = −D · x ist eine Differentialgleichung, deren Lösungen Sinus und Kosinus sind. Weil fast jedes System nahe an seiner Ruhelage ungefähr eine solche Kraft hat, taucht die harmonische Schwingung überall auf, von Molekülen bis zu Hochhäusern. Beim Licht zeigt der Doppelspalt mit einzelnen Photonen das Rätsel der Quantenphysik: Jedes trifft an einem Punkt auf, alle zusammen bilden ein Wellenmuster.
? Wovon hängt die Periode eines Fadenpendels ab?|Von Länge und g, nicht von der Masse (kleine Auslenkung).
? Was bleibt beim Übergang in ein anderes Medium gleich?|Die Frequenz
? Bedingung für konstruktive Interferenz?|Gangunterschied n · λ
? Warum lässt sich Schall nicht polarisieren?|Er ist in Luft eine Längswelle und hat keine Querrichtung.
? Grundton einer Saite der Länge l?|λ = 2l, f = v / (2l)
? Wie ändert sich T des Federpendels bei vierfacher Masse?|Es verdoppelt sich.
? Wie viel stärker ist die Intensität bei 80 dB gegenüber 60 dB?|100-mal
? Was ist Resonanz?|Starkes Mitschwingen, wenn die Anregung der Eigenfrequenz entspricht.
! Schreib bei Interferenzaufgaben zuerst den Gangunterschied auf. Alles andere folgt daraus.

# Optik|Lichtstrahlen an Spiegeln und Linsen lassen sich konstruieren und berechnen.|Licht;Reflexion;Brechung;Linse;Linsengleichung;Dispersion;Regenbogen;Glasfaser;Auge;Kurzsichtigkeit;Teleskop;Lochkamera;Elektromagnetisches Spektrum;Farben;Himmel blau;Fata Morgana
- Reflexion und Brechung|Einfallswinkel gleich Ausfallswinkel, beide zum Lot gemessen. Brechung nach Snellius: n₁ · sin α₁ = n₂ · sin α₂. Ins optisch dichtere Medium wird zum Lot hin gebrochen. n = c / v sagt, wievielmal langsamer das Licht dort ist.
- Totalreflexion|Beim Übergang ins dünnere Medium gibt es einen Grenzwinkel mit sin α_G = n₂ / n₁. Darüber wird alles reflektiert. So leitet die Glasfaser Daten, und so glitzert ein Diamant.
- Sammellinse konstruieren|Drei Strahlen: Parallelstrahl geht durch den Brennpunkt, Mittelpunktstrahl gerade durch, Brennpunktstrahl wird parallel. Zwei genügen für das Bild.
- Linsengleichung|1/f = 1/g + 1/b und B / G = b / g. Gegenstand weiter weg als f: reelles, umgekehrtes Bild. Näher als f: virtuelles, aufrechtes, vergrössertes Bild, also eine Lupe. Dann wird b negativ.
- Sehfehler|Kurzsichtig: Das Bild entsteht vor der Netzhaut, eine Zerstreuungslinse hilft. Weitsichtig: Das Bild entstünde dahinter, eine Sammellinse hilft. Dioptrien = 1 / f in Metern.
* Spektrum nach steigender Frequenz: Radio, Mikrowellen, Infrarot, sichtbar, Ultraviolett, Röntgen, Gamma.
* Blau wird stärker gebrochen und stärker gestreut als Rot.
+ Ein Gegenstand steht 30 cm vor einer Linse mit f = 20 cm. Wo entsteht das Bild und wie gross ist es?|1/b = 1/20 − 1/30 = 1/60, also b = 60 cm. Vergrösserung b / g = 2, doppelt so gross, umgekehrt und reell.
+ Ab welchem Winkel wird Licht an der Grenze von Wasser (n = 1.33) zu Luft total reflektiert?|sin α = 1 / 1.33 = 0.752, α ≈ 48.8°
~ Das Fermatsche Prinzip fasst die geometrische Optik in einem Satz: Licht nimmt den Weg, für den es im Vergleich zu benachbarten Wegen die kürzeste (genauer: eine extremale) Zeit braucht. Daraus folgt das Brechungsgesetz, wie bei einer Rettungsschwimmerin, die möglichst lange am Strand rennt, bevor sie ins Wasser springt. Ein Mikroskop kann nichts auflösen, was viel kleiner ist als etwa die halbe Wellenlänge des Lichts. Darum braucht man für Viren Elektronen.
? Brechungsgesetz?|n₁ · sin α₁ = n₂ · sin α₂, Winkel zum Lot
? Bedingung für Totalreflexion?|Licht kommt aus dem dichteren Medium und der Winkel ist grösser als der Grenzwinkel.
? Linsengleichung?|1/f = 1/g + 1/b
? Wann wirkt eine Sammellinse als Lupe?|Wenn der Gegenstand näher ist als die Brennweite.
? Warum ist der Himmel blau?|Kurzwelliges blaues Licht wird an Luftmolekülen viel stärker gestreut.
? Welche Linse hilft bei Kurzsichtigkeit?|Eine Zerstreuungslinse
? Brennweite einer Brille mit +2 Dioptrien?|0.5 m
? Warum sieht ein Pool weniger tief aus?|Licht wird beim Austritt vom Lot weg gebrochen, das Auge verlängert die Strahlen gerade zurück.
! Miss alle Winkel zum Lot, nicht zur Oberfläche. Das ist der klassische Fehler.

# Relativität und Quantenphysik|Bei sehr schnellen und sehr kleinen Dingen gelten neue Regeln, die jeden Alltag bestätigen: vom GPS bis zum Chip.|Relativitätstheorie;Lorentzfaktor;Allgemeine Relativitätstheorie;Quantenphysik;Fotoeffekt;De-Broglie-Wellenlänge;Heisenbergsche Unschärferelation;Spektrallinien;Tunneleffekt;Schrödingers Katze;Laser;Albert Einstein;Quantenverschränkung;GPS
- Zwei Postulate|Die Naturgesetze sind in allen gleichförmig bewegten Systemen gleich, und das Licht hat in allen dieselbe Geschwindigkeit c. Daraus folgt alles andere, auch wenn es dem Gefühl widerspricht.
- Folgen|Mit γ = 1 / √(1 − v²/c²): Bewegte Uhren gehen langsamer (t = γ · t₀), bewegte Körper sind in Fahrtrichtung verkürzt (l = l₀ / γ). Gleichzeitigkeit hängt vom Beobachter ab. Masse ist Energie: E = m · c².
- Fotoeffekt|Licht schlägt Elektronen aus Metall, aber nur oberhalb einer Grenzfrequenz. Helleres Licht bringt mehr Elektronen, nicht schnellere. Einstein erklärte 1905: Licht kommt in Portionen E = h · f. Bilanz: h · f = W_A + E_kin.
- Materiewellen|Auch Teilchen haben eine Wellenlänge: λ = h / p. Elektronen erzeugen am Doppelspalt Streifen. Im Alltag ist λ so winzig, dass man nichts merkt.
- Unschärfe|Ort und Impuls lassen sich nicht gleichzeitig beliebig genau festlegen: Δx · Δp ≥ h / (4π). Das liegt nicht an schlechten Geräten, sondern an der Natur. Die Wellenfunktion gibt nur Wahrscheinlichkeiten an.
- Spektrallinien|Elektronen im Atom haben nur bestimmte Energien. Beim Sprung nach unten wird ein Photon mit genau der Differenz ausgesandt. Wasserstoff: E_n = −13.6 eV / n². Jedes Element hat darum seinen eigenen Strichcode aus Licht.
* h = 6.63 · 10⁻³⁴ J · s. Praktisch: E in eV ≈ 1240 / λ in nm.
+ Myonen leben in Ruhe 2.2 µs und fliegen mit 0.99 c. Wie weit kommen sie aus Sicht der Erde?|γ = 1 / √(1 − 0.9801) ≈ 7.1. Lebensdauer 15.6 µs, Weg ≈ 4.6 km statt 650 m. Darum erreichen viele den Boden.
+ Licht mit 400 nm trifft auf Cäsium mit einer Austrittsarbeit von 2.1 eV. Welche Energie haben die Elektronen höchstens?|E = 1240 / 400 = 3.1 eV. E_kin = 3.1 − 2.1 = 1.0 eV.
+ Welche Wellenlänge sendet Wasserstoff beim Sprung von n = 3 nach n = 2 aus?|ΔE = 13.6 · (1/4 − 1/9) = 1.89 eV. λ = 1240 / 1.89 ≈ 656 nm, rotes Licht.
~ GPS braucht beide Theorien: Wegen der Bewegung gehen die Satellitenuhren täglich um 7 µs nach, wegen der schwächeren Gravitation um 45 µs vor. Ohne Korrektur wüchse der Fehler um rund 10 km pro Tag. Verschränkte Teilchen zeigen Zusammenhänge, die sich mit vorher festgelegten Eigenschaften nicht erklären lassen, das bewiesen Experimente zu den Bellschen Ungleichungen (Nobelpreis 2022). Nachrichten schneller als das Licht schicken kann man damit trotzdem nicht.
? Zwei Postulate der speziellen Relativitätstheorie?|Gleiche Naturgesetze in allen gleichförmig bewegten Systemen, gleiche Lichtgeschwindigkeit für alle
? Was bewirkt helleres Licht beim Fotoeffekt?|Mehr Elektronen, aber nicht schnellere
? Energie eines Photons?|E = h · f = h · c / λ
? De-Broglie-Wellenlänge?|λ = h / p
? Was sagt die Unschärferelation?|Ort und Impuls sind nicht gleichzeitig beliebig genau bestimmt.
? γ bei v = 0.6 c?|1 / √(1 − 0.36) = 1.25
? Wie entstehen Spektrallinien?|Elektronen springen zwischen festen Energien, die Differenz wird als Photon ausgesandt.
? Warum merken wir im Alltag keine Zeitdilatation?|Bei v viel kleiner als c ist γ praktisch 1.
! Beschreib bei Quantenfragen das Experiment und das Ergebnis, bevor du deutest. So bleibt die Antwort sauber.

# Kernphysik und Radioaktivität|Im Kern steckt millionenfach mehr Energie als in chemischen Bindungen.|Radioaktivität;Halbwertszeit;Alphazerfall und Betazerfall;Kernspaltung;Kernfusion;Massendefekt;C-14-Methode;Tschernobyl;Fundamentale Wechselwirkungen;Quark;Standardmodell der Teilchenphysik;Neutrino;Marie Curie;Antimaterie
- Strahlungsarten|Alpha: Heliumkern, Papier hält ihn auf. Beta minus: Elektron aus der Umwandlung eines Neutrons, Aluminium genügt. Gamma: energiereiche Strahlung, Blei oder dicker Beton schwächen sie nur ab. Verschluckt oder eingeatmet ist Alpha am gefährlichsten.
- Zerfallsgleichungen|Alpha: Massenzahl −4, Ordnungszahl −2. Beta minus: Massenzahl gleich, Ordnungszahl +1. Massenzahl und Ladung müssen auf beiden Seiten übereinstimmen.
- Zerfallsgesetz|N(t) = N₀ · (1/2)^(t / T) = N₀ · e^(−λ · t) mit λ = ln 2 / T. Aktivität A = λ · N in Becquerel. Welcher Kern wann zerfällt, ist reiner Zufall, bei vielen Kernen ist das Gesetz trotzdem sehr genau.
- Bindungsenergie|Ein Kern ist leichter als seine Teile. Dieser Massendefekt entspricht nach E = Δm · c² der Bindungsenergie. Pro Nukleon ist sie bei Eisen und Nickel am grössten. Darum liefert bei schweren Kernen die Spaltung Energie, bei leichten die Fusion.
- Kernspaltung nutzen|Ein langsames Neutron spaltet U-235, dabei entstehen zwei Bruchstücke und zwei bis drei Neutronen. Moderator bremst sie, Steuerstäbe fangen sie ab. Kritisch heisst: Genau eines pro Spaltung löst die nächste aus.
- Dosis|Die Energiedosis in Gray misst Energie pro Kilogramm, die Äquivalentdosis in Sievert berücksichtigt die Wirkung. In der Schweiz bekommt man im Schnitt rund 6 mSv pro Jahr, über die Hälfte davon durch Radon.
* 1 u entspricht 931.5 MeV.
+ Eine Holzprobe hat noch 25 % des C-14 eines lebenden Baums (T = 5730 Jahre). Wie alt ist sie?|25 % = (1/2)², also zwei Halbwertszeiten: rund 11 460 Jahre.
+ I-131 hat eine Halbwertszeit von 8 Tagen. Wann ist die Aktivität unter 1 %?|(1/2)^(t/8) = 0.01, t = 8 · ln 100 / ln 2 ≈ 53 Tage
+ Ergänze: U-238 zerfällt durch Alphazerfall, das Produkt durch Betazerfall.|U-238 (92) → Th-234 (90) + He-4. Th-234 (90) → Pa-234 (91) + Elektron + Antineutrino.
~ In der Sonne verschmelzen vier Protonen in mehreren Schritten zu Helium. Die Temperatur im Zentrum reicht nach klassischer Rechnung gar nicht, um die Abstossung zu überwinden. Erst der Tunneleffekt macht es möglich. Pro Sekunde verliert die Sonne gut 4 Millionen Tonnen Masse als Licht. Protonen und Neutronen bestehen selber aus je drei Quarks. Fast ihre ganze Masse stammt nicht von den Quarks, sondern aus der Energie der starken Kraft.
? Was hält Alphastrahlung auf?|Schon ein Blatt Papier oder die äusserste Hautschicht
? Was ändert sich beim Beta-minus-Zerfall?|Ein Neutron wird zum Proton, die Ordnungszahl steigt um 1.
? Zerfallsgesetz mit Halbwertszeit?|N(t) = N₀ · (1/2)^(t / T)
? Was ist der Massendefekt?|Der Kern ist leichter als die Summe seiner Teile, die Differenz ist die Bindungsenergie.
? Bei welchen Kernen liefert Fusion Energie?|Bei leichten, bis etwa zum Eisen
? Aufgabe des Moderators?|Er bremst Neutronen, langsame spalten U-235 besser.
? Was bleibt nach fünf Halbwertszeiten?|1/32, rund 3 %
? Unterschied zwischen Becquerel und Sievert?|Becquerel: Zerfälle pro Sekunde. Sievert: Wirkung auf den Menschen.
? Woraus besteht ein Proton?|Aus zwei Up-Quarks und einem Down-Quark
! Unterscheide bestrahlt und kontaminiert: Bestrahltes strahlt danach in der Regel nicht selber, Kontaminiertes trägt radioaktiven Stoff mit sich.
`;
THEORIE.informatik = String.raw`
@ Programmieren lernt man nur beim Programmieren. Schreib jeden Tag zehn Zeilen, lieber klein und fertig als gross und halb.
@ Führ Code auf Papier aus: Zeichne eine Tabelle mit allen Variablen und spiel jede Zeile durch. Genau das wird geprüft.
@ Lies Fehlermeldungen von unten nach oben. In der letzten Zeile steht der Fehler, darüber der Ort.
@ Teste immer die Ränder: leere Liste, ein Element, null, negative Zahl, sehr gross.
@ Erklär einen Algorithmus jemandem ohne Computer, mit Karten oder Münzen. Was du so erklären kannst, vergisst du nicht.
@ Lass dir von KI Code erklären, aber schreib die Lösung danach selber aus dem Kopf. Sonst lernst du nur Kopieren.

# Zahlen, Zeichen und Daten im Computer|Alles im Computer ist eine Folge von 0 und 1. Erst eine Abmachung macht daraus Zahl, Text oder Bild.|Bit und Byte;Binärsystem;Zweierkomplement;Gleitkommazahl;ASCII;RGB-Farben;Pixel;Datenkompression;Huffman-Code;QR-Code
- Stellenwertsysteme|Binär hat Stellenwerte 1, 2, 4, 8, 16 und so weiter. 1011₂ = 8 + 2 + 1 = 11. Von dezimal zu binär: fortlaufend durch 2 teilen und die Reste von unten nach oben lesen. Hexadezimal fasst je vier Bit zusammen: 1111 1010₂ = FA₁₆ = 250.
- Negative Zahlen|Im Zweierkomplement drehst du alle Bits um und addierst 1. Mit 8 Bit reicht der Bereich von −128 bis 127. Vorteil: Addieren funktioniert ohne Sonderregeln. Wird das Ergebnis zu gross, springt es ins Negative (Überlauf).
- Kommazahlen|Gleitkommazahlen speichern Vorzeichen, Exponent und Mantisse. 0.1 ist binär ein unendlicher Bruch und wird gerundet. Darum ergibt 0.1 + 0.2 nicht genau 0.3. Vergleiche Kommazahlen nie mit ==, sondern prüfe, ob der Unterschied winzig ist. Geld rechnet man in Rappen.
- Text und Bild|ASCII nutzt 7 Bit für 128 Zeichen, Unicode kennt Zeichen aller Schriften, UTF-8 speichert sie mit 1 bis 4 Byte. Ein Bild mit 1000 × 1000 Pixeln in RGB braucht unkomprimiert 3 MB.
- Kompression|Verlustfrei (PNG, ZIP): Original bleibt genau erhalten, etwa durch Lauflängen oder Huffman-Codes, bei denen häufige Zeichen kurze Codes bekommen. Verlustbehaftet (JPEG, MP3): Es fällt weg, was wir kaum wahrnehmen.
* n Bit ergeben 2ⁿ Möglichkeiten. 8 Bit: 256. 10 Bit: 1024.
+ Stelle −20 im Zweierkomplement mit 8 Bit dar.|20 = 0001 0100. Umdrehen: 1110 1011. Plus 1: 1110 1100. Probe: −128 + 64 + 32 + 8 + 4 = −20.
+ Wie gross ist eine Minute Musik in CD-Qualität (44 100 Werte pro Sekunde, 16 Bit, stereo) unkomprimiert?|44 100 · 2 Byte · 2 · 60 = 10 584 000 Byte ≈ 10.6 MB. Als MP3 mit 128 kbit/s sind es noch rund 1 MB.
~ Shannon zeigte 1948, wie viel Information in einer Quelle steckt: Die Entropie H = −Summe über p · log₂ p gibt an, wie viele Bit pro Zeichen im Schnitt mindestens nötig sind. Kein verlustfreies Verfahren kommt darunter. Darum lässt sich ein ZIP nicht nochmals zippen, und darum gibt es kein Verfahren, das jede Datei kleiner macht: Es gibt schlicht mehr lange als kurze Dateien.
? Rechne 1101₂ ins Dezimalsystem um.|13
? 45 binär?|101101
? Wie bildest du das Zweierkomplement?|Alle Bits umdrehen, dann 1 addieren.
? Warum ist 0.1 + 0.2 nicht genau 0.3?|0.1 und 0.2 sind binär unendliche Brüche und werden gerundet.
? Wie viele Farben gibt es mit 24 Bit?|2²⁴ ≈ 16.8 Millionen
? Unterschied zwischen verlustfrei und verlustbehaftet?|Verlustfrei lässt sich das Original exakt wiederherstellen, verlustbehaftet nicht.
? Idee des Huffman-Codes?|Häufige Zeichen bekommen kurze, seltene lange Codes.
! Lern die Zweierpotenzen bis 1024 auswendig. Damit rechnest du Umwandlungen im Kopf.

# Programmieren: Bausteine|Variablen, Verzweigungen, Schleifen und Funktionen reichen, um jedes berechenbare Problem zu lösen.|Programmieren;Variable Informatik;Verzweigung;Schleife Programmieren;Funktion Programmieren;Array;Debugging;Rekursion;Algorithmus;Regulärer Ausdruck
- Variablen und Typen|Eine Variable ist ein Name für einen Wert. = heisst «wird zu», == heisst «ist gleich». Wichtige Typen: ganze Zahl, Kommazahl, Text, Wahrheitswert, Liste. In Python ist "3" + "4" gleich "34", weil es Texte sind.
- Steuern|if, elif, else wählen einen Weg. for läuft über eine Liste oder einen Bereich, wenn die Anzahl feststeht. while läuft, solange eine Bedingung stimmt. In range(5) kommen 0, 1, 2, 3, 4 vor, also fünf Werte ohne die 5.
- Funktionen|Sie bekommen Parameter und geben mit return einen Wert zurück. print zeigt nur etwas an, das Programm kann damit nicht weiterrechnen. Lokale Variablen gelten nur innerhalb der Funktion. Eine gute Funktion tut genau eine Sache.
- Listen|Der Index beginnt bei 0, das letzte Element hat len(liste) − 1. In Python sind b = a und Listen eine Falle: Beide Namen zeigen auf dieselbe Liste. Eine Kopie macht a[:] oder a.copy().
- Rekursion|Eine Funktion ruft sich selber mit einem kleineren Problem auf. Sie braucht einen Basisfall, sonst endet sie nie. Beispiel: fak(0) = 1, sonst fak(n) = n · fak(n − 1).
* Fehlerarten: Syntaxfehler (startet nicht), Laufzeitfehler (bricht ab), logischer Fehler (falsches Ergebnis ohne Meldung).
* n % 2 == 0 prüft, ob n gerade ist. n // 10 schneidet die letzte Ziffer ab.
+ Was gibt das Programm aus? s = 0; for i in range(1, 6): if i % 2 == 1: s = s + i; print(s) am Schluss|i läuft von 1 bis 5. Ungerade sind 1, 3 und 5. Ausgabe: 9.
+ Beschreibe eine Funktion, die das grösste Element einer Liste findet, ohne max zu benutzen.|Setze best auf das erste Element. Geh alle weiteren durch: Ist x grösser als best, wird best zu x. Am Schluss best zurückgeben. Fehler wäre, mit best = 0 zu beginnen: Bei lauter negativen Zahlen käme 0 heraus.
+ Verfolge fib(4) mit fib(n) = fib(n−1) + fib(n−2), fib(0) = 0, fib(1) = 1. Wie viele Aufrufe gibt es?|Ergebnis 3. Aufrufe: fib(4), 3, 2, 1, 0, 1, 2, 1, 0, also 9. Vieles wird doppelt berechnet, bei fib(40) sind es schon über 300 Millionen.
~ Eine Schleifeninvariante ist eine Aussage, die vor und nach jedem Durchlauf stimmt. Beim Maximum lautet sie: «best ist das grösste der bisher angesehenen Elemente.» Stimmt sie am Anfang, bleibt sie bei jedem Schritt erhalten und folgt am Ende daraus das Gewünschte, ist das Programm bewiesen richtig. Das ist vollständige Induktion in der Informatik. Tests zeigen nur, dass Fehler da sind, nie, dass keine da sind.
? Unterschied zwischen = und ==?|= weist einen Wert zu, == vergleicht.
? Unterschied zwischen print und return?|print zeigt an, return gibt den Wert ans Programm zurück.
? Welche Werte liefert range(2, 10, 3)?|2, 5, 8
? Was braucht jede Rekursion?|Einen Basisfall und einen Schritt, der das Problem kleiner macht.
? Letzter Index einer Liste mit 7 Elementen?|6
? Was ist ein logischer Fehler?|Das Programm läuft, liefert aber ein falsches Ergebnis.
? Was ergibt 17 % 5 und 17 // 5?|2 und 3
? Wann for, wann while?|for bei bekannter Anzahl oder zum Durchlaufen, while solange eine Bedingung gilt.
! Schreib vor dem Code drei Zeilen in normaler Sprache: Eingabe, Vorgehen, Ausgabe.

# Algorithmen und Laufzeit|Zwei Programme lösen dasselbe Problem. Das eine braucht eine Sekunde, das andere länger als das Alter des Universums.|Laufzeit;Sortieralgorithmen;Binäre Suche;Greedy-Algorithmus;Dynamische Programmierung;Graph Informatik;P-NP-Problem;Monte-Carlo-Methode;Algorithmus;Suchbaum
- O-Notation|Sie beschreibt, wie die Zahl der Schritte mit der Eingabe n wächst. Konstante Faktoren und kleinere Glieder fallen weg: 3n² + 5n ist O(n²). Reihenfolge: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!).
- Suchen|Lineare Suche prüft eines nach dem anderen: O(n). Binäre Suche halbiert jedes Mal: O(log n), braucht aber sortierte Daten. Eine Million Einträge: höchstens 20 Vergleiche.
- Sortieren|Bubble, Selection und Insertion Sort: O(n²). Merge Sort teilt, sortiert beide Hälften und fügt zusammen: immer O(n log n), braucht zusätzlichen Speicher. Quicksort teilt nach einem Pivot: im Schnitt O(n log n), im schlimmsten Fall O(n²). Schneller als n log n geht es durch blosses Vergleichen nicht.
- Strategien|Teile und herrsche: in kleinere Probleme zerlegen. Greedy: immer das im Moment Beste nehmen, schnell, aber nicht immer optimal. Dynamische Programmierung: Teilergebnisse speichern, statt sie neu zu berechnen. Backtracking: ausprobieren und bei Sackgassen zurückgehen, wie beim Sudoku.
- Graphen|Knoten und Kanten modellieren Strassen, Freundschaften, das Web. Breitensuche findet kürzeste Wege nach Anzahl Kanten, Dijkstra solche mit Gewichten, solange keines negativ ist. So rechnen Navigationsgeräte.
* Zwei ineinander geschachtelte Schleifen über n: meist O(n²).
+ Ein O(n²)-Programm braucht für 1000 Einträge 1 Sekunde. Wie lange für 100 000?|100-mal mehr Daten, 100² = 10 000-mal mehr Zeit: rund 2.8 Stunden. Ein O(n log n)-Verfahren bräuchte nur etwa 170-mal länger.
+ Wechselgeld 6 mit Münzen 1, 3, 4. Was macht Greedy, was ist optimal?|Greedy nimmt 4 + 1 + 1, drei Münzen. Optimal ist 3 + 3, zwei Münzen. Bei den Schweizer Münzen führt Greedy immer zum besten Ergebnis.
~ P umfasst Probleme, die sich in polynomieller Zeit lösen lassen. NP umfasst jene, deren Lösung sich so schnell prüfen lässt. Ein ausgefülltes Sudoku prüft man rasch, das Lösen grosser Sudokus ist schwer. Ob P = NP gilt, ist eine der sieben Millennium-Fragen mit einer Million Dollar Preisgeld. NP-vollständige Probleme hängen alle zusammen: Wer eines schnell löst, löst alle, auch das Problem des Handlungsreisenden.
? Voraussetzung für die binäre Suche?|Die Daten müssen sortiert sein.
? Laufzeit von Merge Sort?|Immer O(n log n)
? Wie viele Vergleiche braucht die binäre Suche bei 1000 Einträgen höchstens?|10, denn 2¹⁰ = 1024
? Vereinfache O(5n² + 100n + 7).|O(n²)
? Wann versagt ein Greedy-Verfahren?|Wenn die lokal beste Wahl nicht zur insgesamt besten führt.
? Idee der dynamischen Programmierung?|Teilergebnisse speichern und wiederverwenden
? Was berechnet Dijkstra?|Kürzeste Wege in einem Graphen ohne negative Gewichte
? Was heisst NP?|Eine Lösung lässt sich in polynomieller Zeit überprüfen.
! Spiel Sortierverfahren mit sieben Jasskarten durch und notier nach jedem Durchgang die Reihenfolge. So wird es geprüft.

# Datenstrukturen und Objekte|Die passende Struktur macht aus einem langsamen Programm ein schnelles.|Array;Stapel und Schlange;Suchbaum;Graph Informatik;Objektorientierte Programmierung;Vererbung Informatik;Hashfunktion;Cache
- Liste, Stapel, Schlange|Array: direkter Zugriff über den Index, Einfügen in der Mitte ist teuer. Verkettete Liste: Einfügen billig, Suchen teuer. Stapel (Stack): zuletzt hinein, zuerst heraus, wie «Rückgängig». Schlange (Queue): zuerst hinein, zuerst heraus, wie ein Druckauftrag.
- Wörterbuch|Eine Hashtabelle berechnet aus dem Schlüssel direkt den Speicherplatz. Suchen, Einfügen und Löschen brauchen im Schnitt O(1). Treffen zwei Schlüssel denselben Platz, ist das eine Kollision, die man zum Beispiel mit kleinen Listen löst.
- Bäume|Im binären Suchbaum steht links Kleineres, rechts Grösseres. Suchen braucht O(log n), wenn er ausgeglichen ist. Fügt man sortierte Daten ein, wird er zur Kette mit O(n). Durchlaufen «links, Wurzel, rechts» gibt die sortierte Reihenfolge.
- Objektorientierung|Eine Klasse ist der Bauplan, ein Objekt das gebaute Ding. Attribute sind Eigenschaften, Methoden Fähigkeiten. Kapselung: Daten nur über Methoden ändern. Vererbung: Eine Unterklasse übernimmt und ergänzt. Polymorphie: Derselbe Aufruf tut je nach Objekt das Passende.
* «Ist ein» spricht für Vererbung (Katze ist ein Tier), «hat ein» für ein Attribut (Auto hat einen Motor).
+ Füge 50, 30, 70, 20, 40, 60 in einen leeren Suchbaum ein. Wie sieht er aus, und wie findest du 40?|Wurzel 50, links 30 mit Kindern 20 und 40, rechts 70 mit linkem Kind 60. Suche: 50 (kleiner, links), 30 (grösser, rechts), 40. Drei Vergleiche.
+ Prüfe mit einem Stapel, ob ([)] richtig geklammert ist.|( drauf, [ drauf. Bei ) liegt [ oben, das passt nicht. Falsch geklammert. Bei ([]) wäre am Ende alles abgebaut.
~ Eine gute Datenstruktur garantiert etwas. AVL- und Rot-Schwarz-Bäume richten sich nach jedem Einfügen selber wieder aus, ihre Höhe bleibt immer in O(log n). Datenbanken nutzen B-Bäume mit Hunderten Kindern pro Knoten, weil jeder Zugriff auf die Festplatte viel langsamer ist als einer im Arbeitsspeicher. Oft ist der Tausch «mehr Speicher gegen weniger Zeit» die eigentliche Entscheidung.
? Unterschied zwischen Stack und Queue?|Stack: zuletzt hinein, zuerst heraus. Queue: zuerst hinein, zuerst heraus.
? Unterschied zwischen Klasse und Objekt?|Klasse ist der Bauplan, Objekt ein konkretes Exemplar.
? Wann wird ein Suchbaum langsam?|Wenn sortierte Daten eingefügt werden, er wird zur Kette.
? Durchschnittliche Suchzeit in einer Hashtabelle?|O(1)
? Was ist Kapselung?|Daten sind geschützt und werden nur über Methoden verändert.
? Was ist Polymorphie?|Derselbe Methodenaufruf verhält sich je nach Klasse des Objekts anders.
? Welche Struktur steckt hinter «Rückgängig»?|Ein Stapel
! Frag bei jeder Aufgabe: Was mache ich am häufigsten, suchen, einfügen oder sortieren? Danach wählst du die Struktur.

# Logik und Aufbau des Computers|Aus Milliarden Schaltern, die nur an und aus kennen, entsteht ein Gerät, das alles berechnen kann, was sich berechnen lässt.|Logische Gatter;De Morgansche Gesetze;Halbaddierer;Computer Aufbau;EVA-Prinzip;Betriebssystem;Cache;Compiler;Mooresches Gesetz;Aussagenlogik;Endlicher Automat;Turingmaschine;Halteproblem
- Boolesche Logik|AND ist wahr, wenn beide wahr sind. OR, wenn mindestens eines. XOR, wenn genau eines. NOT dreht um. De Morgan: NOT(A AND B) = NOT A OR NOT B. Mit NAND allein lässt sich jede Schaltung bauen.
- Vom Gatter zum Rechner|Halbaddierer: Summe = A XOR B, Übertrag = A AND B. Der Volladdierer nimmt zusätzlich den Übertrag der vorherigen Stelle dazu. Acht davon addieren ein Byte. Ein Flipflop merkt sich ein Bit, daraus baut man Speicher.
- Von Neumann|Rechenwerk, Steuerwerk, Speicher, Ein- und Ausgabe. Programm und Daten liegen im selben Speicher. Der Prozessor wiederholt: Befehl holen, entschlüsseln, ausführen. Weil der Speicher langsamer ist als der Prozessor, gibt es Caches.
- Von der Sprache zur Maschine|Ein Compiler übersetzt das ganze Programm vorher, ein Interpreter führt es laufend aus. Das Betriebssystem verteilt Rechenzeit, Speicher und Geräte an die Programme.
- Automaten|Ein endlicher Automat hat Zustände, Übergänge, einen Start und Endzustände. Billettautomat und Ampel sind Beispiele. Er kann nicht beliebig weit zählen: Ob es gleich viele a wie b gibt, erkennt er nicht. Die Turingmaschine hat zusätzlich ein unendliches Band und kann alles, was ein Computer kann.
* Wahrheitstabelle mit n Variablen: 2ⁿ Zeilen
+ Vereinfache: NOT(NOT A OR B).|Mit De Morgan: A AND NOT B
+ Zeige mit einer Tabelle, dass A XOR B dasselbe ist wie (A OR B) AND NOT(A AND B).|00: 0 und 1 gibt 0. 01: 1 und 1 gibt 1. 10: 1 und 1 gibt 1. 11: 1 und 0 gibt 0. Das ist genau XOR.
~ Turing bewies 1936, dass kein Programm für jedes beliebige Programm entscheiden kann, ob es irgendwann anhält. Die Idee: Gäbe es einen solchen Prüfer, könnte man ein Programm bauen, das genau das Gegenteil seiner Vorhersage tut, ein Widerspruch. Es gibt also klar gestellte Fragen, die kein Computer je allgemein beantworten kann, egal wie schnell er wird.
? Wann ist XOR wahr?|Wenn genau eine der beiden Eingaben wahr ist.
? Zweites Gesetz von De Morgan?|NOT(A OR B) = NOT A AND NOT B
? Ausgänge des Halbaddierers bei 1 und 1?|Summe 0, Übertrag 1
? Vier Teile des Von-Neumann-Rechners?|Rechenwerk, Steuerwerk, Speicher, Ein- und Ausgabe
? Unterschied zwischen Compiler und Interpreter?|Compiler übersetzt vorher alles, Interpreter führt laufend aus.
? Wozu dient der Cache?|Häufig gebrauchte Daten liegen in schnellem Speicher nahe am Prozessor.
? Was besagt das Halteproblem?|Kein Programm kann für alle Programme entscheiden, ob sie anhalten.
! Schreib bei Schaltungen an jede Leitung den Zwischenwert. So findest du Fehler in Sekunden.

# Netzwerke und Internet|Was passiert in der halben Sekunde, nachdem du eine Adresse eingetippt hast?|Internet;IP-Adresse;Schichtenmodell;TCP und UDP;HTTP und HTTPS;HTML und CSS;Cookies;Cloud;VPN;DDoS-Angriff
- Der Weg einer Anfrage|1. DNS übersetzt den Namen in eine IP-Adresse. 2. Der Browser baut mit TCP eine Verbindung auf. 3. TLS prüft das Zertifikat und handelt einen Schlüssel aus. 4. HTTP schickt die Anfrage (GET). 5. Der Server antwortet mit Status 200 und der Seite. 6. Der Browser zeichnet sie aus HTML, CSS und JavaScript.
- Schichten|Anwendung (HTTP, DNS, SMTP), Transport (TCP, UDP), Internet (IP), Netzzugang (Ethernet, WLAN). Jede Schicht verpackt die Daten der oberen in einen eigenen Umschlag. Darum kann man das WLAN austauschen, ohne den Browser zu ändern.
- TCP und UDP|TCP nummeriert Pakete, bestätigt sie und schickt verlorene nochmals. Gut für Seiten, Mails und Dateien. UDP schickt ohne Kontrolle, dafür ohne Wartezeit. Gut für Anrufe und Spiele.
- IP-Adressen|IPv4 hat 32 Bit, also rund 4.3 Milliarden Adressen, zu wenig für alle. IPv6 hat 128 Bit. Zu Hause teilen sich alle Geräte eine öffentliche Adresse (NAT). Pakete suchen ihren Weg einzeln, fällt ein Router aus, nehmen sie einen anderen.
* Status: 200 in Ordnung, 301 umgezogen, 403 verboten, 404 nicht gefunden, 500 Fehler im Server
* Internet ist das Netz, das Web nur einer seiner Dienste.
+ Wie viele Geräte passen in das Netz 192.168.1.0/24?|32 − 24 = 8 Bit für Geräte, 2⁸ = 256 Adressen. Zwei sind reserviert (Netz und Broadcast), bleiben 254.
+ Ein Film von 4 GB wird mit 100 Mbit/s geladen. Wie lange dauert es mindestens?|4 GB = 32 000 Mbit. 32 000 / 100 = 320 s, gut 5 Minuten. Achtung: Bit und Byte unterscheiden sich um Faktor 8.
~ Das Internet hat keine Zentrale. Rund 100 000 unabhängige Netze (autonome Systeme) sagen einander über BGP, welche Adressen sie erreichen. Das macht es robust, aber auch verletzlich: Eine falsche Ankündigung kann ganze Dienste verschwinden lassen, wie beim sechsstündigen Ausfall von Facebook im Oktober 2021. Bandbreite und Verzögerung sind zweierlei: Ein Satellit in 36 000 km Höhe kann viel übertragen und braucht trotzdem rund eine halbe Sekunde für hin und zurück.
? Aufgabe von DNS?|Namen in IP-Adressen übersetzen
? Vier Schichten des Internetmodells?|Anwendung, Transport, Internet, Netzzugang
? Wann ist UDP besser als TCP?|Wenn Tempo wichtiger ist als Vollständigkeit, etwa bei Anrufen und Spielen
? Was bedeutet Status 404?|Die Seite wurde auf dem Server nicht gefunden.
? Unterschied zwischen Internet und Web?|Das Internet ist das Netz, das Web ein Dienst darin.
? Was macht das S in HTTPS?|TLS verschlüsselt die Verbindung und prüft die Echtheit des Servers.
? Wie lange dauern 100 MB bei 80 Mbit/s?|800 Mbit / 80 = 10 s
! Erzähl den Weg einer Anfrage laut in sechs Schritten. Diese Frage kommt mündlich fast immer.

# Datenbanken|Daten ordentlich speichern heisst: jede Tatsache genau einmal.|Datenbank;SQL-Abfrage;Normalisierung Datenbank;Tabellenkalkulation;Datenschutz
- Relationales Modell|Eine Tabelle pro Ding, eine Zeile pro Eintrag, eine Spalte pro Eigenschaft. Der Primärschlüssel bezeichnet eine Zeile eindeutig. Ein Fremdschlüssel verweist auf den Primärschlüssel einer anderen Tabelle.
- Beziehungen|1:1 (Person und Pass), 1:n (Klasse und Lernende: Fremdschlüssel auf der n-Seite), m:n (Lernende und Kurse: braucht eine Zwischentabelle mit zwei Fremdschlüsseln).
- SQL lesen|SELECT welche Spalten, FROM welche Tabelle, JOIN … ON verbindet, WHERE filtert Zeilen, GROUP BY fasst zusammen, HAVING filtert Gruppen, ORDER BY sortiert. WHERE wirkt vor dem Gruppieren, HAVING danach.
- Normalformen|1NF: In jedem Feld steht nur ein Wert. 2NF: Jede Spalte hängt vom ganzen Schlüssel ab. 3NF: Keine Spalte hängt von einer anderen ab, die kein Schlüssel ist. Ziel ist, Widersprüche beim Ändern, Einfügen und Löschen zu vermeiden.
* COUNT, SUM, AVG, MIN und MAX rechnen über Gruppen.
+ Tabelle note(name, fach, wert). Gesucht sind alle Fächer mit einem Schnitt über 5.|SELECT fach, AVG(wert) FROM note GROUP BY fach HAVING AVG(wert) > 5;
+ In einer Tabelle steht bei jeder Bestellung Name und Adresse der Kundin. Was ist das Problem, was die Lösung?|Beim Umzug muss man viele Zeilen ändern, vergisst man eine, widersprechen sich die Daten. Lösung: Tabelle Kundin mit Schlüssel, in der Bestellung nur der Fremdschlüssel.
~ Transaktionen halten Daten auch bei Abstürzen richtig, kurz ACID: atomar (ganz oder gar nicht), konsistent, isoliert, dauerhaft. Bei einer Überweisung darf nie nur die Abbuchung geschehen. Sehr grosse verteilte Systeme müssen bei einem Netzausfall wählen: immer antworten oder immer richtig antworten (CAP-Theorem). Ein Bankkonto wählt anders als eine Anzeige von Likes.
? Wozu dient ein Primärschlüssel?|Er bezeichnet jede Zeile eindeutig.
? Wie setzt man eine m:n-Beziehung um?|Mit einer Zwischentabelle, die zwei Fremdschlüssel enthält
? Unterschied zwischen WHERE und HAVING?|WHERE filtert Zeilen vor dem Gruppieren, HAVING filtert Gruppen danach.
? Was macht ein JOIN?|Er verbindet Zeilen zweier Tabellen über gleiche Werte.
? Was verlangt die erste Normalform?|In jedem Feld steht genau ein Wert.
? Was heisst atomar bei Transaktionen?|Alles wird ausgeführt oder gar nichts.
? Warum vermeidet man doppelte Daten?|Beim Ändern entstehen sonst Widersprüche.
! Zeichne zuerst die Tabellen mit Schlüsseln und Pfeilen, dann schreib die Abfrage in der Reihenfolge FROM, WHERE, SELECT.

# Kryptografie und Sicherheit|Wie schickt man ein Geheimnis durch ein Netz, in dem alle mitlesen können?|Kryptografie;Asymmetrische Verschlüsselung;Digitale Signatur;Hashfunktion;Sicheres Passwort;Phishing;Blockchain;DDoS-Angriff;VPN;Datenschutz;Primzahl
- Klassisch|Caesar verschiebt das Alphabet, nur 25 Schlüssel, sofort geknackt. Vigenère nutzt ein Schlüsselwort, fällt aber durch Wiederholungen auf. Häufigkeitsanalyse: Im Deutschen ist E der häufigste Buchstabe mit rund 17 %. Das One-Time-Pad ist beweisbar sicher, wenn der Schlüssel zufällig, gleich lang wie der Text und nur einmal gebraucht ist.
- Symmetrisch und asymmetrisch|Symmetrisch (AES): ein gemeinsamer Schlüssel, sehr schnell. Problem: Wie tauscht man ihn aus? Asymmetrisch (RSA, elliptische Kurven): öffentlicher Schlüssel zum Verschliessen, privater zum Öffnen. Langsam, darum tauscht man damit nur den symmetrischen Schlüssel aus.
- Diffie-Hellman|Beide kennen öffentlich p und g. Anna schickt gᵃ mod p, Ben gᵇ mod p. Beide berechnen gᵃᵇ mod p. Mithörende sehen nur die zwei Zwischenwerte, das Zurückrechnen ist bei grossen Zahlen praktisch unmöglich.
- Hash und Signatur|Eine Hashfunktion macht aus beliebigen Daten einen kurzen Fingerabdruck, der sich nicht umkehren lässt. Passwörter speichert man nur als Hash mit Salt. Für eine Signatur verschlüsselt man den Hash mit dem privaten Schlüssel, alle können mit dem öffentlichen prüfen.
- Kerckhoffs|Ein Verfahren muss sicher sein, auch wenn alle wissen, wie es funktioniert. Geheim ist nur der Schlüssel.
* Drei Schutzziele: Vertraulichkeit, Unversehrtheit, Verfügbarkeit
* Länge schlägt Sonderzeichen: Ein Passsatz aus fünf zufälligen Wörtern ist stark und merkbar.
+ Diffie-Hellman mit p = 23, g = 5. Anna wählt 6, Ben 15. Wie heisst der gemeinsame Schlüssel?|Anna schickt 5⁶ mod 23 = 8, Ben 5¹⁵ mod 23 = 19. Anna: 19⁶ mod 23 = 2, Ben: 8¹⁵ mod 23 = 2. Schlüssel 2.
+ Wie viele Passwörter gibt es mit 8 Kleinbuchstaben, wie viele mit 12?|26⁸ ≈ 2.1 · 10¹¹, 26¹² ≈ 9.5 · 10¹⁶. Vier Zeichen mehr machen das Raten 457 000-mal aufwendiger.
~ RSA beruht darauf, dass Multiplizieren leicht und Zerlegen in Primfaktoren schwer ist. Man wählt p und q, n = p · q, dann e und d mit e · d ≡ 1 modulo (p − 1)(q − 1). Verschlüsseln: c = mᵉ mod n, entschlüsseln: m = cᵈ mod n. Ein grosser Quantencomputer könnte mit dem Verfahren von Shor schnell zerlegen. Darum gibt es seit 2024 erste Standards für Verfahren, die auch ihm standhalten sollen.
? Nachteil symmetrischer Verfahren?|Der gemeinsame Schlüssel muss vorher sicher ausgetauscht werden.
? Mit welchem Schlüssel verschlüsselst du eine Nachricht an Ben?|Mit Bens öffentlichem Schlüssel, nur sein privater öffnet sie.
? Mit welchem Schlüssel signierst du?|Mit deinem eigenen privaten
? Was ist ein Salt?|Ein Zufallswert, der vor dem Hashen ans Passwort gehängt wird, gegen vorberechnete Listen.
? Prinzip von Kerckhoffs?|Sicherheit darf nur vom Schlüssel abhängen, nicht von der Geheimhaltung des Verfahrens.
? Worauf beruht RSA?|Darauf, dass das Zerlegen grosser Zahlen in Primfaktoren sehr aufwendig ist.
? Wann ist das One-Time-Pad sicher?|Schlüssel zufällig, so lang wie der Text und nur einmal benutzt
? Zwei Merkmale einer Phishing-Mail?|Druck («sofort handeln») und eine Adresse, die nicht zur Firma passt
! Rechne Diffie-Hellman einmal mit kleinen Zahlen durch. Danach vergisst du es nie mehr.

# Künstliche Intelligenz|Maschinen lernen Muster aus Beispielen, statt feste Regeln zu befolgen. Das macht sie stark und fehleranfällig.|Künstliche Intelligenz;Maschinelles Lernen;Neuronales Netz;Gradientenabstieg;Überanpassung;Sprachmodell;Transformer KI;Token KI;Verstärkendes Lernen;Bilderkennung;Algorithmische Verzerrung;Deepfake;Prompt
- Drei Arten zu lernen|Überwacht: Beispiele mit richtiger Antwort, etwa Bilder mit Beschriftung. Unüberwacht: Muster ohne Vorgabe, etwa Gruppen von Kundinnen. Verstärkend: Belohnung für gute Entscheide, etwa beim Schach.
- Neuronales Netz|Ein künstliches Neuron rechnet: Eingaben mal Gewichte, plus Schwelle, dann eine nichtlineare Funktion. Viele Schichten hintereinander erkennen zuerst Kanten, dann Formen, dann Gegenstände. Ohne die Nichtlinearität wäre das ganze Netz nur eine einzige lineare Funktion.
- Training|Eine Verlustfunktion misst den Fehler. Der Gradient zeigt, in welche Richtung jedes Gewicht den Fehler vergrössert, man geht einen kleinen Schritt in die Gegenrichtung. Backpropagation berechnet das mit der Kettenregel von hinten nach vorne.
- Prüfen|Daten werden geteilt: Training, Validierung, Test. Lernt das Netz auswendig, ist es beim Training gut und bei Neuem schlecht: Überanpassung. Dagegen helfen mehr Daten, einfachere Modelle und früher aufhören. Der Anteil richtiger Antworten allein sagt wenig: Bei 1 % Kranken liegt «alle gesund» zu 99 % richtig und nützt nichts.
- Sprachmodelle|Sie zerlegen Text in Token und sagen das nächste voraus. Der Transformer lässt jedes Token mit Attention auf alle anderen achten. Das Modell schreibt, was wahrscheinlich klingt, nicht was geprüft ist. Darum erfindet es manchmal Quellen.
* Genauigkeit der Treffer (Precision): Wie viele Alarme stimmen? Trefferquote der Fälle (Recall): Wie viele Fälle wurden gefunden?
+ Ein Filter meldet 40 Mails als Spam, 30 davon sind es wirklich. Insgesamt gab es 50 Spammails. Precision und Recall?|Precision 30 / 40 = 75 %. Recall 30 / 50 = 60 %.
+ Ein Modell trennt Huskys und Wölfe mit 95 % und versagt draussen im Sommer. Was könnte passiert sein?|Auf den Trainingsbildern standen Wölfe im Schnee. Das Netz lernte den Hintergrund, nicht das Tier. Abhilfe: vielfältigere Bilder und prüfen, auf welche Stellen das Netz achtet.
~ Verzerrte Daten führen zu verzerrten Entscheiden: Ein System, das aus früheren Einstellungen lernt, übernimmt alte Vorurteile. Mathematisch lassen sich verschiedene Begriffe von Fairness oft nicht gleichzeitig erfüllen, es braucht also eine gesellschaftliche Entscheidung. Die EU regelt KI seit 2024 nach Risiko: Manches ist verboten, für heikle Bereiche wie Medizin und Bewerbung gelten strenge Pflichten.
? Unterschied zwischen überwachtem und unüberwachtem Lernen?|Überwacht hat zu jedem Beispiel die richtige Antwort, unüberwacht nicht.
? Was ist Überanpassung?|Das Modell lernt Trainingsdaten auswendig und versagt bei neuen.
? Warum braucht ein Netz nichtlineare Funktionen?|Sonst wären alle Schichten zusammen nur eine lineare Funktion.
? Was berechnet Backpropagation?|Wie stark jedes Gewicht zum Fehler beiträgt, mit der Kettenregel
? Warum erfinden Sprachmodelle manchmal Fakten?|Sie sagen wahrscheinlichen Text voraus und prüfen ihn nicht.
? Was sagt der Recall?|Welcher Anteil der wirklichen Fälle gefunden wurde
? Wie entsteht algorithmische Verzerrung?|Durch unausgewogene oder vorurteilsbehaftete Trainingsdaten
? Wozu braucht es Testdaten?|Um ehrlich zu messen, wie gut das Modell bei Unbekanntem ist
! Argumentier bei Fragen zu KI immer mit einem konkreten Fall. «Gut oder schlecht» allgemein gibt kaum Punkte.
`;
