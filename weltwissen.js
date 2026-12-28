// Allgemeinbildung: Frage|richtig|falsch|falsch|Erklärung. Der Stand hängt an der Frage, nicht an der Position.
window.WELT = {
schweiz: ['Schweiz', 'style', 'M8 8h32v32H8zM24 15v18M15 24h18'],
welt: ['Länder und Welt', 'biologie', 'M43 24a19 19 0 1 1-38 0 19 19 0 0 1 38 0zM5 24h38M24 5c-12 12-12 26 0 38M24 5c12 12 12 26 0 38'],
geschichte: ['Geschichte', 'mathe', 'M12 5h24M12 43h24M15 5c0 12 18 14 18 19S15 31 15 43M33 5c0 12-18 14-18 19s18 7 18 19'],
politik: ['Politik und Rechte', 'physik', 'M10 22h28v20H10zM16 22V8h16v14M18 30h12M20 14h8'],
kunst: ['Kunst und Musik', 'matura', 'M16 36V9l24-5v27M16 36a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM40 31a5 5 0 1 1-10 0 5 5 0 0 1 10 0zM16 17l24-5'],
buch: ['Literatur und Sprache', 'beauty', 'M6 8c8-3 14-2 18 3 4-5 10-6 18-3v30c-8-3-14-2-18 3-4-5-10-6-18-3zM24 11v30'],
technik: ['Erfindungen und Technik', 'informatik', 'M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4M33 24a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'],
natur: ['Natur und Körper', 'biologie', 'M8 44C10 20 20 6 42 5c1 24-12 36-30 32M8 44c6-12 13-20 23-28M18 28v-9M24 23h9'],
geld: ['Geld und Alltag', 'styling', 'M43 24a19 19 0 1 1-38 0 19 19 0 0 1 38 0zM29 15h-9v18M16 27h11M20 21h8'],
glaube: ['Religionen und Mythen', 'mental', 'M24 5l4.500 13H42L31 26l4 13-11-8-11 8 4-13L6 18h13.500z'],
medien: ['Medien und Zahlen', 'chemie', 'M6 9h36v24H6zM16 41h16M24 33v8M13 26l6-7 6 4 9-9'],
};
WELT.fragen = String.raw`
# schweiz
Wie viele Kantone hat die Schweiz?|26|23|20|Seit 1979 gehört als jüngster der Kanton Jura dazu. Sechs davon hiessen früher Halbkantone.
Welche Stadt ist der Sitz von Regierung und Parlament der Schweiz?|Bern|Zürich|Genf|Bern ist seit 1848 Bundesstadt. Das Wort Hauptstadt steht in keinem Gesetz.
Wie viele Mitglieder hat der Bundesrat?|7|9|5|Sieben gleichberechtigte Mitglieder. Das Präsidium wechselt jedes Jahr und bringt keine Sondermacht.
Welche vier Landessprachen hat die Schweiz?|Deutsch, Französisch, Italienisch, Rätoromanisch|Deutsch, Französisch, Italienisch, Englisch|Deutsch, Französisch, Italienisch, Latein|Rätoromanisch wird vor allem in Graubünden gesprochen und ist seit 1938 Landessprache.
Seit wann dürfen Frauen in der Schweiz auf Bundesebene abstimmen und wählen?|1971|1919|1848|Die Schweiz war damit in Europa sehr spät. In Appenzell Innerrhoden kam das kantonale Stimmrecht erst 1990, durch das Bundesgericht.
Welcher Berg ist der höchste, der ganz oder teilweise in der Schweiz liegt?|Dufourspitze|Matterhorn|Jungfrau|Die Dufourspitze im Monte-Rosa-Massiv ist 4634 Meter hoch. Das Matterhorn misst 4478 Meter.
Welcher See ist der grösste, der ganz in der Schweiz liegt?|Neuenburgersee|Genfersee|Bodensee|Genfersee und Bodensee sind grösser, gehören aber auch den Nachbarländern.
Was gründete der Genfer Henry Dunant mit?|das Rote Kreuz|die Vereinten Nationen|die Pfadi|Er sah 1859 die Verwundeten von Solferino. 1901 erhielt er den ersten Friedensnobelpreis.
Seit wann ist die Schweiz Mitglied der Vereinten Nationen (UNO)?|2002|1945|1971|Das Volk stimmte im März 2002 zu. Genf war schon vorher ein wichtiger Sitz der UNO.
Wie viele Unterschriften braucht eine Volksinitiative auf Bundesebene?|100 000 in 18 Monaten|50 000 in 100 Tagen|10 000 in einem Jahr|50 000 in 100 Tagen gilt für das fakultative Referendum gegen ein neues Gesetz.
Welches Ereignis feiert die Schweiz am 1. August?|den Bundesbrief von 1291|die Bundesverfassung von 1848|die Schlacht bei Morgarten|Der Bundesbrief ist auf Anfang August 1291 datiert. Der moderne Bundesstaat entstand erst 1848.
In welche vier Meere fliesst Wasser aus der Schweiz?|Nordsee, Mittelmeer, Adria, Schwarzes Meer|Nordsee, Ostsee, Mittelmeer, Atlantik|Adria, Ostsee, Schwarzes Meer, Rotes Meer|Rhein, Rhone, Ticino und Po, dazu der Inn über die Donau. Darum heisst die Schweiz Wasserschloss Europas.
Was regelt das Milizsystem in der Schweizer Politik?|Politik neben dem Beruf|Armee aus Berufssoldaten|Wahlen durch das Los|Viele Parlamentsmitglieder arbeiten daneben in ihrem Beruf. Das bringt Alltagserfahrung, aber auch Interessenkonflikte.
Welcher Tunnel ist mit 57 Kilometern der längste Eisenbahntunnel der Welt?|Gotthard-Basistunnel|Lötschberg-Basistunnel|Simplontunnel|Er ging 2016 in Betrieb und macht die Fahrt durch die Alpen fast eben.
Wer wählt den Bundesrat?|die Vereinigte Bundesversammlung|das Volk an der Urne|die Kantonsregierungen|National- und Ständerat wählen gemeinsam, alle vier Jahre.
Wie viele Sitze hat der Nationalrat?|200|46|246|200 Sitze nach Bevölkerung im Nationalrat, 46 im Ständerat für die Kantone. Zusammen sind es 246.
Welche Stadt ist berühmt für ihre Zytglogge und Lauben?|Bern|Basel|Luzern|Die Berner Altstadt gehört seit 1983 zum UNESCO-Welterbe.
Aus welchen Regionen stammen Fondue und Raclette vor allem?|Westschweiz und Wallis|Tessin und Engadin|Thurgau und Schaffhausen|Käse liess sich im Winter gut lagern. Hartes Brot wurde im warmen Käse wieder weich.
Welches Land grenzt nicht an die Schweiz?|Slowenien|Liechtenstein|Italien|Die Nachbarn sind Deutschland, Österreich, Liechtenstein, Italien und Frankreich.
Was bedeutet das Autokennzeichen CH?|Confoederatio Helvetica|Canton Helvetia|Central Helvetia|Der lateinische Name vermeidet, eine Landessprache zu bevorzugen.
Welche Bahn führt auf 3454 Metern zum höchstgelegenen Bahnhof Europas?|Jungfraubahn|Gornergratbahn|Pilatusbahn|Sie fährt seit 1912 grösstenteils in einem Tunnel durch Eiger und Mönch.
Welche Schweizer Autorin schrieb «Heidi»?|Johanna Spyri|Astrid Lindgren|Eveline Hasler|Der erste Band erschien 1880. Das Buch wurde in über 50 Sprachen übersetzt.
Ab welchem Alter darf man in der Schweiz auf Bundesebene abstimmen?|18|16|20|Der Kanton Glarus kennt für kantonale Fragen seit 2007 das Stimmrecht ab 16.
Was ist eine Landsgemeinde?|eine Abstimmung unter freiem Himmel|ein Treffen aller Gemeindepräsidien|ein Volksfest mit Schwingen|Es gibt sie auf Kantonsebene noch in Glarus und Appenzell Innerrhoden. Gestimmt wird offen, durch Handheben.

# welt
Welcher Kontinent ist der flächenmässig grösste?|Asien|Afrika|Nordamerika|Asien umfasst rund 30 Prozent der Landfläche. Dort leben auch die meisten Menschen.
Welcher Ozean ist der grösste?|Pazifik|Atlantik|Indischer Ozean|Der Pazifik ist grösser als alle Landflächen zusammen.
Welches Land ist flächenmässig das grösste der Welt?|Russland|Kanada|China|Russland ist mit rund 17 Millionen Quadratkilometern fast doppelt so gross wie Kanada.
Wie heisst die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Sydney und Melbourne stritten sich um den Titel. Darum baute man eine neue Stadt dazwischen.
Wie heisst die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir|Istanbul ist grösser und liegt auf zwei Kontinenten. Atatürk machte 1923 Ankara zur Hauptstadt.
Welche Meerenge trennt in Istanbul Europa und Asien?|Bosporus|Gibraltar|Suezkanal|Der Bosporus verbindet das Schwarze Meer mit dem Marmarameer.
Was verbindet der Suezkanal?|Mittelmeer und Rotes Meer|Atlantik und Pazifik|Schwarzes Meer und Mittelmeer|Er erspart Schiffen den Weg um Afrika. Atlantik und Pazifik verbindet der Panamakanal.
In welchem Gebirge liegt der Mount Everest?|Himalaya|Anden|Karakorum|Er liegt zwischen Nepal und China und ist 8849 Meter hoch. Der K2 steht im Karakorum.
Welche Wüste ist die grösste heisse Wüste der Welt?|Sahara|Gobi|Kalahari|Sie ist mit rund 9 Millionen Quadratkilometern fast so gross wie die USA.
Welches dieser Länder hat zwölf Amtssprachen?|Südafrika|Belgien|Kanada|Seit 2023 gehört auch die Gebärdensprache dazu. Belgien hat drei Amtssprachen, Kanada zwei.
Welche Sprache wird in Brasilien gesprochen?|Portugiesisch|Spanisch|Brasilianisch|1494 teilten Spanien und Portugal die Neue Welt im Vertrag von Tordesillas auf.
Wie heisst der kleinste Staat der Welt?|Vatikanstadt|Monaco|San Marino|Er ist nur rund 0.44 Quadratkilometer gross und liegt mitten in Rom.
Auf welchem Kontinent liegt Ägypten zum grössten Teil?|Afrika|Asien|Europa|Nur die Halbinsel Sinai gehört zu Asien. Der Suezkanal bildet die Grenze.
Welche Stadt heisst Big Apple?|New York|Los Angeles|Chicago|Der Name wurde in den 1920er-Jahren durch einen Sportjournalisten bekannt.
Welcher Fluss fliesst durch Wien, Bratislava, Budapest und Belgrad?|Donau|Rhein|Elbe|Kein anderer Fluss berührt so viele Hauptstädte.
Wozu gehört Grönland politisch?|Dänemark|Kanada|Island|Grönland verwaltet sich weitgehend selber, gehört aber zum Königreich Dänemark.
Wie teilt der Äquator die Erde?|in Nord- und Südhalbkugel|in West- und Osthalbkugel|in Tag- und Nachtseite|Er ist rund 40 000 Kilometer lang. Ost und West trennt der Nullmeridian durch Greenwich.
Warum ist in Australien im Dezember Sommer?|weil dann die Südhalbkugel zur Sonne geneigt ist|weil die Erde dann näher bei der Sonne ist|weil Australien am Äquator liegt|Die Erdachse ist um rund 23.5 Grad geneigt. Der Abstand zur Sonne spielt für die Jahreszeiten kaum eine Rolle.
In welcher Stadt fiel im November 1989 die Mauer?|Berlin|Wien|Prag|Die Mauer trennte Berlin seit 1961. Ein knappes Jahr später war Deutschland vereint.
Welches Land hat die Form eines Stiefels?|Italien|Griechenland|Portugal|An der Stiefelspitze liegt Kalabrien, davor die Insel Sizilien.
Was ist der Golfstrom?|eine warme Meeresströmung|ein Wind über der Wüste|eine Gasleitung|Er bringt warmes Wasser Richtung Europa. Darum sind die Winter in Norwegen milder als im gleich nördlichen Kanada.
Welches ist das bevölkerungsreichste Land Afrikas?|Nigeria|Ägypten|Südafrika|In Nigeria leben über 200 Millionen Menschen. Die grösste Stadt ist Lagos.
Was ist an der Antarktis besonders?|Sie gehört keinem Staat|Sie ist nur Eis ohne Land darunter|Dort leben Eisbären|Ein Vertrag von 1959 erlaubt dort nur friedliche Forschung. Eisbären leben am anderen Pol.
Wie heisst die Währung in Japan?|Yen|Won|Yuan|Der Won gehört zu Korea, der Yuan zu China.

# geschichte
Welches Bauwerk entstand im alten Ägypten als Grab für Könige?|die Pyramiden von Gizeh|das Kolosseum|die Akropolis|Die Cheops-Pyramide ist rund 4500 Jahre alt und war über 3800 Jahre lang das höchste Bauwerk der Welt.
In welchem Jahr begann der Erste Weltkrieg?|1914|1918|1939|Er dauerte bis 1918. Der Zweite Weltkrieg begann 1939 und endete 1945.
Was löste 1914 den Ersten Weltkrieg aus?|das Attentat von Sarajevo|der Überfall auf Polen|die Russische Revolution|Das Attentat war der Anlass. Ursachen waren Bündnisse, Aufrüstung und Nationalismus.
Was erfand Johannes Gutenberg um 1450 in Europa?|den Druck mit beweglichen Lettern|das Papier aus alten Lumpen|die Lesebrille mit zwei Gläsern|Bücher wurden günstig, Ideen verbreiteten sich schnell. Ohne ihn keine so rasche Reformation.
Was geschah 1789 in Paris?|der Sturm auf die Bastille|die Krönung Napoleons|die Weltausstellung|Damit begann die Französische Revolution. Der 14. Juli ist heute Nationalfeiertag.
Wofür steht der Name Renaissance?|Wiedergeburt der Antike|Rückkehr der Könige|Zeit der Revolutionen|Ab dem 14. und 15. Jahrhundert orientierten sich Kunst und Denken in Italien neu an Griechen und Römern.
Wer war die erste Frau, die einen Nobelpreis erhielt?|Marie Curie|Bertha von Suttner|Lise Meitner|1903 in Physik, 1911 dazu in Chemie. Niemand sonst hat Nobelpreise in zwei Naturwissenschaften.
Was war die Shoah?|die Ermordung von sechs Millionen Jüdinnen und Juden|die Vertreibung nach dem Krieg|eine Schlacht im Zweiten Weltkrieg|Das nationalsozialistische Deutschland plante diesen Völkermord und führte ihn mit staatlicher Organisation aus.
Welches Reich herrschte über weite Teile Europas, Nordafrikas und des Nahen Ostens und fiel im Westen 476?|das Römische Reich|das Osmanische Reich|das Fränkische Reich|Der Osten lebte als Byzantinisches Reich fast tausend Jahre weiter, bis 1453.
Wer setzte sich in den USA gewaltlos gegen Rassentrennung ein und sagte «I have a dream»?|Martin Luther King|Nelson Mandela|Malcolm X|Die Rede hielt er 1963 in Washington vor rund 250 000 Menschen.
Was bedeutete Apartheid in Südafrika?|gesetzliche Rassentrennung|das Ende der Kolonialzeit|die Aufteilung des Landes unter den Stämmen|Sie endete Anfang der 1990er-Jahre. 1994 wurde Nelson Mandela Präsident.
Wodurch breitete sich ab 1347 der Schwarze Tod in Europa aus?|durch die Pest|durch die Pocken|durch die Cholera|Rund ein Drittel der Bevölkerung starb. Arbeitskräfte wurden rar, und die Löhne stiegen.
Wann landeten die ersten Menschen auf dem Mond?|1969|1957|1981|Neil Armstrong und Buzz Aldrin flogen mit Apollo 11. 1957 startete Sputnik, der erste Satellit.
Was war der Kalte Krieg?|der Machtkampf zwischen USA und Sowjetunion|ein Krieg in der Arktis|der Winterfeldzug Napoleons|Beide Seiten hatten Atomwaffen. Gekämpft wurde vor allem in anderen Ländern, etwa in Korea und Vietnam.
Wo begann die Industrialisierung?|in England|in Frankreich|in Deutschland|Ab etwa 1760, mit Kohle, Dampfmaschine und Textilfabriken. Die Schweiz folgte im 19. Jahrhundert mit Spinnereien.
Wer war Kleopatra?|die letzte Pharaonin Ägyptens|eine griechische Göttin|eine römische Kaiserin|Sie stammte aus einer griechischen Familie und starb 30 v. Chr. Danach wurde Ägypten römisch.
Welches Ereignis der Antike zerstörte im Jahr 79 Pompeji?|ein Vulkanausbruch|ein Erdbeben|eine Sturmflut|Der Vesuv begrub die Stadt unter Asche. Darum wissen wir so viel über den römischen Alltag.
Was forderte Martin Luther 1517 mit seinen 95 Thesen?|eine Debatte über den Ablasshandel|die Unabhängigkeit Deutschlands|die Abschaffung der Kirche|Daraus entstand die Reformation. In Zürich wirkte Ulrich Zwingli, in Genf Johannes Calvin.
Was brachte Mahatma Gandhi mit gewaltlosem Widerstand voran?|Indiens Unabhängigkeit|das Ende der Sklaverei|den Frieden in Vietnam|1947 endete die britische Herrschaft. Zugleich wurde das Land in Indien und Pakistan geteilt.
Warum gilt 1492 als Wendepunkt?|Kolumbus erreichte Amerika|Rom wurde gegründet|Gutenberg druckte die Bibel|Für die Menschen in Amerika begann damit eine Katastrophe: Krankheiten, Gewalt und Ausbeutung.
Welche Schrift entzifferte man dank dem Stein von Rosette?|Hieroglyphen|Keilschrift|Runen|Derselbe Text stand dort auch auf Griechisch. Champollion löste das Rätsel 1822.
Womit endete der Zweite Weltkrieg im Pazifik?|mit der Kapitulation Japans nach zwei Atombomben|mit der Landung in der Normandie|mit dem Fall Berlins|Hiroshima und Nagasaki wurden im August 1945 zerstört. In Europa war der Krieg schon im Mai zu Ende.

# politik
Was bedeutet Gewaltenteilung?|Gesetzgebung, Regierung und Gerichte sind getrennt|Polizei, Armee und Zoll sind voneinander getrennt|Bund, Kantone und Gemeinden sind getrennt|Legislative, Exekutive und Judikative kontrollieren sich gegenseitig. Die Trennung von Bund und Kantonen heisst Föderalismus.
Was ist ein Rechtsstaat?|ein Staat, in dem auch die Mächtigen an Gesetze gebunden sind|ein Staat, in dem die Polizei besonders viele Rechte hat|ein Staat, in dem Gerichte die Regierung wählen|Entscheide lassen sich vor unabhängigen Gerichten anfechten. Ohne das schützt auch eine Wahl nicht vor Willkür.
In welchem Jahr verabschiedete die UNO die Allgemeine Erklärung der Menschenrechte?|1948|1918|1975|Sie gilt für alle Menschen, unabhängig von Herkunft, Geschlecht oder Religion.
Wo hat die Europäische Union ihren wichtigsten Sitz?|Brüssel|Genf|Wien|Dort arbeiten Kommission und Rat. Das Parlament tagt auch in Strassburg.
Welche fünf Länder haben im UNO-Sicherheitsrat ein Vetorecht?|USA, Russland, China, Frankreich, Grossbritannien|USA, Russland, China, Deutschland, Japan|USA, Indien, China, Frankreich, Brasilien|Es sind die Siegermächte von 1945. Ein einziges Nein von ihnen verhindert einen Beschluss.
Was unterscheidet eine Demokratie von einer Diktatur am klarsten?|Die Regierung kann gewaltfrei abgewählt werden|Es gibt eine geschriebene Verfassung|Es finden regelmässig Wahlen statt|Auch Diktaturen haben oft Verfassungen und Scheinwahlen. Entscheidend sind echte Auswahl, freie Medien und unabhängige Gerichte.
Was ist eine Koalition?|ein Bündnis mehrerer Parteien zum Regieren|eine Abstimmung im Volk|eine Klage gegen die Regierung|In vielen Ländern hat keine Partei allein die Mehrheit. Man einigt sich auf ein gemeinsames Programm.
Was bedeutet Immunität bei Mitgliedern eines Parlaments?|Schutz vor Strafverfolgung wegen ihrer Arbeit|Schutz vor Kritik durch Zeitungen|Befreiung von Steuern während der Amtszeit|So können sie frei reden. Das Parlament kann den Schutz aufheben.
Was ist Lobbying?|Einfluss auf die Politik durch Interessengruppen|Werbung der Parteien kurz vor den Wahlen|Geldgeschenke an Richterinnen und Richter|Legal, solange es offen geschieht. Darum ist Transparenz wichtig: Wer bezahlt wen?
Was gilt nach dem Grundsatz «Im Zweifel für den Angeklagten»?|Ohne klaren Beweis kein Schuldspruch|Angeklagte dürfen lügen, ohne aufzufallen|Der Richter entscheidet nach Gefühl|Lieber bleibt jemand Schuldiges frei, als dass jemand Unschuldiges verurteilt wird.
Was regelt die Genfer Konvention?|den Schutz von Menschen im Krieg|den Welthandel|die Nutzung der Meere|Verwundete, Gefangene und Zivilpersonen müssen geschützt werden. Die erste Fassung stammt von 1864.
Was ist der Unterschied zwischen Asylsuchenden und anerkannten Flüchtlingen?|Bei Asylsuchenden ist das Gesuch noch offen|Asylsuchende kommen immer aus Kriegsgebieten|Flüchtlinge dürfen nicht arbeiten|Anerkannt wird, wer persönlich verfolgt wird, etwa wegen Religion oder politischer Meinung.
Was heisst Neutralität bei der Schweiz vor allem?|keine Teilnahme an Kriegen anderer|keine Meinung zu Weltfragen|kein Handel mit anderen Ländern|Die europäischen Mächte anerkannten sie 1815. Wie weit sie bei Sanktionen reicht, ist umstritten.
Was ist ein Referendum?|eine Abstimmung über einen Beschluss des Parlaments|eine Wahl der Regierung durch das ganze Volk|eine Umfrage der Regierung vor einem Gesetz|Bei Änderungen der Verfassung ist es in der Schweiz obligatorisch, bei Gesetzen braucht es Unterschriften.
Was ist das Ständemehr?|die Mehrheit der Kantone|die Mehrheit im Ständerat|die Mehrheit der Gemeinden|Eine Änderung der Bundesverfassung braucht das Volksmehr und das Ständemehr.
Wer kontrolliert in einer Demokratie die Regierung neben Parlament und Gerichten?|freie Medien|die Armee|die Banken|Darum heissen Medien auch vierte Gewalt. Sie decken auf, was sonst verborgen bliebe.
Welches Recht schützt dich, wenn eine Firma deine Daten sammelt?|das Datenschutzgesetz|das Urheberrecht|das Arbeitsgesetz|Du darfst fragen, welche Daten gespeichert sind, und oft ihre Löschung verlangen.
Ab welchem Alter ist man in der Schweiz strafmündig?|ab 10 Jahren|ab 16 Jahren|ab 18 Jahren|Bis 18 gilt das Jugendstrafrecht. Es will vor allem erziehen und schützen.
Was bedeutet Föderalismus?|Aufgaben sind auf Bund, Kantone und Gemeinden verteilt|Alle grossen Parteien regieren gemeinsam im Bundesrat|Das Volk stimmt mehrmals pro Jahr über Vorlagen ab|Darum unterscheiden sich in der Schweiz Schulsystem, Steuern und Feiertage je nach Kanton.
Was ist Konkordanz in der Schweizer Politik?|Die grossen Parteien regieren gemeinsam|Eine Partei regiert allein|Das Volk wählt die Regierung direkt|Man sucht Lösungen, die viele mittragen. Sonst droht ein Referendum.
Welche Organisation will den Welthandel regeln und sitzt in Genf?|WTO|WHO|NATO|Die WHO kümmert sich um Gesundheit und sitzt auch in Genf. Die NATO ist ein Verteidigungsbündnis.
Was ist Propaganda?|gezielte Beeinflussung mit einseitigen Botschaften|jede Art von Werbung für ein neues Produkt|eine Nachricht, in der versehentlich Fehler stehen|Typisch sind starke Gefühle, klare Feindbilder und das Weglassen von Gegenargumenten.

# kunst
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Sie hängt im Louvre in Paris. Berühmt machte sie auch ein Diebstahl im Jahr 1911.
Wer malte die «Sternennacht» mit dem wirbelnden Himmel?|Vincent van Gogh|Claude Monet|Paul Klee|Er malte sie 1889. Zu Lebzeiten verkaufte er kaum Bilder.
Welcher Künstler prägte mit Georges Braque den Kubismus?|Pablo Picasso|Salvador Dalí|Henri Matisse|Der Kubismus zeigt ein Motiv aus mehreren Blickwinkeln gleichzeitig.
Welche Malerin aus Mexiko ist für ihre Selbstporträts bekannt?|Frida Kahlo|Georgia O'Keeffe|Tamara de Lempicka|Nach einem schweren Unfall malte sie im Bett. Schmerz und Herkunft sind ihre grossen Themen.
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo|Leonardo da Vinci|Botticelli|Er brauchte dafür rund vier Jahre und malte über Kopf auf einem Gerüst.
Welcher Komponist schrieb die Neunte Sinfonie, als er schon fast taub war?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach|Die Melodie der «Ode an die Freude» ist heute die Hymne der EU.
Welche Oper schrieb Mozart?|Die Zauberflöte|Carmen|Aida|Carmen ist von Bizet, Aida von Verdi. Mozart starb 1791 mit nur 35 Jahren.
Wer komponierte «Die vier Jahreszeiten»?|Antonio Vivaldi|Joseph Haydn|Frédéric Chopin|Die vier Violinkonzerte malen Vögel, Gewitter und Eis in Tönen.
In welcher Stadt entstand der Jazz vor allem?|New Orleans|New York|Los Angeles|Um 1900 mischten sich dort afrikanische Rhythmen, Blues und Blasmusik.
Was ist typisch für den Impressionismus?|Licht und Augenblick in schnellen Pinselstrichen|streng geometrische Flächen in Grundfarben|Traumbilder mit unmöglichen Gegenständen|Der Name kommt von Monets Bild «Impression, soleil levant».
Welcher Schweizer Künstler ist für dünne, hohe Figuren bekannt?|Alberto Giacometti|Jean Tinguely|Ferdinand Hodler|Er stammt aus dem Bergell. Tinguely baute bewegte Maschinen aus Schrott.
Wer entwarf die Kapelle von Ronchamp und prägte die moderne Architektur?|Le Corbusier|Antoni Gaudí|Mario Botta|Er wurde in La Chaux-de-Fonds geboren. Von Gaudí stammt die Sagrada Família in Barcelona.
Was ist ein Fresko?|ein Bild auf frischem Putz|ein Bild aus Steinchen|ein Bild auf Glas|Die Farbe verbindet sich mit dem feuchten Kalk. Ein Bild aus Steinchen heisst Mosaik.
Welche drei Grundfarben mischst du beim Malen?|Rot, Gelb, Blau|Rot, Grün, Blau|Gelb, Grün, Violett|Rot, Grün, Blau gilt für Licht, zum Beispiel am Bildschirm. Drucker arbeiten mit Cyan, Magenta und Gelb.
Welche beiden Ballette schrieb Tschaikowsky?|Schwanensee und Nussknacker|Bolero und Carmen|Giselle und Romeo und Julia|Dazu kommt Dornröschen. Der Bolero ist von Ravel.
Was ist Pop-Art?|Kunst mit Motiven aus Werbung und Alltag|Musik, die oft in Hitparaden vorkommt|Kunst aus gefaltetem Papier und Karton|Andy Warhol druckte Suppendosen und Stars in Serie.
Wer schrieb und spielte «Bohemian Rhapsody»?|Queen|The Beatles|ABBA|Freddie Mercury schrieb das Lied 1975. Queen nahm in Montreux mehrere Alben auf.
Wie heisst die Kunst des schönen Schreibens?|Kalligrafie|Typografie|Stenografie|Typografie gestaltet gedruckte Schrift, Stenografie ist Kurzschrift.
Wie viele Linien hat ein Notensystem?|5|4|6|Töne darüber oder darunter bekommen Hilfslinien. Der Violinschlüssel zeigt das G.
Was macht eine Dirigentin im Konzert?|Sie gibt Tempo, Einsätze und Lautstärke an|Sie spielt die wichtigste Stimme|Sie schreibt die Noten|Die Hauptarbeit geschieht in den Proben: Dort entsteht die gemeinsame Deutung.
Welcher Stil gehört zu spitzen Bögen und hohen bunten Fenstern?|Gotik|Romanik|Barock|Romanik hat runde Bögen und dicke Mauern, Barock liebt Schwung und Gold.
Welche Künstlergruppe malte Traumwelten wie schmelzende Uhren?|Surrealismus|Expressionismus|Realismus|Die weichen Uhren stammen von Salvador Dalí, 1931.

# buch
Wer schrieb «Romeo und Julia»?|William Shakespeare|Johann Wolfgang von Goethe|Molière|Um 1595 in London. Der Stoff war schon aus Italien bekannt.
Von wem stammt «Faust»?|Johann Wolfgang von Goethe|Friedrich Schiller|Thomas Mann|Faust schliesst einen Pakt mit Mephisto. Goethe arbeitete rund 60 Jahre daran.
Wer schrieb «Der Besuch der alten Dame»?|Friedrich Dürrenmatt|Max Frisch|Bertolt Brecht|Eine reiche Frau bietet einer Stadt eine Milliarde für einen Mord. Von Frisch sind «Andorra» und «Homo faber».
In welcher Geschichte wacht Gregor Samsa als Ungeziefer auf?|Die Verwandlung|Der Prozess|Der Sandmann|Franz Kafka, 1915. Der Sandmann ist von E. T. A. Hoffmann.
Wer schrieb das berühmteste Tagebuch aus einem Versteck in Amsterdam?|Anne Frank|Sophie Scholl|Hannah Arendt|Sie versteckte sich mit ihrer Familie über zwei Jahre und starb 1945 im Konzentrationslager Bergen-Belsen.
Wovon handelt «1984» von George Orwell?|von einem Staat, der alle überwacht|von einer Reise ins All|von einer Schulklasse auf einer Insel|Von dort stammt «Big Brother». Erschienen ist das Buch 1949.
Was bedeutet die Redewendung «den Faden verlieren»?|nicht mehr wissen, was man sagen wollte|beim Zuhören die Geduld verlieren|eine Freundschaft langsam beenden|Sie erinnert an den Ariadnefaden, der Theseus aus dem Labyrinth führte.
Was ist eine Metapher?|ein bildhafter Ausdruck ohne «wie»|ein Vergleich mit «wie»|eine Übertreibung|«Ein Meer von Lichtern» ist eine Metapher, «hell wie die Sonne» ein Vergleich.
Aus welcher Sprache kommt das Wort «Schokolade» ursprünglich?|aus dem Nahuatl der Azteken|aus dem Französischen|aus dem Lateinischen|Auch Tomate und Avocado stammen aus dem Nahuatl.
Aus welcher Sprache stammen «Algebra» und «Alkohol»?|Arabisch|Griechisch|Persisch|Das «Al» ist der arabische Artikel. Arabische Gelehrte bewahrten und erweiterten das Wissen der Antike.
Welche Sprache hat weltweit am meisten Menschen als Muttersprache?|Mandarin-Chinesisch|Englisch|Spanisch|Englisch wird insgesamt am häufigsten gesprochen, aber von den meisten als Fremdsprache.
Was ist ein Euphemismus?|ein beschönigendes Wort|ein altes Wort|ein Schimpfwort|«Freisetzen» statt «entlassen»: Wer das erkennt, durchschaut Werbung und Politik besser.
Was ist ein Palindrom?|ein Wort, das rückwärts gleich lautet|ein Wort mit zwei Bedeutungen|ein erfundenes Wort|Zum Beispiel Rentner, Otto oder Anna.
Wer sammelte im 19. Jahrhundert deutsche Volksmärchen?|die Brüder Grimm|Hans Christian Andersen|Wilhelm Busch|Andersen war Däne und schrieb eigene Märchen, zum Beispiel «Die kleine Meerjungfrau».
Welches Werk erzählt die Irrfahrten eines Helden nach dem Trojanischen Krieg?|die Odyssee|die Ilias|die Aeneis|Odysseus braucht zehn Jahre bis nach Hause. Die Ilias handelt vom Krieg selber.
Was heisst «Carpe diem»?|Nutze den Tag|Der Würfel ist gefallen|Ich denke, also bin ich|Der Satz stammt vom römischen Dichter Horaz.
Wer schuf den Detektiv Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe|Holmes «stirbt» in der Schweiz, an den Reichenbachfällen bei Meiringen.
Welche Sprache ist keine indoeuropäische?|Ungarisch|Griechisch|Persisch|Ungarisch ist mit Finnisch und Estnisch verwandt.
Wer schrieb die «Harry Potter»-Bücher?|J. K. Rowling|Suzanne Collins|J. R. R. Tolkien|Mehrere Verlage lehnten das erste Buch ab. Tolkien schrieb «Der Herr der Ringe».
Was ist Ironie?|das Gegenteil von dem sagen, was man meint|eine Lüge, die niemand merkt|eine starke Untertreibung|«Tolles Wetter!» im Regen. Im Chat fehlt der Tonfall, darum kommt sie oft falsch an.
Wofür steht «z. B.»?|zum Beispiel|zum Bericht|zur Beachtung|Dazwischen steht im Deutschen ein Abstand, am besten ein schmaler.

# technik
Wer gilt als Erfinder des World Wide Web am CERN?|Tim Berners-Lee|Bill Gates|Steve Jobs|1989 in Genf. Das Web ist ein Dienst im Internet, nicht das Internet selber.
Was wandelt eine Solarzelle um?|Licht in Strom|Wärme in Licht|Strom in Wärme|Sonnenkollektoren dagegen erwärmen Wasser.
Welche Erfindung machte James Watt entscheidend besser?|die Dampfmaschine|das Telefon|die Glühlampe|Seine Verbesserung sparte viel Kohle. Die Einheit der Leistung heisst nach ihm.
Wer schrieb im 19. Jahrhundert das erste veröffentlichte Computerprogramm?|Ada Lovelace|Alan Turing|Grace Hopper|1843, für eine Maschine von Charles Babbage, die nie fertig wurde.
Wofür ist Alan Turing bekannt?|Grundlagen der Informatik und Entschlüsselung im Krieg|Berechnung der Flugbahn für den ersten Mondflug|Entdeckung der Doppelhelix in der DNA|Er half, die Enigma zu knacken. Der Turing-Test fragt, ob eine Maschine wie ein Mensch antworten kann.
Was bedeutet Open Source?|Der Programmtext ist offen und darf verändert werden|Das Programm läuft nur mit offener Internetverbindung|Das Programm darf man 30 Tage gratis testen|Linux und Firefox sind Beispiele. Viele Augen finden mehr Fehler.
Was macht ein Katalysator im Auto?|Er wandelt giftige Abgase um|Er spart Benzin|Er lädt die Batterie|Aus Kohlenmonoxid und Stickoxiden werden Kohlendioxid, Stickstoff und Wasser.
Welcher Stoff steckt in fast allen Computerchips?|Silizium|Kupfer|Gold|Silizium ist ein Halbleiter: Man kann genau steuern, wann Strom fliesst.
Wer entdeckte 1928 durch Zufall das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch|Ein Schimmelpilz tötete Bakterien in einer Schale. Gegen Viren hilft Penicillin nicht.
Wie funktioniert GPS?|durch Laufzeiten von Signalen mehrerer Satelliten|durch Kameras auf Satelliten, die dein Handy filmen|durch einen Kompass und gezählte Schritte im Handy|Dein Handy sendet dabei nichts an die Satelliten, es empfängt nur. Mindestens vier Satelliten braucht es.
Was macht ein Sprachmodell wie ein KI-Chatbot im Kern?|Es sagt wahrscheinliche nächste Wörter voraus|Es sucht Antworten in einer Datenbank|Es versteht die Welt wie ein Mensch|Darum klingt auch Falsches überzeugend. Wichtige Fakten immer nachprüfen.
Wofür erhielt Rosalind Franklin zu wenig Anerkennung?|für ihr Bild zur Struktur der DNA|für die Entdeckung des Radiums|für das Periodensystem|Ihre Röntgenaufnahme half Watson und Crick. Sie starb vor der Verleihung des Nobelpreises.
Welches Fahrzeug hob 1903 erstmals gesteuert und mit Motor ab?|das Flugzeug der Brüder Wright|der Zeppelin|der Ballon der Montgolfiers|Der erste Flug dauerte 12 Sekunden. Montgolfieren flogen schon 1783.
Was ist ein Algorithmus?|eine genaue Folge von Schritten|ein schneller Computer|eine geheime Formel|Auch ein Kochrezept ist ein Algorithmus. In Apps entscheidet er, was du siehst.
Warum explodieren Lithium-Akkus manchmal?|Ein Kurzschluss erhitzt sie stark|Sie enthalten Benzin|Sie werden zu langsam geladen|Beschädigte oder aufgeblähte Akkus gehören zur Sammelstelle, nie in den Kehricht.
Was ist an Kernfusion anders als an Kernspaltung?|Leichte Kerne verschmelzen|Schwere Kerne werden gespalten|Es entsteht keine Energie|So erzeugt die Sonne ihre Energie. Heutige Kernkraftwerke arbeiten mit Spaltung.
Wozu dient ein QR-Code?|Er speichert Daten als Muster aus Quadraten|Er verschlüsselt geheime Nachrichten|Er sendet Funksignale|Scanne unbekannte Codes vorsichtig: Sie können auf falsche Seiten führen.
Womit begann die moderne Impfung 1796?|mit Kuhpocken gegen Pocken|mit einem Mittel gegen die Pest|mit Penicillin|Edward Jenner beobachtete Melkerinnen. Seit 1980 gelten die Pocken als ausgerottet.
Welche Technik stürzte in den 1970er-Jahren die Schweizer Uhrenindustrie in eine Krise?|günstige Quarzuhren|günstige Taschenuhren|erste Smartwatches|Zehntausende Stellen gingen verloren. Ab 1983 half die Swatch aus der Krise.
Woraus wird Glas hergestellt?|vor allem aus Quarzsand|vor allem aus Kalk|vor allem aus Salz|Dazu kommen Soda und Kalk. Altglas spart Energie, weil es leichter schmilzt.

# natur
Welcher Planet ist der grösste im Sonnensystem?|Jupiter|Saturn|Erde|Alle anderen Planeten zusammen hätten in ihm Platz.
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Trotzdem ist die Venus heisser, wegen ihrer dichten Atmosphäre aus Kohlendioxid.
Wie viele Knochen hat ein erwachsener Mensch ungefähr?|206|106|406|Babys haben rund 300. Einige wachsen später zusammen.
Welches Organ ist das grösste des Menschen?|die Haut|die Leber|die Lunge|Sie schützt, kühlt und fühlt. Die Leber ist das grösste innere Organ.
Welches Gas macht den grössten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid|78 Prozent Stickstoff, 21 Prozent Sauerstoff, nur rund 0.04 Prozent Kohlendioxid.
Welches ist das grösste Tier, das je gelebt hat, soweit man weiss?|der Blauwal|der Argentinosaurus|der Afrikanische Elefant|Er wird rund 30 Meter lang und frisst winzigen Krill.
Was ist ein Lichtjahr?|eine Entfernung|eine Zeitspanne|eine Geschwindigkeit|Es ist die Strecke, die Licht in einem Jahr zurücklegt: rund 9.5 Billionen Kilometer.
Warum ist der Himmel blau?|Blaues Licht wird in der Luft stärker gestreut|Das Meer spiegelt sich in der Atmosphäre|Der Sauerstoff in der Luft ist blau gefärbt|Am Abend ist der Weg durch die Luft länger. Dann bleibt vor allem Rot übrig.
Welche Tiere sind wichtig für die Bestäubung vieler Obstbäume?|Bienen und Hummeln|Ameisen und Spinnen|Mücken und Fliegen allein|Nicht nur Honigbienen, auch Wildbienen. In der Schweiz sind viele Arten bedroht.
Was verursacht die Gezeiten hauptsächlich?|der Mond|der Wind|die Erdrotation allein|Auch die Sonne wirkt mit. Bei Voll- und Neumond sind die Unterschiede am grössten.
Welche Blutgruppe können im Notfall fast alle empfangen?|0 negativ|AB positiv|A positiv|Personen mit AB positiv können dagegen fast jedes Blut empfangen.
Was treibt den heutigen Klimawandel hauptsächlich an?|Treibhausgase aus fossilen Brennstoffen|Schwankungen der Sonnenaktivität|Asche und Gase aus Vulkanen|Vulkane setzen pro Jahr rund hundertmal weniger Kohlendioxid frei als wir Menschen.
Warum sind die Dinosaurier streng genommen nicht ausgestorben?|Vögel stammen von ihnen ab|Krokodile sind Dinosaurier|Einige leben in der Tiefsee|Vor 66 Millionen Jahren schlug ein Asteroid ein. Eine Gruppe gefiederter Dinosaurier überlebte: die Vögel.
Was unterscheidet Viren von Bakterien?|Viren brauchen fremde Zellen, um sich zu vermehren|Viren sind viel grösser als die meisten Bakterien|Viren sterben durch Antibiotika, Bakterien nicht|Darum helfen Antibiotika nicht gegen Grippe oder Schnupfen.
Welches Vitamin bildet die Haut mit Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A|Im Winter reicht das Licht in der Schweiz oft nicht aus.
Wie viel Schlaf brauchen Jugendliche pro Nacht ungefähr?|8 bis 10 Stunden|5 bis 6 Stunden|11 bis 13 Stunden|Im Schlaf festigt das Gehirn Gelerntes. In der Pubertät verschiebt sich die innere Uhr nach hinten.
Welches Metall ist bei Zimmertemperatur flüssig?|Quecksilber|Blei|Zinn|Es ist giftig. Darum gibt es keine neuen Quecksilberthermometer mehr zu kaufen.
Welches natürliche Mineral ist am härtesten?|Diamant|Quarz|Topas|Diamant besteht nur aus Kohlenstoff, genau wie Grafit im Bleistift.
Welche Theorie erklärt Erdbeben und Gebirge mit bewegten Platten?|Plattentektonik|Evolutionstheorie|Relativitätstheorie|Die Alpen entstanden, weil Afrika gegen Europa drückt. Sie heben sich noch heute.
Wie lange braucht die Erde für einen Umlauf um die Sonne?|gut 365 Tage|genau 360 Tage|gut 28 Tage|Weil es rund ein Vierteltag mehr ist, gibt es Schaltjahre.
Wer produziert im Meer am meisten Sauerstoff?|winzige Algen, das Phytoplankton|grosse Korallenriffe in den Tropen|Seegras in flachen Buchten|Rund die Hälfte der Fotosynthese der Erde geschieht im Meer.
Welche Farbe hat das Blut in deinen Venen?|dunkelrot|blau|violett|Es wirkt nur durch die Haut bläulich. Sauerstoffreiches Blut ist heller rot.

# geld
Was ist Inflation?|Preise steigen, Geld verliert an Wert|Löhne steigen schneller als Preise|Die Börse fällt|Bei 2 Prozent Teuerung pro Jahr hat Geld nach 35 Jahren nur noch rund die Hälfte an Kaufkraft.
Was ist der Unterschied zwischen brutto und netto beim Lohn?|Netto ist nach Abzügen|Brutto ist nach Abzügen|Netto ist vor Steuern und AHV|Abgezogen werden AHV, Arbeitslosenversicherung und später die Pensionskasse. Steuern zahlst du meist separat.
Was ist eine Aktie?|ein Anteil an einer Firma|ein Kredit an eine Firma|ein Sparkonto|Du verdienst am Gewinn mit, kannst aber auch verlieren. Ein Kredit an eine Firma heisst Obligation.
Was bedeutet Zinseszins?|Auch Zinsen bringen wieder Zinsen|Der Zins sinkt jedes Jahr|Zins auf ein Darlehen der Bank|Bei 5 Prozent verdoppelt sich Geld in rund 14 Jahren. Bei Schulden wirkt es gegen dich.
Was ist die Franchise bei der Krankenkasse?|der Betrag, den du pro Jahr zuerst selber zahlst|der Betrag, den du jeden Monat als Prämie zahlst|der Rabatt, den Gesunde am Jahresende erhalten|Kinder zahlen normalerweise keine. Als Erwachsene wählst du sie selber: je höher die Franchise, desto tiefer die Prämie.
Was ist die AHV?|die staatliche Altersvorsorge|eine private Bank|eine Autoversicherung|Wer arbeitet, zahlt für die heutigen Rentnerinnen und Rentner. Es gibt sie seit 1948.
Was ist ein Budget?|ein Plan für Einnahmen und Ausgaben|ein Kredit für grössere Anschaffungen|eine Liste aller Schulden|Beginn mit den festen Kosten, leg dann einen Betrag zum Sparen weg und verteil erst danach den Rest.
Wie viel kostet «Kauf jetzt, zahl später» wirklich?|oft mehr, wegen Gebühren und Mahnungen|immer gleich viel, nur später|meist weniger, dank den Raten|Viele kleine Raten verstecken den Gesamtpreis. Rechne alles zusammen, bevor du klickst.
Was ist Angebot und Nachfrage?|das, was Preise auf einem Markt bestimmt|das, was der Staat als Preis vorschreibt|das, was in der Werbung versprochen wird|Wollen viele dasselbe und gibt es wenig davon, steigt der Preis.
Woran erkennst du eine Phishing-Nachricht am ehesten?|Sie macht Druck und will Zugangsdaten|Sie kommt am Abend oder am Wochenende|Sie enthält ein Bild und einen Gruss|Banken fragen nie nach dem Passwort. Öffne die Seite selber statt über den Link.
Was ist das Bruttoinlandprodukt (BIP)?|der Wert aller in einem Jahr hergestellten Güter und Dienste|das ganze Vermögen, das ein Staat besitzt|die Summe aller Löhne und Renten in einem Land|Es misst nicht, wie gut es den Menschen geht oder wie es der Umwelt geht.
Was bedeutet «Fair Trade»?|faire Mindestpreise für Produzierende|besonders tiefe Preise für Kundinnen|Handel ohne Zölle zwischen Staaten|Achte auf unabhängige Labels. Eigene Werbesprüche einer Marke sind kein Beweis.
Was ist ein Monopol?|nur ein Anbieter auf dem Markt|sehr viele Anbieter|ein Brettspiel für zwei|Ohne Konkurrenz kann der Anbieter Preise bestimmen. Darum überwacht der Staat solche Märkte.
Wer gibt in der Schweiz die Banknoten heraus?|die Schweizerische Nationalbank|der Bundesrat|die Post|Sie steuert mit dem Leitzins auch, wie teuer Kredite sind.
Was heisst es, Risiken zu streuen?|Geld auf verschiedene Anlagen verteilen|alles auf die beste Aktie setzen|Geld zu Hause aufbewahren|Fällt eine Anlage, fangen andere den Verlust auf. Nicht alle Eier in einen Korb.
Wofür bezahlt man Mehrwertsteuer?|für fast alles, was man kauft|nur für teure Luxusartikel|nur für Waren aus dem Ausland|Für Lebensmittel, Bücher und Medikamente gilt in der Schweiz ein tieferer Satz.
Was ist eine Haftpflichtversicherung?|Sie zahlt, wenn du anderen einen Schaden zufügst|Sie zahlt, wenn dein eigenes Handy kaputtgeht|Sie zahlt, wenn du zum Arzt musst|Oft bist du über deine Familie mitversichert.
Was prüfst du bei einem Schnäppchen zuerst?|ob du es auch ohne Rabatt kaufen würdest|wie hoch der Rabatt in Prozent ist|ob andere es kaufen|Der durchgestrichene Preis ist ein Anker: Er lässt den neuen Preis klein aussehen.
Was unterscheidet eine Debitkarte von einer Kreditkarte?|Das Geld geht sofort vom Konto weg|Man braucht keine PIN|Sie gilt nur im Ausland|Bei der Kreditkarte bezahlst du später. So verliert man leichter die Übersicht.
Was ist Shrinkflation?|gleicher Preis, weniger Inhalt|gleicher Inhalt, höherer Preis|tieferer Preis, weniger Käufer|Vergleich immer den Preis pro 100 Gramm, er steht klein am Regal.

# glaube
Welche fünf gelten als Weltreligionen?|Christentum, Islam, Judentum, Hinduismus, Buddhismus|Christentum, Islam, Shinto, Taoismus, Judentum|Christentum, Islam, Hinduismus, Voodoo, Sikhismus|Judentum, Christentum und Islam berufen sich alle auf Abraham.
Wie heisst das heilige Buch des Islam?|Koran|Tora|Veden|Die Tora gehört zum Judentum, die Veden zum Hinduismus.
Was geschieht im Ramadan?|Gläubige fasten von der Morgendämmerung bis zum Abend|Gläubige reisen gemeinsam zur Kaaba nach Mekka|Gläubige verzichten einen Monat lang auf Fleisch|Am Ende steht das Fest des Fastenbrechens. Die Reise nach Mekka heisst Haddsch.
Was feiert das Christentum an Ostern?|die Auferstehung Jesu|die Geburt Jesu|die Taufe Jesu|Ostern ist am ersten Sonntag nach dem ersten Vollmond im Frühling.
Wie heisst der wöchentliche Ruhetag im Judentum?|Schabbat|Pessach|Chanukka|Er dauert von Freitagabend bis Samstagabend. Pessach erinnert an den Auszug aus Ägypten.
Wer war Siddhartha Gautama?|der Buddha|ein indischer König der Neuzeit|ein hinduistischer Gott|Er suchte einen Weg, Leiden zu überwinden. Buddha heisst «der Erwachte».
Was glauben Hinduismus und Buddhismus beide?|die Wiedergeburt|einen einzigen Gott|die Zehn Gebote|Karma meint: Handeln hat Folgen, auch über ein Leben hinaus.
Wer ist in der griechischen Mythologie der höchste Gott?|Zeus|Poseidon|Hades|Er herrscht über den Himmel, Poseidon über das Meer, Hades über die Unterwelt.
Wer ist Venus in der römischen Mythologie?|die Göttin der Liebe|die Göttin der Jagd|die Göttin der Weisheit|Bei den Griechen heisst sie Aphrodite. Göttin der Weisheit ist Athene oder Minerva.
Was ist eine Achillesferse?|eine einzige verwundbare Stelle|eine grosse Stärke|eine alte Sportverletzung|Seine Mutter tauchte Achilles in den Fluss Styx und hielt ihn dabei an der Ferse.
Was brachte Prometheus den Menschen?|das Feuer|den Wein|die Schrift|Zeus bestrafte ihn hart. Darum steht er für Mut und Fortschritt.
Was bedeutet «die Büchse der Pandora öffnen»?|Unheil auslösen, das sich nicht mehr stoppen lässt|ein Geschenk annehmen, das man nicht verdient hat|ein altes Geheimnis endlich verraten|Zuletzt blieb im Gefäss die Hoffnung zurück.
Wie heisst der nordische Gott mit dem Hammer?|Thor|Odin|Loki|Nach ihm, auf Deutsch Donar, heisst der Donnerstag.
Was ist ein Trojanisches Pferd?|ein Geschenk mit verstecktem Angriff|ein sehr schnelles Tier|ein Denkmal|So kamen die Griechen nach Troja hinein. Heute heisst so auch Schadsoftware.
Wie nennt man Menschen, die an keinen Gott glauben?|atheistisch|agnostisch|polytheistisch|Agnostisch heisst: Man hält die Frage für nicht beantwortbar. Polytheistisch heisst: viele Götter.
Was ist die Goldene Regel?|Behandle andere, wie du behandelt werden willst|Schweigen ist Gold|Wer zuerst kommt, mahlt zuerst|Sie findet sich in fast allen Religionen und Kulturen.
Welche Stadt ist für Judentum, Christentum und Islam heilig?|Jerusalem|Rom|Mekka|Klagemauer, Grabeskirche und Felsendom liegen nah beieinander.
Was ist Diwali?|ein Lichterfest im Hinduismus|ein Fastenmonat|ein japanisches Neujahr|Es feiert den Sieg des Lichts über die Dunkelheit, im Oktober oder November.
Was trennte sich in der Reformation?|die katholische und die reformierte Kirche|die christliche und die jüdische Religion|die Ostkirche und die Westkirche|In der Schweiz waren lange ganze Kantone entweder katholisch oder reformiert.
Was heisst Religionsfreiheit?|Jede Person darf glauben, auch nichts glauben|Es gibt keine Religion|Der Staat bestimmt eine Religion|Sie steht in der Bundesverfassung. Ab 16 entscheidest du in der Schweiz selber über deine Religion.

# medien
Was macht eine Quelle glaubwürdig?|Sie nennt Belege und wer dahintersteht|Sie hat viele Likes|Sie sieht professionell aus|Such eine zweite, unabhängige Quelle. Likes messen Aufmerksamkeit, nicht Wahrheit.
Was ist ein Deepfake?|ein echt wirkendes Bild oder Video aus dem Computer|ein sehr altes Foto, das neu gefärbt wurde|ein Chat, den niemand sonst lesen kann|Schau auf Hände, Schatten und Ton, und such das Original. Verbreite nichts, was du nicht geprüft hast.
Was ist eine Filterblase?|Man sieht vor allem, was zur eigenen Meinung passt|Man sieht nur Fotos, die bearbeitet wurden|Man sieht keine Werbung mehr, weil sie blockiert ist|Algorithmen zeigen, was dich länger bleiben lässt. Folg bewusst auch anderen Stimmen.
Eine Schlagzeile sagt: «Risiko verdoppelt!» Was fragst du zuerst?|Verdoppelt von wie viel auf wie viel?|Wer hat es geteilt?|Ist das Bild echt?|Von 1 auf 2 Fälle pro Million ist auch eine Verdoppelung, aber kaum ein Grund zur Sorge.
Was zeigt der Median?|den Wert genau in der Mitte|den häufigsten Wert|die Summe durch die Anzahl|Bei Löhnen ist er ehrlicher als der Durchschnitt, weil wenige sehr hohe Löhne ihn nicht verzerren.
Warum täuscht ein Balkendiagramm, dessen Achse bei 95 beginnt?|Kleine Unterschiede sehen riesig aus|Die Farben stimmen nicht|Es zeigt zu viele Werte|Schau immer zuerst auf die Achse, dann auf die Balken.
In Orten mit mehr Störchen gibt es mehr Geburten. Was heisst das?|Beides hängt wohl mit der ländlichen Lage zusammen|Störche haben einen Einfluss auf die Geburten|Familien mit Kindern füttern Störche|Zusammenhang ist nicht Ursache. Oft steckt ein drittes Merkmal dahinter.
Was ist bei einer Umfrage am wichtigsten?|wer befragt wurde und wie ausgewählt|dass möglichst viele freiwillig mitmachen|dass sie online und anonym ist|1000 gut ausgewählte Personen sagen mehr aus als 100 000, die freiwillig geklickt haben.
Was bedeutet das Urheberrecht für ein Foto im Internet?|Du brauchst meist eine Erlaubnis zum Veröffentlichen|Du darfst alles nutzen, was öffentlich im Netz steht|Du musst nur den Namen der Webseite angeben|Such nach Bildern mit freier Lizenz und nenne die Urheberin oder den Urheber.
Was ist ein Shitstorm?|eine Welle von empörten Kommentaren|ein Virus, das Nachrichten verschickt|ein Ausfall vieler Webseiten|Hinter jedem Profil steckt ein Mensch. Ein Klick weniger hilft mehr als ein Kommentar mehr.
Was unterscheidet Nachricht und Kommentar?|Die Nachricht berichtet, der Kommentar bewertet|Die Nachricht ist länger|Der Kommentar steht nur online|Gute Medien kennzeichnen Meinung deutlich.
Wie viele Nullen hat eine Milliarde?|9|6|12|Eine Million Sekunden sind rund 12 Tage, eine Milliarde Sekunden rund 32 Jahre.
Auf Englisch heisst Milliarde «billion». Was ist dann eine deutsche Billion?|trillion|billion|million|Das führt in Nachrichten oft zu Fehlern um den Faktor tausend.
Was tut ein guter Faktencheck?|Er sucht die ursprüngliche Quelle|Er fragt Freundinnen|Er zählt die Treffer in der Suche|Oft wurde ein Zitat gekürzt oder ein Bild aus dem Zusammenhang gerissen.
Warum sind viele Apps gratis?|Sie verdienen mit Werbung und Daten|Der Staat bezahlt sie|Sie kosten nichts in der Herstellung|Wenn du nichts bezahlst, bezahlst du oft mit Aufmerksamkeit.
Was darfst du mit einem Foto einer Freundin ohne ihr Einverständnis nicht?|es veröffentlichen|es anschauen|es löschen|Das Recht am eigenen Bild gehört ihr. Frag immer zuerst.
Was ist Clickbait?|eine Überschrift, die mehr verspricht als der Text hält|ein Link, der ein Programm auf dein Handy lädt|eine Werbung, die man nicht überspringen kann|«Du glaubst nicht, was dann geschah» ist ein typisches Beispiel.
Eine Studie mit 12 Personen zeigt einen Effekt. Wie sicher ist das?|nicht sehr sicher, die Gruppe ist zu klein|sehr sicher, denn ein Effekt ist ein Effekt|sicher falsch, Studien brauchen Tausende|Erst wenn andere Forschende dasselbe mit mehr Personen finden, wird es überzeugend.
Wie heisst die Technik, mit der Webseiten dich wiedererkennen?|Cookies|Cache|Pixelart|Notwendige Cookies genügen fast immer. «Alle akzeptieren» ist selten nötig.
Welche Angabe fehlt in «9 von 10 empfehlen dieses Produkt»?|wer gefragt wurde und wie|der Name des Produkts|die Prozentzahl|Vielleicht waren es zehn Angestellte der Firma.
`;
