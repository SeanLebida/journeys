# Hezekiah journey and first text-finds slice

## What changed

- `content/journeys.extra.json` — `journey-hezekiah` (Lachish → Jerusalem).
- `content/stops.extra.json` — `stop-hezekiah-0`, `stop-hezekiah-1` on `site-lachish` and `site-jerusalem`.
- `content/routes.extra.json` — `route-journey-hezekiah` with one `reconstructed-land` leg.
- `content/sites.extra.json` — `site-deir-alla`, `site-elephantine`, `site-qumran`, `site-serabit-el-khadim`.
- `content/artifacts.extra.json` — Ketef Hinnom, Deir 'Alla, Belshazzar cylinder, Elephantine papyri, 1QIsaa, Serabit Proto-Sinaitic.
- `content/citations.extra.json` — scripture, scholarly, museum, DEAPS, and OSM gazetteer ids for the above.

## Why it mattered

The atlas needed a monarchy-era journey for Sennacherib's 701 BC campaign that reuses existing Lachish and Jerusalem sites so Hezekiah-era finds already on those sites appear on the stops, plus atlas-only pins for disputed-but-verified text finds without touching Exodus or Sinai candidates.

## Gotchas / pitfalls

- Libnah omitted: no verified `site-libnah` on `origin/development`.
- Ketef Hinnom stays on `site-jerusalem`, not a separate tomb pin.
- Serabit and Elephantine are atlas sites only. They are not stops on the Exodus or the return.
- The Lachish ostraca are Nebuchadnezzar's siege, about 589 BC. The Hezekiah journey must not list them as finds from 701 BC. They still appear on the Lachish stop because that is their site, and the stop text says they are the later siege.
- British Museum collection URLs may block automated HEAD requests; object id `W_K-1689` matches the research note for BM 91125.

## Verification

- Worktree: `/mnt/FastStorage/worktrees/journeys/worktree-hezekiah-finds`, branch `worktree-hezekiah-finds`.
- Commands: `npm ci`, `npm run lint`, `npm run typecheck`, `npm test -- --silent`, `npm run build`.
- `git diff` on Exodus/Sinai content files expected empty.