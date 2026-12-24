# Steh auf. – Intervalltraining für Alltagsmenschen

Eine Web-App ohne Installation, ohne Build-Schritt und ohne fremde Server. Nur `index.html` im Browser öffnen.

## Was sie kann
- **Intervall-Timer** mit Belastung, Pause und Durchgängen (z. B. 30 s Kniebeuge, 30 s Pause, nochmal).
- **Töne in jeder Phase** (Training *und* Pause):
  - Vorwarnung kurz vor Ende (3, 5 oder 10 s einstellbar), optional mit 3-2-1-Ticks
  - eigener Ton für „Pause“ und für „Los!“
  - dreifaches Piepen bei Halbzeit: „Seite wechseln“ (bei einseitigen Übungen)
  - Fanfare am Ende
- **69 Übungen mit animierter SVG-Figur** (Markierungen zeigen, was Boden, Wand oder Gerät berührt – rot, im Training goldgelb) in sechs Kategorien (Beine, Po & Hüfte, Brust & Arme, Rücken, Bauch, Kreislauf),
  dazu eine Leiste „Ausgewogenheit“, die sich füllt, wenn alle Bereiche im Plan sind, und ein Trainer-Check mit Tipps:
  - **47 ohne Geräte**, u. a. Kniebeuge, Liegestütze, Sit-up, Russian Twist, Klappmesser, Unterarmstütz, Bulgarische Kniebeuge, Burpee
  - **12 mit Kurzhanteln**, u. a. Bizeps-Curl, Schulterdrücken, Rudern, Bankdrücken am Boden, Goblet-Kniebeuge, Kreuzheben
  - **5 am Bodenbarren**: tiefe Liegestütze, L-Sitz, Dips, Pike-Liegestütz, Durchschub
  - **5 an der Klimmzugstange**: Klimmzug, Untergriff-Klimmzug, Australian Pull-up, Aushängen, hängendes Knieheben
- **Gerätefilter** in der Auswahl und unter „Übungen erklärt“ (alles, ohne Geräte, Kurzhanteln, Bodenbarren, Klimmzugstange). Vor jeder Übung mit Gerät steht in der Pause, was du brauchst.
- **Jede Übung in drei Stufen** (leicht / normal / schwer), z. B. Knie-Liegestütz, Stuhl-Kniebeuge, Step-Jack.
- **Erklärungen für Einsteiger**: Schritt-für-Schritt-Anleitung, wo man es spüren soll, Atmung, Fehler mit Korrektur, Vorsicht-Hinweise, worauf du achten solltest, typische Fehler und häufige Fragen
  („Darf die Ferse abheben?“, „Dürfen die Knie über die Zehen?“ …).
- Vorlagen, eigener Plan, Reihenfolge „Übung für Übung“ oder „Zirkel“, Sprachansage, Vibration,
  Bildschirm bleibt an (Wake Lock), Serien-Zähler. Alles wird nur lokal im Browser gespeichert.
- **Verlauf**: Jedes Training (auch abgebrochene) wird gespeichert, mit Wochen- und Gesamtstatistik und „Nochmal machen“.
- **Meine Workouts**: Pläne speichern und als „Daran arbeite ich“ markieren – die stehen dann oben.
- **Zurück-Taste sicher**: Sie pausiert das Training und führt zum Startbildschirm. Von dort geht es mit „Fortsetzen“ an derselben Stelle weiter, auch nach dem Schließen der App.
- **Laute Signale** (2–3 kHz, mit Kompressor) und getrennte Regler für Signal- und Stimme-Lautstärke.
- **Stoppuhr im Training**: Der Ring läuft mit der Zeit ab, die Farbe zeigt die Phase (Rot = Belastung, Blau = Pause).
- Läuft als installierbare App (PWA) und nach dem ersten Aufruf auch offline.

## Aufs Handy
Über GitHub Pages (oder einen beliebigen statischen Host) ausliefern, auf dem Handy öffnen und
„Zum Home-Bildschirm hinzufügen“ wählen. iPhone: Ist der Lautlos-Schalter an, bleiben die Töne stumm.

## Aufbau
- `index.html` – die komplette App (Stil, Übungsdaten, Logik)
- `fonts/` – Barlow und Barlow Condensed, selbst ausgeliefert (SIL Open Font License, siehe `fonts/OFL.txt`)
- `icons/`, `icon.svg`, `manifest.json` – App-Symbole und Installation
- `sw.js` – Offline-Cache. Die App startet aus dem Cache und lädt Änderungen im Hintergrund; eine neue Version ist
  ab dem nächsten Öffnen aktiv. Wer Dateien in `fonts/` oder `icons/` ändert, erhöht dort die Versionsnummer.

## Hinweis
Die App ersetzt keine ärztliche Beratung. Bei Schmerzen aufhören.
