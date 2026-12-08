# Five confirmed text-and-name finds (Shoshenq through Theodotos)

## What changed

- `content/artifacts.extra.json` — five artifacts: Shoshenq Bubastite portal, Ekron dedication, Samaria ivories, Temple Warning (Soreg), Theodotos synagogue inscription.
- `content/sites.extra.json` — new atlas pins `site-karnak`, `site-ekron`; reused `site-samaria-city` and `site-jerusalem`.
- `content/citations.extra.json` — primary-scripture cites, scholarly editions (Kitchen, Gitin et al., Crowfoot, Bickerman, Kloppenborg), museum/archaeological URLs, Josephus War 5.5.2, and OSM gazetteer ids for Karnak and Tel Miqne.

## Why it mattered

The atlas needed additional monarchy-through-Second-Temple and divine-name cards that name people, places, or wording Scripture also names, without touching Exodus, Sinai, Nuweiba, or the Hezekiah slice already on the branch.

## Gotchas / pitfalls

- Shoshenq card must not claim a readable Jerusalem on the damaged town list.
- Soleb (Giveon, VT 14) was left out: verified OSM pin ~20.44°N, 30.33°E lies south of atlas `WORLD_BBOX` south edge (22°N); adding it needs a bbox/basemap follow-up, not a guessed pin inside the box.
- Samaria ivories stay `confidence: medium` because the Ahab link is palace context, not an inscribed name.
- Theodotos is not Acts 6:9 Freedmen; cite Luke 4:16-17 (or Acts 15:21), not a synagogue-of-the-Freedmen identification.
- British Museum and Israel Museum URLs may return non-200 to automated fetchers; object ids were taken from collection pages described in museum catalogues.

## Verification

- Worktree: `/mnt/FastStorage/worktrees/journeys/worktree-hezekiah-finds`, branch `worktree-hezekiah-finds`.
- Commands: `npm run lint`, `npm run typecheck`, targeted unit tests, `npm run build:content`, full `npm test -- --silent`.
- `git diff` must not touch `journey-exodus`, `site-mount-sinai`, or `site-red-sea-crossing`.