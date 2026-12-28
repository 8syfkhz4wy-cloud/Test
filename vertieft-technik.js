// Vertiefung zu Physik und Informatik, Aufbau der Zeilen steht in vertieft-mathe.js
VERTIEFT.physik = String.raw`
# Messen, Einheiten und Dichte
- Einheiten als Kontrolle|Links und rechts vom Gleichheitszeichen müssen dieselben Einheiten stehen. Damit entlarvst du falsche Formeln, ohne sie zu kennen. Ist t = √(2 · h / g) möglich? Meter durch Meter pro Sekunde im Quadrat gibt Sekunden im Quadrat, die Wurzel davon Sekunden: Es passt. t = 2 · h / g ergäbe Sekunden im Quadrat und ist sicher falsch. Zahlenfaktoren wie die 2 prüft diese Methode aber nicht.
- Fehler weiterrechnen|Beim Addieren und Subtrahieren zählen die absoluten Unsicherheiten zusammen, beim Multiplizieren und Teilen die prozentualen. Eine Länge von 20.0 ± 0.1 cm hat 0.5 % Unsicherheit, zwei solche Seiten geben eine Fläche mit rund 1 %. Potenzen vervielfachen: Beim Volumen einer Kugel zählt die Unsicherheit des Radius dreifach. Darum lohnt es sich, gerade den Radius genau zu messen.
- Geraden aus Messwerten|Zeichne Messpunkte und lege eine Ausgleichsgerade hindurch, statt Punkte im Zickzack zu verbinden. Die Steigung ist oft die gesuchte Grösse: Trägst du m gegen V auf, ist sie die Dichte. Ist der Zusammenhang nicht linear, wählst du die Achsen anders, zum Beispiel h gegen t² beim freien Fall. Dann wird aus der Parabel eine Gerade mit Steigung g / 2.
- Mittlere Dichte|Bei gleichen Volumen ist die mittlere Dichte der Durchschnitt, bei gleichen Massen nicht. Rechne immer Gesamtmasse durch Gesamtvolumen. Dasselbe gilt für das mittlere Tempo: Gesamtweg durch Gesamtzeit.
= Dichte mit Unsicherheit|Ein Würfel hat die Kante 2.00 ± 0.02 cm und die Masse 63.2 ± 0.1 g.|ρ = 63.2 / 8.00 = 7.90 g/cm³.|Unsicherheit der Kante: 1 %, beim Volumen dreifach: 3 %.|Masse: 0.1 / 63.2 ≈ 0.16 %.|Zusammen rund 3.2 %, also ρ = 7.9 ± 0.3 g/cm³. Eisen (7.87) passt, Zink (7.14) und Kupfer (8.96) nicht.
x 1 m² = 100 cm²|1 m = 100 cm, also 1 m² = 100 · 100 = 10 000 cm².
x Viele Nachkommastellen bedeuten Genauigkeit|Das Ergebnis kann nie genauer sein als die Messung. 7.8954321 aus zwei Zentimetermassen ist Scheingenauigkeit.
+ Du fährst 60 km mit 120 km/h und 60 km mit 60 km/h. Mittleres Tempo?|Zeit 0.5 h + 1 h = 1.5 h, Weg 120 km: 80 km/h und nicht 90.
+ Eine Legierung besteht aus 100 g Gold (19.3 g/cm³) und 100 g Silber (10.5 g/cm³). Dichte?|V = 5.18 + 9.52 = 14.70 cm³, ρ = 200 / 14.70 ≈ 13.6 g/cm³. Der Durchschnitt der Dichten, 14.9, wäre falsch.
? Wie addieren sich Unsicherheiten beim Multiplizieren?|Die prozentualen Unsicherheiten werden addiert.
? Wie wird aus h = ½ · g · t² eine Gerade?|h gegen t² auftragen, die Steigung ist g / 2.
? Mittleres Tempo richtig berechnen?|Gesamtweg durch Gesamtzeit, nicht der Durchschnitt der Tempi

# Druck, Auftrieb und einfache Maschinen
- Woher Auftrieb kommt|Der Druck wächst mit der Tiefe, also drückt die Flüssigkeit unten stärker als oben. Beim Würfel mit Kante a ist der Unterschied ρ · g · a, mal Fläche a² gibt ρ · g · a³. Das ist genau das Gewicht der verdrängten Flüssigkeit. Der Auftrieb hängt also nicht von der Tiefe und nicht vom Material ab, nur vom verdrängten Volumen und der Dichte der Flüssigkeit.
- Schwimmen genau|Ein schwimmender Körper taucht so weit ein, bis der Auftrieb sein Gewicht trägt. Der eingetauchte Anteil ist das Verhältnis der Dichten: Eis in Meerwasser 0.92 / 1.03 ≈ 89 %. Darum sieht man vom Eisberg nur gut einen Zehntel. U-Boote ändern ihr Gewicht mit Wasser in den Tanks, Fische ihr Volumen mit der Schwimmblase.
- Luftdruck|Über jedem Quadratmeter lasten rund zehn Tonnen Luft. Wir spüren es nicht, weil der Druck in uns gleich gross ist. Ein Saugnapf hält, weil Luft von aussen drückt, nicht weil er «zieht». In der Höhe sinkt der Druck, etwa alle 5.5 km auf die Hälfte. Auf der Jungfrau siedet Wasser darum schon bei rund 87 °C.
- Drehmoment|M = F · r, wobei r der senkrechte Abstand der Kraftlinie zum Drehpunkt ist. Im Gleichgewicht müssen die Summe der Kräfte und die Summe der Drehmomente null sein. Den Drehpunkt wählst du dort, wo eine unbekannte Kraft angreift, dann fällt sie aus der Gleichung.
= Balken auf zwei Stützen|Ein Balken (20 kg, 4 m) liegt an beiden Enden auf. 1 m vom linken Ende steht eine Person mit 60 kg.|Drehpunkt links wählen, die linke Stützkraft fällt weg.|60 · 9.81 · 1 + 20 · 9.81 · 2 = F_rechts · 4.|588.6 + 392.4 = 981, also F_rechts ≈ 245 N.|F_links = 80 · 9.81 − 245 ≈ 540 N. Die nähere Stütze trägt mehr, das passt.
= Ist die Krone aus Gold?|Eine Krone wiegt in Luft 25.0 N, in Wasser 23.2 N.|Auftrieb: 1.8 N. Verdrängte Wassermasse: 1.8 / 9.81 = 0.183 kg, also V = 183 cm³.|Masse der Krone: 25.0 / 9.81 = 2.55 kg.|ρ = 2550 / 183 ≈ 13.9 g/cm³, reines Gold hätte 19.3. Es wurde gestreckt.
x Schwere Dinge gehen unter, leichte schwimmen|Entscheidend ist die Dichte. Ein Baumstamm von einer Tonne schwimmt, eine Büroklammer geht unter.
x Ein breiter See drückt stärker auf den Damm als ein schmaler|Der Druck hängt nur von der Tiefe ab, nicht von der Wassermenge dahinter.
+ In einem Boot auf einem kleinen Teich liegt ein Stein. Du wirfst ihn ins Wasser. Steigt oder sinkt der Wasserspiegel?|Er sinkt. Im Boot verdrängt der Stein sein Gewicht an Wasser, am Grund nur sein Volumen, und das ist weniger.
+ Welcher Druck herrscht in 30 m Tiefe im See, und was passiert mit einem Ballon von 4 L, der dort hingebracht wird?|Rund 4 bar (3 bar Wasser + 1 bar Luft). Sein Volumen sinkt auf 1 L, denn p · V bleibt gleich. Darum dürfen Taucherinnen beim Aufsteigen nie die Luft anhalten.
? Wovon hängt der Auftrieb ab?|Vom verdrängten Volumen und von der Dichte der Flüssigkeit
? Zwei Bedingungen für Gleichgewicht?|Summe der Kräfte null und Summe der Drehmomente null
? Welcher Anteil von schwimmendem Holz (600 kg/m³) ist unter Wasser?|60 %, das Verhältnis der Dichten

# Bewegungen
- Formeln aus dem Diagramm|Du musst die Formeln nicht auswendig können. Zeichne v gegen t: Bei konstanter Beschleunigung ist es eine Gerade. Die Fläche darunter ist ein Rechteck v₀ · t plus ein Dreieck ½ · a · t · t. Das ist genau s = v₀ · t + ½ · a · t². Setzt du t = (v − v₀) / a ein, bekommst du die dritte Formel ohne Zeit.
- Vorzeichen|Leg zuerst fest, welche Richtung positiv ist, und bleib dabei. Beim Wurf nach oben ist v₀ positiv und a = −9.81. Auch am höchsten Punkt ist die Beschleunigung nicht null, nur die Geschwindigkeit. Eine negative Beschleunigung heisst nicht automatisch Bremsen: Wer rückwärts fährt und schneller wird, hat v und a beide negativ.
- Der schiefe Wurf ganz|Flugzeit bei gleicher Höhe: t = 2 · v₀ · sin α / g. Weite: s = v₀² · sin(2α) / g, am grössten bei 45°. 30° und 60° geben dieselbe Weite, denn sin 60° = sin 120°. Startet man höher, als man landet, wie beim Kugelstossen, liegt der beste Winkel etwas unter 45°. Mit Luftwiderstand ist die Bahn keine Parabel mehr, sie fällt hinten steiler ab.
- Relativbewegung|Geschwindigkeiten addieren sich als Vektoren. Schwimmst du quer über einen Fluss, treibt er dich gleichzeitig ab. Die Zeit bis ans andere Ufer hängt nur vom Anteil quer zum Fluss ab. Willst du gerade gegenüber ankommen, musst du schräg gegen die Strömung schwimmen und brauchst länger.
= Einholen|Ein Velo fährt mit konstant 6 m/s an einem stehenden Auto vorbei, das genau dann mit 2 m/s² losfährt.|Wege gleichsetzen: 6t = ½ · 2 · t² = t².|t = 6 s (t = 0 ist der Start).|Ort: 36 m. Tempo des Autos: 2 · 6 = 12 m/s, genau doppelt so schnell wie das Velo.|Im v-t-Diagramm haben Rechteck und Dreieck jetzt dieselbe Fläche.
= Schiefer Wurf von einer Mauer|Ein Ball wird von 2 m Höhe mit 12 m/s unter 40° geworfen.|Zerlegen: vₓ = 12 · cos 40° = 9.19, v_y = 12 · sin 40° = 7.71 m/s.|Höhe: 0 = 2 + 7.71t − 4.905t².|t = (7.71 + √(59.5 + 39.2)) / 9.81 = (7.71 + 9.94) / 9.81 = 1.80 s.|Weite: 9.19 · 1.80 ≈ 16.5 m.
x Schwere Körper fallen schneller|Ohne Luft fallen alle gleich. Die grössere Gewichtskraft muss auch die grössere Masse beschleunigen.
x Beim Bremsweg heisst doppeltes Tempo doppelter Weg|Er wächst mit dem Quadrat: viermal so lang. Darum rettet 30 statt 50 km/h Leben.
+ Ein Stein fällt in einen Brunnen, nach 2.5 s hörst du den Aufprall. Wie tief ist er ungefähr, wenn du die Schallzeit vernachlässigst? Zu gross oder zu klein?|h = ½ · 9.81 · 6.25 ≈ 31 m. Zu gross, denn ein Teil der Zeit (rund 0.09 s) gehört dem Schall.
+ Ein Fluss ist 60 m breit und fliesst mit 1.0 m/s, du schwimmst 1.2 m/s quer dazu. Wie lange brauchst du, wie weit treibst du ab?|t = 60 / 1.2 = 50 s, Abdrift 50 m.
? Beschleunigung am höchsten Punkt eines Wurfs?|Weiterhin 9.81 m/s² nach unten, nur die senkrechte Geschwindigkeit ist null.
? Bei welchem Winkel ist die Wurfweite am grössten?|45°, wenn Start und Landung gleich hoch liegen
? Doppeltes Tempo: Wie ändert sich der Bremsweg?|Er wird viermal so lang.

# Kräfte und Newton
- Trägheit gegen Alltagsgefühl|Aristoteles dachte, ohne Kraft komme jede Bewegung zum Stillstand. Unser Gefühl sagt das auch, weil überall Reibung ist. Galilei und Newton drehten es um: Nicht das Fahren braucht eine Kraft, sondern das Ändern der Fahrt. Fährt ein Auto mit konstanten 100 km/h geradeaus, ist die Summe der Kräfte null. Der Motor gleicht nur Reibung und Luft aus.
- Kraft und Gegenkraft|Sie wirken immer auf zwei verschiedene Körper und heben sich darum nie gegenseitig auf. Die Erde zieht den Apfel, der Apfel zieht die Erde, beide gleich stark. Die Erde bewegt sich nur kaum, weil ihre Masse riesig ist. Gewicht und Normalkraft bei einem Buch auf dem Tisch sind kein solches Paar: Beide wirken auf das Buch.
- Mehrere Körper verbunden|Hängen zwei Massen an einem Seil, haben beide dieselbe Beschleunigung. Betrachte zuerst alles als einen Körper, um a zu finden. Danach nimmst du einen einzelnen und bekommst die Seilkraft. Zwei Gleichungen, zwei Unbekannte, fertig.
- Kräfte in der Kurve|Es gibt keine eigene Zentripetalkraft neben den anderen. Eine vorhandene Kraft übernimmt diese Rolle: Reibung beim Auto, Seilkraft beim Hammerwurf, Gravitation beim Mond. In der überhöhten Kurve hilft die Normalkraft mit. Ohne Reibung gilt dort tan α = v² / (r · g).
= Zwei Massen über eine Rolle|Links hängen 3 kg, rechts 5 kg, Rolle und Seil sind leicht und reibungsfrei.|Ganzes System: Antrieb (5 − 3) · 9.81 = 19.6 N, bewegte Masse 8 kg.|a = 19.6 / 8 = 2.45 m/s².|Linke Masse allein: F_S − 3 · 9.81 = 3 · 2.45, also F_S = 36.8 N.|Kontrolle rechts: 49.05 − 36.8 = 12.25 = 5 · 2.45. Stimmt.
= Schlitten mit Reibung|Ein Schlitten rutscht einen 20°-Hang hinunter, µ_G = 0.10. Welche Beschleunigung?|Hangabtrieb pro Kilogramm: 9.81 · sin 20° = 3.36.|Reibung: 0.10 · 9.81 · cos 20° = 0.92.|a = 3.36 − 0.92 = 2.44 m/s². Die Masse fällt heraus, ein schwerer Schlitten ist nicht schneller, solange die Luft keine Rolle spielt.
x Die Normalkraft ist immer m · g|Nur auf waagrechter Unterlage ohne weitere senkrechte Kräfte. Am Hang ist sie m · g · cos α, im Lift ändert sie sich mit der Beschleunigung.
x Ein Körper bewegt sich in Richtung der Kraft|Er wird in diese Richtung beschleunigt. Ein geworfener Ball fliegt nach oben, obwohl die Kraft nach unten zeigt.
+ Ein Auto (1200 kg) fährt mit 72 km/h durch eine Kurve mit Radius 80 m. Welche Haftreibungszahl braucht es mindestens?|v = 20 m/s. µ · m · g = m · v² / r, also µ = 400 / (80 · 9.81) ≈ 0.51. Auf Schnee (rund 0.2) rutscht es weg.
+ Eine 60-kg-Person fällt mit Fallschirm mit konstantem Tempo. Wie gross ist der Luftwiderstand?|Gleich gross wie das Gewicht: 589 N. Konstantes Tempo heisst Summe der Kräfte null.
? Sind Gewicht und Normalkraft ein Paar aus Kraft und Gegenkraft?|Nein, beide wirken auf denselben Körper. Ein Paar wirkt auf zwei verschiedene.
? Auto mit konstant 100 km/h geradeaus: resultierende Kraft?|Null
? Wie findest du die Seilkraft zwischen zwei verbundenen Körpern?|Zuerst a für das ganze System, dann Newton für einen einzelnen Körper

# Energie, Arbeit und Leistung
- Warum der Energiesatz so mächtig ist|Er fragt nur nach Anfang und Ende, nicht nach dem Weg dazwischen. Ob du senkrecht fällst oder eine kurvige Rutsche hinuntergleitest: Ohne Reibung hast du unten dasselbe Tempo √(2 · g · h). Nur die Zeit ist verschieden, darüber sagt der Energiesatz nichts. Kommt in einer Aufgabe keine Zeit vor, ist er meist der schnellste Weg.
- Arbeit als Fläche|Ist die Kraft nicht konstant, ist die Arbeit die Fläche unter der F-s-Kurve. Bei einer Feder wächst die Kraft linear, die Fläche ist ein Dreieck: ½ · D · s · s. Daher kommt die ½ in der Spannenergie. Die Bewegungsenergie folgt genauso: F · s = m · a · s, und mit v² = 2 · a · s wird daraus ½ · m · v².
- Leistung im Alltag|Ein Mensch leistet auf Dauer etwa 100 W, Profis am Berg gegen 400 W. Ein Wasserkocher zieht 2000 W, eine LED-Lampe 8 W. Ein Schweizer Haushalt braucht ungefähr 4500 kWh Strom im Jahr. Um das selber zu treten, müsstest du über fünf Jahre ohne Pause in die Pedale.
- Entwertung der Energie|Energie geht nie verloren, aber sie wird weniger nützlich. Aus Strom macht man leicht Wärme, aus lauwarmer Luft kaum wieder Strom. Darum zählt der Wirkungsgrad jeder Umwandlung, und bei Ketten multipliziert man: Kraftwerk 40 %, Leitung 93 %, Motor 90 % ergeben zusammen gut 33 %.
= Bungee: Wie tief geht es?|Eine Person (60 kg) springt mit einem 20 m langen Seil mit D = 100 N/m. Tiefster Punkt?|Dort ist v = 0. Ganze Lageenergie steckt im Seil: m · g · (20 + s) = ½ · D · s².|589(20 + s) = 50s², also 50s² − 589s − 11 772 = 0.|s = (589 + √(346 900 + 2 354 400)) / 100 = (589 + 1644) / 100 ≈ 22.3 m.|Tiefe: 42.3 m. Die Kraft im Seil ist dort 2230 N, also knapp das Vierfache des Gewichts.
= Bremsen mit Reibung|Ein Schlitten startet 8 m über der Ebene und rutscht reibungsfrei den Hang hinab, dann auf ebenem Schnee mit µ = 0.16 aus.|Energie oben: m · g · 8.|Reibungsarbeit: µ · m · g · s.|Gleichsetzen: s = 8 / 0.16 = 50 m. Masse und g fallen weg.
x Eine Kraft verrichtet immer Arbeit|Steht sie senkrecht zum Weg, ist die Arbeit null. Die Gravitation macht einen Satelliten auf der Kreisbahn weder schneller noch langsamer.
x Halbe Höhe, halbes Tempo|Nur die Energie ist halb. Das Tempo ist √½, also rund 71 % des Endtempos.
+ Mit welcher Geschwindigkeit rollt ein Wagen unten durch, der bei 25 m Höhe aus der Ruhe startet, und wie schnell ist er auf 10 m Höhe?|Unten √(2 · 9.81 · 25) ≈ 22.1 m/s. Auf 10 m: √(2 · 9.81 · 15) ≈ 17.2 m/s.
+ Ein Lift hebt 800 kg in 12 s um 30 m, der Motor nimmt 26 kW auf. Wirkungsgrad?|P = 800 · 9.81 · 30 / 12 = 19.6 kW. 19.6 / 26 ≈ 75 %.
? Wann ist der Energiesatz besser als die Bewegungsformeln?|Wenn keine Zeit gefragt ist oder der Weg krumm verläuft
? Woher kommt die ½ in der Spannenergie?|Die Kraft wächst linear, die Arbeit ist die Dreiecksfläche unter der F-s-Geraden.
? Gesamtwirkungsgrad einer Kette?|Produkt der einzelnen Wirkungsgrade

# Impuls und Stösse
- Impuls oder Energie?|Frag zuerst: Bleibt etwas haften, verbiegt sich etwas, wird es warm? Dann gilt nur der Impulssatz. Ist der Stoss elastisch, gelten beide. Vor und nach dem Stoss, etwa beim Hochpendeln, hilft wieder die Energie. Die häufigste Falle ist, über den Stoss hinweg mit dem Energiesatz zu rechnen.
- Stösse in der Ebene|Impuls ist ein Vektor, darum gilt die Erhaltung in x- und in y-Richtung getrennt. Stossen zwei gleich schwere Kugeln elastisch und nicht genau zentral, von denen eine ruhte, fliegen sie im rechten Winkel auseinander. Beim Billard kannst du das direkt sehen.
- Schwerpunkt|Der Schwerpunkt eines Systems bewegt sich so, als wäre alle Masse dort und alle äusseren Kräfte griffen dort an. Innere Kräfte ändern daran nichts. Explodiert eine Rakete im Flug, fliegt der gemeinsame Schwerpunkt der Teile auf der alten Wurfparabel weiter. Stehst du auf einem Boot und gehst nach vorn, rutscht das Boot nach hinten.
- Raketen|Eine Rakete stösst sich nicht an der Luft ab, sondern wirft Masse nach hinten. Die Schubkraft ist Ausströmgeschwindigkeit mal Massenstrom. Weil sie dabei leichter wird, beschleunigt sie immer stärker. Darum wirft man leere Stufen ab.
= Elastischer Stoss gegen eine ruhende Kugel|m₁ = 2 kg mit 6 m/s trifft m₂ = 1 kg in Ruhe.|v₁' = (m₁ − m₂) / (m₁ + m₂) · v₁ = 1/3 · 6 = 2 m/s.|v₂' = 2 · m₁ / (m₁ + m₂) · v₁ = 4/3 · 6 = 8 m/s.|Impuls: 12 = 4 + 8. Energie: 36 J = 4 + 32 J. Beides stimmt.|Relativgeschwindigkeit vorher 6, nachher 8 − 2 = 6.
= Ballistisches Pendel|Eine Kugel (10 g) bleibt in einem Klotz (1.99 kg) stecken, er schwingt 5.0 cm hoch.|Nach dem Stoss gilt Energie: v' = √(2 · 9.81 · 0.050) = 0.99 m/s.|Beim Stoss gilt Impuls: 0.010 · v = 2.00 · 0.99.|v ≈ 198 m/s.|Energieverlust: vorher rund 196 J, nachher 0.98 J. 99.5 % wurden Wärme und Verformung.
x Beim unelastischen Stoss geht Impuls verloren|Der Impuls bleibt immer erhalten, solange keine äussere Kraft wirkt. Verloren geht Bewegungsenergie.
x Ein weiches Auto ist unsicher|Die Knautschzone verlängert die Zeit. Bei gleichem Δp sinkt die Kraft.
+ Du (50 kg) springst mit 3 m/s von einem ruhenden Boot (100 kg) an Land. Was macht das Boot?|0 = 50 · 3 + 100 · v, also v = −1.5 m/s. Es fährt rückwärts.
+ Zwei Wagen, 2 kg mit 3 m/s nach rechts und 1 kg mit 6 m/s nach links, bleiben beim Stoss zusammen. Ergebnis?|Impuls 6 − 6 = 0, beide stehen still. Die ganze Bewegungsenergie von 9 + 18 = 27 J wird zu Wärme und Verformung.
? Welcher Satz gilt bei jedem Stoss?|Die Impulserhaltung
? Gleich schwere Kugeln, zentraler elastischer Stoss, eine ruht. Was passiert?|Sie tauschen die Geschwindigkeiten: Die erste bleibt stehen.
? Schubkraft einer Rakete?|Ausströmgeschwindigkeit mal ausgestossene Masse pro Sekunde

# Gravitation und Himmelsmechanik
- Schwerelos trotz Gravitation|Auf der Raumstation in 400 km Höhe ist g noch rund 8.7 m/s², also fast 90 % von hier. Die Menschen schweben, weil sie mit der Station zusammen dauernd um die Erde herum fallen. Dasselbe Gefühl hast du kurz im Freefall-Turm. Ein Satellit ist nichts anderes als ein Stein, den man so schnell wirft, dass sich die Erde unter ihm gleich schnell wegkrümmt.
- Masse eines Himmelskörpers bestimmen|Aus Umlaufzeit und Abstand eines Begleiters folgt die Zentralmasse: M = 4π² · r³ / (G · T²). So wägt man die Erde mit dem Mond, die Sonne mit der Erde und schwarze Löcher mit Sternen, die um sie kreisen. Die Masse des Begleiters fällt heraus.
- Gezeiten|Der Mond zieht die ihm zugewandte Seite der Erde stärker an als die Mitte und diese stärker als die Rückseite. Darum gibt es zwei Flutberge, und Hochwasser kommt rund alle 12 Stunden 25 Minuten. Stehen Sonne, Mond und Erde in einer Linie, addieren sich die Wirkungen zur Springflut.
- Energie einer Bahn|Die Gesamtenergie auf einer Kreisbahn ist −G · M · m / (2r), also halb so gross wie die potentielle. Negativ heisst gebunden. Will ein Satellit höher, muss er Energie bekommen, ist danach aber langsamer. Bremst ihn dünne Luft, sinkt er und wird paradoxerweise schneller.
= Masse der Sonne|Abstand Erde bis Sonne r = 1.50 · 10¹¹ m, T = 1 Jahr = 3.16 · 10⁷ s.|M = 4π² · r³ / (G · T²).|r³ = 3.38 · 10³³, T² = 9.99 · 10¹⁴.|M = 39.5 · 3.38 · 10³³ / (6.67 · 10⁻¹¹ · 9.99 · 10¹⁴) ≈ 2.0 · 10³⁰ kg.|Das ist rund 333 000-mal die Erde.
= Wo heben sich Erde und Mond auf?|Der Mond hat 1/81 der Erdmasse, Abstand 384 000 km. Gesucht ist der Punkt mit gleich starker Anziehung.|M / x² = (M / 81) / (d − x)².|Wurzel: 1 / x = 1 / (9 · (d − x)), also 9d − 9x = x.|x = 0.9d ≈ 346 000 km von der Erde entfernt.
x Im Weltall gibt es keine Gravitation|Sie reicht unendlich weit. Ohne sie flöge der Mond geradeaus davon.
x Jahreszeiten entstehen durch den Abstand zur Sonne|Die Erde ist Anfang Januar am nächsten. Entscheidend ist die um 23.4° geneigte Achse.
+ Ein Planet hat doppelte Masse und doppelten Radius der Erde. Wie gross ist g dort?|g = G · M / r²: 2 / 4 = halb so gross, rund 4.9 m/s².
+ Der Jupitermond Io braucht 1.77 Tage bei 4.22 · 10⁸ m Abstand. Europa braucht 3.55 Tage. Wie weit ist Europa weg?|(3.55 / 1.77)² = 4.02, dritte Wurzel 1.59. Abstand ≈ 6.71 · 10⁸ m.
? Warum schweben Menschen in der Raumstation?|Sie fallen zusammen mit der Station dauernd um die Erde, die Gravitation wirkt weiter.
? Wie bestimmt man die Masse eines Sterns?|Aus Abstand und Umlaufzeit eines Begleiters: M = 4π² · r³ / (G · T²)
? Was verursacht die Jahreszeiten?|Die Neigung der Erdachse um 23.4°

# Wärme und Gase
- Kinetische Gastheorie|Druck entsteht durch Stösse gegen die Wand. Rechnet man das durch, ist die mittlere Bewegungsenergie eines Teilchens 3/2 · k · T mit k = 1.38 · 10⁻²³ J/K. Temperatur ist also Bewegung, und bei 0 K wäre sie klassisch zu Ende. Leichte Moleküle sind bei gleicher Temperatur schneller. Darum hat die Erde ihren Wasserstoff ins All verloren, Stickstoff aber behalten.
- Anomalie und Ausdehnung|Festkörper dehnen sich mit Δl = α · l · ΔT aus. Eine Stahlbrücke von 100 m wird bei 40 °C mehr Temperatur rund 5 cm länger, darum gibt es Dehnfugen. Wasser ist die Ausnahme: zwischen 0 und 4 °C zieht es sich beim Erwärmen zusammen.
- Kreisprozesse im p-V-Diagramm|Die Fläche unter einer Kurve ist die Arbeit des Gases. Läuft ein Prozess im Kreis, ist die eingeschlossene Fläche der Gewinn pro Umlauf: im Uhrzeigersinn eine Wärmekraftmaschine, umgekehrt eine Wärmepumpe. Der höchste mögliche Wirkungsgrad ist 1 − T_kalt / T_warm in Kelvin (Carnot).
- Wärmepumpe und Kühlschrank|Sie schaffen Wärme von kalt nach warm und brauchen dafür Arbeit. Das widerspricht dem zweiten Hauptsatz nicht, denn von selbst geschieht es nicht. Eine Wärmepumpe mit Leistungszahl 4 macht aus 1 kWh Strom 4 kWh Heizwärme, drei davon stammen aus Luft oder Boden. Je kleiner der Temperaturunterschied, desto besser.
= Gas in zwei Schritten|Ein Gas hat 2.0 L, 1.0 bar und 300 K. Es wird bei konstantem Volumen auf 450 K erhitzt und dehnt sich dann isotherm auf 3.0 L aus.|Schritt 1 (V gleich): p = 1.0 · 450 / 300 = 1.5 bar.|Schritt 2 (T gleich): p = 1.5 · 2.0 / 3.0 = 1.0 bar.|Kontrolle mit p · V / T: vorher 2.0 / 300, nachher 3.0 / 450. Gleich.|Man hätte auch isobar direkt gehen können, die Arbeit wäre dann aber eine andere.
= Wirkungsgrad nach Carnot|Ein Kernkraftwerk arbeitet zwischen 320 °C und 30 °C.|In Kelvin: 593 und 303.|Höchstens 1 − 303 / 593 ≈ 49 %.|Wirklich erreicht werden rund 33 %, der Rest geht als Abwärme in Fluss oder Kühlturm.
x Kälte dringt ins Haus ein|Wärme fliesst hinaus. Kälte ist nur weniger Wärme.
x 20 °C ist doppelt so warm wie 10 °C|In Kelvin sind es 293 und 283, also nur 3.5 % mehr. Verhältnisse brauchen die absolute Skala.
+ Ein Metallstück (0.50 kg, 200 °C) kommt in 2.0 kg Wasser von 20 °C, am Schluss sind es 24 °C. Welche Wärmekapazität hat es?|c · 0.50 · 176 = 4180 · 2.0 · 4, also c = 33 440 / 88 = 380 J/(kg · K). Das passt zu Kupfer.
+ Warum friert man nach dem Schwimmen im Wind auch bei 28 °C?|Verdunsten braucht rund 2400 kJ pro Kilogramm. Der Wind trägt feuchte Luft weg, es verdunstet mehr, und die Energie dafür kommt aus der Haut.
? Höchster Wirkungsgrad einer Wärmekraftmaschine?|1 − T_kalt / T_warm, in Kelvin
? Was misst die Temperatur auf Teilchenebene?|Die mittlere Bewegungsenergie: 3/2 · k · T pro Teilchen
? Was ist die Leistungszahl einer Wärmepumpe?|Abgegebene Heizwärme geteilt durch eingesetzten Strom

# Elektrische Felder und Stromkreise
- Ein Bild für Spannung und Strom|Denk an Wasser: Spannung ist der Höhenunterschied, Strom die Wassermenge pro Sekunde, Widerstand die Enge des Rohrs. Verbraucht wird nie der Strom, sondern die Energie der Ladungen. Durch jede Stelle eines einfachen Kreises fliesst gleich viel. Das Bild hat Grenzen: Aus einer offenen Leitung läuft kein Strom aus.
- Felder zeichnen|Feldlinien zeigen von Plus nach Minus, sie kreuzen sich nie und stehen senkrecht auf Leitern. Dichte Linien heisst starkes Feld. Im Plattenkondensator ist das Feld gleichmässig, E = U / d. Im Innern eines Leiters ist es im Ruhezustand null, darum bist du im Auto bei Blitz geschützt (Faradayscher Käfig).
- Schaltungen vereinfachen|Such zuerst einfache Paare: reine Serie oder reine Parallelschaltung. Ersetz sie durch einen Widerstand, zeichne neu und wiederhole. Mit dem Gesamtstrom rechnest du dann rückwärts. Kontrollfragen: Parallel muss der Ersatzwiderstand kleiner sein als der kleinste, in Serie grösser als der grösste.
- Strom im Haus|Alle Geräte sind parallel an 230 V angeschlossen, damit jedes die volle Spannung hat. Werden es zu viele, wird der Strom zu gross und die Sicherung schaltet ab. Der FI-Schalter vergleicht Hin- und Rückstrom: Fehlen 30 mA, weil sie durch einen Menschen fliessen, unterbricht er in Millisekunden. Schon etwa 50 mA durch das Herz können tödlich sein.
= Spannungsteiler|Zwei Widerstände, 200 Ω und 400 Ω, liegen in Serie an 9 V.|Gesamt: 600 Ω, Strom 9 / 600 = 15 mA.|Spannungen: 200 · 0.015 = 3 V und 400 · 0.015 = 6 V. Sie teilen sich im Verhältnis der Widerstände.|Schliesst man parallel zu den 400 Ω nochmals 400 Ω an, sind es dort 200 Ω.|Jetzt teilt sich die Spannung zu 4.5 V und 4.5 V: Eine Last verändert den Teiler.
= Elektron im Plattenkondensator|Ein Elektron fliegt mit 1.0 · 10⁷ m/s zwischen 5.0 cm lange Platten mit E = 2000 V/m.|Flugzeit: t = 0.050 / 10⁷ = 5.0 · 10⁻⁹ s.|a = e · E / m = 1.6 · 10⁻¹⁹ · 2000 / 9.11 · 10⁻³¹ = 3.5 · 10¹⁴ m/s².|Ablenkung: ½ · a · t² ≈ 4.4 mm.|Es ist dieselbe Rechnung wie beim waagrechten Wurf, nur mit anderer Beschleunigung.
x Die Batterie liefert immer denselben Strom|Sie liefert ungefähr dieselbe Spannung. Der Strom hängt vom angeschlossenen Widerstand ab.
x Mehr Lampen parallel machen jede dunkler|Bei gleicher Spannung bleibt jede gleich hell. In Serie wird es dunkler.
+ Eine Batterie hat 9.0 V im Leerlauf und 8.4 V bei 0.50 A. Innenwiderstand und Kurzschlussstrom?|R_i = 0.6 / 0.5 = 1.2 Ω. Kurzschluss: 9.0 / 1.2 = 7.5 A.
+ Drei gleiche Widerstände von je 6 Ω: Welche Gesamtwerte sind möglich, wenn alle benutzt werden?|Serie 18 Ω, parallel 2 Ω, zwei parallel plus einer in Serie 9 Ω, zwei in Serie parallel zum dritten 4 Ω.
? Feldstärke im Plattenkondensator?|E = U / d, überall gleich
? Was misst ein FI-Schalter?|Die Differenz zwischen Hin- und Rückstrom. Fehlt etwas, schaltet er ab.
? Wie teilt sich die Spannung in einer Serieschaltung?|Im Verhältnis der Widerstände

# Magnetismus und Induktion
- Woher Magnetismus kommt|Magnetfelder entstehen durch bewegte Ladung. Im Eisen wirken unzählige winzige Kreisströme und Spins der Elektronen, die sich in Bereichen gleich ausrichten. Ein äusseres Feld dreht diese Bereiche, das Eisen wird magnetisch. Über 768 °C (Curie-Temperatur) zerstört die Wärme die Ordnung. Zerbrichst du einen Magneten, bekommst du zwei kleinere mit je zwei Polen, nie einen einzelnen Pol.
- Teilchen auf Kreisbahnen|Fliegt eine Ladung senkrecht ins Magnetfeld, ist q · v · B die Zentripetalkraft: r = m · v / (q · B). Im Massenspektrometer trennt man so Isotope, denn schwerere fliegen grössere Kreise. Die Umlaufzeit T = 2π · m / (q · B) hängt nicht vom Tempo ab, das nutzt das Zyklotron. Im CERN halten Magnete mit gut 8 T Protonen auf einem 27 km langen Ring.
- Induktion verstehen statt auswendig lernen|Schieb einen Leiter durch ein Magnetfeld: Die Elektronen darin bewegen sich mit und spüren die Lorentzkraft, sie sammeln sich an einem Ende. So entsteht U = B · l · v. Steht der Leiter still und ändert sich das Feld, entsteht ebenfalls Spannung. Faradays Gesetz fasst beides zusammen: Es zählt die Änderung des Flusses pro Zeit.
- Selbstinduktion|Schaltet man eine Spule ein, wehrt sie sich gegen die Änderung: Der Strom steigt nur allmählich. Beim Ausschalten entsteht kurz eine hohe Spannung, manchmal ein Funke. Die Zündspule im Auto nutzt das. In der Spule steckt die Energie ½ · L · I².
= Massenspektrometer|Ne-20 und Ne-22, einfach geladen, fliegen mit 1.0 · 10⁵ m/s in ein Feld von 0.10 T.|r = m · v / (q · B), Masse von Ne-20: 20 · 1.66 · 10⁻²⁷ = 3.32 · 10⁻²⁶ kg.|r₂₀ = 3.32 · 10⁻²⁶ · 10⁵ / (1.6 · 10⁻¹⁹ · 0.10) ≈ 0.208 m.|r₂₂ = 0.208 · 22 / 20 ≈ 0.228 m.|Nach einem Halbkreis liegen die Flecken 2 · 0.020 ≈ 4 cm auseinander.
= Stab auf Schienen|Ein Stab (l = 0.40 m) gleitet mit 5.0 m/s durch B = 0.60 T, der Kreis hat 2.0 Ω.|U = 0.60 · 0.40 · 5.0 = 1.2 V, I = 0.60 A.|Bremskraft: F = B · I · l = 0.60 · 0.60 · 0.40 = 0.144 N.|Mechanische Leistung: F · v = 0.72 W. Elektrisch: U · I = 0.72 W.|Genau gleich: Die Energie wird umgewandelt, nicht erschaffen. Das ist die Regel von Lenz in Zahlen.
x Ein starkes Magnetfeld erzeugt eine Spannung|Nur ein sich änderndes. Ein ruhender Magnet in einer ruhenden Spule bringt nichts.
x Ein Trafo macht aus wenig Strom mehr Energie|Er tauscht Spannung gegen Strom, U · I bleibt höchstens gleich. Mit Gleichstrom geht er gar nicht.
+ Ein Trafo hat 1150 und 60 Windungen und hängt an 230 V. Wie gross sind Ausgangsspannung und Eingangsstrom, wenn 2.0 A entnommen werden?|U₂ = 230 · 60 / 1150 = 12 V. Leistung 24 W, I₁ = 24 / 230 ≈ 0.10 A.
+ Ein Magnet fällt durch ein Kupferrohr viel langsamer als durch eines aus Plastik. Warum?|Er ändert den Fluss im Kupfer, es entstehen Wirbelströme. Nach Lenz bremsen sie ihn. Plastik leitet nicht.
? Radius einer Ladung im Magnetfeld?|r = m · v / (q · B)
? Spannung an einem bewegten Leiter?|U = B · l · v
? Was passiert, wenn man einen Magneten zerbricht?|Es entstehen zwei Magnete mit je Nord- und Südpol.

# Schwingungen und Wellen
- Energie in der Schwingung|Im Umkehrpunkt steckt alles in der Spannung, in der Mitte alles in der Bewegung. Die Summe ½ · D · A² bleibt gleich. Doppelte Amplitude bedeutet vierfache Energie. Daraus folgt sofort das grösste Tempo: ½ · m · v² = ½ · D · A², also v = A · √(D / m) = A · ω. Mit Reibung wird die Amplitude langsam kleiner, die Periode bleibt fast gleich.
- Schall|Schall ist eine Längswelle aus Verdichtungen, in Luft rund 343 m/s, in Wasser etwa 1500, in Stahl über 5000 m/s. Im Vakuum gibt es keinen. Die Tonhöhe ist die Frequenz, die Lautstärke hängt von der Amplitude ab, die Klangfarbe von den Obertönen. 10 dB mehr bedeuten zehnfache Intensität und klingen etwa doppelt so laut.
- Doppler-Effekt|Kommt eine Quelle näher, werden die Wellenberge zusammengeschoben: höherer Ton. f' = f / (1 − v / c) beim Annähern, mit Plus beim Entfernen. Licht ferner Galaxien ist zum Roten verschoben, daraus schloss man auf die Ausdehnung des Universums. Radar und Ultraschall messen so Tempo und Blutfluss.
- Beugung und Interferenz|Wellen gehen um Ecken, besonders wenn das Hindernis ähnlich gross ist wie die Wellenlänge. Darum hörst du jemanden hinter der Tür, siehst ihn aber nicht. Beim Doppelspalt kommt ein helles Bild heraus, wo Licht plus Licht heller wird, und dunkle Streifen, wo Licht plus Licht Dunkelheit ergibt. Genau das beweist die Wellennatur.
= Federpendel vollständig|Eine Masse von 0.25 kg hängt an einer Feder mit D = 40 N/m und wird 5.0 cm ausgelenkt.|ω = √(40 / 0.25) = 12.6 s⁻¹, T = 2π / ω ≈ 0.50 s.|Grösstes Tempo: A · ω = 0.050 · 12.6 = 0.63 m/s, in der Mitte.|Grösste Beschleunigung: A · ω² = 8.0 m/s², am Rand.|Energie: ½ · 40 · 0.050² = 0.050 J.
= Gitarrensaite|Eine Saite von 65 cm klingt mit 110 Hz.|Grundton: λ = 2 · 0.65 = 1.30 m.|Wellengeschwindigkeit auf der Saite: 110 · 1.30 = 143 m/s.|Drückst du im 12. Bund, ist sie halb so lang: 220 Hz, eine Oktave höher.|In der Luft hat der Ton λ = 343 / 110 = 3.1 m, denn dort ist nur die Frequenz dieselbe.
x Schwerere Pendel schwingen langsamer|Beim Fadenpendel zählt nur die Länge und g. Bei der Feder macht mehr Masse die Schwingung langsamer.
x Beim Übergang in Wasser ändert Licht seine Frequenz|Frequenz und Farbe bleiben. Tempo und Wellenlänge werden kleiner.
+ Du siehst einen Blitz und hörst den Donner 6 s später. Wie weit ist er weg?|343 · 6 ≈ 2060 m, also gut 2 km. Faustregel: Sekunden durch 3 gibt Kilometer.
+ Ein Krankenwagen (700 Hz) fährt mit 25 m/s auf dich zu und danach weg. Welche Töne hörst du?|Zu dir: 700 / (1 − 25/343) ≈ 755 Hz. Weg: 700 / (1 + 25/343) ≈ 652 Hz.
? Doppelte Amplitude: Wie viel mehr Energie?|Viermal so viel
? Was hört man beim Doppler-Effekt, wenn die Quelle näher kommt?|Einen höheren Ton, die Wellen werden zusammengeschoben.
? Wo ist beim Pendel das Tempo, wo die Beschleunigung am grössten?|Tempo in der Mitte, Beschleunigung in den Umkehrpunkten

# Optik
- Warum Licht gebrochen wird|Im Glas ist Licht langsamer. Trifft eine Lichtfront schräg auf, wird die eine Seite zuerst gebremst, und die Front schwenkt, wie ein Wagen, dessen rechtes Rad in den Sand gerät. n = c / v gibt an, um welchen Faktor es langsamer ist. Blaues Licht wird stärker gebremst als rotes (Dispersion), darum fächert ein Prisma Weiss in Farben auf.
- Bilder konstruieren und deuten|Lauf bei der Sammellinse alle Fälle durch: Gegenstand weiter als 2f: verkleinertes, umgekehrtes, reelles Bild (Auge, Kamera). Genau 2f: gleich gross. Zwischen f und 2f: vergrössert und reell (Projektor). Innerhalb f: vergrössert, aufrecht, virtuell (Lupe). Reell heisst, man kann es auf einem Schirm auffangen.
- Optische Geräte|Das Mikroskop vergrössert zweimal: Das Objektiv macht ein reelles Zwischenbild, das Okular wirkt als Lupe. Beim Fernrohr ist die Vergrösserung f_Objektiv / f_Okular. Wichtiger als Vergrösserung ist die Auflösung: Wegen der Beugung kann ein Lichtmikroskop nichts trennen, was näher als rund 200 nm beisammen liegt. Darum braucht man für Viren Elektronenmikroskope.
- Regenbogen und blauer Himmel|Beim Regenbogen wird Licht im Tropfen gebrochen, innen reflektiert und wieder gebrochen, Rot unter etwa 42°. Die Sonne steht dabei immer hinter dir. Der Himmel ist blau, weil Luftmoleküle kurze Wellen viel stärker streuen (Rayleigh). Abends legt das Licht einen langen Weg zurück, das Blau ist herausgestreut, Rot bleibt.
= Lupe berechnen|f = 5 cm, eine Briefmarke liegt 4 cm vor der Linse.|1/b = 1/5 − 1/4 = −1/20, also b = −20 cm.|Negativ heisst virtuell: Das Bild liegt auf derselben Seite, 20 cm entfernt.|Vergrösserung: 20 / 4 = 5-fach, aufrecht.
= Brechung durch eine Glasplatte|Licht trifft unter 50° auf eine 3.0 cm dicke Platte mit n = 1.5.|sin β = sin 50° / 1.5 = 0.511, also β = 30.7°.|Beim Austritt wird es wieder auf 50° gebrochen: Der Strahl ist parallel verschoben.|Verschiebung: d · sin(α − β) / cos β = 3.0 · sin 19.3° / cos 30.7° ≈ 1.15 cm.
x Winkel zur Oberfläche messen|Immer zum Lot. Wer 30° zur Fläche misst, muss mit 60° rechnen.
x Deckt man die halbe Linse ab, fehlt das halbe Bild|Das ganze Bild bleibt, es wird nur dunkler. Von jedem Punkt gehen Strahlen durch jeden Teil der Linse.
+ Ein Fisch scheint 60 cm tief zu sein, du schaust senkrecht hinein. Wie tief ist er wirklich?|Scheinbare Tiefe = wahre Tiefe / n, also 60 · 1.33 ≈ 80 cm.
+ Du willst ein Dia auf das 40-Fache vergrössern, die Leinwand ist 4.1 m vom Dia entfernt. Welche Brennweite?|b = 40g und g + b = 4.1 m, also g = 0.10 m, b = 4.0 m. 1/f = 10 + 0.25, f ≈ 9.8 cm.
? Gegenstand zwischen f und 2f: Was für ein Bild?|Reell, umgekehrt, vergrössert, wie beim Projektor
? Warum ist der Himmel am Abend rot?|Auf dem langen Weg durch die Luft wird das Blau herausgestreut, Rot bleibt übrig.
? Was begrenzt die Auflösung eines Lichtmikroskops?|Die Beugung, rund 200 nm

# Relativität und Quantenphysik
- Die Lichtuhr|Ein Lichtblitz läuft zwischen zwei Spiegeln hin und her. Fliegt die Uhr an dir vorbei, siehst du eine schräge, längere Strecke. Weil Licht für alle gleich schnell ist, muss zwischen zwei Ticks mehr Zeit vergehen. Mit Pythagoras folgt aus diesem Bild direkt t = γ · t₀. Es braucht also keine höhere Mathematik, nur den Mut, das Postulat ernst zu nehmen.
- Gleichzeitigkeit und Zwillinge|Zwei Blitze, die für dich am Bahndamm gleichzeitig einschlagen, sind es für jemanden im Zug nicht. Beim Zwillingsparadox ist die reisende Schwester jünger. Es ist kein Widerspruch, weil die beiden nicht gleichwertig sind: Nur sie wechselt beim Umkehren ihr Bezugssystem. Mit Atomuhren in Flugzeugen wurde der Effekt 1971 gemessen.
- E = m · c²|Masse ist eine Form von Energie. Ein Gramm entspricht 9 · 10¹³ J, das sind 25 Millionen kWh. Bei chemischen Reaktionen ist die Massenänderung unmessbar klein, bei Kernreaktionen fast ein Promille. Nichts mit Masse erreicht c, weil γ und damit die nötige Energie gegen unendlich gehen.
- Was die Quantenphysik wirklich sagt|Schickt man Elektronen einzeln durch den Doppelspalt, macht jedes einen Punkt. Nach Tausenden entsteht trotzdem ein Streifenmuster. Die Wellenfunktion gibt nur Wahrscheinlichkeiten an. Misst man, durch welchen Spalt sie gehen, verschwinden die Streifen. Nicht weil wir zu grob sind, sondern weil die Natur vorher nichts festgelegt hat. Laser, Chips und Magnetresonanz bauen auf dieser Theorie.
= Reise zu einem Stern|Ein Schiff fliegt mit 0.80 c zu einem 8.0 Lichtjahre entfernten Stern.|Aus Sicht der Erde: 8.0 / 0.80 = 10 Jahre.|γ = 1 / √(1 − 0.64) = 1 / 0.6 = 1.67.|An Bord vergehen 10 / 1.67 = 6.0 Jahre.|Für die Besatzung ist die Strecke verkürzt: 8.0 · 0.6 = 4.8 Lichtjahre, und 4.8 / 0.80 = 6.0. Beide Sichtweisen passen zusammen.
= Fotoeffekt mit Gegenspannung|Licht mit 300 nm trifft auf Zink (Austrittsarbeit 4.3 eV) und auf Natrium (2.3 eV).|Photonenenergie: 1240 / 300 = 4.13 eV.|Zink: kleiner als 4.3, keine Elektronen, egal wie hell.|Natrium: 4.13 − 2.3 = 1.83 eV.|Eine Gegenspannung von 1.83 V stoppt die schnellsten. Trägt man sie gegen die Frequenz auf, ist die Steigung h / e.
x Alles ist relativ|Lichtgeschwindigkeit und Naturgesetze sind es gerade nicht. Einstein selbst hätte «Invariantentheorie» passender gefunden.
x Unschärfe entsteht durch schlechte Messgeräte|Sie gehört zur Natur. Ein Teilchen hat nicht gleichzeitig einen genauen Ort und einen genauen Impuls.
+ Welche Wellenlänge hat ein Elektron mit 1.0 · 10⁶ m/s, und warum taugt es fürs Mikroskop?|λ = 6.63 · 10⁻³⁴ / (9.11 · 10⁻³¹ · 10⁶) ≈ 0.73 nm. Das ist fast tausendmal kleiner als sichtbares Licht, die Auflösung wird entsprechend besser.
+ Ein Laserpointer hat 1.0 mW bei 620 nm. Wie viele Photonen sind das pro Sekunde?|E = 1240 / 620 = 2.0 eV = 3.2 · 10⁻¹⁹ J. 10⁻³ / 3.2 · 10⁻¹⁹ ≈ 3 · 10¹⁵ Photonen.
? Warum gibt es Zeitdilatation?|Licht ist für alle gleich schnell. In einer bewegten Lichtuhr legt es einen längeren Weg zurück.
? Was gibt das Quadrat der Wellenfunktion an?|Die Wahrscheinlichkeit, ein Teilchen an einem Ort zu finden
? Helleres Licht unter der Grenzfrequenz: Was passiert beim Fotoeffekt?|Nichts. Mehr Photonen helfen nicht, wenn jedes einzelne zu wenig Energie hat.

# Kernphysik und Radioaktivität
- Warum Kerne zerfallen|Im Kern stossen sich Protonen elektrisch ab, die starke Kernkraft hält aber alle Nukleonen auf kürzeste Distanz zusammen. Neutronen wirken als Kitt. Leichte Kerne sind bei gleich vielen Protonen und Neutronen stabil, schwere brauchen mehr Neutronen. Zu viele Neutronen: Beta minus. Zu wenige: Beta plus oder Elektroneneinfang. Zu gross: Alpha. Ab Bismut gibt es keinen völlig stabilen Kern mehr.
- Die Kurve der Bindungsenergie|Trägt man die Bindungsenergie pro Nukleon gegen die Massenzahl auf, steigt sie steil bis Eisen und fällt dann langsam. Alles, was Richtung Eisen geht, gibt Energie frei: leichte Kerne durch Fusion, schwere durch Spaltung. Darum endet die Fusion in Sternen bei Eisen, schwerere Elemente entstehen in Supernovae und bei verschmelzenden Neutronensternen.
- Strahlung und Körper|Strahlung schlägt Elektronen aus Molekülen und kann DNA beschädigen. Äusserlich ist Alpha harmlos, eingeatmet am gefährlichsten. Schutz bieten Abstand (doppelter Abstand, ein Viertel), kurze Zeit und Abschirmung. In der Medizin nutzt man Technetium-99m zum Abbilden, weil es nur rund 6 Stunden Halbwertszeit hat, und Bestrahlung gegen Tumore.
- Kernenergie abwägen|Dafür: sehr wenig CO₂, viel Leistung auf wenig Fläche, unabhängig vom Wetter. Dagegen: Unfallrisiko, hohe Kosten, Abfälle, die über Hunderttausende Jahre sicher liegen müssen. In der Schweiz beschloss das Volk 2017, keine neuen Werke zu bewilligen, das wird politisch wieder diskutiert. Fusion verspricht weniger Abfall, ist aber noch nicht im Kraftwerk erprobt.
= Energie einer Kernspaltung|U-235 + n → Ba-141 + Kr-92 + 3 n. Massen in u: 235.0439, 140.9144, 91.9262, n 1.0087.|Links: 236.0526. Rechts: 140.9144 + 91.9262 + 3.0261 = 235.8667.|Δm = 0.1859 u, 1 u entspricht 931.5 MeV.|E ≈ 173 MeV pro Kern. Mit den späteren Zerfällen sind es rund 200 MeV.|Verbrennt ein C-Atom, werden etwa 4 eV frei. Das ist rund 50 Millionen Mal weniger.
= Aktivität einer Probe|Eine Probe Technetium-99m (T = 6.0 h) hat um 8 Uhr 800 MBq. Wie viel um 17 Uhr?|9 Stunden sind 1.5 Halbwertszeiten.|A = 800 · (1/2)^(1.5) = 800 · 0.354 ≈ 283 MBq.|Unter 10 MBq sinkt sie nach t = 6 · lg 80 / lg 2 ≈ 38 Stunden.
x Bestrahlte Gegenstände werden radioaktiv|Gamma- und Röntgenstrahlen machen nichts radioaktiv. Bestrahlung ist nicht dasselbe wie Verunreinigung mit radioaktivem Stoff.
x Nach zwei Halbwertszeiten ist alles weg|Es bleibt ein Viertel, nach zehn rund ein Tausendstel.
+ U-238 zerfällt über viele Schritte zu Pb-206. Wie viele Alpha- und Betazerfälle sind es?|Masse: 32 / 4 = 8 Alpha. Ordnungszahl: 92 − 16 = 76, Blei hat 82, also 6 Beta minus.
+ In einem Gestein sind gleich viele Atome K-40 und daraus entstandenes Argon plus Calcium. Wie alt ist es? (T = 1.25 Milliarden Jahre)|Die Hälfte ist zerfallen, also eine Halbwertszeit: 1.25 Milliarden Jahre.
? Welcher Kern hat fast die grösste Bindungsenergie pro Nukleon?|Eisen, darum endet die Fusion in Sternen dort.
? Drei Schutzregeln gegen Strahlung?|Abstand, kurze Zeit, Abschirmung
? Wann zerfällt ein Kern mit Beta minus?|Wenn er zu viele Neutronen hat
`;

VERTIEFT.informatik = String.raw`
# Erste Programme mit Python
- Ein Programm Schritt für Schritt verfolgen|Zeichne eine Tabelle mit einer Spalte pro Variable und schreib nach jeder Zeile die neuen Werte auf. Dieser Schreibtischtest wirkt altmodisch, ist aber die sicherste Methode, um fremden Code zu verstehen und Fehler zu finden. In der Prüfung hast du keinen Computer, dort ist er dein wichtigstes Werkzeug.
- Vom Problem zum Programm|Fang nicht mit Tippen an. Lös die Aufgabe zuerst von Hand mit einem Beispiel und beobachte, was du dabei tust. Schreib diese Schritte in einfachen Sätzen auf (Pseudocode). Dann übersetz jeden Satz in eine Zeile. Teste mit normalen Werten, mit Randfällen (0, leer, sehr gross) und mit Unsinn.
- Zeichenketten|Ein String verhält sich wie eine Liste von Zeichen: wort[0] ist der erste Buchstabe, wort[-1] der letzte, wort[1:4] ein Ausschnitt ohne das letzte angegebene Zeichen, len(wort) die Länge. Verändern kannst du ihn nicht, du baust einen neuen: "M" + wort[1:]. Mit f"{name} hat {punkte} Punkte" setzt du Werte bequem in einen Text ein.
- Guter Stil|Namen sollen sagen, was drin ist: summe statt s, anzahlFehler statt x2. Eine Funktion erledigt eine Sache. Kommentare erklären das Warum, nicht das Was. Code wird viel öfter gelesen als geschrieben, meistens von dir selbst, drei Wochen später.
= Zahlenraten programmieren|geheim = random.randint(1, 100) wählt die Zahl, versuche = 0 zählt mit.|while True: beginnt eine Schleife, die erst mit break endet.|tipp = int(input("Dein Tipp? ")) liest ein und wandelt in eine Zahl um.|versuche = versuche + 1, dann vergleichen: if tipp < geheim: «zu klein», elif tipp > geheim: «zu gross», else: «Treffer», break.|Verbesserung: Eingaben prüfen, damit ein Buchstabe das Programm nicht abstürzen lässt. Beste Strategie der Spielerin: immer die Mitte, dann reichen sieben Versuche.
= Schreibtischtest|a = 12, b = 18, dann while b != 0: a, b = b, a % b, am Schluss print(a).|Start: a = 12, b = 18.|1. Durchlauf: a = 18, b = 12 % 18 = 12.|2. Durchlauf: a = 12, b = 18 % 12 = 6.|3. Durchlauf: a = 6, b = 0. Ausgabe 6: Das ist der grösste gemeinsame Teiler, das Verfahren stammt von Euklid.
x if x = 5:|Ein Gleichheitszeichen weist zu, zwei vergleichen: if x == 5:
x alter = input("Alter? "), dann alter + 1|input liefert immer Text. Zuerst umwandeln: alter = int(input("Alter? ")).
+ Wie prüfst du, ob ein Wort ein Palindrom ist, also rückwärts gleich lautet?|wort == wort[::-1]. Oder von aussen nach innen vergleichen: wort[i] mit wort[len(wort) − 1 − i], bis zur Mitte.
+ Welche Werte nimmt i an? for i in range(10, 0, -3)|10, 7, 4, 1. Die 0 wird nicht mehr erreicht.
? Was ist ein Schreibtischtest?|Den Code von Hand durchgehen und alle Variablenwerte in einer Tabelle mitschreiben
? Was liefert "Matura"[1:4]?|"atu", das Ende zählt nicht mit
? Wie kommst du aus while True: heraus?|Mit break

# Tabellen, Daten und sicher im Netz
- Sauber aufgebaute Daten|Eine Zeile pro Fall, eine Spalte pro Merkmal, in jeder Zelle genau ein Wert, keine leeren Zeilen, Einheiten in den Titel. Mit solchen Tabellen funktionieren Sortieren, Filtern und Pivot-Tabellen auf Anhieb. Farben und verbundene Zellen sehen hübsch aus, sind aber für den Computer keine Information.
- Funktionen, die dir Arbeit abnehmen|WENN entscheidet: =WENN(B2>=4;"genügend";"ungenügend"). SUMMEWENN addiert nur passende Zeilen. SVERWEIS sucht einen Wert in einer Liste und holt den Eintrag daneben. RUNDEN rundet wirklich, das Zahlenformat nur die Anzeige. Verschachtelte Formeln baust du von innen nach aussen und testest jeden Teil einzeln.
- Mit Diagrammen lügen|Beginnt die Achse nicht bei null, wirkt ein kleiner Unterschied riesig. Ausgewählte Zeiträume, zwei verschiedene Achsen oder dreidimensionale Kuchen verzerren ebenfalls. Frag bei jedem Diagramm: Wo beginnt die Achse, woher kommen die Daten, was fehlt?
- Spuren im Netz|Webseiten setzen Cookies, erkennen Geräte wieder und verkaufen Profile für Werbung. Fotos können den Ort der Aufnahme enthalten. Das Schweizer Datenschutzgesetz gibt dir das Recht zu erfahren, was über dich gespeichert ist, und es löschen zu lassen. Praktisch: Berechtigungen der Apps prüfen, Standort nur bei Bedarf, öffentliche WLANs nur mit https.
= Notentabelle mit Gewichten|A2 bis A5 enthalten Noten, B2 bis B5 die Gewichte.|Naiv: =MITTELWERT(A2:A5), aber dann zählt jede Prüfung gleich.|Richtig: =SUMMENPRODUKT(A2:A5;B2:B5)/SUMME(B2:B5).|Beispiel: Noten 5, 4, 5.5, 4.5 mit Gewichten 1, 2, 1, 1: (5 + 8 + 5.5 + 4.5) / 5 = 4.6.|Auf Viertel runden: =RUNDEN(X*4;0)/4 mit X als Zelle des Schnitts, hier 4.5.
x Ein sicheres Passwort ist kurz und kompliziert|Länge schlägt Sonderzeichen. Vier zufällige Wörter sind stärker und leichter zu merken als «P4$w».
x Inkognito macht unsichtbar|Es löscht nur den Verlauf auf deinem Gerät. Anbieter, Schule und Webseite sehen dich trotzdem.
+ Ein Diagramm zeigt den Umsatz 98, 99, 101 Millionen als steile Treppe. Was ist passiert, und wie stellst du es fair dar?|Die Achse beginnt bei etwa 97. Fair: bei null beginnen oder das Wachstum in Prozent angeben, hier rund 3 % in zwei Schritten.
+ In A stehen Klassen, in B Punkte. Welche Formel summiert nur die Klasse 1a?|=SUMMEWENN(A2:A100;"1a";B2:B100)
? Regel für saubere Tabellen?|Eine Zeile pro Fall, eine Spalte pro Merkmal, ein Wert pro Zelle
? Was tut SVERWEIS?|Es sucht einen Wert in der ersten Spalte einer Liste und liefert den Eintrag aus einer anderen Spalte.
? Was verrät der Inkognitomodus trotzdem?|Deine Aktivität gegenüber Webseiten, Schule und Internetanbieter

# Zahlen, Zeichen und Daten im Computer
- Warum gerade binär?|Zwei Zustände lassen sich technisch sicher unterscheiden: Strom oder kein Strom. Bei zehn Spannungsstufen würde jede kleine Störung Fehler machen. Hexadezimal ist nur eine bequeme Schreibweise, denn vier Bit passen genau in ein Zeichen: 1010 1111 ist AF. Farben im Web sind darum sechs Hexziffern: #FF0080 heisst 255 Rot, 0 Grün, 128 Blau.
- Überlauf und seine Folgen|Mit 8 Bit ohne Vorzeichen folgt auf 255 wieder 0. 1996 explodierte die Rakete Ariane 5 kurz nach dem Start, weil eine zu grosse Zahl in 16 Bit gepresst wurde. 2038 läuft der 32-Bit-Zähler für Sekunden seit 1970 über. Python rechnet mit beliebig grossen ganzen Zahlen, viele andere Sprachen nicht.
- Analog wird digital|Abtasten heisst, in festen Zeitabständen zu messen, Quantisieren heisst, jeden Wert auf eine Stufe zu runden. Nach Nyquist und Shannon muss man mehr als doppelt so oft abtasten wie die höchste Frequenz. Wir hören bis rund 20 kHz, darum nimmt die CD 44.1 kHz. Tastet man zu selten ab, entstehen falsche Töne (Aliasing), wie Räder im Film, die rückwärts drehen.
- Fehler erkennen und beheben|Ein Paritätsbit macht die Zahl der Einsen gerade: Kippt ein Bit, fällt es auf. Prüfziffern bei IBAN und ISBN fangen Tippfehler ab. Der Hamming-Code speichert so geschickt mehrere Prüfbits, dass man sogar sieht, welches Bit falsch ist. QR-Codes bleiben lesbar, auch wenn bis zu 30 % fehlen.
= Huffman-Code bauen|Text: ABRAKADABRA. Häufigkeiten: A 5, B 2, R 2, K 1, D 1.|Die zwei seltensten verbinden: K und D zu 2.|Weiter: B und R zu 4, dann KD (2) mit BR (4) zu 6, dann A (5) dazu: 11.|Codes zum Beispiel: A = 0, K = 100, D = 101, B = 110, R = 111.|Länge: 5 · 1 + 6 · 3 = 23 Bit statt 11 · 8 = 88 Bit. Kein Code ist Anfang eines anderen, darum ist er eindeutig lesbar.
= Von dezimal zu binär und hexadezimal: 202|202 = 128 + 64 + 8 + 2.|Binär: 1100 1010.|Vierergruppen: 1100 = 12 = C, 1010 = 10 = A.|Hexadezimal: CA. Probe: 12 · 16 + 10 = 202.
x Mit 8 Bit reicht die Zahl bis 256|Es sind 256 verschiedene Werte, von 0 bis 255.
x Kommazahlen mit == vergleichen|Wegen Rundung ist 0.1 + 0.2 nicht genau 0.3. Vergleich besser, ob der Unterschied winzig ist.
+ Wie viele Bit brauchst du mindestens, um jedem der 26 Kantone eine Nummer zu geben?|2⁴ = 16 reicht nicht, 2⁵ = 32 schon: 5 Bit.
+ Ein Foto hat 4000 × 3000 Pixel mit 24 Bit Farbe und ist als JPEG 4 MB gross. Um welchen Faktor wurde komprimiert?|Roh: 12 Millionen · 3 Byte = 36 MB. Faktor 9.
? Wie oft muss man ein Signal mindestens abtasten?|Mehr als doppelt so oft wie die höchste enthaltene Frequenz
? Was macht ein Paritätsbit?|Es ergänzt die Einsen auf eine gerade Zahl und verrät so ein gekipptes Bit.
? 1111 0000 hexadezimal und dezimal?|F0, also 240

# Programmieren: Bausteine
- Funktionen sauber entwerfen|Überleg zuerst, was hineingeht und was herauskommt, und schreib ein Beispiel dazu: schnitt([4, 5, 6]) gibt 5. Eine gute Funktion verändert nichts nebenbei und hängt nur von ihren Parametern ab. Dann kannst du sie einzeln testen und überall wiederverwenden. Schreib Tests als kurze Zeilen: assert schnitt([4, 5, 6]) == 5.
- Referenzen und Kopien|Bei Listen speichert die Variable nur, wo die Liste liegt. b = a kopiert die Adresse, nicht den Inhalt, und eine Funktion kann die Liste der Aufruferin verändern. Eine echte Kopie machst du mit a.copy() oder a[:]. Enthält die Liste wieder Listen, sind die inneren aber immer noch gemeinsam.
- Rekursion verstehen|Vertrau dem kleineren Aufruf: Nimm an, er löse das kleinere Problem richtig, und überleg nur, wie daraus die grosse Lösung wird. Der Computer legt jeden offenen Aufruf auf einen Stapel und arbeitet ihn rückwärts ab. Tausende Ebenen sprengen diesen Stapel. Alles Rekursive geht auch mit Schleifen, bei Bäumen ist Rekursion aber viel klarer.
- Fehler abfangen und vermeiden|try und except fangen erwartbare Fehler, etwa eine fehlende Datei oder Text statt Zahl. Fang nur, was du auch behandeln kannst, sonst versteckst du echte Fehler. Beim Suchen hilft Halbieren: Gib in der Mitte des Programms Werte aus. Stimmen sie, liegt der Fehler dahinter, sonst davor.
= Eine Funktion entwickeln: Primzahltest|Idee: n ist prim, wenn kein Teiler zwischen 2 und √n existiert.|def prim(n): und als Erstes if n < 2: return False.|t = 2, dann while t * t <= n: if n % t == 0: return False, danach t = t + 1.|Nach der Schleife: return True.|Test: prim(1) False, prim(2) True, prim(49) False, prim(97) True. Die 49 ist wichtig, weil sie prüft, ob √n mitzählt.
= Türme von Hanoi|n Scheiben sollen von A nach C, nie eine grössere auf eine kleinere.|Rekursiv denken: n − 1 Scheiben von A nach B, die grösste nach C, dann n − 1 von B nach C.|Basisfall: Bei 0 Scheiben ist nichts zu tun.|Züge: Z(n) = 2 · Z(n − 1) + 1, also Z(n) = 2ⁿ − 1.|Bei 64 Scheiben und einem Zug pro Sekunde dauert es rund 585 Milliarden Jahre.
x Eine Liste verändern, während man darüberläuft|Beim Löschen rutschen Elemente nach, und eines wird übersprungen. Bau besser eine neue Liste.
x print statt return|Mit print sieht der Mensch das Ergebnis, das Programm bekommt aber None und kann nicht weiterrechnen.
+ a = [1, 2]; b = a; b.append(3); c = a[:]; c.append(4). Was steht in a?|[1, 2, 3]. b ist dieselbe Liste wie a, c eine eigene Kopie.
+ Schreib rekursiv die Quersumme: quer(4711).|quer(n) = n, wenn n < 10, sonst n % 10 + quer(n // 10). 1 + quer(471) = 1 + 1 + 7 + 4 = 13.
? Wie machst du eine echte Kopie einer Liste in Python?|a.copy() oder a[:]
? Was gibt eine Funktion ohne return zurück?|None
? Wie viele Züge brauchen n Scheiben bei den Türmen von Hanoi?|2ⁿ − 1

# Algorithmen und Laufzeit
- Laufzeit am Code ablesen|Eine Schleife über n Elemente ist O(n). Zwei verschachtelte sind O(n²), zwei hintereinander bleiben O(n). Wird das Problem bei jedem Durchlauf halbiert, ist es O(log n). Teile-und-herrsche mit linearem Zusammenfügen ergibt O(n log n). Unterscheide besten, mittleren und schlechtesten Fall: Quicksort ist im Mittel O(n log n), im schlechtesten Fall O(n²).
- Binäre Suche genau|Merk dir zwei Grenzen, links und rechts. Schau die Mitte an. Ist sie zu klein, setz links = mitte + 1, zu gross, rechts = mitte − 1. Endet, wenn gefunden oder links > rechts. Die typischen Fehler sitzen genau an diesen +1 und −1. Vergisst man sie, läuft die Suche bei zwei Elementen ewig.
- Dynamische Programmierung|Rekursives Fibonacci berechnet dieselben Werte immer wieder und braucht für fib(40) über 300 Millionen Aufrufe. Speicherst du Zwischenergebnisse in einer Tabelle, sind es 40 Schritte. Das Rezept: Teilprobleme finden, die sich überschneiden, jedes einmal lösen, Ergebnis nachschlagen. So findet man auch optimale Rucksäcke und vergleicht DNA.
- Wenn exakt zu lange dauert|Eine Rundreise durch 20 Städte hat rund 6 · 10¹⁶ mögliche Reihenfolgen (19! / 2). Exakt durchprobieren ist aussichtslos. Heuristiken liefern schnell gute, nicht garantiert beste Lösungen: immer zur nächsten Stadt, danach Kreuzungen auflösen. In der Praxis genügt das meistens.
= Dijkstra von Hand|Kanten: A-B 4, A-C 1, C-B 2, B-D 5, C-D 8. Gesucht ist der kürzeste Weg von A nach D.|Start A = 0. Vorläufig: B 4, C 1. Kleinster ist C, fest.|Über C: B = 1 + 2 = 3 (besser als 4), D = 1 + 8 = 9.|Kleinster ist B = 3, fest. Über B: D = 3 + 5 = 8, besser als 9.|D = 8, Weg A, C, B, D. Dijkstra setzt voraus, dass keine Kante negativ ist.
= Merge Sort mit 6, 3, 8, 1|Teilen: 6, 3 und 8, 1, dann einzeln.|Zusammenfügen: 3, 6 und 1, 8.|Beide vorderen Zahlen vergleichen: 1, dann 3, dann 6, dann 8.|Tiefe: log₂ 4 = 2 Ebenen, pro Ebene höchstens 4 Schritte. Daher n · log n.
x O(n) ist immer schneller als O(n²)|Erst ab einer gewissen Grösse. Für zehn Elemente ist Insertion Sort oft schneller als Merge Sort.
x Binäre Suche klappt mit jeder Liste|Nur mit sortierter. Sonst wirfst du vielleicht die Hälfte mit dem Treffer weg.
+ Wie viele Vergleiche braucht die binäre Suche höchstens bei einer Milliarde Einträgen?|2³⁰ ≈ 1.07 Milliarden, also etwa 30.
+ Finde heraus, ob in einer Liste etwas doppelt vorkommt. Nenne drei Wege mit Laufzeit.|Alle Paare vergleichen: O(n²). Sortieren und Nachbarn vergleichen: O(n log n). Gesehene Werte in einer Menge merken: im Schnitt O(n), braucht aber Speicher.
? Laufzeit von zwei verschachtelten Schleifen über n?|O(n²)
? Voraussetzung für Dijkstra?|Keine negativen Kantengewichte
? Warum ist rekursives Fibonacci so langsam, und was hilft?|Es berechnet dieselben Werte immer wieder. Zwischenergebnisse in einer Tabelle speichern hilft.

# Datenstrukturen und Objekte
- Die richtige Struktur wählen|Frag dich, welche Operation oft vorkommt. Oft per Position zugreifen: Array. Oft vorne und hinten anfügen: verkettete Liste oder Schlange. Oft über einen Namen suchen: Wörterbuch. Oft das Kleinste holen: Heap. Immer sortiert halten: Suchbaum. Die passende Struktur bringt meist mehr als jeder Trick im Code.
- Hashkollisionen|Zwei Schlüssel können auf denselben Platz fallen. Dann hängt man eine kleine Liste an oder sucht den nächsten freien Platz. Wird die Tabelle zu voll, verdoppelt man sie und verteilt alles neu. Darum sind Zugriffe im Schnitt O(1), im schlechtesten Fall aber O(n). Schlüssel dürfen sich nicht verändern, sonst findet man sie nicht mehr.
- Bäume durchlaufen|Inorder (links, Wurzel, rechts) gibt beim Suchbaum alles sortiert aus. Preorder (Wurzel zuerst) eignet sich zum Kopieren, Postorder (Wurzel zuletzt) zum Löschen und für Rechenbäume. Ebene für Ebene geht es mit einer Schlange. Bei n Knoten hat ein ausgeglichener Baum etwa log₂ n Ebenen, eine Million passen also in 20.
- Klassen im Zusammenspiel|Vererbung passt, wenn «ist ein» stimmt: Ein Hund ist ein Tier. Bei «hat ein» nimmt man Zusammensetzung: Ein Auto hat einen Motor. Polymorphie heisst, derselbe Aufruf tier.laut() führt je nach Objekt zu «Wuff» oder «Miau». Kapselung schützt den inneren Zustand: Ein Konto lässt sich nur über einzahlen und abheben ändern, nie direkt.
= Eine Klasse entwerfen|Aufgabe: ein Bankkonto mit Besitzerin, Stand, Einzahlen, Abheben.|Attribute: name, stand. Beim Erzeugen ist der Stand 0.|einzahlen(betrag): nur wenn betrag > 0, dann stand = stand + betrag.|abheben(betrag): nur wenn betrag > 0 und betrag <= stand, sonst Meldung.|Sparkonto erbt von Konto und bekommt zusätzlich zins(satz). Alles andere funktioniert ohne eine neue Zeile.
= Warteschlange aus zwei Stapeln|Stapel E für Eingang, A für Ausgang.|Anstellen: auf E legen.|Holen: Ist A leer, alles von E einzeln nach A umlegen, dabei dreht sich die Reihenfolge um. Dann oben von A nehmen.|Test: 1, 2, 3 anstellen, umlegen, oben auf A liegt die 1. Zuerst gekommen, zuerst bedient.
x Klasse und Objekt sind dasselbe|Die Klasse ist das Rezept, das Objekt der Kuchen. Aus einem Rezept entstehen viele Kuchen mit eigenen Eigenschaften.
x Ein Suchbaum ist immer schnell|Fügt man 1, 2, 3, 4 der Reihe nach ein, wird er zu einer Kette, und Suchen dauert O(n).
+ Ein Browser merkt sich besuchte Seiten für «Zurück» und «Vorwärts». Welche Struktur passt?|Zwei Stapel. Beim Zurück wandert die aktuelle Seite auf den Vorwärts-Stapel. Besuchst du eine neue Seite, wird dieser geleert.
+ Zähl mit einem Wörterbuch, wie oft jeder Buchstabe in einem Text vorkommt.|zahl = {}, dann for z in text: zahl[z] = zahl.get(z, 0) + 1. Laufzeit O(n).
? Welcher Durchlauf gibt einen Suchbaum sortiert aus?|Inorder: links, Wurzel, rechts
? «Ist ein» oder «hat ein»: Wann Vererbung?|Bei «ist ein». Bei «hat ein» nimmt man Zusammensetzung.
? Wie lange dauert die Suche in einem Suchbaum aus 1, 2, 3, 4 der Reihe nach?|O(n), denn er wird zu einer Kette. Nur ausgeglichene Bäume sind schnell.

# Logik und Aufbau des Computers
- Mit Logik rechnen|Neben De Morgan helfen: A AND (B OR C) = (A AND B) OR (A AND C), A OR (A AND B) = A (Absorption), A AND NOT A = falsch, A OR NOT A = wahr. So vereinfachst du Bedingungen im Programm. Statt NOT(alter < 18 OR gesperrt) schreibst du klarer: alter >= 18 AND NOT gesperrt.
- Speicher in Stufen|Register sind im Prozessor und brauchen unter einer Nanosekunde, Cache wenige, Arbeitsspeicher rund 100, eine SSD etwa 100 000 Nanosekunden. Wäre ein Registerzugriff eine Sekunde, dauerte die SSD gut einen Tag. Darum ist es entscheidend, dass Daten, die zusammengehören, nahe beieinander liegen. Beim Ausschalten vergisst der Arbeitsspeicher alles, die SSD nicht.
- Vom Addierer zum Speicher|Aus NAND-Gattern allein lässt sich jede Schaltung bauen. Verbindet man zwei so, dass der Ausgang auf den Eingang zurückwirkt, entsteht ein Flipflop, das ein Bit festhält. Aus Milliarden solcher Bausteine besteht ein Chip, ein moderner Transistor ist nur einige Dutzend Atome breit. Schneller wird man heute kaum mit höherem Takt, sondern mit mehr Kernen.
- Automaten und Sprachen|Endliche Automaten erkennen genau das, was reguläre Ausdrücke beschreiben, zum Beispiel gültige Postleitzahlen: vier Ziffern, die erste nicht 0. Für beliebig tief geschachtelte Klammern braucht es zusätzlich einen Stapel. Eine Turingmaschine mit unendlichem Band kann alles, was überhaupt berechenbar ist.
= Bedingung aus einer Tabelle|Ein Alarm geht los, wenn die Tür offen und die Anlage scharf ist oder wenn Rauch gemeldet wird.|Variablen: T, S, R. Ausdruck: (T AND S) OR R.|Tabelle mit 2³ = 8 Zeilen. Alarm bei allen vier Zeilen mit R = 1 und bei T = 1, S = 1, R = 0, also 5 Fälle.|Nicht-Alarm mit De Morgan: (NOT T OR NOT S) AND NOT R.|Kontrolle: 3 Fälle ohne Alarm, 5 + 3 = 8.
= Zwei Bit addieren|Rechne 11 + 01 mit Volladdierern.|Rechte Stelle: 1 + 1 = 10, also Summe 0, Übertrag 1.|Nächste Stelle: 1 + 0 + Übertrag 1 = 10, Summe 0, Übertrag 1.|Ergebnis: 100, also 3 + 1 = 4. Der letzte Übertrag wird zur neuen Stelle.
x NOT(A OR B) = NOT A OR NOT B|Beim Hineinziehen dreht sich auch die Verknüpfung: NOT A AND NOT B.
x Oder heisst entweder oder|In der Logik ist OR auch wahr, wenn beides stimmt. Entweder oder ist XOR.
+ Baue NOT, AND und OR nur aus NAND.|NOT A = A NAND A. A AND B = NOT(A NAND B). A OR B = (NOT A) NAND (NOT B).
+ Vereinfache (A AND B) OR (A AND NOT B).|A ausklammern: A AND (B OR NOT B) = A AND wahr = A.
? Warum ist NAND besonders?|Aus NAND-Gattern allein lässt sich jede logische Schaltung bauen.
? Ordne nach Tempo: SSD, Cache, Register, Arbeitsspeicher.|Register, Cache, Arbeitsspeicher, SSD
? Was erkennt ein endlicher Automat nicht?|Beliebig tief geschachtelte Klammern, dafür fehlt ihm ein Speicher.

# Netzwerke und Internet
- Router und Pakete|Ein Router schaut nur auf die Zieladresse und schickt das Paket zum nächsten Router in Richtung Ziel. Kein Gerät kennt den ganzen Weg. Pakete derselben Datei können verschiedene Wege nehmen und in anderer Reihenfolge ankommen. Fällt eine Leitung aus, suchen die Router neue Wege. Ein Zähler (TTL) sinkt bei jedem Schritt und verhindert, dass Pakete ewig kreisen.
- Bandbreite und Latenz|Bandbreite ist, wie viel pro Sekunde durchgeht, Latenz, wie lange ein Paket unterwegs ist. Ein Lastwagen voller Festplatten hat riesige Bandbreite und schlechte Latenz. Für Filme zählt Bandbreite, für Games und Videogespräche Latenz. Nach New York sind es im Glasfaserkabel schon wegen der Lichtgeschwindigkeit mindestens rund 30 ms pro Weg.
- HTTP und Cookies|HTTP kennt vor allem GET (holen) und POST (senden). Antworten tragen Codes: 200 gut, 301 umgezogen, 404 nicht gefunden, 500 Fehler auf dem Server. Das Protokoll vergisst jede Anfrage sofort. Damit du eingeloggt bleibst, schickt der Browser ein Cookie mit, das dich wiedererkennt. Wer dieses Cookie stiehlt, ist du.
- Was https schützt, was nicht|Der Inhalt ist verschlüsselt und kann unterwegs nicht verändert werden, und das Zertifikat bestätigt den Namen der Seite. Sichtbar bleibt meist, welche Seite du besuchst. Und das Schloss sagt nichts darüber, ob die Betreiber ehrlich sind: Auch eine Phishing-Seite kann ein gültiges Zertifikat haben.
= Netzmaske verstehen|Ein Gerät hat 192.168.5.77 mit Maske /26. In welchem Netz liegt es?|/26: 26 Bit für das Netz, 6 für Geräte, also 64 Adressen pro Netz.|Die Netze beginnen bei 0, 64, 128, 192. 77 liegt im Netz ab 64.|Netzadresse 192.168.5.64, Broadcast 192.168.5.127.|Für Geräte bleiben 65 bis 126, das sind 62.
= Was passiert beim TCP-Aufbau?|SYN: «Ich möchte reden, meine Nummer ist x.»|SYN-ACK: «Gehört, meine ist y.»|ACK: «Verstanden.» Jetzt sind beide bereit.|Danach bestätigt die Empfängerin fortlaufend. Fehlt eine Bestätigung, wird nochmals gesendet und langsamer weitergemacht.|Dieser Handschlag kostet eine Umlaufzeit, bevor die ersten Daten fliessen.
x Das Internet und das Web sind dasselbe|Das Internet ist das Netz, das Web nur ein Dienst darauf, wie auch Mail oder Games.
x WLAN ist Internet|WLAN verbindet dich nur mit dem Router. Fällt die Leitung dahinter aus, hast du vollen Empfang und trotzdem keine Seiten.
+ Du pingst einen Server: 24 ms. Wie weit ist er im Glasfaserkabel (200 000 km/s) höchstens entfernt?|Hin und zurück 24 ms, ein Weg 12 ms: 0.012 · 200 000 = 2400 km.
+ Eine Seite lädt nicht, der Aufruf über die IP-Adresse klappt aber. Wo liegt der Fehler?|Beim DNS: Der Name wird nicht in eine Adresse übersetzt. Anderen DNS-Server eintragen oder Router neu starten.
? Bandbreite oder Latenz: Was zählt beim Gamen?|Vor allem die Latenz
? Was bedeutet HTTP-Code 404, was 500?|404: Seite nicht gefunden. 500: Fehler auf dem Server.
? Was beweist das Schloss im Browser nicht?|Dass die Betreiber der Seite ehrlich sind

# Datenbanken
- Vom Alltag zum Modell|Lies die Beschreibung und markier Nomen: Sie werden Entitäten oder Attribute. Verben sind Beziehungen. «Eine Autorin schreibt Bücher, ein Buch kann mehrere Autorinnen haben» ist m:n. Zeichne zuerst das ER-Diagramm mit Kardinalitäten, erst dann Tabellen. Aus jeder m:n-Beziehung wird eine eigene Tabelle mit zwei Fremdschlüsseln.
- Verbinden mit JOIN|INNER JOIN behält nur Zeilen mit Partner auf beiden Seiten. LEFT JOIN behält alle von links und füllt rechts mit NULL auf. So findest du, was fehlt: alle Schülerinnen ohne Note mit LEFT JOIN und WHERE note.wert IS NULL. NULL heisst «unbekannt», darum ist NULL = NULL nicht wahr.
- Warum doppelte Daten schaden|Steht der Name der Lehrerin in jeder Kurszeile, gibt es drei Probleme. Ändern: Man vergisst eine Zeile. Einfügen: Eine neue Lehrerin ohne Kurs hat keinen Platz. Löschen: Mit dem letzten Kurs verschwindet auch sie. Diese drei Anomalien verhindert die Normalisierung.
- Index und Sicherheit|Ein Index ist wie das Register im Buch: Suchen geht viel schneller, dafür braucht er Platz und macht Schreiben etwas langsamer. Bei SQL-Injection tippt jemand Code statt Text in ein Formular, zum Beispiel ' OR '1'='1. Schutz: Eingaben nie in den Befehl kleben, sondern als Parameter übergeben.
= Abfrage Schritt für Schritt bauen|Tabellen: person(id, name), kurs(id, titel), besucht(person, kurs, note). Gesucht: Schnitt pro Kurs, nur mit mindestens 5 Personen, bester zuerst.|FROM besucht JOIN kurs ON besucht.kurs = kurs.id|GROUP BY kurs.titel HAVING COUNT(*) >= 5|SELECT kurs.titel, AVG(besucht.note)|ORDER BY AVG(besucht.note) DESC. Geschrieben wird SELECT zuerst, gedacht wird ab FROM.
= Normalisieren|bestellung(nr, datum, kundin, ort, artikel, preis, menge)|Schlüssel ist (nr, artikel). datum und kundin hängen nur von nr ab, preis nur vom Artikel: verletzt 2NF.|Teilen: position(nr, artikel, menge), artikel(artikel, preis), bestellung(nr, datum, kundin).|ort hängt von der Kundin ab: verletzt 3NF, also eigene Tabelle kundin(kundin, ort).|Merksatz: Jede Spalte hängt vom Schlüssel ab, vom ganzen Schlüssel und von nichts anderem.
x WHERE AVG(note) > 5|WHERE filtert Zeilen vor dem Gruppieren. Für Gruppen brauchst du HAVING.
x UPDATE ohne WHERE|Es ändert jede einzelne Zeile. Zuerst mit SELECT prüfen, welche Zeilen getroffen werden.
+ Welche SQL-Abfrage zeigt alle Personen, die keinen Kurs besuchen?|SELECT name FROM person LEFT JOIN besucht ON person.id = besucht.person WHERE besucht.kurs IS NULL
+ Eine Musik-App hat Lieder, Playlists und Nutzerinnen. Welche Tabellen brauchst du?|nutzerin(id, name), playlist(id, titel, nutzerin), lied(id, titel, dauer) und als Zwischentabelle enthaelt(playlist, lied, platz).
? Unterschied zwischen INNER JOIN und LEFT JOIN?|INNER behält nur Paare, LEFT alle Zeilen der linken Tabelle, auch ohne Partner.
? WHERE oder HAVING: Was filtert Gruppen?|HAVING
? Wie schützt man sich vor SQL-Injection?|Eingaben als Parameter übergeben, nie in den Befehl einfügen

# Kryptografie und Sicherheit
- Modulo als Werkzeug|a mod n ist der Rest beim Teilen durch n, wie auf der Uhr: 17 mod 12 = 5. Man darf nach jedem Schritt reduzieren, darum lassen sich riesige Potenzen schnell berechnen. Vorwärts ist gˣ mod p leicht, rückwärts x zu finden sehr schwer. Auf solchen Einwegfunktionen beruht fast die ganze moderne Kryptografie.
- Warum man beides kombiniert|Asymmetrische Verfahren sind hundert- bis tausendfach langsamer. Darum tauscht man damit nur einen zufälligen Schlüssel aus und verschlüsselt den eigentlichen Inhalt mit AES. So machen es https und Messenger. Ende-zu-Ende heisst: Nur die Geräte der Beteiligten haben die Schlüssel, nicht einmal der Anbieter kann mitlesen.
- Passwörter richtig speichern|Ein Dienst speichert nur Hashwerte. Damit gleiche Passwörter verschieden aussehen, kommt pro Konto ein zufälliger Zusatz dazu, das Salt. Zudem nimmt man absichtlich langsame Verfahren wie Argon2 oder bcrypt. Kann dir ein Dienst dein altes Passwort per Mail schicken, macht er es falsch.
- Der Mensch als Lücke|Die meisten Angriffe brechen keine Mathematik, sondern Vertrauen: falsche Paketmails, Anrufe vom angeblichen Support, gefundene USB-Sticks. Gegenmittel sind Zeit und ein zweiter Kanal: nicht auf den Link klicken, sondern die Adresse selber eintippen oder die bekannte Nummer anrufen. Passkeys sind sicher gegen Phishing, weil sie an die echte Adresse gebunden sind.
= RSA mit kleinen Zahlen|p = 3, q = 11, also n = 33 und φ = 2 · 10 = 20.|e = 7 wählen (teilerfremd zu 20). d mit 7 · d mod 20 = 1: d = 3, denn 21 = 20 + 1.|Öffentlich: (33, 7). Privat: 3.|Nachricht 4 verschlüsseln: 4⁷ mod 33 = 16384 mod 33 = 16.|Entschlüsseln: 16³ = 4096, 4096 mod 33 = 4. Stimmt.
= Schnell potenzieren: 3¹³ mod 7|13 = 8 + 4 + 1.|3² = 9, mod 7 = 2. 3⁴ = 2² = 4. 3⁸ = 4² = 16, mod 7 = 2.|3¹³ = 3⁸ · 3⁴ · 3¹ = 2 · 4 · 3 = 24.|24 mod 7 = 3. Nur wenige Multiplikationen statt zwölf.
x Mit dem privaten Schlüssel verschlüsselt man Nachrichten an andere|Man verschlüsselt mit dem öffentlichen Schlüssel der Empfängerin. Der eigene private dient zum Entschlüsseln und Signieren.
x Hashen ist Verschlüsseln|Verschlüsseltes lässt sich mit dem Schlüssel zurückholen, ein Hash nicht.
+ In einer Gruppe von 20 Personen soll jedes Paar geheim reden können. Wie viele Schlüssel braucht es symmetrisch, wie viele asymmetrisch?|Symmetrisch 20 · 19 / 2 = 190. Asymmetrisch 20 Paare, also 40 Schlüssel.
+ Knacke den Caesar-Code «OHUQHQ».|Verschiebung um 3 zurück: LERNEN. In längeren Texten verrät der häufigste Buchstabe die Verschiebung, er steht meist für E.
? Wozu dient ein Salt?|Gleiche Passwörter bekommen verschiedene Hashwerte, vorberechnete Listen werden nutzlos.
? Womit signierst du, womit prüft man?|Signieren mit dem privaten, prüfen mit dem öffentlichen Schlüssel
? Was heisst Ende-zu-Ende-Verschlüsselung?|Nur Sender und Empfänger haben die Schlüssel, auch der Anbieter kann nicht mitlesen.

# Künstliche Intelligenz
- Ein Neuron nachrechnen|Ein Neuron bildet eine gewichtete Summe und entscheidet damit wie eine Gerade, auf welcher Seite ein Punkt liegt. Ein einzelnes kann darum UND und ODER lernen, XOR aber nicht, weil sich dessen Punkte nicht mit einer Geraden trennen lassen. Mit einer versteckten Schicht geht es. An dieser Einsicht von 1969 scheiterte die erste Welle der KI.
- Gradientenabstieg|Stell dir vor, du stehst im Nebel am Berg und willst ins Tal: Du tastest, wo es am steilsten hinuntergeht, und machst einen Schritt. Die Schrittweite heisst Lernrate. Zu gross, und du springst über das Tal hinweg, zu klein, und es dauert ewig. Man rechnet mit kleinen zufälligen Portionen der Daten, das ist schneller und hilft, aus flachen Mulden zu kommen.
- Wie ein Sprachmodell entsteht|Zuerst sagt es auf riesigen Textmengen immer das nächste Token voraus. Dabei lernt es Grammatik, Wissen und Muster. Danach wird es mit Beispielen und Bewertungen von Menschen darauf trainiert, hilfreich zu antworten. Beim Schreiben wählt es mit etwas Zufall unter wahrscheinlichen Token. Darum klingt auch Falsches überzeugend, und dieselbe Frage kann zwei Antworten geben.
- Gut damit lernen|Lass dir erklären statt lösen: «Stell mir Fragen, bis ich es verstehe.» Prüf Zahlen, Zitate und Quellen selbst, erfundene Literaturangaben kommen vor. Gib keine privaten Daten ein. In Arbeiten hältst du dich an die Regeln der Schule und legst den Einsatz offen. Was du ohne das Werkzeug nicht erklären kannst, hast du nicht gelernt.
= Ein Schritt Gradientenabstieg|Modell: y = w · x. Datenpunkt x = 2, richtig wäre y = 10. Start w = 3.|Vorhersage 6, Fehler 6 − 10 = −4. Verlust: 16.|Ableitung des Verlusts nach w: 2 · Fehler · x = 2 · (−4) · 2 = −16.|Lernrate 0.1: w neu = 3 − 0.1 · (−16) = 4.6.|Neue Vorhersage 9.2, Verlust 0.64. Nach weiteren Schritten nähert sich w dem Wert 5.
= Nächste Nachbarn (kNN)|Obst nach Gewicht und Süsse: Äpfel (150, 6), (160, 7), Zitronen (100, 2), (110, 3). Neu: (120, 3).|Abstände: zu (110, 3) 10, zu (100, 2) rund 20, zu (150, 6) rund 30, zu (160, 7) rund 40.|k = 3: Zitrone, Zitrone, Apfel. Mehrheit: Zitrone.|Schwäche: Das Gewicht dominiert, weil seine Zahlen grösser sind. Man sollte zuerst alle Merkmale auf dieselbe Skala bringen.
x 99 % Genauigkeit ist immer gut|Ist nur 1 % krank, erreicht «alle gesund» schon 99 % und findet niemanden. Schau auf Precision und Recall.
x Ein Sprachmodell schlägt Fakten nach|Ohne Suchfunktion erzeugt es Text aus gelernten Mustern. Es weiss nicht, was es nicht weiss.
+ Ein Test hat 90 richtige Treffer, 30 falsche Alarme und 10 übersehene Fälle. Precision, Recall und F1?|Precision 90 / 120 = 75 %, Recall 90 / 100 = 90 %. F1 = 2 · 0.75 · 0.9 / 1.65 ≈ 82 %.
+ Wann ist ein hoher Recall wichtiger, wann hohe Precision?|Recall bei Krebsvorsorge, weil Übersehen schlimm ist. Precision beim Spamfilter, weil eine wichtige Mail im Spam mehr schadet als ein Spam im Posteingang.
? Warum kann ein einzelnes Neuron XOR nicht lernen?|Die Punkte lassen sich nicht mit einer einzigen Geraden trennen.
? Was passiert bei einer zu grossen Lernrate?|Die Schritte springen über das Minimum hinweg, der Fehler kann wachsen.
? Warum klingt ein Sprachmodell auch bei Fehlern überzeugend?|Es wählt wahrscheinliche Wörter, geprüft wird die Wahrheit dabei nicht.
`;
