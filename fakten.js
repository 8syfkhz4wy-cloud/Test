// Kurze Faktenfragen: «Wer hat das Telefon erfunden?», «Wie viele Zähne hat ein Mensch?», «Wer schrieb Faust?»
// Dazu Mundart: Der Lernbot liest «Wieso isch s Meer blau?» wie «Wieso ist das Meer blau?».
// Fakten.find(Frage) gibt { title, text, note, k: Begriff im Nachschlagewerk, src: Artikel bei Wikipedia } oder null zurück.
{
const fold = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const lines = t => t.split('\n').filter(Boolean).map(l => l.split('|'));

// ---- Fakten ---- Muster|Titel|Antwort|Begriff|Artikel
// Muster: Jedes Wort muss als Wortanfang vorkommen, a/b = eines davon, =a ganzes Wort, ?a darf dabei sein, !a darf nicht. Andere Fachwörter dürfen nicht übrig bleiben.
const FACTS = lines(`
hoechst/groesst berg !schweiz !europa !alpen !sonnensystem|Mount Everest, 8849 m|Er steht im Himalaja an der Grenze von Nepal und China. Vom Fuss am Meeresboden aus gemessen ist der Mauna Kea auf Hawaii mit gut 10 000 m noch höher.|Mount Everest
hoechst/groesst berg europa|Elbrus oder Mont Blanc|Zählt man den Kaukasus zu Europa, ist es der Elbrus mit 5642 m. Sonst ist es der Mont Blanc mit rund 4806 m.|Höchster Berg der Schweiz|Mont Blanc
hoechst/groesst berg/vulkan sonnensystem|Olympus Mons auf dem Mars|Der erloschene Vulkan ist rund 22 km hoch, etwa zweieinhalbmal so hoch wie der Mount Everest.|Mars|Olympus Mons
laengst fluss !schweiz !europa|Nil oder Amazonas|Meist gilt der Nil mit rund 6650 km als längster Fluss. Der Amazonas ist je nach Messung fast gleich lang oder länger. Am meisten Wasser führt klar der Amazonas.|Längster Fluss
laengst fluss europa|Wolga, rund 3530 km|Sie fliesst durch Russland ins Kaspische Meer. Auf Platz zwei folgt die Donau mit rund 2850 km.|Längster Fluss|Wolga
laengst fluss schweiz|Rhein und Aare|Der Rhein fliesst rund 375 km durch die Schweiz oder ihrer Grenze entlang. Der längste Fluss, der ganz in der Schweiz liegt, ist die Aare mit rund 290 km.|Flüsse der Schweiz
lang =rhein|Rhein, rund 1230 km|Er beginnt in Graubünden und mündet in den Niederlanden in die Nordsee. Rund 375 km davon liegen in der Schweiz oder an ihrer Grenze.|Flüsse der Schweiz|Rhein
lang =aare|Aare, rund 290 km|Sie beginnt an den Aaregletschern im Berner Oberland und mündet bei Koblenz in den Rhein.|Flüsse der Schweiz|Aare
lang =nil|Nil, rund 6650 km|Er mündet in Ägypten ins Mittelmeer. Ohne ihn hätte es das alte Ägypten nicht gegeben.|Längster Fluss|Nil
groesst =see/=suesswassersee !schweiz !tiefst|Kaspisches Meer oder Oberer See|Das Kaspische Meer ist mit rund 370 000 km² der grösste See, sein Wasser ist salzig. Der grösste Süsswassersee nach Fläche ist der Obere See in Nordamerika.|Seen der Schweiz|Liste der größten Seen
tiefst =see|Baikalsee, rund 1640 m|Er liegt in Sibirien und enthält etwa ein Fünftel des flüssigen Süsswassers der Erde.|Seen der Schweiz|Baikalsee
tiefst meer/ozean/punkt/stelle/ort/graben ?meeres ?erde|Marianengraben, rund 11 000 m|Die tiefste Stelle heisst Challengertief und liegt im westlichen Pazifik. Dort drückt das Wasser über 1000-mal so stark wie die Luft an der Oberfläche.|Ozeane|Marianengraben
groesst meer/ozean|Pazifik|Mit rund 165 Millionen km² bedeckt er etwa ein Drittel der Erde, mehr als alle Kontinente zusammen.|Ozeane|Pazifischer Ozean
viel ozean/weltmeer|Fünf Ozeane|Pazifik, Atlantik, Indischer Ozean, Südpolarmeer und Nordpolarmeer. Früher zählte man oft nur drei.|Ozeane
groesst wueste|Antarktis, die grösste heisse ist die Sahara|Eine Wüste ist trocken, nicht unbedingt heiss. Die Antarktis misst rund 14 Millionen km², die Sahara rund 9 Millionen km².|Wüste
groesst insel|Grönland, rund 2.2 Millionen km²|Australien wäre grösser, zählt aber als Kontinent. Grönland gehört zu Dänemark und verwaltet sich weitgehend selber.|Kontinente|Grönland
viel laender/staaten !eu !europaeisch !usa !amerika !europa !afrika !asien|193 Staaten in der UNO|Dazu kommen die Beobachter Vatikanstadt und Palästina. Je nachdem, wen man anerkennt, sind es ein paar mehr.|Vereinte Nationen|Liste der Staaten der Erde
viel laender/staaten afrika|54 Staaten in Afrika|So viele sind Mitglied der UNO. Kein Kontinent hat mehr.|Kontinente|Afrika
viel laender/staaten/mitglied =eu/europaeisch|27 Mitgliedstaaten|Seit dem Austritt von Grossbritannien 2020 sind es 27. Die Schweiz ist nicht dabei.|Europäische Union
viel staaten/bundesstaaten usa/amerika/vereinigt|50 Bundesstaaten|Die 50 Sterne auf der Flagge stehen dafür, die 13 Streifen für die ersten Kolonien.|Amerikanische Unabhängigkeit|Vereinigte Staaten
viel sprachen !schweiz !programm|Rund 7000 Sprachen|Fast die Hälfte davon ist bedroht. Am meisten Menschen sprechen Englisch, wenn man Zweitsprachen mitzählt, dann folgt Mandarin.|Sprachniveaus|Einzelsprache
haeufigst/meist/meistgesproch sprach/gesproch !schweiz !programm ?sprechen|Englisch, dann Mandarin|Zählt man nur die Muttersprache, liegt Mandarin vorne, vor Spanisch und Englisch.|Sprachniveaus|Liste der meistgesprochenen Sprachen
groesst stadt schweiz|Zürich, rund 450 000 Menschen|Danach folgen Genf und Basel. Bundesstadt ist aber Bern.|Schweiz|Zürich
groesst kanton|Graubünden und Zürich|Nach Fläche ist Graubünden mit rund 7100 km² am grössten, nach Einwohnern Zürich mit über 1.5 Millionen.|Kantone
kleinst kanton|Basel-Stadt und Appenzell Innerrhoden|Nach Fläche ist Basel-Stadt mit 37 km² am kleinsten, nach Einwohnern Appenzell Innerrhoden mit rund 16 000.|Kantone
hoechst gebaeude/turm/haus/wolkenkratzer !schweiz|Burj Khalifa, 828 m|Er steht seit 2010 in Dubai. Zum Vergleich: Der Eiffelturm misst 330 m.|Grösste Stadt der Welt|Burj Khalifa
hoch/gross eiffelturm|Eiffelturm, 330 m|Er wurde 1889 für die Weltausstellung in Paris gebaut. Im Sommer ist er ein paar Zentimeter höher, weil sich Eisen in der Wärme ausdehnt.|Wärmeausdehnung|Eiffelturm
hoechst wasserfall|Salto Ángel, 979 m|Er stürzt in Venezuela von einem Tafelberg. Der höchste frei fallende der Schweiz ist der Staubbachfall mit rund 297 m.|Erosion|Salto Ángel
gross/umfang/durchmesser =erde !merkur !venus !mars|Durchmesser 12 742 km|Am Äquator misst der Umfang rund 40 075 km. Zu Fuss wärst du bei 5 km/h ohne Pause fast ein Jahr unterwegs.|Erde
schwer =erde ?masse|Rund 6 · 10²⁴ kg|Das ist eine 6 mit 24 Nullen. Berechnen lässt sie sich aus der Fallbeschleunigung und dem Erdradius.|Gravitation|Erdmasse
schnell dreht =erde|Am Äquator rund 1670 km/h|In der Schweiz sind es noch etwa 1130 km/h. Du merkst nichts, weil sich alles gleichmässig mitdreht. Um die Sonne rast die Erde mit rund 107 000 km/h.|Tag und Nacht|Erdrotation
weit/entfern/abstand/distanz/weg =mond ?erde|384 400 km im Durchschnitt|Licht braucht dafür 1.3 Sekunden, die Apollo-Raumschiffe brauchten rund drei Tage.|Mond
alt =mond|Rund 4.5 Milliarden Jahre|Er entstand wahrscheinlich, als ein Himmelskörper von der Grösse des Mars mit der jungen Erde zusammenstiess.|Mond
alt =erde ?planet|Rund 4.54 Milliarden Jahre|Das weiss man aus dem Zerfall radioaktiver Stoffe in Meteoriten und altem Gestein.|Erde
wer mond gelandet/betrat/betreten/spaziert ?erste|Neil Armstrong und Buzz Aldrin|Sie landeten 1969 mit Apollo 11. Bis 1972 folgten noch zehn weitere Astronauten.|Mondlandung
gross/durchmesser =mond|Durchmesser 3474 km|Das ist gut ein Viertel der Erde. Seine Anziehung ist rund sechsmal schwächer.|Mond
weit/entfern/abstand/distanz =sonne ?erde !merkur !venus !mars !jupiter !saturn !uranus !neptun|149.6 Millionen km|Diese Strecke heisst Astronomische Einheit. Licht braucht dafür 8 Minuten und 19 Sekunden.|Astronomische Einheit
lang licht =sonne ?erde ?braucht|8 Minuten und 19 Sekunden|Du siehst die Sonne also immer so, wie sie vor gut acht Minuten war. Rechnung: 149.6 Millionen km durch 300 000 km/s.|Astronomische Einheit
gross/durchmesser =sonne|Durchmesser 1.39 Millionen km|Nebeneinander hätten 109 Erden Platz. In der Sonne steckt mehr als 99 % der Masse des Sonnensystems.|Sonne
heiss/warm/temperatur =sonne ?oberflaeche|Oberfläche rund 5500 °C, Kern 15 Millionen °C|Im Kern verschmelzen Wasserstoffkerne zu Helium. Diese Kernfusion macht die Hitze.|Sonne
alt =sonne|Rund 4.6 Milliarden Jahre|Etwa die Hälfte ihrer Zeit hat sie hinter sich. In rund 5 Milliarden Jahren bläht sie sich zum Roten Riesen auf.|Sonne
alt universum/weltall/=all/kosmos|Rund 13.8 Milliarden Jahre|So lange ist der Urknall her. Man schliesst das aus der Hintergrundstrahlung und der Ausdehnung des Alls.|Urknall
gross universum/weltall/=all/kosmos|Der sichtbare Teil misst rund 93 Milliarden Lichtjahre|Wie gross das Ganze ist, weiss niemand. Vielleicht ist es unendlich.|Urknall|Beobachtbares Universum
viel stern !flagge !hotel|Allein in der Milchstrasse 100 bis 400 Milliarden|Von blossem Auge siehst du in einer dunklen Nacht höchstens rund 3000.|Galaxie|Stern
viel galaxi|Hunderte Milliarden, vielleicht Billionen|Schätzungen gehen auseinander, weil viele zu schwach leuchten. Unsere heisst Milchstrasse.|Galaxie
naechst stern/sonnensystem ?erde ?sonne|Proxima Centauri, 4.2 Lichtjahre|Nach der Sonne ist er der nächste Stern. Mit heutigen Raumsonden wäre man Zehntausende Jahre unterwegs.|Stern|Proxima Centauri
hellst stern ?himmel ?nacht|Sirius|Er ist der hellste Stern am Nachthimmel, rund 8.6 Lichtjahre entfernt. Heller sind nur Mond und mehrere Planeten, etwa die Venus.|Sternbilder|Sirius
naechst planet =sonne|Merkur|Er umkreist die Sonne in nur 88 Tagen und ist zugleich der kleinste Planet.|Merkur
kleinst planet|Merkur, Durchmesser 4879 km|Er ist nur wenig grösser als unser Mond. Pluto wäre kleiner, zählt aber seit 2006 als Zwergplanet.|Merkur
heissest/waermst planet|Venus, rund 460 °C|Ihre dichte Hülle aus CO₂ hält die Wärme fest. Darum ist sie heisser als der sonnennähere Merkur.|Venus
kaeltest planet|Uranus, bis −224 °C|Er ist kälter als der weiter entfernte Neptun, weil aus seinem Innern kaum Wärme kommt.|Uranus und Neptun
planet meist mond|Saturn, über 270 bekannte Monde|2025 kamen auf einen Schlag 128 neue dazu. Jupiter kennt man über 90.|Saturn
erst mensch =all/weltall/weltraum|Juri Gagarin, 12. April 1961|Der sowjetische Kosmonaut umrundete die Erde in 108 Minuten einmal. Die erste Frau war 1963 Walentina Tereschkowa.|Raumfahrt|Juri Alexejewitsch Gagarin
erst frau =all/weltall/weltraum|Walentina Tereschkowa, 1963|Sie flog 48-mal um die Erde, fast drei Tage lang, und war allein an Bord.|Raumfahrt|Walentina Wladimirowna Tereschkowa
erst mensch/mann =mond|Neil Armstrong, 21. Juli 1969|Kurz nach ihm betrat Buzz Aldrin den Mond, Michael Collins blieb in der Umlaufbahn. In den USA war es noch der 20. Juli.|Mondlandung
viel menschen =mond ?waren|Zwölf Menschen|Alle zwischen 1969 und 1972 mit dem Apollo-Programm. Seither stand niemand mehr dort oben.|Mondlandung
schweizer =all/weltall/astronaut/weltraum|Claude Nicollier|Er flog zwischen 1992 und 1999 viermal ins All und reparierte dabei auch das Hubble-Teleskop.|Raumfahrt|Claude Nicollier

groesst/schwerst tier !land|Blauwal, bis rund 30 m|Er wird über 150 Tonnen schwer, mehr als jeder bekannte Dinosaurier. Sein Herz allein wiegt rund 180 kg.|Wirbeltiere|Blauwal
groesst/schwerst landtier|Afrikanischer Elefant|Bullen werden rund 6 Tonnen schwer. Am höchsten ist die Giraffe mit gut 5 m.|Wirbeltiere|Afrikanischer Elefant
schnellst tier ?land|Wanderfalke, über 300 km/h|So schnell wird er im Sturzflug. An Land ist der Gepard mit rund 100 km/h am schnellsten, aber nur für kurze Zeit.|Wirbeltiere|Wanderfalke
kleinst saeugetier|Etruskerspitzmaus und Hummelfledermaus|Beide wiegen rund 2 Gramm. Die Spitzmaus ist die leichteste, die Fledermaus mit rund 3 cm die kürzeste.|Wirbeltiere|Etruskerspitzmaus
kleinst vogel|Bienenelfe, 5 bis 6 cm|Der Kolibri lebt auf Kuba und wiegt rund 2 Gramm.|Wirbeltiere|Bienenelfe
groesst vogel|Strauss, bis 2.7 m|Er kann nicht fliegen, rennt aber bis 70 km/h. Die grösste Spannweite hat der Wanderalbatros mit bis zu 3.5 m.|Wirbeltiere|Afrikanischer Strauß
aeltest baum/lebewesen|Eine Kiefer in Kalifornien, über 4800 Jahre|Die langlebige Kiefer «Methuselah» keimte, bevor die Pyramiden standen.|Altern|Langlebige Kiefer
hoechst/groesst baum|Küstenmammutbaum «Hyperion», rund 116 m|Er steht in Kalifornien. Höher geht es kaum, weil der Baum das Wasser nicht beliebig weit nach oben ziehen kann.|Xylem|Küstenmammutbaum
giftigst tier|Würfelqualle und Pfeilgiftfrosch|Es kommt darauf an, wie man misst. Die Seewespe gehört zu den gefährlichsten Tieren im Meer, der Schreckliche Pfeilgiftfrosch trägt Gift für mehrere Menschen auf der Haut.|Gift|Chironex fleckeri
giftigst stoff/gift/substanz|Botulinumtoxin|Schon weniger als ein Millionstelgramm kann einen Menschen töten. Stark verdünnt braucht es die Medizin gegen Krämpfe, und als Botox gegen Falten.|Gift|Botulinumtoxin
viel arten/tierarten/lebewesen ?tiere ?pflanzen|Rund zwei Millionen beschriebene Arten|Geschätzt gibt es acht bis neun Millionen. Rund die Hälfte der beschriebenen Arten sind Insekten.|Biodiversität
warum flamingo rosa/pink|Vom Futter|Krebschen und Algen enthalten Carotinoide, dieselbe Stoffgruppe wie in Karotten. Ohne sie bleiben Flamingos weiss.|Nahrungskette|Flamingos
warum banane krumm|Sie wächst zum Licht|Zuerst hängen die Früchte nach unten. Dann biegen sie sich gegen die Schwerkraft nach oben, dem Licht entgegen.|Fototropismus|Bananen
warum katze schnurr|Zur Beruhigung und zur Verständigung|Katzen schnurren, wenn sie zufrieden sind, aber auch bei Stress oder Schmerzen. Muskeln im Kehlkopf lassen dabei die Stimmbänder schwingen.|Schwingung|Schnurren
warum gras/pflanz/blaetter/blatt gruen|Wegen des Chlorophylls|Der Blattfarbstoff nimmt vor allem rotes und blaues Licht auf. Grünes wirft er eher zurück, darum sehen wir Grün.|Chlorophyll

viel =blut ?koerper ?mensch ?liter|5 bis 6 Liter|Das sind rund 7 bis 8 % des Körpergewichts. Das Herz pumpt diese Menge in Ruhe etwa einmal pro Minute durch den Körper.|Blut
viel menschen/einwohner/leute schweiz ?leben ?wohnen|Rund 9 Millionen|Gut ein Viertel hat keinen Schweizer Pass. Im Jahr 1900 waren es erst 3.3 Millionen.|Schweiz|Demografie der Schweiz
viel menschen/einwohner =china ?leben ?wohnen|Rund 1.4 Milliarden|Seit 2023 hat Indien noch etwas mehr. Zusammen leben dort mehr als ein Drittel aller Menschen.|Weltbevölkerung|Volksrepublik China
viel menschen/einwohner indien ?leben ?wohnen|Über 1.4 Milliarden|Seit 2023 ist Indien das bevölkerungsreichste Land, knapp vor China.|Weltbevölkerung|Indien
viel menschen/einwohner deutschland ?leben ?wohnen|Rund 84 Millionen|Das ist gut neunmal so viel wie in der Schweiz.|Weltbevölkerung|Deutschland
viel menschen/einwohner zuerich ?stadt ?leben ?wohnen|Rund 450 000 in der Stadt|Im ganzen Kanton sind es über 1.6 Millionen.|Schweiz|Zürich
viel buchstaben ?alphabet ?abc|26 Buchstaben|Im Deutschen kommen ä, ö und ü dazu, in Deutschland und Österreich auch das Eszett.|Griechisches Alphabet|Alphabet
lang/alt lebt/leben/werden/wird =katze/katzen|Meist 12 bis 18 Jahre|Wohnungskatzen werden oft älter als solche, die draussen leben.|Altern|Hauskatze
lang/alt lebt/leben/werden/wird =hund/hunde|Meist 10 bis 13 Jahre|Kleine Rassen werden im Schnitt älter als grosse.|Altern|Haushund
lang/alt lebt/leben/werden/wird schildkroete|Über 100 Jahre sind möglich|Riesenschildkröten halten den Rekord. Jonathan auf der Insel St. Helena kam um 1832 zur Welt.|Altern|Schildkröten
schnell gepard ?rennt ?laeuft|Rund 100 km/h|Das hält er nur ein paar Hundert Meter durch, danach muss er abkühlen.|Geschwindigkeit|Gepard
schnellst mensch ?mann ?rennen|Usain Bolt, 9.58 Sekunden auf 100 m|Der Jamaikaner lief den Rekord 2009 in Berlin und war dabei kurz fast 45 km/h schnell.|Geschwindigkeit|Usain Bolt
groesst mensch ?mann ?aller ?zeiten|Robert Wadlow, 2.72 m|Er lebte von 1918 bis 1940 in den USA. Eine kranke Hirnanhangdrüse liess ihn immer weiter wachsen.|Hormon|Robert Wadlow
aeltest mensch ?aller ?zeiten|Jeanne Calment, 122 Jahre|Die Französin lebte von 1875 bis 1997.|Altern|Jeanne Calment
schnell flugzeug/passagierflugzeug ?fliegt|Rund 900 km/h|So schnell sind grosse Passagierflugzeuge auf Reisehöhe, in 10 bis 12 km Höhe.|Flugzeug
tief/gross/hoch bodensee|251 m tief, 536 km² gross|Drei Länder liegen an seinem Ufer: Deutschland, Österreich und die Schweiz.|Seen der Schweiz|Bodensee
tief/gross genfersee|310 m tief, 580 km² gross|Er ist der grösste See der Schweiz, ein Teil gehört zu Frankreich.|Seen der Schweiz|Genfersee
tief/gross zuerichsee|136 m tief, 88 km² gross|Er entstand durch einen Gletscher der Eiszeit.|Seen der Schweiz|Zürichsee
tief/gross vierwaldstaettersee|214 m tief, 114 km² gross|Seinen Namen hat er von den vier Waldstätten Uri, Schwyz, Unterwalden und Luzern.|Seen der Schweiz|Vierwaldstättersee
tief/gross neuenburgersee|152 m tief, 218 km² gross|Er ist der grösste See, der ganz in der Schweiz liegt.|Seen der Schweiz|Neuenburgersee
heiss/temperatur/warm lava/magma|Rund 700 bis 1250 °C|Dünnflüssige Lava wie auf Hawaii ist heisser als zähe.|Vulkan|Lava
heiss/temperatur feuer/flamme/kerze/kerzenflamme|Oft 600 bis 1400 °C|Eine Kerze erreicht an der heissesten Stelle bis rund 1400 °C, ein Holzfeuer etwa 800 bis 1100 °C.|Verbrennung|Flamme
heiss/temperatur erdkern/kern ?erde ?innen|Rund 5000 bis 6000 °C|Das ist etwa so heiss wie die Oberfläche der Sonne. Fest ist der innere Kern nur wegen des riesigen Drucks.|Erdaufbau|Innerer Aufbau der Erde
kalt/temperatur weltall/=all/weltraum ?minus|Rund −270 °C|So kalt ist die Hintergrundstrahlung, der Rest vom Urknall. In der Sonne wird ein Raumschiff trotzdem über 100 °C heiss.|Urknall|Hintergrundstrahlung
lang =mars ?flug ?fliegt ?reise ?zum ?dauert ?braucht !tag !jahr ?raumschiff ?rakete|Rund 6 bis 9 Monate|Starten lohnt sich nur etwa alle 26 Monate, wenn Erde und Mars günstig stehen.|Mars|Mars (Planet)
erst praesident usa/amerika/vereinigt|George Washington, ab 1789|Er hatte vorher die Truppen im Unabhängigkeitskrieg angeführt. Nach acht Jahren trat er freiwillig ab.|Amerikanische Unabhängigkeit|George Washington
wer/wann schrift @erf|Die Sumerer, um 3300 vor Christus|In Mesopotamien drückten sie Zeichen in Tontafeln, zuerst für Listen von Waren. Fast gleichzeitig entstanden die Hieroglyphen in Ägypten.|Mesopotamien|Keilschrift
wer/wann =uhr @erf ?erste|Räderuhren gibt es seit etwa 1300|Wer die erste baute, weiss man nicht. Christiaan Huygens erfand 1656 die Pendeluhr. Vorher mass man die Zeit mit Sonne, Wasser und Sand.|Schwingung|Räderuhr
wann weihnachten|24. und 25. Dezember|In der Schweiz feiert man meistens am Abend des 24. Dezember. Der 25. ist überall Feiertag.|Christentum|Weihnachten
wann fruehlingsanfang/fruehling ?beginnt ?beginn ?anfang|Meist am 20. März|Dann sind Tag und Nacht gleich lang. Für die Wetterdienste beginnt der Frühling schon am 1. März.|Jahreszeiten|Frühling
wann sommeranfang/sommer ?beginnt ?beginn ?anfang|Meist am 21. Juni|Es ist der längste Tag des Jahres.|Jahreszeiten|Sommer
wann herbstanfang/herbst ?beginnt ?beginn ?anfang|Meist am 22. oder 23. September|Dann sind Tag und Nacht wieder gleich lang.|Jahreszeiten|Herbst
wann winteranfang/winter ?beginnt ?beginn ?anfang|Meist am 21. oder 22. Dezember|Es ist der kürzeste Tag des Jahres. Danach werden die Tage wieder länger.|Jahreszeiten|Winter
laengst =tag ?jahr ?jahres ?wann|21. Juni|In der Schweiz scheint die Sonne dann fast 16 Stunden.|Jahreszeiten|Sonnenwende
kuerzest =tag ?jahr ?jahres ?wann|21. oder 22. Dezember|In der Schweiz scheint die Sonne dann nur gut 8 Stunden.|Jahreszeiten|Sonnenwende
gefaehrlichst/toedlichst tier|Die Mücke|Sie überträgt Krankheiten wie Malaria und Denguefieber. Daran sterben jedes Jahr mehrere Hunderttausend Menschen, viel mehr als durch Haie oder Schlangen.|Malaria|Stechmücken
tier drei herzen|Krake und Tintenfisch|Zwei Herzen pumpen Blut durch die Kiemen, eines durch den Körper. Ihr Blut ist blau, weil Kupfer den Sauerstoff bindet.|Weichtiere|Kraken
vogel/voegel nicht/kein fliegen|Strauss, Emu, Kiwi und Pinguin|Ihre Flügel sind zu klein oder umgebaut. Pinguine fliegen dafür unter Wasser.|Wirbeltiere|Flugunfähiger Vogel
metall leitet ?strom ?besten ?best|Silber|Knapp dahinter folgt Kupfer. Weil Silber teuer ist, sind Kabel aus Kupfer, in Freileitungen aus Aluminium.|Metallbindung|Elektrische Leitfähigkeit
warum bananen/banane gelb|Das Grün verschwindet beim Reifen|Die Schale baut das Chlorophyll ab. Darunter kommen gelbe Farbstoffe zum Vorschein, die schon da waren.|Herbstfarben|Bananen
warum zebra streifen|Wahrscheinlich gegen Fliegen|Bremsen landen seltener auf gestreiftem Fell. Ob Tarnung oder Kühlung mitspielen, ist umstritten.|Evolution|Zebra
warum giraffe hals ?lang ?langen ?langer|Durch natürliche Selektion|Tiere mit etwas längerem Hals kamen an mehr Futter oder gewannen mehr Kämpfe. Sie hatten mehr Junge, über viele Generationen wurde der Hals länger. Gestreckt hat ihn kein einzelnes Tier.|Evolution|Giraffen
warum tomate rot|Wegen des Farbstoffs Lycopin|Beim Reifen verschwindet das grüne Chlorophyll, und Lycopin entsteht. Es gehört zu den Carotinoiden.|Chlorophyll|Lycopin
warum karotte/rueebli/moehre orange|Wegen des Farbstoffs Beta-Carotin|Dein Körper macht daraus Vitamin A, das die Augen brauchen.|Vitamin|Karotte
warum flasche/wasserflasche platzt/gefrier/gefrierfach/tiefkuehl ?gefrierfach ?tiefkuehler ?platzt ?glas|Weil Wasser sich beim Gefrieren ausdehnt|Eis braucht rund 9 % mehr Platz als flüssiges Wasser. Dieser Druck sprengt sogar Glas und Leitungen.|Dichteanomalie|Dichteanomalie
warum weisheitszaehn|Ein Erbe unserer Vorfahren|Sie hatten grössere Kiefer und kauten viel rohe, harte Nahrung. Unser Kiefer ist kleiner geworden, darum fehlt oft der Platz.|Zahn|Weisheitszahn
warum sonne gelb|Eigentlich ist sie weiss|Unsere Luft streut einen Teil des blauen Lichts zur Seite. Darum wirkt die Sonne gelblich, besonders wenn sie tief steht.|Himmel blau|Sonne
groesst/hoechst vulkan !sonnensystem !europa|Mauna Loa auf Hawaii|Er ist der grösste aktive Vulkan der Erde. Vom Meeresboden aus gemessen ist er rund 9 km hoch.|Vulkan|Mauna Loa
groesst =zahl/zahlen|Es gibt keine|Zu jeder Zahl kannst du 1 dazuzählen. Unendlich ist keine Zahl, sondern heisst: ohne Ende.|Unendlichkeit|Unendlichkeit
groesst primzahl|2 hoch 136 279 841 minus 1|Diese Zahl mit über 41 Millionen Stellen ist seit 2024 die grösste bekannte. Eine allergrösste gibt es nicht, das bewies schon Euklid.|Primzahl
viel stellen/nachkommastellen/ziffern =pi|Unendlich viele|Die Ziffern wiederholen sich nie in einem festen Muster. Computer haben schon über 100 Billionen berechnet.|Pi|Kreiszahl
viel =haare/kopfhaare ?kopf ?mensch|Rund 100 000 Kopfhaare|Blonde Menschen haben etwas mehr, rothaarige etwas weniger.|Keratin|Haar
viel rippen ?mensch|24 Rippen, also 12 Paare|Sie schützen Herz und Lunge. Männer und Frauen haben gleich viele.|Skelett|Rippe
viel wirbel ?wirbelsaeule ?mensch|33 bis 34 Wirbel|7 am Hals, 12 an der Brust, 5 an der Lende. Kreuzbein und Steissbein sind zusammengewachsen. Auch die Giraffe hat nur 7 Halswirbel.|Skelett|Wirbelsäule
oft/viel atmet/atmen/atemzuege ?mensch ?minute ?pro ?tag|12 bis 18 Mal pro Minute|Das gilt für Erwachsene in Ruhe, das sind rund 20 000 Atemzüge am Tag.|Lunge|Atemfrequenz
viel/lang =schlaf/schlafen ?stunden ?jugendliche ?brauche ?nacht ?mensch ?teenager|8 bis 10 Stunden|So viel empfehlen Fachleute für Jugendliche. Dein Gehirn braucht diese Zeit, um Gelerntes zu festigen.|Schlaf
wer usa praesident ?amerika !erste !erster|Donald Trump, seit dem 20. Januar 2025|Er war schon von 2017 bis 2021 im Amt. Die laufende Amtszeit dauert bis Januar 2029.|Gewaltenteilung|Präsident der Vereinigten Staaten
viel tag februar|28, im Schaltjahr 29|Die Römer strichen dem Februar die Tage, weil er früher der letzte Monat des Jahres war.|Schaltjahr|Februar
warum februar ?28 ?tage ?nur ?kurz ?kuerzer ?weniger|Weil er bei den Römern der letzte Monat war|Ihr Jahr begann im März. Für den Februar blieben am Schluss am wenigsten Tage übrig.|Schaltjahr|Februar
viel ecken/seiten/flaechen/kanten wuerfel|6 Flächen, 8 Ecken, 12 Kanten|Auf einem Spielwürfel ergeben gegenüberliegende Seiten zusammen immer 7.|Volumen|Würfel (Geometrie)
viel dutzend|12|Ein Gros sind zwölf Dutzend, also 144. Zwölf ist praktisch, weil sie sich durch 2, 3, 4 und 6 teilen lässt.|ggT und kgV|Dutzend
viel nullen million/millionen|6 Nullen|Eine Million sind 1 000 000 oder 10⁶.|Potenzgesetze|Million
viel nullen milliarde/milliarden|9 Nullen|Eine Milliarde sind 1 000 000 000 oder 10⁹. Auf Englisch heisst sie billion.|Potenzgesetze|Milliarde
viel nullen billion/billionen|12 Nullen|Eine Billion sind 10¹². Auf Englisch heisst sie trillion, denn billion ist dort nur eine Milliarde.|Potenzgesetze|Billion
viel/schwer wiegt/wiegen/schwer liter wasser|1 Kilogramm|Das gilt für reines Wasser bei 4 °C, sonst fast genau. Ein Kubikmeter wiegt also eine Tonne.|Dichte|Dichte
viel stern flagge ?eu ?europa|12 Sterne|Sie stehen für Einheit und haben nichts mit der Zahl der Mitglieder zu tun.|Europäische Union|Europaflagge
wer/wann google erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Larry Page und Sergey Brin, 1998|Sie studierten zusammen in Stanford. In Zürich steht heute einer der grössten Standorte ausserhalb der USA.|Internet|Google LLC
wer/wann apple erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Steve Jobs, Steve Wozniak und Ronald Wayne, 1976|Wayne verkaufte seinen Anteil nach zwölf Tagen für 800 Dollar.|Computer Aufbau|Apple
wer/wann microsoft erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Bill Gates und Paul Allen, 1975|Gross wurde die Firma mit MS-DOS und Windows.|Betriebssystem|Microsoft
wer/wann facebook erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Mark Zuckerberg, 2004|Er begann damit an der Universität Harvard. Heute heisst die Firma Meta, ihr gehören auch Instagram und WhatsApp.|Internet|Facebook
wer/wann instagram erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Kevin Systrom und Mike Krieger, 2010|Zwei Jahre später kaufte Facebook die App für rund eine Milliarde Dollar.|Internet|Instagram
wer/wann whatsapp erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Jan Koum und Brian Acton, 2009|2014 kaufte Facebook die App für rund 19 Milliarden Dollar.|Internet|WhatsApp
wer/wann youtube erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|Chad Hurley, Steve Chen und Jawed Karim, 2005|Das erste Video zeigt Karim im Zoo und dauert 19 Sekunden. 2006 kaufte Google die Seite.|Internet|YouTube
wer/wann tiktok erfund/erfand/erfind/entwickel/gebaut/baute/erschien/gegruendet|ByteDance, 2016|Die Firma aus China startete die App zuerst als Douyin. 2018 verschmolz sie mit Musical.ly.|Internet|TikTok
wer/wann mathe/mathematik/zahlen erfund/erfand/erfind/entwickel/gebaut/baute/erschien|Niemand allein|Schon vor Zehntausenden von Jahren ritzten Menschen Striche in Knochen. In Babylon und Ägypten rechnete man vor 4000 Jahren mit Brüchen und Flächen. Unsere Ziffern kommen aus Indien.|Beweis|Geschichte der Mathematik
wer/wann =pi erfund/erfand/erfind/entwickel/gebaut/baute/erschien/entdeck/gefund/fand/nachgewies/berechne|Archimedes berechnete es als Erster genau|Er schloss den Kreis um 250 vor Christus zwischen Vielecken mit 96 Ecken ein und kam auf rund 3.14. Das Zeichen π machte der Basler Leonhard Euler bekannt.|Pi|Kreiszahl
wer/wann pizza erfund/erfand/erfind/entwickel/gebaut/baute/erschien|Aus Neapel, 18. Jahrhundert|Die Margherita soll 1889 für Königin Margherita gebacken worden sein, in den Farben Italiens. Belegt ist die Geschichte nicht.|Gärung|Pizza
=kunst ?definition ?eigentlich|Darüber wird bis heute gestritten|Meist meint man Werke, die Menschen gestalten, um etwas auszudrücken: Bilder, Musik, Tanz, Texte. Seit Marcel Duchamp 1917 ein Pissoir als Kunstwerk einreichte, zählt oft auch die Idee dahinter.|Kunstepochen|Kunst
viel zaehne/zahn ?erwachsen ?mensch ?weisheits|28, mit Weisheitszähnen 32|Das Milchgebiss hat 20 Zähne.|Zahn|Zahn
viel milchzaehn ?kind|20 Milchzähne|Zwischen etwa 6 und 12 Jahren werden sie ersetzt.|Zahn|Milchgebiss
viel muskeln ?koerper ?mensch|Rund 650 Muskeln|Der grösste sitzt im Gesäss, der kleinste im Mittelohr. Etwa 40 % des Körpergewichts sind Muskeln.|Muskel|Skelettmuskel
viel knochen ?koerper ?mensch ?erwachsen|Rund 206 Knochen|Babys haben etwa 300 Knochen und Knorpelteile, viele wachsen später zusammen. Mehr als die Hälfte steckt in Händen und Füssen.|Skelett
groesst/laengst knochen ?koerper ?mensch|Oberschenkelknochen|Er misst etwa ein Viertel der Körpergrösse. Der kleinste ist der Steigbügel im Mittelohr mit rund 3 mm.|Skelett|Oberschenkelknochen
kleinst knochen ?koerper ?mensch|Steigbügel, rund 3 mm|Er sitzt im Mittelohr und überträgt den Schall auf das Innenohr.|Ohr|Steigbügel (Anatomie)
groesst organ ?koerper ?mensch|Haut, knapp 2 m²|Das grösste innere Organ ist die Leber mit rund 1.5 kg.|Haut
staerkst muskel ?koerper ?mensch|Kaumuskel oder Gesässmuskel|Für seine Grösse ist der Kaumuskel am stärksten, der grösste ist der Gesässmuskel. Am ausdauerndsten ist das Herz.|Muskel|Musculus masseter
oft/viel schlaegt/schlaeg/schlag/herzschlaeg herz/minute ?pro ?minute ?tag ?mensch|60 bis 100 Schläge pro Minute|Das gilt in Ruhe, trainierte Menschen liegen darunter. Pro Tag kommen rund 100 000 Schläge zusammen.|Puls|Herzfrequenz
warm/temperatur koerper/mensch ?normal ?menschliche|36.5 bis 37.5 °C|Morgens ist es etwas weniger als abends. Ab 38 °C spricht man von Fieber.|Fieber|Körpertemperatur
koerpertemperatur ?koerper ?mensch ?normal|36.5 bis 37.5 °C|Morgens ist es etwas weniger als abends. Ab 38 °C spricht man von Fieber.|Fieber|Körpertemperatur
viel zellen !blut !nerven !hirn !gehirn ?koerper ?mensch|Rund 30 bis 40 Billionen Zellen|Über 80 % davon sind rote Blutkörperchen. Dazu kommen etwa gleich viele Bakterien.|Zelle
viel gene/=gen ?mensch|Rund 20 000 Gene|So viele tragen den Bauplan für Proteine. Sie machen nur 1 bis 2 % der DNA aus.|Gen|Genom
viel nervenzellen/hirnzellen/neuronen/gehirnzellen ?gehirn ?hirn ?mensch ?zellen|Rund 86 Milliarden Nervenzellen|Jede kann mit Tausenden anderen verbunden sein. Lernen verändert diese Verbindungen.|Gehirn
schwer/wiegt/gewicht/gross gehirn/hirn ?mensch|Rund 1.3 bis 1.4 kg|Das sind etwa 2 % des Körpergewichts. Es braucht aber rund 20 % der Energie.|Gehirn
prozent/viel gehirn/hirn nutz/benutz/brauch ?mensch|Alles, nicht nur 10 %|Dass wir nur einen kleinen Teil nutzen, ist ein Mythos. Bildgebung zeigt: Über den Tag ist jede Region einmal aktiv.|Gehirn|Zehn-Prozent-Mythos
schnell/viel waechst/wachsen haar ?pro ?monat ?tag|Rund 1 cm pro Monat|Das sind etwa 0.3 bis 0.4 mm pro Tag. 50 bis 100 ausgefallene Haare pro Tag sind normal.|Keratin|Haar
schnell/viel waechst/wachsen naegel/nagel/fingernaeg|Rund 3 mm pro Monat|Zehennägel wachsen etwa halb so schnell.|Keratin|Nagel (Anatomie)
lang darm ?mensch|Rund 5 bis 8 m|Der Dünndarm misst je nach Spannung 3 bis 6 m, der Dickdarm rund 1.5 m.|Verdauung|Darm
viel wasser trink ?tag ?pro ?liter|1 bis 2 Liter pro Tag|Das empfiehlt die Schweizerische Gesellschaft für Ernährung, am besten Wasser oder ungesüssten Tee. Bei Sport und Hitze braucht es mehr.|Wasser|Trinkwasser
viel wasser koerper/mensch ?besteht ?prozent|Rund 60 %|Bei Babys sind es über 70 %, im Alter weniger. Das meiste steckt in den Zellen.|Osmose|Körperwasser
lang schwanger ?dauert|Rund 40 Wochen|Gezählt wird ab der letzten Periode. Ab der Befruchtung sind es rund 38 Wochen, also neun Monate.|Fortpflanzung|Schwangerschaft
=pms|Prämenstruelles Syndrom|In den Tagen vor der Periode können Bauchkrämpfe, Spannen in der Brust, Müdigkeit oder Stimmungsschwankungen auftreten. Mit der Blutung lässt es meist nach. Belastet es dich stark, sprich mit einer Ärztin oder einem Arzt darüber.|Menstruationszyklus|Prämenstruelles Syndrom
=periode/=mens/regelblutung/menstruation ?passiert ?frau ?koerper ?monat ?maedchen !element ?warum ?dauert ?dauer ?normal ?bekommt|Periode, auch Menstruation|Wird die Eizelle nicht befruchtet, löst sich die Schleimhaut der Gebärmutter und fliesst mit etwas Blut ab. Das dauert meist drei bis sieben Tage und wiederholt sich etwa alle vier Wochen. Am Anfang ist es oft unregelmässig.|Menstruationszyklus|Menstruation

haeufigst element universum/weltall/=all|Wasserstoff|Rund drei Viertel der sichtbaren Masse sind Wasserstoff, der Rest ist fast alles Helium.|Element|Elementhäufigkeit
haeufigst element !universum !weltall !luft ?erde ?erdkruste ?koerper ?mensch|Sauerstoff auf der Erde, Wasserstoff im All|In der Erdkruste und im Körper ist Sauerstoff nach Masse am häufigsten, im ganzen Universum Wasserstoff.|Element|Elementhäufigkeit
fluessig metall/element ?raumtemperatur ?zimmertemperatur ?einzig|Quecksilber|Es schmilzt schon bei −39 °C. Bei Raumtemperatur flüssig ist sonst nur noch Brom, ein Nichtmetall. Gallium schmilzt in der Hand.|Schwermetalle|Quecksilber
leichtest element/gas/atom|Wasserstoff|Sein Atom besteht nur aus einem Proton und einem Elektron. Zweitleichtestes ist Helium.|Periodensystem|Wasserstoff
schwerst/dichtest metall/element/stoff/material ?natuerlich|Osmium, 22.6 g/cm³|Es hat die grösste Dichte, knapp vor Iridium. Das schwerste Atom ist Oganesson, Element 118. In der Natur ist es Uran.|Dichte|Osmium
haertest material/stoff/mineral/stein|Diamant|Auf der Mohs-Skala hat er die Höchstnote 10. Im Körper ist der Zahnschmelz am härtesten.|Diamant und Graphit|Diamant
hoechst schmelzpunkt/schmelztemperatur ?metall ?element|Wolfram, 3422 °C|Darum glühten früher Fäden aus Wolfram in den Lampen.|Übergangsmetalle|Wolfram
teuerst metall/element/stoff|Rhodium, meist teurer als Gold|Der Preis schwankt stark. Man braucht es in Katalysatoren von Autos. Künstliche Stoffe wie Californium kosten noch viel mehr.|Katalysator|Rhodium
kaeltest temperatur/tiefst ?moeglich ?temperatur|−273.15 °C|Das ist der absolute Nullpunkt, 0 Kelvin. Erreichen lässt er sich nie ganz.|Temperatur|Absoluter Nullpunkt
warum wasser berg/hoehe/everest kocht/siedet/sied ?frueher ?schneller|Weil der Luftdruck kleiner ist|Weniger Druck heisst: Die Dampfblasen bilden sich schon bei tieferer Temperatur. Auf 2000 m kocht Wasser bei etwa 93 °C, darum brauchen Teigwaren dort länger.|Siedepunkt
farbe kupfersulfat|Blau, ohne Wasser weiss|In blauem Kupfersulfat stecken Wassermoleküle im Kristall. Beim Erhitzen gehen sie weg, und es wird weiss. Kommt Wasser dazu, wird es wieder blau: So weist man Wasser nach.|Nachweisreaktionen|Kupfersulfat
farbe kaliumpermanganat|Violett|Schon wenige Körnchen färben ein Glas Wasser kräftig violett. Es ist ein starkes Oxidationsmittel.|Redoxreaktion|Kaliumpermanganat
farbe iod/jod|Schwarzgrau, als Dampf violett|Erwärmt geht Iod direkt in violetten Dampf über. Mit Stärke wird es blauschwarz.|Stärkenachweis|Iod
was einstein @ent/@erf ?alles|Relativitätstheorie, E = mc² und mehr|1905 erklärte er in Bern auch den Fotoeffekt mit Lichtteilchen. Dafür bekam er den Nobelpreis von 1921, nicht für die Relativitätstheorie.|Albert Einstein
farbe chlorophyll/blattgruen|Grün|Es nimmt vor allem rotes und blaues Licht auf und wirft Grün eher zurück.|Chlorophyll
farbe schwefel|Gelb|Schwefel brennt mit blauer Flamme und bildet dabei stechend riechendes Schwefeldioxid.|Element|Schwefel
farbe =chlor/chlorgas|Gelbgrün|Der Name kommt vom griechischen Wort für hellgrün. Das Gas ist giftig.|Halogene|Chlor

warum meer/ozean/wasser blau|Wasser schluckt rotes Licht|Schon reines Wasser nimmt Rot stärker auf als Blau. Das übrige blaue Licht wird gestreut und kommt zurück. Dazu spiegelt sich der Himmel.|Licht|Meer
warum himmel/sonne/sonnenuntergang/abendhimmel/abendrot rot/abendrot/orange ?abend ?morgen ?sonnenuntergang|Weil das Licht einen langen Weg durch die Luft hat|Am Abend steht die Sonne tief. Auf dem langen Weg wird das blaue Licht zur Seite gestreut, übrig bleiben Gelb, Orange und Rot.|Himmel blau|Abendrot
schwer elektron ?masse|9.11 · 10⁻³¹ kg|Das ist rund 1836-mal leichter als ein Proton.|Proton|Elektron
schwer proton ?masse|1.67 · 10⁻²⁷ kg|Ein Neutron ist fast gleich schwer, ein Elektron rund 1836-mal leichter.|Proton
gross atom|Rund 10⁻¹⁰ m, also 0.1 Nanometer|Zehn Millionen Atome nebeneinander ergeben etwa 1 mm. Der Kern ist noch rund 20 000- bis 100 000-mal kleiner.|Atom
viel volt steckdose ?schweiz ?strom|230 Volt|Es ist Wechselspannung mit 50 Hertz. In den USA sind es 120 Volt und 60 Hertz.|Steckdose
hoch/gross luftdruck ?normal ?meer|Rund 1013 hPa auf Meereshöhe|Das entspricht etwa dem Gewicht von 1 kg auf jedem Quadratzentimeter. Auf 5500 m ist es noch die Hälfte.|Luftdruck
gross erdbeschleunigung/fallbeschleunigung/ortsfaktor|9.81 m/s²|Auf dem Mond sind es 1.62 m/s², auf dem Mars 3.7 m/s².|Freier Fall|Schwerefeld
schnellst =auto|Thrust SSC, 1228 km/h|Das Raketenauto durchbrach 1997 als erstes die Schallmauer am Boden.|Überschallknall|ThrustSSC
schnellst zug|Maglev in Japan, 603 km/h|Den Rekord fuhr 2015 ein Magnetschwebezug auf einer Teststrecke. Er schwebt, darum fehlt die Reibung der Räder.|Magnetismus|Magnetschwebebahn

wer/wann gluehbirn/gluehlamp/lampe/licht @erf ?elektrisch|Thomas Edison, 1879|Er brachte die erste alltagstaugliche Glühlampe heraus. Vor ihm hatten andere daran gearbeitet, etwa Joseph Swan in England.|Leuchtdiode|Glühlampe
wer/wann telefon @erf|Alexander Graham Bell, 1876|Er bekam das Patent. Philipp Reis hatte schon 1861 in Deutschland einen Apparat gezeigt, auch Antonio Meucci arbeitete daran.|Funkwellen|Telefon
wer/wann handy/smartphone/iphone @erf|Handy 1973, iPhone 2007|Martin Cooper von Motorola führte 1973 das erste Gespräch mit einem Handy. Steve Jobs zeigte 2007 das erste iPhone, mit dem sich der Touchscreen durchsetzte.|Touchscreen|Smartphone
wer/wann =auto/automobil @erf|Carl Benz, 1886|Sein Patent-Motorwagen hatte drei Räder und einen Benzinmotor. Die erste lange Fahrt machte 1888 seine Frau Bertha.|Wärmekraftmaschine|Automobil
wer/wann flugzeug @erf/=erste|Brüder Wright, 1903|Orville und Wilbur Wright gelang der erste gesteuerte Motorflug. Er dauerte 12 Sekunden. Otto Lilienthal war vorher schon gesegelt.|Flugzeug|Brüder Wright
wer/wann dampfmaschin @erf|Thomas Newcomen 1712, James Watt 1769|Newcomen baute die erste brauchbare. Watt machte sie viel sparsamer und damit zum Motor der Industrialisierung.|Industrielle Revolution|Dampfmaschine
wer/wann eisenbahn/lokomotiv/dampflok/=zug @erf|Richard Trevithick, 1804|Er baute die erste fahrende Dampflok. George Stephenson machte sie ab 1825 alltagstauglich. Die erste Bahn ganz in der Schweiz fuhr 1847 von Zürich nach Baden.|Industrielle Revolution|Geschichte der Eisenbahn
wer/wann velo/fahrrad @erf|Karl Drais, 1817|Seine Laufmaschine hatte noch keine Pedale. Die kamen erst in den 1860er-Jahren dazu.|Fahrrad fahren|Fahrrad
wer/wann computer @erf|Konrad Zuse, 1941|Seine Z3 war der erste funktionierende Computer, den man programmieren konnte. Die Idee hatte Charles Babbage schon im 19. Jahrhundert, Ada Lovelace schrieb dafür das erste Programm.|Computer Aufbau|Zuse Z3
wer/wann internet @erf|ARPANET 1969, Web 1989|Das Internet begann in den USA als Netz von vier Hochschulen. Das World Wide Web erfand Tim Berners-Lee am CERN bei Genf.|Internet
wer/wann =www/=web/webseite/website/world @erf ?wide ?web|Tim Berners-Lee, 1989|Er arbeitete am CERN bei Genf. Die erste Webseite ging 1991 für alle online.|Internet|World Wide Web
wer/wann radio @erf|Guglielmo Marconi, ab 1895|Er schickte Funksignale über immer grössere Strecken, 1901 über den Atlantik. Auch Nikola Tesla und Alexander Popow gehören dazu.|Funkwellen|Geschichte des Hörfunks
wer/wann fernseh/=tv @erf|Mehrere, in den 1920er-Jahren|John Logie Baird zeigte 1926 bewegte Bilder, Philo Farnsworth 1927 das erste vollelektronische System. Die Idee der Bildzerlegung hatte Paul Nipkow 1884.|Pixel|Geschichte des Fernsehens
wer/wann batterie @erf|Alessandro Volta, 1800|Er stapelte Zink und Kupfer mit nassen Tüchern dazwischen. Nach ihm heisst die Einheit Volt.|Batterie|Voltasche Säule
wer/wann dynamit @erf|Alfred Nobel, 1867|Mit dem Vermögen daraus stiftete er die Nobelpreise.|Exotherm|Dynamit
wer/wann penicillin/antibiotik @ent/@erf|Alexander Fleming, 1928|Schimmel hatte in einer vergessenen Schale die Bakterien getötet. Als Medikament gab es Penicillin erst in den 1940er-Jahren.|Antibiotikum|Penicilline
wer/wann impfung/impfstoff @ent/@erf ?erste|Edward Jenner, 1796|Er impfte einen Jungen mit harmlosen Kuhpocken gegen die echten Pocken. Das Wort Vakzine kommt vom lateinischen vacca, Kuh.|Impfung|Edward Jenner
wer/wann roentgen/roentgenstrahl/roentgenstrahlen/roentgenstrahlung @ent/@erf ?strahlen|Wilhelm Conrad Röntgen, 1895|Er durchleuchtete als Erstes die Hand seiner Frau. 1901 bekam er den ersten Nobelpreis für Physik.|Röntgenbild|Wilhelm Conrad Röntgen
wer/wann radioaktiv @ent/@erf|Henri Becquerel, 1896|Marie und Pierre Curie erforschten sie weiter und fanden 1898 Polonium und Radium. Alle drei bekamen 1903 den Nobelpreis.|Radioaktivität
wer/wann =dna/=dns/doppelhelix/erbgut @ent/@erf ?struktur|Friedrich Miescher 1869, Watson und Crick 1953|Der Basler Miescher fand die DNA als Stoff. Watson und Crick beschrieben 1953 die Doppelhelix, auch dank der Röntgenbilder von Rosalind Franklin.|DNA
wer/wann schwerkraft/gravitation @ent/@erf|Isaac Newton, 1687|Er beschrieb sie als Kraft zwischen allen Massen. Einstein erklärte sie 1915 als Krümmung der Raumzeit.|Gravitation
wer/wann elektron @ent|Joseph John Thomson, 1897|Er fand es bei Versuchen mit Kathodenstrahlen.|Proton|Elektron
wer/wann proton @ent|Ernest Rutherford, 1919|Er hatte 1911 schon den Atomkern entdeckt.|Rutherford|Proton
wer/wann neutron @ent|James Chadwick, 1932|Lange hatte es niemand bemerkt, weil es keine Ladung hat.|Proton|Neutron
wer/wann atomkern @ent|Ernest Rutherford, 1911|Er schoss Alphateilchen auf eine Goldfolie. Einzelne prallten zurück, also musste die Masse in einem winzigen Kern stecken.|Rutherford|Atomkern
wer/wann sauerstoff @ent|Carl Wilhelm Scheele und Joseph Priestley, um 1772|Beide fanden ihn unabhängig voneinander. Antoine Lavoisier erkannte, dass Verbrennung eine Reaktion mit Sauerstoff ist.|Verbrennung|Sauerstoff
wer/wann periodensystem @ent/@erf ?aufgestellt|Dmitri Mendelejew, 1869|Er liess Lücken für Elemente, die noch niemand kannte, und sagte ihre Eigenschaften richtig voraus. Lothar Meyer kam fast gleichzeitig auf dieselbe Ordnung.|Mendelejew
wer/wann relativitaet @ent/@erf/aufgestellt/stammt/begruend ?theorie|Albert Einstein, 1905 und 1915|1905 kam die spezielle Theorie, damals arbeitete er am Patentamt in Bern. 1915 folgte die allgemeine über die Gravitation.|Relativitätstheorie
wer/wann evolution @ent/@erf/aufgestellt/stammt/begruend ?theorie|Charles Darwin, 1859|Sein Buch heisst «Über die Entstehung der Arten». Alfred Russel Wallace kam unabhängig auf dieselbe Idee.|Evolution
wer/wann vererbung/vererbungslehre/genetik @ent/@erf/begruend ?regeln|Gregor Mendel, 1866|Der Mönch kreuzte Tausende Erbsenpflanzen. Erst um 1900 merkte man, wie wichtig seine Regeln sind.|Mendelsche Regeln
wer/wann zelle/zellen @ent|Robert Hooke, 1665|Er sah unter dem Mikroskop die leeren Zellwände von Kork und nannte sie cells, Kämmerchen.|Zelle|Robert Hooke
wer/wann bakteri @ent|Antoni van Leeuwenhoek, um 1676|Er schliff selber Linsen und sah als Erster die «kleinen Tierchen» in einem Wassertropfen. Dass sie krank machen können, zeigten später Pasteur und Koch.|Bakterien
wer/wann viren/virus @ent|Iwanowski 1892, Beijerinck 1898|Sie suchten den Erreger einer Krankheit des Tabaks. Er war so klein, dass er durch jeden Bakterienfilter ging.|Virus
wer/wann blutgruppe @ent|Karl Landsteiner, 1901|Vorher waren Bluttransfusionen oft tödlich. 1930 bekam er dafür den Nobelpreis.|Blutgruppe
wer/wann insulin @ent/@erf|Frederick Banting und Charles Best, 1921|Vorher war Diabetes Typ 1 ein Todesurteil. Heute stellen Bakterien das Hormon her.|Insulin
wer/wann mikroskop @erf|Um 1600 in den Niederlanden|Wer es zuerst baute, ist umstritten, oft nennt man Hans und Zacharias Janssen. Berühmt machten es Hooke und Leeuwenhoek.|Mikroskop
wer/wann fernrohr/teleskop @erf|Hans Lipperhey, 1608|Galileo Galilei baute es 1609 nach und richtete es auf den Himmel. So fand er die Monde des Jupiters.|Teleskop
wer/wann =null/zahl @erf ?zahl ?null|In Indien|Der Gelehrte Brahmagupta schrieb im 7. Jahrhundert Regeln auf, wie man mit null rechnet. Über die arabische Welt kam sie nach Europa.|Durch null teilen|Null
wer/wann papier @erf|In China, um 105|Als Erfinder gilt Cai Lun, ein Beamter am Kaiserhof. Nach Europa kam Papier erst rund 1000 Jahre später.|Buchdruck|Papier
wer/wann buchdruck/druckpress @erf|Johannes Gutenberg, um 1450|Er druckte in Mainz mit beweglichen Lettern aus Metall. In China und Korea gab es Vorläufer.|Buchdruck
wer/wann schiesspulver/schwarzpulver @erf|In China, im 9. Jahrhundert|Gelehrte suchten eigentlich ein Mittel für ein langes Leben.|Verbrennung|Schwarzpulver
wer/wann fotografie/foto/kamera/fotoapparat @erf ?erste|Nicéphore Niépce, um 1826|Das älteste erhaltene Foto musste stundenlang belichtet werden. Louis Daguerre machte das Verfahren 1839 bekannt.|Lochkamera|Geschichte und Entwicklung der Fotografie
wer/wann film/kino @erf ?erste|Brüder Lumière, 1895|Sie zeigten in Paris zum ersten Mal Filme vor zahlendem Publikum.|Pixel|Auguste und Louis Lumière
wer/wann klettverschluss @erf|Georges de Mestral, ab 1941|Der Westschweizer schaute sich die Kletten im Fell seines Hundes unter dem Mikroskop an.|Evolution|Klettverschluss
wer/wann milchschokolad/schokolade @erf|Daniel Peter, 1875|Er mischte in Vevey Schokolade mit Kondensmilch. Kakao tranken schon Maya und Azteken. Rodolphe Lindt machte sie 1879 zartschmelzend.|Azteken Maya Inka|Milchschokolade
wer/wann jeans @erf|Levi Strauss und Jacob Davis, 1873|Sie liessen Arbeitshosen mit Nieten aus Kupfer patentieren.|Fast Fashion|Jeans
wer/wann sudoku @erf|Howard Garns, 1979|Der Amerikaner nannte es Number Place. Den Namen Sudoku bekam es in den 1980er-Jahren in Japan.|Kombinatorik|Sudoku
wer/wann chatgpt/=gpt @erf ?veroeffentlicht|OpenAI, 2022|Das Sprachmodell wurde Ende November 2022 öffentlich. Dahinter steckt die Transformer-Technik, die Forschende von Google 2017 vorstellten.|Sprachmodell|ChatGPT
wer/wann fussball @erf|England, 19. Jahrhundert|1863 schrieb die Football Association in London die ersten einheitlichen Regeln.|Olympische Spiele|Fußball
wer/wann higgs/higgsteilchen @ent ?teilchen ?boson|CERN bei Genf, 2012|Peter Higgs und andere hatten es 1964 vorausgesagt.|Standardmodell der Teilchenphysik|Higgs-Boson
wer/wann =rad @erf|Um 3500 vor Christus|Wer es war, weiss niemand. Die ältesten Funde stammen aus Mesopotamien und Osteuropa. In Slowenien fand man ein über 5000 Jahre altes Holzrad.|Hebel|Rad
wer/wann australien @ent|Menschen vor über 50 000 Jahren|So lange leben die Aborigines dort. Der erste Europäer war 1606 der Niederländer Willem Janszoon, James Cook kam 1770.|Kontinente|Australien
wer amerika @ent|Christoph Kolumbus, 1492|Er suchte den Seeweg nach Indien. Dort lebten schon Millionen Menschen, und Wikinger waren rund 500 Jahre vor ihm da.|Kolumbus

wann/wer schweiz gegruendet/entstand/entstanden/gibt/alt ?eidgenossenschaft|1291 oder 1848|1291 schlossen Uri, Schwyz und Unterwalden ein Bündnis, das feiert man am 1. August. Den Bundesstaat mit Verfassung gibt es seit 1848.|Gründung der Eidgenossenschaft
wann/was/warum nationalfeiertag/bundesfeier/august ?schweiz ?gefeiert ?feiert ?feiern ?1 ?ersten ?wird|1. August, Bundesfeier|Er erinnert an den Bundesbrief von Anfang August 1291. Arbeitsfrei ist er in der ganzen Schweiz erst seit 1994.|Gründung der Eidgenossenschaft|Schweizer Bundesfeiertag
wann frau stimmrecht/waehlen/abstimmen/wahlrecht/frauenstimmrecht ?schweiz ?durften ?bekam ?bekamen|7. Februar 1971|Damals sagten die Schweizer Männer an der Urne Ja. Appenzell Innerrhoden folgte im Kanton erst 1990, auf Befehl des Bundesgerichts.|Frauenstimmrecht
erst bundesraetin|Elisabeth Kopp, 1984|Sie war bis 1989 im Amt. 2010 waren die Frauen im Bundesrat zum ersten Mal in der Mehrheit.|Bundesrat|Elisabeth Kopp
warum schweiz neutral|Zum Schutz und zum Zusammenhalt|1815 anerkannten die europäischen Mächte die Neutralität am Wiener Kongress. Sie schützte das kleine Land und verhinderte Streit zwischen den Landesteilen. Neutral heisst: keine Kriegspartei militärisch unterstützen.|Neutralität
seit/wann schweiz neutral|Seit 1815 anerkannt|Am Wiener Kongress garantierten die Grossmächte die Neutralität. Selber hielt sich die Eidgenossenschaft schon früher aus Kriegen heraus.|Neutralität
wann =rom gegruendet|753 vor Christus, sagt die Sage|Danach gründeten Romulus und Remus die Stadt. Funde zeigen, dass schon früher Menschen dort lebten. Merksatz: Sieben, fünf, drei, Rom schlüpft aus dem Ei.|Römisches Reich|Gründung Roms
erst kaiser =rom/roemisch ?roemer ?reich|Augustus, ab 27 vor Christus|Er war der Grossneffe und Adoptivsohn von Caesar. Der Monat August heisst nach ihm. Caesar selber war nie Kaiser.|Römisches Reich|Augustus
wann titanic ?gesunken ?sank ?unter|15. April 1912|Das Schiff rammte auf der ersten Fahrt einen Eisberg. Rund 1500 Menschen starben, auch weil es zu wenige Rettungsboote gab.|Auftrieb|Titanic (Schiff)
wann hiroshima/atombombe ?abgeworfen ?erste ?japan ?nagasaki|6. und 9. August 1945|Am 6. August traf die erste Bombe Hiroshima, am 9. August die zweite Nagasaki.|Hiroshima
wann euro eingefuehrt/=euro|1999 und 2002|Zuerst gab es ihn nur auf Konten, ab dem 1. Januar 2002 auch als Noten und Münzen.|Europäische Union|Euro
wann fukushima|11. März 2011|Ein Seebeben löste einen Tsunami aus, danach fiel die Kühlung aus, und es kam zu Kernschmelzen. Die Schweiz beschloss darauf, keine neuen Kernkraftwerke zu bauen.|Kernspaltung|Nuklearkatastrophe von Fukushima
wann gotthard ?tunnel ?basistunnel ?gebaut ?eroeffnet ?eroeffnung|1882, 1980 und 2016|1882 fuhr der erste Zug durch den Berg, 1980 kam der Strassentunnel dazu. Der Basistunnel von 2016 ist mit 57 km der längste Eisenbahntunnel der Welt.|NEAT|Gotthard-Basistunnel
laengst tunnel|Gotthard-Basistunnel, 57 km|Er ist der längste Eisenbahntunnel der Welt und seit 2016 in Betrieb.|NEAT|Gotthard-Basistunnel
wann pyramiden/pyramide gebaut/@erf|Um 2600 vor Christus|Damals entstanden die grossen Pyramiden von Gizeh. Die Cheops-Pyramide war fast 4000 Jahre lang das höchste Bauwerk der Welt.|Altes Ägypten|Pyramiden von Gizeh
wann dinosaurier ?ausgestorben ?starben ?gelebt ?lebten ?gab|Vor rund 230 bis 66 Millionen Jahren|Dann schlug ein Asteroid ein. Die Vögel sind ihre lebenden Nachfahren. Menschen gibt es erst seit rund 300 000 Jahren.|Aussterben der Dinosaurier
lang/seit/wann mensch gibt/lebt/=menschen ?schon ?erste ?ersten ?homo ?sapiens ?erde !blauwal !mond !all|Rund 300 000 Jahre|So alt sind die ältesten Funde von Homo sapiens, sie stammen aus Marokko. Die Gattung Mensch ist über zwei Millionen Jahre alt.|Menschwerdung
alt/jahre/jahren volljaehrig ?schweiz ?erwachsen|Mit 18 Jahren|Dann darfst du Verträge ohne die Eltern abschliessen und national abstimmen.|Handlungsfähigkeit|Volljährigkeit
viel bundesrat/bundesraete/bundesraetinnen/minister ?schweiz|Sieben|Jedes Mitglied leitet ein Departement. Wer gerade im Amt ist, steht auf admin.ch.|Bundesrat
viel kantone|26 Kantone|Als letzter kam 1979 der Jura dazu.|Kantone
viel tag jahr ?schaltjahr|365, im Schaltjahr 366|Genau braucht die Erde 365 Tage, 5 Stunden und 49 Minuten um die Sonne. Der zusätzliche 29. Februar gleicht das aus.|Schaltjahr
wer wann rotes/roten kreuz ?gegruendet|Henry Dunant, 1863|Nach der Schlacht von Solferino wollte der Genfer, dass Verwundete auf beiden Seiten Hilfe bekommen.|Rotes Kreuz
wer rotes/roten kreuz gegruendet|Henry Dunant, 1863|Nach der Schlacht von Solferino wollte der Genfer, dass Verwundete auf beiden Seiten Hilfe bekommen.|Rotes Kreuz
`.replace(/@erf/g, 'erfund/erfand/erfind/entwickel/gebaut/baute/erschien').replace(/@ent/g, 'entdeck/gefund/fand/nachgewies'));

// ---- Personen ---- Suchwörter|Name|von|bis|Wer|Begriff
const PEOPLE = lines(`
einstein ?albert|Albert Einstein|1879 in Ulm|1955 in Princeton|Physiker, bekannt für die Relativitätstheorie. Er studierte an der ETH Zürich und arbeitete in Bern am Patentamt.|Albert Einstein
newton ?isaac ?sir|Isaac Newton|1643 in England|1727 in London|Physiker und Mathematiker. Er fand die Gesetze der Bewegung und der Gravitation.|Isaac Newton
galilei/galileo ?galilei ?galileo|Galileo Galilei|1564 in Pisa|1642 bei Florenz|Physiker und Astronom. Er sah mit dem Fernrohr die Monde des Jupiters und verteidigte das heliozentrische Weltbild.|Galileo Galilei
kopernikus ?nikolaus|Nikolaus Kopernikus|1473 in Thorn|1543 in Frauenburg|Astronom. Er rückte die Sonne statt der Erde in die Mitte.|Heliozentrisches Weltbild
kepler ?johannes|Johannes Kepler|1571 in Weil der Stadt|1630 in Regensburg|Astronom. Er zeigte, dass die Planeten auf Ellipsen laufen.|Keplersche Gesetze
curie ?marie|Marie Curie|1867 in Warschau|1934 in Frankreich|Physikerin und Chemikerin. Sie bekam als einziger Mensch Nobelpreise in Physik und in Chemie.|Marie Curie
planck ?max|Max Planck|1858 in Kiel|1947 in Göttingen|Physiker, begründete im Jahr 1900 die Quantenphysik.|Quantenphysik
bohr ?niels|Niels Bohr|1885 in Kopenhagen|1962 in Kopenhagen|Physiker. In seinem Atommodell sitzen die Elektronen auf festen Bahnen.|Schalenmodell
heisenberg ?werner|Werner Heisenberg|1901 in Würzburg|1976 in München|Physiker, bekannt für die Unschärferelation.|Heisenbergsche Unschärferelation
schroedinger ?erwin|Erwin Schrödinger|1887 in Wien|1961 in Wien|Physiker. Von ihm stammen die Schrödingergleichung und das Gedankenexperiment mit der Katze.|Schrödingers Katze
hawking ?stephen|Stephen Hawking|1942 in Oxford|2018 in Cambridge|Physiker, erforschte Schwarze Löcher und lebte über 50 Jahre mit der Nervenkrankheit ALS.|Schwarzes Loch
tesla ?nikola|Nikola Tesla|1856 im heutigen Kroatien|1943 in New York|Erfinder. Er brachte den Wechselstrom voran.|Wechselstrom
faraday ?michael|Michael Faraday|1791 bei London|1867 bei London|Physiker und Chemiker. Er entdeckte die elektromagnetische Induktion.|Elektromagnetische Induktion
edison ?thomas|Thomas Edison|1847 in Ohio|1931 in New Jersey|Erfinder mit über 1000 Patenten, bekannt für die Glühlampe und den Phonographen.|Leuchtdiode
volta ?alessandro|Alessandro Volta|1745 in Como|1827 in Como|Physiker, baute 1800 die erste Batterie.|Batterie
darwin ?charles|Charles Darwin|1809 in Shrewsbury|1882 in Downe|Naturforscher. Er erklärte die Evolution durch natürliche Selektion.|Evolution
mendel ?gregor|Gregor Mendel|1822 in Schlesien|1884 in Brünn|Mönch und Naturforscher. Mit Erbsen fand er die Regeln der Vererbung.|Mendelsche Regeln
franklin rosalind|Rosalind Franklin|1920 in London|1958 in London|Chemikerin. Ihre Röntgenbilder zeigten den Weg zur Doppelhelix der DNA.|DNA
pasteur ?louis|Louis Pasteur|1822 in Dole|1895 bei Paris|Forscher. Er zeigte, dass Keime Krankheiten auslösen, entwickelte Impfstoffe und das Pasteurisieren.|Bakterien
koch robert|Robert Koch|1843 in Clausthal|1910 in Baden-Baden|Arzt. Er fand die Erreger von Tuberkulose und Cholera.|Bakterien
fleming ?alexander|Alexander Fleming|1881 in Schottland|1955 in London|Bakteriologe, entdeckte 1928 das Penicillin.|Antibiotikum
goodall ?jane|Jane Goodall|1934 in London|2025 in Los Angeles|Verhaltensforscherin. Sie beobachtete, dass Schimpansen Werkzeuge benutzen.|Menschwerdung
mendelejew ?dmitri|Dmitri Mendelejew|1834 in Tobolsk|1907 in Sankt Petersburg|Chemiker, ordnete 1869 die Elemente im Periodensystem.|Mendelejew
lavoisier ?antoine|Antoine Lavoisier|1743 in Paris|1794 in Paris|Chemiker. Er erklärte die Verbrennung und fand das Gesetz der Massenerhaltung. In der Revolution wurde er hingerichtet.|Massenerhaltung
nobel alfred|Alfred Nobel|1833 in Stockholm|1896 in Sanremo|Chemiker, erfand das Dynamit und stiftete die Nobelpreise.|Exotherm
rutherford ?ernest|Ernest Rutherford|1871 in Neuseeland|1937 in Cambridge|Physiker, entdeckte den Atomkern.|Rutherford
pythagoras|Pythagoras|um 570 v. Chr. auf Samos|nach 510 v. Chr. in Süditalien|Griechischer Philosoph. Der nach ihm benannte Satz war in Babylon schon viel früher bekannt.|Satz des Pythagoras
euklid|Euklid|um 300 v. Chr.|unbekannt|Griechischer Mathematiker in Alexandria. Sein Buch «Elemente» war über 2000 Jahre lang Schulbuch.|Beweis
archimedes|Archimedes|um 287 v. Chr. in Syrakus|212 v. Chr. in Syrakus|Mathematiker und Erfinder, bekannt für Auftrieb, Hebel und Pi.|Auftrieb
euler ?leonhard|Leonhard Euler|1707 in Basel|1783 in Sankt Petersburg|Einer der grössten Mathematiker, ein Basler. Von ihm stammen viele Schreibweisen wie f(x), und e trägt seinen Namen.|Eulersche Zahl
gauss ?carl ?friedrich|Carl Friedrich Gauss|1777 in Braunschweig|1855 in Göttingen|Mathematiker. Nach ihm heissen die Glockenkurve und ein Verfahren für Gleichungssysteme.|Normalverteilung
bernoulli ?jakob ?johann ?daniel|Familie Bernoulli|ab 1654 in Basel|bis ins 18. Jahrhundert|Die Basler Familie brachte acht bedeutende Mathematiker hervor. Jakob arbeitete zur Wahrscheinlichkeit, Daniel zur Strömung.|Bernoulli
noether ?emmy|Emmy Noether|1882 in Erlangen|1935 in Pennsylvania|Mathematikerin. Sie zeigte, dass hinter jedem Erhaltungssatz eine Symmetrie steckt.|Energie
turing ?alan|Alan Turing|1912 in London|1954 in Wilmslow|Mathematiker und Vater der Informatik. Er half, die Enigma zu knacken.|Alan Turing
lovelace ?ada|Ada Lovelace|1815 in London|1852 in London|Mathematikerin. Sie schrieb das erste Computerprogramm.|Ada Lovelace
zuse ?konrad|Konrad Zuse|1910 in Berlin|1995 in Hünfeld|Ingenieur, baute 1941 den ersten programmierbaren Computer. Eine Zeit lang stand seine Z4 an der ETH Zürich.|Computer Aufbau
hopper grace|Grace Hopper|1906 in New York|1992 in Virginia|Informatikerin. Sie entwickelte den ersten Compiler.|Compiler
goethe ?johann ?wolfgang|Johann Wolfgang von Goethe|1749 in Frankfurt|1832 in Weimar|Dichter. Bekannte Werke: Faust, Die Leiden des jungen Werthers und Der Erlkönig.|Weimarer Klassik
schiller ?friedrich|Friedrich Schiller|1759 in Marbach|1805 in Weimar|Dichter. Bekannte Werke: Wilhelm Tell, Die Räuber, Kabale und Liebe.|Weimarer Klassik
lessing ?gotthold ?ephraim|Gotthold Ephraim Lessing|1729 in Kamenz|1781 in Braunschweig|Dichter der Aufklärung. Bekannte Werke: Nathan der Weise, Emilia Galotti.|Aufklärung
kleist ?heinrich|Heinrich von Kleist|1777 in Frankfurt an der Oder|1811 bei Berlin|Dichter. Bekannte Werke: Der zerbrochne Krug, Michael Kohlhaas.|Novelle
buechner georg|Georg Büchner|1813 bei Darmstadt|1837 in Zürich|Dichter, wurde nur 23 Jahre alt. Bekannte Werke: Woyzeck, Dantons Tod, Lenz.|Drama
heine heinrich|Heinrich Heine|1797 in Düsseldorf|1856 in Paris|Dichter. Bekannte Werke: Deutschland. Ein Wintermärchen, Die Loreley.|Romantik
fontane ?theodor|Theodor Fontane|1819 in Neuruppin|1898 in Berlin|Schriftsteller des Realismus, bekannt für Effi Briest.|Realismus Literatur
keller gottfried|Gottfried Keller|1819 in Zürich|1890 in Zürich|Schweizer Schriftsteller. Bekannte Werke: Kleider machen Leute, Der grüne Heinrich.|Realismus Literatur
gotthelf ?jeremias|Jeremias Gotthelf|1797 in Murten|1854 in Lützelflüh|Schweizer Schriftsteller und Pfarrer, bekannt für Die schwarze Spinne.|Novelle
spyri ?johanna|Johanna Spyri|1827 in Hirzel|1901 in Zürich|Schweizer Schriftstellerin. Ihr Buch Heidi wurde in über 50 Sprachen übersetzt.|Johanna Spyri
kafka ?franz|Franz Kafka|1883 in Prag|1924 bei Wien|Schriftsteller. Bekannte Werke: Die Verwandlung, Der Prozess.|Expressionismus Literatur
mann thomas|Thomas Mann|1875 in Lübeck|1955 in Zürich|Schriftsteller mit Nobelpreis. Bekannte Werke: Buddenbrooks, Der Zauberberg.|Roman
hesse ?hermann|Hermann Hesse|1877 in Calw|1962 in Montagnola|Schriftsteller mit Nobelpreis, lebte im Tessin. Bekannte Werke: Unterm Rad, Siddhartha, Der Steppenwolf.|Roman
brecht ?bertolt|Bertolt Brecht|1898 in Augsburg|1956 in Berlin|Dramatiker, begründete das epische Theater. Bekannte Werke: Mutter Courage, Die Dreigroschenoper.|Episches Theater
duerrenmatt ?friedrich|Friedrich Dürrenmatt|1921 in Konolfingen|1990 in Neuenburg|Schweizer Dramatiker. Bekannte Werke: Der Besuch der alten Dame, Die Physiker.|Friedrich Dürrenmatt
frisch max|Max Frisch|1911 in Zürich|1991 in Zürich|Schweizer Schriftsteller und Architekt. Bekannte Werke: Andorra, Homo faber, Biedermann und die Brandstifter.|Max Frisch
shakespeare ?william|William Shakespeare|1564 in Stratford|1616 in Stratford|Englischer Dichter. Bekannte Werke: Romeo und Julia, Hamlet, Macbeth.|William Shakespeare
austen ?jane|Jane Austen|1775 in Steventon|1817 in Winchester|Englische Schriftstellerin, bekannt für Stolz und Vorurteil.|Roman
rowling ?joanne ?jk|J. K. Rowling|1965 bei Bristol||Britische Autorin der Harry-Potter-Bücher. Der erste Band erschien 1997.|Roman
homer|Homer|wohl im 8. Jahrhundert v. Chr.|unbekannt|Griechischer Dichter der Ilias und der Odyssee. Ob es ihn wirklich gab, ist umstritten.|Griechische Mythologie
sophokles|Sophokles|um 497 v. Chr. bei Athen|um 406 v. Chr. in Athen|Griechischer Dramatiker. Bekannte Werke: Antigone, König Ödipus.|Drama
rousseau ?jean ?jacques|Jean-Jacques Rousseau|1712 in Genf|1778 bei Paris|Philosoph der Aufklärung. Er schrieb, dass alle Macht vom Volk ausgeht.|Aufklärung
voltaire|Voltaire|1694 in Paris|1778 in Paris|Schriftsteller und Philosoph der Aufklärung, kämpfte für Toleranz und freie Meinung.|Aufklärung
montesquieu|Montesquieu|1689 bei Bordeaux|1755 in Paris|Philosoph. Von ihm stammt die Idee der Gewaltenteilung.|Gewaltenteilung
kant ?immanuel|Immanuel Kant|1724 in Königsberg|1804 in Königsberg|Philosoph der Aufklärung, bekannt für den kategorischen Imperativ.|Immanuel Kant
nietzsche ?friedrich|Friedrich Nietzsche|1844 in Röcken|1900 in Weimar|Philosoph, lehrte zehn Jahre lang in Basel.|Nietzsche
descartes ?rene|René Descartes|1596 in La Haye|1650 in Stockholm|Philosoph und Mathematiker: Ich denke, also bin ich.|Descartes
sokrates|Sokrates|um 469 v. Chr. in Athen|399 v. Chr. in Athen|Philosoph. Er lehrte durch Fragen und wurde zum Tod durch Gift verurteilt.|Sokrates
platon|Platon|um 428 v. Chr. in Athen|um 348 v. Chr. in Athen|Philosoph, Schüler von Sokrates, bekannt für das Höhlengleichnis.|Platon
aristoteles|Aristoteles|384 v. Chr. in Stageira|322 v. Chr. auf Euböa|Philosoph, Schüler von Platon und Lehrer von Alexander dem Grossen.|Aristoteles
freud ?sigmund|Sigmund Freud|1856 in Freiberg|1939 in London|Arzt aus Wien, begründete die Psychoanalyse.|Sigmund Freud
jung carl ?gustav|Carl Gustav Jung|1875 in Kesswil|1961 in Küsnacht|Schweizer Psychiater, begründete die analytische Psychologie.|Psychologie
piaget ?jean|Jean Piaget|1896 in Neuenburg|1980 in Genf|Schweizer Psychologe, erforschte, wie sich das Denken von Kindern entwickelt.|Entwicklungspsychologie
pestalozzi ?johann ?heinrich|Johann Heinrich Pestalozzi|1746 in Zürich|1827 in Brugg|Schweizer Pädagoge: Lernen mit Kopf, Herz und Hand.|Aufklärung
marx ?karl|Karl Marx|1818 in Trier|1883 in London|Philosoph und Ökonom, schrieb mit Engels das Kommunistische Manifest.|Karl Marx
luther martin !king|Martin Luther|1483 in Eisleben|1546 in Eisleben|Mönch und Reformator, übersetzte die Bibel ins Deutsche.|Reformation
zwingli ?huldrych ?ulrich|Huldrych Zwingli|1484 in Wildhaus|1531 bei Kappel|Reformator in Zürich.|Reformation
calvin ?johannes ?jean|Johannes Calvin|1509 in Noyon|1564 in Genf|Reformator in Genf.|Reformation
niklaus/bruder fluee/klaus/niklaus ?von ?bruder|Niklaus von Flüe|1417 in Flüeli|1487 im Ranft|Einsiedler. Sein Rat half 1481, einen Streit zwischen den Kantonen zu schlichten.|Gründung der Eidgenossenschaft
dufour ?guillaume ?henri ?general|Guillaume-Henri Dufour|1787 in Konstanz|1875 in Genf|General im Sonderbundskrieg, Ingenieur und Mitgründer des Roten Kreuzes. Die Dufourspitze heisst nach ihm.|Sonderbundskrieg
dunant ?henry ?henri|Henry Dunant|1828 in Genf|1910 in Heiden|Gründer des Roten Kreuzes. 1901 bekam er den ersten Friedensnobelpreis.|Rotes Kreuz
guisan ?henri ?general|Henri Guisan|1874 in Mézières|1960 in Pully|General der Schweizer Armee im Zweiten Weltkrieg, bekannt für das Réduit.|Schweiz im Zweiten Weltkrieg
escher alfred|Alfred Escher|1819 in Zürich|1882 in Zürich|Politiker und Unternehmer, trieb die Gotthardbahn, die ETH und die Kreditanstalt voran.|Industrielle Revolution
kleopatra ?cleopatra|Kleopatra|69 v. Chr. in Alexandria|30 v. Chr. in Alexandria|Letzte Königin des ägyptischen Ptolemäerreichs, verbündet mit Caesar und Marcus Antonius.|Altes Ägypten
caesar/caesars ?julius ?gaius|Gaius Julius Caesar|100 v. Chr. in Rom|44 v. Chr. in Rom|Feldherr und Diktator, wurde an den Iden des März ermordet.|Gaius Julius Caesar
augustus !monat|Augustus|63 v. Chr. in Rom|14 n. Chr. in Nola|Erster römischer Kaiser.|Römisches Reich
kolumbus ?christoph|Christoph Kolumbus|um 1451 in Genua|1506 in Valladolid|Seefahrer, erreichte 1492 Amerika.|Kolumbus
napoleon ?bonaparte|Napoleon Bonaparte|1769 auf Korsika|1821 auf St. Helena|Feldherr und Kaiser der Franzosen.|Napoleon
ludwig xiv/14/sonnenkoenig|Ludwig XIV.|1638 bei Paris|1715 in Versailles|König von Frankreich, der Sonnenkönig. Er regierte 72 Jahre.|Absolutismus
marie antoinette|Marie Antoinette|1755 in Wien|1793 in Paris|Königin von Frankreich, wurde in der Revolution hingerichtet.|Französische Revolution
bismarck ?otto|Otto von Bismarck|1815 in Schönhausen|1898 in Friedrichsruh|Politiker, erster Kanzler des Deutschen Reichs.|Nationalismus
lenin ?wladimir|Wladimir Lenin|1870 in Simbirsk|1924 bei Moskau|Anführer der russischen Oktoberrevolution. Vorher lebte er in Zürich im Exil.|Russische Revolution
stalin ?josef|Josef Stalin|1878 in Gori|1953 bei Moskau|Diktator der Sowjetunion.|Stalin
hitler ?adolf|Adolf Hitler|1889 in Braunau|1945 in Berlin|Diktator des nationalsozialistischen Deutschlands, verantwortlich für den Holocaust und den Zweiten Weltkrieg.|Nationalsozialismus
churchill ?winston|Winston Churchill|1874 in Blenheim|1965 in London|Britischer Premierminister im Zweiten Weltkrieg.|Zweiter Weltkrieg
kennedy ?john|John F. Kennedy|1917 in Brookline|1963 in Dallas|Präsident der USA in der Kubakrise, wurde ermordet.|Kubakrise
frank anne|Anne Frank|1929 in Frankfurt|1945 im Lager Bergen-Belsen|Jüdisches Mädchen, bekannt durch ihr Tagebuch aus dem Versteck in Amsterdam.|Holocaust
scholl sophie|Sophie Scholl|1921 in Forchtenberg|1943 in München|Studentin im Widerstand der Weissen Rose, wurde mit 21 Jahren hingerichtet.|Nationalsozialismus
gandhi ?mahatma|Mahatma Gandhi|1869 in Porbandar|1948 in Delhi|Er führte Indien gewaltlos in die Unabhängigkeit.|Mahatma Gandhi
king luther ?martin|Martin Luther King|1929 in Atlanta|1968 in Memphis|Pfarrer und Bürgerrechtler: I have a dream.|Bürgerrechtsbewegung
parks rosa|Rosa Parks|1913 in Tuskegee|2005 in Detroit|Sie blieb 1955 im Bus sitzen und löste damit den Boykott von Montgomery aus.|Bürgerrechtsbewegung
mandela ?nelson|Nelson Mandela|1918 in Mvezo|2013 in Johannesburg|Er sass 27 Jahre in Haft und wurde der erste schwarze Präsident Südafrikas.|Apartheid
vinci/leonardo ?leonardo ?da|Leonardo da Vinci|1452 in Vinci|1519 in Amboise|Maler, Erfinder und Forscher der Renaissance.|Mona Lisa
michelangelo|Michelangelo|1475 in Caprese|1564 in Rom|Maler und Bildhauer: David, Decke der Sixtinischen Kapelle.|Renaissance
rembrandt|Rembrandt|1606 in Leiden|1669 in Amsterdam|Niederländischer Maler, Meister von Licht und Schatten: Die Nachtwache.|Kunstepochen
monet ?claude|Claude Monet|1840 in Paris|1926 in Giverny|Maler des Impressionismus, bekannt für die Seerosen.|Impressionismus
gogh ?vincent ?van|Vincent van Gogh|1853 in Zundert|1890 bei Paris|Maler: Sternennacht, Sonnenblumen.|Vincent van Gogh
picasso ?pablo|Pablo Picasso|1881 in Málaga|1973 in Mougins|Maler, Mitbegründer des Kubismus.|Kubismus
kahlo ?frida|Frida Kahlo|1907 in Mexiko-Stadt|1954 in Mexiko-Stadt|Malerin, bekannt für ihre Selbstporträts.|Surrealismus
dali ?salvador|Salvador Dalí|1904 in Figueres|1989 in Figueres|Maler des Surrealismus, bekannt für die zerfliessenden Uhren.|Surrealismus
warhol ?andy|Andy Warhol|1928 in Pittsburgh|1987 in New York|Künstler der Pop Art: Suppendosen, Marilyn.|Pop Art
klee paul|Paul Klee|1879 bei Bern|1940 bei Locarno|Maler und Lehrer am Bauhaus, in Bern gibt es ein Museum für ihn.|Schweizer Kunst
giacometti ?alberto|Alberto Giacometti|1901 im Bergell|1966 in Chur|Bildhauer, bekannt für seine dünnen Figuren.|Schweizer Kunst
tinguely ?jean|Jean Tinguely|1925 in Freiburg|1991 in Bern|Künstler, baute Maschinen, die sich bewegen und klappern.|Schweizer Kunst
chanel ?coco|Coco Chanel|1883 in Saumur|1971 in Paris|Modeschöpferin, bekannt für das kleine Schwarze und Chanel No. 5.|Coco Chanel
bach ?johann ?sebastian|Johann Sebastian Bach|1685 in Eisenach|1750 in Leipzig|Komponist des Barock.|Johann Sebastian Bach
mozart ?wolfgang ?amadeus|Wolfgang Amadeus Mozart|1756 in Salzburg|1791 in Wien|Komponist der Klassik, schrieb über 600 Werke.|Mozart
beethoven ?ludwig|Ludwig van Beethoven|1770 in Bonn|1827 in Wien|Komponist, schrieb seine neunte Sinfonie fast taub.|Beethoven
vivaldi ?antonio|Antonio Vivaldi|1678 in Venedig|1741 in Wien|Komponist des Barock: Die vier Jahreszeiten.|Musikepochen
chopin ?frederic|Frédéric Chopin|1810 bei Warschau|1849 in Paris|Komponist der Romantik, schrieb fast nur für Klavier.|Musikepochen
tschaikowski ?pjotr|Pjotr Tschaikowski|1840 in Wotkinsk|1893 in Sankt Petersburg|Komponist: Schwanensee, Der Nussknacker.|Musikepochen
federer ?roger|Roger Federer|1981 in Basel||Schweizer Tennisspieler mit 20 Grand-Slam-Titeln. Er war 310 Wochen lang die Nummer 1 und trat 2022 zurück.|Schweiz
swift taylor|Taylor Swift|1989 in Pennsylvania||US-Sängerin und Songwriterin. Ihre Eras Tour von 2023 und 2024 war die erste, die über eine Milliarde Dollar einnahm.|Musikepochen
thunberg ?greta|Greta Thunberg|2003 in Stockholm||Schwedische Klimaaktivistin. Ihr Schulstreik von 2018 wurde zur Bewegung Fridays for Future.|Klimawandel
tell wilhelm|Wilhelm Tell||| Sagenfigur aus der Innerschweiz, die einen Apfel vom Kopf ihres Sohnes schoss. Belegt ist sie nicht. Schiller machte sie 1804 mit seinem Drama berühmt.|Gründung der Eidgenossenschaft
`);

// ---- Werke ---- Suchwörter|Titel|Verfasser|Jahr|Was es ist|Begriff
const WORKS = lines(`
faust|Faust|Johann Wolfgang von Goethe|1808|Drama. Der Gelehrte Faust wettet mit dem Teufel Mephisto. Der zweite Teil erschien 1832.|Weimarer Klassik
werther/werthers ?leiden ?jungen|Die Leiden des jungen Werthers|Johann Wolfgang von Goethe|1774|Briefroman über eine unglückliche Liebe.|Sturm und Drang
erlkoenig|Der Erlkönig|Johann Wolfgang von Goethe|1782|Ballade über einen Vater, der mit seinem kranken Kind durch die Nacht reitet.|Ballade
zauberlehrling|Der Zauberlehrling|Johann Wolfgang von Goethe|1797|Ballade über einen Lehrling, der die Geister nicht mehr loswird.|Ballade
tell wilhelm|Wilhelm Tell|Friedrich Schiller|1804|Drama über den Kampf der Urkantone gegen den Vogt Gessler.|Weimarer Klassik
raeuber|Die Räuber|Friedrich Schiller|1781|Drama über zwei verfeindete Brüder.|Sturm und Drang
kabale ?liebe|Kabale und Liebe|Friedrich Schiller|1784|Bürgerliches Trauerspiel über eine Liebe über Standesgrenzen.|Sturm und Drang
buergschaft|Die Bürgschaft|Friedrich Schiller|1798|Ballade über Treue und Freundschaft.|Ballade
nathan ?weise|Nathan der Weise|Gotthold Ephraim Lessing|1779|Drama über Toleranz zwischen den Religionen, mit der Ringparabel.|Aufklärung
emilia galotti|Emilia Galotti|Gotthold Ephraim Lessing|1772|Bürgerliches Trauerspiel gegen die Willkür der Fürsten.|Aufklärung
romeo ?julia|Romeo und Julia|William Shakespeare|um 1595|Tragödie über zwei Liebende aus verfeindeten Familien in Verona.|William Shakespeare
hamlet|Hamlet|William Shakespeare|um 1600|Tragödie mit dem Satz: Sein oder Nichtsein, das ist hier die Frage.|William Shakespeare
macbeth|Macbeth|William Shakespeare|um 1606|Tragödie über Ehrgeiz und Schuld in Schottland.|William Shakespeare
sommernachtstraum|Ein Sommernachtstraum|William Shakespeare|um 1595|Komödie über Liebe und Verwechslung im Zauberwald.|William Shakespeare
besuch alten dame|Der Besuch der alten Dame|Friedrich Dürrenmatt|1956|Tragische Komödie über Rache und Käuflichkeit.|Friedrich Dürrenmatt
=physiker|Die Physiker|Friedrich Dürrenmatt|1962|Komödie über die Verantwortung der Wissenschaft.|Friedrich Dürrenmatt
richter henker|Der Richter und sein Henker|Friedrich Dürrenmatt|1950|Kriminalroman mit Kommissär Bärlach.|Friedrich Dürrenmatt
homo faber|Homo faber|Max Frisch|1957|Roman über einen Techniker, der an Zufall und Schicksal nicht glaubt.|Max Frisch
=andorra|Andorra|Max Frisch|1961|Drama über Vorurteile.|Max Frisch
biedermann ?brandstifter|Biedermann und die Brandstifter|Max Frisch|1958|Drama über einen, der die Gefahr nicht sehen will.|Max Frisch
heidi|Heidi|Johanna Spyri|1880|Roman über ein Mädchen in den Bündner Alpen.|Johanna Spyri
verwandlung|Die Verwandlung|Franz Kafka|1915|Erzählung: Gregor Samsa wacht als Ungeziefer auf.|Expressionismus Literatur
prozess|Der Prozess|Franz Kafka|1925|Roman über Josef K., der verhaftet wird und nie erfährt, warum.|Expressionismus Literatur
woyzeck|Woyzeck|Georg Büchner|1837 entstanden|Drama über einen armen Soldaten, blieb ein Fragment.|Drama
effi briest|Effi Briest|Theodor Fontane|1895|Roman über eine junge Frau, die an den Regeln der Gesellschaft zerbricht.|Realismus Literatur
sandmann|Der Sandmann|E. T. A. Hoffmann|1816|Unheimliche Erzählung der Schwarzen Romantik.|Romantik
taugenichts|Aus dem Leben eines Taugenichts|Joseph von Eichendorff|1826|Novelle der Romantik.|Romantik
kleider machen leute|Kleider machen Leute|Gottfried Keller|1874|Novelle über einen Schneider, den alle für einen Grafen halten.|Novelle
schwarze spinne|Die schwarze Spinne|Jeremias Gotthelf|1842|Novelle aus dem Emmental über einen Pakt mit dem Teufel.|Novelle
schimmelreiter|Der Schimmelreiter|Theodor Storm|1888|Novelle über einen Deichgrafen an der Nordsee.|Novelle
buddenbrooks|Buddenbrooks|Thomas Mann|1901|Roman über den Niedergang einer Kaufmannsfamilie.|Roman
steppenwolf|Der Steppenwolf|Hermann Hesse|1927|Roman über einen zerrissenen Einzelgänger.|Roman
siddhartha|Siddhartha|Hermann Hesse|1922|Erzählung über die Suche nach dem eigenen Weg in Indien.|Buddhismus
unterm =rad|Unterm Rad|Hermann Hesse|um 1905|Erzählung über einen begabten Schüler, der am Druck zerbricht.|Roman
schachnovelle|Schachnovelle|Stefan Zweig|1942|Novelle über einen Mann, den das Schachspiel in der Haft rettet.|Novelle
mutter courage|Mutter Courage und ihre Kinder|Bertolt Brecht|1941|Drama gegen den Krieg.|Episches Theater
dreigroschenoper|Die Dreigroschenoper|Bertolt Brecht|1928|Theaterstück mit Musik von Kurt Weill.|Episches Theater
westen ?neues ?nichts|Im Westen nichts Neues|Erich Maria Remarque|1929|Roman über junge Soldaten im Ersten Weltkrieg.|Erster Weltkrieg
vorleser|Der Vorleser|Bernhard Schlink|1995|Roman über Liebe und Schuld nach dem Holocaust.|Holocaust
parfum|Das Parfum|Patrick Süskind|1985|Roman über einen Mörder mit einem besonderen Geruchssinn.|Roman
tschick|Tschick|Wolfgang Herrndorf|2010|Jugendroman über zwei Jungen und ein geklautes Auto.|Roman
momo|Momo|Michael Ende|1973|Märchenroman über die Zeitdiebe.|Roman
unendliche geschichte|Die unendliche Geschichte|Michael Ende|1979|Fantasyroman über Bastian und das Land Phantásien.|Roman
1984|1984|George Orwell|1949|Roman über einen Überwachungsstaat: Big Brother is watching you.|Datenschutz
farm ?tiere/animal ?tiere|Farm der Tiere|George Orwell|1945|Fabel über eine Revolution, die in einer Diktatur endet.|Fabel
schoene neue =welt|Schöne neue Welt|Aldous Huxley|1932|Roman über eine glückliche Welt ohne Freiheit.|Roman
prinz ?kleine|Der kleine Prinz|Antoine de Saint-Exupéry|1943|Erzählung mit dem Satz: Man sieht nur mit dem Herzen gut.|Fabel
harry potter|Harry Potter|J. K. Rowling|1997|Fantasyreihe in sieben Bänden, der letzte erschien 2007.|Roman
herr ringe|Der Herr der Ringe|J. R. R. Tolkien|1954|Fantasyroman in drei Teilen.|Roman
odyssee|Odyssee|Homer|wohl im 8. Jahrhundert v. Chr.|Epos über die zehnjährige Heimfahrt des Odysseus.|Griechische Mythologie
ilias|Ilias|Homer|wohl im 8. Jahrhundert v. Chr.|Epos über den Kampf um Troja.|Griechische Mythologie
antigone|Antigone|Sophokles|um 442 v. Chr.|Tragödie: Gilt das Gesetz oder das Gewissen?|Drama
oedipus ?koenig|König Ödipus|Sophokles|um 429 v. Chr.|Tragödie über einen, der seinem Schicksal nicht entkommt.|Drama
stolz ?vorurteil/pride ?prejudice|Stolz und Vorurteil|Jane Austen|1813|Roman über Elizabeth Bennet und Mr Darcy.|Roman
frankenstein|Frankenstein|Mary Shelley|1818|Roman über einen Forscher und sein Geschöpf. Die Idee entstand 1816 am Genfersee.|Roman
dracula|Dracula|Bram Stoker|1897|Schauerroman über den Vampirgrafen.|Roman
etranger/fremde|Der Fremde (L’Étranger)|Albert Camus|1942|Roman über einen Mann, dem alles gleichgültig scheint.|Existenzialismus
miserables/elenden|Les Misérables|Victor Hugo|1862|Roman über Armut und Gerechtigkeit in Frankreich.|Roman
gatsby|The Great Gatsby|F. Scott Fitzgerald|1925|Roman über Reichtum und Träume im New York der 1920er-Jahre.|Roman
mockingbird/nachtigall|To Kill a Mockingbird|Harper Lee|1960|Roman über Rassismus im Süden der USA.|Bürgerrechtsbewegung
lord flies/=fliegen|Lord of the Flies|William Golding|1954|Roman über Kinder, die allein auf einer Insel stranden.|Roman
kapital|Das Kapital|Karl Marx|1867|Hauptwerk über die Wirtschaft im Kapitalismus.|Karl Marx
mona ?lisa|Mona Lisa|Leonardo da Vinci|ab 1503|Gemälde, hängt im Louvre in Paris.|Mona Lisa
abendmahl|Das letzte Abendmahl|Leonardo da Vinci|um 1497|Wandbild in Mailand.|Renaissance
sternennacht|Sternennacht|Vincent van Gogh|1889|Gemälde, hängt in New York.|Vincent van Gogh
sonnenblumen|Sonnenblumen|Vincent van Gogh|1888|Mehrere Gemälde aus Arles.|Vincent van Gogh
=schrei|Der Schrei|Edvard Munch|1893|Gemälde über Angst, ein Vorläufer des Expressionismus.|Expressionismus Kunst
guernica|Guernica|Pablo Picasso|1937|Gemälde gegen den Krieg, nach der Bombardierung einer baskischen Stadt.|Kubismus
seerosen|Seerosen|Claude Monet|ab 1897|Rund 250 Gemälde seines Gartens.|Impressionismus
=kuss|Der Kuss|Gustav Klimt|1908|Gemälde des Wiener Jugendstils mit viel Blattgold.|Kunstepochen
perlenohr/perlenohrgehaenge/perlenohrring ?maedchen|Das Mädchen mit dem Perlenohrgehänge|Jan Vermeer|um 1665|Gemälde, hängt in Den Haag.|Kunstepochen
geburt venus|Die Geburt der Venus|Sandro Botticelli|um 1485|Gemälde der Renaissance, hängt in Florenz.|Renaissance
denker|Der Denker|Auguste Rodin|1882 entworfen|Skulptur aus Bronze.|Kunstepochen
sixtinisch ?kapelle ?decke|Decke der Sixtinischen Kapelle|Michelangelo|1512 fertig|Deckenbilder im Vatikan mit der Erschaffung Adams.|Renaissance
zauberfloete|Die Zauberflöte|Wolfgang Amadeus Mozart|1791|Oper mit Papageno und der Königin der Nacht.|Mozart
vier jahreszeiten|Die vier Jahreszeiten|Antonio Vivaldi|1725|Vier Violinkonzerte des Barock.|Musikepochen
elise ?fuer|Für Elise|Ludwig van Beethoven|1810|Klavierstück.|Beethoven
ode ?freude/neunte ?sinfonie|Neunte Sinfonie mit der Ode an die Freude|Ludwig van Beethoven|1824|Der Text ist von Schiller. Die Melodie ist die Hymne der EU.|Beethoven
schwanensee|Schwanensee|Pjotr Tschaikowski|1877|Ballett.|Musikepochen
nussknacker|Der Nussknacker|Pjotr Tschaikowski|1892|Ballett, das oft an Weihnachten läuft.|Musikepochen
=carmen|Carmen|Georges Bizet|1875|Oper aus Sevilla.|Musikepochen
bolero|Boléro|Maurice Ravel|1928|Orchesterstück, bei dem derselbe Rhythmus immer lauter wird.|Takt
welle|Die Welle|Morton Rhue|1981|Roman über ein Schulexperiment, das ausser Kontrolle gerät. Er beruht auf einem wahren Fall in Kalifornien.|Nationalsozialismus
tagebuch ?anne ?frank|Tagebuch der Anne Frank|Anne Frank|1947|Aufzeichnungen aus dem Versteck in Amsterdam. Ihr Vater gab sie nach dem Krieg heraus.|Holocaust
glocke ?lied|Das Lied von der Glocke|Friedrich Schiller|1799|Langes Gedicht über das Giessen einer Glocke und das Leben.|Weimarer Klassik
=star =wars/krieg|Star Wars|George Lucas|1977|Filmreihe über Jedi, Sith und die Macht.|Roman
landeshymne/nationalhymne/schweizerpsalm ?schweiz ?schweizer|Schweizerpsalm|Alberik Zwyssig|1841|Der Text ist von Leonhard Widmer. Offizielle Landeshymne ist das Lied seit 1981.|Schweiz
`);

// ---- Stoffe ---- Name;andere Namen|Wert
const list = t => t.trim().split('\n').map(l => { const [n, v, extra = ''] = l.split('|'); return { names: n.split(';'), v, extra }; });
const MELT = list(`
Eisen|1538 °C
Gold|1064 °C
Silber|962 °C
Kupfer|1085 °C
Aluminium|660 °C
Blei|327 °C
Zinn|232 °C
Zink|420 °C
Platin|1768 °C
Titan|1668 °C
Wolfram|3422 °C
Quecksilber|−39 °C
Gallium|30 °C
Natrium|98 °C
Silicium;Silizium|1414 °C
Schwefel|115 °C
Eis;Wasser|0 °C|Bei Normaldruck. Salz senkt den Wert, darum streut man im Winter.
Salzwasser;Meerwasser|rund −2 °C|Die Salzteilchen stören das Bilden der Eiskristalle. Darum gefriert es erst unter null.
Kochsalz;Salz;Natriumchlorid|801 °C
Zucker;Saccharose;Haushaltszucker|rund 185 °C|Er zersetzt sich dabei und wird zu Karamell.
Schokolade|rund 34 °C|Darum schmilzt sie im Mund.
Stahl|rund 1500 °C|Der genaue Wert hängt von der Mischung ab.
Glas;Fensterglas|ab rund 1000 °C zähflüssig|Glas hat keinen festen Schmelzpunkt, es wird allmählich weich.`);
const BOIL = list(`
Wasser|100 °C|Bei Normaldruck. In den Bergen ist es weniger, auf 2000 m etwa 93 °C.
Alkohol;Ethanol|78 °C|Darum lässt er sich beim Destillieren von Wasser trennen.
Stickstoff|−196 °C
Sauerstoff|−183 °C
Helium|−269 °C|Tiefer liegt kein anderer Siedepunkt.
Wasserstoff|−253 °C
Methan|−162 °C
Propan|−42 °C
Butan|−1 °C
Ammoniak|−33 °C
Aceton|56 °C
Methanol|65 °C
Quecksilber|357 °C
Eisen|rund 2860 °C
Gold|rund 2860 °C`);
const DENSE = list(`
Gold|19.3 g/cm³
Silber|10.5 g/cm³
Kupfer|8.96 g/cm³
Eisen|7.87 g/cm³
Stahl|rund 7.85 g/cm³
Aluminium|2.70 g/cm³
Blei|11.3 g/cm³
Platin|21.5 g/cm³
Titan|4.5 g/cm³
Zink|7.14 g/cm³
Zinn|7.3 g/cm³
Quecksilber|13.5 g/cm³|Darum schwimmt sogar Eisen darauf.
Wasser|1.00 g/cm³|Das sind 1000 kg/m³. Am dichtesten ist Wasser bei 4 °C.
Meerwasser;Salzwasser|rund 1.03 g/cm³|Das gelöste Salz macht es schwerer. Darum trägt es dich besser.
Eis|0.92 g/cm³|Weniger als Wasser, darum schwimmt Eis.
Öl;Speiseöl;Olivenöl|rund 0.92 g/cm³|Weniger als Wasser, darum schwimmt Öl oben.
Alkohol;Ethanol|0.79 g/cm³
Benzin|rund 0.75 g/cm³
Luft|rund 1.2 kg/m³|Bei 20 °C auf Meereshöhe. Das ist rund 800-mal weniger als Wasser.
Helium|rund 0.17 kg/m³|Viel weniger als Luft, darum steigen Ballone.
Kohlenstoffdioxid;Kohlendioxid;CO2|rund 1.8 kg/m³|Mehr als Luft, darum sammelt es sich am Boden.
Glas|rund 2.5 g/cm³
Beton|rund 2.4 g/cm³
Holz;Fichtenholz|rund 0.5 bis 0.8 g/cm³|Weniger als Wasser, darum schwimmt es.
Kork|rund 0.2 g/cm³
Diamant|3.5 g/cm³
Honig|rund 1.4 g/cm³
Milch|rund 1.03 g/cm³`);
const ACID = list(`
Magensaft;Magensäure;Magen|1 bis 2
Batteriesäure|unter 1
Zitronensaft;Zitrone|rund 2.5
Cola;Coca Cola|rund 2.5
Essig|2.5 bis 3
Wein|rund 3.5
Orangensaft;Orange|3.5 bis 4
Apfelsaft;Apfel|rund 3.5
Joghurt|4 bis 4.5
Tomate;Tomatensaft|rund 4.5
Mineralwasser|5 bis 6
Kaffee|rund 5
Haut|rund 5|Der leichte Säureschutz hält Keime fern. Darum sind milde Waschmittel besser als Seife.
Regen;Regenwasser|rund 5.6|Er löst CO₂ aus der Luft. Darunter spricht man von saurem Regen.
Milch|6.5 bis 6.7
Speichel|6.5 bis 7.5
Wasser;reines Wasser|7|Das gilt bei 25 °C und ist neutral.
Blut|7.35 bis 7.45|Schon kleine Abweichungen sind gefährlich. Puffer halten den Wert konstant.
Meerwasser;Meer|rund 8.1|Er sinkt, weil das Meer CO₂ aus der Luft aufnimmt.
Natron;Natronlösung|rund 8.5
Seife;Seifenlauge|9 bis 10
Ammoniak|11 bis 12
Bleichmittel;Javelwasser|12 bis 13
Natronlauge|13 bis 14|Er hängt von der Konzentration ab. 1 mol/l ergibt 14.
Abflussreiniger|rund 14
Salzsäure|0 bis 1|Er hängt von der Konzentration ab. 1 mol/l ergibt 0.
Champagner;Prosecco;Bier|3 bis 4.5`);

const HIGH = list(`
Matterhorn|4478 m|Edward Whymper stand 1865 mit seiner Gruppe zuerst oben. Vier von sieben verunglückten beim Abstieg.
Dufourspitze|4634 m|Sie ist der höchste Punkt der Schweiz und gehört zum Monte Rosa.
Monte Rosa|4634 m|So hoch ist der höchste Gipfel, die Dufourspitze.
Mont Blanc|rund 4806 m|Die Höhe schwankt, weil oben Eis und Schnee liegen.
Zugspitze|2962 m|Sie ist der höchste Berg Deutschlands.
Grossglockner|3798 m|Er ist der höchste Berg Österreichs.
Eiger|3967 m|Berühmt ist seine Nordwand, zum ersten Mal durchstiegen 1938.
Mönch|rund 4110 m
Jungfrau|4158 m|Das Jungfraujoch daneben liegt auf 3463 m und hat den höchsten Bahnhof Europas.
Säntis|2502 m|Er ist der höchste Berg im Alpstein.
Pilatus|2128 m|Der höchste Gipfel heisst Tomlishorn.
Rigi|1798 m
Titlis|3238 m
Piz Bernina|4049 m|Er ist der einzige Viertausender der Ostalpen.
Uetliberg|870 m
Kilimandscharo;Kilimanjaro|5895 m|Er ist der höchste Berg Afrikas.
Aconcagua|6961 m|Er ist der höchste Berg ausserhalb Asiens.
Denali|6190 m|Er ist der höchste Berg Nordamerikas.
K2|8611 m|Er ist der zweithöchste Berg der Erde.
Vesuv|1281 m|Sein Ausbruch im Jahr 79 begrub Pompeji.
Ätna|rund 3400 m|Er ist der höchste aktive Vulkan Europas. Die Höhe ändert sich mit jedem Ausbruch.
Fuji;Fujiyama|3776 m|Er ist der höchste Berg Japans.`);

// ---- Planeten ---- Abstand zur Sonne in Mio. km, Durchmesser, Umlauf, Drehung, Monde, Temperatur, Fallbeschleunigung
const PLANETS = lines(`
Merkur|57.9|4879|88 Tage|59 Tage|keinen Mond|am Tag bis 430 °C, in der Nacht bis −180 °C|3.7|Merkur
Venus|108.2|12 104|225 Tage|243 Tage, und zwar rückwärts|keinen Mond|rund 460 °C|8.9|Venus
Mars|227.9|6792|687 Tage|24 Stunden 37 Minuten|zwei Monde, Phobos und Deimos|im Mittel rund −60 °C|3.7|Mars
Jupiter|778.5|142 984|knapp 12 Jahre|knapp 10 Stunden|über 90 bekannte Monde, die grössten sind Ganymed, Kallisto, Io und Europa|an der Wolkendecke rund −110 °C|24.8|Jupiter
Saturn|1434|120 536|gut 29 Jahre|knapp 11 Stunden|über 270 bekannte Monde, der grösste ist Titan|an der Wolkendecke rund −140 °C|10.4|Saturn
Uranus|2871|51 118|84 Jahre|gut 17 Stunden|knapp 30 bekannte Monde|bis −224 °C|8.9|Uranus und Neptun
Neptun|4495|49 528|165 Jahre|gut 16 Stunden|16 bekannte Monde, der grösste ist Triton|rund −200 °C|11.2|Uranus und Neptun
`);

// ---- Suche ----
const FILL = new Set('der die das den dem des ein eine einen einem einer eines ist sind war waren wird werden wurde wurden hat haben hatte hatten gibt gab gibts es wie was wer wen wem wann wo warum wieso weshalb welche welcher welches welchen welchem viel viele vielen man in im auf an am aus von vom zu zum zur bei beim mit fuer um pro und oder so sehr denn eigentlich genau ungefaehr etwa rund circa ca bitte mir mal du ich weisst kannst sag sagen sage erklaer erklaere er sie sein ihr unser unsere unserer wir uns jemals ueberhaupt insgesamt alle allen ganzen ganze hoch gross lang schwer alt weit als dieser diese heutzutage heute welt erde lange soll sollte sollten muss darf braucht ja also nun hoi hallo hey kann ihn ihm denen sich noch schon jetzt wohl nur seit'.split(' '));
const wordsOf = f => f.split(/[^a-z0-9]+/).filter(Boolean);
const token = t => { const kind = /^[?!]/.test(t) ? t[0] : ''; return { kind, alts: t.slice(kind ? 1 : 0).split('/').map(a => a[0] === '=' ? [a.slice(1), true] : [a, false]) }; };
const hit = (t, w) => t.alts.some(([a, whole]) => whole ? w === a : w.startsWith(a));
// Bei Menschen zählt der ganze Name: Volta ist nicht Voltaire
const parsed = (rows, names) => rows.map(r => ({ r, t: r[0].split(' ').map(token).map(t => names ? { ...t, alts: t.alts.flatMap(([a]) => [[a, true], [a + 's', true]]) } : t), own: names || rows === WORKS ? wordsOf(fold(r[1])) : [] }));
let ready = null;
const tables = () => ready ||= { facts: parsed(FACTS), people: parsed(PEOPLE, true), works: parsed(WORKS) };
// Alle Muss-Wörter da, keine verbotenen, und es bleibt kein fremdes Wort übrig. extra: Wörter, die zur Frageart gehören
function match(rows, w, extra = null) {
  let best = null;
  for (const { r, t, own } of rows) {
    if (t.some(x => x.kind === '!' && w.some(y => hit(x, y)))) continue;
    const must = t.filter(x => !x.kind); if (!must.every(x => w.some(y => hit(x, y)))) continue;
    if (w.some(y => !FILL.has(y) && !own.includes(y) && !(extra && extra.test(y)) && !t.some(x => x.kind !== '!' && hit(x, y)))) continue;
    if (!best || must.length > best.n) best = { r, n: must.length };
  }
  return best?.r || null;
}
// Werke, deren Titel bei Wikipedia mehrdeutig ist
const SRC = { 'Die unendliche Geschichte': 'Die unendliche Geschichte (Roman)', 1984: '1984 (Roman)', Frankenstein: 'Frankenstein (Roman)', Dracula: 'Dracula (Roman)', 'Les Misérables': 'Die Elenden',
  Faust: 'Faust. Eine Tragödie', 'Wilhelm Tell': 'Wilhelm Tell (Schiller)', Macbeth: 'Macbeth (Shakespeare)', 'Homo faber': 'Homo faber (Roman)', Andorra: 'Andorra (Drama)', Heidi: 'Heidi (Roman)', 'Der Sandmann': 'Der Sandmann (Hoffmann)', 'Die schwarze Spinne': 'Die schwarze Spinne (Novelle)', Tschick: 'Tschick (Roman)', Momo: 'Momo (Roman)', Siddhartha: 'Siddhartha (Hermann Hesse)', 'Die Welle': 'Die Welle (Roman)',
  'Das letzte Abendmahl': 'Das Abendmahl (Leonardo da Vinci)', Sonnenblumen: 'Sonnenblumen (van Gogh)', Guernica: 'Guernica (Gemälde)', Seerosen: 'Claude Monet', 'Der Kuss': 'Der Kuss (Klimt)', 'Die Geburt der Venus': 'Die Geburt der Venus (Botticelli)', 'Decke der Sixtinischen Kapelle': 'Sixtinische Kapelle', 'Neunte Sinfonie mit der Ode an die Freude': '9. Sinfonie (Beethoven)' };
const BORN = /^(gebor|geburt|gestorb|starb|tod|tot|leb|gelebt|sterb|alt|jahrhundert|jahr|geburtstag|ort|erzaehl|bekannt|beruehmt|gemacht|getan|erfund|entdeck|geschrieb|geschaff|gemalt|kompon|werk|buech|bild|stueck|wofuer)/, MADE = /^(schrieb|geschrieb|kleinen|verfass|autor|schriftsteller|dichter|stammt|gemalt|malt|maler|komponi|geschaff|schuf|gemaeld|bild|buch|roman|drama|stueck|gedicht|ballade|novelle|oper|werk|gemacht|gedreht|regisseur|erschien|veroeffentlich|entstand|heisst|kuenstler|skulptur|musik|text|titel|film|von|jahr)/;
const find1 = (rows, w) => { let best = null; for (const x of rows) for (const n of x.names) { const k = wordsOf(fold(n)); if (k.every(y => w.includes(y)) && (!best || k.length > best.n || k.length === best.n && n.length > best.l)) best = { x, n: k.length, l: n.length, name: n, k }; } return best; };
// Bleibt neben Stoff und Eigenschaft ein fremdes Wort übrig, ist etwas anderes gemeint
const only = (w, k, re) => w.every(y => FILL.has(y) || k.includes(y) || re.test(y));
function stuff(f, w) {
  const kinds = [
    [/schmelz|schmilzt|erstarr|gefrier/, MELT, n => `Schmelzpunkt von ${n}`, /^(schmelz|schmilzt|erstarr|gefrier|temperatur|grad|punkt|fluessig|fest|metall|celsius)/, 'Aggregatzustand', 'Schmelzpunkt'],
    [/siede|kocht|kochen|verdampf/, BOIL, n => `Siedepunkt von ${n}`, /^(siede|koch|verdampf|temperatur|grad|punkt|heiss|celsius|fluessig)/, 'Siedepunkt', 'Siedepunkt'],
    [/dichte|wie dicht/, DENSE, n => `Dichte von ${n}`, /^(dicht|gramm|kubik)/, 'Dichte', 'Dichte'],
    [/hoch|hoehe/, HIGH, n => n, /^(hoehe|berg|vulkan|meter|metern)/, 'Plattentektonik', ''],
    [/\bph\b|phwert|wie sauer|wie basisch/, ACID, n => `pH-Wert von ${n}`, /^(ph|phwert|wert|sauer|basisch|liegt)/, 'pH-Wert', 'PH-Wert']];
  for (const [re, rows, title, extra, k, src] of kinds) if (re.test(f) && !/\d/.test(f.replace(/\b(co2|k2)\b/g, '')) && !/^(warum|wieso|weshalb|wozu)/.test(f)) {
    const b = find1(rows, w); if (!b || !only(w, b.k, extra)) continue;
    return { title: `${title(b.name)}: ${b.x.v}`, text: b.x.extra || (rows === MELT ? 'Bei dieser Temperatur wird der feste Stoff flüssig, und beim Abkühlen wieder fest.' : rows === BOIL ? 'Bei dieser Temperatur wird der Stoff bei Normaldruck gasförmig.' : rows === DENSE ? 'Mehr als 1 g/cm³ geht in Wasser unter, weniger schwimmt.' : rows === ACID ? 'Unter 7 ist sauer, 7 ist neutral, über 7 ist basisch.' : 'Gemessen wird ab dem Meeresspiegel.'), k, src: src || b.name };
  }
  return null;
}
function planet(f, w) {
  const p = PLANETS.find(r => w.includes(fold(r[0])) || w.includes(fold(r[0]) + 's')); if (!p || w.filter(y => PLANETS.some(r => fold(r[0]) === y)).length > 1) return null;
  const [name, au, size, year, day, moons, temp, g, k] = p, n = [fold(name), fold(name) + 's'], out = (re, title, text) => only(w, n, re) ? { title, text, k, src: name === 'Merkur' ? 'Merkur (Planet)' : name === 'Venus' ? 'Venus (Planet)' : name === 'Mars' ? 'Mars (Planet)' : name === 'Jupiter' ? 'Jupiter (Planet)' : name === 'Saturn' ? 'Saturn (Planet)' : name === 'Uranus' ? 'Uranus (Planet)' : 'Neptun (Planet)' } : null;
  if (/\bmonde?n?\b/.test(f) && /viel|welche|hat/.test(f)) return out(/^(mond|planet)/, `${name} hat ${moons.split(',')[0]}`, moons.includes(',') ? `${name} hat ${moons}.` : name === 'Uranus' ? 'Die grössten heissen Titania und Oberon.' : 'So nahe bei der Sonne könnte er sich kaum halten.');
  if (/weit|entfern|abstand|distanz/.test(f)) return out(/^(entfern|abstand|distanz|sonne|planet|km|kilometer)/, `${au} Millionen km von der Sonne`, `So weit ist ${name} im Mittel von der Sonne entfernt, das sind ${+(au / 149.6).toFixed(au < 1000 ? 2 : 1)}-mal so viel wie bei der Erde. Der Abstand zur Erde schwankt stark, weil beide um die Sonne laufen${name === 'Mars' ? ': Beim Mars sind es 55 bis 400 Millionen km' : ''}.`);
  if (/lang.*(jahr|umlauf|umkreis|umrund|sonne)|jahr.*(lang|dauert)|umlaufzeit/.test(f)) return out(/^(jahr|umlauf|umkreis|umrund|sonne|dauert|braucht|planet)/, `Ein Jahr dauert ${year}`, `So lange braucht ${name} für einen Umlauf um die Sonne.`);
  if (/lang.*\btag|\btag.*(lang|dauert)|dreht/.test(f)) return out(/^(tag|dauert|dreht|braucht|planet|schnell|achse)/, `Eine Drehung dauert ${day}`, `So lange braucht ${name}, um sich einmal um sich selber zu drehen.`);
  if (/gross|durchmesser|groesse/.test(f)) return out(/^(gross|durchmesser|groesse|planet)/, `Durchmesser ${size} km`, `Das ist rund ${+(size.replace(/\s/g, '') / 12756).toFixed(1)}-mal so viel wie bei der Erde.`);
  if (/heiss|warm|kalt|temperatur|grad/.test(f)) return out(/^(heiss|warm|kalt|temperatur|grad|planet|oberflaeche)/, `Auf ${name === 'Mars' ? 'dem Mars' : name === 'Venus' ? 'der Venus' : 'dem ' + name} ist es ${temp.split(',')[0]}`.replace('ist es an', 'sind es an'), `Temperatur: ${temp}.`);
  if (/schwerkraft|anziehung|fallbeschleunigung|gravitation/.test(f)) return out(/^(schwerkraft|anziehung|fallbeschleunigung|gravitation|planet|stark)/, `g = ${g} m/s²`, `Auf der Erde sind es 9.8 m/s². Du würdest dort also ${+(g / 9.81).toFixed(1)}-mal so viel wiegen.`);
  return null;
}
function find(q) {
  const f = fold(q).replace(/[?!.,;:«»"“„()]+/g, ' ').trim(), w = wordsOf(f); if (!w.length || w.length > 16) return null;
  const why = /^(und )?(warum|wieso|weshalb|wozu)/.test(f), { facts, people, works } = tables(), norm = w.map(x => /^(wieso|weshalb|wozu)$/.test(x) ? 'warum' : x);
  // Werke und Personen
  const verb = /\b(wer|wem|autor\w*|verfasser\w*|wann|welche\w*)\b/.test(f);
  if (verb && !why && /schrieb|geschrieb|verfass|autor|stammt|malt|maler|komponi|schuf|geschaff|von wem|gemacht|gedreht|regisseur|erschien|entstand|entstanden|schriftsteller/.test(f)) {
    const r = match(works, w, MADE); if (r) return { title: `${r[1]}: ${r[2]}`, text: `${/^(ab|um|wohl|\d+ \w)/.test(r[3]) ? r[3][0].toUpperCase() + r[3].slice(1) : 'Aus dem Jahr ' + r[3]}. ${r[4]}`.replace('..', '.'), k: r[5], src: SRC[r[1]] || r[1].replace(/ \(L’.*/, '') };
  }
  if (!why && (/\bwas hat\b|welche (werke|buecher|bilder|stuecke)|wofuer|\bbekannt\b|beruehmt/.test(f) || /\b(wer|wann|wo|wie alt|geboren|gestorben|gelebt|lebte|biografie|leben von)\b/.test(f))) {
    const r = match(people, w, BORN); if (r && !(/\bwas hat\b/.test(f) && match(facts, norm))) {
      const [, name, from, to, who, k] = r, born = /gebor|geburt|gestorb|starb|\btod|leb|sterb|alt|wann|\bwo\b/.test(f);
      // «Wer war Sokrates?»: Gibt es einen eigenen Eintrag, ist der ausführlicher
      if (!born && fold(k).split(' ').some(x => x.length > 3 && fold(name).includes(x))) return { own: true, k };
      const wiki = name.replace(/^Familie (.*)/, '$1 (Familie)').replace('J. K. Rowling', 'Joanne K. Rowling'), life = !from ? '' : to === 'unbekannt' ? `Lebte ${from}. ` : !to ? `Geboren ${from}. ` : /^ab /.test(from) ? '' : `Geboren ${from}, gestorben ${to}. `, y = x => (/(\d+)( v\. Chr\.)?/.exec(x) || [''])[0], span = from && to && to !== 'unbekannt' && !/^ab /.test(from) ? ` (${/^(um|nach|wohl)/.test(from) ? 'um ' : ''}${y(from)} bis ${/^(um|nach)/.test(to) ? 'um ' : ''}${y(to)})` : '';
      return { title: name + span, text: (life.replace(/\.\. $/, '. ') + who).trim(), k, src: wiki, who: { name, src: wiki } };
    }
  }
  const s = stuff(f, w) || (!why && planet(f, w)); if (s) return s;
  const r = match(facts.filter(x => /^warum /.test(x.r[0]) === why || (why && x.r[0].includes('?warum')) || (why && /\/warum/.test(x.r[0]))), norm);
  return r && { title: r[1], text: r[2], k: r[3], src: r[4] || '' };
}

// ---- Mundart ---- Nur wenn ein eindeutig schweizerdeutsches Wort vorkommt, sonst bleibt der Satz, wie er ist
const SURE = /^(isch|bim|han|het|niemer|gwitter|ufsatz|schriebt|gfühl|luscht|wäge|usrächne|gahts|gohts|abneh|zuneh|bruuch|bruche|bruchsch|findsch|weisch|weiss?i|mier|chum|chumme|gäge|bisch|nöd|nid|ned|nüt|nüd|hani|hät|händ|hend|hesch|häsch|chasch|chan|cha|chönd|chönt|chönnt|muesch|müend|münd|muess|mues|sött|wott|wotsch|gits|gaht|goht|tuet|chunnt|chunt|bedütet|säge|säg|erchlär|erchläre|verstah|verstahn|verstoh|verstohn|verstan|verstand|zwüsche|zwüschet|wänn|werum|wurum|weli|wele|weles|wiviel|wivil|hüt|morn|übermorn|gester|prüefig|prüefige|schuel|öppis|öpper|nümm|nüm|guet|schlächt|schwär|eifach|gnau|liecht|bluet|härz|buuch|huut|sunne|stärn|wätter|räge|schwiz|schwiiz|züri|tütsch|änglisch|gschicht|mathi|ziit|zyt|gfunde|erfunde|gschribe|gsi|gsii|worde|wärde|hälfe|hilfsch|müed|truurig|elei|angscht|gstresst|fründ|fründin|läbe|stärbe|umbringe|lüt|chind|chli|chlii|chlini|rächne|schriebe|wüsse|hoi|grüezi|merci|ufzgi|huusi|mängisch|immerno|abig|obig|jz|ich?heb|tüend|wüki|gärn|mached|gönd|lerned)$/;
const SWISS = Object.fromEntries(`isch=ist bisch=bist nöd=nicht nid=nicht ned=nicht nüd=nicht nüt=nichts hani=habe_ich han=habe niemer=niemand gahts=geht_es gohts=geht_es abneh=abnehmen zuneh=zunehmen bruuch=brauche bruche=brauche bruchsch=brauchst findsch=findest_du weisch=weisst_du mier=mir chum=komme chumme=komme gäge=gegen drus=draus luege=schauen lueg=schau öb=ob mues=muss dänn=dann denn=dann wo=wo hät=hat het=hat händ=haben hend=haben hesch=hast häsch=hast chasch=kannst_du chan=kann cha=kann chönd=können chönt=könnte chönnt=könnte muesch=musst müend=müssen münd=müssen muess=muss mues=muss söll=soll sött=sollte wott=will wotsch=willst gits=gibt_es git=gibt gaht=geht goht=geht tuet=tut tüend=tun chunnt=kommt chunt=kommt mached=machen gönd=gehen lerned=lernen bedütet=bedeutet säge=sagen säg=sag erchlär=erklär erchläre=erklären verstah=verstehe verstahn=verstehe verstoh=verstehe verstohn=verstehe verstan=verstehe verstand=verstehe zwüsche=zwischen zwüschet=zwischen wänn=wann werum=warum wurum=warum weli=welche wele=welcher weles=welches wiviel=wie_viel wivil=wie_viel vil=viel hüt=heute morn=morgen übermorn=übermorgen gester=gestern prüefig=prüfung prüefige=prüfungen schuel=schule öppis=etwas öpper=jemand nümm=nicht_mehr nüm=nicht_mehr guet=gut schlächt=schlecht schwär=schwer eifach=einfach gnau=genau liecht=licht füür=feuer bluet=blut härz=herz chopf=kopf buuch=bauch huut=haut zäh=zähne chnoche=knochen sunne=sonne stärn=stern wätter=wetter räge=regen iis=eis schwiz=Schweiz schwiiz=Schweiz züri=Zürich tütsch=deutsch änglisch=englisch gschicht=geschichte mathi=mathe ziit=zeit zyt=zeit johr=jahr johre=jahre gfunde=gefunden erfunde=erfunden gschribe=geschrieben gmalt=gemalt gmacht=gemacht gsi=gewesen gsii=gewesen worde=worden wärde=werden hälfe=helfen müed=müde truurig=traurig schlechti=schlechte gueti=gute mini=meine dini=deine sini=seine kei=kein keini=keine ganzi=ganze elei=allein angscht=angst gstresst=gestresst fründ=freund fründin=freundin läbe=leben stärbe=sterben umbringe=umbringen lüt=leute mönsch=mensch mönsche=menschen chind=kinder chli=klein chlii=klein chlini=kleine rächne=rechnen rechne=rechnen lerne=lernen schriebe=schreiben wüsse=wissen gärn=gern mängisch=manchmal abig=abend obig=abend d=die de=der dr=der s=das em=dem eme=einem ere=einer e=ein en=ein mer=man uf=auf us=aus vo=von bi=bei zum=zum wär=wer i=ich ig=ich mi=mich di=dich au=auch no=noch scho=schon wüki=wirklich ufzgi=hausaufgaben huusi=hausaufgaben check=verstehe bim=beim vom=vom biim=beim gwitter=gewitter ufsatz=aufsatz schriebt=schreibt schribt=schreibt gfühl=gefühle luscht=lust wäge=wegen gege=gegen spaat=spät langwiilig=langweilig redt=redet eltere=eltern alegge=anziehen usrächne=ausrechnen höchst=höchste grösst=grösste chlinst=kleinste längst=längste schnällst=schnellste höchscht=höchste gröscht=grösste chliinscht=kleinste wichtigscht=wichtigste dräck=dreck drü=drei zwei=zwei föif=fünf mal=mal gliich=gleich glich=gleich immer=immer nume=nur numme=nur wäg=weg lang=lang ume=herum hends=haben_sie dasch=das_ist wasch=was_ist wersch=wer_ist wosch=willst tier=tiere`.split(' ').map(x => x.split('=')));
function hochdeutsch(q) {
  const list = q.split(/([^\p{L}\d]+)/u); if (!list.some(w => SURE.test(w.toLowerCase()) && !/^(hoi|grüezi|merci|ufzgi|huusi|verstand)$/.test(w.toLowerCase())) && !/\bich (ha|bi)\b/i.test(q) && (/[=\d]/.test(q) || !/(^|\s)z \p{Ll}{3}/u.test(q))) return q;
  return list.map((w, i) => { const l = w.toLowerCase(), x = i && w !== l && w.length < 4 ? w : // «Au» ist Gold, «Git» ein Programm
     !(/\d$/.test(list[i - 2] || '') && /^\s*$/.test(list[i - 1]) && l !== 'vo') && Object.prototype.hasOwnProperty.call(SWISS, l) ? SWISS[l].replace(/_/g, ' ') : w; return x === w ? w : w[0] !== l[0] ? x[0].toUpperCase() + x.slice(1) : x; }).join('')
    .replace(/\bkannst du du\b/gi, 'kannst du').replace(/\b(kannst du|sag|sage|hilf|gib|erklär|zeig|hilfst du|geht es) man\b/gi, '$1 mir').replace(/\bdas (mir|dir)\b/gi, 'es $1').replace(/\bmit der eltern\b/gi, 'mit den eltern').replace(/\bkein lust\b/gi, 'keine lust').replace(/\bhelfen (bei|in|mit|beim) (\p{L}+)/giu, '$1 $2 helfen').replace(/\bmir (haben|sind|müssen|können|machen|gehen|lernen|werden)\b/gi, 'wir $1').replace(/\b(haben|sind|müssen|können|machen|gehen|lernen|werden) mir\b/gi, '$1 wir').replace(/\bich bei\b/gi, 'ich bin').replace(/\bich ha\b/gi, 'ich habe').replace(/\bz (?=\p{L}{3})/gu, 'zu ').replace(/\bklein (viel|mehr|weniger)\b/gi, 'etwas $1');
}
window.Fakten = { find, hochdeutsch, all: { SRC, FACTS, PEOPLE, WORKS, MELT, BOIL, DENSE, ACID, HIGH, PLANETS } };
}
