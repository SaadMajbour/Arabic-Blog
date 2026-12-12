# المِداد — ملحق صحفي

Static Astro site publishing four pieces by سعد الدين مجعور (two dossiers: youth basketball, digital payments).

```
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
```

- Sources: `source/*.docx`. Regenerate Markdown with `npm run convert` (needs pandoc; set `PANDOC=/path/to/pandoc` if it is not on PATH).
- Integrity check: `npm run build && npm run verify:text` — compares every rendered word against the original .docx.
- Screenshots: `npm run preview` then `node scripts/screenshots.mjs`.
- Course / professor / date fields: `src/site.config.ts` (empty = hidden).
- Deploy: see `DEPLOY.md`.
