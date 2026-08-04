# PROJECT BRIEFING — Aliquis Website

Zweck dieser Datei: kompletter Kontext für eine neue Chat-/Projekt-Session, damit
sofort weitergearbeitet werden kann, ohne alles neu zu erklären. Bei jedem
größeren Meilenstein aktualisieren.

## Was ist das

Portfolio- und Kontaktseite von "Aliquis" (Solo-Entwickler-Persona). Zwei Zwecke:
1. Eigene Projekte zeigen (aktuell: MyLittleLand V10 — God-Simulator/Civilization-
   Builder in Godot 4, separates Projekt in `C:\MyLittleLand_V10`, Spiel-Code bleibt
   dort unangetastet)
2. Professionelles Webdesign als Dienstleistung anbieten — die Seite selbst ist
   der Beweis der Design-Fähigkeiten (Lead-Generierung, "Webdesign anfragen"-CTA)

Sprache der Seite: Deutsch.

## Tech-Stack & Hosting

- Reines HTML/CSS/JS, kein Framework, kein Build-Step
- Lokales Projektverzeichnis: `C:\Website`
- Git-Repo: `https://github.com/herrmkay-dev/website.git`, Branch `main`
- Hosting: Netlify, Projekt-Name `aliquis`, Live-URL `https://aliquis.netlify.app`
- Deploy-Mechanik: Push auf `main` → Netlify deployt automatisch (an GitHub-Repo
  gekoppelt, kein manueller Deploy-Schritt nötig)
- Site-Sichtbarkeit: aktuell ggf. noch "Private" in Netlify (Team-Zugriff) —
  vor externem Teilen prüfen/auf "Public" stellen
- Eigene Domain (z.B. `aliquis.app`) bewusst zurückgestellt — erst wenn's "ernst"
  wird, aktuell Test-/Aufbauphase, Netlify-Subdomain reicht

## Verzeichnisstruktur

```
C:\Website
├── index.html                        ← LIVE, Claude-Design-Export (Bundled Page)
├── index_placeholder_backup.html     ← alte Grundgerüst-Version, Backup
├── css/style.css                     ← nur noch für Unterseiten relevant (Hub hat eigenes CSS inline im Bundle)
├── js/main.js                        ← nur noch für Unterseiten relevant
├── projects/mll-v10.html             ← NOCH Platzhalter-Stil, muss ans Hub-Design angepasst werden
├── design-prompts/
│   ├── 01_hub_prompt.md              ← finaler Prompt, der zum aktuellen Hub-Design führte
│   └── exports/hub/aliquis_v1.html   ← Roh-Export aus Claude Design (== aktuelle index.html)
└── README.md
```

## Design-Workflow (WICHTIG für neue Sessions)

Design-Entscheidungen werden NICHT hier im Code getroffen, sondern extern über
**Claude Design** (claude.ai/design):
1. Dichten Single-Paragraph-Prompt in `design-prompts/NN_name_prompt.md` schreiben
   (Ziel + Layout + Stil-Specs in einem Rutsch, keine vage Iteration)
2. Prompt 1:1 in Claude Design einwerfen, Ergebnis dort verfeinern
3. Fertigen Export ("Bundled Page", self-contained HTML) nach
   `design-prompts/exports/<seite>/` legen
4. Export übernimmt komplett die jeweilige HTML-Datei im Live-Projekt (z.B. wurde
   `exports/hub/aliquis_v1.html` zu `index.html`)
5. Folgeseiten (z.B. `projects/mll-v10.html`) bekommen eigene Prompts, die sich
   am Hub-Stil orientieren ("Orientier dich am Stil von hub.html, aber ändere die
   Datei nicht")

## Visuelle Identität (verbindlich für alle weiteren Seiten)

- Konzept: Wassermann/Aquarius-Thema, Atlantis-Wiedergeburt als durchgehendes
  Narrativ
- Farbwelt: helles, klares Türkis/Aquamarin (Flächenfarbe) + Silber (NUR Linien/
  Ornamente/Akzente, nie Fließtext) + dunkles Tinten-Petrol für Text (Lesbarkeit)
- Szenen-Bogen beim Scrollen: Oberfläche → Abtauchen → Ruinen (Projekte) →
  Herzkammer (Über mich/Webdesign-Angebot) → Auftauchen → Ruhe (Footer)
- Interaktions-Details: schwebende Blasen als Navigation, Tiefenmesser beim
  Scrollen, Custom-Cursor (Tropfen/Dreizack), Blasen reagieren auf Maus und
  zerplatzen bei Klick zu einem kleinen Fisch/Hai, dezentes verstecktes
  Wassermann-Sternbild als Easter Egg
- Leitprinzip: strukturell/technisch aufwendig, aber für den Besucher völlig
  mühelos und intuitiv zu bedienen — elegant statt überladen, Zurückhaltung
  zwischen den Effekt-Momenten
- Tonalität: editorial, ruhig, hochwertig
- "Frag mich"-Button: aktuell nur Platzhalter-UI (keine echte Funktion)

## Phase 2 (noch nicht umgesetzt)

- "Frag mich"-Button mit echter Logik: Gemini-API via Netlify Function (API-Key
  kommt vom User, wird als Environment-Variable in Netlify hinterlegt, NIEMALS
  im Code/Frontend)
- Eigene Domain, sobald "ernst"

## Aktueller Stand (zuletzt aktualisiert: Session vom 03.08.2026)

- ✅ GitHub-Repo + Netlify-Hosting eingerichtet, läuft 24/7 kostenlos
- ✅ Finaler Hub-Entwurf von Claude Design übernommen und live
- ⏳ `projects/mll-v10.html` noch im alten Platzhalter-Look, nicht ans neue
  Hub-Design angepasst
- ⏳ Projekt-Karten-Verlinkung im Hub noch nicht geprüft (zeigt sie schon korrekt
  auf `projects/mll-v10.html`?)
- ✅ Kontakt-Adresse vereinheitlicht: office.aliquis@gmail.com (Footer, Impressum,
  beide "Webdesign anfragen"-CTAs). CTAs sind Übergangslösung (mailto), echte
  Kontaktformular-Seite noch zu bauen — danach CTA-Ziel umstellen.
- ⏳ Footer-Link "Seiten → Webdesign" und "MyLittleLand V10" zeigen auf nicht
  existierende .dc.html-Dateien (Webdesign.dc.html, MyLittleLand.dc.html) —
  prüfen/fixen, sobald die jeweiligen Seiten existieren
- ⏳ Echte Inhalte/Screenshots für MLL V10 fehlen noch (Platzhalter-Texte aktuell)
- ⏳ Netlify-Sichtbarkeit (Private/Public) nicht final geprüft
- Geplant: weitere Bilder/Content-Ergänzungen, laufende kleinere Anpassungen

## Arbeitsweise / Präferenzen

- Kurz, präzise, Punkte statt Fließtext
- Bei Design-Änderungen: neuen Prompt schreiben statt direkt Code zu basteln,
  wenn's um visuelle/strukturelle Änderungen geht (Claude-Design-Workflow
  einhalten). Kleine Text-/Inhalts-Änderungen direkt im Code sind ok.
- Vor größeren Schritten (Deploy, Datei-Ersetzung) kurz bestätigen lassen
- Dateizugriff läuft über Desktop Commander direkt auf `C:\Website`
