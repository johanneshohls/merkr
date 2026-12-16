# merkr

Das Klassenbuch im [lehrr]-Verbund: Mitarbeitsnotizen, Anwesenheit, Noten. Läuft als
Scriptable-Skript auf dem iPad, die Daten liegen als eine JSON-Datei in iCloud Drive.

**merkr ist das einzige Modul mit Klarnamen.** planr hält keine Schülerdaten, checkr entfernt sie
beim Job-Start, selbr kennt nur Klassen. Die Auflösungstabelle Kürzel zu Mensch liegt hier - und
nur hier, auf Johannes' Geräten. Die Regel gilt in eine Richtung: Kürzel dürfen hinaus, Namen nie.

Vollständiger Plan mit Etappen und Begründungen:
`~/Dropbox/brain/Leben/Software/merkr.md`

## Aufbau

| Datei | Was |
|---|---|
| `src/oberflaeche.html` | die Anwendung, ein einzelnes HTML mit eingebettetem Skript |
| `src/rahmen.js` | die Scriptable-Seite: Dateien, Sicherungen, WebView, Brücke |
| `bau.mjs` | setzt die Oberfläche in den Rahmen, schreibt `dist/merkr.js` |
| `dist/merkr.js` | das, was nach Scriptable kommt - eingecheckt, damit die ausgelieferte Fassung nachvollziehbar bleibt |

```bash
node bau.mjs
node --test test/*.mjs
```

**Das Repo liegt seit dem 19.08.2026 auf GitHub** (`johanneshohls/merkr`), seit dem 26.08.2026
öffentlich - der Auslöser war ein Kollege, der merkr mitbenutzen will. Vor dem Umstellen wurde die
gesamte Historie geprüft: 56 Commits, keine Schülernamen (die Treffer waren Base64-Fragmente der
eingebetteten Schrift und die Platzhalter „Müller, Anna / Schmidt, Ben"), keine Schlüssel, keine
eingebetteten Daten - auch nicht im ersten Commit mit dem Altbestand. Datendateien dürfen nie hinein:
die `.gitignore` sperrt `*.json`, `Kursbuch*` und `merkr-sicherung*`, weil hier als einzigem Modul
die Zuordnung Kürzel zu Mensch entsteht.

`src/kern/` enthält die Rechenteile ohne DOM - Notenvorschlag, Kürzelvergabe und die Zuordnung der
planr-Kurse. bau.mjs setzt sie
an der Stelle `/*__KERN__*/` in die Oberfläche, damit dieselben Zeilen im WebView und unter node
laufen. Wer dort etwas ändert, ändert es an einer Stelle und kann es prüfen, ohne ein iPad in die
Hand zu nehmen.

`node bau.mjs --pruefe <datei>` vergleicht das Ergebnis byteweise mit einer Vorgabe. Beim ersten
Commit war das die Ausgangsdatei `Kursbuch-Jahr.js` - der Umbau vom String-Patch auf diesen Build
ist damit nachweislich verlustfrei.

## Woher es kommt

Grundlage ist ein Scriptable-Kursbuch, das vor merkr per String-Ersetzung erweitert wurde: ein
zweites Skript las den fertigen Text und fügte einen Block vor `</script>` ein, worauf die
erweiterte Fassung als Grundlage der nächsten Runde gesperrt war. Der erste Commit hier ist dieser
Bestand, unverändert - jede spätere Änderung steht im Diff.

## Stand

Stand 2026-12-14 (Sprint-Analyse KW51): Kein Commit seit 02.12. Die Zeile zum Teamspiel auf dem iPad (KW50) fehlt; ob es am 08.12. in der 8d lief, steht nirgends. Die Entscheidung Elternkonto Pilot/Ausbau gilt ab KW51 als **Pilot** (siehe selbr): Der Haltepunkt vor der Meldung nach selbr liegt auf dem Zettel. Kein Sprint-Punkt. Offene Frage weiter: Zählen Striche aus dem Teamspiel als Störung in der Mitarbeit? Zuletzt aktualisiert: 2026-12-14.

Stand 2026-12-07 (Sprint-Analyse KW50): Ein Commit seit 30.11.: Teamspiel für die 8d (02.12., eigener Abschnitt), im Browser geprüft, auf dem iPad nicht. Von den KW49-Punkten (Haltepunkt vor der Meldung, Stichprobe, gemeinsame Testfälle) ist keiner umgesetzt. **Beantwortet:** Der Abruf läuft; am 07.12. 14:41-14:44 hat merkr 71 TÜ-Zeilen (Mathematik, 1. Hj.) nach selbr gemeldet, 70 Kinder mit 1 bis 5 belegten Feldern. Ob die 23 Blätter vom 27.10.-11.11. richtig einsortiert sind, zeigt die Zählung nicht. **Neu gewichtet:** In selbr gibt es 7 Elternzugänge, davon 2 benutzt, letzte Elternsitzung 02.12. Der Haltepunkt betrifft damit realistisch zwei Familien; er wird nicht mehr als Sprint-Punkt geführt, sondern hängt an der Entscheidung 'Elternkonto Pilot oder Ausbau' (siehe selbr). **Sprint KW50 (0,5 SP):** Teamspiel am 08.12. in der 8d auf dem iPad laufen lassen, eine Zeile hier: Beamer-Ansicht (Scriptable zweiter Bildschirm oder Spiegeln), Bedienung im Popup. Offene Frage: Striche aus dem Spiel zählen wie bisher als Störung in der Mitarbeit; soll ein Team-Spiel Einzelnoten beeinflussen? Zuletzt aktualisiert: 2026-12-07.

Stand 2026-11-30 (Sprint-Analyse KW49): Ein inhaltlicher Commit (24.11.: `checkrAutomatik`, siehe Abschnitt 'TÜ zur Bewertung aus checkr'). Er behebt einen echten Ausfall (letzter Abruf vom iPad am 04.11., 23 TÜ-Blätter nie angekommen) und entscheidet die offene Frage aus KW48 in die Gegenrichtung: Holen und Weitermelden sind jetzt beide automatisch. Die TÜ-Note in selbr beruhte vom 16.11. bis mindestens 24.11. auf einem Notenbuch ohne diese Blätter, soweit sie nicht von Hand eingetragen waren. Geprüft im Chrome mit echter Datendatei; **ob der Abruf auf dem iPad gelaufen ist und die 23 TÜ-Punkte bei selbr angekommen sind, steht hier nicht.** **Sprint KW49 (2,5 SP):** (1) Holen bleibt still, Weitergeben wartet: aus checkr übernommene TÜ-Punkte werden erst nach selbr gemeldet, wenn die Lehrkraft einen Sammelhinweis bestätigt hat ('n TÜ-Punkte aus checkr, an selbr melden?', mit Liste, ein Tipp für alle). Handeinträge melden weiter sofort. (2) Beim ersten Sammelhinweis die Stichprobe aus KW48: je zwei Kinder aus 8d und 9a, Papier gegen TÜ-Feld gegen selbr-Karte (Kind und Eltern); eine Zeile hier. (3) Gemeinsame Testfälle mit selbr für `tue.js` / `tueNote.ts` (siehe selbr). Offene Fragen: Lief der Abruf auf dem iPad schon? Wird eine korrigierte Meldung ohne Netz sicher nachgeholt? Zuletzt aktualisiert: 2026-11-30.

Stand 2026-11-23 (Sprint-Analyse KW48): Ein Commit seit 16.11. abends: TÜ-Punkte und Rückkaufrechte gehen von selbst über planr nach selbr, zu Kind und Eltern (siehe Abschnitt 'TÜ-Punkte gehen nach selbr'). merkr ist damit nicht mehr nur Notenbuch der Lehrkraft, sondern Quelle einer Note, die Eltern lesen, und zwar bei jeder Feldänderung nach 1,5 Sekunden, ohne Rückfrage. **Beide automatischen Strecken (Übernahme aus checkr vom 12.11., Meldung nach selbr vom 16.11.) sind auf dem iPad nicht geprüft**, und die Zeile aus KW47 fehlt. **Sprint KW48 (1,5 SP):** auf dem iPad 'Jetzt holen', dann für je zwei Kinder aus 8d und 9a: Papierblatt, TÜ-Feld in merkr, Karte in selbr (Kind und Eltern) nebeneinander lesen; eine Zeile hier. Dazu entscheiden, ob ein aus checkr übernommenes Feld erst nach Antippen weitergemeldet wird. Offene Fragen: Tippfehler im TÜ-Feld ist 1,5 Sekunden später bei den Eltern; wird die Korrektur ebenso sicher nachgemeldet, auch ohne Netz? Zuletzt aktualisiert: 2026-11-23.

Stand 2026-11-16 (Sprint-Analyse KW47): Drei Commits seit 09.11.: 'Jetzt holen' übernimmt TÜ-Blätter 'zur Bewertung' aus checkr ins nächste freie TÜ-Feld, auch die vom 27./28.10. Im Browser mit pseudonymisierten Daten geprüft, **auf dem iPad nicht**. Damit schreibt zum ersten Mal eine automatische Strecke Teilnoten ins Notenbuch. **Sprint KW47:** einmal auf dem iPad 'Jetzt holen', für zwei Kinder der 9d das TÜ-Feld gegen das Papierblatt lesen (Umrechnung auf zehn, halbe Punkte), eine Zeile hier. Nach dem Test Gleichungen 0214 der 8d denselben Abruf für die Note. **Frist Fr 13.11. für den Abgleich 9a/8d verstrichen:** der alte Punkt ist gestrichen und geht in diesem auf. Zuletzt aktualisiert: 2026-11-16.

Stand 2026-11-09 (Sprint-Analyse KW46): Fünf Commits seit 02.11. (Abwesenheiten aus iServ vor der Stunde, Herkunftszeile der iServ-Karte, Hausaufgaben-Spalten je Kurs ausblendbar, Weiterleitungen ohne URL). **Weiter ohne Nachweis:** 'Noten jetzt holen' für 9a und 8d. Nach dem checkr-Befund zur Bewertungskonsistenz (KA 0140 Terme 8d, 03.11.) gilt der Abgleich nicht mehr als Komfort: Wenn Punkte nachgezogen werden, müssen die Noten in merkr folgen. Frist Fr 13.11., eine Zeile hier. Der 8d-Mittwoch in planr `class_slots` ist als 'bewusst so' festgehalten. Zuletzt aktualisiert: 2026-11-09.

Stand 2026-11-02 (Sprint-Analyse KW45): Letzter Commit weiter 08.10. (25 Tage). **Weiter ohne Nachweis:** 'Noten jetzt holen' für die 9a und Abgleich der KA-Terme-8d-Note (ungerundeter Prozentwert, Zusatzpunkte außerhalb des Maximums) mit checkr. Frist Fr 06.11., eine Zeile hier, wie es lief; sonst streichen. Der 8d-Mittwoch in planr `class_slots` trifft den Tagesplan weiter (Frist 04.11., siehe planr).

Stand 2026-10-26 (Sprint-Analyse KW44, Schulstart): Letzter Commit weiter 08.10., kein Commit seit 18 Tagen. **Weiter ohne Nachweis:** 'Noten jetzt holen' für die 9a und Abgleich der KA-Terme-8d-Note (ungerundeter Prozentwert, Zusatzpunkte außerhalb des Maximums) mit dem Zettel aus checkr, bevor die KA zurückgegeben wird. Der 8d-Mittwoch in planr `class_slots` (5./6. statt 3./4.) betrifft den Tagesplan hier am 28.10. erneut. Stand dieser Datei: 2026-10-26.

Stand 2026-10-19 (Sprint-Analyse KW43): Letzter Commit weiter 08.10. **Weiter ohne Nachweis:** 9a-Noten aus checkr neu abrufen ("Noten jetzt holen") und die Meldung zu geänderten Noten lesen — Zettel-Tag Mo 19.10. Die KA Terme 8d wurde am 14.10. in checkr benotet (ungerundeter Prozentwert, Zusatzpunkte außerhalb des Maximums); beim ersten Abruf prüfen, dass die Note in merkr mit dem Zettel aus checkr übereinstimmt.

Stand 2026-10-12 (Sprint-Analyse KW42): Letzter Commit 08.10. (Notenliste im Profil). **Weiter ohne Nachweis:** 9a-Noten aus checkr neu abrufen und prüfen, ob sich Noten ändern (checkr-Job `b7fdb1f5`, 13 von 18 in 1a waren zu hoch, am 27.09. nachkorrigiert; der Fix vom 29.09. zieht Nachkorrekturen nach). Einmal "Noten jetzt holen" auslösen und die Meldung zu geänderten Noten lesen — Ferien-Zettel Mo 19.10.

Stand 2026-10-05 (Sprint-Analyse KW41): checkr-Abruf zieht nachkorrigierte Noten nach (29.09.) — vorher wurde jede Note nach dem ersten Abruf als Handeintrag behandelt, eine Nachkorrektur in checkr kam nie an. Jetzt merkt sich jede Arbeit in `checkrWerte`, was zuletzt aus checkr kam; nur Abweichungen gelten als Handeintrag, geänderte Noten stehen einzeln in der Meldung. Wichtig für die 9a (Job `b7fdb1f5`, 13 von 18 in 1a zu hoch, am 27.09. nachkorrigiert): einmal neu abrufen und prüfen, ob Noten springen. Außerdem Mitarbeit im Gespräch je Kurs (29.09.). Offen: Versuchsnoten 8e/8c/9a vom 01./02.10. eingetragen?

08.10.: Das Schülerprofil zeigt wieder eine Liste der Noten des Halbjahres. Sie war beim Umbau des Profils entfallen, Noten aus dem Dialog am Notenvorschlag (auch Zwischenstände mit Gewicht 0) waren gespeichert, aber unsichtbar. Die Notenliste als PDF hat eine Spalte Zwischenstände.

| Etappe | Stand |
|---|---|
| Repo mit Build statt String-Patch | fertig |
| iCloud-Ablage, Sicherung je Kalendertag | gebaut, auf dem Gerät ungetestet |
| Notenvorschlag mit Halbjahresgrenze und Zeitgewichtung | fertig, 8 Tests |
| Kürzel und checkr-Ausgabe | fertig, 7 Tests; ohne eigenes Kürzel gilt der selbr-Code, Ausgabe als Text (checkr 1 hat keinen Datei-Import) |
| Anthropic-Schlüssel in den Schlüsselbund | am 19.08. wieder entfallen, siehe unten |
| Stoffverteilung aus planr, automatisch | gebaut, gegen echte planr-Daten geprüft |
| Ergebnisse aus checkr je Kürzel | gebaut, gegen zwei echte Korrekturaufträge geprüft; "Noten jetzt holen" nimmt alle Arbeiten auf einmal, Gruppen A/B bleiben eine Arbeit, die Art kommt aus dem Namen |
| Rückmeldung an planr, was gewackelt hat | gebaut, Weg gegen planr geprüft, auf dem Gerät ungetestet |
| Umbenennung auf merkr, auch auf dem Bildschirm | fertig |
| Die drei Hebel aus dem Wendwerk-Review | umgesetzt, im Browser gemessen |
| Terminreihe in Sitzplan und Anwesenheit | fertig, im Browser geprüft |
| Stundennote am Stundenende bestätigen | fertig, 10 Tests |
| Noten-Reiter: ein Notenbuch, TÜ und Was-wäre-wenn | fertig, 11 Tests für die TÜ-Rechnung |
| Ziel und Verlauf aus planr zum Abhaken | merkr fertig (7 Tests); planr-Route erweitert, noch nicht ausgerollt |
| Der Tag aus planr, mit Vertretung | fertig, 7 Tests, im Browser geprüft |
| Drei Sitzordnungen je Kurs | fertig, im Browser geprüft |
| merkr aktualisiert sich selbst | gebaut, auf dem Gerät ungetestet |
| Reiter Regie, Notizen für den Lehrertisch aus planr | gebaut, im Browser geprüft; planr-Feld liegt in der Datenbank, Deploy vermutlich erfolgt (TÜ-Lösungen seit 03.09. in der Regie-Karte sichtbar), nicht per `curl` bestätigt |
| Stundenplan und A/B-Wochen aus planr | merkr fertig (8 Tests, im Browser geprüft); planr-Route erweitert, Deploy vermutlich erfolgt, nicht bestätigt |
| Termine mit eigenem Block aus planr | merkr fertig (1 Test, im Browser geprüft); planr-Route und Tagesplan erweitert |
| Abwesenheiten aus iServ in der Anwesenheit | gebaut, 9 Tests, Abruf unter node gegen echtes iServ geprüft, Anzeige im Browser geprüft; Scriptable-Request (Weiterleitung, Cookies) auf dem Gerät ungetestet |
| Einrichten, Probelauf, Parallelbetrieb | läuft seit 24.08.2026 im Unterricht (nach Aktenlage: 71 bestätigte Stundennoten am 25.08., ein Kollege mit installiertem merkr) — am 28.09. von der Sprint-Analyse gesetzt, wie in KW39 angekündigt |

~~Der erste Lauf auf dem iPad steht aus.~~ (Überholt, siehe Tabelle.) Nicht ausdrücklich bestätigt ist
weiterhin der Umzug der Ablage nach iCloud - er kopiert den Bestand aus `KursbuchDaten`, benennt die
alte Datei um und löscht nichts - sowie das Selbstupdate und die Rückmeldung an planr auf dem Gerät.
Das sind Prüfaufträge, keine Blocker.

**Aktueller Fokus (Stand 2026-09-28, Sprint-Analyse KW40).** Ein Commit seit 21.09.: Hausaufgaben
werden nach dem Abruf aus selbr neu gezeichnet, Kurse ohne selbr-Antwort behalten ihren letzten Stand
und melden den Ausfall (22.09.). Die Statustabelle wurde nach dritter Woche ohne Korrektur von der
Analyse auf "läuft" gesetzt (KW39-Regel). Kein Sprint-Invest. Abhängigkeit, die diese Woche sichtbar
wurde: planr war am 24.09. ab 20:46 nicht erreichbar (Neon-Kontingent) — ob merkr in der Zeit sauber auf
den letzten Stand von Stoffverteilung und Tagesplan zurückfiel, steht nirgends; wäre eine Zeile wert. Zuletzt aktualisiert: 2026-09-28.

**Aktueller Fokus davor (Stand 2026-09-21, Sprint-Analyse KW39).** Vier Commits seit 14.09.: Hausaufgaben-Reiter
(Testfeedbacks sind keine Spalte, sondern eine Spalte je Test), Hausaufgaben-Bilanz mit Stand bis
zur Fälligkeit, zu klein festgehaltene Spalten einmalig nachgezogen (17.09.). Der planr-Gegenpart
(`Hausaufgabenstand`, seitenweise) ist am selben Tag gefallen. In dieser Datei sonst nicht
beschrieben.

**Die beiden KW38-Fragen sind unbeantwortet geblieben.** Die Tabelle oben sagt weiter "offen" und
"auf dem Gerät ungetestet", obwohl die Datei selbst den Gegenbeweis enthält: 71 bestätigte
Stundennoten am 25.08., ein Kollege mit installiertem merkr und verbundenem planr, TÜ-Lösungen
seit 03.09. in der Regie-Karte sichtbar. Nach Aktenlage läuft merkr seit dem 24.08. im Unterricht
und die Regie-Route ist live. Auftrag KW39 (0,5 SP, keine Entwicklung): Statustabelle durch einen
Satz ersetzen — "läuft seit 24.08. auf dem iPad; ungeprüft sind: [konkrete Liste]" — und die drei
"Deploy steht aus" nach einem `curl` gegen planr streichen. Was danach wirklich ungeprüft bleibt
(iCloud-Umzug? Selbstupdate?), steht als Prüfauftrag, nicht als Tabellenzeile. Wird das eine dritte
Woche nicht gemacht, wird die Tabelle beim nächsten Lauf ohne Rückfrage auf "läuft" gesetzt.

Stand 2026-09-14 (Sprint-Analyse KW38): Seit dem 10.08. 87 Commits, zuletzt
(12.09.) "Noten jetzt holen" für alle korrigierten Arbeiten aus checkr, Gruppen A/B als eine
Arbeit, Test ist keine Klassenarbeit. Die Tabelle oben und der Satz darunter sagen weiterhin
"erster Lauf auf dem iPad steht aus" - gleichzeitig wurde der Notenvorschlag am 25.08. an 71
bestätigten Stundennoten kalibriert. Drei Wochen nach Schulstart muss diese Datei eindeutig sagen,
ob merkr im Unterricht läuft. Offen zu klären, diese Woche (3 SP):

- Läuft merkr auf dem iPad? Wenn nein: erster Lauf mit Parallelbetrieb zum alten Kursbuch, dabei
  iCloud-Umzug, Selbstupdate und Rückmeldung an planr auf dem Gerät prüfen. Wenn ja: die Zeile
  "Einrichten, Probelauf, Parallelbetrieb" und die drei "auf dem Gerät ungetestet" nachziehen.
- "planr-Route erweitert, Deploy steht aus" (Regie, Stundenraster, Ziel/Verlauf): planr deployt
  seit 27.08. bei jedem Push über die GitHub Action - vermutlich längst live. Ein Aufruf von
  `/api/stoffverteilung` klärt es; dann hier richtigstellen.


## Teamspiel in der Übungsphase (seit 02.12.2026)

Für die 8d, in der sich die Klasse in Übungsphasen hochschaukelt. Vorbild ist das Good Behavior
Game: jede Tischreihe des Sitzplans ist ein Team, jede Störung in der Spielphase ein Strich für die
Reihe, in der das Kind sitzt. Jedes Team mit höchstens der Grenze (Vorgabe 5) hat die Runde
geschafft. Knopf "Teamspiel" in der Kopfzeile des Sitzplans.

Notiert wird wie immer über das Popup, "Störung". Läuft eine Runde, bekommt die Notiz `rundeId` und
`team` mit (Wrapper um `addEreignis`) - sie zählt also für das Team **und** wie bisher für die
Mitarbeit. Das Team steht am Strich, nicht am Platz: wer später umgesetzt wird, nimmt nichts mit.
Ab dem dritten Strich einer Runde spielt ein Kind allein (`PRO_KIND = 2`), damit niemand sein Team
gezielt um den Preis bringt. Striche für eine ganze Reihe ohne bestimmtes Kind stehen in
`runde.direkt`. Gespeichert in `kurs.teamspiel = {grenze, runden: [...]}`.

Die Klassenansicht ist für den Beamer: drei Spalten, Zahl und Striche, keine Namen. Nach dem Ende
zeigt sie "geschafft" je Reihe. Der Wochenstand (Preis für jede Reihe, die jede Runde der Woche
geschafft hat) steht im Start- und im Ergebnisdialog. Gerechnet wird in `src/kern/teamspiel.js`
(10 Tests). Im Browser mit erfundenen Daten geprüft, auf dem iPad nicht; ob Scriptable die
Klassenansicht auf einen zweiten Bildschirm bringt oder nur spiegelt, ist ungeprüft.

## Abwesenheiten aus iServ (seit 04.11.2026)

Vor der Stunde soll im iServ-Modul "Abwesenheiten" nachgesehen werden, wer abgemeldet ist. Das wurde
vergessen. Jetzt fragt merkr selbst, sobald der Reiter Anwesend aufgeht, und zeigt oben eine Karte:
wie viele vor einem sitzen sollten, wer abgemeldet ist (entschuldigt/unentschuldigt, bei Teilzeit
die Uhrzeit), wer in iServ steht, aber im Kurs nicht gefunden wurde. In der Namenszeile steht es
noch einmal. Ein Knopf trägt die Abgemeldeten als "fehlt" ein - mit `entschuldigt: null`.

**Der Abruf läuft im Rahmen, nicht in der Seite** (CORS), und direkt vom iPad zu iServ. Die Namen
gehen über keinen anderen Rechner. Der Ablauf (Anmeldung, OIDC-Weiterleitungen mit
Meta-Refresh, Cookies von Hand, Gruppensuche, CSV-Export mit `filter[groups][]`, `filter[from]`,
`filter[to]`) steht in `src/kern/iserv.js` als `MerkrIServ.abrufen(http, ...)`; bau.mjs setzt die
Datei zusätzlich an `/*__ISERV__*/` in den Rahmen. So lief derselbe Code unter node gegen das echte
iServ, bevor er aufs Gerät geht. Der ungefilterte Export ist auf 5000 Zeilen gekappt und lässt
Einträge weg - nie ohne Filter abrufen.

Drei Regeln aus der Datenschutz-Prüfung (Dieter, 04.11.2026): gefiltert wird in der Anfrage
(Kursgruppe, ein Tag), nicht danach; der iServ-Status wird angezeigt, nie gespeichert
(`ISERV_STAND` lebt nur im Arbeitsspeicher, `S` bekommt ihn nicht); Gründe werden nicht gelesen.
Status in iServ ändern tut merkr nicht - das ist Sache der Klassenleitung.

Zugang: Benutzer und Passwort als JSON im Schlüsselbund (`merkr.iserv`), Adresse in
`S.einstellungen.iservUrl` (Vorgabe EBG). Je Kurs `kurs.iservGruppe`, so geschrieben wie in iServ -
die Namen dort sind uneinheitlich ("Mathe 9D", "Mathematik 8D"; Physik 9A hat keine Gruppe, dann
"Klasse 9A"). Teilabwesenheiten zählen nur, wenn sie die Doppelstunde schneiden (EBG-Raster im Kern).

Ungetestet auf dem Gerät: ob Scriptables `Request` mit `onRedirect = () => null` den 302 samt
`response.cookies` liefert. Fällt das aus, zeigt die Karte "iServ nicht erreicht" mit dem Grund.

## Was der Review am 19.08.2026 geändert hat

Geprüft nach den sechs Wendwerk-Merkmalen, **18 von 30**: ein starker Kern in einer Oberfläche, die
dreimal angebaut wurde. Bericht in `~/Dropbox/brain/Leben/Software/Reviews/2026-08-19-merkr.md`,
gemessen im Desktop-Chrome an `dist/oberflaeche.html` - Sitzplan-Drag und PDF-Ausgabe sind darin
ungeprüft. Daraus wurden drei Hebel gezogen:

**1. Ein Weg für die Stoffverteilung statt drei.** `st.geplant` ließ sich aus planr holen, aus einer
Plandatei lesen oder von Claude erzeugen. Der Claude-Weg ist entfallen, mit ihm der
Anthropic-Schlüssel aus dem Schlüsselbund; die Plandatei ist vom eigenen Kasten zur Nebenzeile in
der planr-Karte geworden und bleibt der Rückweg ohne Netz. Die Einstellungen haben jetzt acht
Karten statt neun, und keine zwei davon füllen dasselbe Feld. Die Brücke `msg.typ === "anthropic"`
in `src/rahmen.js` steht noch, sie wird aus der Oberfläche nur nicht mehr gerufen.

**2. Leere Zustände sagen dasselbe und führen weiter.** Für "dieser Kurs hat noch keine Schüler" gab
es drei Formulierungen und keinen Knopf, jetzt einen Satz und einen Weg. Die Jahresübersicht zeigt
im leeren Kurs einen Satz statt 52 leerer Wochenkacheln, die Sicherungs-Mahnung erscheint erst, wenn
es etwas zu sichern gibt, und Fehlermeldungen unterscheiden "lässt sich nicht lesen" von "ist keine
merkr-Sicherung", ohne Formatnamen zu nennen.

**3. Einrichtung an einem Ort.** Eine Karte oben in den Einstellungen zeigt die sieben Schritte in
ihrer Reihenfolge, hakt ab was steht und führt zum nächsten. Steht alles, schrumpft sie auf eine
Zeile.

## Die App heißt merkr, auch auf dem Bildschirm (seit 19.08.2026)

Kopfzeile, Fenstertitel, Startbildschirm, Sperrbildschirm, PDF-Fußzeilen und Fehlermeldungen trugen
noch "Kursbuch". **Nicht umbenannt sind Pfad- und Formatnamen:** `KursbuchDaten` adressiert den
Altbestand, aus dem übernommen wird, und `kursbuch-plan-2` ist der Vertrag mit planr.

Der Hinweis in der Datensicherung stimmte seit der iCloud-Umstellung nicht mehr ("Daten liegen lokal
auf dem iPad"). Jetzt steht dort, wo sie wirklich liegen, samt Tagesrhythmus und 60 Tagen Vorhalt.

Für die nächste Runde an der Oberfläche liegt ein Prompt in `docs/design-prompt.md`.

## Noten: Stundennoten statt hundert Felder (seit 2026-08-22)

Vier Mitarbeitskategorien mal fünfundzwanzig Kinder sind hundert Felder je Stunde. Das füllt niemand.
Seit dem 22.08. läuft es umgekehrt: **merkr schlägt am Stundenende je Schüler eine Note vor**, aus den
Notizen dieser Stunde - wer keine hat, bekommt eine Drei. Eine Runde drüber, korrigieren, bestätigen.
Die Notizen sind damit die Begründung für die Ausschläge, nicht die Pflichtübung für den Normalfall.

Gerechnet wird in `MerkrMitarbeit.stundennote` mit demselben Modell wie der alte Halbjahresvorschlag,
nur ohne Mittelung: ein "+" macht die Stunde zur Eins, eine Störung zur Fünf, nichts zur Drei. Die
Halbjahresnote ist das schlichte Mittel der bestätigten Stunden (`halbjahresnote`) - sie muss im
Elterngespräch in einem Satz erklärbar sein, deshalb keine Zeitgewichtung. Gespeichert wird an der
Stunde (`st.mitarbeit`, `st.mitarbeitBestaetigt`), nicht am Schüler.

**Der Reiter Noten** trägt oben ein einziges Notenbuch und darunter zwei zusammenklappbare Blöcke,
dazu einen Umschalter für das Halbjahr. Erst standen dort drei Tabellen übereinander - Mitarbeit,
Noten, TÜ - mit denselben Namen in denselben Zeilen; wer wissen wollte, wie ein Kind steht, las
dreimal dieselbe Spalte Namen. Jetzt ein Raster: Namen links (klebend beim Querschieben), Spalten für
jede Arbeit, TÜ 1-5 mit Rückkauf, Mitarbeit und Stand. Die Tiefe steckt hinter den Zellen - Note
antippen öffnet die Eingabe der Arbeit, die Mitarbeit ihren Verlauf, die TÜ-Felder nehmen Punkte
direkt. Darunter "Was wäre, wenn" und die alte Arbeitenliste mit den Verteilungen.

**TÜ-Punkte** (`src/kern/tue.js`): fünf Übungen zu je zehn Punkten, die besten drei zählen, höchstens
30. TÜ 4 und 5 zählen nur mit Rückkaufrecht - eins streicht die schlechteste, zwei die zwei
schlechtesten. Daraus folgt eine Regel, die kürzer ist als ihre Erklärung: mit r Rechten kommen die
Übungen 1 bis 3+r in den Topf, daraus zählen die besten drei. Die Rechte hakt die Lehrkraft von Hand
ab (Knopf in der Spalte "Rück", 0/1/2). Die Note macht der MV-Schlüssel aus `MerkrErgebnisse`, sie
zählt als sonstige Leistung mit Gewicht 1 - aber erst, wenn drei Übungen geschrieben sind.

Mitarbeit und TÜ hängen als Note in der gewohnten Rechnung (`schuelerNoten`), statt daneben zu stehen.
Dieselbe Stelle filtert seither **alle** Leistungen nach dem gewählten Halbjahr: vorher zählten
Arbeiten aus dem ersten Halbjahr im zweiten weiter, während die Mitarbeit dort neu ansetzte.

Noch offen: die Auswertung führt einen eigenen Notenspiegel, der sich mit dem Notenbuch überschneidet.

## TÜ-Punkte gehen nach selbr (seit 16.11.2026)

Kind und Eltern sehen in selbr die TÜ-Felder des Halbjahres, die Rückkaufrechte und welche Note mit
der nächsten TÜ noch drin ist. merkr meldet von selbst: nach jeder Änderung eines TÜ-Felds, nach
jedem Tipp auf "Rück", nach einer Übernahme aus checkr und nach "Jetzt holen" für alle Kurse des
Schuljahres (`tueNachSelbr`, je Kurs und Halbjahr nach 1,5 s Ruhe). Die Meldung baut
`MerkrTue.selbrMeldung` (nur Kinder mit selbr-Code, nur der Code, Fach als erstes Wort von
`k.fach`; ein Kurs ganz ohne Eintrag meldet nichts). Den Weg geht der Rahmen als `selbrTueMelden`
an planr (`POST /api/selbr-tue-noten`, planr-Wort aus dem Schlüsselbund); merkr hat keinen
selbr-Schlüssel. Fehler und unbekannte Codes erscheinen als Hinweis, Erfolg bleibt still. Die Note
rechnet selbr selbst nach derselben Regel (`selbr/src/lib/tueNote.ts`) - wer `tue.js` ändert,
ändert dort mit. Auf dem iPad nicht geprüft.

## TÜ zur Bewertung aus checkr (seit 12.11.2026)

"Jetzt holen" bei den Noten holt neben den Arbeiten auch `GET /api/tue-bewertungen` (checkr,
`CHECKR_ROSTER_TOKEN`): je TÜ-Lauf die Blätter mit Kreuz "zur Bewertung". Übernommen wird nur, was
in checkr durchgesehen ist. `MerkrTue.einsortieren` legt die Punkte (auf zehn umgerechnet, halbe
Punkte) ins erste freie TÜ-Feld des Halbjahres; `k.tue.hjN.checkr[schuelerId][lauf]` merkt sich Feld
und Wert, damit ein zweiter Abruf kein zweites Feld belegt. Geänderte Durchsicht zieht nach, ein
Handeintrag gewinnt, fünf belegte Felder werden gemeldet statt überschrieben. Läufe vor
`CHECKR_TUE_AB` (2026-10-27, erster TÜ-Stapel über checkr; überschreibbar mit `S.einstellungen.checkrTueAb`) bleiben draußen: die
standen schon von Hand im Notenbuch. Im Browser mit pseudonymisierten Kursdaten geprüft, auf dem
iPad nicht.

**Seit 24.11.2026 holt merkr checkr von selbst** (`checkrAutomatik`, wie planr: beim Start, nach
30 Minuten Pause, still). Vorher hing alles am Knopf "Jetzt holen"; das Serverlog zeigte den
letzten Abruf vom iPad am 04.11., die 23 TÜ-Blätter vom 27.10.-11.11. waren nie angekommen. Der
stille Abruf meldet nur, wenn etwas neu eingetragen wurde (Toast), und zeichnet nur bei freier
Oberfläche neu. Geprüft im Chrome mit der echten Datendatei und der echten checkr-Antwort: 23 TÜ,
27 Noten (Test 0214 8d), keine Doppel zu Handeinträgen (Verlauf in den Tagessicherungen geprüft).

## Mitarbeit im Gespräch statt je Stunde (seit 29.09.2026)

Lutz schließt nicht jede Stunde mit Noten ab. Er notiert in der Stunde und gibt die Mitarbeitsnote
im Gespräch mit dem Kind, die Notizen auf dem Tisch. Dafür steht im Reiter Noten über dem Notenbuch
ein Umschalter je Kurs: "nach jeder Stunde" (bisher) oder "im Gespräch" (`kurs.mitarbeitWeg`).

Im Gesprächsweg öffnet "Gespräche führen" einen Dialog Schüler für Schüler: oben der Vorschlag aus
den Notizen des Halbjahres (das alte Achsenmodell `MerkrMitarbeit.vorschlag`, mit Herkunft), darunter
die Notenknöpfe, ein Feld für die Absprache und alle Notizen des Halbjahres nach Stunden. "Weiter"
geht zum nächsten Namen. Der Knopf "Mitarbeit abschließen" in der Kopfzeile und der Hinweis auf
offene Stunden entfallen in diesem Weg.

Gespeichert wird eine gewöhnliche mündliche Note in `S.noten` mit `gespraech` = Halbjahr und
`bemerkung`. Steht sie, ersetzt sie in `schuelerNoten` das Mittel der Stundennoten, statt daneben
zu zählen - wer zwischendurch doch Stunden abgeschlossen hat, bekommt keine doppelte Mitarbeit.
Solange sie fehlt, steht das Stundenmittel blass in der Spalte und zählt weiter. Im Browser geprüft.

## Die Stunden als Reihe (seit 2026-08-21)

Unter den Reitern steht in Sitzplan und Anwesenheit eine Reihe mit den Terminen des Kurses: welcher
Tag offen ist, wo heute liegt, wo eine Stunde ausgefallen ist und was schon notiert wurde - dieselben
Farben wie im Wochenplan (grün notiert, gelb gehalten, blass offen, rot Ausfall). Die Termine kommen
aus dem Stundenraster des Kurses, nicht aus `S.stunden`: so steht auch dort ein Tag, an dem noch nie
etwas erfasst wurde. Beim Zeichnen rückt der offene Tag in die Mitte; ist der Tag keine
Unterrichtsstunde, der nächste.

Die Pfeile ‹ › in `tagKopf` entfallen, wo die Reihe steht - im Reiter Schüler bleiben sie, dort gibt
es keine Reihe. Beides zugleich wäre zweimal derselbe Weg gewesen.

## Die überschriebenen Fassungen sind weg (22.08.2026)

Jede Runde legte bisher eine Schicht über die vorige: `const alt = viewX; viewX = function(){ ... alt()
... }`. Wo die neue Fassung die alte **nicht** ruft, blieb die alte als toter Text stehen - 730 Zeilen
kamen so zusammen.

Entfernt sind sie jetzt, mit einer Ausnahme: die **erste** Deklaration eines Namens bleibt als
einzeiliger Platzhalter stehen. Die Datei läuft im strict mode, und die späteren Fassungen sind
Zuweisungen - ohne eine `function`-Deklaration gäbe es den Namen nicht.

Zwei Fallen, beide beim ersten Versuch zugeschnappt:

1. **Einzeilige Fassungen.** `viewEinstellungen = function(){ return a() + b(); };` - wer das Ende
   einer Funktion an der Klammer in Spalte 0 sucht, überliest sie und löscht fremden Code mit. Die
   Klammern müssen gezählt werden, und zwar ohne die in Strings, Kommentaren und Regex-Literalen.
2. **Verdeckte Fassungen in minifizierten Zeilen.** Die Jahresübersicht kam als eine Zeile mit 10.000
   Zeichen herein und definiert darin `viewKurs` und `planImportieren` gleich mit. Beide Namen sind
   deshalb vom Aufräumen ausgenommen - wer die sichtbaren Fassungen entfernt, legt die verdeckte frei.

Nicht gemacht: die **Kaskade**. Nach dem Löschen verwaisen weitere Fassungen (die Aliase, die sie
retteten, ruft niemand mehr). Die Runde darauf hätte 168 weitere Zeilen entfernt - und dabei die
Einstellungen um ein Drittel gekürzt. Rückgängig gemacht.

**Das Sicherheitsnetz:** vor und nach dem Umbau werden 23 Ansichten und Dialoge gerendert und
byteweise verglichen - jeder Reiter, beide Halbjahre, alle Blockzustände, die drei PDFs. Erst wenn
alle 23 Prüfsummen gleich sind, gilt der Umbau als verlustfrei. Dasselbe Prinzip wie `bau.mjs
--pruefe`, nur für die Oberfläche statt für die Datei.

## Die Auswertung ist aufgelöst (22.08.2026)

Der Reiter führte vier Dinge, von denen zwei nur noch doppelten: eine zweite Notentabelle neben dem
Notenbuch, und darin eine Spalte "Vorschlag mdl.", die noch nach dem alten Modell aus den Notizen
rechnete - während daneben die Mitarbeit aus den bestätigten Stundennoten stand. Zwei mündliche
Zahlen aus zwei Modellen nebeneinander, ohne dass die Tabelle sagte, welche gilt. Dazu rechnete sie
seit dem Halbjahresfilter stillschweigend im Zeitraum, den der Noten-Reiter eingestellt hatte, ohne
ihn zu zeigen.

Die drei Teile, die etwas wert sind, stehen jetzt dort, wo ihr Inhalt steht:

| Teil | neuer Ort |
|---|---|
| Verlauf der Arbeiten | Schülerprofil, mit dem Klassenmittel als gestrichelter Vergleichslinie |
| "Wer war lange nicht dran" | Block im Reiter Noten, neben der Mitarbeitsnote |
| Notenliste als PDF | Kopfzeile des Reiters Noten |
| Stundendoku als PDF | Kopfzeile des Reiters Stunden |

Fehlzeiten und der Weg ins Profil standen ohnehin schon im Reiter Schüler. Der Code dahinter ist mit
dem Reiter gegangen: beide `viewAuswertung`-Fassungen, ihr Aufsatz und `verlaufSvg`, dazu die
Aufrufe in den ersetzten `viewKurs`-Fassungen und die Einträge in den alten Reiterlisten - zusammen
rund 230 Zeilen. Eine Umleitung für alte Zustände braucht es nicht: `R` lebt nur zur Laufzeit,
gespeichert wird allein `S`.

Geblieben sind `notenlistePdf`, `stundenlistePdf` und `viewMuendlich` - sie werden an ihren neuen
Orten gerufen und erzeugen nachweislich weiter Papier.

## merkr aktualisiert sich selbst (seit 2026-08-26)

Solange merkr nur auf einem Gerät lief, war „die neue Fassung liegt im Ordner" ein Weg. Mit einem
zweiten Menschen ist es keiner mehr. Seit dem 26.08. sieht merkr beim Start selbst nach - höchstens
einmal am Tag, über `dist/fassung.json` statt über die halbe Megabyte des Skripts. Geholt wird die
große Datei erst, wenn jemand zustimmt.

**Gefragt wird immer.** Ein Skript, das sich unbemerkt ändert, ist im Unterricht der falsche Moment
für eine Überraschung: wer um 7:38 Uhr das Klassenbuch aufschlägt, will die Stunde halten.

Der Weg: `QUELLE_BASIS` in `src/rahmen.js` zeigt auf den rohen `main`-Zweig. `fassungPruefen` holt
die kleine Datei, `fassungLaden` die große und schreibt sie an `module.filename` - erst daneben,
dann umbenannt, weil ein Abbruch mitten im Schreiben ein halbes Skript hinterließe, und das startet
nicht mehr. Zwei Prüfungen davor: mindestens 100.000 Zeichen und der Text `const KURSBUCH_HTML`.

Die eigene Fassung steht als `MERKR_FASSUNG` in der Oberfläche; der Rahmen setzt sie beim Anzeigen
ein, wie `KB_MODE`. Ist sie „ungebaut", wird nichts angeboten - ein Stand aus der Werkstatt soll
sich nicht selbst überschreiben.

## Drei Sitzordnungen je Kurs (seit 2026-08-25)

Eine Klasse sitzt nicht das ganze Jahr gleich: Frontalphase, Gruppentische,
Klassenarbeit. Neben "Aufrufen" stehen jetzt drei Knöpfe 1 2 3, und jeder hält seine eigene
Ordnung. An Tagen ohne Unterricht steht dieselbe Wahl im Band darüber - eingerichtet wird eine
Sitzordnung meist dann, wenn keine Stunde ist.

**Der erste Plan trägt weiter den nackten Kursschlüssel** in `s.sitz` (`s.sitz["m8d"]`), die
anderen hängen ein `#2` an. Damit bleibt jede vorhandene Sitzordnung, wo sie ist, ohne Umzug der
Daten - und ein Bestand, der noch nie von Plänen gehört hat, ist einfach auf dem ersten. Der
Schlüssel kommt aus `sitzSchluessel(kurs)`, die aktive Nummer steht als `kurs.sitzplan`.

Ein Plan, in dem noch niemand sitzt, übernimmt beim Hinwechseln die Ordnung, die gerade auf dem
Schirm steht. Wer auf "2" tippt, will meist eine Abwandlung der jetzigen - zwei Tische verschieben
statt dreissig.

## Das Schüler-Popup bleibt offen (25.08.2026)

Eine Wortmeldung hat oft mehr als ein Merkmal - gute Idee und laut dazwischen. Bisher schloss das
Popup nach jedem Tipp, und wer zwei Kategorien vergeben wollte, musste denselben Platz zweimal
antippen. In einer Stunde mit fünfundzwanzig Kindern ist das der Grund, warum am Ende nichts
notiert ist.

Jetzt bleibt es stehen und baut sich an Ort und Stelle neu auf - `popupAktualisieren()` setzt nur
`innerHTML`, ohne zu positionieren; neu zu positionieren hieße, dass es unter dem Finger
wegspringt. Zu geht es über "Fertig", über einen Klick daneben oder wenn ein anderer Name aufgeht.
Der Notiz-Dialog schiebt sich davor und gibt danach das Popup an seinen Platz zurück
(`popupAnkerZuletzt`), statt es in die Bildmitte zu werfen.

Nebenbei zählt ein offenes Popup jetzt als "die Oberfläche ist beschäftigt": der stille planr-Abruf
zeichnet sonst mitten im Notieren neu.

## „Klären" tat nichts (26.08.2026)

Auf der Startseite stand „5 Fehlzeiten ohne Entscheidung" und daneben ein Knopf, der `R.tab` auf
„liste" setzte - auf der Startseite gibt es aber keine Reiter, also passierte sichtbar nichts.
Dahinter lag der zweite Fehler: einen Knopf zum Entschuldigen gab es nirgends mehr, nur den
Handler dafür. Der Weg von der Zahl zur Entscheidung war also nie zu Ende gebaut.

Jetzt ein Dialog über alle Kurse (`fehlzeitenOffenHtml`), neueste zuerst, je Zeile Name, Datum,
Kurs und zwei Knöpfe. Er bleibt beim Entscheiden stehen und schrumpft mit jeder Zeile; ist die
letzte weg, geht er zu. Kein Sprung in einen Reiter - die offenen Fehlzeiten verteilen sich über
Kurse, und wer sie klärt, geht sie am Stück durch.

## Die Anwesenheit kommt ohne zweites Fenster aus (25.08.2026)

Im Reiter Anwesenheit stand die Liste auf der Seite - und jeder Tipp auf "fehlt", "verspätet" oder
"beurlaubt" legte dieselbe Liste noch einmal als Dialog darüber, der nach jedem einzelnen Eintrag
weggeklickt werden musste. Ursache: `anwSetzen` rief immer `zeigeModal`, egal woher der Tipp kam.

Jetzt entscheidet `anwesenheitAuffrischen(k)`: im Reiter wird gezeichnet, als Dialog (Knopf
"Anwesenheit" in der Kopfzeile) wird der Dialog neu gesetzt. Dieselben Knöpfe, derselbe Weg zum
Zurücknehmen - ein aktiver Zustand schaltet auf "anwesend" zurück.

## Vier Handgriffe an der Bedienung (22.08.2026)

**Die Stundenliste beginnt bei dem, was ansteht.** Vorher stand der Juni oben und man scrollte durchs
Schuljahr. Jetzt zwei Gruppen: offen (heute und später, aufsteigend) sichtbar, gehalten
zusammengeklappt darunter. "Gehalten" heißt vorbei **und** dokumentiert - eine vergangene Stunde ohne
Thema ist nicht erledigt, sondern nachzutragen, und bleibt oben stehen, wo man sie sieht.

**Der Reiter Schüler steht drei Plätze weiter rechts** und hat die Tageszeile verloren: in der Liste
hängt nichts vom Datum ab, Namen und Notenstand sind an jedem Dienstag dieselben.

**Die TÜ-Spalten lassen sich zuklappen.** Ein Tipp auf den Gruppenkopf, und aus sieben Spalten wird
eine mit der Punktzahl; die Note steht im Tooltip, alles Weitere einen Klick entfernt.

## Der Schultag kommt aus planr, samt Vertretung (seit 2026-08-25)

merkr rechnete seinen Wochenplan allein aus Wochentag und A/B-Woche (`kurs.slots`). Das stimmt für
die Regel und weiß nichts von dem Dienstag, an dem die 9d ausfällt und dafür eine Vertretung in der
7a liegt. planr liest den Vertretungsplan der Schule ohnehin als ICS - **seit dem 25.08. geht der
fertig gerechnete Tag mit der Stoffverteilung mit**, als Feld `tagesplan`.

Der Plan reicht nur so weit wie der Vertretungsplan der Schule, drei bis vier Tage. Deshalb
`MerkrTagesplan.gilt`: **nur für die genannten Tage** ersetzt er merkrs Raster, für alles danach
bleibt es beim eigenen. Ein Tag, über den er nichts sagt, ist kein Tag ohne Unterricht.

| Was planr meldet | Was merkr zeigt |
|---|---|
| Ausfall | Kachel bleibt stehen, durchgestrichen und blass; zählt nicht als Unterricht |
| Raumänderung | Kachel mit dem neuen Raum statt dem Thema |
| Verlegung | Kachel im neuen Block; ohne Zielblock nur der Ausfall am alten Platz |
| Vertretung | eigene Kachel, ohne Kurs und ohne Klick, wenn merkr die Lerngruppe nicht führt |
| Aufsicht | ein schmaler roter Balken in der Zeile über dem Block, ohne Text - sie ist keine Stunde |

Gerechnet wird in `src/kern/tagesplan.js` (7 Tests). Die Zuordnung planr-Kurs zu merkr-Kurs macht
weiter `MerkrPlanr.kursFuer` - der Tagesplan reicht sie nur als Funktion herein, damit die beiden
Kernteile nichts voneinander wissen müssen.

Auf der planr-Seite steht die Rechnung in `lib/vplan-quelle.ts` als `tagesplanStand()`: Soll aus
`class_slots` plus die Befunde des Vertretungsplans. Sie ruft `vplanStand({uebernehmen:false})` -
ein Abruf aus merkr läuft still im Hintergrund und darf planrs Stundenplan nicht anfassen. Ein
hängender Schulserver hält den Rest der Antwort nicht auf: der Tagesplan läuft nebenher und fällt
im Fehlerfall auf leer zurück.

## Ein ergänzter Termin steht auch hier im ersten Block (04.09.2026)

planr zeigte am Freitag Mathe 9a im ersten Block, merkr nicht. Der Termin kam nicht aus dem
Stundenplan: er war drüben von Hand ergänzt ("Termin ergänzen" im Wochenraster) und trägt in
`termine` einen eigenen Block und Raum. Der Tagesplan rechnete das Soll nur aus `class_slots`, die
Stoffverteilung schickte je Termin nur das Datum - und merkrs Raster kennt nur die Regel.

Jetzt drei Stellen: planrs `tagesplanStand` nimmt solche Termine als Art `termin` mit auf,
`/api/stoffverteilung` gibt je Thema `block` und `raum` mit, wo der Termin sie hat, und der
Importer schreibt sie an die Stunde (`st.block`, `st.raum`). `kurseAmTag` hängt diese Stunden an
das eigene Raster, deshalb steht der Termin auch an Tagen, über die der Vertretungsplan nichts
sagt. Fehlt das Feld beim nächsten Abruf, fällt der Block wieder weg - anders als bei `regie`, weil
er eine Aussage über diesen einen Tag ist. Die Kachel trägt "zusätzlich", wie drüben.

**Zwei Blöcke, zwei Stunden (seit dem Vormittag desselben Tages):** die 9a lag am 4.9. im ersten und
im dritten Block, und beide Kacheln öffneten dieselbe Stunde, weil eine Stunde bis dahin Kurs und Tag
war (`ensureStunde(kurs, datum)`). Jetzt gehört der Block dazu: die Regelstunde trägt keinen
(`null`), ein ergänzter Termin seinen eigenen (`st.block`), und `stundeAm(kursId, iso, block)` löst
auf. Die Kacheln geben `data-block` mit, der Handler setzt `R.block`, und jeder Tagwechsel setzt ihn
zurück. Die zehn Aufrufe am eingestellten Tag laufen über `R.block`; die Terminreihe zeigt weiter
die Regelstunde. Bestand bleibt unberührt, weil kein Block dasselbe ist wie vorher.

Verlaufsliste der Mitarbeit: der Knopf "Ändern" trägt seit dem 04.09. die Stunden-Id, nicht nur das
Datum - sonst hätte er an einem Tag mit zwei Blöcken immer die Regelstunde geöffnet.

## Ziel und Verlauf zum Abhaken (seit 2026-08-22)

planr liefert mit der Stoffverteilung jetzt auch `ziel` (das Stundenziel) und `phasen` (Nummer,
Phase, Inhalt, Dauer). Sie stehen in merkr nicht zum Planen - geplant wird drüben -, sondern zum
Abhaken: im Abschluss-Dialog steht über den Namen das Ziel und darunter der Verlauf als Haken. Was
liegen blieb, geht beim Bestätigen mit an planr: alles erledigt heißt `zielErreicht: "ja"`, nichts
`"nein"`, dazwischen `"teilweise"`, und die offenen Schritte stehen im Klartext in der Notiz, die
drüben zur Reflexion wird. Ein eigenes Feld je Phase hat planr nicht; dafür wäre dort ein Schema zu
ändern, und ein Satz beantwortet die Frage beim Planen genauso.

Jeder Haken wird sofort behalten (`stunde.erledigt`) - der Dialog baut sich bei jedem Tipp auf eine
Note neu auf, und ein Haken, der dabei verschwindet, wird kein zweites Mal gesetzt.

**Dabei kam ein stiller Fehler heraus:** die zweite Fassung von `planImportieren` (die mit
`planrKlasse` und Halbjahresgrenze) übernahm `tuThemen` nicht mehr. Der Rückweg für gewackelte Themen
stand seither vollständig da und bekam nie etwas zu zeigen - der Block blendet sich ohne Themen
einfach aus, deshalb fiel es nicht auf. Seit dem 22.08. übernimmt der Importer die Themen wieder.

## Der Notenvorschlag war zu gut (25.08.2026)

Der erste echte Unterrichtstag hat 71 bestätigte Stundennoten geliefert, und daran ist der
Vorschlag gemessen worden: **in 19 Fällen hat die Lehrkraft von Hand korrigiert, 18 davon nach
unten.** Die Ursache stand in der Kurve - jeder Beitrag hob sofort, ein einzelnes "+" ergab die
Eins.

Seither ein Freibetrag statt einer geraden Linie durch den Nullpunkt: die ersten drei Beitragspunkte
sind die gewöhnliche Stunde und bewegen nichts, erst was darüber hinausgeht, hebt - und dann steil,
weil "besonders häufig" in der Beschlussvorlage genau der Sprung von der Zwei zur Eins ist.

| Beitragswert der Stunde | vorher | jetzt | von Hand gesetzt |
|---|---|---|---|
| 0 (keine Notiz) | 3 | 3 | 3 (34×) |
| 2 (ein gutes Wort) | 1 | 3 | 3 (5×), 2 (2×) |
| 3 | 1 | 3 | 3 (2×) |
| 4 (zwei gute) | 1 | 2 | 2 (6×) |
| 5 und mehr | 1 | 1 | 1 |
| −1 (keine Antwort) | 5 | 3 | 3 |

Der Vorschlag trifft damit 56 der 71 Noten statt 52 - und, was zählt, 15 der 19 Korrekturen.

Zwei Feinheiten dabei: **eine nicht beantwortete Frage allein zieht nicht mehr** (Freibetrag 1 nach
unten) - wer nicht antworten kann, hat nicht verweigert. Eine **Störung wiegt in der Einzelstunde
zwei** (`stundenbeitrag`) und schlägt deshalb sofort durch; in der Halbjahresachse bleibt sie eine
Verweigerung unter anderen, sonst hätte sich das Modell dort mitverschoben. Dieselbe Trennung gilt
für die Kappung: `stundeMax` gehört der Bilanz, `stundeKappeMax` der Einzelnote.

## Wie lief die Stunde? (seit 2026-08-26)

Im Abschluss-Dialog steht unter der Geschafft?-Liste ein Freitextfeld. Die Haken sagen, was
geschafft wurde; sie sagen nicht, dass die Klasse bei den Sachaufgaben abgerissen ist.

Der Satz geht mit der Rückmeldung als `notiz` hinaus und landet drüben in
`lessonPlans.reflexion`. **Dort lag er bisher tot:** `naechste_stunde` liefert die Vorstunde mit
Ausblick, Hausaufgabe und Merkhefteinträgen - die Reflexion fehlte, jede Rückmeldung war ein
Eintrag ins Nichts. Seit dem 26.08. steht sie in `vorstunde.reflexion` (planr, `lib/tuApi.ts`),
wie die Hausaufgabe nur für den Betreiber, und die Werkzeugbeschreibung sagt ausdrücklich, dass
sie schwerer wiegt als die Stofffolge.

Beobachtung und offene Phasen gehen als **eine** Notiz hinaus, die Beobachtung vorn: drüben ist es
ein Feld, und zwei Sätze davor zu trennen hieße, einen zu verlieren. Der Block entsteht jetzt auch
ohne Ziel und Phasen - sonst hätte eine Stunde ohne planr-Planung kein Feld.

Ein zweites Freitextfeld gab es einen Tag lang: es hing im Stundendialog und schrieb ins
Klassenprofil. Zwei Kästen für "was mir aufgefallen ist" sind einer zu viel - es ist am 26.08.
wieder entfernt worden, mit `profilBrief`, seinen vier Tests und der Brücke `planrProfilAnhang`.

## Der Rückweg zu planr (seit 2026-08-20)

planr liefert mit der Stoffverteilung je Termin `tuThemen` - woraus die TÜ dieser Stunde gebaut ist,
aktuelles Thema und Auffrischung zusammen. Im Stundendialog stehen sie als Ankreuzliste: was
gewackelt hat, geht per `POST /api/rueckmeldung` zurück, und die nächste TÜ zieht es vor.

Freien Text gibt es dort bewusst nicht. Ein Thema, das drüben keine Aufgabe trifft, stünde sechs
Wochen offen und ginge bei jeder TÜ als Keyword mit hinaus, das drillr nicht zuordnen kann. planr
prüft das inzwischen selbst - die Ankreuzliste ist trotzdem die richtige Bedienung, weil sie die
Frage beantwortbar macht, statt sie zu stellen.

Gemeldet wird über denselben Schlüssel wie der Abruf (`merkr.planr` im Schlüsselbund), nur als POST.
Der Haken bleibt lokal stehen (`stunde.gewackelt`), auch wenn das iPad gerade kein Netz hat; dasselbe
Thema zweimal zu melden legt drüben nichts doppelt an.

`kurs.planrName` und `kurs.planrFach` kommen aus dem Abruf und werden dort gepflegt: drüben heißt der
Kurs "9d" mit Fach "Mathematik", hier vielleicht "Mathe 9d". Ein Kurs ohne diese Herkunft meldet
nichts - dasselbe Muster wie `planrKlasse` bei der Zuordnung.

Namen gehen nicht hinaus. Die Rückmeldung kennt Kurs, Datum und Thema, sonst nichts.

## Regie: was am Lehrertisch liegen muss (seit 27.08.2026)

Zwischen Anwesend und Noten steht ein Reiter Regie. Er zeigt zum eingestellten Tag drei Dinge:
Thema und Ziel der Stunde, darunter die Regie aus planr, darunter den geplanten Verlauf zum
Mitlesen. Die Terminreihe darüber ist dieselbe wie in Sitzplan und Anwesenheit
(`STUNDENREIHE_TABS`), man blättert also mit denselben Kacheln.

**Der Reiter liest nur.** Geschrieben wird die Regie drüben in planr, im Stundenkopf oder über
`stunde_eintragen`; hier steht sie nach dem nächsten Abruf der Stoffverteilung. Ein Eingabefeld an
dieser Stelle hieße zwei Planungen an zwei Orten, und die zweite wäre die, die niemand
wiederfindet. Abgehakt wird der Verlauf weiter im Abschluss-Dialog, nicht hier.

Auf der planr-Seite ist es `lesson_plans.regie` (Migration `0022`, additiv) und geht als Feld
`regie` je Termin über `/api/stoffverteilung` mit - nur für den Betreiber, wie die Hausaufgabe. Der
Importer übernimmt es nach `st.regie`; fehlt das Feld im Abruf, bleibt der letzte Stand stehen,
statt eine Notiz zu löschen. Dasselbe Muster wie bei `tuThemen`.

**TÜ-Lösungen** (seit 03.09.2026): Unter der Regie steht eine Karte mit den Lösungen zur TÜ der
Stunde, nummeriert, Aufgabe klein darüber. Die erste Phase jeder Stunde heißt "TÜ + Vergleichen",
und dafür lagen die Lösungen bisher nur in drillr. planr holt sie dort ab, übersetzt das LaTeX in
Klartext und schickt sie als `tuLoesungen` je Termin - nur für die Stunden der nächsten Tage.
`MerkrPlanr.loesungenAusPlanr` bringt sie in Form (`st.tuLoesungen`), und wie bei `regie` bleibt
der letzte Stand stehen, wenn das Feld im Abruf fehlt. Ohne TÜ an der Stunde keine Karte.

## Graphit statt Pflaume (27.08.2026)

Die Oberfläche trug Pflaume auf hellem Lila. Im Verbund war das eine Modulfarbe wie selbrs Smaragd
oder planrs Indigo - auf dem Tisch, aufgeschlagen vor fünfundzwanzig Kindern, sah es nach
Grundschule aus. Jetzt Graphit (`#2f3439`) auf warmem Papier (`#f4f2ef`), Text `#1d2124`.

Die fünf Mitarbeitsstufen bleiben unangetastet: sie sind die einzige Stelle, an der Farbe etwas
bedeutet, und ein zurückgenommener Rahmen macht sie eher lesbarer. Geändert wurden die neun Werte
in `:root` und die vier hartkodierten Stellen daneben (Body und Ladeanzeige, Seitenleiste, Tische
im Sitzplan, Marke) - `docs/design-prompt.md` trägt dieselben Werte, damit die nächste Runde an der
Oberfläche nicht wieder lila herauskommt.

## Der Stundenplan kommt jetzt mit (27.08.2026)

Ein Kollege hat merkr installiert, planr verbunden - und sah trotzdem eine leere
Woche. Der Wochenplan hängt an `kurs.slots`, und die trug bisher jeder von Hand
ein: Tag, Stunde, A oder B, je Kurs. Bei sechs eigenen Kursen ist das einmal
Tippen und danach nie wieder ein Thema, beim zweiten Menschen ist es der Schritt,
an dem er hängenbleibt.

Dabei liegt der Plan drüben. planr führt ihn in `class_slots` und braucht ihn
selbst für die Terminerzeugung; er ging nur nie hinaus. Seit dem 27.08. trägt
`/api/stoffverteilung` je Klasse ein Feld `raster` - Wochentyp, Wochentag,
Doppelstunden-Block, Raum. Also planrs eigene Zählung, dieselbe wie im
Tagesplan: die Umrechnung auf merkrs Einzelstunden (`block*2-1`) steht damit an
einer Stelle statt an zweien.

**Übernommen wird nur in einen leeren Stundenplan.** Wer seine Stunden von Hand
eingetragen hat, dem soll ein Abruf am Dienstagmorgen nichts umstellen. Weicht
planrs Raster später ab, steht in der Kurskarte eine Zeile „In planr steht: Do 5.
(A)" mit einem Knopf daneben - welche der beiden Fassungen stimmt, weiß nur die
Lehrkraft. Der Stand von drüben liegt dafür als `kurs.planrSlots` bereit,
getrennt von dem, was gilt.

**Die A/B-Wochen mussten mit.** Sonst wäre das Raster angekommen und die halben
Stunden trotzdem unsichtbar geblieben: merkr rechnete den Buchstaben aus einem
Anker-Montag und der Zahl der Kalenderwochen seither, und ohne Anker gab es gar
keinen. planr zählt anders - der Wechsel läuft über Schulwochen, Ferienwochen
fallen heraus und der Takt läuft über sie hinweg weiter. Nach jeder ungeraden
Zahl Ferienwochen liefen die beiden auseinander, eine ganze Woche lang und in
jeder Kachel. Deshalb geht die Zuordnung jetzt als Liste hinaus, Montag für
Montag (`schuljahr.abWochen`), und merkr schlägt nach, statt zu rechnen. Der
Anker bleibt für alle ohne planr.

Gerechnet wird in `src/kern/raster.js` (8 Tests): Block zu Anfangsstunde, und
dieselbe Stunde in A und B wird zu „AB". Auf der planr-Seite baut die Route den
Kalender selbst, statt `aktiverKalender()` zu rufen - der liest den A/B-Modus
über die Browser-Sitzung, und dieser Abruf kommt mit einem Schlüssel.

**Dabei fiel ein stiller Ausfall auf:** `kurs.planrName` wurde nur von der alten,
längst ersetzten Fassung des Importers gesetzt. `MerkrRueckmeldung.brief` gibt
ohne diesen Namen `null` zurück - die Rückmeldung nach der Stunde ging also seit
dem Umbau des Importers gar nicht mehr hinaus, ohne Fehler und ohne Meldung.
Derselbe Fehlertyp wie damals bei `tuThemen`, an derselben Stelle. Jetzt
übernimmt der Importer `name` und `fach` wieder.
