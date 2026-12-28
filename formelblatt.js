// Formeln und Baupläne zu den Kapiteln: # Kapitel, dann Name|Formel|Erklärung. Schreibweise der Formeln steht in satz.js
{
window.FORMELN = {
mathe: String.raw`
# Terme, Brüche und Gleichungen
Binomische Formeln|(a ± b)² = a² ± 2ab + b²|Das mittlere Glied 2ab geht am häufigsten vergessen.
Dritte binomische Formel|(a + b)(a − b) = a² − b²|Rückwärts gelesen zerlegt sie jede Differenz von zwei Quadraten.
Brüche addieren|[a//b] + [c//d] = [ad + bc//bd]|Zuerst gleichnamig machen, dann nur die Zähler addieren.
Brüche teilen|[a//b] : [c//d] = [a//b] · [d//c]|Mit dem Kehrwert malnehmen.
Doppelbruch|[[a//b]//[c//d]] = [ad//bc]|Aussen mal aussen durch innen mal innen.
# Lineare Funktionen und Gleichungssysteme
Geradengleichung|y = m · x + q|m ist die Steigung, q der Achsenabschnitt auf der y-Achse.
Steigung aus zwei Punkten|m = [y₂ − y₁//x₂ − x₁]|Oben die Höhe, unten die Breite, beide in derselben Reihenfolge.
Steigungswinkel|tan α = m|Bei m = 1 sind es 45°.
Senkrechte Geraden|m₁ · m₂ = −1|Kehrwert nehmen und Vorzeichen wechseln.
Nullstelle|x₀ = −[q//m]|Aus 0 = m · x + q, gilt nur für m ≠ 0.
# Geometrie: Pythagoras, Ähnlichkeit und Körper
Pythagoras|a² + b² = c²|c ist die Hypotenuse, sie liegt gegenüber vom rechten Winkel.
Höhensatz und Kathetensatz|h² = p · q und a² = p · c|p und q sind die Abschnitte der Hypotenuse, p liegt bei a.
Zweiter Strahlensatz|[a'//a] = [s'//s]|Die Parallelen verhalten sich wie die Strecken ab dem Scheitel.
Kreis|A = π · r² und u = 2π · r|Beim Sektor nimmst du davon den Anteil [α//360°].
Pyramide und Kegel|V = [1//3] · G · h|G ist die Grundfläche. Ohne den Drittel sind es Prisma und Zylinder.
Kugel|V = [4//3] · π · r³ und O = 4π · r²|Die Oberfläche ist genau vier Kreisflächen gross.
# Wurzeln, Potenzen und Zahlen
Wurzel als Betrag|√[a²] = Betrag von a|Eine Wurzel ist nie negativ.
Produkt und Quotient|√[a · b] = √[a] · √[b]|Für Summen gilt das nicht: √[9 + 16] ist 5, nicht 7.
Nenner rational machen|[1//√[a]] = [√[a]//a]|Mit der Wurzel erweitern.
Negative Potenz|a^(−n) = [1//a^(n)]|Das Minus kehrt um, es macht nicht negativ.
Gebrochene Potenz|a^(1/n) = ⁿ√[a]|Wurzeln sind Potenzen, darum gelten dieselben Gesetze.
# Funktionen und ihre Graphen
Allgemeine Veränderung|y = a · f(b(x − u)) + v|u schiebt nach rechts, v nach oben, a streckt in y, b staucht in x.
Gerade Funktion|f(−x) = f(x)|Der Graph ist symmetrisch zur y-Achse.
Ungerade Funktion|f(−x) = −f(x)|Der Graph ist punktsymmetrisch zum Ursprung.
Umkehrfunktion|f(f^(−1)(x)) = x|x und y tauschen, dann nach y auflösen.
Verkettung|(g ∘ f)(x) = g(f(x))|Zuerst arbeitet f, danach g.
# Quadratische Funktionen und Gleichungen
Lösungsformel|x_(1,2) = [−b ± √[b² − 4ac]//2a]|Gilt für ax² + bx + c = 0.
Diskriminante|D = b² − 4ac|D > 0 zwei Lösungen, D = 0 eine, D < 0 keine reelle.
Scheitelform|y = a(x − u)² + v|Der Scheitel ist (u / v).
Scheitel aus der Grundform|u = −[b//2a]|Danach u einsetzen, das gibt v.
Produktform|y = a(x − x₁)(x − x₂)|Zeigt die Nullstellen direkt.
Vieta|x₁ + x₂ = −[b//a] und x₁ · x₂ = [c//a]|Schnelle Probe für jede Lösung.
# Potenzen, Exponentialfunktion und Logarithmus
Potenzgesetze|a^(m) · a^(n) = a^(m+n) und (a^(m))^(n) = a^(m·n)|Beim Teilen werden die Exponenten subtrahiert.
Wachstum|N(t) = N₀ · a^(t)|Bei plus 5 % ist a = 1.05, bei minus 5 % ist a = 0.95.
Verdopplung und Halbwertszeit|T = [ln 2//Betrag von ln a]|Sie hängt nicht vom Startwert ab.
Logarithmus|a^(x) = b ⇔ x = log_a(b)|Der Logarithmus ist der gesuchte Exponent.
Logarithmengesetze|log(u · v) = log u + log v und log(u^(k)) = k · log u|Aus mal wird plus, aus hoch wird mal.
Basiswechsel|log_a(b) = [ln b//ln a]|So rechnest du jeden Logarithmus mit dem Taschenrechner.
# Trigonometrie
Im rechtwinkligen Dreieck|sin α = [Gegenkathete//Hypotenuse] , cos α = [Ankathete//Hypotenuse] , tan α = [Gegenkathete//Ankathete]|Die Katheten heissen immer vom Winkel aus gesehen.
Trigonometrischer Pythagoras|sin² α + cos² α = 1|Folgt direkt aus dem Einheitskreis.
Sinussatz|[a//sin α] = [b//sin β] = [c//sin γ]|Für Seite mit gegenüberliegendem Winkel. Achtung, zwei Lösungen möglich.
Kosinussatz|c² = a² + b² − 2ab · cos γ|Für zwei Seiten mit Zwischenwinkel oder drei Seiten.
Dreiecksfläche|A = [1//2] · a · b · sin γ|γ liegt zwischen a und b.
Schwingung|y = A · sin(b(x − c)) + d mit T = [2π//b]|A Amplitude, T Periode, c nach rechts, d Mittellinie.
# Folgen, Reihen und Grenzwerte
Arithmetische Folge|a_n = a₁ + (n − 1) · d|d ist die feste Differenz.
Arithmetische Summe|s_n = [n//2] · (a₁ + a_n)|Anzahl mal Mittelwert aus erstem und letztem Glied.
Geometrische Folge|a_n = a₁ · q^(n−1)|q ist der feste Faktor.
Geometrische Summe|s_n = a₁ · [1 − q^(n)//1 − q]|Für q ≠ 1.
Unendliche Reihe|s = [a₁//1 − q]|Nur wenn q zwischen −1 und 1 liegt.
Eulersche Zahl|e = lim[n→∞](1 + [1//n])^(n) ≈ 2.718|Entsteht bei immer feinerer Verzinsung.
# Ableiten
Definition|f'(x) = lim[h→0] [f(x + h) − f(x)//h]|Aus der Sekante wird die Tangente.
Potenzregel|(x^(n))' = n · x^(n−1)|Gilt auch für negative und gebrochene Exponenten.
Produktregel|(u · v)' = u' · v + u · v'|Jeder Faktor darf einmal.
Quotientenregel|([u//v])' = [u' · v − u · v'//v²]|Die Reihenfolge im Zähler zählt.
Kettenregel|(f(g(x)))' = f'(g(x)) · g'(x)|Äussere mal innere Ableitung.
Wichtige Ableitungen|(sin x)' = cos x , (cos x)' = −sin x , (e^(x))' = e^(x) , (ln x)' = [1//x]|Winkel im Bogenmass.
Tangente|y = f'(a) · (x − a) + f(a)|Gerade durch den Punkt (a / f(a)).
# Kurvendiskussion und Extremwertaufgaben
Hochpunkt|f'(x) = 0 und f''(x) < 0|Die Kurve ist dort rechtsgekrümmt.
Tiefpunkt|f'(x) = 0 und f''(x) > 0|Die Kurve ist dort linksgekrümmt.
Wendepunkt|f''(x) = 0 und f'''(x) ≠ 0|Dort ist die Steigung am grössten oder kleinsten.
Symmetrie prüfen|f(−x) = ± f(x)|Plus: Achse, Minus: Ursprung.
Extremwertaufgabe|Zielfunktion + Nebenbedingung → eine Variable → Z' = 0|Am Schluss die Ränder prüfen.
# Integralrechnung
Hauptsatz|∫[a;b] f(x) dx = F(b) − F(a)|F ist eine Stammfunktion, also F' = f.
Potenzen|∫ x^(n) dx = [x^(n+1)//n + 1] + C|Für n ≠ −1.
Sonderfälle|∫ [1//x] dx = ln Betrag von x + C und ∫ e^(x) dx = e^(x) + C|C nicht vergessen.
Fläche zwischen zwei Kurven|A = ∫[a;b] (f(x) − g(x)) dx|Obere minus untere Kurve, an Schnittstellen aufteilen.
Rotationskörper|V = π · ∫[a;b] (f(x))² dx|Drehung um die x-Achse. Zuerst quadrieren, dann integrieren.
Mittelwert|m = [1//b − a] · ∫[a;b] f(x) dx|Höhe des Rechtecks mit gleicher Fläche.
# Vektorgeometrie
Verbindungsvektor|vec[AB] = vec[b] − vec[a]|Spitze minus Fuss.
Länge|Betrag von vec[a] = √[a₁² + a₂² + a₃²]|Pythagoras im Raum.
Skalarprodukt|vec[a] · vec[b] = a₁b₁ + a₂b₂ + a₃b₃|Null heisst senkrecht.
Winkel|cos φ = [vec[a] · vec[b]//a · b]|Unten stehen die Längen der beiden Vektoren.
Vektorprodukt|vec[a] × vec[b] = (a₂b₃ − a₃b₂ / a₃b₁ − a₁b₃ / a₁b₂ − a₂b₁)|Steht senkrecht auf beiden, die Länge ist die Fläche des Parallelogramms.
Gerade|vec[r] = vec[a] + t · vec[v]|Stützvektor plus Vielfaches der Richtung.
Abstand Punkt Ebene|d = [Betrag von (ax₀ + by₀ + cz₀ + d₀)//√[a² + b² + c²]]|Punkt in die Koordinatenform einsetzen, durch die Länge der Normalen teilen.
# Kombinatorik und Wahrscheinlichkeit
Permutationen|n! = n · (n − 1) · … · 1|Alle Dinge anordnen.
Auswahl mit Reihenfolge|[n!//(n − k)!]|Ohne Zurücklegen, zum Beispiel ein Podest.
Auswahl ohne Reihenfolge|(n über k) = [n!//k! · (n − k)!]|Wie beim Lotto.
Laplace|P = [günstige Fälle//mögliche Fälle]|Nur wenn alle Fälle gleich wahrscheinlich sind.
Gegenereignis|P(mindestens einmal) = 1 − P(nie)|Spart fast immer viel Arbeit.
Bedingte Wahrscheinlichkeit|P(A unter B) = [P(A und B)//P(B)]|Der Nenner ist die Gruppe, die man schon kennt.
Bayes|P(A unter B) = [P(B unter A) · P(A)//P(B)]|Dreht die Bedingung um.
Erwartungswert|E(X) = Σ[i] x_i · P(x_i)|Wert mal Wahrscheinlichkeit, alles addieren.
# Binomial- und Normalverteilung, Statistik
Binomialverteilung|P(X = k) = (n über k) · p^(k) · (1 − p)^(n−k)|n Versuche, k Treffer, p Trefferchance.
Erwartungswert und Streuung|μ = n · p und σ = √[n · p · (1 − p)]|Nur für die Binomialverteilung.
Standardisieren|z = [x − μ//σ]|Wie viele Standardabweichungen liegt x von der Mitte weg?
Sigma-Regeln|68 % , 95 % , 99.7 %|So viel liegt innerhalb von 1σ, 2σ und 3σ um μ.
Mittelwert|m = [1//n] · Σ[i=1;n] x_i|Reagiert stark auf Ausreisser, der Median nicht.
Standardabweichung|s = √[[1//n − 1] · Σ[i=1;n] (x_i − m)²]|Für Stichproben mit n − 1.
# Komplexe Zahlen und Differentialgleichungen
Imaginäre Einheit|i² = −1|Damit hat jede quadratische Gleichung Lösungen.
Betrag und Winkel|r = √[a² + b²] und tan φ = [b//a]|Beim Winkel auf den Quadranten achten.
Polarform|z = r · (cos φ + i · sin φ) = r · e^(iφ)|φ im Bogenmass.
Malnehmen|z₁ · z₂ = r₁r₂ · e^(i(φ₁ + φ₂))|Längen mal, Winkel plus.
Wachstum|y' = k · y ⇒ y = y₀ · e^(kt)|Die Änderung ist proportional zum Bestand.
Beschränktes Wachstum|y' = k · (S − y) ⇒ y = S − (S − y₀) · e^(−kt)|S ist die Grenze, etwa die Raumtemperatur.`,

chemie: String.raw`
# Stoffe, Teilchen und Trennen
Dichte|ρ = [m//V]|In g/cm³. Damit erkennst du einen Reinstoff.
Massenanteil|w = [m(Stoff)//m(Gemisch)]|Mal 100 % ergibt den Gehalt.
Kelvin und Celsius|T = ϑ + 273.15|T in Kelvin, ϑ in Grad Celsius.
# Formeln und Reaktionsgleichungen
Salzformel|Summe der Ladungen = 0|Al³⁺ und O²⁻ ergeben Al₂O₃, denn 2 · 3 = 3 · 2.
Erhaltung der Masse|m(Edukte) = m(Produkte)|Kein Atom verschwindet, darum wird ausgeglichen.
Wasserbildung|2 H₂ + O₂ → 2 H₂O|Links und rechts je 4 H und 2 O.
Verbrennung von Methan|CH₄ + 2 O₂ → CO₂ + 2 H₂O|Reihenfolge beim Ausgleichen: C, H, dann O.
# Atombau und Periodensystem
Massenzahl|A = Z + N|Protonen plus Neutronen. Z ist die Ordnungszahl.
Plätze pro Schale|2 · n²|Also 2, 8, 18, 32.
Mittlere Atommasse|m = Σ[i] Anteil_i · m_i|Darum hat Chlor die Masse 35.45 u.
Kraft auf Elektronen|F = k · [Q₁ · Q₂//r²]|Erklärt die Trends: mehr Kernladung zieht stärker, grösserer Abstand schwächer.
# Bindungen und zwischenmolekulare Kräfte
Differenz der Elektronegativität|ΔEN = EN₁ − EN₂|Bis etwa 0.4 unpolar, darüber polar, ab etwa 1.7 meist ionisch.
Anzahl bindender Paare|8 − Anzahl Valenzelektronen|Für Nichtmetalle: C 4, N 3, O 2, F 1.
Stärke der Kräfte|Van der Waals < Dipol < Wasserstoffbrücke < Bindung|Bei ähnlicher Molekülgrösse.
# Stoffmenge und Stöchiometrie
Stoffmenge|n = [m//M]|Masse in g durch molare Masse in g/mol.
Teilchenzahl|N = n · N_A mit N_A = 6.022 · 10²³ mol⁻¹|Ein Mol ist eine feste Anzahl.
Konzentration|c = [n//V]|In mol/L.
Gasvolumen|V = n · V_m|V_m ist 22.4 L/mol bei 0 °C und 24 L/mol bei Raumtemperatur (rund 1 bar).
Verdünnen|c₁ · V₁ = c₂ · V₂|Die Stoffmenge bleibt gleich.
Ausbeute|η = [m(erhalten)//m(theoretisch)]|Mal 100 % für Prozent.
# Energie und Entropie
Reaktionsenthalpie|ΔH = Σ ΔH_f(Produkte) − Σ ΔH_f(Edukte)|Negativ heisst exotherm.
Über Bindungen|ΔH ≈ Σ E(gespalten) − Σ E(gebildet)|Spalten kostet, bilden bringt Energie.
Gibbs-Energie|ΔG = ΔH − T · ΔS|Negativ heisst freiwillig. T in Kelvin.
Grenztemperatur|T = [ΔH//ΔS]|Dort wechselt das Vorzeichen von ΔG. ΔS in kJ umrechnen.
Kalorimeter|Q = c · m · ΔT|Für Wasser ist c = 4.18 J/(g · K).
# Reaktionsgeschwindigkeit und Gleichgewicht
Geschwindigkeit|v = [Δc//Δt]|Steigung im c-t-Diagramm, ohne Vorzeichen.
Faustregel|+10 °C ⇒ etwa 2- bis 3-mal so schnell|Mehr Teilchen erreichen die Aktivierungsenergie.
Massenwirkungsgesetz|K = [c(C)^(c) · c(D)^(d)//c(A)^(a) · c(B)^(b)]|Für aA + bB ⇌ cC + dD. Produkte stehen oben.
Lage|K > 1 : Produkte überwiegen|K hängt nur von der Temperatur ab.
# Säuren und Basen
pH-Wert|pH = −log c(H₃O⁺)|Eine Stufe weniger heisst zehnmal saurer.
Wasser|pH + pOH = 14|Bei 25 °C.
Starke Säure|pH = −log c₀|Sie gibt alle Protonen ab.
Schwache Säure|pH ≈ [1//2] · (pK_S − log c₀)|Näherung, wenn nur wenig zerfällt.
Puffer|pH = pK_S + log [c(A⁻)//c(HA)]|Bei gleichen Mengen ist pH = pK_S.
Titration|c₁ · V₁ = c₂ · V₂|Am Äquivalenzpunkt, für einprotonige Säuren.
# Redox und Elektrochemie
Merksatz|Oxidation = Abgabe, Reduktion = Aufnahme von e⁻|Oxidation: Die Zahl steigt.
Zellspannung|U = E°(Kathode) − E°(Anode)|Kathode ist der Pol mit dem höheren Potential.
Daniell-Element|Zn + Cu²⁺ → Zn²⁺ + Cu mit U = 0.34 − (−0.76) = 1.10 V|Bei Standardbedingungen.
Faraday|n = [I · t//z · F]|F = 96 485 C/mol, z ist die Anzahl Elektronen pro Teilchen.
Nernst|E = E° + [0.059 V//z] · log [c(Ox)//c(Red)]|Bei 25 °C.
# Organische Chemie: Bau und Stoffklassen
Alkane|C_nH_(2n+2)|Nur Einfachbindungen, Endung -an.
Alkene|C_nH_(2n)|Eine Doppelbindung, Endung -en.
Alkine|C_nH_(2n−2)|Eine Dreifachbindung, Endung -in.
Alkohol und Carbonsäure|R-OH und R-COOH|Endung -ol und -säure.
Aldehyd und Keton|R-CHO und R-CO-R'|Endung -al und -on.
# Organische Reaktionen und Kunststoffe
Radikalische Substitution|CH₄ + Cl₂ → CH₃Cl + HCl|Braucht UV-Licht.
Addition|C₂H₄ + Br₂ → C₂H₄Br₂|Bromwasser wird farblos: Nachweis der Doppelbindung.
Veresterung|R-COOH + R'-OH ⇌ R-COO-R' + H₂O|Säure als Katalysator, umkehrbar.
Polymerisation|n CH₂=CH₂ → (CH₂-CH₂)_n|Aus Ethen wird Polyethylen.
# Biochemie: Moleküle des Lebens
Glucose|C₆H₁₂O₆|Fructose hat dieselbe Formel, aber einen anderen Bau.
Zweifachzucker|2 C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O|Kondensation: Wasser wird frei.
Aminosäure|H₂N-CHR-COOH|R ist der Rest, er macht den Unterschied.
Peptid|n Aminosäuren → n − 1 Bindungen + n − 1 H₂O|Für eine Kette ohne Ring.
Fett|Glycerin + 3 Fettsäuren → Fett + 3 H₂O|Dreifacher Ester.`,

biologie: String.raw`
# Körper: Verdauung, Atmung und Kreislauf
Herzminutenvolumen|HMV = Schlagvolumen · Puls|In Ruhe etwa 70 mL · 70 = 4.9 L pro Minute.
Atemminutenvolumen|AMV = Atemzug · Atemfrequenz|In Ruhe etwa 0.5 L · 14 = 7 L pro Minute.
Blutdruck|systolisch 120 mmHg , diastolisch 80 mmHg|Richtwerte in Ruhe. Der obere Wert entsteht, wenn sich die linke Kammer zusammenzieht.
# Pflanzen, Vielfalt und Ordnung
Fotosynthese|6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂|Mit Licht und Chlorophyll.
Artname|Gattung + Art|Bellis perennis: Gattung gross, Art klein, beides kursiv.
Ordnung|Reich, Stamm, Klasse, Ordnung, Familie, Gattung, Art|Von gross nach klein.
# Zelle und Membran
Vergrösserung|V = [Bildgrösse//wirkliche Grösse]|Beide in derselben Einheit, 1 mm = 1000 µm.
Mikroskop|V = V(Okular) · V(Objektiv)|10 · 40 = 400-fach.
Oberfläche zu Volumen|[O//V] = [6//a]|Für einen Würfel mit Kante a. Kleine Zellen tauschen besser aus.
# Enzyme
Ablauf|E + S ⇌ ES → E + P|Das Enzym kommt unverändert heraus.
Michaelis-Menten|v = [v_max · c(S)//K_M + c(S)]|Bei c(S) = K_M läuft es mit halbem Höchsttempo.
Temperaturregel|Q₁₀ = [v(T + 10)//v(T)] ≈ 2 bis 3|Nur bis zum Optimum, danach denaturiert das Enzym.
# Zellatmung und Fotosynthese
Zellatmung|C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O|Liefert rund 30 ATP pro Glucose.
Alkoholische Gärung|C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂|Nur 2 ATP.
Milchsäuregärung|C₆H₁₂O₆ → 2 C₃H₆O₃|Nur 2 ATP, kein CO₂.
Respiratorischer Quotient|RQ = [CO₂ abgegeben//O₂ aufgenommen]|Zucker 1.0, Fett etwa 0.7.
# Molekulargenetik
Chargaff|A = T und G = C|In doppelsträngiger DNA, darum A + G = 50 %.
Informationsfluss|DNA → mRNA → Protein|Transkription, dann Translation.
Codons|4³ = 64|Für 20 Aminosäuren und 3 Stopps.
Länge|Aminosäuren = [Basen//3] − 1|Das Stopp-Codon zählt nicht mit.
# Vererbung
Monohybrid|Aa × Aa → 1 AA : 2 Aa : 1 aa|Im Aussehen 3 : 1 bei dominant-rezessiv.
Dihybrid|AaBb × AaBb → 9 : 3 : 3 : 1|Nur wenn die Gene nicht gekoppelt sind.
Kombinationen|2^(n) = 2²³ ≈ 8.4 Millionen|Verschiedene Keimzellen allein durch zufällige Verteilung.
Hardy-Weinberg|p² + 2pq + q² = 1 mit p + q = 1|2pq ist der Anteil der Überträgerinnen und Überträger.
# Gentechnik
PCR|N = N₀ · 2^(n)|Nach 30 Zyklen rund eine Milliarde Kopien.
Schritte pro Zyklus|95 °C → 55 °C → 72 °C|Trennen, Primer anlagern, verlängern.
Gelelektrophorese|kleine Stücke wandern weiter|Zum Pluspol, weil DNA negativ geladen ist.
# Nerven, Sinne und Hormone
Leitungsgeschwindigkeit|v = [Δs//Δt]|Mit Myelin bis etwa 120 m/s, ohne rund 1 m/s.
Nernst für 37 °C|E = [61 mV//z] · log [c(aussen)//c(innen)]|Für Kalium rund −90 mV.
Blutzucker|zu hoch → Insulin , zu tief → Glucagon|Zwei Gegenspieler halten rund 5 mmol/L.
# Immunsystem und Blut
Herdenimmunität|H = 1 − [1//R₀]|Bei Masern mit R₀ = 15 rund 93 %.
Vermehrung|N = N₀ · 2^(t/T)|T ist die Teilungszeit, bei Bakterien oft 20 bis 30 min.
# Evolution
Hardy-Weinberg|p² + 2pq + q² = 1|Verändert sich die Verteilung, wirkt Evolution.
Fitness|w = [eigene Nachkommen//Nachkommen des besten Typs]|Fit heisst Nachkommen, nicht stark.
Molekulare Uhr|t = [Unterschiede//2 · Rate]|Beide Linien verändern sich, darum die 2.
# Ökologie
Zehn-Prozent-Regel|E_(n+1) ≈ 0.1 · E_n|Pro Stufe der Nahrungskette bleibt rund ein Zehntel.
Exponentielles Wachstum|[ΔN//Δt] = r · N|Ohne Grenze.
Logistisches Wachstum|[ΔN//Δt] = r · N · [K − N//K]|K ist die Umweltkapazität.
Fangen und wiederfangen|N = [M · C//R]|M markiert, C gefangen, R davon markiert.`,

physik: String.raw`
# Messen, Einheiten und Dichte
Dichte|ρ = [m//V]|1 g/cm³ = 1000 kg/m³.
Umrechnen|1 m³ = 1000 L = 10⁶ cm³|Bei Volumen den Faktor hoch drei nehmen.
Geschwindigkeit|1 m/s = 3.6 km/h|Von km/h zu m/s durch 3.6 teilen.
Relativer Fehler|[Δx//x] · 100 %|Bei Produkten addieren sich die relativen Fehler höchstens.
# Druck, Auftrieb und einfache Maschinen
Druck|p = [F//A]|1 Pa = 1 N/m², 1 bar = 100 000 Pa.
Schweredruck|p = ρ · g · h|Pro 10 m Wasser rund 1 bar mehr.
Hydraulik|[F₁//A₁] = [F₂//A₂]|Der Druck ist überall gleich.
Auftrieb|F_A = ρ(Flüssigkeit) · g · V|V ist das verdrängte Volumen.
Hebel|F₁ · a₁ = F₂ · a₂|Kraft mal Arm, senkrecht zur Kraft gemessen.
# Bewegungen
Gleichförmig|s = v · t|Konstante Geschwindigkeit.
Beschleunigt|v = v₀ + a · t und s = v₀ · t + [1//2] · a · t²|Für konstante Beschleunigung.
Ohne Zeit|v² = v₀² + 2 · a · s|Zum Beispiel für den Bremsweg.
Freier Fall|h = [1//2] · g · t² und v = √[2 · g · h]|g = 9.81 m/s², ohne Luft.
Waagrechter Wurf|x = v₀ · t und y = h − [1//2] · g · t²|Beide Richtungen laufen unabhängig.
Wurfweite|R = [v₀² · sin 2α//g]|Bei gleicher Höhe, am grössten bei 45°.
# Kräfte und Newton
Grundgesetz|F = m · a|F ist die Summe aller Kräfte.
Gewichtskraft|G = m · g|Zeigt immer nach unten.
Schiefe Ebene|F_H = m · g · sin α und F_N = m · g · cos α|Hangabtrieb und Normalkraft.
Reibung|F_R = μ · F_N|Hängt nicht von der Fläche ab.
Zentripetalkraft|F_Z = [m · v²//r]|Zeigt zur Mitte.
Winkelgeschwindigkeit|ω = [2π//T] und v = ω · r|T ist die Umlaufzeit.
Federkraft|F = D · s|Hookesches Gesetz, D in N/m.
# Energie, Arbeit und Leistung
Arbeit|W = F · s · cos α|α liegt zwischen Kraft und Weg.
Kinetische Energie|E_kin = [1//2] · m · v²|Doppeltes Tempo, vierfache Energie.
Lageenergie|E_pot = m · g · h|Der Nullpunkt ist frei wählbar.
Spannenergie|E_sp = [1//2] · D · s²|D ist die Federkonstante.
Leistung|P = [W//t] = F · v|1 kWh = 3.6 MJ.
Wirkungsgrad|η = [genutzt//zugeführt]|Immer kleiner als 1.
# Impuls und Stösse
Impuls|p = m · v|Hat eine Richtung, also Vorzeichen beachten.
Kraftstoss|F · Δt = Δp|Längere Bremszeit, kleinere Kraft.
Erhaltung|m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'|Wenn von aussen keine Kraft wirkt.
Unelastisch|v' = [m₁v₁ + m₂v₂//m₁ + m₂]|Beide kleben zusammen.
Elastisch mit ruhendem Ziel|v₁' = [m₁ − m₂//m₁ + m₂] · v₁ und v₂' = [2m₁//m₁ + m₂] · v₁|Bei gleicher Masse tauschen sie das Tempo.
# Gravitation und Himmelsmechanik
Gravitationsgesetz|F = G · [m₁ · m₂//r²]|G = 6.67 · 10⁻¹¹ N·m²/kg², r von Mitte zu Mitte.
Fallbeschleunigung|g = [G · M//r²]|Auf der Erde 9.81 m/s².
Kepler 3|[T₁²//T₂²] = [a₁³//a₂³]|Für Körper um dasselbe Zentrum.
Bahngeschwindigkeit|v = √[[G · M//r]]|Hängt nicht von der Masse des Satelliten ab.
Fluchtgeschwindigkeit|v = √[[2 · G · M//r]]|Von der Erde 11.2 km/s.
# Wärme und Gase
Wärme|Q = c · m · ΔT|Wasser: c = 4182 J/(kg · K).
Schmelzen und Verdampfen|Q = m · L|Die Temperatur bleibt dabei gleich.
Ideales Gas|p · V = n · R · T|R = 8.314 J/(mol · K), T in Kelvin.
Zustandsänderung|[p₁ · V₁//T₁] = [p₂ · V₂//T₂]|Für dieselbe Gasmenge.
Erster Hauptsatz|ΔU = Q + W|Zugeführtes zählt positiv.
Carnot|η_max = 1 − [T_kalt//T_warm]|Obergrenze für jede Wärmekraftmaschine.
# Elektrische Felder und Stromkreise
Coulomb|F = k · [Q₁ · Q₂//r²]|k = 8.99 · 10⁹ N·m²/C².
Ohm|U = R · I|Spannung, Widerstand, Strom.
Reihe|R = R₁ + R₂|Überall derselbe Strom.
Parallel|[1//R] = [1//R₁] + [1//R₂]|Überall dieselbe Spannung, R wird kleiner.
Leistung|P = U · I = R · I² = [U²//R]|Je nachdem, was gegeben ist.
Feld im Kondensator|E = [U//d]|Zwischen parallelen Platten.
Kondensator|Q = C · U und E = [1//2] · C · U²|C in Farad.
# Magnetismus und Induktion
Lorentzkraft|F = q · v · B|Bewegung senkrecht zum Feld.
Kraft auf Leiter|F = B · I · l|Ebenfalls senkrecht.
Kreisbahn|r = [m · v//q · B]|Lorentzkraft gleich Zentripetalkraft.
Magnetfeld eines Drahtes|B = [μ₀ · I//2π · r]|μ₀ = 4π · 10⁻⁷ T·m/A.
Induktion|U = −N · [ΔΦ//Δt] mit Φ = B · A|Das Minus ist die Regel von Lenz.
Trafo|[U₁//U₂] = [N₁//N₂] und [I₁//I₂] = [N₂//N₁]|Idealer Transformator.
# Schwingungen und Wellen
Frequenz und Periode|f = [1//T] und ω = 2π · f|f in Hertz.
Harmonische Schwingung|y(t) = A · sin(ω · t)|A ist die Amplitude.
Federpendel|T = 2π · √[[m//D]]|Hängt nicht von der Amplitude ab.
Fadenpendel|T = 2π · √[[l//g]]|Für kleine Winkel, die Masse spielt keine Rolle.
Welle|c = λ · f|Schall in Luft rund 340 m/s.
Saite|λ_n = [2 · l//n]|Grundton n = 1, danach die Obertöne.
# Optik
Reflexion|α = β|Zum Lot gemessen.
Brechung|n₁ · sin α = n₂ · sin β|Ins dichtere Medium zum Lot hin.
Grenzwinkel|sin α_g = [n₂//n₁]|Nur von dicht nach dünn.
Linsengleichung|[1//f] = [1//g] + [1//b]|g Gegenstandsweite, b Bildweite.
Abbildungsmassstab|[B//G] = [b//g]|Bildgrösse zu Gegenstandsgrösse.
Dioptrien|D = [1//f]|f in Metern.
# Relativität und Quantenphysik
Zeitdehnung|t = γ · t₀ mit γ = [1//√[1 − v²/c²]]|Bewegte Uhren gehen langsamer.
Längenkontraktion|l = [l₀//γ]|Nur in Bewegungsrichtung.
Masse und Energie|E = m · c²|Ruheenergie.
Photon|E = h · f = [h · c//λ]|h = 6.63 · 10⁻³⁴ J·s.
Fotoeffekt|E_kin = h · f − W_A|W_A ist die Austrittsarbeit.
De Broglie|λ = [h//m · v]|Auch Teilchen sind Wellen.
Unschärfe|Δx · Δp ≥ [h//4π]|Grenze der Natur, nicht des Messgeräts.
# Kernphysik und Radioaktivität
Zerfallsgesetz|N(t) = N₀ · ([1//2])^(t/T)|T ist die Halbwertszeit.
Zerfallskonstante|λ = [ln 2//T]|Damit gilt N = N₀ · e^(−λt).
Aktivität|A = λ · N|In Becquerel, Zerfälle pro Sekunde.
Alpha-Zerfall|A sinkt um 4, Z um 2|Ein Heliumkern fliegt weg.
Beta-minus-Zerfall|A bleibt, Z steigt um 1|Ein Neutron wird zum Proton.
Massendefekt|E_B = Δm · c²|1 u entspricht 931.5 MeV.`,

informatik: String.raw`
# Erste Programme mit Python
Eingabe|alter = int(input("Alter? "))|input liefert immer Text, int macht daraus eine Zahl.
Verzweigung|if x > 0: … elif x == 0: … else: …|Zwei Gleichheitszeichen vergleichen, eines weist zu.
Zählschleife|for i in range(5):|Läuft mit 0, 1, 2, 3, 4.
Bedingte Schleife|while x > 1:|Im Innern muss sich x ändern, sonst endet sie nie.
Ganzzahlig und Rest|17 // 5 = 3 und 17 % 5 = 2|Gerade ist eine Zahl, wenn n % 2 == 0.
# Tabellen, Daten und sicher im Netz
Summe und Mittelwert|=SUMME(B2:B9) und =MITTELWERT(B2:B9)|Der Doppelpunkt heisst «bis».
Bedingung|=WENN(B2>=4;"genügend";"ungenügend")|Text gehört in Anführungszeichen.
Fester Bezug|=B2*$D$1|Mit dem Dollarzeichen bleibt D1 beim Kopieren stehen.
Passwörter|Möglichkeiten = Zeichen^(Länge)|Länge schlägt Sonderzeichen: 26¹² ist viel mehr als 90⁸.
# Zahlen, Zeichen und Daten im Computer
Stellenwert|1011₂ = 1·8 + 0·4 + 1·2 + 1·1 = 11|Jede Stelle ist doppelt so viel wert.
Anzahl Werte|n Bit → 2^(n) Werte|Von 0 bis 2^(n) − 1.
Zweierkomplement|−x = alle Bits umdrehen, dann + 1|n Bit gehen von −2^(n−1) bis 2^(n−1) − 1.
Bildgrösse|Bit = Breite · Höhe · Farbtiefe|Durch 8 sind es Byte.
Ton|Bit = Abtastrate · Bit · Kanäle · Sekunden|CD: 44 100 · 16 · 2.
# Programmieren: Bausteine
Funktion|def flaeche(r): return 3.14159 * r ** 2|Rückgabe mit return, nicht mit print.
Liste durchlaufen|for x in liste:|Der Index läuft von 0 bis len(liste) − 1.
Rekursion|n! = n · (n − 1)! und 0! = 1|Ohne Abbruchfall läuft sie endlos.
Fibonacci|f(n) = f(n − 1) + f(n − 2)|Naiv programmiert wächst der Aufwand exponentiell.
# Algorithmen und Laufzeit
Lineare Suche|O(n)|Im Schnitt die Hälfte aller Elemente.
Binäre Suche|O(log n)|Höchstens log₂(n) + 1 Vergleiche, nur sortiert.
Einfaches Sortieren|[n · (n − 1)//2] Vergleiche, also O(n²)|Auswahl, Einfügen, Bubblesort im schlimmsten Fall.
Schnelles Sortieren|O(n · log n)|Mergesort immer, Quicksort im Mittel.
Alle Teilmengen|2^(n)|Ab etwa 40 Elementen praktisch nicht mehr machbar.
# Datenstrukturen und Objekte
Stapel|push und pop, zuletzt hinein, zuerst hinaus|LIFO, zum Beispiel «Rückgängig».
Schlange|enqueue und dequeue, zuerst hinein, zuerst hinaus|FIFO, wie an der Kasse.
Voller Binärbaum|n = 2^(h+1) − 1 Knoten|h ist die Höhe, die Wurzel allein hat h = 0.
Klasse|class Hund: def __init__(self, name): self.name = name|self ist das einzelne Objekt.
# Logik und Aufbau des Computers
De Morgan|NICHT (A UND B) = (NICHT A) ODER (NICHT B)|Gilt auch mit vertauschtem UND und ODER.
Exklusives Oder|A XOR B = (A UND NICHT B) ODER (NICHT A UND B)|Wahr, wenn genau eines wahr ist.
Halbaddierer|Summe = A XOR B , Übertrag = A UND B|Der Anfang jeder Rechnung im Prozessor.
Wahrheitstabelle|n Eingänge → 2^(n) Zeilen|Drei Eingänge geben 8 Zeilen.
Taktzeit|t = [1//f]|Bei 4 GHz ein Viertel einer Nanosekunde.
# Netzwerke und Internet
Übertragungszeit|t = [Datenmenge//Bandbreite]|Byte zuerst mal 8 in Bit umrechnen.
IPv4|2³² ≈ 4.3 Milliarden Adressen|IPv6 hat 2¹²⁸.
Geräte im Netz|2^(32−p) − 2|p ist die Zahl nach dem Schrägstrich, bei /24 also 254.
# Datenbanken
Abfrage|SELECT spalten FROM tabelle WHERE bedingung ORDER BY spalte|Diese Reihenfolge ist fest.
Verbinden|FROM a JOIN b ON a.id = b.a_id|Fremdschlüssel gleich Primärschlüssel.
Gruppieren|GROUP BY klasse HAVING COUNT(*) > 20|WHERE filtert Zeilen, HAVING filtert Gruppen.
Viele zu viele|m : n → eigene Zwischentabelle|Sie enthält beide Schlüssel.
# Kryptografie und Sicherheit
Cäsar|c = (m + k) mod 26|A = 0, B = 1 und so weiter.
RSA|c = m^(e) mod n und m = c^(d) mod n|n = p · q, e ist öffentlich, d geheim.
Schlüssel zu RSA|e · d mod (p − 1)(q − 1) = 1|Ohne p und q ist d nicht zu finden.
Diffie-Hellman|s = B^(a) mod p = A^(b) mod p|Beide rechnen dasselbe Geheimnis aus.
Anzahl Schlüssel|n Personen: [n · (n − 1)//2]|So viele braucht es symmetrisch, damit alle paarweise reden können.
# Künstliche Intelligenz
Neuron|y = f(w₁x₁ + w₂x₂ + … + b)|Gewichtete Summe, dann Aktivierungsfunktion f.
Lernschritt|w_neu = w − η · [∂L//∂w]|Gegen die Steigung des Fehlers, η ist die Lernrate.
Genauigkeit|[richtige Antworten//alle Antworten]|Täuscht bei seltenen Fällen.
Precision und Recall|P = [RP//RP + FP] und R = [RP//RP + FN]|RP richtig positiv, FP falsch positiv, FN falsch negativ.`,

deutsch: String.raw`
# Wortarten, Fälle und Satzglieder
Fälle erfragen|Wer? · Wessen? · Wem? · Wen oder was?|Nominativ, Genitiv, Dativ, Akkusativ.
Wechselpräposition|Wohin? → Akkusativ , Wo? → Dativ|Ich lege es auf den Tisch. Es liegt auf dem Tisch.
Nebensatz|Einleitung + … + Verb am Schluss|…, weil sie heute Zeit hat.
# Zusammenfassen, beschreiben, erzählen
Einleitungssatz|Autorin oder Autor + Titel + Textsorte + Jahr + Thema|Im Präsens, ein bis zwei Sätze.
Zusammenfassung|Präsens + eigene Worte + keine Wertung + kein Zitat|Rund ein Viertel der Länge.
# Texte analysieren und deuten
Analysesatz|Behauptung + Beleg + Wirkung|Die Autorin wiederholt «nie» (Z. 4), dadurch klingt der Entschluss endgültig.
Zitieren|«…» (Z. 12) oder (S. 34, Z. 5)|Auslassungen mit […] anzeigen.
# Gedichte
Jambus|x X x X x X|Unbetont, betont: «Es schlug mein Herz».
Trochäus|X x X x X x|Betont, unbetont: «Freude, schöner Götterfunken».
Daktylus und Anapäst|X x x und x x X|Walzer und Galopp.
Reimschema|aabb Paarreim · abab Kreuzreim · abba umarmend|Gleiche Buchstaben reimen.
Sonett|4 + 4 + 3 + 3 Verse|Zwei Quartette, zwei Terzette.
# Erzählen
Tempo|[Erzählzeit//erzählte Zeit]|Kleiner: Raffung, gleich: Deckung, grösser: Dehnung.
Erlebte Rede|3. Person + Präteritum + kein «dachte sie»|Morgen ging der Zug. Wie sollte sie das schaffen?
# Erörtern und argumentieren
Argument|Behauptung + Begründung + Beispiel + Folgerung|Fehlt ein Teil, wackelt das Argument.
Sanduhr|stärkstes Gegenargument → schwächstes → Wende → schwächstes eigenes → stärkstes|Das Stärkste bleibt am Schluss haften.
# Grammatik, Kommas und Stil
Das oder dass|ersetzbar durch «dieses» oder «welches» → das , sonst dass|Ich weiss, dass das Buch, das hier liegt, dir gehört.
Konjunktiv I|Verbstamm + e, est, e, en, et, en|Sie sagt, er komme. Gleicht die Form dem Indikativ, nimm Konjunktiv II.
Konjunktiv II|Präteritum + Umlaut + Endung|ich kam → ich käme, ich war → ich wäre.
Infinitiv mit Komma|um, ohne, statt, ausser, als + zu|Vor diesen Gruppen steht immer ein Komma.
# Sprache verstehen: Linguistik
Zeichen|Zeichen = Ausdruck + Inhalt|Die Verbindung ist Abmachung, nicht Natur.
Vier Seiten|Sachinhalt · Selbstkundgabe · Beziehung · Appell|Modell von Schulz von Thun.`,

franz: String.raw`
# Grundlagen: Verben, Artikel, Satzbau
Présent auf -er|Stamm + e, es, e, ons, ez, ent|je parle, nous parlons, ils parlent.
Verschmelzen|à + le = au , à + les = aux , de + le = du , de + les = des|à la und de la bleiben.
Verneinung|ne + Verb + pas|Je ne sais pas. Nach pas steht de: pas de temps.
Frage|Est-ce que + Aussagesatz|Est-ce que tu viens?
# Zeiten der Vergangenheit
Passé composé|avoir oder être + participe passé|J'ai parlé. Elle est partie.
Imparfait|Stamm von nous + ais, ais, ait, ions, iez, aient|nous finissons → je finissais.
Plus-que-parfait|avais oder étais + participe passé|Il avait déjà mangé.
Angleichung|être: mit dem Subjekt , avoir: mit dem Objekt davor|Les lettres que j'ai écrites.
# Subjonctif und Conditionnel
Subjonctif|Stamm von ils + e, es, e, ions, iez, ent|ils finissent → que je finisse.
Conditionnel|Stamm vom Futur + Endungen vom Imparfait|je parlerais, tu irais.
Si-Satz real|si + présent, futur simple|Si tu viens, je serai contente.
Si-Satz irreal|si + imparfait, conditionnel présent|Si j'avais le temps, je viendrais.
Si-Satz Vergangenheit|si + plus-que-parfait, conditionnel passé|Si j'avais su, je serais venue.
# Pronomen
Reihenfolge|me, te, se, nous, vous → le, la, les → lui, leur → y → en → Verb|Je le lui donne. Il m'en parle.
Stellung|Pronomen + konjugiertes Verb , aber vor dem Infinitiv|Je la vois. Je vais la voir.
Relativpronomen|qui = Subjekt , que = Objekt , dont = de + … , où = Ort oder Zeit|Le livre dont je parle.
# Besser schreiben
Dissertation|thèse → antithèse → synthèse|Mit introduction und conclusion.
Nach Mengen|beaucoup, peu, assez, trop + de|beaucoup de livres, ohne des.`,

englisch: String.raw`
# Grundlagen: Satzbau, Zeiten, typische Fehler
Aussage|Subject + verb + object + place + time|She met him in Zurich yesterday.
Frage und Verneinung|do, does, did + Grundform|Does he like it? He doesn't like it.
Dritte Person|he, she, it + Verb mit -s|He plays, she watches.
Progressive|am, is, are + -ing|She is reading now.
# Zeiten sicher brauchen
Present perfect|have, has + past participle|I have lived here for two years.
Past perfect|had + past participle|She had left before I came.
Perfect progressive|have been + -ing|It has been raining since noon.
since oder for|since + Zeitpunkt , for + Zeitdauer|since 2020, for five years.
Zukunft|will , going to , present progressive|Spontan, geplant, fest abgemacht.
# Bedingungen, Modalverben und indirekte Rede
Typ 1|if + present simple, will + Grundform|If it rains, we will stay.
Typ 2|if + past simple, would + Grundform|If I had time, I would come.
Typ 3|if + past perfect, would have + past participle|If I had known, I would have come.
Passiv|be in der richtigen Zeit + past participle|The house was built in 1900.
Indirekte Rede|eine Zeit zurück|«I am tired.» → She said she was tired.
# Essay schreiben
Absatz nach PEEL|Point → Evidence → Explanation → Link|Pro Absatz ein Gedanke.
These|Thema + Position + zwei bis drei Gründe|Steht am Schluss der Einleitung.
# Literatur untersuchen
Analysesatz|device + quotation + effect|The metaphor «a sea of troubles» makes his problems seem endless.
Theme|Thema als ganzer Satz|Nicht «power», sondern «power corrupts those who seek it».`,

italienisch: String.raw`
# Grundlagen: Artikel, Verben, Satzbau
Verben auf -are|o, i, a, iamo, ate, ano|parlo, parli, parla.
Verben auf -ere und -ire|o, i, e, iamo, ete oder ite, ono|vedo, vedete, dormite, dormono.
Mehrzahl|-o → -i , -a → -e , -e → -i|libro, libri; casa, case; notte, notti.
Artikel|il, lo, la, l' → i, gli, le|lo und gli vor s + Konsonant, z, gn, ps.
# Vergangenheit: passato prossimo und imperfetto
Passato prossimo|avere oder essere + participio|ho parlato, sono andata.
Partizip|-are → -ato , -ere → -uto , -ire → -ito|parlato, venduto, dormito.
Imperfetto|Stamm mit Vokal + vo, vi, va, vamo, vate, vano|parlavo, vedevi, dormiva.
# Pronomen und Präpositionen
Kombiniert|me lo, te lo, glielo, ce lo, ve lo, glielo|Glielo do: Ich gebe es ihm oder ihr.
Verschmelzen|di + il = del , a + il = al , da + il = dal , in + il = nel , su + il = sul|nello zaino, sulla tavola.
piacere|mi piace + Einzahl , mi piacciono + Mehrzahl|Mi piacciono i libri.
# Congiuntivo und condizionale
Congiuntivo auf -are|i, i, i, iamo, iate, ino|che io parli, che loro parlino.
Congiuntivo auf -ere und -ire|a, a, a, iamo, iate, ano|che io veda, che loro dormano.
Condizionale|Stamm vom Futur + ei, esti, ebbe, emmo, este, ebbero|parlerei, vorrebbe.
Irreale Bedingung|se + congiuntivo imperfetto, condizionale|Se avessi tempo, verrei.`,

latein: String.raw`
# Einstieg: Deklinieren und Übersetzen
a-Deklination Einzahl|-a, -ae, -ae, -am, -ā|Nominativ, Genitiv, Dativ, Akkusativ, Ablativ.
a-Deklination Mehrzahl|-ae, -arum, -is, -as, -is|puellae, puellarum.
o-Deklination Einzahl|-us, -i, -o, -um, -o|Neutrum: Nominativ und Akkusativ auf -um.
o-Deklination Mehrzahl|-i, -orum, -is, -os, -is|Neutrum: Nominativ und Akkusativ auf -a.
Personalendungen|-o, -s, -t, -mus, -tis, -nt|laudo, laudas, laudat.
# Formen und Fälle
Dritte Deklination Einzahl|-, -is, -i, -em, -e|rex, regis, regi, regem, rege.
Dritte Deklination Mehrzahl|-es, -um, -ibus, -es, -ibus|reges, regum, regibus.
KNG|gleicher Kasus + Numerus + Genus|Nicht gleiche Endung: poeta bonus.
# Verben
Imperfekt|Präsensstamm + ba + Endung|laudabam, monebas.
Futur|a- und e-Verben: b + Endung , übrige: a, e|laudabo, monebit; regam, reges.
Plusquamperfekt|Perfektstamm + eram|laudaveram.
Futur II|Perfektstamm + ero|laudavero, dritte Person Mehrzahl -erint.
Passiv im Präsens|-or, -ris, -tur, -mur, -mini, -ntur|laudor, laudaris.
Perfekt Passiv|Partizip Perfekt + sum|laudatus sum.
# Satzkonstruktionen
AcI|Kopfverb + Akkusativ + Infinitiv|Video puellam venire: Ich sehe, dass das Mädchen kommt.
Ablativus absolutus|Nomen im Ablativ + Partizip im Ablativ|Urbe capta: Nachdem die Stadt erobert worden war.
Gerundiv mit esse|Gerundiv + est + Dativ der Person|Liber mihi legendus est: Ich muss das Buch lesen.
# Autoren und ihre Welt
Hexameter|X x x · X x x · X x x · X x x · X x x · X x|Sechs Füsse, X ist lang, x kurz. Zwei kurze Silben können durch eine lange ersetzt werden.
Pentameter|X x x · X x x · X und X x x · X x x · X|Mit Pause in der Mitte, bildet mit dem Hexameter das Distichon.`,

geografie: String.raw`
# Karten, Gradnetz und Zeitzonen
Massstab|Wirklichkeit = Karte · Massstabszahl|1 : 25 000 heisst 4 cm sind 1 km.
Steigung|p = [Höhenunterschied//waagrechte Strecke] · 100 %|Höhenlinien zählen, Strecke messen.
Ortszeit|15° Länge = 1 Stunde|Nach Osten später, nach Westen früher.
Breitenkreise|1° Breite ≈ 111 km|Umfang 40 000 km durch 360.
# Erde und Relief
Plattentempo|v = [Strecke//Zeit]|1 cm pro Jahr sind 10 km in einer Million Jahre.
Erdbeben|+1 Magnitude ⇒ 10-mal Ausschlag, etwa 32-mal Energie|Die Skala ist logarithmisch.
Epizentrum|d ≈ 8 km/s · Δt|Δt ist der Abstand zwischen P- und S-Welle.
# Wetter und Klima
Trockene Luft|1 °C pro 100 m|Beim Aufsteigen kälter, beim Absinken wärmer.
Feuchte Luft|rund 0.6 °C pro 100 m|Beim Kondensieren wird Wärme frei.
Relative Feuchte|f = [vorhanden//maximal möglich] · 100 %|Warme Luft kann mehr aufnehmen.
Aride Monate|Niederschlag in mm < 2 · Temperatur in °C|Im Klimadiagramm liegt die blaue unter der roten Kurve.
# Klimawandel und Umwelt
Kohlenstoff und CO₂|m(CO₂) = [44//12] · m(C)|1 t Kohlenstoff ergibt 3.67 t CO₂.
Fussabdruck|Menge · Emissionsfaktor|Autofahrt: 100 km mit rund 0.2 kg pro km sind 20 kg.
# Bevölkerung, Migration und Stadt
Bevölkerungsdichte|D = [Einwohner//Fläche]|Schweiz: rund 220 pro km².
Natürliches Wachstum|Geburtenrate − Sterberate|In Promille. Durch 10 sind es Prozent.
Verdopplungszeit|T ≈ [70//p]|p ist das Wachstum in Prozent pro Jahr.
Bilanz|ΔB = Geburten − Todesfälle + Zuzüge − Wegzüge|Gilt für jedes Land.
# Globalisierung und Entwicklung
BIP pro Kopf|[BIP//Einwohner]|Sagt nichts über die Verteilung.
HDI|³√[G · B · E]|Geometrisches Mittel aus Gesundheit, Bildung und Einkommen, jeder Wert liegt zwischen 0 und 1.`,

wirtschaft: String.raw`
# Einstieg: Geld, Budget und deine Rechte
Zinseszins|K_n = K₀ · (1 + [p//100])^(n)|K₀ Startkapital, p Zinssatz, n Jahre.
Sparquote|[gespart//Einkommen] · 100 %|Budget: Einnahmen minus Ausgaben.
Rabatt|neu = alt · (1 − [p//100])|Zwei Rabatte multiplizieren sich, sie addieren sich nicht.
# Markt und Preis
Gleichgewicht|Angebot(p) = Nachfrage(p)|Gleichsetzen, nach p auflösen.
Preiselastizität|E = [Mengenänderung in %//Preisänderung in %]|Betrag grösser als 1 heisst elastisch.
Umsatz|U = p · x|Preis mal Menge.
# Konjunktur, Geld und Staat
BIP nach Ausgaben|BIP = C + I + G + (Ex − Im)|Konsum, Investitionen, Staat, Exporte minus Importe.
Teuerung|[Index neu − Index alt//Index alt] · 100 %|Aus dem Landesindex der Konsumentenpreise.
Realzins|real ≈ nominal − Inflation|Bei 1 % Zins und 2 % Teuerung verlierst du Kaufkraft.
Arbeitslosenquote|[Arbeitslose//Erwerbspersonen] · 100 %|Nicht durch die ganze Bevölkerung.
# Unternehmen und Rechnungswesen
Bilanz|Aktiven = Passiven|Mittelverwendung gleich Mittelherkunft.
Erfolg|Gewinn = Ertrag − Aufwand|Negativ heisst Verlust.
Buchungssatz|Soll an Haben|Aktivkonten nehmen im Soll zu, Passivkonten im Haben.
Break-even|x = [Fixkosten//Preis − variable Kosten]|Der Nenner heisst Deckungsbeitrag pro Stück.
Eigenkapitalrendite|[Gewinn//Eigenkapital] · 100 %|Zum Vergleich mit anderen Anlagen.
Eigenfinanzierungsgrad|[Eigenkapital//Gesamtkapital] · 100 %|Zeigt die Sicherheit.
# Recht: Grundlagen und Verträge
Vertrag|Antrag + Annahme = Vertrag|Übereinstimmende Willensäusserung, OR 1. Meist ohne besondere Form.
Haftung aus OR 41|Schaden + Widerrechtlichkeit + Kausalität + Verschulden|Alle vier müssen erfüllt sein.
Verzugszins|Z = [K · 5 · Tage//100 · 360]|5 % pro Jahr nach OR 104, wenn nichts anderes vereinbart ist.
# Staat und Politik der Schweiz
Referendum|50 000 Unterschriften in 100 Tagen|Gegen ein neues Gesetz, es zählt das Volksmehr.
Volksinitiative|100 000 Unterschriften in 18 Monaten|Für die Verfassung, es braucht Volks- und Ständemehr.
Bundesversammlung|200 + 46 = 246|Nationalrat und Ständerat zusammen.`,

kunst: String.raw`
# Gestalten: Farbe, Raum und Foto
Farbe im Licht|Rot + Grün + Blau = Weiss|Additiv, am Bildschirm.
Farbe beim Drucken|Cyan + Magenta + Gelb ≈ Schwarz|Subtraktiv, mit Tinte.
Goldener Schnitt|[a//b] = [a + b//a] ≈ 1.618|Das Ganze zum Grossen wie das Grosse zum Kleinen.
# Musiklehre
Dur|1 · 1 · ½ · 1 · 1 · 1 · ½|Ganz- und Halbtonschritte der Tonleiter.
Natürliches Moll|1 · ½ · 1 · 1 · ½ · 1 · 1|Beginnt auf dem sechsten Ton der Durtonleiter.
Dreiklang|Dur: 4 + 3 Halbtöne , Moll: 3 + 4 Halbtöne|Grosse und kleine Terz übereinander.
Frequenzen|Oktave 2 : 1 , Quinte 3 : 2 , Quarte 4 : 3|Einfache Verhältnisse klingen rein.
Halbton|f_neu = f · ¹²√[2]|Zwölf gleiche Schritte ergeben die Oktave.`,

philosophie: String.raw`
# Denken und Argumentieren
Modus ponens|Wenn A, dann B. A. ⇒ B.|Gültig.
Modus tollens|Wenn A, dann B. Nicht B. ⇒ Nicht A.|Gültig.
Fehlschluss|Wenn A, dann B. B. ⇒ A.|Ungültig: B kann auch andere Ursachen haben.
Stichhaltig|gültige Form + wahre Prämissen|Gültig allein genügt nicht.
# Ethik
Kant|Maxime → allgemeines Gesetz → widerspruchsfrei wollbar?|Und nie jemanden bloss als Mittel brauchen.
Utilitarismus|Nutzen = Summe Freude − Summe Leid|Die Handlung mit dem grössten Gesamtnutzen.
Aristoteles|zu wenig ← Mitte → zu viel|Feigheit, Mut, Tollkühnheit.
# Psychologie: Denken, Lernen, Gedächtnis
Klassische Konditionierung|neutraler Reiz + Futter → bald genügt der Reiz|Pawlow.
Operante Konditionierung|Verhalten + Folge → öfter oder seltener|Skinner: Verstärkung und Strafe.
Arbeitsgedächtnis|rund 4 Einheiten|Darum in Gruppen zusammenfassen.`
};
}
