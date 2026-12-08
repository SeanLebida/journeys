# Exodus sea crossing as its own journey stop

## What changed

- `content/stops.extra.json` / `content/journeys.extra.json`: new stop `journey-exodus-6` (`site-red-sea-crossing`, `legMode: sea`, order 1); later Exodus stops reordered 2-6.
- `content/sites.extra.json`: `site-red-sea-crossing` working pin moved to lat 29.92, lon 32.55 (gulf route vertex); lake GeoNames cite removed from coordinates; journey-pause sentence appended to coordinates disputes; Rephidim site disputes note al-Bad split-rock claim.
- `content/routes.extra.json` `route-journey-exodus`: six legs, split at [32.55, 29.92]; six `reconstructed-land` grades.
- `content/citations.extra.json`: `cit-scripture-exodus-14-21-28`, `cit-scripture-exodus-15-4`.
- `src/components/SiteExtras.tsx`: `ArtifactCard` shows `claimStatus` via `sourcing.claimStatus.*` like `SiteCandidates`.

## Why it mattered

The animated trace crossed the gulf between Goshen and Rephidim without a named stop, so playback skipped the miracle as a station. A dedicated stop keeps scripture, ETOPO grades, and rival pins on the site card while the working pin stays a trace aid, not a scholarly pick.

## Gotchas / pitfalls

- Stop id `journey-exodus-6` is intentional; existing `journey-exodus-1` through `-5` ids are unchanged.
- Leg endpoints must match stop site coordinates within `build-content.ts` scaled tolerance (`max(0.05, min(5, 0.25 * spanKm))` km).
- `cit-ot-exodus` is tertiary-popular; stops with `scriptureRefs` still need a `primary-scripture` citation id on the stop.

## Verification

- `npm run build:content`
- `npm run lint`
- `npm run typecheck`
- `npx vitest run tests/unit/exodus-candidates.test.ts tests/unit/content-integrity.test.ts`