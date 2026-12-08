# Exodus trace gulf crossing and seafloor grades

## What changed

- `scripts/compute-red-sea-transects.mjs`: grade percent uses `(abs(dz) / (dist_km * 1000)) * 100`; steepest cell-to-cell along shore-touching steps; walkable band no longer overridden by depth over 50 m.
- `docs/research/2026-12-08-red-sea-crossing-grades.md` and transect CSV recomputed from `/tmp/etopo_redsea.csv`.
- `content/sites.extra.json`: corrected ETOPO seafloor paragraphs on crossing candidates; `site-rephidim-wadi-feiran` and `site-al-bad-saudi-split-rock-claim`; shortened Kadesh Meribah disputes.
- `content/routes.extra.json` `route-journey-exodus`: leg 0 crosses the northern Gulf of Suez on low ground (not the Gebel Ataqa ridge); `legGrades` all `reconstructed-land`; split at Rephidim (Wadi Feiran).
- `content/stops.extra.json` / `content/journeys.extra.json`: Rephidim stop between Goshen and Sinai.
- `content/citations.extra.json`: `cit-scripture-exodus-17-1-7`, OpenStreetMap gazetteer cites for Feiran and al-Bad.

## Why it mattered

The grade script treated kilometer spans as meters, producing nonsense slopes (60%, 845%, 999%) that wrongly marked shallow lakes as unwalkable. The animated route climbed a 400 m ridge instead of the gulf shore. Exodus 17 at Rephidim and Numbers 20 at Kadesh needed separate map anchors without endorsing the Saudi split-rock pin.

## Gotchas / pitfalls

- ETOPO 60 arc-second shore steps can dominate steepest cell-to-cell on short crossings; depth and walkable band are still separate judgments.
- Strait of Tiran and Head of Aqaba need channel/width prose, not only the pin diagonal or long-axis transect.
- Journey routes must have `stops.length - 1` legs; new Rephidim stop splits the Goshen-to-Sinai polyline at the site coordinate.

## Verification

- `npm run build:content`
- `npm run lint`
- `npm run typecheck`
- `npx vitest run tests/unit/exodus-candidates.test.ts tests/unit/content-integrity.test.ts`

See also `docs/research/2026-12-08-red-sea-crossing-grades.md`.