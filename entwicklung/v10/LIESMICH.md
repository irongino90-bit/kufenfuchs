# Variante 10: offene Welten (26.12.2026)

Auftrag Nero: frei fahren und umdrehen, bei allen Sportarten, als eigene Variante 10. 9.1 bleibt unberührt.

## Bauen
`python3 entwicklung/v10/patch10.py "26.12. 09:27 Offen"` baut `kantenfuchs10/` aus `kantenfuchs91/` (Ordner wird jedes Mal neu erzeugt, nie von Hand ändern).
Eigene Dateien: `offen.js` (Motor und Welten), `welten10.js` (Weltdaten, kommt in parks.js), `r3zusatz.js` (Kacheln und Weltlage für die Grafik), `patch10.py` (alle Eingriffe).

## Wie es geht
- Der Fahr-Motor ist der alte. Er rechnet in seinem Rahmen (x quer, d voraus). Neu liegt dieser Rahmen in der Welt und dreht sich mit der Fahrtrichtung: `OFFEN` in berg.js (`v2r`, `r2v`, `rot`). `OFFEN.re = true` heisst: es wird in echten Koordinaten gerechnet (Weltbau, Karte), `OFFEN.real(f)` und `OFFEN.lokal(o,f)` schalten um.
- `bergY`, `praep`, `bodenAn`, `wasserY` rechnen den Ort um und rufen dann die Welt (`OW[WE].Y` usw.).
- `offenVor` (vor jedem Schritt): Kicker, Rails, Flächen und Halfpipes in der Nähe bekommen Stellvertreter im Rahmen des Motors, wenn sie bis rund 30 Grad in Fahrtrichtung liegen (`OTOL`). Rails gehen in beide Richtungen, Kicker nur in ihre.
- `offenNach` (nach jedem Schritt): die Fahrtrichtung folgt dem Bogen (`W.dreh`), kurz vor einem Hindernis richtet sie sich genau aus, langsam bergauf dreht er zur Falllinie, an Wänden, quer getroffenen Rampen und am Weltrand wendet er (`O.wend`).
- Grafik: die Welt ist eine Gruppe (`world`), die pro Bild gedreht und verschoben wird (`weltLage`). Gelände kommt als Kacheln von 96 m rund um den Fahrer (`weltO`). Gedrehte Dinge (`o.ro`, Bogenmass) baut `OFFEN.lokal`.
- Statt der Streckenkarte gibt es ein Radar, Fahrtrichtung oben (`offenRadar`).

## Welten
- `ostadt` Freistadt (Skate): Platz oben mit Treppe, zwei Rampen und Kante, unten Rails, Ledges und Kicker in alle Richtungen, Bowl, Pyramide, Hip, Buckel, rundherum eine Bank.
- `osee` Kabelpark (Wakeboard): See als Oval, Seil im Fünfeck mit Masten, an jeder Seite Kicker und Slider in Seilrichtung.
- `laax` Laax, der ganze Berg (Snowboard): frei nach dem Skigebiet, Massstab rund 1:3, aus dem Gedächtnis, nicht aus Kartendaten. Vier Starts (Vorab, Crap Masegn, Crap Sogn Gion, Nagens), acht Pisten, Snowpark mit Halfpipe, Wald, Ziel im Tal (d > 3415).

## Tests
- `node entwicklung/v10/fahr10.js <welt> [sekunden] [start]`: fünf Testfahrer frei durch die Welt.
- `node entwicklung/v10/spur10.js laax '()=>0' 400 0 60`: eine Fahrt Schritt für Schritt.
- `node entwicklung/v10/park10.js`: Parklinien, Rails und Halfpipe am Laax-Berg.
- `python3 entwicklung/v10/bild10.py <welt> <start> '[[sek,lenken,"js"],...]' /tmp/bild_`: Bilder aus dem Browser.
- `python3 entwicklung/v10/seite10.py`: Session-Ende und Ziel im Tal im Browser.
- Alte Welten in V10: `/tmp/parks10.js` (parks.js mit sim10.js) gibt dieselben Zeilen wie in 9.1.

## Offen
- Nichts davon ist auf einem echten Handy oder Brett geprüft, auch nicht, ob der Laax-Berg flüssig läuft (bis 49 Kacheln).
- Wer einen Kicker schräg anfährt, wird in den letzten Metern gerade gezogen; von der Seite ist er eine Wand.
- Motocross (elektrisch oder nicht, Wunsch Nero 08:51) ist nicht gebaut. Winchsurfen hat keine offene Welt. Lifte am Laax-Berg fehlen, die Fahrt endet im Tal.
- Karte in der Pause: zeigt die offene Welt, «Tippe auf eine Stelle» startet nur nach d.

## Nachtrag 09:48: Inselsee und Motocross
- `oinsel` Inselsee (Winchsurfen): See rund um eine Insel, Kicker und Slider rundherum. `grund:()=>0` in der Welt, weil die Insel sonst die Wasserfläche anhebt.
- `omx` Kiesgrube (Motocross, neue Sportart): `mx:1` in der Welt. Die Maschine zieht von selbst (`schub` 19 m/s, `schubA`), nach vorn lehnen bremst, Sprünge sind Gelände (Tables, Wellen), dazu Rampen. `SB()` ist dort aus (Tricks wie Snowboard). Maschine und Blick nach vorn: `motoBau`, `motoBild` in r3zusatz.js.
- Offen beim Motocross: kein Motorton, keine Wahl Elektro oder Benzin, die Piste hat die Farbe von Beton, Tricknamen sind die vom Snowboard, nur eine Welt.

## Nachtrag 09:53: drei weitere offene Welten
- `ohalle` Halle 9 (Skate): enge Anlage mit Funbox, hohen Wänden an den Enden, Kanal, Podest, Rails kreuz und quer. Fahrt «Punktejagd: 2 Minuten».
- `okar` Hinterkar (Snowboard): freies Gelände ohne Pisten: Felsstufen, Kissen, zwei Rinnen, Windlippen, lichter Wald. Drei Einstiege und eine Punktejagd.
- `omx2` Waldrunde (Motocross): `mxWelt(id, Grenzen, Punkte, {h, ab, v, wald})` baut eine Motocross-Welt aus einem Linienzug; so entsteht jede weitere Piste mit einer Zeile.
- Vorbilder nur aus dem Gedächtnis (Hallen-Level der alten Skate-Spiele, Backcountry in Snowboard-Spielen), keine Recherche im Netz, eigene Namen und Anlagen.

## Nachtrag 27.12., 14:55: Gleitschirm, Flusssurfen, Foil
- **Gleitschirm** (`oflug` Talwind): eigene Flugrechnung `fliegUpd` statt des Fahr-Motors (`W.flieg`). Fahrt, Sinken, Kurven, Thermik (`TH`), Hangaufwind (Wind in +x), Ringe je Level (`RINGE`, gesetzt in `W.start`), Landung auf dem Landeplatz `LP`. Schirm und Flugkamera: `schirmBau`, `motoBild` in r3zusatz.js. Test: `node entwicklung/v10/flug10.js`.
- **Flusssurfen** (`osurf1` Bremgarten, `osurf2` Eisbach, `osurf3` Stadtwelle Zürich, `osurf4` Wellenhalle): `surfWelt(id,{B,H,L,mauer,deko})`, Rechnung `welleUpd` (`W.surf`): quer fahren, auf der Flanke vor und zurück, Wenden an den Rändern, Sprung, 360, Abgänge. Die Wasserfläche folgt der Welle über `W.wasserM` und `W.wstep`. Test: `node entwicklung/v10/surf10.js`.
- **Foilsurfen** (`ofoil` Foilbucht): Wasserwelt ohne Seil (`ohneSeil`), Dünung als Wasserform, Brett auf Mast und Flügel (`W.foil`).
- Die Surf-Orte sind frei gebaut, keine Nachbauten nach Karte oder Foto.

## Nachtrag 28.12., 10:55: Flusswelle neu, Press, Rail, Laax nach echten Höhen
- **Flusswelle** (`welleUpd`): Schwung `F.E` aus Bögen, Lage auf der Flanke hängt an Ort und Schwung (Mitte tief, Rand hoch an der Lippe), Brett langsam drehen lenkt, schnell drehen (über 300 Grad pro Sekunde) ist Shuvit 180 oder 360, kurz nach einem Sprung «gesprungen». Schwellen geschätzt.
- **Seitlicher Press in offenen Welten:** `OFFEN.vmin()` hält im Press oder Butter das alte Mindesttempo 5,5 m/s.
- **Rail fängt feiner** (nur V10): Bereich 1,6·F statt 2,6·F in der Luft, Zug 2,2 statt 5, am Boden 1,15·F statt 2,4·F.
- **Laax nach echten Höhen:** `entwicklung/karte/laax-hoehen.json` (swisstopo, Raster 50 m, 221 × 171 Punkte, über Neros Chrome von api3.geo.admin.ch `profile.json` geladen und aus seinem Download-Ordner geholt). Daraus baut patch10.py `laaxdem.js`. Massstab 1:2, x nach Westen, d nach Süden. Stationen an echten Koordinaten (`ST` in offen.js). Pisten von Hand zwischen die Stationen gelegt: OpenStreetMap (Overpass) hat am 28.12. mit 406 und 504 abgelehnt, später noch einmal versuchen.
- Weg für weitere Karten: in Chrome eine Seite von geo.admin.ch öffnen, Daten per Skript holen, als Datei herunterladen, aus `C:\Users\gino9\Downloads` holen (Ordner ist nur lesend freigegeben).

## Runde 13 (28.12.2026, 11:10): Karte von OpenStreetMap, Wellen nach Karte, Bergstationen
- `entwicklung/karte/kufenfuchs-osm.json`: Auszug aus OpenStreetMap (Laax: Pisten, Lifte, Parks; Bremgarten, Eisbach, Ebikon: Häuser, Gewässer, Brücken), über Neros Chrome von overpass-api.de geladen. `osmbau.py` macht daraus `laaxosm.js` (LAAXOSM und SURFOSM).
- Laax: 170 Pisten nach Farbe (blau, rot, schwarz präpariert, Freeride nicht), 30 Lifte mit Masten, Parks an den echten Orten (Curnius, Ils Plauns, Superpipe und MiniPipe als Kickerreihen, die Pipe selbst fehlt). Radar zeigt die Pisten in ihrer Farbe.
- Bergstationen (`bergst` in r3zusatz.js): grosse Station mit Bahnhalle, Restaurant, Terrasse an den Hauptstationen und oben an langen Bahnen, kleine Station an den übrigen Liftenden. Eigene Form.
- Flusswellen: Im Spiel fliesst das Wasser gegen d, die Karte ist darum um 180 Grad gedreht eingesetzt. Eisbach: Brücke der Prinzregentenstrasse direkt vor der Welle, Kanal 12 m, Häuser nach Grundriss (Haus der Kunst). Bremgarten: Welle mitten in der Reuss (`frei`), seitlich fährt man aus der Welle; Flussbreite 64 m ist angenommen. Ebikon: Halle mit dem Grundriss des Freizeitgebäudes (97 × 67 m, 15 m hoch), Becken in der Mitte angenommen.
- Nicht nach Fotos gebaut: Formen von Brücke, Häusern und Halle sind einfach gehalten. Neue Bausteine: `bau` (gedrehtes Haus nach Grundriss, `hohl` = Halle von innen), `bogen`, `leute`.

## Runde 14 (28.12.2026, 11:20): Halfpipes, Schwerkraft, Punkteliste, Karte und Grundrisse
- Laax: Superpipe (x 152, d 3224–3294, 6,2 m tief) und MiniPipe (x 192, d 3236–3290) unter Crap Sogn Gion, Lage aus OpenStreetMap. Der Motor kennt Pipes nur längs d: gerade gestellt (echt rund 22 und 45 Grad schräg). Rund um jede Pipe gilt die Höhe der Mittellinie (kein Quergefälle). Nicht mit dem Testfahrer gefahren.
- Einstellung «Schwerkraft» (Springen): Standard 1,18 (kürzere Flüge), «wie bisher» 1, dazu 1,4 / 1,65 / 0,85. Welten mit eigener leichter Schwerkraft (Mond) bleiben. Nur Variante 10.
- Punkteliste: `punkte()` schreibt in `S.pl`; am rechten Rand stehen die letzten vier Tricks mit Punkten, im Endbild die Tricks nach Punkten und das Total.
- Karte im Pausenmenü: in offenen Welten im richtigen Seitenverhältnis, dazu Grenze der Welt, Pisten, Orte, Starts aller Aufgaben, Massstab (`offenKarteZu`).
- `plan10.py <Ordner> [Welten]`: speichert die Karte jeder Welt als Bild (Grundrisse).

## Runde 15 (28.12.2026, 11:26): graue Schicht, feste Gebäude
- Graue Schicht in Laax (und Hinterkar, Talwind): Das Fernnetz hat Maschen bis 92 m und stach überall durch das nahe Gelände. Jeder Punkt des Fernnetzes nimmt jetzt die tiefste Höhe im Umkreis einer Masche (patch10.py, fernBau).
- Gebäude sind fest: `bau` und `bergst` in offenNach, Rechteck nach Grundriss und Drehung, darüber springen geht. Meldung «In die Hauswand» / «In die Station gefahren». Die grossen Stationen stehen jetzt 36 m bergseits des Startpunkts.

## Runde 16 (28.12.2026, 11:32): Flips durch Lehnen, Karte gross und zoombar, Start an der Station, Tiefschnee
- Flips: in der Luft länger als 0,32 s mehr als 10 Grad nach hinten oder vorn lehnen gibt Back- oder Frontflip (wenn die Höhe reicht), dazu seitlich gekippt (über 0,4) kommt eine halbe Drehung dazu: Cork. Wrapper um `upd` in offen.js, gilt in allen Welten der Variante 10.
- Karte der offenen Welten: füllt die Breite, Knöpfe «Grösser +» und «Kleiner −», verschieben mit dem Finger (Rahmen `kwrap`).
- Laax: Die grosse Station steht am echten Ort, der Start liegt 27 m davor auf der Talseite, Blick in der Falllinie.
- Tiefschnee: das Brett sinkt weniger als halb so tief ein (r3.js, Formel `ti`).

## Runde 17 (28.12.2026, 11:37): Betonoase Aarau nach Fotos und Luftbild
- Neue offene Skate-Welt `obeton` «Betonoase Aarau» (offen.js, welten10.js), Massstab 1:1, 52 × 60 m mit Umgebung, die Platte 34 × 40 m.
- Quellen, am 28.12.2026 über Neros Chrome angesehen: Fotos auf terrain-sud.ch/projekte/betonoase, Video «DIY Skatepark Betonoase, Torfeld Aarau» (YouTube, MBommeli), Luftbild in Google Maps (Betonoase Skatepark, Torfeldstrasse 17, 47.39248 N / 8.06214 E). Keine Bilder gespeichert, nur angesehen.
- Gebaut: die betonierte Kurve mit Coping (Radius 6 m, 1,25 m hoch), Bank mit rundem Abschluss im Norden, Wallride am gelben Baucontainer (1,8 m), zwei kleine Rampen vor der Sprayerwand, drei Slappy Curbs, Fichte, Sprayerwände, Bürohaus, Holzbau, blauer Container.
- Genauigkeit: Lage aus dem Luftbild auf etwa 2 m, Höhen und Radien aus Fotos geschätzt. Miniramp und Spineramp des Terrain Sud fehlen. Am Container dreht der Fahrer um, statt zu stürzen (`wallride`).

## Runde 18 (28.12.2026, 11:40): Park-Setups in Laax
- Parks (Curnius, Ils Plauns) neu als Linien in Falllinie mit 15 m Abstand: Jib-Linie (gerades Rail, Kink, Box, Cannon Rail, Down-Flat-Down, Rainbow), Kicker-Linien (s bis xl), aussen Sidehits (0,55 rad nach aussen gestellt). Nach jedem Teil Platz für Flug, Landung, Anlauf (`LANG`). Liste `belegt` verhindert, dass Teile ineinander stehen; auch die Teile an den Pisten prüfen dagegen. Kleinster Abstand zweier Teile am ganzen Berg: 17,5 m.
- Noch nicht: gebaute Landungen (Tische) in den offenen Welten, weil die Geländeformen des Motors nur längs d liegen.

## Runde 19 (28.12.2026, 11:44): Terrain Sud ganz, Miniramp, Spineramp
- `obeton` umfasst jetzt das ganze Terrain Sud (90 × 112 m aus dem Luftbild): Park im Südwesten (um V = 48 m nach Süden geschoben), Miniramp vorn bei den Gleisen, Spineramp beim Park vor dem Container (Lage nach Neros Angaben, genaue Stelle und Masse geschätzt), Container und Buden auf dem Platz frei gesetzt.
- Angesehen: Luftbild des ganzen Areals und die Übersicht des Instagram-Profils diy_betonoase (die ersten rund zwölf Beiträge), nicht alle 51 Beiträge, Street View noch nicht.

## Runde 20 (28.12.2026, 11:48): Terrain Sud belebt, Winch-Tempo, Figur in der Grotte
- Terrain Sud: weisses Zelt im Zirkus-Stil (`zelt`), Holzbühne wie ein Tipi (`tipi`), Partyzelt, zwei Sandkästen (`sandk`), Buden. Nach Neros Beschreibung, Lage frei gesetzt. Zelt, Bühne und Sandkasten sind fest.
- Einstellung «Tempo der Winde» (Steuerung): normal, gemütlich 0,88, schnell 1,1, sehr schnell 1,2; wirkt auf Zug und Zieltempo in `aare` und `oinsel`, auch nach Umstellen in der Pause.
- Kristallgrotte: Figur, Brett und Kleidung bleiben die der Sportart, aus der man kommt (`RUECK.sk/wa/sb`), vorher immer Snowboarder.

## Runde 21 (28.12.2026, 11:52): Bergstation Crap Sogn Gion nach Fotos
- `bergst` mit `art:'csg'` (r3zusatz.js): weisse runde Trommel (Durchmesser 28 m, vier Geschosse) auf schmalerem Sockel mit dunklen Fensterbändern, langer weisser Trakt mit Bandfenstern, Bahnhalle seitlich, Terrasse, Antennenmast. Nach Fotos aus der Bildersuche (über Neros Chrome angesehen, nichts gespeichert), Masse geschätzt, ohne Schriftzüge. Kollision nach den drei Baukörpern, Start 40 m vor der Station.
- Im Spiel nur aus der Nähe und angeschnitten gesehen, nicht als Ganzes geprüft. Die übrigen Stationen haben weiter die einfache Form.

## Runde 22 (28.12.2026, 11:56): Wellen nach Fotos
- Angesehen (Bildersuche über Neros Chrome, nichts gespeichert): Eisbachwelle, Flusswelle Bremgarten, Indoor-Welle in der Mall of Switzerland.
- Eisbach: Steinbrücke mit drei flachen Bögen, Pfeilern und Brüstung, Holzstege an beiden Seiten, Häuser hinter der Brücke.
- Bremgarten: Welle 26 m breit quer im Fluss, Kiesinsel mit Büschen und wartenden Surfern (`insel` in surfWelt), flussaufwärts Turm und Giebelhäuser. Unsicher: Bremgarten hat zwei Wellen; der Kartenpunkt «Bremgartner Welle» und die Fotos mit Altstadt passen nicht sicher zusammen.
- Ebikon: dunkle Decke, Holzwände, Glasbrüstung ums Becken, Pflanzen. Beckenboden nicht blau.

## Runde 23 (28.12.2026, 12:00): Betonoase nach Instagram, Bremgarten geklärt
- Instagram-Profil diy_betonoase durchgesehen (rund 40 Beiträge als Vorschaubilder, über Neros Chrome). Ergänzt: lange Betonkante mit Stahlkante, zweite kurze Kante, blaue Stahlrampe, bunt besprayter Schuppen. Lage frei gesetzt. Street View noch nicht angesehen.
- Bremgarten: Nero meint die Welle beim Inseli. Das passt zur gebauten Welle mit Kiesinsel.

## Runde 24 (28.12.2026, 12:05): Lifte zum Benutzen
- Laax: 28 Lifte aus der Karte sind benutzbar (`OW.laax.lifte`). Wer sich einer Talstation auf 24 m nähert, steigt ein (geht der Stationswand vor). `liftUpd` trägt den Fahrer am Sessel entlang der Trasse hoch, 6,6 m über Grund, 18 bis 46 m/s (rund 20 s je Lift). Ausstieg vor der Bergstation, umgedreht talwärts, 6 s Sperre.
- Seil (`seil`) alle 35 m, jeder dritte Abschnitt mit Sessel, Masten alle 70 m. Der eigene Sessel hängt am Fahrer (`sesselBau`).
- Kein automatisches Ende mehr im Tal: Punkte und Medaille werden beim Erreichen des Tals gutgeschrieben (`W.tal`), die Fahrt geht weiter.
- Test: alle 28 Lifte im Rechner eingestiegen, oben angekommen, 4 s danach ohne Sturz. Die Sessel am Seil stehen still; Gondeln sehen gleich aus wie Sessel.

## Runde 25 (28.12.2026, 12:09): Kristallgrotte mit mehr Inhalt
- Acht Sidehits an den Wänden (werfen zur Mitte), sieben Buckel hoch an der Wand zum Wallride, zwei Rails an der Wand (1,5 m hoch), eine Box am Schluss. Drei Linien im Testlauf ohne Sturz.

## Runde 26 (28.12.2026, 12:13): Steuerung in der Hand
- Dreh-Knopf am Boden: steht das Brett nicht gerade, dreht er in Vierteldrehungen auf dem kürzesten Weg zurück zur Fahrtrichtung (Tal, Zugrichtung oder Fahrtrichtung in offenen Welten); steht es gerade, stellt er quer. Mit Stickrichtung gilt weiter die gewählte Seite.
- Daumen am Anschlag: Stick eine halbe Sekunde ganz zur Seite halten dreht das Brett mit 150 Grad pro Sekunde bis zum Anschlag (`CFG.anschl`: 90, 45, 180, 360, aus). Loslassen stellt zurück (bis 90 Grad) oder auf die nächste Vierteldrehung.
- Auf dem Wasser bremst Querstellen bis auf rund einen Zehntel des Tempos (vorher ein Drittel).
- Geprüft im Spiel mit fester Spielzeit: Schnee 18,4 → 5,5 m/s bei 90 Grad, Inselsee 19,1 → 2,1 m/s, nach dem Loslassen wieder gerade. Auf der Aare dreht der Stick in der Luft über den Wellen weiter (bestehende Regel für Drehungen in der Luft), dort nicht sauber geprüft.
- Noch nicht: Handy spiegelt die Brettlage beim Kippen im Querformat, Buttern auf dem Wasser eigens geprüft.

## Runde 27 (28.12.2026, 12:17): Liftfahrt schöner
- Lange Bahnen (über 700 m) fahren als Gondel mit Glaskabine, kürzere als Sessel. Der Fahrer sitzt in der Gondel oder am Sessel. Kamera seitlich hinter dem Fahrer.
- An jedem Seilabschnitt fährt ein Sessel oder eine Gondel mit 5 m/s bergwärts (`userData.fahr`, bewegt in `motoBild`).

## Runde 28 (28.12.2026, 12:21): weitere Stationen nach Fotos
- Vorab Gletscher (`art:'vorab'`): flacher dunkler Rundbau mit Glasband und auskragendem Dach. Crap Masegn (`art:'masegn'`): braunroter Holzbau mit Satteldach, helle Bahnhalle. Laax Murschetg: sechs graue Steinwürfel um die Talstation. Nach Fotos aus der Bildersuche, Masse geschätzt.
- Im Bild geprüft: Vorab. Crap Masegn war im Bild hinter der Kuppe, nicht gesehen. Übrige Stationen (Nagens, Curnius, Falera, Flims und die kleinen) einfache Form.

## Runde 29 (28.12.2026, 12:37): Motocross mit Töff aus Blender
- Zwei eigene Modelle ohne Marke: `toeff.glb` (Benzin, orange, Motor und Auspuff) und `toeff-e.glb` (Elektro, hell, Akkugehäuse). Quelle: `blender/toeff_bau.py` (in Blender ausführen, `ELEKTRO=1` für die zweite Variante), Rohdateien `toeff.blend`, `toeff-e.blend`. Vorlagen für die Proportionen nach Nero (12:24): übliche Crossmaschine, Elektro nach Art des Stark Varg.
- `toeffBild()` in `r3zusatz.js`: Räder drehen, Lenker schlägt ein, Whip dreht den Töff um die Mitte. `poseMoto()` in `mensch.js` (über `patch10.py`): Hände am Lenker, Füsse auf den Rasten, sitzen oder stehen, Superman, Nac-Nac. Helm und Stiefel.
- Tricks in `offen.js` (in der Luft): seitlich kippen = Whip, nach vorn lehnen = Superman, vorn und seitlich = Nac-Nac, lang nach hinten = Backflip. Landung im Trick = Sturz. Punkte bei der Landung.
- Einstellungen `mxan` (Benzin/Elektro) und `mxgas` (von selbst / nach hinten lehnen). Motorton `mxTon`.
- Tests: `mx10.js` (Tricks, Landungen, Gas), `posetest.html` mit `posebild.py` (Prüfbild der Haltungen), `bildnah10.py`.
- Nicht geprüft: Flug im Spielbild aus der Nähe, Motorton (nicht gehört), Fuchs-Figur auf dem Töff.

## Runde 30 (28.12.2026, 12:44): neue Crosspiste
- `mxWelt` neu: Sprünge wie auf einer Crosspiste statt runder Buckel. Tables, Doubles, Step-ups, ein Wellenfeld; Längen ans Tempo angepasst (`LS`), keine Sprünge näher als 16 m an einer Kurve. Anlieger in den Kurven (Aussenseite steigt an). Piste 16 m breit.
- Freestyle-Ecke im Innenfeld: Stahlrampe, dahinter Landehügel aus Erde, Zuschauer, Zelt. Die Holzrampen auf der Piste sind weg.
- Boden: brauner Erdboden (`erde:1`, Uniform `uE` im Stadtboden-Shader in `optik.js`). Zuschauer an den grossen Sprüngen.
- Test `mxbahn10.js`: Testfahrer folgt der Mittellinie. Kiesgrube 13 Sprünge, 90 s ohne Sturz. Waldrunde 14 Sprünge, 110 s, ein Sturz (Baum, nach Abkommen von der Piste).
- Nicht geprüft: Anlieger und Freestyle-Ecke im Bild, Fahrgefühl der Sprünge von Hand.

## Runde 31 (28.12.2026, 12:50): Gleitschirm mit richtiger Thermik
- Thermik in `fliegUpd` neu: Kern lehnt sich mit der Höhe in den Wind (`LEE`), pulsiert langsam (`thSt`), unten schmal und oben breit, am Rand leichtes Sinken und sanftes Schütteln, dreht leicht, läuft unter der Wolkenbasis (`BASIS` 540 m über dem Fuss) aus. In den Ring-Levels (Talflug, Hangflug) bleibt sie ruhig wie bisher.
- Bild: die Kugelsäule ist weg. Quellwolke über jeder Thermik (wächst mit der Stärke), Wolkenschatten am Boden, wenige blasse Flocken im Schlauch, zwei kreisende Vögel (`zusatzBau`, Typ `thermik`).
- Flug: Schräglage baut sich träge auf, leicht gebremst sinkt er am wenigsten, zu lange voll gebremst gibt Strömungsabriss, Abfangen vor dem Aufsetzen, Wind 1.6 m/s nach Osten (ausser in den Ring-Levels). Vario-Ton beim Steigen, Einstellung `vario`.
- Neues Level «Streckenflug» (`fl5`, `ringe:3`): drei Wendepunkte (Typ `wende`), dann landen. «Wolkenbasis erreicht» gibt 150 Punkte.
- Test `flug10.js`: Talflug 10 von 10 Ringen, Thermik kreisen 227 Punkte in 180 s (vorher 220), Streckenflug alle drei Wendepunkte. Hangflug-Testflieger schafft wie vorher nur einen Ring.
- Nicht geprüft: Wolkenschatten, Flocken und Vögel im Bild; Vario-Ton nicht gehört.

## Runde 32 (28.12.2026, 12:58): Firnkessel, Snowboard-Welt im Stil der Park- und Backcountry-Spiele
- Neue offene Welt `oshred` «Firnkessel» (offen.js, welten10.js), 840 × 2300 m, eigene Anlage. Links Slopestyle (drei Rail-Sektionen, vier Tische m, l, xl, pro), Kickerlinie (fünf Tische s bis xl), Jib-Linie, Sidehits; Mitte Big Air (xxl, mega) und Superpipe; rechts freies Gelände (Felsstufen, Kissen, Windlippen, Stämme); unten Jib-Garten und Wald. Drei Lifte (`lifte`), sechs Aufgaben.
- Gebaute Sprünge (`tisch` im Gelände): Podest im Anlauf, Kicker, flacher Tisch, lange steile Landung. Tisch- und Landungslängen nach gemessenen Flugweiten gesetzt.
- Test `linie10.js welt ev x`: fährt eine Linie gerade ab und meldet jeden Flug. Slopestyle 36, 42, 48, 53 m; Kickerlinie 30 bis 48 m; Big Air 63 und 58 m; alle landen in der Landung, kein Sturz. Lifte: alle drei tragen hoch, kein Sturz beim Aussteigen.
- Nicht geprüft: Sprünge und Pipe im Bild, Rails und Pipe vom Testfahrer nicht gefahren, Tempo unter 18 m/s (dann landet man eher auf dem Tisch).

## Runde 33 (28.12.2026, 13:05): Nordquartier, grosse offene Skate-Karte
- Neue Welt `ogross` «Nordquartier» (offen.js, welten10.js), 260 × 420 m, eigene Anlage nach Art der besten Skate-Spiele (Wunsch Nero 13:00): Schulhof, Plaza auf drei Ebenen, Strasse, Skatepark (Nieren-Bowl, Pool, Pyramide, Hip, Buckel), Kanal mit Böschungen, Rampenplatz (Miniramp, Vert, Funbox). Rund 70 Rails, Kanten und Kicker, sieben Aufgaben mit Starts in jedem Bereich.
- Boden nach Bereich: Asphalt, Pflaster (Plaza), Beton (Park und Kanal). Superpipe heisst in Firnkessel und Laax jetzt «Superpipe» statt «Naturpipe» (karte.js).
- Test: Zufallsfahrer in sechs Starts je 40 s, keine Fehler, keine Stürze, Rails werden gefahren. Nicht geprüft: Treppen, Bowl, Pool, Miniramp und Vert von Hand; Bild nach dem Tausch der Bodenarten nicht neu gemacht.
- Notiert für später (Brainstorm 12:56): Geister-Duell gegen den Lauf eines Kollegen. Erst nach dieser Etappe.

## Runde 34 (28.12.2026, 13:09): Trick-Plätze
- Einstellungen, Gruppe «Trick-Plätze»: 1., 2., 3. Klatschen in der Luft (`k1`–`k3`), schnelles Doppelklatschen (`kd`, Rhythmus unter 0,33 s), Wischen hoch, runter, links, rechts einfach und doppelt (`wo`, `wu`, `wl`, `wr`, `woo`, `wuu`, `wll`, `wrr`). 18 Tricks zur Wahl (`TV` in index.html), «wie bisher» lässt den Platz unverändert (Grundeinstellung überall).
- `trickTun`, `trickPlatz`, `trickWisch` in offen.js; eingehängt in `clap()` (spiel.js) und ins Wischfeld (parks.js). Zwei oder mehr Platz-Tricks in einem Flug geben «Kombo ×n».
- Fehler behoben: der Cork (auch der durch Lehnen aus Runde 18) zählte auf dem Brett nicht, weil der Motor die Drehung jedes Bild neu rechnet. Jetzt wird der Startwinkel geschoben.
- Test `trick10.js`: unbelegt wie bisher (Backflip Indy 155), Stalefish und Backflip auf Plätzen, Cork gibt «Rodeo 180», Rhythmus gibt Frontflip. Wischen nicht im Rechner geprüft.

## Runde 35 (28.12.2026, 13:14): Rückmeldungen aus Neros Test
- Blinken bei Gleitschirm, Flusswelle und im Lift behoben: diese Rechnungen zählten die Schonzeit `s.safe` nie herunter, darum blinkte die Figur dauernd.
- Bewegungssteuerung: `tiltLes(dt)` liest das Kippen von Brett oder Handy auch in `fliegUpd`, `welleUpd`, `liftUpd`. Vorher kam dort nur der Daumen an.
- Lift: der Fahrer steht in der Gondel oder sitzt auf dem Sessel (`poseMoto` mit `lz`), dreht sich nicht mehr mit dem Brett; Kippen lässt Gondel oder Sessel schaukeln.
- Startmenü: Sport und Welt stehen oben, die Levels darunter.
- Nicht geändert: Bremgarten (Lage und Fliessrichtung unklar, kommt mit dem Detail-Durchgang). Sessel im Bild nicht geprüft (nur Gondel). Kippen am echten Gerät nicht geprüft.

## Runde 36 (28.12.2026, 13:20): Detail-Durchgang, erste Modelle aus Blender
- `blender/station_bau.py` baut drei eigene Modelle: `csg.glb` (Bergstation Crap Sogn Gion nach Fotos: Trommel mit vier Geschossen, Fensterbänder mit Sprossen, Dachgeländer, Antennenmast, langer Trakt, Bahnhalle mit Seilscheiben, Holzterrasse mit Tischen und Schirmen; 13 400 Dreiecke), `gondel.glb` (Kabine mit Glas, Wanne, Skiköcher, Gehänge), `sessel.glb` (Vierersessel mit Bügel und Fussraste). Rohdateien `.blend` und Vorschaubilder im Vault unter `entwicklung/blender/`.
- `modell(name, alt)` in r3zusatz.js lädt ein Modell einmal und klont es; bis es da ist, steht die alte Form. `sesselBau`, `gondelBau` und die Station `art:'csg'` nutzen es.
- Im Spielbild geprüft: Gondel (Firnkessel), Sessel am Seil (klein, Laax). Die Station im Spiel nur am Bildrand gesehen (Terrassenpfosten), nicht als Ganzes.
- Offen im Detail-Durchgang: übrige Stationen, Masten, Häuser, Bäume, Texturen, Licht, Grafik-Stufe; Bremgarten und die anderen Spots nach Fotos.

## Runde 37 (28.12.2026, 13:26): Butter in Kipprichtung
- Bild der Figur: steht das Brett verkehrt herum (Fakie, `cos(psi) < 0`), wird die Press-Seite gespiegelt. So drückt sie immer dorthin, wohin gekippt wird. Nur das Bild, Punkte und Namen unverändert. Nicht am Gerät geprüft.
- Die Grundeinstellung «Stand» ist bereits «längs zum Fernseher» (erster Wert). Ein Gerät mit gespeicherter anderer Wahl behält diese.

## Runde 38 (28.12.2026, 13:30): Ollie ruhiger, Anzeige neu geordnet
- Ollie aus dem Nichts: echte Ollies brauchen 1,5-mal länger freien Fall (Regler `oemp` «Echte Ollies: Empfindlichkeit», «fein (wie bisher)» stellt den alten Wert); das Mikrofon hört nicht hin, solange der Kommentator redet (`KO.redet`); Rufen braucht 11 statt 8 Bilder und einen höheren Pegel; «Klatschen» hat eine Stufe «sehr unempfindlich» mehr.
- Anzeige in offenen Welten: Karte ganz oben links (in der Hand 112 statt 150 Punkte gross), Punkte und Fluginfo darunter; Sternenleiste oben neben der Pause.
- Im Bild geprüft: Handsteuerung in Laax, Gleitschirm. Ollie-Erkennung nicht am Gerät geprüft; Ursache des Dauerspringens ist eine Vermutung (Kommentator im Mikrofon, feine Freifall-Schwelle).

## Runde 39 (28.12.2026, 13:36): Gleitschirm-Akro, Bremgarten gedreht, Sterne nur wo sinnvoll
- Akro (`flAkro` in offen.js, eingehängt in `clap`, `handGrab`, `handFlip`, `handSpin`): Wingover, SAT, Helikopter, Misty Flip, Looping, Tumbling, Infinity Tumbling; Verbindungen Joker (Looping in Helikopter) und Esfera (SAT, Tumbling, SAT); Kombos zählen mehr. Mindesthöhe 70 m, Abbruch unter 22 m. Auf dem Brett wählt das Lehnen beim Klatschen den Trick, schnelles Doppelklatschen gibt den Looping. Bild: der Schirm dreht mit (`akV`).
- Bremgarten: die Umgebung steht um 180 Grad gedreht (`osm(..., um)`), die Insel ist gespiegelt. Der Surfer steht damit auf der anderen Seite des Buckels und schaut flussaufwärts. Im Bild nicht eindeutig zu beurteilen.
- Sternenleiste wird beim Gleitschirm, auf der Flusswelle und beim Motocross nicht gezeigt (dort bewirken Sterne nichts).
- Kippen nach vorn und hinten wirkt beim Gleitschirm in «kippen und Daumen» bereits über `pressDeg` (seit Runde 35 kommt das Kippen an). «Mitte» nullt dort die Kipp-Lage.
- Test `akro10.js`: Misty Flip 300, SAT ×3 450, Helikopter 220, Infinity Tumbling 1280, Joker 720.

## Runde 40 (28.12.2026, 13:45): Skate-Tricks auf den Knöpfen von Flusswelle und Winchsurfen, Rhythmus als Grundeinstellung
- Flusswelle (`welleTrick` in offen.js, eingehängt in `handGrab`, `handFlip`, `handSpin`): Sprung = Ollie, Grab = Ollie mit Grab (Stick wählt den Grab), Dreh = 180, Flip = Pop Shuvit. Vom Wasser aus springt er zuerst ab. Die Namen der Knöpfe bleiben.
- Winchsurfen (`aare`, `oinsel`): Flip dreht das Brett unter den Füssen wie beim Skaten (`brettFlip`) statt eines Körper-Flips.
- Grundeinstellung «Schnelles Doppelklatschen» = Backflip (beim Skaten Kickflip); die anderen Plätze bleiben «wie bisher».
- Test im Rechner (Eisbach): Ollie 90, Ollie mit Indy 240, Pop Shuvit 260 plus Ollie 90. Dreh und Winchsurf-Flip nicht im Rechner geprüft, Bild des Shuvit nicht geprüft.

## Runde 41 (28.12.2026, 13:50): Quer buttern bei Tempo, Winchen langsamer
- Quer buttern: Brett über 55 Grad quer, Press über 0,35 und schneller als 7 m/s zählt nach 0,25 s als Butter-Slide (`s.qb`). Dann lenkt er nur noch 30 Prozent, bremst höchstens 1,5 m/s² und poppt über Kuppen heraus («Butter-Pop», 40 Punkte). Gilt in allen Welten der V10 ausser Wasser, Motocross, Gleitschirm, Flusswelle. Hangwärts lehnen im Bild fehlt.
- Winchen: Grundtempo 10 Prozent tiefer, zwei Stufen mehr («sehr gemütlich», «etwas schneller»).
- Nur auf Fehlerfreiheit geprüft (sechs Welten), das Rutschen selbst nicht im Rechner und nicht am Gerät.

## Runde 42 (28.12.2026, 14:10): Physik-Durchgang Skaten, Rails als Hindernis, Zurückrollen, Regler, Nullen
- **Fehler behoben (Belag):** `praep()` rechnete in den offenen Skate-Welten den Ort zweimal um (einmal selbst, einmal in `bodenAn`). Der Belag unter dem Fahrer hing darum von Ort und Fahrtrichtung ab: stellenweise rollte er wie auf Gras aus (−3,2 m/s²) und hatte den falschen Grip. Jetzt liest `praep` den Belag direkt aus `SKW[WE]` bzw. `W.boden`. Probe `phys10.js ostadt -12 150 <Richtung>`: vorher in drei von vier Richtungen 5,0 → 4,3 m/s, jetzt in allen 5,0 → 7,4 m/s.
- **Rails als Hindernis:** Rails und Boxen, die mehr als 30 Grad quer zur Fahrt stehen, hatten bisher gar keine Wirkung (man fuhr durch). Am Boden prallt er jetzt ab und richtet sich längs zum Rail aus. In der Luft auf Rail-Höhe rastet er ein und slidet es entlang, das Brett bleibt quer (Boardslide). Probe: Boden 90 Grad ins Rail → th −3 Grad, fährt längs weiter; mit Ollie → «Rail» 1 s lang.
- **Zurückrollen:** Skaten, an einer Rampe (Steigung über 0,1) fast stehen geblieben und nicht gekippt → er rollt rückwärts hinunter (`O.rb`, die Fahrtrichtung kehrt, der Fahrer bleibt stehen wie er steht, also fakie). Mit Kippen wie bisher Kickturn. Bergauf an der Rampe schiebt er nicht mehr von selbst an. Probe: v 3,2 an der Rampe → kehrt bei d 191,9 und rollt zurück.
- **Park-Setup:** neues `setup10.js` meldet Rails und Kicker in der Landebahn eines Kickers. Freistadt 5, Nordquartier 1, Halle 9 3 Treffer → alle umgestellt, jetzt 0. Firnkessel 1, Laax 2, Kar 2, See 3 Treffer bleiben (zufällig gestreute Kicker bzw. das Kicker-Paar am See).
- **Regler:** mehr Stufen bei Empfindlichkeit, Reaktion, Klatschen, Brett-Filter, Schwerkraft, Schwierigkeit, Rail fängt (nur angehängt, gespeicherte Wahl bleibt). Neu «Fahrgefühl» (`gef`, Grundwert weich 0,7): glättet Kippen, Bogenaufbau und Lehnen.
- **Einmitten nullt:** Knopf «Einmitten und nullen» in der Pause setzt zusätzlich die Neigung auf null (`nullen()`, `NB/NG`), solange das Brett weniger als 35 Grad schief liegt. Nicht beim Start und nicht auf Zuruf.
- Kontrolle: `fahr10.js` in vier Skate-Welten 0 Fehler, Rails werden weiter gefahren; `trick10.js` unverändert. Nichts davon am Gerät geprüft; Boardslide-Bild und Fakie-Bild beim Zurückrollen nicht gesehen.

## Runde 43 (28.12.2026, 17:50): Kamera-Erkennung (Versuch), Snowboard pusht im Flachen, Landebahnen überall frei
- **Kamera-Erkennung** (Einstellung `kam`: aus, an, an mit Anzeige; Grundwert aus). `kamStart()` holt die Frontkamera und lädt zur Laufzeit MediaPipe Pose Landmarker (Google, Apache 2.0) von jsdelivr, das Modell von storage.googleapis.com. `kamTick()` liest alle 90 ms die Körperpunkte, `kamLes(L,t)` macht daraus Bewegungen, alles als Verhältnis zur eigenen Beinlänge:
  - Grab: Hand näher als 0,38 Beinlängen an einem Fuss oder der Mitte. Vordere Hand am vorderen Fuss = Nosegrab, vordere Hand Mitte = Mute, hintere Hand Mitte = Indy, hintere Hand am hinteren Fuss = Tailgrab, übers Kreuz Stalefish und Melon. Auf Welle und Gleitschirm löst es den Grab-Knopf aus.
  - Pushen: Fussabstand über 1,45-mal dem gewohnten → `handPush()`; «vor» oder «hinter dem Brett» wird erkannt und angezeigt, wirkt aber noch gleich.
  - Tief gehen (Hüfte unter 0,72 Beinlängen) = Pumpen: auf der Welle mehr Schwung, sonst bergab 0,7 m/s.
  - Gleitschirm: Hände zur Hüfte = Bremse; einseitig lenkt (`KAM.lenk` in `tiltLes`).
  - Geprüft nur die Regeln mit gestellten Körperpunkten (`kam10.js`): neun Fälle wie erwartet. **Nicht geprüft:** ob das Modell lädt (die Adresse des Modells ist aus dem Gedächtnis), ob die Kamera den Fahrer von unten überhaupt als Körper erkennt, Tempo auf dem Handy.
- **Snowboard im Flachen** (erste Stufe GTA-Modus): flach und langsamer als 4,4 m/s während 1,2 s → `s.fuss=1`, er pusht alle 0,8 s (mit Kamera: wenn Nero pusht), bis 4,8 m/s; über 5,4 m/s oder bergab wieder angeschnallt. Push-Haltung über `poseMoto` in `r3zusatz.js` (`s.puT`, auch beim Skaten). Probe in Laax an der flachsten Stelle: nach 1,2 s Fuss los, pusht auf 4,8. Im Bild steht er aufrecht, die Beine sind vom Schneestaub verdeckt: Beinbewegung nicht gesehen. Laufen ohne Brett fehlt.
- **Landebahnen:** `landFrei()` räumt nach dem Bau jeder offenen Welt (ausser Motocross) Rails und später gesetzte Kicker aus Landebahnen. `setup10.js` meldet jetzt 0 Treffer in Firnkessel, Laax, Kar, See, Freistadt. Am See stehen die zwei grossen Kicker 80 m auseinander, die Box daneben.
- Kontrolle: `fahr10.js` in zwölf Welten 0 Fehler, `flug10.js` wie vorher.

## Runde 44 (28.12.2026, 19:15): Grip-Grenze, Klatsch-Rhythmen, Tageschallenge, Foto-Modus
- **Grip (Haftkreis):** am Boden ist die Drehrate auf mu·g/v begrenzt. mu: Skate 0,6 bis 1,0 je nach Belag, Schnee 0,8 bis 1,3 (präpariert mehr), Wasser 0,7; Einstellung «Grip» (`grip`, auch «ohne Grenze (wie bisher)»). Wer mehr einlenkt, rutscht: weiterer Bogen und Tempoverlust (bis 4 m/s²). Messung volles Kippen: Freistadt 8,4 m/s vorher 82 Grad/s, jetzt 66 (rund 1 g); Laax 15 m/s vorher 56 Grad/s, jetzt 36. Nicht für Motocross, Gleitschirm, Flusswelle.
- **Klatsch-Rhythmen** als Grundeinstellung: schnell doppelt = Backflip (`kd`), schnell dreifach = dazu 360 (`kt`), Klatsch, Pause, Klatsch = Frontflip (`kp`). `trick10.js`: Backflip Indy 155; Rodeo 360 Indy 300 mit Kombo; Frontflip Indy 155.
- **Tageschallenge** (`TAG` in `offen.js`): aus dem Datum gerechnet eine von zwölf Aufgaben (Welt und Punktzahl in einer Fahrt), Knopf im Hauptmenü, Serie in `localStorage` (`kf10_tag`). Im Browser geprüft: Knopf da, nach Erreichen «✓ · Serie 1». Die Punktzahlen sind geschätzt.
- **Foto-Modus** (`FOTO`): Knopf in der Pause; Anzeigen weg, ziehen dreht, zwei Finger oder Rad zoomen, «Bild speichern» (teilen oder herunterladen). Im Browser geprüft (`foto10.py`): Kamera dreht, Bild 124 kB. Auf dem Handy ungeprüft.
- Offen aufgefallen: in Laax beginnt der Bogen in der Probe erst nach etwa einer Sekunde; Ursache nicht geklärt (nicht das Fahrgefühl).

## Runde 45 (28.12.2026, 19:35): Kamera zweite Fassung, Haltung übernehmen, Gehen, Anhalten, Ollie feiner
Rückmeldung Nero (19:22 bis 19:24): Kamera erkennt ihn, aber es passiert nichts. Pushen: Snowboard mit dem hinteren Bein hinter der Fersenkante, Skateboard mit dem hinteren Fuss vor der Zehenkante. Haltung der Arme übernehmen. Gehen über die Armbewegung. Anhalten können, wenn das Brett ganz quer steht, mit Bremsweg. Ollie löst wieder zu träge aus.
- **`kamLes` neu, für die Sicht von unten:** braucht keine Füsse mehr. Massstab ist die Schulterbreite, verglichen wird mit der eigenen Ruhe (`lern`). Brettachse = Schulterlinie, Zehenseite = wohin die Nase zeigt. Grab: Hand über 1,55-mal weiter weg als in Ruhe; Richtung gibt Nosegrab, Tailgrab, Indy/Mute (Zehenseite), Stalefish/Melon (Fersenseite). Pumpen: Schultern 1,28-mal breiter (näher an der Kamera). Push: Knie oder Fuss 1,4-mal weiter weg; Seite «vor der Zehenkante» oder «hinter der Fersenkante». Einstellung «Kamera: Empfindlichkeit» (`kame`). Anzeige zeigt jetzt die Messwerte (Hand links/rechts, Bein, Nähe; 1,0 = Ruhe).
- **Wirkung:** Grab am Boden wird 2 s für den nächsten Sprung vorgemerkt und gemeldet. Push wirkt jetzt auch auf dem Snowboard sofort (löst den Fuss) und in jeder Welt.
- **Haltung:** `KAM.arm` (Hand gegenüber der Schulter, in Metern) lenkt in `mensch.js` die Hände der Figur (`KA`). Höhe wird geschätzt (weit aussen = hoch). Vorzeichen im Bild nur grob geprüft.
- **Gehen:** `FUSS` (ab/auf), Zustand `s.zuFuss`. Mit Kamera: Arme schwingen gegengleich (mindestens drei Wechsel in 1,5 s) = gehen, Tempo nach Takt; 2,5 s still = wieder aufs Brett. Ohne Kamera: Knopf «Absteigen oder aufsteigen» in der Pause, er geht mit 2,4 m/s. Geh-Haltung über `poseMoto`, Brett ausgeblendet. Im Bild geprüft (`visuals/v10-gehen-pushen.png`).
- **Push-Haltung:** Abstoss-Fuss beim Snowboard hinter der Fersenkante, beim Skateboard vor der Zehenkante, gespiegelt für Goofy. Figur schaut jetzt nach vorn (Drehung korrigiert).
- **Anhalten:** Brett über 50 Grad quer bremst (Skate 5,9 m/s², Schnee 3,4 bis 5 m/s² plus Ausgleich der Hangkraft) bis zum Stillstand; `s.halt`, `OFFEN.vmin()` gibt dann 0. Probe `halt10.js`: Freistadt aus 8,4 m/s steht nach 1,2 s; Laax am Hang aus 15 m/s nach rund 2 s und 13,5 m (vor dem Abschwächen der Schnee-Reibung gemessen).
- **Ollie:** Grundwert der Empfindlichkeit von 1,5 auf 1,25.
- `kam10.js`: elf gestellte Fälle wie erwartet. Zwölf Welten 0 Fehler. Echte Kamera weiterhin ungeprüft.

## Runde 46 (28.12.2026, 20:00): Brettphysik in den offenen Welten
Auftrag Nero (19:24, 19:50): über die ganze Brettphysik gehen, Recherche selber machen.
- **Neu (Einstellung `phys`, Grundwert «echt», gilt für Snowboard und Skateboard in offenen Welten, nicht Wasser und Motocross):** Beschleunigung = g·sin(Hang)·Zug − mu·g·cos(Hang) − cd·v². Vorher: 11·Gefälle, bergauf bei 0,25 gekappt (er verlor bergauf zu wenig Tempo) und ohne Reibung.
  - mu Schnee 0,05 präpariert bis 0,12 Tiefschnee; Skate 0,03 Asphalt bis 0,08 Pflaster; auf der Kante bis 2,5-mal mehr. Gemessene Werte fürs Snowboard liegen laut Wolfsperger u. a. (Frontiers in Mechanical Engineering 2021) zwischen 0,026 und 0,143 je nach Schnee.
  - cd so gewählt, dass die Endgeschwindigkeit auf dem Bezugsgefälle (Schnee 0,28, Skate 0,19) gleich bleibt wie bisher. Steiler wird er schneller (Deckel 1,9-mal vT).
- **Messung:** Firnkessel Slopestyle-Linie Absprung 17 statt 18 m/s, Flüge 31/38/44 m statt 36/42/48 m, alle weiterhin in der Landung (Tisch 12 bis 16 m, Landung bis 46 bis 62 m). Kickerlinie 22/30/31/39 m. Laax: in 30 s 13 Prozent weniger weit. Rampe Freistadt: verliert bergauf Tempo, holt es bergab wieder.
- **Geklärt:** Der späte Bogen in Laax aus Runde 44 war kein Fehler: der Testfahrer war in den ersten 0,8 s in der Luft.
- Zwölf Welten 0 Fehler, Motocross unverändert, Anhalten wie in Runde 45.
- **Noch nicht gemacht von der Brettphysik:** Landungen (Aufprall je nach Neigung), Pumpen in Mulden über die Körperbewegung, Kantenwechsel-Zeit, unterschiedliche Bretter.

## Runde 47 (28.12.2026, 20:35): Geister-Duell
- `GEIST` in `offen.js`: zeichnet in offenen Welten jede Fahrt auf (Ort alle 0,4 s, höchstens 1500 Orte = 10 Minuten). Die Fahrt mit den meisten Punkten je Welt und Level bleibt gespeichert (`kf10_geist_<welt>_<level>`), geprüft alle 5 s.
- Beim Start fährt der Geist mit (der geladene eines Kollegen hat Vorrang vor dem eigenen). Meldung «Duell gegen …: … Punkte», bei mehr Punkten «Geist geschlagen».
- Teilen: Knopf «Geist teilen» in der Pause macht einen Text `KF1.<welt>.<level>.<punkte>.<name>.<orte>` (Unterschiede in Basis 36; 30 Orte = 84 Zeichen) und teilt oder kopiert ihn. Knopf «Geist laden» im Hauptmenü nimmt den Text und wechselt in die Welt.
- Der Geist nutzt die bestehende Gegner-Zeichnung (`s.opp`, durchscheinend); `geistTick` rechnet für offene Welten den echten Ort in die Fahrersicht um.
- Geprüft im Browser (`geist10.py`): aufzeichnen, Text, laden, Gegner entsteht, Abstand zum Fahrer stimmt in beiden Koordinaten überein, Sieg wird gemeldet. Den Geist selbst habe ich im Bild nicht gesehen (er war hinter dem Fahrer). Die alten Geister in Steilkurven und Regattasee bleiben unverändert.

## Runde 48 (28.12.2026, 21:25): Landungen, Pumpen, Kantenwechsel; Gleitschirm nach den neusten Spielen
**Brettphysik (Snowboard und Skateboard, offene Welten, nur bei `phys` echt):**
- Landung (Hülle um `land`): es bleibt der Teil der Geschwindigkeit entlang des Bodens, abzüglich 0,09 mal Aufprall. `land10.js`, Fall aus 4 m bei 15 m/s: Gefälle 40 % Faktor 1,17; 25 % 1,08; 10 % 1,01; flach 0,96; Gegenhang 12 % 0,87. Begrenzt auf 0,45 bis 1,3.
- Pumpen (`pumpe()`): Gewicht in einer Mulde zügig verlagern (Press ändert sich um mehr als 4 Grad gegen den gleitenden Mittelwert) oder Kamera «tief gehen». Gewinn je nach Wölbung 0,3 bis 1,5 m/s, 5 Punkte, im Flachen nichts. Ob die Schwelle auf dem Brett passt, ist offen.
- Kantenwechsel: Änderung der Drehrate begrenzt (Schnee 5,5, Skate 11 rad/s²). Voller Wechsel vorher unter 0,1 s bis zum Nulldurchgang, jetzt rund 0,2 s, ganz drüben nach 0,4 bis 0,5 s (Skate 0,2 bis 0,3 s).
**Gleitschirm.** Recherche: Paragra (Nov. 2026: Flugschule, Speedbar, Strecke, Wetter), ParaSim (Bericht nach dem Flug mit Höhenkurve, Störungen, Schule), Glider XC (Rennen mit Wendepunkten im Browser), Glider Sim (sichtbarer Aufwind). Daraus eigene Fassung:
- Flugschule (`fl6`, sechs Übungen), Flughilfe (`flh`: bessere Seite in der Thermik, nächste Thermik, Höhenreserve bis zum Landeplatz ohne Gelände und Wind gerechnet), Klapper (`klap`: am Thermikrand, Gegenlehnen öffnet), Flugbericht mit Höhenkurve (`flBericht`), Thermik im freien Flug lebt (Periode rund 7 Minuten).
- Klatschen: schnell doppelt und schnell dreifach sind einstellbar (`fd`, `ft`). **Fehler behoben:** schnell doppelt gab den Looping seit der Akro-Runde gar nie, weil der erste Klatscher schon einen Trick startete.
- Geprüft: `land10.js`, `flug10.js`, `akro10.js`, dreizehn Welten 0 Fehler, Bilder `visuals/v10-gleitschirm-2.png`. Nicht am Gerät.

## Runde 49 (28.12.2026, 22:00): Stadt-Bausatz aus Blender, Strasse mit Verkehr, Fernland-Fehler
- `blender/stadt_bau.py` baut elf Modelle: Wohnblock (3304 Dreiecke), Ladenhaus (2160), Altbau (2750), Hochhaus (644), Auto (604), Lieferwagen (548), Bank, Abfallkübel, Veloständer, Haltestelle, Plakatsäule. Front zeigt nach +Y. Zusammen rund 0,7 MB.
- Im Spiel: `OW[welt].moebel` (Liste m, x, d, ro, f, s) und `OW[welt].verkehr`. `stadtSerien()` in `r3zusatz.js` verschmilzt jedes Modell zu höchstens zwei Netzen (matt mit Punktfarben, Glas) und zeichnet es als Serie. Farbton je Haus und Auto. `strasse()`, `hausreihe()`, `verkehr()` in `offen.js` stellen die Listen auf.
- Freistadt und Nordquartier: aussen um den Platz eine Fahrbahn mit Mittellinie, Gehweg, parkierten und fahrenden Autos, Möbeln und Häusern; Halle 9: Häuser; Bremgarten: Altstadtreihe aus Altbau-Modellen (Lage weiterhin nach Gefühl). Die alten Häuser der Skate-Ringe sind ersetzt.
- **Fehler behoben:** das grobe Fernland (`fernBau`) ragte in Welten mit kleinen Maschen (unter 40 m) über den echten Boden, als grüne Fläche mitten im Platz (Freistadt, Halle 9, vermutlich auch andere kleine Welten). Jetzt überall Minimum der Umgebung.
- Pflaster in offenen Welten feiner, mit hellen Bändern alle 6 m (`BU.uP`); alte Welten unverändert (im Bild geprüft: Plaza).
- Last im Rechner, Freistadt: 262 000 Dreiecke, 147 Aufrufe. Vierzehn Welten 0 Fehler. Flüssigkeit auf dem Handy ungeprüft.

## Runde 50 (28.12.2026, 22:30): Berg-Bausatz aus Blender, dichterer Wald, Brett beim Gehen
- `blender/berg_bau.py` baut zehn Modelle: Bergstation (3354 Dreiecke), Liftstation (1034), Rundhaus für den Vorab (5048), Holzhaus für Crap Masegn (1190), Liftmast (1096), Maiensäss (994), Pistenfahrzeug (960), Schneekanone, Skiständer, Tisch mit Schirm (steht einzeln noch nirgends). Material «Akzent» nimmt im Spiel die Farbe der Station.
- `bergMoebel()` in `offen.js` ersetzt nach dem Bau jeder offenen Schneewelt die Stationen (ausser Crap Sogn Gion) und Liftmasten durch die Modelle; die alten Objekte bleiben für Kollision und Lifte (`leer:1`). Vorher stand als Liftmast ein Flutlichtmast.
- Laax neu: 47 Maiensässe in Gruppen und 23 Schneekanonen (beide mit Kollision, Lage frei gewählt), 18 Pistenfahrzeuge, 81 Skiständer. Wald von 7698 auf 16 071 Bäume (Raster 13 statt 17 m).
- `stadtSerien()` zeichnet nur noch, was in der Nähe steht (`WEIT` je Modell), neu gewählt alle 20 m. Aufrufe in Laax vorher 187 bis 443, jetzt 115 bis 274; Dreiecke bis 348 000 im Wald.
- `landFrei()` räumt jetzt auch Kicker und Rails, die in oder dicht an einer Station stehen.
- **Fehler aus Runde 45 behoben:** beim Gehen stand er weiter auf dem Brett und hatte keine Schuhe, weil ein Kommentar den Rest der Zeile verschluckte. Jetzt trägt er das Brett unter dem rechten Arm und trägt Schuhe. In Runde 45 stand fälschlich, das Brett sei ausgeblendet.
- Neues Werkzeug `ort10.py`: Bilder von bestimmten Orten mit freier Kamera.
- Geprüft: dreizehn Welten 0 Fehler, vier Starts in Laax ohne Sturz, `setup10.js` 0 Treffer in Laax und Firnkessel, Bilder. Nicht auf dem Handy.

## Runde 51 (28.12.2026, 23:15): Oberflächen der Modelle, Licht in der Nacht, Lehnen beim Quer-Buttern
- Die Bausatz-Modelle (Runden 49 und 50) haben gerechnete Oberflächen, keine Bilddateien: Holzbretter mit Maserung, Backstein, Putz und Beton mit Schlieren, Schnee, Ziegeldach, Naturstein; unten etwas dunkler. Stoffart je Punkt im Attribut `aM`, vergeben nach dem Materialnamen aus Blender (`STOFF` in `r3zusatz.js`). In der Ferne blenden die Muster aus.
- Abend und Nacht (Einstellung «Tageszeit»): etwa die Hälfte der Fenster leuchtet, je Haus anders, dazu die Lichter der Autos und Pistenfahrzeuge (`SNA`). Zusammenhängende Scheiben gelten als ein Fenster (`aW`).
- Quer buttern bei Tempo: er lehnt sich zusätzlich hangwärts (`QBL`). Im Bild nur schlecht zu sehen, der Schneestaub verdeckt ihn.
- Nicht dabei: Crap Sogn Gion, Gondel und Sessel (ältere Modelle, eigener Lader), Lichtkegel der Strassenlampen, neue Schneeoberfläche.
- Geprüft: Bilder Tag, Abend, Nacht in Laax und Freistadt; sechs Welten 0 Fehler. Nicht auf dem Handy; die Oberflächen kosten dort Rechenzeit je Bildpunkt.

## Runde 52 (28.12.2026, 23:25): Spielen am Computer mit der Tastatur
- Auftrag Nero (23:08): vernünftige Computersteuerung über Pfeiltasten und andere sinnvolle Tasten. Entscheid Claude: die erste Spieltaste schaltet von selbst um, Berührung oder Bewegung des Handys schaltet zurück. Warum: keine Einstellung nötig, und die gespeicherte Brett- oder Hand-Einstellung bleibt, wie sie ist.
- Fahren: Pfeile oder WASD (↑ anschieben oder Gas, ↓ bremsen bis zum Stillstand), Umschalt = feiner lenken. Leertaste halten = ausholen, loslassen = Sprung.
- Tricks: E oder J Grab, Q oder K Flip, R oder L Dreh, ← → in der Luft drehen, C/U Nose, X/I Tail, 1 bis 0 einzelne Tricks. Motocross in der Luft: ← → Whip, E halten Superman, Q halten Backflip. Gleitschirm: E Wingover, Q Looping, R SAT.
- Sonst: B ab- und aufsteigen, P oder Esc Pause, N Neustart, M Karte, H Tasten-Hilfe, F Foto (in der Pause). Menüs mit Pfeilen und Eingabe. Übersicht steht zuoberst in der Anleitung.
- Wer mit Gas oder in der Kurve abhebt, macht keinen ungewollten Trick: gehaltene Pfeile drehen erst nach 0.3 s, Vor und Zurück zählen nur frisch gedrückt.
- Dabei gefundene alte Fehler behoben: nach einem Weltwechsel startete er manchmal verdreht und gebremst (`O.ly` blieb stehen); auf der stehenden Welle löste Klatschen und der Knopf Sprung nicht aus; aus der Pause führte die Anleitung ins Hauptmenü.
- Code: `KB` in `offen.js`. Tests: `taste10.js` (ohne Browser), `taste10.py` (echte Tastendrücke).
- Geprüft: Skate, Snowboard, Wakeboard, Welle, Motocross, Gleitschirm und die alten Welten per Rechnung, Freistadt, Laax, Firnkessel und Kiesgrube im Browser; acht Welten 0 Fehler. Nicht von Hand gespielt, das Gefühl muss Nero beurteilen.

## Runde 53 (29.12.2026, 05:20): Schnee, Strassenlampen, Station und Bahnen
- Auftrag Nero (05:06): «weiter». Abgearbeitet sind die offenen Grafikpunkte, die ohne ihn gehen.
- Schnee in den offenen Welten: Windrippen und einzelne Skispuren im Tiefschnee, auf der Piste deutlichere Rillen, Bahnen des Pistenfahrzeugs und Spuren, dazu kühle und warme Flächen statt gleichmässigem Weiss (`uS` im Schnee-Shader, Eingriff in `patch10.py`). Kostet im Rechner rund 5 Prozent; ab Grafik-Stufe 2 der Automatik ist es aus.
- Strassenlampen am Abend und in der Nacht: Lichtkegel und Lichtkreis am Boden (`lampenNacht()` in `r3zusatz.js`), in allen offenen Welten mit Lampen.
- Crap Sogn Gion, Gondel und Sessel haben Oberflächen (Putz, Lack, Stahl, Polster); die Fenster der Station leuchten nachts (`stoffModell()`).
- Fehler behoben: gepunktete dunkle Linien im Pflaster und Gras der offenen Skate-Welten (Relief feiner als die Bildpunkte). Tasten-Hinweis kleiner.
- Die alten Welten bleiben unverändert, alles hängt an Schaltern der offenen Welten.
- Gesehen, noch offen: im Foto-Modus fehlt beim Blick zurück ein Teil der Bergkette, und Fernland steht im Vordergrund. Beim Fahren sieht man das nicht.
- Geprüft: Bilder Tag und Nacht in Freistadt, Laax, Firnkessel, Nordquartier, Stadtwelle; fünf Welten 0 Fehler. Nicht auf dem Handy.
- `ort10.py` nimmt als viertes Argument die Tageszeit.

## Runde 54 (29.12.2026, 06:16): Kollisionen überall, Foto-Modus
- Auftrag Nero (06:12): «weiter». Abgearbeitet: «Kollisionen überall prüfen» (von ihm am 28.12., 13:39) und der offene Fehler im Foto-Modus.
- Neuer Test `koll10.js`: fährt aus acht Richtungen auf jedes feste Ding zu. Vorher konnte man durch Liftmasten, Zuschauer, Skiständer und zum Teil durch Pistenfahrzeuge fahren. Jetzt sind sie fest (`festNah()` in `offen.js`); geprüft wird der ganze Weg seit dem letzten Schritt, damit bei Tempo niemand durchrutscht. Entscheid Claude: auch Zuschauer geben einen Sturz, wie Häuser und Bäume.
- Kicker und Rails mit einem Liftmast im Anlauf oder in der Landung sind weg (Laax, Firnkessel; Test `frei10.js`).
- Foto-Modus: die Bergkette ist rundum geschlossen, die Kamera bleibt über dem Boden.
- Geprüft: alle siebzehn offenen Welten und zwei alte 0 Fehler, Bilder vom Foto-Modus. Nicht auf dem Handy. Alte Welten unverändert.
- Nicht betroffen: Lampen, Autos und Bänke am Rand der Skate-Welten, dort kommt man nicht hin.

## Runde 55 (29.12.2026, 06:42): Pushen, Absteigen, Gehen, Anlauf
- Auftrag Nero (06:23): absteigen und laufen können, Knopf taucht erst bei passendem Tempo auf; Pushen schon etwas schneller, Gehen erst fast im Stillstand; gleicher Knopf zurück aufs Brett; Skateboard mit Anlauf und Brett in der führenden Hand; Snowboard hält an und schnallt sich an; Bewegungen beim Fahrer; Kamera erkennt einen Fuss (egal welche Seite) und ganz abgestiegen.
- Gilt in den offenen Welten für Skate und Snowboard. Code: `FUSS` in `offen.js` (Ablauf, Knöpfe, Kamera), `beinStell` und `beinBild` in `r3zusatz.js` (Bewegungen).
- Tempogrenzen (Entscheid Claude, einstellbar in `FUSS.vPush` und `FUSS.vGeh`): Push unter 7,5 m/s (Skate) und 5 m/s (Snowboard), Gehen unter 1,4 m/s.
- Knopf Push: einmal drücken = drei Stösse, halten = weiter pushen. Skateboard vor der Zehenkante, Snowboard hinter der Fersenkante; mit der Kamera die Seite, auf der der Fuss wirklich ist. Snowboard löst zuerst den hinteren Fuss, bei Tempo oder Gefälle klickt er von selbst wieder ein.
- Knopf Gehen / Aufs Brett: Stick oder ↑ geht, Stick ganz vorn oder Umschalt rennt (Skate 5,9 m/s, in Boots 3,6 m/s). Aufspringen nimmt das Tempo mit; «Sprung» beim Rennen = aufspringen und gleich abspringen (Caveman). Zu Fuss gibt es keinen Sturz, er bleibt vor Hindernissen stehen.
- Tastatur: F Push, B Gehen und zurück, ↑ halten pusht auch.
- Kamera: Schultermitte neben der gewohnten Mitte oder niemand im Bild = abgestiegen; Arme schwingen = gehen bis rennen; lehnen = lenken; zurück über das Brett = aufsteigen. Arme schwingen allein löst das Absteigen nicht mehr aus.
- Entscheid Claude: mit Knopf, Tastatur oder Kamera rollt er im Flachen nicht mehr von selbst an, sonst würde er nie langsam genug und Pushen hätte keinen Sinn. Einstellung «Von selbst rollen». Auf dem Brett ohne Kamera bleibt es wie bisher.
- Vorbilder für die Bewegungen: Anleitungen von REI, Burton, Snowboard Addiction (Skating mit einem Fuss), SurferToday (Skate-Push), Sikana (Anlauf, Brett in der linken Hand bei regular).
- Fehler behoben: beim Gehen stand er quer, die Schuhe blieben beim Pushen auf dem Brett, neben Rampen zog es ihn beim Gehen gerade.
- Geprüft: `bein10.js` (Tastatur, Stick, gestellte Kamerapunkte), `bein10.py` (Bilder, regular und goofy), Knöpfe live im Browser im Handy-Format, alle offenen und vier alte Welten 0 Fehler. Nicht geprüft: echte Kamera, echtes Handy, Brett und Rolle.

## Runde 56 (29.12.2026, 07:26): Laufrichtung, Kamera neu, Kamerafenster
- **Nero hat Runde 55 getestet (07:12):** Absteigen über die Kamera klappt, wenn er langsam ist. Problem: die Figur wusste nicht, wohin laufen.
- **Entscheide Nero (07:12 bis 07:16):** Laufrichtung über Kippen mit dem Fuss auf dem Brett und über die Kamera (auf der Stelle marschieren, Körper drehen), beides ausprobieren; mit einem Bein am Boden lenkt der vordere Fuss durch Kippen; Grab vor allem an der Handbewegung; Pumpen am Auf und Ab der Hüfte; Pushen am Fuss; Snowboard pusht wie Skateboard, Standard hinter dem Brett, mit der Kamera auch davor; danach im halbschnellen Rollen in die hintere Bindung; Skateboard nimmt den Anlauf beim Aufspringen mit; kleines Kamerafenster unten links mit Skelett.
- **Gehen:** nach dem Absteigen läuft er vier Sekunden gemütlich los. Marschieren gibt das Tempo. Körper drehen lenkt (ab 14 Grad gegenüber dem Losmarschieren), Brett seitlich kippen auch, nach vorn = schneller, nach hinten = stehen (`FUSS.kipp`).
- **Pushen:** hinteres Bein gegen vorderes: Fuss, sonst Knie und Richtung des Unterschenkels. Dabei kein Press, kein Whip und kein Ollie aus dem Brett (`EINF`, `STILL`). Snowboard-Grenze jetzt 6 statt 5 m/s.
- **Snowboard:** nach dem Pushen steigt er im Rollen in die Bindung (Bewegung `zu`), von selbst oder mit dem Knopf «Anschnallen».
- **Grab:** auch eine Hand, die schnell nach aussen fährt und am Bildrand verschwindet, zählt.
- **Kamerafenster:** `kamFenster()`, Einstellung «Kamerafenster» klein, gross, aus. Unten links; mit Daumenstick oben neben der Karte, weil unten links der Stick ist. Vier Balken, voll = löst aus. Das Bild bleibt im Handy.
- **Geprüft:** `marsch10.js` (elf gerechnete Haltungen mit Rauschen: Grab, Push beide Seiten, Pumpen, Absteigen erkannt; Stehen und Lehnen lösen nichts aus), `kam10.js`, neun Welten im Browser, 17 offene Welten in der Rechnung ohne Fehler. Nicht mit echter Kamera.
- PowerPoint «So funktioniert Kufenfuchs» nachgeführt (Folien 8, 9, 10, 12).

## Runde 57, 29.12., 08:00 (Stand «Unten»)

**Auslöser (Nero, 07:36 bis 07:53):** Kompass, Ollie und Kippen waren auf dem Brett weg, mit und ohne Rolle. Kamerafenster störend und zu gross. Skelett stimmt in der Fahrposition nicht, erkannt wird er fast nur neben oder hinter dem Brett.

**Ursache:** Auf dem Brett verlor ihn die Kamera. Das galt als «abgestiegen», und zu Fuss sind Kompass, Ollie und Kippen abgeschaltet. Zurück aufs Brett kam er nur, wenn die Kamera ihn dort erkannte.

**Entscheide und warum**
- Das Brett hat Vorrang vor der Kamera: Absteigen nur noch, wenn er sicher daneben zu sehen ist und das Brett ruhig liegt. Kräftige Bewegung setzt ihn sofort wieder drauf. Warum: Die Sensoren sind verlässlich, das Bild von unten nicht.
- Feste Geometrie statt Raten (Neros Aufbau: Handy längs, Kamera vorne beim Fernseher, Bildschirm nach oben). Daraus folgen geradeaus, links, rechts, Zehen- und Fersenseite. Beim Laufen: Blick zum Fernseher = geradeaus, nach links oder rechts gedreht = dorthin.
- Körpererkennung von unten: genaueres Modell, tiefere Schwelle, Bild wird gedreht, bis der Körper gefunden ist. Test mit gerechneten Bildern von unten und dem echten Modell: vorher 0 von 11 Haltungen, mit Drehung und tieferer Schwelle 9 von 11.
- Eigene Handerkennung für den Grab: Greift er ans Brett, wird die Hand im Bild gross.
- Vom Laufen mit einem Fuss aufs Brett und abstossen = gleich Pushen, vor oder hinter dem Brett, Snowboard und Skateboard.
- Kamerafenster gleich gross wie die Karte, direkt rechts daneben, antippen klappt ein und aus (Taste T).
- In der Hand ist die Kamera aus (sie stieg auch dort für ihn ab). Beim Wechsel der Spielweise wird die Mitte neu genommen.

**Offen:** Die Erkennung ist nur mit gerechneten Bildern geprüft. Für die Feinarbeit braucht es ein Video von Nero, aufgenommen mit der Frontkamera vom Brett aus.

**Tests:** `brett10.py` (Kamera verliert ihn), `hand10.py` (Handmodus, Fenster), `dreh10.py` (Bilddrehung, Welten), `marsch10.js`, `kam10.js`. Bild: `visuals/v10-kamerafenster-karte.png`

## Runde 59 und 60, 29.12., 08:45 (Stand «Regler», Commit `0c359f9`)

**Auslöser (Nero, 08:02 bis 08:15):** Kippen und Kompass fehlten auf dem Brett immer noch, Kamera im Testlauf schwarz («niemand im Bild»). Das leere Brett lag da, und der Snowboarder lief Kreise in den Schnee.

**Entscheide und warum**
- Die Kamera nimmt nie mehr Kippen, Kompass oder Ollie weg, sie gibt nur dazu. Absteigen über die Kamera ist ein Versuch und ausgeschaltet (Einstellungen, Kamera). Warum: Ohne Rolle liegt das Brett ruhig, ein falsch erkannter Körper hiess dann «abgestiegen».
- Bei eingeschalteter Kamera rollt er im Flachen wieder von selbst an.
- Schwarzes Kamerabild (andere App nutzt Kamera oder Mikrofon): Das Spiel merkt es, holt die Kamera neu und zeigt «Kamera belegt».
- Kommen keine Bewegungsdaten, steht ein oranger Knopf im Bild.
- **Fund:** Drehen des Bretts änderte in den offenen Welten die Fahrtrichtung noch nie, er rutschte nur seitlich. Jetzt lenkt Drehen bis zum Grenzwinkel (58 Grad, einstellbar).
- **Butter (Nero 08:05):** Bei Tempo über den Grenzwinkel gedreht rutscht er in der alten Richtung weiter. Druck wählt Nose oder Tail und lädt das Brett, schnell entlasten poppt, Wechsel Tail auf Nose lädt nach, ganz herum gibt 180 oder 360. Quer ohne Druck heisst weiterhin bremsen. Skateboard: Powerslide und Revert, Welle: Tail Slide.
- Anpressdruck: In Mulden hält die Kante mehr, über Kuppen weniger.
- **Menü (Nero 08:08):** Zurück ganz oben, Reiter und Wischen, stufenlose Regler, Pfeile bei Sport und Welt, Erklärbilder, die den Wert zeigen. Quelle `entwicklung/v10/menu10.js`.
- **Testlauf:** Film zeigt links Nero, rechts das Spiel, unten die Übung. Am Schluss «Vergleich ansehen», auch halb so schnell.

**Ideen Nero, ganz am Schluss bauen:** Nach etwa zwei Minuten Leerlauf schnallt sich der Snowboarder an und übt Butter-Tricks an Ort, der Skater Kickflips und Tre Flips; am Hang rutscht er dabei los.

**Tests:** `butter10.js`, `kompass10.js`, `menu10.py`, `wache10.py`, `brett10.py`, `hand10.py`. Nichts davon auf dem iPhone geprüft.

## Runde 61, 29.12., 08:50 (Stand «Leerlauf»)

- **Leerlauf (Nero 08:26 bis 08:29):** Liegt das Brett ruhig und niemand tippt, bleibt er nach 20 Sekunden im Flachen stehen. Nach zwei Minuten übt er: Snowboard anschnallen und Butter 180 und 360 an Ort, Skateboard Kickflips und Tre Flips. Am Hang rutscht oder rollt er dabei los. Jede Bewegung, Berührung oder jedes Klatschen beendet es. Test: `leer10.js`.
- **Testlauf (Nero 08:41):** nicht auf GitHub. Er bleibt nur auf der privaten Seite, heisst jetzt «Variante 10 Testlauf» und lädt direkt hoch: https://claude.ai/artifact/3wJeGTBe7uz5hgt27HGTvg . Fällt die Kamera aus, holt er sie neu, die Aufnahme läuft weiter.


## Runde 62, 29.12., 10:30 (Stand «Bergbau»)

Auftrag Nero 08:41 bis 08:45: Fantasie-Berge auf das Niveau von Shredders, Laax in Form und Liftlage lassen, Pipe länger, Mini-Pipe daneben, Schweizer Pistenstangen, bessere Karte, Bahnen echter.

- **Bahnen** (`bahn10.js`, `r3bahn.js`): Jede Bahn hat ein durchgehendes Doppelseil mit Durchhang, Stützen mit Rollen und Umlenkscheiben. Kabinen hängen mit Klemme und Arm genau am Seil und laufen im Kreis. Fünf eigene Bauarten: Luftseilbahn, Gondel, 6er- und 4er-Sessel, Schlepplift. Der Fahrer fährt am Seil mit. Warum: vorher hatte jedes 35-m-Stück ein eigenes Seil, das nicht an den Masten hing.
- **Laax:** Pisten, Bahnen und Gelände unverändert. Bahnart nach den Lift-Tabellen von bergfex und skiresort.info; Fuorcla–Crap Masegn als Gondel und der namenlose Lift sind abgeleitet, nicht belegt. Superpipe 180 statt 70 m, Mini-Pipe 94 statt 54 m, beide mit gleichmässigem Gefälle.
- **Berichtigt in Laax:** Die Punkte Laax, La Siala, Flims und «Falera» lagen falsch. Sie stehen jetzt an den Enden der echten Bahnen, «Falera» heisst dort Ils Plauns (die Talstation Falera liegt ausserhalb der Karte). Ein Stationsgebäude, das im Seil stand, rückt zur Seite.
- **Pistenstangen:** alle 26 m auf beiden Seiten in der Farbe der Piste, rechts mit orangem Kopf, gelb bei nicht präparierten Routen, Wegweiser am Anfang. Der orange Kopf rechts ist aus dem Gedächtnis gebaut, in keiner Quelle bestätigt. Pistennummern fehlen, die Karte enthält keine.
- **Pistenplan** im Pausenmenü für Laax, Firnkessel und Hinterkar: gemaltes Panorama aus dem Gelände des Spiels, eigener Standort mit Richtung und Spur, Zoom, antippen zum Starten. «Von oben» zeigt die alte Karte.
- **Firnkessel:** Wall mit Lücken, schwarze Gratabfahrt, blaue Talabfahrt, Spines, Couloir, Naturpipe. Statt des Jib-Gartens das Firndorf: zwei Gassen, fünf Treppen, Handläufe, Hubbas, Treppengaps, Häuser aus dem Blender-Bausatz mit Schnee. Unterwegs wird es Abend.
- **Hinterkar:** neu und steiler: Gipfelflanke, Wechte, Spines, Couloir, Felsbänder, Canyon, Kissen, vier Sprünge über Hüttendächer.

**Tests:** neu `gerade10.js` (fährt eine Linie ab), `linie_lift.js` (Gebäude im Seil), `plan10.py` (Pistenplan). Nichts davon auf dem iPhone geprüft; die Bilder haben etwa 40 Prozent mehr Dreiecke, das Tempo auf dem Handy ist offen.

## Runde 63, 29.12., 12:14 (Stand «Eingang»)

Rückmeldung Nero (11:57 bis 12:01): Kippen und Drehen gehen wieder. Entscheide und was gebaut ist:

- **Knopf Dreh:** in der Luft eine Vierteldrehung pro Druck, die stehen bleibt (Nero: kein 360 auf einmal). Kurz vor der Landung dreht das Brett von selbst gerade: nach einem Druck zurück, nach drei weiter auf 360. Wischen und die Trick-Plätze geben weiter 360.
- **Einmitten:** danach steht das Brett genau in Fahrtrichtung, im rechten Winkel zum Bildschirm. In der Hand hat «Mitte» bisher nur die Neigung genullt. Auf dem Brett folgt die Mitte noch 0,7 Sekunden, bis das Brett ruhig liegt.
- **Gehen:** in der Hand das Handy nach vorn neigen = loslaufen, weiter neigen = schneller. Auf dem Brett geht Kippen nach vorn jetzt auch, wenn die Kamera ihn nicht sieht.
- **Pipe Lift:** lief quer durch die Pipes. Er dreht um seine Bergstation und läuft jetzt neben der Mini-Pipe, gleich lang. Warum so: Die Pipes liegen im Spiel gerade in der Falllinie, in Wirklichkeit schräg.
- **Mini-Pipe:** Wand endet fast senkrecht («Vert», so verstanden aus der Spracheingabe), man kommt immer wieder in der Pipe herunter.
- **Einstieg wählen:** Knopf «Lift wählen» im Menü, in der Pause und auf dem Pistenplan: jeder Lift mit «Unten» oder «Oben».
- **Lifteingang:** Tor mit Zaun neben jeder Talstation. Eingestiegen wird nur dort, langsam, nach rund einer Sekunde. Wer schnell durchfährt, wird nicht mehr mitgenommen.

**Tests:** neu `viertel10.js` und `tor10.js` (alle 31 Eingänge, Mini-Pipe in 14 Richtungen). Nichts davon auf dem iPhone geprüft.

## Runde 65, 29.12., 14:12 (Stand «Ausgleich»)

**Auftrag Nero (29.12., 12:55 bis 14:05):** alle Welten auf High-End, nicht nur eine. Flips langsamer. Quer stellen und ganz abbremsen in der Hand (Winkel), am Computer (wie lange gezogen wird) und auf dem Brett. Bügellift mit Brett längs, Brettbewegungen dort imitieren, Gondeln stärker schaukeln. Nach dem Testlauf: Unbeweglichkeit von Anfängern ausgleichen; Gleitschirm und Motocross quer zum Fernseher, Motocross in der Töffhaltung.

**Runde 64 (Commit `acb3003`), Fahren:**
- Flips: `flipTempo(s)` rechnet das Dreh-Tempo aus der restlichen Flugzeit. Warum: vorher war der Flip immer gleich schnell und der Rest des Flugs gestreckt.
- Quer = Stopp: `QUER` in offen.js. Handy ab 36° dreht das Brett quer, bei 58° ganz; Pfeiltaste ab 1,15 s, ganz quer nach 1,9 s; Daumen am Anschlag. Test `quer10.js`: überall 0 m/s in 1 bis 3 s, auch in den alten Strecken. Butter nur noch mit Druck oder über die Quere hinaus.
- Bügellift: `BUEGEL`, Haltung nach DSLV-Lehrplan, hinterer Fuss frei, Kippen rutscht bis 1,2 m zur Seite, lange quer = Bügel verloren. Sessel und Gondel schaukeln rund 1,7-mal stärker, auch vor und zurück.

**Runde 65, Welten (gilt in allen Welten):**
- `r3welt.js`: Streu rund um den Fahrer (Gras, Schilf, Steine, Laub, Zweige, Schneebrocken, wandert mit), Bausteine `EIGEN` (Menschen in 16 Fassungen, Fangnetz, Gitter, Kegel, Steg, Boot, Sonnenschirm, Felsen, Stadtbaum), eigene Bergkette je Welt (Laax, Piz Kante, Aarau unverändert).
- `kulisse()` in offen.js: die Strecken-Welten (ausser Grotte und Brandung) haben jetzt Zuschauer, Möbel, Autos, Stege, Netze, Kanonen, Hütten. Nichts steht in Anlauf, Linie oder Landung. Wer hineinfährt, stürzt.
- Boden der Skate-Welten mit Flecken, Flicken, Rissen und Bodenbildern, Wasserspur mit Schaum statt Band, Bäume in verschiedenen Tönen.
- Offen: Welt für Welt weiter ausbauen (Laax und die realen Orte zuerst), Leistung auf dem iPhone prüfen.

**Steuerung auf dem Brett:** `AUS` («Ausgleich für den Körper»: normal, stark, aus): Ruhelage auf Nose oder Tail zählt nicht als Druck, der eigene Kippbereich zählt, schräge Lage wird langsam zur Mitte, Bremsen quer ab 40°. Welle: `wellePump`, Druck schiebt hinauf und hinunter. Motocross: vorn Gas, hinten oder quer Bremse. Gleitschirm und Motocross quer zum Fernseher (`QS`, Einstellung `qst`). Test `aus10.js`.
## Runde 66, 29.12., 14:24 (Stand «Rider»)

**Auftrag Nero (14:07 bis 14:17):** eigener Rider aus einem Selfie, Gesicht eins zu eins, der Rest zum Zusammenstellen; später ausbauen (Boardshop wie in GTA, aktuelle Boards, Anfang mit der Kollektion von Arbor).

**Gebaut:** Knopf «Mein Rider» im Hauptmenü.
- Gesicht: Selfie oder Foto, 468 Punkte im Raum (MediaPipe Face Landmarker, zur Laufzeit geladen), daraus ein echtes 3D-Gesicht mit dem Foto darauf, dazu Hautton und Haarfarbe. Skibrille aus, oben oder auf; Halstuch an oder aus.
- Kleider: acht Styles und sechs Farben zum Mischen, für Schnee, Strasse und Wasser.
- Brett: fünf Snowboard-Formen mit echten Massen, eigene Namen, eigene Grafik. Nur Aussehen.
- Speicher: Gesichtsausschnitt (320 × 400), Punkte und Farben nur im Speicher des Browsers (`kf10_rider`). Kein Hochladen.
- Dateien: `rider10.js` (Daten, Auswertung), `r3rider.js` (Figur, Vorschau), Seite am Ende von `menu10.js`. Test `rider10.py`.

**Entscheid Claude, mit Grund:** Grafiken, Logos und Modellnamen von Arbor sind nicht übernommen. Das Spiel liegt öffentlich im Netz, und eine schriftliche Freigabe liegt hier nicht vor. Masse und Bauarten sind Tatsachen und dürfen als Vorlage dienen.

**Offen:** Selfie auf dem iPhone prüfen; Brille des Trägers, Bart und lange Haare; Boardshop als Ort im Spiel; Skateboards und Wakeboards zum Wählen.
## Runde 67, 29.12., 14:37 (Stand «Kante»)

**Auftrag Nero (14:32):** Stand auf dem Snowboard ist zu breit; auf allen Boardsportarten natürlich stehen («eher zweitrangig»). Vorher: Fahrdynamik weitermachen.

**Gebaut:**
- Stand: Snowboard von 88 auf 68 Hundertstel der Modell-Einheit, Wakeboard 70, Skateboard 58 (vorher 70), Welle 62 mit dem hinteren Fuss über den Finnen. Knie zeigen über die Füsse. Bild: `stand10.py`.
- Kantendruck (`KANTE` in offen.js, Snowboard und Skateboard in den offenen Welten): im sauberen Bogen baut sich Druck auf, der Bogen zieht enger zu. Wer zügig in den nächsten Bogen wechselt, bekommt Tempo zurück. Wer rutscht, bekommt nichts. Gemessen mit `dyn10.js`: Firnkessel, enge Schwünge, nach 7 s 11,3 statt 10,1 m/s; Laax in der Fläche kaum anders; beim Skaten bisher kaum messbar.

## Runde 70, 29.12., 15:03 (Runden 68 bis 70: Drehen, Hänger, Schnee und Bewegung; Stand «Spur»)

Handysteuerung, Stillstand, Schneespur, Haltung, Wasserrichtung.

**Gebaut:**
- 68 `UEBER` (offen.js), nur Handy kippen: Luft ab 30 Grad sofort drehen, immer auf halbe Drehungen, stoppt rechtzeitig vor der Landung; darunter nur Shifty. Boden ab 36 Grad: zügig = Butter, dreht weiter bis das Handy zurückkommt; langsam = quer stellen und bremsen wie in Runde 64. Test `ueber10.js`.
- 69 `AN10` (offen.js): Ursache des Hängers war Stillstand quer zum Hang (ohne Tempo keine Lenkung). Jetzt fällt die Nose in die Falllinie, «Mitte» im Stand dreht talwärts und rollt an, auch in der Ebene. Dazu blieb der Stick nach einem verlorenen Loslassen hängen, behoben in parks.js. Test `haeng10.js`.
- 70 Spur (`spurMat`): Rinne, Wall aussen am Bogen, Schatten der Kante, im Shader gerechnet, Gelände bleibt unverändert. Haltung: Zehen- und Fersenkante verschieden, Oberkörper geht beim Bogenwechsel voraus, Beine schlucken Wellen, mehr Neigung bei Tempo. Bilder: `carve10.py`.
- Wasser auf den stehenden Wellen (Bremgarten, Eisbach, Zürich, Wellenhalle) fliesst jetzt dem Surfer entgegen. Auf der Aare stimmte es laut Rechnung schon.

**Offen:** auf dem iPhone nicht geprüft (Winkel, Ruckeln durch die neue Spur). Als Nächstes: Schnee stiebt und Pulvertiefe, weitere Bewegungen (Absprung, Landung), Welten.
## Runde 71, 29.12., 15:42 (Stand «Bewusst»)

**Gebaut:**
- `UEBER` zweistufig, Regler «Butter ab Kippwinkel» (30°) und «Weiterdrehen ab Kippwinkel» (45°). Neigen nach hinten oder vorn senkt die Schwelle. Daumen schräg nach hinten = Tail, nach vorn = Nose. Quer bremsen gibt es beim Kippen erst unter etwa 5,5 m/s; der Daumen am Anschlag bremst wie bisher.
- `TIPP`: Ollie in der Hand nur bei geradem kurzem Antippen oder einem Ruck des Handys ohne gleichzeitiges Lenken. Test `ollie10.js`: 27 von 27 Bewegungen richtig, vorher 12 Fehlauslösungen.
- Kein ungewollter 180er, wenn er beim Lenken über eine Welle abrollt.
- Abheben an Wellen: tiefere Schwelle in den offenen Welten. Kicker: Führung aus, Regler «Kicker führt». Test `kante10.js`.
- Liftausstieg: er schaute der Trasse nach, bis 175 Grad neben der Falllinie. Jetzt in der Falllinie (Test `lift10.js`, 5 Lifte). «Mitte» und «Ausrichten» setzen alles zurück: Brett genau in Fahrtrichtung, unter etwa 16 km/h dreht er dazu talwärts.
- Absteigen über die Kamera an, nur im Stand, bei ruhigem Brett und sicherer Sicht; die Kamera schaltet Kippen und Kompass nie mehr aus. Test `steig10.js`, nur mit gestellten Werten.
- Grip im Tiefschnee tiefer (0,62 statt 0,8), Piste gleich (1,3), Kantenwechsel im Tiefschnee träger.

**Offen:** nichts davon auf iPhone oder Brett geprüft.
## Runde 72, 29.12., 16:05 (Stand «Drift»)

**Gebaut:**
- Vom Carve in den Drift (`s.df` in offen.js): die Kante lässt allmählich los, das Heck schiebt bis 38 Grad nach aussen, er bremst je nach Winkel, und beim Zurücknehmen greift die Kante wieder. Test `drift10.js`: grösster Sprung der Drehrate je Bild 2 bis 6 Grad pro Sekunde. Auf dem Skateboard rutscht er bei wenig Tempo noch nicht.
- Fahrer: tiefer mit Druck auf der Kante und im Drift, höher beim Kantenwechsel.
- Schneewand und Wolke bei Druck, Drift und Bremsen; leuchtet im Gegenlicht.
- Licht in allen Schneewelten: Sonne tiefer und stärker, lange Schatten. Tag und Abend geprüft. Bilder: `live10.py`.
- Steine mit gebrochener Form, im Winter mit Schnee, in allen Welten.
- Skaten: keine Front- und Backflips mehr bei normaler Schwerkraft. Pool-Welten als Ausnahme fehlen noch.

**Offen:** nichts davon auf iPhone oder Brett geprüft; ob die Schneewolke dort ruckelt, zeigt der Test.

## Runde 73, 29.12., 16:39 (Stand «Oase»)

**Gebaut:**
- Betonoase Aarau (`obeton`) neu nach Luftbild (swisstopo) und Video: elf eigene Betonteile statt der Standardteile, zwei Fichten, Container, Hütte, rissiger Asphalt mit Betonflecken. Daten in `OASE` (offen.js), Netze in `oaseBau` (r3zusatz.js). Das Gelände bleibt unter den Teilen flach (`OFFEN.grob`).
- Miniramp 5 x 7 m und Spineramp 6 x 18 m als eigene Levels. Belegt sind die Grundmasse; Höhen (0,95 und 1,65 m), Radien, Lage auf dem Platz und Rückseiten sind geschätzt.
- Rampen-Physik `RAMPE`: Kreisbogen, Energie bleibt erhalten, Reibung 0,02, Pumpen im Takt vor und zurück. Am Coping: Air und zurück, Stall, Grind, aufs Deck (nach vorn drücken), Transfer über den Grat. Ohne eigenes Pumpen hilft das Spiel bis knapp unters Coping. Tests `rampe10.js`, `park10b.js`. Gilt vorerst nur in `obeton`.
- Absteigen auf dem Brett: Er rollt dort von selbst und wurde nie langsam genug (Grenze 1,3 m/s, Mindesttempo 1,5). Jetzt bremst das Absteigen zuerst ab (`s.absT`), über Kamera und Knopf. Die Knöpfe Gehen und Push erscheinen auch auf dem Brett.
- `BRET.leer`: ein ganz stilles Brett heisst, es steht niemand darauf. Gilt nur mit Kamera und nachdem sich das Brett schon bewegt hat.
- Gehen auch ohne erkanntes Skelett, über die Bewegung im Bild (`kamRuck`). Körper drehen dreht die Figur um denselben Winkel und nicht weiter (`FUSS.dreh`).
- Arme der Figur folgen weich, auch über den Ellbogen; ist die Hand weg, blendet die normale Fahrhaltung ein (`kamArm`).
- Kompass: Lenken beginnt bei 2,5 statt 7 Grad.
- Tests `steig10.js` (ohne gesetztes Tempo) und `leer10.js`. Nicht auf iPhone oder Brett geprüft.

## Runde 74, 29.12., 17:01 (Stand «Welle»)

**Gebaut:**
- Flusswelle neu gerechnet (`welleUpd` in offen.js), mit Kräften statt fester Bahn: Hangabtrieb zieht ins Tal, Wasserwiderstand zum Kamm, die Kante schiebt quer. Unter der steilsten Stelle hält ihn die Welle, darüber wird er weggespült.
- Geradeaus steht er sicher, verliert aber Schwung und wird ohne Bögen oder Pumpen nach 11 bis 19 Sekunden über die Welle gespült. Quer bremsen spült ihn nach 4 bis 5 Sekunden weg, kurz quer gibt einen Tail Slide und bringt ihn hoch an die Lippe. Gewicht vorn: hinunter, zu viel: Nase taucht ein. Gewicht hinten: hinauf.
- Manöver mit Frontside und Backside: Bottom Turn, Cutback, Off the Lip, Snap, Tail Slide, Shuvit 180 und 360, 360 Reverse, Ollie, Pop Shuvit, Air, Air Reverse 360. Gischt von der Kante nach Druck und Drehtempo.
- Kamera auf der Flusswelle höher, über den Kamm.
- Wakeboard (`ZUG`): Absprunghöhe kommt aus dem Zug am Seil, Balken unten. Flip erst ab genug Zug. Einhaken bei langem Querfahren (1,3 s, vorher Warnung) und bei schrägem Landen. Einstellung «Wakeboard» stellt auf «wie bisher». Gilt nicht fürs Winchsurfen.
- Tests `surf10.js`, `wake10.js`. Zahlen der Kräfte sind auf Spielgefühl gestellt, nicht gemessen. Nicht auf iPhone oder Brett geprüft.

## Runde 75, 29.12., 17:07 (Stand «Karte»)

**Gebaut:**
- Hauptmenü: Knopf «Spot auf der Karte wählen» öffnet eine Schweizer Karte (`spots10.js`). Spot antippen zeigt Sportarten und Levels dort, das Level startet direkt. Filter nach Sportart, mehrere gleichzeitig, wird gemerkt.
- Auf der Karte: Laax, Aarau (Betonoase und Aare), Bremgarten, Zürich (Stadtwelle, frei erfunden), Ebikon, am Rand München (Eisbach). Alle übrigen Welten stehen daneben unter «Fantasiewelten». Alle 50 Welten sind erreichbar, die Pfeile für Sport und Welt bleiben.
- Karte aus Natural Earth 1:10 Mio. (gemeinfrei), erzeugt mit `chkarte.py` in `chkarte.js`. Der Datensatz des Bundesamts für Statistik ist nicht genommen, weil er nur nicht kommerziell frei ist.
- Neuer Spot: Zeile in `ORTE` mit Länge, Breite, Name, Welten.
- Test `spots10.py` (Browser, quer und hoch). Nicht auf dem iPhone geprüft.

## Runde 76, 29.12., 17:17 (Stand «Blick»)

**Gebaut (Kamera, Handy auf dem Brett):**
- Auf dem Brett zählt kein Skelett mehr (`kamBrett`): Von ganz unten setzt die Körpererkennung Schultern auf die Knie und meldet hohe Sicherheit. Falsche Grabs, falsches Absteigen und falsche Armbewegungen fallen damit weg. Spart auch Rechenzeit.
- Pushen (`beinPush`): das Brett liegt ruhig, und die dunkle Masse der Beine schwingt neben die Mitte. Die Seite ergibt vor der Zehenkante oder hinter der Fersenkante.
- Arme (`kamArme`): aus den erkannten Händen. Ist keine Hand zu sehen, macht die Figur ihre normale Fahrbewegung.
- Zu Fuss: Blickrichtung daraus, wie sicher das Gesicht zu sehen ist (zum Brett gedreht: sicher, weggedreht: unsicher), dazu die Seite, auf der man steht. Eine Drehung heisst 90 Grad, Zurückdrehen lenkt nicht.
- Mit einem Fuss zurück aufs Brett und abstossen heisst gleich pushen.
- Schwellen: `beinPush` 0,095 quer, Bewegung 0,24, Drehrate unter 6 Grad je Sekunde. Einstellung «Kamera: Empfindlichkeit» verschiebt sie.
- Nicht auf dem iPhone geprüft.


## Runde 77, 29.12., 19:24 (Stand «Pool»)

**Gebaut:**
- Neue Skate-Welt Hotelbad (`opool`, frei erfunden): zwei leere Becken, die Niere (1,35 bis 2,5 m tief) und der Kessel (3 m). Daten `BECKEN` und `BAD` in offen.js, Netze `badBau` in r3zusatz.js. Vier Levels: Freie Fahrt, Niere, Kessel, Session.
- Rampen-Physik jetzt auch für runde Becken: Abstand zum Rand auf einem Raster, daraus an jeder Stelle ein Stück Lippe. Schräg angefahren zieht ihn die Wand in den Bogen. Über den Rand rollen gibt den Drop-in. Pumpen im Takt führt nach rund 4 bis 17 Sekunden über den Rand, die Höhe ist begrenzt.
- Einzelne Front- und Backflips beim Skaten nur hoch aus dem Becken (`poolHoch`, `poolFlip`): nach hinten oder vorn drücken und Flip oder klatschen. Ohne Druck dreht das Brett.
- In Rampe und Becken kein ungewolltes Abheben von der Wand und kein Butter oder Manual beim Pumpen mehr.
- Schwung aus dem Bogen (`SCHWUNG`): Wer aus einem belasteten Bogen abspringt und in dieselbe Richtung dreht, dreht in der Hand bis zu 40 Prozent schneller. Auf dem Brett dreht der Körper, dort gibt es nur die Punkte «Aus dem Bogen». Ohne Eingabe dreht nichts.
- Trickliste (`tricks10.js`): Knopf «Tricks» im Hauptmenü und in der Pause. Je Sport alle Tricks mit Bild, Auslösung nach eingestellter Spielweise und Zahl der Landungen (Speicher `kf10_tricks`).
- Tests `pool10.js`, `trickliste10.js`. Nicht auf iPhone oder Brett geprüft.

## Runde 78, 29.12., 19:51 (Stand «Laax»)

**Gebaut:**
- Crap Sogn Gion und Nagens neu (`r3laax.js`, wird an r3.js angehängt): Grundrisse aus dem Luftbild (© swisstopo), Ansichten nach Fotos, Massstab 0,85. Höhen geschätzt. Keine Schriftzüge, das graue Pixelmuster ist Zufall und eigen.
- Crap Sogn Gion: Rundbau auf Stiel mit zwei Fensterringen, Rippen und Innenhof, geknickter Trakt mit Fensterreihen, Halle mit Blechdach und Glasfront, Bahnhalle mit offenen Einfahrten, Holzterrasse mit Tischen. Lage und Richtung am Hang wie bisher, also gegenüber der Wirklichkeit gedreht.
- Nagens: braunes Holzhaus mit Satteldach und Balkon, zwei achteckige Glaspavillons, Terrasse auf Stützen, weisse Stationshalle. Das Haus stand rund 60 m neben der Bahn und steht jetzt an ihr.
- Fenster leuchten nachts. Pistenfahrzeuge und Skiständer auf den Plätzen.
- Beide Häuser sind fest nach Grundriss (`LHAUS`, `lhausH` in offen.js). Test `haus10.js`.
- Pisten, Lifte und Gelände sind unverändert. Das frühere Modell csg.glb wird nicht mehr gezeichnet. Nicht auf dem iPhone geprüft.

## Runde 79, 29.12., 20:29 (Stand «Kamera»)

**Gebaut:**
- Zweite Art zu spielen (erste Fassung): Einstellung «Handy steht» auf «vor dem Fernseher und filmt mich» (`CFG.tv`, `TVK` in offen.js). Das Handy steht beim Fernseher, auf dem Brett liegt nichts. Die Kamera ersetzt nur die Sensoren: Kippen, Nose und Tail, Kompass. Alles Weitere rechnet das Spiel wie vom Brett.
- Kippen: Schwerpunkt gegen die Füsse. Nose und Tail: Höhenunterschied der Knöchel, kurzes Anheben der Nose löst den Ollie aus. Kompass: wie weit Füsse, Hüften und Schultern im Bild auseinander stehen; die Tiefe aus dem Modell ist seitlich bis 40 Grad ungenau und entscheidet nur, welche Seite vorn ist. Dazu echter Hüpfer, Hocke, Hand am Brett, Push, Fuss-Schnippen in der Luft, Arme für die Figur.
- Ruhehaltung lernt es beim Countdown und bei «Ausrichten», die Standbreite beim Drehen.
- Regler «Kleine Korrekturen verzeihen» (`CFG.verz`), gilt auch auf dem Brett. Normal ändert auf dem Brett nichts.
- Text «ohne Rolle oder Skateboard»: Vew-Do ohne Rolle und Skateboard auf dem Teppich haben dieselbe Steuerung.
- MediaPipe fest auf 0.10.21 gestellt. Neuere Fassungen schicken Nutzungsdaten an Google.
- Test `tv10.js` (gerechneter Körper vor gerechneter Kamera). Im Browser mit einem Film der Spielfigur geprüft: Drehen und Zurückdrehen kommt an, der Winkel wird anfangs zu klein gelesen (rund 50 statt 80 Grad). Noch nie mit einem echten Menschen geprüft.

## Runde 80, 30.12., 00:43 (Stand «Rampen»)

**Gebaut:**
- Rampen-Physik jetzt auch in Freistadt, Nordquartier und Halle 9 (`RSATZ`, `RUNDUM`, `GRAT` in offen.js, Feld `ramp` der Welt): Quarters rundherum mit Coping, Bowl in der Freistadt, Bowl, tiefes Becken, Kanal mit echten Rundungen, Miniramp, Spineramp und Vert (3,2 m) im Nordquartier, höhere Stirnwände in der Halle 9. Vier neue Levels. Zeichnen mit `lippeBau`.
- Das Gelände unter den Rampen bleibt grob (`OFFEN.grob`), die Rundung ist ein eigenes Netz. `basis` ist der Boden ohne Rampen: Treppen und Ebenen laufen unter den Quarters weiter.
- «Mitte» (`MITTE.halt`): gilt auch, wenn in der Luft oder auf dem Rail gedrückt, danach steht das Brett in Fahrtrichtung in der gewählten Stellung. Quer bleibt es nur, solange etwas gehalten wird.
- Knopf Dreh am Boden: kurz = kleiner Powerslide und weiter, zweimal = 180, gehalten = quer bremsen.
- Zu Fuss: nach einer Sekunde nach vorn von selbst ins Rennen, auch ohne Brett an den Füssen im Schnee schneller (4,8 m/s).
- Tests `park80.js`, `mitte10.js`.

## Runde 89, 30.12.: Resort an der Talstation Laax
- Acht würfelförmige Häuser rund um einen ebenen Platz (`RPAD` in `Y`, `OW.laax.resort`), Fassadenart 4 in `hausMat` (gespaltener Quarzit, unregelmässige Fenster). Der Ort neben der Station wird gesucht: möglichst eben, keine Piste, kein Lift. Belegt sind Zahl, Form, Stein und Nachbarschaft zur Talstation (designhotels.com, myswitzerland.com, wallpaper.com); Lage und Masse geschätzt.
- `shopBau`: LABOR9-Shop mit Glasfront; Bretter aus `RIDER`. Davor taucht «In den Shop» auf und öffnet «Mein Rider», zurück geht es ins Spiel (`RIDERVON`). Kein Laden.
- Railbox auf dem Platz.

## Runde 87 und 88, 30.12.: ohne Netz, Steuerung in der Hand
- `sw10.js` wird zu `sw.js`: legt beim ersten Laden alle Dateien ab, Seite zuerst aus dem Netz (höchstens 2,5 s), sonst aus dem Speicher. Eigene Module tragen den Stand in der Adresse, damit sich Fassungen nie mischen. Geprüft: Server aus, Spiel startet und fährt. Der Stand unten im Menü zeigt «ohne Netz spielbar».
- `hand10.js`: Knöpfe und Stick hängen in `#root` und drehen sich mit dem Bild (`HXY` rechnet Zeiger in Spielkoordinaten); eigene Anordnung im Hochformat; Tricks in der Hand «Knöpfe und Wischen» (`WI`), Ruck mit dem Handy (`RUCKH`), Vibration (`vibr`).
- Test `wisch10.py`: alle Richtungen, quer und mit gedrehtem Bild.
- Schneestaub wird zwischen Kamera und Oberkörper dünn.

## Runde 85 und 86, 30.12.: Häuser, Wasser, Aarau, Betonoase
- `r3haus.js`: `hausMat` rechnet Fassaden je Bildpunkt (Putz, Holz, Backstein, Beton; Fenster mit Laibung, Raum, Vorhang, Himmel im Glas, Licht bei Nacht). `hausBau` ersetzt die Schachteln aller Welten, `aarauHaeuser` die Häuser an der Aare (ein Netz je 200 m, Art und Höhe im Attribut `aX`). `fichte85` Sommerfichte. Hügel und ferner Alpenkamm in Sommerwelten (`kette`).
- `r3wasser.js`: `spiegelBild` zeichnet die Umgebung jedes zweite Bild klein von unten (512 × 256, ohne Fahrer, nur Qualitätsstufe 0 und 1), `wasserNeu` mischt sie ins Wasser. `brueckenLicht`, `laternen`: Pont Neuf bei Nacht. `seilForm`: Zugseil mit Durchhang und Trägheit, nur fürs Auge.
- Sturz: kurze Zeitlupe (`STURZ.lupe`).

## Runde 84, 30.12.: Laax-Grafik
- `r3berg.js`: `kette` (Bergketten aus Gratrauschen, `bergMat` rechnet Fels, Gesteinsbänder und Schnee je Bildpunkt), `tannenTex`/`tanneGeo` (neue Tanne), `fernBild` (die nahe Tanne wird einmal fotografiert, ferne Tannen sind zwei gekreuzte Bilder), `fernWald84` (ganzer Wald der Welt in einem Stück, unsichtbar, wo Kacheln stehen).
- Pistenrillen: `W.rille(x,d)` liefert Abstand quer und Weg längs zur nächsten Piste, Attribut `aR`. Rillen 11 cm. Unebenheiten werden über Bildschirmableitungen beleuchtet und stimmen damit auch in gedrehten Welten.
- Fels im Steilen mit klarer Kante und Bändern. Wald in Laax rund 1,8-mal so dicht.
- Fehler behoben: Nach einem Ortswechsel stand die alte Spur als weisse Wand im Bild.
- Dreiecke in Laax vorher 0,47 Mio., jetzt 0,58 bis 0,70 Mio.; Zeichenaufrufe gleich.

## Runde 83, 30.12.: Charaktere und Outfits mit Bild
- `RIDER.CHARS`: acht erfundene Leute. `f` ändert Nase, Kiefer, Lippen, Brauen, Bartschatten (`formNeu` in r3kopf.js), `h` Haare, `vb` Vollbart, `g` Kopfmass. Gewählt mit `RIDER.char(k)`, gespeichert in `c`; das Selfie bleibt erhalten.
- Bildchen: `riderVorschau().foto(...)` fotografiert denselben Rider, ein Bild je Frame, Ablage in `RIDERFOTO`.
- Vier neue Outfits. Menü «Wer», «Kleider», «Brett».

## Runde 82, 30.12.: Rider und Bretter
- `r3kopf.js`: modellierter Kopf (Nase, Lippen, Brauen, Kiefer, Ohren, Haare), Hals, Rippenmütze, Brille mit gewölbtem Glas, Schaum und Band, Halstuch, Kapuze. `kopfNeu`, `kopfZeig`.
- Bretter je Sportart: `RIDER.SKATES`, `WAKES`, `SURFS` neben `BRETTER`; Grafik `brettKunst`, Auswahlbild `brettKachel`, anwenden mit `bretterAn`. Gespeichert in `bs`, `bw`, `bu`.
- Unterseiten: Schrift stand spiegelverkehrt, `untenRecht` dreht das Netz einmal.
- `kopf10.py`: Nahaufnahmen des Riders in allen drei Kleidungen.

## Runde 81, 30.12., 01:02 (Stand «Kante»)

**Gebaut:**
- Kante neu gerechnet (offen.js, `s.sa` = Winkel zwischen Brett und Fahrt): Seitenkraft bis rund 4 Grad steigend, danach Abriss und Gleiten. Der Anteil quer zur Fahrt macht den Bogen, der Anteil gegen die Fahrt bremst. Schnitt, Drift, Fangen und Wechsel ergeben sich daraus, in vier Teilschritten je Bild. `s.dw` und `s.df` sind nur noch abgeleitet.
- Brettdrehung am Boden mit Schwung und weichem Ende (`drehWeich`).
- Körperneigung aus der Seitenkraft (`s.gq` in g). Blick und Schultern gehen in Fahrtrichtung, auch quer auf dem Rail und im Butter. Eigene Armhaltung für Zehen- und Fersenbogen, Rail, Press.
- Sturz (`STURZ`): Überschlag und Rutschen nach Hangkraft und Reibung, an festen Dingen abprallen. Schlechte Landungen werden gezählt (schräg, hart, schnell, zweiter Fehler kurz danach); darunter wackelt er nur.
- Schnee: harte Piste wirft kurze Körner, Pulver staubt hoch und lang.
- Tests `schnitt10.js`, `sturz10.js`, Bilder `haltung10.py`.

## Runde 90, 30.12., 03:30 (Stand «Wetter»)
- `WETTER` in `offen.js`: `w.n` Schnee oder Regen, `w.f` Nebel, `w.w` Wind, `w.e` Eis, alle 0 bis 1 und weich gewechselt. Einstellung `wett`, dazu zwei Knöpfe in der Pause (Zeit und Wetter wechseln sofort). Nur in offenen Welten, nicht in Hallen. Bei «schön» ist alles 0 und die Fahrt unverändert (`wetter10.js` prüft es).
- Fahrt: Neuschnee zieht `praep` um bis zu 0,55 herunter und bremst; Eis nimmt 42 Prozent vom Halt der Kante, nasser Beton 30 Prozent; Böen wirken längs auf das Tempo und in der Luft seitlich.
- `r3wetter.js`: `TAGL` sind die Lichter des Tages (Stunde in `z`), `tagLicht()` mischt sie. `zeit` 4 = ein Tag in rund zehn Minuten, 5 = echte Uhrzeit. `wetterBild(nt)` legt Dunst über Himmel, Sonne und Bergkette. `flocken(dt)`: Punkte und Striche in einem Kasten um die Kamera, gerechnet im Shader, je Bild ändert sich nur ein Versatz.
- Nasser Boden: `BU.uW` im Strassenbelag (dunkler, glatter, Pfützen).
- Ton: Wind, Regen; das Fahrgeräusch folgt dem Schnee (tief und leise im Tiefschnee, hell und kratzend auf Eis).

## Runde 91, 30.12., 03:35 (Stand «Aufgaben»)
- `AUFG` in `offen.js`: kleine Aufgaben oder frei fahren (`aufg`, Grundwert frei). Liest nur mit (`s.log`, `s.pl`, Bögen, Tempo, Ort). In Laax auch «Fahr nach …» zu einem tieferen Ort mit Pfeil und Weg. Karte oben im Bild, antippen gibt eine andere. Nicht in Welten mit Zeitlauf. Test `aufg10.js`.
- Töne (`belt`): Grundwert nur echte Geräusche aus gefiltertem Rauschen, Belohnungsklänge einschaltbar.

## Runde 92, 30.12., 03:45 (Stand «Speichern»)
- `profil10.js`: `PUNKT` merkt alle vier Sekunden und beim Schliessen den Ort (`kf10_letzt`), im Menü «Weiterfahren»; in der Pause «Punkt hier setzen» und «Zu meinem Punkt» je offene Welt (`kf10_punkte`). Nicht auf Wasser, im Flug, im Lift.
- `SPIELER`: mehrere Spieler auf einem Gerät. Beim Wechsel wandern alle Einträge `kf…` in `kfp_<id>`, danach lädt die Seite neu. Neue Spieler bekommen nur Steuerung und Regler mit. Vor dem Wechsel weg von einem Gast mit Selfie fragt das Spiel, ob es bleibt.

## Runde 93, 30.12., 03:55 (Stand «Winde»)
- `WST` in `offen.js`, Haltungen und Handle in `r3winde.js`: an der Winde (Welt `aare`, ohne Session) gibt es Wasserstart, Landstart vom Ufer und Seil selber ausziehen (über den Damm rennen, nach vorn lehnen rafft die Zeit). Nach dem Sturz zum Handle paddeln oder ans Ufer schwimmen und dort neu starten. Solange `s.sw` steht, rechnet nur `WST.upd`.
- Einstellungen `wstart`, `seill` (250 bis 1000 m), `wfall`. Knöpfe `#wstk`; der erste Knopf liegt auch auf Klatschen. Alles überspringbar. Test `winde10.js`.

## Runden 94 und 95, 30.12., 04:30 (Stand «Lawine»)
- Stationen in Laax: senkrechte, verwitterte Holzschalung statt Rot (Stoffart 10 in `SMAT.matt`), Farbe je Station verschieden.
- `r3spray.js`: Graffiti in der Betonoase, eigene Bilder und Wörter, im Browser gemalt (`sprayTex`), als ein Netz auf Container, Hütten und Mauern gelegt.
- `LAWI` in `offen.js`: abseits der Piste über 32 Grad Warnung, danach möglicher Lawinenabgang; zur Seite, ins Flache oder abhängen. Neuschnee und Wind erhöhen die Gefahr. Einstellung `lawi`. Bild `lawBild`, `lawBloecke` in `r3wetter.js`. Test `lawi10.js`.

## Runde 96, 30.12., 04:45 (Stand «Skate»)
- `skate10.js`: Game of SKATE in den offenen Skate-Welten, gegen den Computer oder zu zweit auf einem Handy (`aufg` 2 und 3). Vorgeben, nachmachen mit zwei Versuchen, jeder Trick nur einmal, nach zwei Vorgaben wechselt es. Erkennt Tricks über die Trickliste. Test `skateg10.js`.
