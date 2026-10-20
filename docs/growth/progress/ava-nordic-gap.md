# ava-nordic-gap progress (de, da, sv, nb gaps on AussieCamps, then KiwiCamping)

Lane: ava-nordic-gap (Ava account). Branches `i18n/a-nordic-gap` (aussiecamps-web) and `i18n/k-nordic-gap` (kiwicamping-web).
Worktrees `~/.t3/worktrees/aussiecamps-web/ava-nordic-gap` and `~/.t3/worktrees/kiwicamping-web/ava-nordic-gap`.
Working files (not in git): `/tmp/ava-ng` (BRIEF.md, REVIEW.md, mkbatch.py, qa.py, ap.sh, gaps.py; per-site dirs a/ and k/ with batches, out, rev).
Gap finder: `python3 /tmp/ava-ng/gaps.py <worktree> <out.json>` (structural comparison with en.json, same rules as `isArticleComplete`).
Packets: `translation-engine packet --config docs/translation.config.json --locale <code> --output /tmp/ava-ng/<a|k>-todo-<code>.json`.

## Gaps at start (2026-10-21)
- AussieCamps: de 5, da 5, sv 5 (the same five listicles: best-caravan-rv-apps, best-apps-working-holiday, best-weather-apps-camping, best-money-saving-travel-apps, hipcamp-alternatives), nb 19 (those five + 14 guides: 8 road-trip loops, packing list, first campervan trip, fuel planning, responsible camping, choosing campsite, widgets guide).
- KiwiCamping: de 41, da 27, sv 25, nb 23 guides.
- Search Console has no impressions for any AussieCamps gap guide. KiwiCamping de: east-cape-road-trip (1,064), rakiura (300), northland-cape-reinga (222), arthurs-pass (183), taranaki (170), coromandel-rotorua (143), picton-kaikoura (140), wanaka-haast (133), banks-peninsula (102), bay-of-islands (75), christchurch-tekapo (70); sv rakiura (75).

## Plan
1. AussieCamps listicles in publish order for de, da, sv (batch per locale), then nb (14 guides + listicles).
2. KiwiCamping: de (GSC order first), then da, sv, nb; listicles in publish order inside each.

## Done
- AussieCamps COMPLETE: all gap guides applied, native-reviewed (opus), stamped; de, da, sv, nb are each 80/80 guides.
  - listicles (5 guides) in de ad00174, sv 23901c8, da 64c3a59, nb 8b501bf
  - nb: 8 road-trip loops (c2e65ca), 6 how-to/camping guides (6438a39)

## Next
- KiwiCamping (worktree kiwicamping-web/ava-nordic-gap): batches de b1..b7, da b1..b5, sv b1..b5, nb b1..b5 are cut in /tmp/ava-ng/k/batches (GSC order, then listicles by publish date, then the rest). Drafting de b1, b2 first.

## Blockers / notes
- none
