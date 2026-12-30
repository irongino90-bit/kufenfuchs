# Variante 11

Baut auf der fertigen Variante 10 auf und ändert sie nicht: `python3 entwicklung/v11/patch11.py "<Tag Zeit Name>"` kopiert `kantenfuchs10/` nach `kantenfuchs11/` und setzt die neuen Teile ein. `kantenfuchs11/` nie von Hand ändern.

- Runde 1, `rueck11.js`: Knopf «Rückmeldung» in der Pause und am Ende. Aufnahme bis 90 Sekunden, Bildstreifen der letzten Sekunden, Spielstand und Fahrspur als Text. Gesendet wird nur über das Teilen-Menü des Geräts; «Merken» legt die Rückmeldung in IndexedDB (`kf11_rueck`) ab. Dauert ein Bild länger als 7 ms, wird seltener aufgenommen.
- Runde 2, `winde11.js` und `r3home11.js`: Benzin- oder Elektrowinde (`wart`), Gas von allein oder selber (`wgas`), Stirnlampe und Scheinwerfer in der Nacht an der Aare (`nlicht`), vereinzelt Leute am Ufer. Der Motorenton ist gerechnet, keine Aufnahme.
- Der Speicher für ohne Netz heisst `kf11-…`; der von Variante 10 bleibt daneben bestehen.
- Tests: die Tests aus `entwicklung/v10` mit dem Pfad `kantenfuchs11` laufen lassen, dazu `gas11.js`. `skateg10.js` meldet vereinzelt einen Fehler, weil die Partie gegen den Computer vom Zufall abhängt.
- Runde 3, `halle11.js` und `r3halle11.js`: zwei Hallen als Skate-Welten. `oacad` Freestyle Academy (belegt sind Fläche und Elemente, Grundriss und Masse geschätzt; Quellen im Kopf der Datei), `oclub` Clubkeller mit Miniramp (Raum frei gestaltet, erst nach dem Finden in der Weltenliste, Schalter `kf11_club`). Trampolin `TRA`: federt, Flips erlaubt, kein Sturz. Türen am Resort in Laax: `TUER`, zurück über die Pause. Test `acad11.js`.
