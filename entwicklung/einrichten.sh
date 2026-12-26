#!/bin/bash
# Richtet Bau und Tests in einer neuen Sitzung ein. Voraussetzung: Repository liegt in /home/claude/kufenfuchs
set -e
cd "$(dirname "$0")"
mkdir -p /home/claude/kf-test
cp patch91.py sim91.js skate91.js bild91.py film91.py /home/claude/kf-test/
cp wild.js wake.js aare.js form.js parks.js fun.js stern.js seite.js whs.js sinn.js alles.py last2.py last3.py tun.py karte.py ruhe.py /tmp/
echo "Fertig. Bauen: python3 /home/claude/kf-test/patch91.py"
