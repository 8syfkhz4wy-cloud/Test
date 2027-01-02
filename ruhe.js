// Ruhe: Stress-Check, Sorgen sortieren und geführte Entspannung im Bereich Mental, dazu zwölf Tipps zum Thema.
// Steht vor bot.js, damit der Lernbot die Tipps kennt.
{
const $ = id => document.getElementById(id), esc = Satz.esc;

// [Thema, Titel, Text, Übung, Frage, richtig, falsch, falsch, Erklärung], Artikel, Warum das wirkt
const NEU = [
[["Stress","Stress ist ein Alarm","Bei Stress macht dich dein Körper bereit für Leistung: Puls und Atmung werden schneller, die Muskeln spannen sich an. Kurz hilft das. Mühsam wird es, wenn der Alarm nie mehr ausgeht.","Merk dir dein erstes Zeichen: Nacken, Bauch, Kiefer oder Gedanken? Mach beim nächsten Mal genau dann eine kurze Pause.","Wann wird Stress zum Problem?","wenn die Erholung fehlt","sobald der Puls steigt","schon vor einer Prüfung","Anspannung und Erholung gehören zusammen. Fehlt die Erholung, zehrt Stress an dir."],"Stressreaktion","Adrenalin wirkt in Sekunden, Cortisol nach einigen Minuten. Beide stellen Energie bereit. Danach bremst der Körper selber wieder, aber nur, wenn der Auslöser aufhört oder du ihm eine Pause gibst."],
[["Stress","Drei Hebel gegen Stress","Du kannst an drei Stellen ansetzen: am Auslöser, an deinen Gedanken und an deiner Erholung. Meist ist einer davon gerade leicht zu bewegen.","Nimm etwas, das dich stresst, und schreib zu jedem Hebel eine Idee auf. Setz die leichteste heute um.","Du teilst ein grosses Projekt in kleine Schritte. Welcher Hebel ist das?","der Auslöser","die Gedanken","die Erholung","Du änderst die Aufgabe selbst, darum wird der Auslöser kleiner."],"Stressmanagement","Die Einteilung stammt aus Kursen des Psychologen Gert Kaluza: Er spricht von instrumenteller, mentaler und regenerativer Stresskompetenz. Wer mehrere Wege kennt, findet eher einen, der zur Situation passt."],
[["Stress","Eins nach dem anderen","Zwei Denkaufgaben gleichzeitig gehen nicht. Dein Kopf springt hin und her, und jeder Sprung kostet Zeit und Kraft.","Schreib alles auf einen Zettel. Kreis eine Sache ein und mach 20 Minuten nur die.","Du hast fünf Aufgaben offen. Womit entlastest du deinen Kopf?","alle aufschreiben, mit einer beginnen","alle ein bisschen anfangen","an alle gleichzeitig denken","Was auf dem Papier steht, musst du nicht mehr im Kopf behalten."],"Multitasking","Beim Wechseln zwischen Aufgaben wirst du messbar langsamer und machst mehr Fehler. Offene Aufgaben drängen sich ausserdem in die Gedanken. In Versuchen half schon ein klarer Plan, wann man sie erledigt (Masicampo und Baumeister, 2011)."],
[["Stress","Ruhe vor dem Handy","Jede Meldung reisst dich kurz heraus, auch wenn du nicht antwortest. Feste Zeiten geben dir die Kontrolle zurück.","Schalt heute alle Meldungen aus, die nicht von Menschen kommen. Schau zu drei festen Zeiten nach.","Was senkt den Stress durchs Handy am ehesten?","zu festen Zeiten nachschauen","jede Meldung sofort lesen","das Handy umgedreht hinlegen und horchen","Du entscheidest, wann du schaust, und nicht das Handy."],"Benachrichtigung","In einem Versuch prüften Erwachsene ihre E-Mails eine Woche lang nur dreimal am Tag. Sie fühlten sich weniger gestresst als in der Woche, in der sie so oft schauten, wie sie wollten (Kushlev und Dunn, 2015)."],
[["Stress","Denk den Stress um","Herzklopfen heisst nicht, dass etwas schiefgeht. Dein Körper schickt gerade mehr Sauerstoff zu Hirn und Muskeln.","Sag beim nächsten Herzklopfen: «Mein Körper hilft mir gerade.» Atme lang aus und leg los.","Dein Herz klopft vor dem Vortrag. Welcher Gedanke hilft?","«Mein Körper macht sich bereit.»","«Jetzt geht alles schief.»","«Ich darf nicht nervös sein.»","Wer die Aufregung als Hilfe sieht, kann sie besser nutzen."],"Kognitive Umstrukturierung","In Versuchen lernten Leute vor einer Prüfung, Aufregung als nützlich zu sehen. Sie schnitten in Mathematik besser ab als die Vergleichsgruppe (Jamieson, 2010). Der Effekt ist nicht riesig, aber die Übung kostet nichts."],
[["Stress","Reden macht leichter","Ein Problem, das du aussprichst, bekommt Umrisse. Oft reicht jemand, der zuhört, auch ohne Lösung.","Sag jemandem heute einen Satz: «Mich stresst gerade, dass …» Sag dazu, ob du Rat willst oder nur ein Ohr.","Du willst nur erzählen und keine Ratschläge. Was hilft?","es vorher sagen","nichts erzählen","warten, bis es jemand merkt","So weiss dein Gegenüber, was dir guttut."],"Soziale Unterstützung","In einem Versuch hatten Leute vor einem Auftritt weniger Stresshormone im Speichel, wenn vorher ihre beste Freundin oder ihr bester Freund bei ihnen war (Heinrichs, 2003)."],
[["Entspannung","Der doppelte Atemzug","Atme durch die Nase ein, nimm obendrauf noch einen kleinen Schluck Luft und atme lang durch den Mund aus. Das geht überall, sogar im Klassenzimmer.","Mach drei doppelte Atemzüge. Oder wähl oben bei der Atemübung «Seufzer» für zwei Minuten.","Was kommt nach dem zweiten kleinen Einatmen?","ein langes Ausatmen","die Luft lange anhalten","schnelles Hecheln","Das lange Ausatmen beruhigt den Puls."],"Seufzer","Dein Körper seufzt von selber alle paar Minuten, um zusammengefallene Lungenbläschen zu öffnen. In einer Studie hob fünf Minuten Üben am Tag die Stimmung stärker als eine Achtsamkeitsübung (Balban, 2023)."],
[["Entspannung","Entspannen braucht Übung","Wer nur im Notfall entspannt, findet es schwer. Übst du an ruhigen Tagen, klappt es auch, wenn es zählt.","Wähl eine Übung unter «Entspannen» und mach sie diese Woche jeden Tag zur gleichen Zeit.","Wann lernst du eine Entspannungsübung am besten?","an ruhigen Tagen","erst mitten in der Prüfung","nur wenn du krank bist","Dann ist sie vertraut, wenn du sie brauchst."],"Entspannungsverfahren","Entspannung ist eine Fertigkeit wie Velofahren. In Kursen übt man deshalb über mehrere Wochen täglich, und mit der Zeit genügt oft ein kurzes Zeichen, etwa ein Wort oder ein Atemzug."],
[["Entspannung","Zwanzig Minuten im Grünen","Ein Park, ein Waldrand oder ein Baum vor dem Fenster: Natur beruhigt, auch wenn du nur sitzt.","Geh heute 20 Minuten nach draussen, ohne Kopfhörer. Such drei verschiedene Grüntöne.","Was beruhigt nach der Schule besonders gut?","eine Runde im Grünen","eine Stunde Kurzvideos","gleich die nächste Aufgabe","Licht, Bewegung und Ruhe wirken zusammen."],"Waldbaden","In einer Studie sank das Stresshormon Cortisol am schnellsten, wenn Leute 20 bis 30 Minuten in der Natur verbrachten (Hunter, 2019). Weit weg musst du dafür nicht."],
[["Entspannung","Kurze Pausen zählen","Schon ein paar Minuten bringen Energie zurück. Am besten machst du etwas anderes als vorher: Nach dem Sitzen hilft Bewegung, nach dem Bildschirm der Blick in die Ferne.","Steh jetzt auf, streck dich und schau eine Minute aus dem Fenster.","Du hast lange am Bildschirm gelernt. Welche Pause erholt am meisten?","aufstehen und in die Ferne schauen","am Handy scrollen","ein anderes Fach am Bildschirm","Körper und Augen bekommen, was ihnen gefehlt hat."],"Pause","Eine Auswertung von 22 Untersuchungen fand: Pausen bis zehn Minuten machen wacher und weniger müde (Albulescu, 2022). Nach schweren Denkaufgaben braucht der Kopf eher eine längere."],
[["Entspannung","Der Zettel neben dem Bett","Im Bett kreisen Gedanken gern um morgen. Auf Papier müssen sie nicht mehr kreisen.","Schreib heute vor dem Schlafen fünf Minuten lang auf, was morgen ansteht. Dann Licht aus.","Was hilft, wenn du im Bett an morgen denkst?","eine kurze Liste schreiben","nochmals Nachrichten lesen","alles im Kopf durchgehen","Was auf der Liste steht, geht nicht verloren."],"Einschlafen","In einem Schlaflabor schliefen Leute, die eine Liste für die nächsten Tage schrieben, im Schnitt neun Minuten schneller ein als solche, die Erledigtes notierten (Scullin, 2018)."],
[["Entspannung","Musik für die Stimmung","Langsame, ruhige Musik kann den Körper mitnehmen. Am besten wirkt, was dir selber gefällt.","Mach eine Liste mit fünf ruhigen Liedern. Hör eines davon ganz, ohne etwas anderes zu tun.","Welche Musik entspannt dich wahrscheinlich am meisten?","ruhige, die du magst","irgendeine, Hauptsache laut","nur klassische","Der eigene Geschmack zählt mit."],"Musiktherapie","Zusammenfassungen vieler Studien zeigen, dass Musik Anspannung und Puls etwas senken kann (de Witte, 2020). Langsame Musik mit 60 bis 90 Schlägen pro Minute wirkte dabei etwas stärker."]
];
for (const [tip, artikel, warum] of NEU) { TIPS.mental.push(tip); QUELLEN.mental.push(artikel); WARUM.push(warum); }

// ---- Geführte Übungen ---- [Titel, Farbe, Wofür, Schritte [Sekunden, Text]]
const LOS = [12, 'Mach es dir bequem, im Sitzen oder Liegen. Schliess die Augen, wenn du magst.'], ZURUECK = [[14, 'Komm langsam zurück. Beweg Finger und Zehen.'], [12, 'Streck dich, atme tief ein und öffne die Augen.']];
const spann = (wie, los) => [[8, `${wie} Halte die Spannung.`], [18, `Und loslassen. ${los}`]];
const UEBUNGEN = {
  muskeln: ['Muskeln lösen', 'chemie', 'Anspannen und loslassen', [LOS, [14, 'Du spannst gleich einen Körperteil nach dem anderen an, ungefähr halb so fest, wie du könntest. Was wehtut, lässt du aus.'],
    ...spann('Ball beide Hände zu Fäusten.', 'Spür, wie die Wärme in die Finger fliesst.'), ...spann('Beug die Arme und spann die Oberarme an.', 'Lass die Arme schwer werden.'), ...spann('Zieh die Schultern zu den Ohren.', 'Lass sie fallen, tiefer als vorher.'), ...spann('Kneif die Augen zu und rümpf die Nase.', 'Die Stirn wird glatt, der Kiefer locker.'), ...spann('Zieh den Bauch ein.', 'Der Atem fliesst wieder frei.'), ...spann('Press die Knie zusammen und spann die Oberschenkel an.', 'Die Beine sinken in die Unterlage.'), ...spann('Zieh die Zehen zu dir hin.', 'Die Füsse sind ganz locker.'),
    [20, 'Geh in Gedanken nochmals durch den Körper. Wo noch etwas fest ist, lass beim Ausatmen los.'], ...ZURUECK]],
  koerper: ['Körperreise', 'biologie', 'Vom Fuss bis zum Kopf spüren', [LOS, [16, 'Atme dreimal ruhig ein und lang aus. Du musst nichts verändern, nur wahrnehmen.'], [20, 'Geh mit der Aufmerksamkeit zu den Füssen. Sind sie warm oder kalt? Was berühren sie?'], [20, 'Wander zu den Unterschenkeln und Knien. Spür ihr Gewicht.'], [20, 'Weiter zu den Oberschenkeln und zum Becken. Lass sie von der Unterlage tragen.'], [20, 'Spür deinen Bauch. Er hebt sich beim Einatmen und senkt sich beim Ausatmen.'], [20, 'Geh zum Rücken. Welche Stellen liegen auf, welche nicht?'], [20, 'Spür die Hände, jeden Finger einzeln. Dann die Arme bis zu den Schultern.'], [20, 'Weiter zum Nacken und zum Kiefer. Lass die Zunge locker liegen.'], [18, 'Nimm Augen, Stirn und Kopfhaut wahr.'], [22, 'Spür jetzt den ganzen Körper auf einmal. Schweifen die Gedanken ab, ist das normal. Komm einfach zurück.'], ...ZURUECK]],
  ruheort: ['Dein Ruheort', 'physik', 'Eine Reise im Kopf', [LOS, [16, 'Stell dir einen Ort vor, an dem du dich sicher und wohl fühlst. Es darf ein echter oder ein erfundener sein.'], [20, 'Schau dich um. Was siehst du? Welche Farben gibt es hier?'], [20, 'Hör genau hin. Vielleicht Wind, Wasser, Vögel oder einfach Stille.'], [20, 'Was spürst du auf der Haut? Sonne, einen warmen Pullover, Sand unter den Füssen?'], [18, 'Wonach riecht es an deinem Ort?'], [20, 'Such dir einen Platz und setz oder leg dich hin. Hier will niemand etwas von dir.'], [24, 'Bleib noch ein wenig. Atme die Ruhe ein und lass beim Ausatmen los, was drückt.'], [16, 'Leg Daumen und Zeigefinger aneinander. Dieses Zeichen erinnert dich später an deinen Ort.'], ...ZURUECK]],
  schwer: ['Schwere und Wärme', 'mathe', 'Aus dem autogenen Training', [LOS, [16, 'Sprich die Sätze in Gedanken mit, langsam und freundlich. Erzwing nichts.'], [18, 'Ich bin ganz ruhig.'], [22, 'Mein rechter Arm ist schwer. Ganz schwer.'], [22, 'Mein linker Arm ist schwer. Beide Arme sind schwer.'], [22, 'Meine Beine sind schwer und ruhen.'], [22, 'Meine Hände sind warm. Angenehm warm.'], [22, 'Mein Atem geht ruhig. Es atmet von allein.'], [18, 'Ich bin ganz ruhig und gelöst.'], [12, 'Jetzt wieder wach werden: Ball die Hände zu Fäusten und beug kräftig die Arme.'], [12, 'Atme tief ein, streck dich und öffne die Augen.']]],
  gedanken: ['Gedanken ziehen lassen', 'informatik', 'Wenn der Kopf nicht stillsteht', [LOS, [16, 'Stell dir einen Bach vor. Auf dem Wasser treiben Blätter vorbei.'], [20, 'Kommt ein Gedanke, leg ihn auf ein Blatt. Schau zu, wie es weiterschwimmt.'], [24, 'Auch schöne Gedanken legst du auf ein Blatt. Du musst keinen festhalten und keinen wegstossen.'], [24, 'Bleibt ein Blatt hängen, ist das in Ordnung. Es schwimmt weiter, wann es will.'], [20, 'Bist du mit einem Gedanken mitgeschwommen? Komm zurück ans Ufer. Genau das ist die Übung.'], [24, 'Schau dem Bach noch eine Weile zu.'], ...ZURUECK]],
  sinne: ['Fünf Sinne', 'matura', 'Schnell zurück ins Hier und Jetzt', [[10, 'Stell beide Füsse auf den Boden und lass die Augen offen.'], [25, 'Such fünf Dinge, die du siehst. Benenn sie leise oder im Kopf.'], [20, 'Spür vier Dinge: Stoff, Stuhl, Boden, Luft.'], [18, 'Hör auf drei Geräusche, nahe oder ferne.'], [14, 'Riech zwei Dinge. Findest du keine, denk an zwei Düfte, die du magst.'], [12, 'Schmeck eine Sache. Ein Schluck Wasser zählt auch.'], [14, 'Atme lang aus. Du bist hier, und dieser Moment ist zu schaffen.']]],
  nacken: ['Nacken und Augen', 'styling', 'Pause vom Lernen und vom Bildschirm', [[10, 'Setz dich aufrecht hin, beide Füsse am Boden. Beweg dich langsam und nur so weit, wie es guttut.'], [15, 'Kreis die Schultern gross nach hinten.'], [18, 'Neig das rechte Ohr zur rechten Schulter. Spür die Dehnung links am Hals.'], [18, 'Komm zur Mitte und neig das linke Ohr zur linken Schulter.'], [15, 'Dreh den Kopf langsam nach rechts, dann nach links.'], [18, 'Verschränk die Hände, dreh die Handflächen nach oben und streck dich zur Decke.'], [20, 'Schau zum weitesten Punkt vor dem Fenster. Blinzle ein paarmal.'], [20, 'Reib die Hände warm und leg sie gewölbt über die geschlossenen Augen.'], [12, 'Hände weg, Augen auf, einmal tief durchatmen. Weiter geht es.']]],
  schlaf: ['Einschlafen', 'beauty', 'Im Bett, Licht aus', [[14, 'Leg dich bequem hin und das Handy mit dem Bildschirm nach unten neben dich. Sperr es nicht, sonst kann das Vorlesen stoppen.'], [22, 'Atme ruhig ein und lang aus. Mit jedem Ausatmen sinkst du etwas tiefer in die Matratze.'], [22, 'Der Tag ist vorbei. Was offen ist, wartet bis morgen.'], [22, 'Deine Füsse und Beine werden schwer.'], [22, 'Dein Bauch wird weich. Der Rücken liegt breit auf.'], [22, 'Deine Schultern sinken, die Arme werden schwer.'], [22, 'Die Stirn ist glatt, der Kiefer locker, die Augen ruhen.'], [30, 'Zähl beim Ausatmen rückwärts von zehn bis eins. Verzählst du dich, fang gemütlich wieder an.'], [30, 'Du musst nicht schlafen. Einfach daliegen und ausruhen genügt.'], [20, 'Gute Nacht.']]]
};
const minuten = k => { const m = Math.round(UEBUNGEN[k][3].reduce((s, x) => s + x[0], 0) / 60); return m + (m === 1 ? ' Minute' : ' Minuten'); };
const knopf = (k, cls = '') => `<button type="button" class="${cls}" data-ruhe="${k}">${UEBUNGEN[k][0]}, ${minuten(k)}</button>`;

// Ablauf nach der Uhr, damit er auch stimmt, wenn der Browser im Hintergrund langsamer tickt
let lauf = null, laut = false, wach = null;
const wachen = an => { wach?.then(l => l?.release()).catch(() => {}); wach = an ? navigator.wakeLock?.request('screen').catch(() => null) : null; };
const still = () => window.speechSynthesis?.cancel();
function sprich(t) { if (!laut || !window.speechSynthesis) return; still(); const u = new SpeechSynthesisUtterance(t); u.lang = 'de-DE'; u.rate = .85; speechSynthesis.speak(u); }
function zeig(sagen) {
  const s = UEBUNGEN[lauf.k][3], ende = lauf.i >= s.length;
  $('ruhetext').textContent = ende ? 'Geschafft. Wie fühlst du dich jetzt?' : s[lauf.i][1];
  $('ruhezahl').textContent = ende ? 'Übung beendet' : `Schritt ${lauf.i + 1} von ${s.length}`;
  $('ruhepause').textContent = ende ? 'Nochmals' : lauf.t ? 'Pause' : 'Weiter'; $('ruhevor').disabled = ende; $('ruheback').disabled = !lauf.i;
  $('ruhezu').textContent = ende ? 'Fertig' : 'Beenden';
  balken(); if (sagen) sprich($('ruhetext').textContent);
}
function balken() { const s = UEBUNGEN[lauf.k][3], all = s.reduce((a, x) => a + x[0], 0), da = s.slice(0, lauf.i).reduce((a, x) => a + x[0], 0) + lauf.da / 1000; $('ruhebar').style.width = Math.min(100, da / all * 100) + '%'; }
function tick() {
  const s = UEBUNGEN[lauf.k][3], jetzt = Date.now(), i = lauf.i; lauf.da += jetzt - lauf.zuletzt; lauf.zuletzt = jetzt;
  while (lauf.i < s.length && lauf.da >= s[lauf.i][0] * 1000) { lauf.da -= s[lauf.i][0] * 1000; lauf.i++; }
  if (lauf.i >= s.length) { halt(); lauf.da = 0; api.active(); api.save(); }
  lauf.i === i ? balken() : zeig(true);
}
const halt = () => { clearInterval(lauf.t); lauf.t = 0; wachen(false); }, los = () => { lauf.zuletzt = Date.now(); lauf.t = setInterval(tick, 250); wachen(true); };
function starte(k) {
  if (lauf) halt(); lauf = { k, i: 0, da: 0, t: 0 }; $('ruheart').textContent = UEBUNGEN[k][0]; $('ruhe').style.setProperty('--ton', `var(--${UEBUNGEN[k][1]})`);
  if (!$('ruhe').open) $('ruhe').showModal(); los(); zeig(true); $('ruhepause').focus({ preventScroll: true });
}
function stop() { if (!lauf) return; halt(); still(); lauf = null; if ($('ruhe').open) $('ruhe').close(); }
const sprung = d => { const an = !!lauf.t; lauf.i = Math.max(0, lauf.i + d); lauf.da = 0; if (lauf.i >= UEBUNGEN[lauf.k][3].length) halt(); zeig(an); }; // In der Pause bleibt es still

// ---- Stress-Check ---- Wert von 0 bis 10 pro Tag, bleibt auf dem Gerät
let api, grund = '';
const GRUND = {
  pruefung: ['Prüfungen', 'Teil den Stoff heute in drei Portionen und fang mit der kleinsten an. Unter <a href="#pruefungen">Prüfungen</a> macht dir die App einen Plan.'],
  viel: ['Zu viel auf einmal', 'Schreib alles in die Liste unten und such dir eine einzige Sache für heute aus. Der Rest darf warten.'],
  menschen: ['Streit oder Ärger', 'Warte mit der Antwort, bis du ruhiger bist. Sag dann, wie es dir geht: «Ich war verletzt, als …»'],
  schlaf: ['Zu wenig Schlaf', 'Leg heute eine Zeit fest, ab der das Handy draussen bleibt. Eine Stunde früher ins Bett wirkt mehr als jeder Trick.'],
  vergleich: ['Handy und Vergleiche', 'Schalt die Meldungen für heute aus. Du siehst dort die besten Momente der anderen, nicht ihren Alltag.'],
  unklar: ['Weiss nicht', 'Das ist in Ordnung. Schreib fünf Minuten lang alles auf, was dir durch den Kopf geht, ohne zu sortieren.']
};
const WORT = ['ganz entspannt', 'ganz entspannt', 'entspannt', 'entspannt', 'leicht angespannt', 'leicht angespannt', 'angespannt', 'angespannt', 'sehr gestresst', 'sehr gestresst', 'am Limit'];
const hilfe = 'Pro Juventute hört dir rund um die Uhr zu, gratis und vertraulich: <a href="tel:147">147</a>.';
function rat(n) {
  const uebung = n >= 8 ? ['sinne', 'muskeln'] : n >= 4 ? ['muskeln', 'gedanken'] : ['koerper', 'ruheort'], db = api.db(), t = api.today();
  if (grund === 'schlaf') uebung[1] = 'schlaf';
  const hoch = Array.from({ length: 7 }, (_, i) => db.stress[t - i]).filter(x => x >= 8).length;
  return `<p><b>${n >= 8 ? 'Das ist viel. Zuerst der Körper, dann das Problem.' : n >= 4 ? 'Etwas Anspannung. Eine kurze Pause bringt jetzt viel.' : 'Schön ruhig. Der beste Moment, um Entspannung zu üben.'}</b></p><div class="row">${uebung.map((k, i) => knopf(k, i ? 'line' : 'main')).join('')}</div>
${grund ? `<p>${GRUND[grund][1]}</p>` : ''}${hoch >= 3 ? `<p>Du warst diese Woche an ${hoch} Tagen sehr gestresst. Das musst du nicht allein tragen: Sprich mit jemandem, dem du vertraust, oder mit der Beratung an deiner Schule. ${hilfe}</p>` : n >= 8 ? `<p>Hält es an oder wird es dir zu viel, sprich mit jemandem, dem du vertraust. ${hilfe}</p>` : ''}`;
}
const tagName = d => new Date(d * 864e5).toLocaleDateString('de-CH', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'numeric' });
function verlauf() {
  const db = api.db(), t = api.today(), tage = Array.from({ length: 14 }, (_, i) => t - 13 + i), da = tage.filter(d => d in db.stress); $('stressverlauf').hidden = da.length < 2; if (da.length < 2) return;
  const schnitt = da.reduce((s, d) => s + db.stress[d], 0) / da.length;
  $('stressverlauf').innerHTML = `<h3>Deine letzten 14 Tage</h3><div class="tage" role="img" aria-label="${da.map(d => `${tagName(d)}: ${db.stress[d]} von 10`).join(', ')}">${tage.map(d => `<span title="${tagName(d)}: ${d in db.stress ? db.stress[d] + ' von 10' : 'kein Eintrag'}">${d in db.stress ? `<b>${db.stress[d]}</b><i style="height:${4 + db.stress[d] * 7.6}px"></i>` : '<i class="leer"></i>'}<small>${new Date(d * 864e5).getUTCDate()}</small></span>`).join('')}</div><p class="lead">Im Schnitt ${schnitt.toFixed(1).replace(/\.0$/, '')} von 10. Schau, was an ruhigen Tagen anders war.</p>`;
}
const regler = () => { const n = +$('stress').value; $('stresswert').textContent = `${n} von 10, ${WORT[n]}`; $('stress').setAttribute('aria-valuetext', $('stresswert').textContent); };
const gruende = () => { $('stressgrund').innerHTML = Object.entries(GRUND).map(([k, [t]]) => `<button type="button" data-grund="${k}" aria-pressed="${grund === k}">${t}</button>`).join(''); };

// ---- Sorgen sortieren ----
function liste() {
  const l = api.db().sorgen, teil = (k, titel, leer, fertig) => `<div><h3>${titel}</h3>${l.some(x => x.k === k) ? `<ul>${l.map((x, i) => x.k === k ? `<li><span>${esc(x.t)}</span><button type="button" class="line" data-sorge="${i}" aria-label="${fertig}: ${esc(x.t)}">${fertig}</button></li>` : '').join('')}</ul>` : `<p>${leer}</p>`}</div>`;
  $('sorgen').hidden = !l.length;
  $('sorgen').innerHTML = teil(1, 'Das packe ich an', 'Noch nichts. Gibt es einen kleinen Teil, den du ändern kannst?', 'Erledigt') + teil(0, 'Das lasse ich los', 'Noch nichts.', 'Loslassen');
}

const plain = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
window.Ruhe = {
  UEBUNGEN, stop, minuten,
  init(a) {
    api = a; const db = api.db(); Object.assign(db, Ruhe.clean(db));
    $('uebungen').innerHTML = Object.entries(UEBUNGEN).map(([k, [t, c, w]]) => `<button type="button" data-ruhe="${k}" style="background-color:var(--${c})"><b>${t}</b><small>${w}<br>${minuten(k)}</small></button>`).join('');
    if (!window.speechSynthesis) $('ruhelaut').hidden = true;
    $('stress').oninput = regler;
    $('stressform').onsubmit = e => { e.preventDefault(); const n = +$('stress').value; api.db().stress[api.today()] = n; api.active(); api.save(); $('stressrat').innerHTML = rat(n); $('stressrat').hidden = false; verlauf(); };
    $('sorgenform').onsubmit = e => {
      e.preventDefault(); const t = $('sorge').value.trim(), l = api.db().sorgen; if (!t) return;
      l.unshift({ t, k: +(e.submitter?.value ?? 1) }); l.length = Math.min(l.length, 40); api.active(); api.save(); e.target.reset(); liste(); $('sorge').focus({ preventScroll: true });
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-ruhe],[data-grund],[data-sorge]'); if (!b) return; const d = b.dataset;
      if (d.ruhe) { api.atemstop(); starte(d.ruhe); }
      if (d.grund) { grund = grund === d.grund ? '' : d.grund; gruende(); $('stressgrund').querySelector(`[data-grund="${d.grund}"]`).focus(); if (!$('stressrat').hidden) $('stressrat').innerHTML = rat(api.db().stress[api.today()] ?? +$('stress').value); }
      if (d.sorge) { if (b.textContent === 'Erledigt') api.burst(b); api.db().sorgen.splice(+d.sorge, 1); api.save(); liste(); $('sorge').focus({ preventScroll: true }); }
    });
    $('ruhepause').onclick = () => { if (lauf.i >= UEBUNGEN[lauf.k][3].length) return starte(lauf.k); if (lauf.t) { halt(); still(); zeig(); } else { los(); zeig(true); } };
    $('ruhevor').onclick = () => sprung(1); $('ruheback').onclick = () => sprung(-1); $('ruhezu').onclick = stop; $('ruhe').addEventListener('close', () => { if (!$('ruhe').open) stop(); });
    $('ruhelaut').onclick = () => { laut = !laut; $('ruhelaut').setAttribute('aria-pressed', laut); laut ? sprich($('ruhetext').textContent) : still(); };
  },
  draw() { const n = api.db().stress[api.today()]; if (n != null && $('stressrat').hidden) $('stress').value = n; regler(); gruende(); verlauf(); liste(); },
  // Direkt zu einem Teil springen: #mental/stress, #mental/entspannen
  spot() { const ziele = { stress: 'stressteil', entspannen: 'entspannen', stark: 'stark' }, k = location.hash.split('/')[1] || '', el = Object.hasOwn(ziele, k) && ziele[k]; if (el && location.hash.startsWith('#mental/')) $(el).scrollIntoView({ block: 'start', behavior: 'instant' }); },
  clean: x => ({ stress: Object.fromEntries(Object.entries(plain(x.stress)).filter(([d, n]) => /^\d+$/.test(d) && Number.isInteger(n) && n >= 0 && n <= 10)), sorgen: (Array.isArray(x.sorgen) ? x.sorgen : []).filter(s => typeof s?.t === 'string' && s.t).slice(0, 40).map(s => ({ t: s.t.slice(0, 140), k: s.k ? 1 : 0 })) })
};
}
