# Bau und Tests für Variante 9.1

Einrichten: `git clone` nach `/home/claude/kufenfuchs`, dann `bash entwicklung/einrichten.sh`.

**Bauen:** `python3 /home/claude/kf-test/patch91.py` liest `kantenfuchs9/` und schreibt nach `kantenfuchs91/`: `berg.js, stadt.js, spiel.js, index.html, mensch.js, stadtbild.js, optik.js, r3.js`. Diese acht nie von Hand ändern, sondern unten im Skript einen Block `N('datei',[(alt,neu),…])` anfügen (jede Stelle muss genau einmal vorkommen). Ab dem Ende gilt `WA()` statt `WE==='wake'`. Den Stand im Startmenü mit dem letzten Block mitziehen. Nach Änderungen das Skript hierher zurückkopieren.

**Von Hand:** `aare.js, form.js, wild.js, wake.js, karte.js, kommentar.js, fortschritt.js, logo.js, ruf.js, sinn.js`.

**Prüfen** (Zahl = Tempo .8 / 1.2 / 1.65):
- `node sim91.js 1.2` in `kf-test`: 18 × «Stürze {}» · `node skate91.js 1.2`: 20 × «Sturz {}»
- `node /tmp/wild.js`, `/tmp/wake.js`, `/tmp/aare.js`, `/tmp/form.js`: Spots, Linien, Geheimgänge
- `python3 /tmp/alles.py`: echte Seite, alle sechs Welten, Neuladen
- `python3 bild91.py aus.png '[(event,start,sekunden,x,"js")]' <welt>`: Bilder (`R3.test=[dx,dy,dz,fov,h]` für freie Kamera)
- `python3 /tmp/last2.py /home/claude/kufenfuchs schnee,aare`: Rechenzeit je Bild

**App:** `app/` (Swift, XcodeGen). `.github/workflows/app.yml` baut bei Änderungen in `app/` und testet im Simulator (rund 35 Minuten), `app-ablegen.yml` legt Datei und Testbilder in den Zweig `app-bau`.

## Aare nach der Karte (seit 25.12.2026)
`kantenfuchs91/aare.js` enthält die Vermessung in `AK`: Ufer links und rechts alle 25 m, Wasser hinter den Landstreifen (alte Aare, Kanalarm hinter der Zurlindeninsel) und Geländehöhen alle 75 m. Quelle: OpenStreetMap (Wasserfläche, Brücken) und swisstopo (Höhen), entlang der Flussachse abgewickelt. `e` = Meter flussabwärts ab 200 m oberhalb des Kanalstegs, `d` = 2050 − `e`.
Lage als `d`: Kanalsteg 1849 (Winde Homespot), Brücke beim Kraftwerk 1269, Kraftwerk 1198 (Stufe von 6.6 m im Wasser), Spitze des Inseli 1030 (Winde Pont Neuf), Pont Neuf 724 (10 Grad schräg), Spitze der Zurlindeninsel 305, Zurlindensteg 186.
Noch offen: die Häuser stehen in Reihen am richtigen Ort, aber nicht mit echtem Umriss. Dafür braucht es die Gebäudedaten als Datei, die Sitzung selber darf die Kartenserver nicht abfragen.

## Neue Welten, Fun-Levels, Tore und Geist (26.12.2026)
Alles in `kantenfuchs91/parks.js` (von Hand, wird nach `spiel.js` geladen): vier Schneewelten (`linie` Kammlinie, `zwerg` Übungshang, `mond` Mondpark mit halber Schwerkraft, `kurve` Steilkurven mit Toren), dazu Fun-Levels und zusätzliche Spots für die bestehenden Welten. Eingehängt über die letzten Blöcke in `patch91.py`.
- Ein Level kann `grav` (Schwerkraft, 1 = normal) und `turbo` setzen, eine Welt `grav`. Die Welt wird dann mit passenden Landungen neu gebaut.
- Tore: `PARKTORE[welt]`, Wertung auf Zeit über `zeit:[Bronze,Silber,Gold]` in Sekunden. Der Geist ist die beste Fahrt, gespeichert im Gerät unter `kf91_geist_<Level>`.
- Tests: `node /tmp/parks.js 1.2` (neue Welten), `node /tmp/fun.js 1.2` (Fun-Levels und neue Spots).

## Homespot am echten Ort, Spielen in der Hand (26.12.2026, 03:30)
- Lage der Spots von aaresurfaarau.ch: Homespot 47°23'16.5"N 8°01'05.0"E (flache Fussgängerbrücke mit Mittelpfeiler, 750 m oberhalb des alten Achsenbeginns), «Kraftwerk» 47°23'39.9"N 8°01'38.5"E (der Steg bei `d` = 1849), Vogelinseli 47°23'41.0"N 8°02'17.5"E.
- Die Strecke ist darum 900 m länger: `AL` = 2950, `e` = 2950 − `d`. Alle `d` flussabwärts bleiben gleich. Neu `HSTEG` = 2900 (Brücke am Homespot, Winde). Homespot: `d` 1857 bis 2892, ein Kilometer. «Kraftwerk» ist ein eigenes Level: `d` 1283 bis 1841.
- Kanal am Homespot: 38 m breit, rechts ein schmaler Damm (bei den Surfern «Mittelinsel») und der Seitenkanal auf gleicher Höhe.
- Spielen in der Hand: Einstellung «Spielweise» (`CFG.hand`): 1 = Handy quer halten und wie ein Lenkrad kippen (`handMot` in `parks.js`, aus der Schwerkraft), 2 = Daumen. Knöpfe Sprung, 360, Flip lösen 1, 2 oder 3 Klatscher aus.
- Kartendaten als Datei: `aarau-karte.json` (Gebäude, Wege, Wasser, Höhen, Achse), von Nero freigegeben und über Chrome in seinen Downloads-Ordner gespeichert. Sobald sie in der Sitzung ist: echte Häuser bauen.

## Echte Häuser von Aarau (26.12.2026)
- Quelle: `entwicklung/karte/aarau-karte.json` (von Nero freigegeben, OpenStreetMap und swisstopo). `python3 entwicklung/karte_aarau.py` wickelt die Gebäude entlang der Achse ab und schreibt `kantenfuchs91/aarekarte.js` (643 Häuser, 45 KB): `AKH` = Häuser, `aareHausAn(xe, e)` = steht dort ein Haus (für die Bäume).
- Gebaut werden sie in `aareFest` (Ende von `patch91.py`): Grundriss hochgezogen, Schrägdach als Walm, in Stücken von 200 m.
- Häuser, die die Abwicklung in den Innenkurven stark verzerrt, fallen weg (rund 200). Westlich von Länge 8.02 fehlen die Gebäudedaten, dort stehen fast nur Wald und Felder.
- Noch nicht genutzt aus der Datei: Wege und Strassen, Wald- und Parkflächen, 867 einzelne Bäume, das Höhenraster.

## Tageszeit wählbar, Griff beim Fuchs (26.12.2026, 02:40)
- Einstellung «Tageszeit» (`CFG.zeit`): 0 = wie die Welt, 1 = Tag, 2 = Abend, 3 = Nacht mit Vollmond. Listen `ZEITLICHT` in `parks.js`, gilt für alle Welten ausser der Grotte.
- Der Fuchs hält am Seil einen Griff mit beiden Pfoten (`P.foxGriff`), das Seil setzt dort an. Bei Mika war der Griff schon da.

## Stand 26.12. 03:00: Hand-Steuerung zweite Fassung, drei Schneewelten, Kompass «alles»
- **In der Hand** (`kantenfuchs91/parks.js`, Abschnitt HAND): `handMot` misst das Kippen als Drehung der Schwerkraft um die Bildschirmachse (aufrecht und in Seitenlage) oder als Tablett-Kippen (flach, auf dem Rücken). Die Haltung beim Start ist die Mitte (`HAND.nul`), Knopf «Mitte» stellt neu ein. «Lenkrichtung» (`CFG.inv`) gilt nur noch fürs Brett.
- Stick links (`HAND.jx`, `HAND.jy`, lenkt über `keyTilt`), fest oder dort, wo der Daumen landet (`CFG.stick`). Rechts Knöpfe Sprung, Grab, Flip, Dreh oder Wischen (`CFG.wisch`). `handTick` dreht die Figur über `yaw` (in der Hand ist `CFG.spin` 1, der alte Wert liegt in `CFG.spinB`; der Kompass des Handys zählt dann nicht). Auf dem Rail dreht der Stick auf Vierteldrehungen (Boardslide). `pressDeg` kommt in der Hand vom Stick (vor = Nose).
- Prüfen: `/tmp/handtest.js` rechnet alle Haltungen nach (nicht im Repository), `hand.py` und `hand3.py` drücken Stick und Knöpfe auf der Seite. Auf keinem echten Handy geprüft.
- **Welten** `kar` (Eiskar), `arena` (Arena), `welle` (Wellental) in `parks.js`. Neue Kicker `pop`, `weit`, `seite`; Helfer `sd` (Step-down), `gap` (Sprung über Spalte), `knuckle`. Test: `node /tmp/parks.js 1.2 kar,arena,welle`.
- **Kompass** `CFG.ziel==='alle'` in `karte.js`: nächstes Ding, egal ob Kicker, Rail oder Pipe.

## Stand 26.12. 03:23: Schwarzhorn, zwei Skate-Welten, zwei Wasserwelten, Buttern in der Hand
- **Neue Form `couloir`** in `berg.js` (Block am Ende von `patch91.py`): Rinne mit steilen Wänden, deren Mitte schwingt (`amp`, `wl`, `ph`) und die sich an Engstellen zusammenzieht (`eng`). Steile Wände zeichnet der Schnee-Shader von selbst als Fels. `coulX(c,d)` gibt die Mitte, `coulW(welt,i,d)` dasselbe für Tests.
- **Schwarzhorn** (`horn`): Couloirs stehen in `WELTEN.horn.cl`. Eiskar hat Zusätze («Zusätze 03:25» im Code).
- **Skate-Welten aus `parks.js`:** `SKW[welt]` ist die Bodenfunktion (Gras, Asphalt, Pflaster, Beton). `weltWahl` setzt `SK` für `SKW` und `WAW`. Kanal, Schweben und Stadtboden gelten nur noch für `stadt`. Welten: `plaza`, `beton`.
- **Wasserwelten:** `WAW[welt]=1` und `WELTEN[welt].ufer`. Welten: `kabel`, `fjord`.
- **In der Hand:** Lenken wie ein Steuerrad (`HAND.rad`), Neigen nach vorn oder hinten drückt (`HAND.pr`), stark einlenken plus Druck stellt das Brett quer (`HAND.bu`), Knopf «Dreh» am Boden eine Vierteldrehung.
- Test: `node /tmp/parks.js 1.2 horn,kar,plaza,beton,kabel,fjord`.

## Stand 26.12. 03:4x: Wildspitz, Tempo, Hand-Steuerung dritte Fassung
- **Wildspitz** (`spitz`): zwei gewundene Täler (Form `couloir`, breit), darin Tisch an Tisch, Rails an den Talrändern, Grat mit Jibs, Spalten mit Absprung, grosses Tal, Kessel. 163 Kicker.
- **Tempo** (Block am Ende von `patch91.py`): `s.ger` wächst beim Geradeausfahren (bis 14 Prozent schneller), fällt beim Carven; `s.tk` gibt 7 Prozent, wenn leicht nach vorn gelehnt wird (`s.pf` zwischen 2.5 und 9.5). Gilt für alle Spielweisen.
- **Hand:** Knöpfe als Raute; `CFG.wisch` 0 Knöpfe, 1 Richtung, 2 Schnippen (`HAND.q`); schneller Ruck nach hinten oder vorn = Ollie oder Nollie (`whipDeg` nimmt in der Hand `HAND.bw` und den Stick; `CFG.press` und `CFG.whip` werden in der Hand umgestellt und danach zurückgesetzt, wie `CFG.spin`); Steuerrad dreht in der Luft (Shifty, bei längerem Einlenken weiter) und auf dem Rail (leicht = quer, fest = weiterdrehen); Skate fakie bleibt, Powerslide (ganz stark einlenken, 0,28 s) dreht um; Press auf dem Rail wechselbar.
- Prüfen: `/tmp/hand4.py` (Fakie, Powerslide, Ruck), nicht im Repository.

## Stand 26.12. 03:51: steilere Hänge, je drei weitere Skate- und Wasserwelten
- Steiler: `horn` bis 0.56, `spitz` bis 0.46, `kar` bis 0.46 (Zahlen in `gef`). Nero 03:49: «steilere Hänge».
- Skate: `kai` (Hafenkai), `gasse` (Steile Gasse), `rampen` (Rampenwerk). Wasser: `strom` (Wildwasser, Felsen im Wasser sind Hindernisse), `bojen` (Regattasee, Slalom auf Zeit über `PARKTORE.bojen`), `becken` (Hafenbecken, Nachtlicht von `mond`).
- Medaillenzeiten im Bojenslalom (128, 116, 108 s) sind vom Testfahrer abgeleitet (107 s ohne Fehler), nicht von Nero gefahren.
- **Ausfahren (26.12. 03:56):** Auf der Aare lässt er an der Winde das Seil los (`s.aus`) und fährt bis zu 100 m aus, 4 Punkte je Meter. Am Homespot sind es nur rund 50 m bis zum Ende der Strecke.

## Stand 26.12. 04:07 «Brett»: Brett wie früher, Sportwahl, Freipark, Pushen, Rail
- **Brett wie früher (Meldung Nero 04:01 bis 04:05):** Tempo-Schub (`s.ger`, `s.tk`) gilt nur noch in der Hand. Der Testlauf «Die lange Line links» braucht wieder 398 s wie vor dem Umbau. Die Hilfe fürs Carven bei hohem Tempo gilt in der Hand und in den neuen Welten (`PARKS[WE]`), nicht in den alten.
- **Sportwahl:** Knopf `sportb` (in `parks.js` eingefügt), `SPORTW` und `SPORTVON`; «Welt» blättert nur in der Sportart.
- **Freipark** (`frei`): `WELTEN.frei.runde` und `E.runde` lassen die Fahrt im Kreis laufen (`parkTick`), `E.jam` beendet nach Sekunden. Keine echte offene Welt: es geht weiter nur in eine Richtung.
- **Pushen:** `handPush` (Knopf «Push», nur Skate) und Tic-Tac (schnell links-rechts) in `parkTick`.
- **Rail:** in der Hand rutscht ab, wer Nose oder Tail zu fest drückt (`g.ab`); in allen Spielweisen lehnt die Figur mit und verschiebt sich leicht.
- Regattasee: Reifen an jeder Boje als sichtbares Tor.

## Runde neun (26.12.2026, Vormittag): bis zehn Welten für Skate und Wakeboard
- Skate neu: `phaus` (Parkhaus, acht Decks, Gefälle-Stufen über `gef`), `schule` (vier grosse Treppen mit Hubbas), `graben` (Betongraben, drei lange Pipes mit R 13).
- Wasser neu: `brand` (Brandung, Wellen in Sätzen), `eis` (Eissee, Eisberge als Felsen mit `eis:1`), `gracht` (schmaler Stadtkanal, rand 13), `slider` (Slider-Meile, 60 Slider).
- Kompass: `kr`, `kp`, `rp` als Kombinationen neben `alle` (karte.js, `SET`).
- `zoneAn` fällt auf die letzte Zone zurück (Welten mit drei Zonen stürzten sonst hinter dem Ziel ab).
- Test: `node entwicklung/parks.js 1.2 phaus,schule,graben,brand,eis,gracht,slider`.

## Runde zehn (26.12.2026, 09:05): Balance auf dem Rail, Fakie in der Hand
- `parkTick` (parks.js): `s.grind.bal` (-1 bis 1) wandert durch ein langsames Schwanken (im Press stärker) und durch Lehnen; ab 1 rutscht er ab. `CFG.fang` bestimmt Halt und Schwanken, auf dem Brett hält er besser als in der Hand. Einstellung `rutsch` (0 = eingerastet). Messung: `node /tmp/bal.js`.
- `compOk()` gilt in der Hand nicht mehr: der Kompass zog die Brettrichtung sonst langsam zurück (Fakie blieb nicht).
