# Prompt für Claude Design — Hub-Seite (index.html)
# v2 — durchdacht: klarer Szenen-Bogen, Lesbarkeit, Zurückhaltung, Performance, Mobile

Dichter Single-Paragraph-Prompt, so wie in Claude Design eingeworfen:

---

Bau eine self-contained, innovative HTML-Landingpage (HTML+CSS+JS in einer Datei)
für Aliquis — Solo-Entwickler eigener Spiele/Projekte UND Webdesigner, der Websites
für andere gestaltet. LEITPRINZIP für die gesamte Umsetzung: strukturell und
technisch aufwendig, hochwertig und modern gebaut, aber für den Besucher völlig
mühelos und intuitiv zu bedienen — Komplexität steckt in der Umsetzung, nicht in
der Bedienung; jede Interaktion muss sich selbsterklärend, leicht und elegant
anfühlen, nie verwirrend oder überfordernd. Die Seite selbst ist die beste Referenz: sie muss beweisen,
was Aliquis als Designer leisten kann, ohne dabei überladen zu wirken — WENIGER,
aber mit Präzision gesetzte Effekt-Momente statt durchgehender Reizüberflutung,
mit ruhigen Wasser-Weißraum-Passagen zwischen den Highlights. Gesamtkonzept: ein
klarer Szenen-Bogen entlang des Scrollens, der Atlantis-Wiedergeburt erzählt —
1) OBERFLÄCHE: Hero mit Name/Claim, Sonnenlicht auf Wasser, 2) ABTAUCHEN: Übergang
in die Tiefe, Lichtstrahlen werden schwächer, erste Ruinen-Silhouetten tauchen auf,
3) RUINEN (Projekte-Sektion): Grid aus "Muschel"-Karten, die sich bei Hover öffnen
(leichtes Anheben + Lichtschimmer) — eine Karte "MyLittleLand V10", eine leere
"Nächstes Projekt"-Karte, 4) HERZKAMMER (Wer ich bin + Webdesign-Angebot): kurzer
selbstbewusster Pitch-Text, dass Aliquis auch Websites wie diese für andere baut,
darunter ein "Stil-Baukasten"-Showcase mit 3 Mini-Vorschau-Kacheln (verspielt/bunt,
klar/minimalistisch, elegant/dunkel) als Bandbreite-Beweis, gerahmt als
"verschiedene Strömungen", plus sichtbarer aber nicht aufdringlicher CTA-Button
"Webdesign anfragen" (vorerst mailto-Link), 5) AUFTAUCHEN: Licht wird wieder heller,
Aufwärtsbewegung, 6) RUHE (Footer): Wellenlinie kommt zur Ruhe, kleine Signatur
"Design & Code: Aliquis". Farbwelt: helles, klares Türkis/Aquamarin (#2FD8C9-artig)
als Flächenfarbe, Silber (#C8D6DB-artig) NUR für Linien/Ornamente/Akzente — Fließtext
und Überschriften in einem dunklen Tinten-Petrol (gute Lesbarkeit, ausreichend
Kontrast auf hellem Grund, niemals silberner oder hellgrauer Text). Beim ersten
Laden: kurze Intro-Animation, die Seite "taucht aus dem Wasser auf" (max. 1-2
Sekunden). Navigation: schwebende Glas-/Wasserblasen als Menüpunkte (Desktop),
klappen auf schmalen Bildschirmen zu einem einfachen, klar bedienbaren Menü
zusammen. Spielerisches UI-Element: ein "Tiefenmesser" am Bildschirmrand, der beim
Scrollen die aktuelle Tauchtiefe zeigt (auf Mobile ausgeblendet oder stark
vereinfacht). Cursor: eigener Custom-Cursor in Wassertropfen-/Dreizack-Form
(Desktop only). Interaktion: frei schwebende Wasserblasen reagieren auf
Mausbewegung, lösen bei Klick einen echten Ripple-Effekt aus (Wasserringe, die sich
ausbreiten und verblassen) UND zerplatzen dabei — aus der zerplatzten Blase
schlüpft kurz eine winzige Fisch-Silhouette (z.B. kleiner Hai oder Schwarmfisch,
zufällig variiert), die kurz sichtbar wegschwimmt und dann verblasst, als
überraschender Belohnungs-Moment beim Klicken. Anzahl der Blasen/Partikel bewusst limitiert (Ruhe vor
Reizüberflutung), alle Animationen respektieren `prefers-reduced-motion` und
fallen dann auf ruhige, statische Varianten zurück. Silberne, verzierte Ornament-
Linien im Stil versunkener Atlantis-Architektur (Säulen-Andeutungen, Spiralmuster,
feine Gravur-Linien) rahmen Sektionsübergänge, sparsam eingesetzt statt flächig.
Dezentes Easter Egg: ein kaum sichtbares Wassermann-Sternbild-Muster irgendwo
einbauen (z.B. im Übergang Abtauchen→Ruinen). Custom-Scrollbar im Wasser-Look.
Zusätzlich ein kleiner, dezenter "Frag mich"-Blasen-Button am Bildschirmrand,
öffnet aktuell nur eine simple Chat-Bubble-Optik als Platzhalter-UI (Funktion
kommt später per Netlify Function) — jetzt rein visuell, keine echte Logik.
Typografie: elegante, klare Serife für Überschriften (Antike/Atlantis-Anmutung,
nicht angestaubt) + moderne, sehr gut lesbare Sans-Serif für Fließtext, klare
Größen-Hierarchie zwischen den Szenen. Formen: runde, tropfenartige/blasenartige
Radien statt scharfer Ecken, konsistentes Abstands-Raster über alle Sektionen.
Technik: reines HTML/CSS/JS, keine externen Abhängigkeiten außer ggf. Google
Fonts, Animationen bevorzugt per CSS statt schwerem JS, Partikelzahl/Parallax-
Tiefe auf schmalen Bildschirmen reduziert (Performance), responsiv von Mobile bis
Desktop durchdacht, nicht nur Desktop-first mit Mobile-Nachgedanke. Icons/
Ornamente selbst gestalten (kein Bild-Platzhalter nötig, alles per CSS/SVG).
Sprache: Deutsch.

---

## Hinweise für den Export (manuell an Claude Design geben, nicht Teil des Prompts)
- Export als self-contained HTML in `design-prompts/exports/hub/`
- Danach Übernahme der Farbwerte/Maße/Radien 1:1 in `C:\Website\css\style.css`
  und `index.html`

## Nächste Prompts (Folge-Targets)
- `02_projekt_mll-v10.md` — orientiert sich an diesem Hub-Stil (gleiche Formel wie
  im MLL-Claude-Design-Workflow: "Orientier dich am Stil von hub.html, aber
  ändere die Datei nicht")
