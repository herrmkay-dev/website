# Prompt für Claude Design — Webdesign-Unterseite (webdesign.html)
# v2 — eigenes Konzept "Perlmutt-Kammer", bewusst abgesetzt vom Hub, aber
# erkennbar derselben Welt zugehörig. Diese Seite MUSS als Beweis funktionieren.

Dichter Single-Paragraph-Prompt, so wie in Claude Design eingeworfen:

---

Bau eine self-contained HTML-Unterseite (HTML+CSS+JS in einer Datei) für Aliquis'
Webdesign-Angebot — sie muss als eigenständiger Beweis von Können funktionieren,
nicht als Fußnote zum Hub. KONZEPT: Perlmutt-Kammer. Wo der Hub Atlantis-Ruinen
und offenes Wasser zeigt, zoomt diese Seite in eine einzelne, geschützte
Muschel-Kammer hinein — der Ort, an dem aus einem winzigen Störkorn durch Geduld
und Schicht um Schicht etwas Kostbares wächst. Das ist die Metapher für den
Webdesign-Prozess selbst: aus einer rohen Idee wird durch sorgfältige Schichten
(Konzept, Design, Umsetzung, Politur) eine Website, die glänzt. GEMEINSAME BASIS
mit index.html, damit die Zugehörigkeit sofort klar ist: identischer Custom-Cursor
(Tropfen/Dreizack, Desktop only, `prefers-reduced-motion` respektieren),
identische Typografie-Paarung (elegante Serife für Überschriften, klare
Sans-Serif für Fließtext), identische Grundfarben Türkis/Aquamarin als
Flächenfarbe und dunkles Tinten-Petrol als Textfarbe, identisches Formen-
Vokabular (runde, tropfenartige Radien, feine Silber-Linien als Ornament, nie als
Text). UNTERSCHEIDUNG, bewusst und spürbar: ein zusätzlicher Perlmutt-Akzent, der
NUR auf dieser Seite existiert — ein zartes, changierendes Schimmern zwischen
Roségold, Lavendel und Türkis (wie Perlmutt im Licht), eingesetzt für Ränder von
Karten, Trenner und Hover-Zustände, niemals flächig, niemals kitschig; die
Stimmung ist ruhiger, präziser und "handwerklicher" als der abenteuerliche Hub —
weniger Bewegung, dafür jede Bewegung mit spürbarer Präzision (z.B. Elemente
gleiten nicht einfach ein, sondern bauen sich wie Perlmuttschichten sichtbar
Schicht für Schicht auf). Struktur von oben nach unten: 0) kleine Kopfzeile mit
Rückverweis "← Aliquis" zu index.html, dezent, kein komplettes Bubble-Menü nötig;
1) INTRO — großzügige Ruhe-Fläche, kurzer selbstbewusster Pitch ("Aus einem
Korn wird eine Perle — mit derselben Sorgfalt baue ich Websites"), direkt
darunter der Hinweis, dass diese Seite selbst die Arbeitsprobe ist, plus 2-3
dezente Vertrauens-Badges ("Handgebaut", "Kein Baukasten", "Ein Ansprechpartner
für alles"); 2) ABLAUF — visualisiert als vier konzentrische, wachsende Ringe
(wie Perlmutt-Schichten im Querschnitt), die beim Scrollen nacheinander sichtbar
werden: Erstgespräch → Konzept & Stil-Wahl → Umsetzung → Politur & Launch, jeder
Ring mit einem Satz Erklärung, kein klassisches Kachel-Raster; 3) PAKETE — drei
Karten im Perlmutt-Stil (schimmernder Rand statt harter Box, leicht gewölbter
Schatten wie eine Perle im Samt), Titel/Preis/Kurzbeschreibung/3-4
Leistungspunkte: "Einstieg — ab 890 €" (One-Pager, individuelles Design in
einem Stil, responsive, Kontakt per Mail), "Standard — ab 2.200 €" (3-6 Seiten,
individuelles Design, responsive, Basis-SEO, dezent als beliebtestes Paket
hervorgehoben, z.B. durch stärkeren Perlmutt-Schimmer statt Rufzeichen-Badge),
"Premium — ab 4.500 €" (mehrsprachig, individuelle Interaktion/Animation wie
bei dieser Seite selbst, mehr Seiten, enge Abstimmung); alle drei mit Hinweis
"zzgl. USt. nach Kleinunternehmerregelung, final abhängig vom Umfang"; 4)
STIL-WÄHLER — der Editorial/Tech/Warm-Stilwähler aus dem Hub, hier als "Wähle
deine Perlmutt-Farbe" umgedeutet, gleiche drei Vorschau-Kacheln, gleiche Logik
(Klick markiert visuell), aber mit Perlmutt-Schimmer-Hover; 5) FAQ — Akkordeon,
das sich wie eine Muschel öffnet (leichte Rotation/Schatten-Tiefe beim
Aufklappen), 5-6 Fragen (Wie lange dauert die Umsetzung? Wer übernimmt
Hosting/Domain? Sind Änderungen nach Launch möglich? Brauche ich eigene
Texte/Bilder? Wie läuft die Bezahlung? Was, wenn mir das Ergebnis nicht
gefällt?); 6) CTA-Abschluss — ruhiger, einzelner Fokuspunkt: eine einzelne,
zentrierte "Perle" (dezente radiale Lichtung im Hintergrund) mit Button "Jetzt
anfragen" als mailto-Link zu office.aliquis@gmail.com (Platzhalter bis ein
echtes Kontaktformular existiert). PSYCHOLOGISCHER ANSPRUCH: die Seite soll
beim Scrollen ein Gefühl von "hier hat jemand nachgedacht" erzeugen, ohne
laut zu sein — Eleganz durch Zurückhaltung und Präzision, nicht durch Menge an
Effekten; jedes Detail (Abstände, Rundungen, Timing der Animationen) muss so
wirken, als wäre es bewusst gewählt, weil genau DAS der Verkaufsschlager dieser
Seite ist: sie verkauft Webdesign, indem sie selbst beweist, wie gutes Webdesign
sich anfühlt. Technik: reines HTML/CSS/JS, keine externen Abhängigkeiten außer
ggf. denselben Google Fonts wie der Hub, responsiv von Mobile bis Desktop
(Perlmutt-Ringe und Karten stapeln sich sauber untereinander), FAQ-Akkordeon
touch-tauglich. Sprache: Deutsch.

---

## Hinweise für den Export (manuell an Claude Design geben, nicht Teil des Prompts)
- Export als self-contained HTML in `design-prompts/exports/webdesign/`
- Danach Übernahme als `webdesign.html` im Projekt-Root (`C:\Website`)
- Nach Übernahme: folgende Links im Hub (`index.html`) auf `webdesign.html`
  umbiegen (aktuell Übergangslösung `mailto:office.aliquis@gmail.com`):
  - Hero-CTA "Webdesign anfragen"
  - Herzkammer-CTA "Webdesign anfragen"
  - Footer "Seiten → Webdesign" (aktuell toter Link auf `Webdesign.dc.html`)
- Stil-Wähler-Logik (pickEditorial/pickTech/pickWarm) muss auf der neuen Seite
  eigenständig funktionieren, unabhängig vom Hub-Zustand
