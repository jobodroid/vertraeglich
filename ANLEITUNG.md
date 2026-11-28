# Verträglich? – Installation als Handy-App

„Verträglich?“ ist eine Web-App (PWA). Sie braucht keinen App-Store. Man öffnet einen Link im Handy-Browser, fügt die App zum Home-Bildschirm hinzu, und sie läuft danach wie eine normale App, auch offline.

**Datenschutz:** Alle Einträge bleiben im Browser auf dem jeweiligen Gerät. Es gibt keinen Server, keine Anmeldung, kein Tracking und keine externen Schriften. Die App lädt nichts von fremden Servern nach.

## 1. Einmalig online stellen (z. B. GitHub Pages, kostenlos)

Für Installation und Offline-Betrieb braucht die App eine HTTPS-Adresse. Den ganzen Ordner auf einen Webspace legen, zum Beispiel so:

1. Auf github.com ein neues **öffentliches** Repository anlegen, z. B. `vertraeglich`. Die App enthält keine persönlichen Daten.
2. „Add file → Upload files“ wählen und **den Inhalt dieses Ordners** hochladen: `index.html`, `manifest.webmanifest`, `sw.js` und den Ordner `icons`. Am einfachsten alles zusammen ins Fenster ziehen, damit der Ordner `icons` mitkommt. Dann „Commit changes“.
3. Unter „Settings → Pages“ bei „Build and deployment“ die Quelle „Deploy from a branch“ einstellen, Branch `main` und Ordner `/ (root)` wählen, dann „Save“.
4. Nach etwa einer Minute ist die App unter `https://<dein-name>.github.io/vertraeglich/` erreichbar.

Jeder andere Webspace mit HTTPS funktioniert genauso (Ordnerinhalt hochladen, fertig).

## 2. Link verschicken und installieren

Den Link per Messenger oder E-Mail verschicken. Auf dem Handy:

- **iPhone / iPad (Safari):**
  1. Link in Safari öffnen.
  2. Auf **•••** neben der Adressleiste tippen, dann **Teilen**. (Ist in Safari die Tab-Leiste „Unten“ oder „Oben“ eingestellt, direkt das Teilen-Symbol antippen.)
  3. **„Zum Home-Bildschirm“** wählen. Fehlt der Eintrag: ganz nach unten scrollen → „Aktionen bearbeiten“ → „Zum Home-Bildschirm“ hinzufügen.
  4. **„Als Web-App öffnen“** eingeschaltet lassen (gibt es ab iOS 26) → **„Hinzufügen“**.
  5. Ab jetzt **nur noch über das neue Symbol** öffnen. Safari und die installierte App haben getrennte Speicher: Was in Safari eingetragen wurde, erscheint in der App nicht.
- **Android (Chrome):** Link öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.
- **Computer (Chrome/Edge):** Installations-Symbol in der Adressleiste, oder die Seite einfach im Browser nutzen.

## 3. Gut zu wissen

- **Erinnerungen:** Unter „Mehr → Erinnerungen“ lassen sich tägliche Kalendertermine (.ics) erzeugen. Die App selbst kann im Hintergrund nicht klingeln.
- **Sicherung und Gerätewechsel:** Die Einträge liegen nur in der App auf diesem Gerät. Unter „Mehr → Daten“ ab und zu eine Sicherung (JSON) exportieren, auf jeden Fall vor dem Löschen des App-Symbols oder einem Handywechsel. Auf dem neuen Gerät lässt sie sich importieren oder zusammenführen.
- **Arztbesuch:** „Bericht für Arztbesuch“ erzeugt eine druckbare Übersicht mit Tagebuch und Auswertung.
- **Updates:** Wird `index.html` auf dem Webspace ersetzt, holt sich die App die neue Version beim nächsten Öffnen mit Internet. Die Einträge bleiben erhalten.
- **Ohne Webspace:** `index.html` lässt sich am Computer auch direkt im Browser öffnen (Doppelklick). Am Handy funktioniert das Öffnen einer lokalen Datei je nach Browser nicht zuverlässig, deshalb dort den Weg über den Link nutzen.

## Wichtig

Die App ist ein Tagebuch mit statistischer Auswertung und kein Medizinprodukt. Sie liefert Hinweise und keine Diagnosen. Allergien, Zöliakie und Warnzeichen (z. B. Blut im Stuhl, Gewichtsverlust, nächtliche Beschwerden) gehören in ärztliche Hände. Im Notfall (Atemnot, Schwellungen im Mund oder Rachen, Kreislaufprobleme) sofort 112 anrufen.
