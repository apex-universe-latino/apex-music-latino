# Mindset Caro — video generator (white / Blindaje Patrimonial theme)

Deterministic motion-graphics renderer that produces the site's 9:16 explainer
and case videos (+ hero loop and posters), matched to the live design system
(white, deep green #0E4A37, champagne #A9823C, Space Grotesk).

- `stage.html` — the renderer. `window.renderFrame(videoId, tSeconds)` draws one
  frame deterministically; `window.resizeStage(w,h)` sets canvas size.
- `capture.mjs` — Playwright frame-capture piped into ffmpeg (H.264, faststart)
  + webp posters. `node capture.mjs <ids|all>` (ids: blindaje,liquidez,paola,
  andres,camilo,hero). Writes into ../public/media/.
- `stills.mjs` — render a grid of preview stills (no encoding).
- `familia.mjs` — regenerate the mega-menu still frames/liquidez-familia.webp.
- `fonts/` — self-hosted Space Grotesk + Inter (for deterministic rendering).

After regenerating, run `npm run build` so the output is copied into the
committed deploy dir (repo-root public/mindset-caro/media/).

Content (scripts, cities, charts, timelines) was reconstructed 1:1 from the
original videos — personajes ilustrativos, nothing invented.
