# Website — Manuel Portfolio-Hub

Getrennt von MLL V10 (Spiel-Code bleibt in C:\MyLittleLand_V10 unangetastet).

## Struktur
- `index.html` — Hub: Hero + Projekt-Grid
- `projects/mll-v10.html` — Unterseite MLL V10
- `css/style.css` — Platzhalter-Theme (CSS-Variablen, leicht austauschbar)
- `js/main.js` — minimal, nur Jahr im Footer

## Stil-Status
Aktuell: funktionales Grundgerüst, KEIN finaler Look.
Finaler Wassermann-Feinschliff kommt via **Claude Design**, danach Rück-Import hier.

## Hosting-Plan
GitHub Pages (kostenlos). Noch offen: Repo anlegen + Push.

## Nächste Schritte
1. Content MLL V10 (Screenshots, Völker-Texte)
2. Farbschema/Look final (Claude Design) — Prompt: `design-prompts/01_hub_prompt.md`
3. ~~Git-Repo + Hosting~~ ✅ erledigt (`herrmkay-dev/website` → Netlify `aliquis.netlify.app`)
4. Phase 2: "Frag mich"-Bubble mit echter Funktion — Gemini-API via Netlify
   Function (Key kommt vom User, wird als Env-Var in Netlify hinterlegt, NIE
   im Code). Aktuell nur Platzhalter-UI im Design vorgesehen.
