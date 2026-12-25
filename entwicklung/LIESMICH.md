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
