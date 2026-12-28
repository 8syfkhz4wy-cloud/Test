// Von Hand geschriebene Denkaufgaben. Frage|richtig|falsch|falsch|(falsch)|Erklärung. Die Stufe (1 leicht, 2 mittel, 3 schwer) steht vorne.
window.DENKFRAGEN = {
analogien: String.raw`
1 Hand : Finger = Fuss : ?|Zehe|Schuh|Bein|Ferse|Die Hand hat Finger, der Fuss hat Zehen: Ganzes und Glieder daran.
1 Vogel : Nest = Biene : ?|Stock|Honig|Blume|Flügel|Gesucht ist die Wohnung. Honig ist ein Produkt, kein Zuhause.
1 heiss : kalt = laut : ?|leise|Lärm|Musik|schrill|Gegenteile. «Schrill» wäre eine Steigerung.
1 Ärztin : Spital = Lehrerin : ?|Schule|Buch|Klasse|Prüfung|Person und Arbeitsort. Die Klasse ist eine Gruppe, kein Ort.
1 Auge : sehen = Ohr : ?|hören|Kopf|Musik|laut|Organ und seine Aufgabe, darum ein Verb.
1 Montag : Dienstag = März : ?|April|Februar|Frühling|Monat|Was folgt als Nächstes? Der Frühling ist eine Jahreszeit, kein Nachbar.
1 Mehl : Brot = Traube : ?|Wein|Obst|Rebe|süss|Rohstoff und Produkt. Die Rebe ist die Pflanze, also die umgekehrte Richtung.
1 Buch : Kapitel = Theaterstück : ?|Akt|Bühne|Schauspielerin|Vorhang|Ein Kapitel ist ein Teil des Buches, ein Akt ein Teil des Stücks.
1 Durst : trinken = Müdigkeit : ?|schlafen|gähnen|Bett|Nacht|Bedürfnis und was es stillt. Gähnen ist nur ein Zeichen dafür.
1 Schweiz : Bern = Japan : ?|Tokio|Asien|Yen|Kyoto|Land und politisches Zentrum. Kyoto war es früher.
1 Hammer : Nagel = Schraubenzieher : ?|Schraube|Werkzeug|Holz|drehen|Werkzeug und das Teil, das man damit befestigt.
1 Schaf : Wolle = Seidenraupe : ?|Seide|Kokon|Schmetterling|Stoff|Tier und Fasermaterial. Der Kokon ist die Form, nicht das Material.
2 Seite : Quadrat = Kante : ?|Würfel|Ecke|Fläche|Länge|Die Seite begrenzt das Quadrat, die Kante den Würfel: eine Dimension mehr.
2 Komponistin : Sinfonie = Architektin : ?|Gebäude|Plan|Baustelle|Zement|Wer schafft welches Werk? Der Plan ist nur der Weg dahin, wie bei der Musik die Partitur.
2 Thermometer : Temperatur = Waage : ?|Masse|schwer|Kilogramm|Gewichtheben|Messgerät und Grösse. Kilogramm ist die Einheit, so wie Grad bei der Temperatur.
2 selten : nie = oft : ?|immer|manchmal|häufig|viel|Von schwach zu ganz: Das zweite Wort ist die äusserste Stufe.
2 Frage : Antwort = Ursache : ?|Wirkung|Grund|Problem|Zufall|Das zweite folgt auf das erste. «Grund» ist fast dasselbe wie Ursache.
2 Fluss : Meer = Strasse : ?|Platz|Auto|Asphalt|schnell|Vieles mündet in etwas Grösseres. Auto und Asphalt haben eine andere Beziehung.
2 Dürre : Regen = Hunger : ?|Nahrung|Magen|Armut|Durst|Mangel und das, was fehlt.
2 Atom : Molekül = Buchstabe : ?|Wort|Alphabet|Schrift|Laut|Kleine Bausteine verbinden sich zu einer grösseren Einheit. Das Alphabet ist der Vorrat.
2 mutig : tollkühn = sparsam : ?|geizig|reich|grosszügig|arm|Das zweite ist die übertriebene, schlechte Form des ersten.
2 Skizze : Gemälde = Entwurf : ?|Endfassung|Idee|Papier|Autor|Vorstufe und fertiges Werk.
2 Zelle : Gewebe = Soldat : ?|Truppe|Waffe|Krieg|General|Ein Einzelnes und die Einheit aus vielen Gleichartigen.
2 Kompass : Richtung = Uhr : ?|Zeit|Zeiger|Handgelenk|Stunde|Gerät und was es angibt. Die Stunde ist nur eine Einheit.
2 Schüchternheit : Selbstvertrauen = Unwissen : ?|Bildung|Dummheit|Frage|Schule|Mangel und das, was ihn überwindet. Die Schule ist der Ort, nicht die Sache.
3 Prolog : Epilog = Ouvertüre : ?|Finale|Oper|Orchester|Auftakt|Anfang und Schluss. Der Auftakt wäre wieder ein Anfang.
3 Axiom : Theorem = Prämisse : ?|Schluss|Annahme|Beweis|Irrtum|Aus dem ersten wird das zweite hergeleitet. Eine Annahme ist dasselbe wie eine Prämisse.
3 Synonym : Antonym = konvex : ?|konkav|rund|kongruent|Linse|Beide Paare sind Gegensätze.
3 Diagnose : Therapie = Analyse : ?|Massnahme|Untersuchung|Labor|Bericht|Zuerst verstehen, dann handeln.
3 Zensur : Meinung = Zoll : ?|Ware|Grenze|Geld|Staat|Das erste hemmt den freien Fluss des zweiten. Die Grenze ist der Ort.
3 Empirie : Beobachtung = Logik : ?|Schlussfolgerung|Gefühl|Philosophie|Experiment|Worauf stützt es sich? Empirie auf Beobachten, Logik auf Schliessen.
3 Monarchie : eine Person = Oligarchie : ?|wenige|alle|niemand|das Volk|Wie viele herrschen? «Oligoi» heisst auf Griechisch «wenige».
3 x² : Parabel = 1/x : ?|Hyperbel|Gerade|Ellipse|Kreis|Gleichung und Name des Graphen.
3 Nominativ : Subjekt = Akkusativ : ?|direktes Objekt|Prädikat|Artikel|indirektes Objekt|Fall und seine wichtigste Aufgabe im Satz. Das indirekte Objekt steht im Dativ.
3 Ironie : wörtlich = Karikatur : ?|naturgetreu|lustig|Zeichnung|Politik|Beide brechen mit etwas: Ironie mit der wörtlichen, die Karikatur mit der naturgetreuen Darstellung.
`,
fallen: String.raw`
1 Ein Schläger und ein Ball kosten zusammen 11 Franken. Der Schläger kostet 10 Franken mehr als der Ball. Was kostet der Ball?|50 Rappen|1 Franken|1.50 Franken|Kostet der Ball 1 Franken, wäre der Schläger 11, zusammen 12. Rechne: Ball + (Ball + 10) = 11, also 2 · Ball = 1. Der erste Einfall ist oft falsch: Mach die Probe.
1 5 Maschinen brauchen 5 Minuten für 5 Teile. Wie lange brauchen 100 Maschinen für 100 Teile?|5 Minuten|100 Minuten|20 Minuten|Jede Maschine macht in 5 Minuten ein Teil. Bei 100 Maschinen sind das 100 Teile in 5 Minuten.
1 Seerosen verdoppeln jeden Tag ihre Fläche. Nach 48 Tagen ist der See voll. Wann war er halb voll?|nach 47 Tagen|nach 24 Tagen|nach 46 Tagen|Am Tag vor dem Ende war es genau die Hälfte. Bei Verdoppelung rückwärts denken.
1 Eine Münze zeigt fünfmal nacheinander Kopf. Was ist beim nächsten Wurf wahrscheinlicher?|beides gleich|Zahl|Kopf|Die Münze hat kein Gedächtnis. Der Irrtum heisst Spielerfehlschluss.
1 Du überholst im Rennen die Person auf Platz zwei. Auf welchem Platz bist du?|auf Platz zwei|auf Platz eins|auf Platz drei|Du nimmst ihren Platz ein. Vor dir läuft immer noch jemand.
1 Eine Jacke wird 20 % teurer und danach 20 % günstiger. Wie ist der Preis jetzt?|tiefer als am Anfang|gleich wie am Anfang|höher als am Anfang|Aus 100 werden 120, minus 20 % davon sind 24, bleiben 96. Prozente beziehen sich jedes Mal auf einen anderen Wert.
1 Was wiegt mehr: ein Kilogramm Federn oder ein Kilogramm Blei?|beides gleich viel|das Blei|die Federn|Ein Kilogramm ist ein Kilogramm. Das Bild im Kopf ist stärker als das Wort: Lies genau.
1 Manche Monate haben 31 Tage. Wie viele haben 28 Tage?|alle zwölf|nur einer|keiner|Jeder Monat hat mindestens 28 Tage. Gefragt war nicht: genau 28.
1 Ein Flugzeug stürzt genau auf der Grenze ab. Wo begräbt man die Überlebenden?|nirgends|im Land der Fluglinie|im Land, wo der Pilot herkommt|Überlebende begräbt man nicht. Lies jede Frage bis zum letzten Wort.
2 Eine Krankheit trifft 1 von 1000 Personen. Der Test erkennt alle Kranken, schlägt aber bei 5 % der Gesunden falsch an. Dein Test ist positiv. Wie wahrscheinlich bist du krank?|rund 2 %|95 %|rund 50 %|Von 1000 Personen ist 1 krank, rund 50 Gesunde haben ein falsches Ergebnis. 1 von 51 sind rund 2 %. Darum macht man einen zweiten Test.
2 Drei Türen, hinter einer steht ein Auto. Du wählst eine. Der Moderator, der alles weiss, öffnet eine andere mit einer Ziege. Lohnt es sich zu wechseln?|ja, die Chance steigt auf 2 von 3|nein, die Chance ist 50 zu 50|nein, die erste Wahl ist besser|Die erste Wahl trifft in 1 von 3 Fällen. In den anderen 2 von 3 steht das Auto hinter der Tür, die übrig bleibt.
2 Im Krieg untersuchte man zurückgekehrte Flugzeuge: Einschüsse vor allem an den Flügeln, kaum am Motor. Wo braucht es mehr Schutz?|am Motor|an den Flügeln|überall gleich|Flugzeuge mit Treffern am Motor kamen nicht zurück. Frag immer: Wer fehlt in den Daten? Das heisst Überlebensirrtum.
2 Lina ist 31, klug, sozial engagiert. Was ist wahrscheinlicher?|Sie arbeitet in einer Bank|Sie arbeitet in einer Bank und ist politisch aktiv|beides gleich|Zwei Bedingungen zusammen können nie wahrscheinlicher sein als eine davon allein.
2 Vier Karten zeigen A, K, 4, 7. Regel: Steht vorne ein Vokal, steht hinten eine gerade Zahl. Welche musst du umdrehen, um die Regel zu prüfen?|A und 7|A und 4|nur A|Hinter der 7 darf kein Vokal stehen. Die 4 hilft nicht: Hinter ihr darf auch ein K stehen.
2 Je mehr Glace verkauft wird, desto mehr Menschen ertrinken. Was erklärt das am besten?|Bei Hitze steigt beides|Glace macht müde beim Schwimmen|Ertrinken macht Lust auf Glace|Ein drittes Merkmal steckt dahinter: das Wetter. Zusammenhang ist noch keine Ursache.
2 Ein Spital mit vielen und eines mit wenigen Geburten: Wo gibt es häufiger Tage mit über 60 % Mädchen?|im kleinen|im grossen|in beiden gleich oft|Kleine Gruppen schwanken stärker. Darum ist eine Umfrage mit 10 Personen wenig wert.
2 Du fährst hin mit 30 km/h und denselben Weg zurück mit 60 km/h. Wie hoch ist das Durchschnittstempo?|40 km/h|45 km/h|50 km/h|Bei 60 km Weg: 2 Stunden hin, 1 Stunde zurück. 120 km in 3 Stunden sind 40 km/h. Langsam fährt man länger.
2 In einem Klassenzimmer sitzen 23 Personen. Wie wahrscheinlich haben zwei am selben Tag Geburtstag?|rund 50 %|rund 6 %|rund 23 %|Es zählen alle Paare, und das sind 253. Man überlegt nur zu oft: gleich wie ich.
2 Ein Kleid ist angeschrieben: «statt 300 nur 150 Franken». Wovon hängt ab, ob es günstig ist?|was es anderswo kostet|wie gross der Rabatt ist|wie lange die Aktion dauert|Die durchgestrichene Zahl ist ein Anker. Sie verschiebt dein Gefühl für einen fairen Preis.
2 Du hast ein Ticket für 20 Franken, bist aber krank. Was zählt für den Entscheid, ob du gehst?|ob dir der Abend jetzt guttut|dass das Geld sonst verloren ist|wie lange du angestanden bist|Das Geld ist in beiden Fällen weg. Solche versunkenen Kosten sollen den Entscheid nicht lenken.
2 Du suchst Beweise für deine Meinung und findest viele. Was fehlt noch?|die Suche nach Gegenbeispielen|noch mehr Bestätigung|die Meinung von Freundinnen|Bestätigung findet man fast immer. Stark ist eine Meinung, die ernsthafte Gegenbeispiele überlebt.
3 Zwei Heilmittel: A hilft bei leichten und bei schweren Fällen öfter als B. Kann B insgesamt trotzdem die höhere Quote haben?|ja, wenn B vor allem leichte Fälle bekam|nein, das ist unmöglich|ja, aber nur durch Rechenfehler|Das ist das Simpson-Paradox. Die Gruppen sind verschieden gross, und das kippt die Gesamtzahl.
3 Ein Seil liegt straff um den Äquator. Du verlängerst es um 1 Meter und hebst es überall gleich an. Wie hoch steht es ab?|rund 16 cm|weniger als 1 mm|rund 1 cm|Umfang = 2π · r. Ein Meter mehr Umfang gibt immer 1 : 6.28 = 0.16 m mehr Radius, egal wie gross die Kugel ist.
3 Eine Familie hat zwei Kinder, mindestens eines ist ein Mädchen. Wie wahrscheinlich sind es zwei Mädchen?|ein Drittel|die Hälfte|ein Viertel|Möglich sind MM, MJ, JM. Nur einer der drei gleich wahrscheinlichen Fälle passt.
3 Gurken bestehen zu 99 % aus Wasser, 100 kg liegen in der Sonne. Danach sind es noch 98 % Wasser. Wie schwer sind sie?|50 kg|98 kg|99 kg|Die Trockenmasse bleibt 1 kg. Vorher war das 1 %, jetzt sind es 2 %. 1 kg sind 2 % von 50 kg.
3 Ein Blatt Papier ist 0.1 mm dick. Wie dick wird es, wenn du es 20-mal falten könntest?|rund 100 Meter|rund 2 Millimeter|rund 2 Meter|Jedes Falten verdoppelt: 2²⁰ ist rund eine Million, mal 0.1 mm gibt rund 105 m. Wir unterschätzen Verdoppelungen fast immer.
3 Ein Schüler sagt: «Wer übt, wird besser. Tim ist besser geworden. Also hat Tim geübt.» Was stimmt?|Der Schluss ist nicht zwingend|Der Schluss ist zwingend|Der erste Satz ist sicher falsch|Tim kann auch aus einem anderen Grund besser geworden sein, etwa durch eine neue Lehrerin. Aus der Folge folgt nicht die Ursache.
`,
argumente: String.raw`
1 «Du bist gegen Hausaufgaben? Du willst also, dass niemand mehr etwas lernt!» Was läuft hier falsch?|Die Aussage wird verdreht|Es fehlt eine Quelle|Es wird die Person angegriffen|Strohmann: Man widerlegt etwas, das niemand gesagt hat. Antworte: «Das habe ich nicht gesagt. Ich sage, dass …»
1 «Von dir lasse ich mir nichts über Ernährung sagen, du isst ja selber Chips.» Was ist das?|ein Angriff auf die Person statt auf das Argument|ein guter Gegenbeweis|eine falsche Zahl|Ob jemand Chips isst, ändert nichts daran, ob die Aussage stimmt. Lateinisch heisst das ad hominem.
1 «Alle in der Klasse haben dieses Handy, also ist es das beste.» Welcher Fehler steckt darin?|Beliebtheit ist kein Beweis|Die Zahl ist zu klein|Der Schluss ist zu vorsichtig|Viele können sich gemeinsam irren. Frag nach dem Grund, nicht nach der Menge.
1 «Mein Grossvater rauchte und wurde 95. Rauchen ist also nicht schädlich.» Was stimmt nicht?|Ein Einzelfall widerlegt keine Statistik|95 ist nicht alt|Der Grossvater lügt|Entscheidend ist, wie viele von 1000 Rauchenden krank werden, verglichen mit 1000 anderen.
1 «Entweder du kommst mit, oder du bist keine echte Freundin.» Was ist das?|eine falsche Wahl zwischen zwei Möglichkeiten|ein klares Argument|ein Kompliment|Es gibt mehr Möglichkeiten: Du kannst müde sein und trotzdem ihre Freundin. So entsteht Druck.
1 «Das haben wir schon immer so gemacht.» Was fehlt?|ein Grund, warum es gut ist|eine Jahreszahl|eine Mehrheit|Tradition allein ist kein Grund. Vielleicht gab es früher einen, frag danach.
1 «Diese Crème ist natürlich, also gesund.» Was wird verwechselt?|natürlich und ungefährlich|teuer und gut|neu und besser|Auch Fliegenpilze sind natürlich. Entscheidend sind Stoff und Menge.
2 «Wenn wir Handys in der Pause erlauben, schaut bald niemand mehr in ein Buch, und am Ende kann niemand mehr lesen.» Was ist das?|eine Rutschbahn ohne Belege|eine sichere Vorhersage|ein Angriff auf Personen|Jeder Schritt müsste einzeln begründet sein. Oft hört die Entwicklung schon beim ersten auf.
2 «Seit ich diesen Glücksstein trage, schreibe ich bessere Noten.» Welcher Denkfehler liegt nahe?|danach ist nicht deswegen|der Stein ist zu teuer|die Noten sind falsch gerechnet|Vielleicht lernst du auch mehr oder bist ruhiger. Testen hiesse: einmal mit, einmal ohne, mehrmals.
2 «Der Schauspieler empfiehlt diese Bank, also ist sie sicher.» Was ist das Problem?|Er ist auf diesem Gebiet kein Fachmann|Er ist zu berühmt|Banken dürfen nicht werben|Autorität zählt nur dort, wo jemand Fachwissen hat und nicht dafür bezahlt wird.
2 «Niemand konnte beweisen, dass es keine Geister gibt. Also gibt es sie.» Wer muss etwas beweisen?|wer behauptet, dass es sie gibt|wer daran zweifelt|niemand|Die Beweislast liegt bei der Behauptung. Sonst müsste man jeden erfundenen Drachen widerlegen.
2 «Er sagt die Wahrheit, denn er würde niemals lügen.» Was ist das?|ein Zirkelschluss|ein Beweis|ein Gegenbeispiel|Die Begründung setzt schon voraus, was sie beweisen soll.
2 «Du sagst, ich komme zu spät. Aber du warst gestern auch zu spät!» Was tut die Person?|Sie lenkt vom Vorwurf ab|Sie widerlegt den Vorwurf|Sie entschuldigt sich|Beides kann stimmen. Ein Fehler der anderen macht den eigenen nicht weg. Auf Englisch: Whataboutism.
2 «Ich kenne zwei unfreundliche Leute aus dieser Stadt. Die sind dort alle so.» Was ist das?|eine vorschnelle Verallgemeinerung|eine Statistik|ein Zirkelschluss|Zwei Personen sagen nichts über Zehntausende. So entstehen Vorurteile.
2 Welcher Einwand trifft das Argument «Schuluniformen sparen Geld» am besten?|eine Rechnung, dass Uniformen zusätzlich gekauft werden müssen|«Uniformen sind hässlich»|«Du trägst ja selber teure Kleider»|Ein guter Einwand trifft genau die Behauptung, hier also die Kosten. Geschmack ist ein anderes Thema.
2 Welche Aussage lässt sich am besten überprüfen?|«Bus 12 war im Mai an 8 von 20 Tagen verspätet»|«Der Bus kommt immer zu spät»|«Der Busbetrieb ist eine Katastrophe»|Zahlen, Ort und Zeitraum kann man nachprüfen. «Immer» ist mit einem Gegenbeispiel schon falsch.
2 Welche Frage bringt eine Diskussion am ehesten weiter?|«Was müsste passieren, damit du deine Meinung änderst?»|«Warum verstehst du das nicht?»|«Wer hat hier recht?»|So merkt ihr, ob es um Fakten oder um Werte geht. Stell sie auch dir selber.
3 «Kein echter Fan verpasst ein Spiel.» «Ich bin Fan und war einmal krank.» «Dann bist du kein echter Fan.» Was passiert hier?|Die Regel wird nachträglich angepasst|Das Gegenbeispiel wird widerlegt|Der Begriff wird klar definiert|Wer jedes Gegenbeispiel wegdefiniert, macht seine Aussage unwiderlegbar und damit leer.
3 «Die Studie wurde von einer Zuckerfirma bezahlt.» Was folgt daraus?|Man soll sie besonders genau prüfen|Sie ist sicher falsch|Es spielt keine Rolle|Ein Interesse ist ein Warnzeichen, aber kein Gegenbeweis. Schau auf Methode und auf unabhängige Studien.
3 Zwei Fachleute sind sich uneinig. Was ist am klügsten?|schauen, was die meisten Studien zusammen zeigen|beiden je zur Hälfte glauben|die sympathischere Person wählen|Die Wahrheit liegt nicht automatisch in der Mitte. Übersichtsarbeiten wiegen mehr als Einzelstimmen.
3 «Alle Menschen sind sterblich. Sokrates ist ein Mensch. Also ist Sokrates sterblich.» Was macht den Schluss stark?|Wenn die ersten Sätze stimmen, muss der letzte stimmen|Der letzte Satz ist bekannt|Es sind drei Sätze|Das heisst gültig. Gültigkeit betrifft die Form, Wahrheit den Inhalt.
3 «Alle Fische können fliegen. Lachse sind Fische. Also können Lachse fliegen.» Was gilt?|Der Schluss ist gültig, aber ein Satz ist falsch|Der Schluss ist ungültig|Der Schluss ist wahr|Die Form stimmt. Weil die erste Annahme falsch ist, taugt das Ergebnis nichts. Prüf immer beides.
3 Jemand sagt: «Das ist nur eine Theorie.» Was übersieht die Person in der Wissenschaft?|Eine Theorie ist dort gut geprüft und erklärt vieles|Theorien sind bewiesene Gesetze|Theorien sind Vermutungen|Im Alltag heisst Theorie Vermutung, in der Wissenschaft ein starkes, getestetes Gebäude. Derselbe Begriff wechselt die Bedeutung.
3 Welche Aussage ist das genaue Gegenteil von «Alle haben bestanden»?|Mindestens eine Person hat nicht bestanden|Niemand hat bestanden|Die meisten haben nicht bestanden|Um «alle» zu widerlegen, genügt ein einziges Gegenbeispiel.
`,
knobeln: String.raw`
1 Ein Mann schaut ein Bild an und sagt: «Ich habe keine Geschwister, aber der Vater dieses Mannes ist der Sohn meines Vaters.» Wer ist auf dem Bild?|sein Sohn|sein Vater|er selber|«Der Sohn meines Vaters» ist er selber, weil er keine Geschwister hat. Er ist also der Vater des Mannes auf dem Bild.
1 Eine Schnecke sitzt in einem 10 m tiefen Brunnen. Am Tag klettert sie 3 m hoch, nachts rutscht sie 2 m zurück. Am wievielten Tag ist sie oben?|am 8. Tag|am 10. Tag|am 7. Tag|Nach 7 Tagen und Nächten ist sie auf 7 m. Am 8. Tag klettert sie 3 m und ist draussen.
1 In einer Schublade liegen 10 schwarze und 10 weisse Socken. Es ist dunkel. Wie viele musst du nehmen, damit sicher ein gleiches Paar dabei ist?|3|2|11|Bei nur zwei Farben muss spätestens die dritte Socke zu einer der ersten beiden passen. Das heisst Schubfachprinzip.
1 Du hast einen 3-Liter- und einen 5-Liter-Krug. Wie misst du genau 4 Liter ab?|5 füllen, 3 abgiessen, Rest von 2 umfüllen, 5 füllen, 1 abgiessen|zweimal den 3-Liter-Krug füllen|den 5-Liter-Krug schätzen|Nach dem Umfüllen ist im 3-Liter-Krug noch Platz für 1 Liter. Giesst du diesen aus dem vollen 5-Liter-Krug ab, bleiben 4.
1 Fünf Freundinnen geben sich alle einmal die Hand. Wie viele Händedrücke sind es?|10|20|25|Jede drückt 4 Hände, das gibt 5 · 4 = 20. Jeder Händedruck ist dabei doppelt gezählt, also 10.
1 Ein Baumstamm soll in 5 Stücke zersägt werden. Jeder Schnitt dauert 2 Minuten. Wie lange dauert es?|8 Minuten|10 Minuten|12 Minuten|Für 5 Stücke braucht es nur 4 Schnitte. Zaunpfähle und Abstände sind nie gleich viele.
1 Welche Zahl gehört nicht dazu: 4, 9, 15, 16, 25?|15|4|25|Alle anderen sind Quadratzahlen.
1 Heute ist Mittwoch. Welcher Wochentag ist in 100 Tagen?|Freitag|Donnerstag|Montag|100 : 7 = 14 Rest 2. Mittwoch plus zwei Tage ist Freitag.
1 An einem Tennisturnier mit K.-o.-System nehmen 32 Spielerinnen teil. Wie viele Spiele gibt es insgesamt?|31|16|32|Jedes Spiel wirft genau eine Person hinaus. Bis eine übrig bleibt, braucht es 31 Spiele. Anders herum gedacht geht es ohne Rechnen.
2 Drei Kisten: eine mit Äpfeln, eine mit Birnen, eine gemischt. Alle Schilder sind falsch. Aus welcher Kiste nimmst du eine Frucht, um alle zu bestimmen?|aus der mit dem Schild «gemischt»|aus der mit dem Schild «Äpfel»|Mit einer Frucht geht es nicht|Dort ist sicher nur eine Sorte drin. Ist es ein Apfel, sind es die Äpfel, und die anderen zwei Schilder sind damit klar.
2 Du hast 8 gleiche Kugeln, eine ist etwas schwerer. Wie oft musst du mit einer Balkenwaage höchstens wägen?|2-mal|3-mal|4-mal|Leg 3 gegen 3. Ist es gleich, wäg die letzten 2. Sonst nimm aus der schweren Dreiergruppe 1 gegen 1. Jede Wägung hat drei Ergebnisse, nicht zwei.
2 Ein Bauer muss mit Wolf, Ziege und Kohl über den Fluss, im Boot hat nur eines davon Platz. Was bringt er zuerst hinüber?|die Ziege|den Wolf|den Kohl|Wolf und Kohl vertragen sich. Der Trick kommt später: Er nimmt die Ziege einmal wieder mit zurück.
2 Zwei Schnüre brennen ungleichmässig, jede genau 60 Minuten. Wie misst du 45 Minuten?|eine an beiden Enden, die andere an einem anzünden, nach 30 Minuten auch ihr zweites Ende|eine Schnur zu drei Vierteln abschneiden|beide gleichzeitig an einem Ende anzünden|Die erste ist nach 30 Minuten weg. Die zweite hat dann noch 30 Minuten und brennt an beiden Enden in 15 fertig.
2 In einer Familie hat jeder Bruder gleich viele Schwestern wie Brüder. Jede Schwester hat doppelt so viele Brüder wie Schwestern. Wie viele Kinder sind es?|7|5|9|4 Brüder und 3 Schwestern: Ein Bruder hat 3 Brüder und 3 Schwestern, eine Schwester 4 Brüder und 2 Schwestern.
2 Drei Schalter unten, drei Lampen oben. Du darfst nur einmal hinaufgehen. Wie findest du heraus, was zusammengehört?|einen lange an, aus, einen zweiten an, dann oben schauen und fühlen|alle drei gleichzeitig an|Es ist unmöglich|Die brennende Lampe gehört zum zweiten Schalter, die warme zum ersten, die kalte zum dritten. Wärme ist eine zusätzliche Information.
2 Wie oft liegen Stunden- und Minutenzeiger in 12 Stunden genau übereinander?|11-mal|12-mal|13-mal|Zwischen 11 und 1 Uhr treffen sie sich nur einmal, um 12. Darum fehlt ein Treffen.
2 Mila ist doppelt so alt, wie Ben war, als Mila so alt war wie Ben jetzt. Mila ist 24. Wie alt ist Ben?|18|12|16|Der Abstand sei d. Damals war Mila 24 − d und Ben 24 − 2d. Es gilt 24 = 2 · (24 − 2d), also d = 6.
2 Wie viele Nullen stehen am Ende von 25! (1 · 2 · 3 · … · 25)?|6|5|2|Jede Null braucht eine 2 und eine 5. Fünfen gibt es in 5, 10, 15, 20 je eine und in 25 zwei, also 6.
2 Ein Schachbrett hat 64 Felder. Zwei gegenüberliegende Eckfelder fehlen. Kann man es mit 31 Dominosteinen bedecken?|nein, die Farben gehen nicht auf|ja, mit Geduld|ja, aber nur auf eine Art|Gegenüberliegende Ecken haben dieselbe Farbe. Es bleiben 32 und 30 Felder, jeder Stein deckt aber ein helles und ein dunkles.
3 100 Gefangene, in einer Reihe, sehen nur die Hüte vor sich, rot oder blau. Von hinten her rät jeder laut die eigene Farbe. Wie viele können sich mit Absprache sicher retten?|99|50|67|Der hinterste sagt «rot», wenn er eine gerade Anzahl roter Hüte sieht. Alle anderen rechnen daraus ihre eigene Farbe aus.
3 Zwölf Kugeln, eine ist leichter oder schwerer. Wie viele Wägungen mit einer Balkenwaage reichen?|3|4|6|Es gibt 24 Möglichkeiten: 12 Kugeln, je leichter oder schwerer. Drei Wägungen haben 3 · 3 · 3 = 27 Ergebnisse, das reicht gerade.
3 Zwei Wächter, zwei Türen, einer lügt immer, einer nie. Du hast eine Frage. Welche hilft?|«Welche Tür würde der andere als Ausgang nennen?», dann die andere nehmen|«Bist du der Lügner?»|«Welche Tür ist der Ausgang?»|Beide nennen dir die falsche Tür: Der Ehrliche gibt die Lüge weiter, der Lügner verdreht die Wahrheit. Also nimm die andere.
3 Welche ist die kleinste Zahl, die durch 1 bis 10 teilbar ist?|2520|5040|3628800|Nimm von jeder Primzahl die höchste Potenz: 8 · 9 · 5 · 7 = 2520.
3 Ein Zug fährt um 8 Uhr mit 60 km/h los, ein zweiter um 9 Uhr mit 90 km/h hinterher. Wann holt er ihn ein?|um 11 Uhr|um 10 Uhr|um 12 Uhr|Um 9 Uhr sind es 60 km Vorsprung. Er holt pro Stunde 30 km auf, also nach 2 Stunden.
3 Drei Personen zahlen je 10 Franken für ein Zimmer. Es kostet nur 25, der Page behält 2 und gibt jeder 1 zurück. 3 · 9 + 2 = 29. Wo ist der fehlende Franken?|Es fehlt keiner, die Rechnung ist sinnlos|beim Pagen|im Hotel|In den 27 Franken stecken die 2 des Pagen schon drin: 25 + 2 = 27. Man darf sie nicht nochmals dazuzählen.
`
};
