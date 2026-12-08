# Learnings

This folder is the **single source of truth** for meaningful changes in this repository. It is an append-only, immutable log written for future engineers (human and AI). Read it before planning non-trivial work; write to it after non-trivial work.

## When to add an entry

Add an entry for any change with lasting consequences: new features, refactors, bug fixes with non-obvious root causes, dependency or infra changes, spec-kit implementations, or anything where the "why" would be hard to reconstruct from the diff alone.

Skip purely cosmetic edits (typos, formatting, comment-only tweaks).

## File naming

```
learnings/YYYY-MM-DD-short-kebab-slug.md
```

Append `-HHMM` only when multiple entries land on the same date:

```
learnings/2026-05-18-1430-auth-refactor.md
learnings/2026-05-18-1715-rate-limit-fix.md
```

## Required sections

Every entry must contain these four sections, in this order:

```markdown
# <Title>

## What changed
- Files touched and a short summary of the edits.

## Why it mattered
- Decision rationale, constraints, alternatives considered.

## Gotchas / pitfalls
- Non-obvious things discovered during the work that would help the next engineer.

## Verification
- How the change was validated: tests run, manual checks, exact commands used.
```

## Rules

- **Immutable history.** Never rewrite past entries to reflect later changes. If a prior decision is reversed, add a new dated entry that references the old one (e.g., "Supersedes `2026-05-18-auth-refactor.md`").
- **One entry per logical change**, not one per commit. A multi-commit refactor gets a single entry.
- **Link to spec-kit artifacts.** If the change came from a spec-kit flow (`/specify` → `/plan` → `/tasks` → `/implement`), link back to the relevant files under `specs/` and note any deviations from the plan plus the reason.
- **Concrete over abstract.** Cite file paths, function names, commit SHAs, and command output. Avoid vague summaries.

## Template

Copy this skeleton to start a new entry:

```markdown
# <one-line title>

## What changed
-

## Why it mattered
-

## Gotchas / pitfalls
-

## Verification
-
```

## Index

- [2026-11-20-1643-promote-production-to-main](2026-11-20-1643-promote-production-to-main.md) — Merge main's history into the production line so main can catch up without dropping its own commits.
- [2026-11-20-1634-promote-development-to-production](2026-11-20-1634-promote-development-to-production.md) — Merge production's history into the development line and make Play and TestFlight builds manual from production.
- [2026-11-20-commercial-license-and-cla](2026-11-20-commercial-license-and-cla.md) — Commercial license contact, individual CLA, and a pull request checkbox. Supersedes the contribution terms in the split-license entry.
- [2026-11-20-split-license](2026-11-20-split-license.md) — AGPL-3.0-only for code, CC BY-SA 4.0 for journey content, brand assets reserved.
- [2026-11-16-stale-chunk-reload](2026-11-16-stale-chunk-reload.md) — Reload once when a cached web shell points at a JS chunk removed by a later deploy.
- [2026-11-16-0918-asc-listing-urls](2026-11-16-0918-asc-listing-urls.md) — Manual workflow to set App Store privacy, marketing, and support URLs on journeys.authentic.how.
- [2026-11-16-user-facing-store-notes](2026-11-16-user-facing-store-notes.md) — Play/TestFlight notes come from a user-facing `### Store notes` changelog subsection.
- [2026-11-14-bible-web-origin](2026-11-14-bible-web-origin.md) — Allow https://journeys.authentic.how on the Bible proxy CORS list.
- [2026-11-14-web-app-cloudflare](2026-11-14-web-app-cloudflare.md) — Serve the Vite `/app/` build at journeys.authentic.how/app via Workers static assets.
- [2026-11-14-youversion-offline-typecheck](2026-11-14-youversion-offline-typecheck.md) — Re-read navigator.onLine so a second offline check still typechecks.
- [2026-11-14-trace-skip-camera](2026-11-14-trace-skip-camera.md) — Skip cancels the leg jumpTo; sheet setPadding aborts the arrival easeTo.
- [2026-11-13 YouVersion cache](2026-11-13-youversion-cache.md)
- [2026-12-08-1645-exodus-crossing-stop](2026-12-08-1645-exodus-crossing-stop.md) — Yam Suph crossing is journey stop `journey-exodus-6`; gulf working pin at 29.92 N, 32.55 E; route split and artifact claim labels.
- [2026-12-08-exodus-red-sea-grades](2026-12-08-exodus-red-sea-grades.md) — Exodus working trace crosses the northern Gulf of Suez; ETOPO 2022 grades on crossing cards; disputed Nuweiba artifacts.
- [2026-12-08-1805-hezekiah-text-finds](2026-12-08-1805-hezekiah-text-finds.md) — Hezekiah 701 journey on reused Lachish/Jerusalem sites; five text finds plus Serabit atlas site.
- [2026-12-08-1810-confirmed-finds](2026-12-08-1810-confirmed-finds.md) — Shoshenq, Ekron, Samaria ivories, Temple Warning, and Theodotos cards; Soleb deferred (outside WORLD_BBOX).
