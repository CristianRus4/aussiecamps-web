# Weak pages: merged and hidden (28 December 2026)

Why: Google's December 2026 spam and core updates target large numbers of pages that add little for
readers. The site owner asked for the guides and translations that aren't good enough to be improved, merged
or hidden. Numbers are Search Console clicks and impressions, 27 September to 26 December 2026.

## Merged guides

These repeated the same few points as the guide they now lead to. The part each one had of its own was
moved into that guide, in English and all 28 languages.

| Old guide | Now goes to | English clicks / impressions | Translations clicks / impressions |
|---|---|---|---|
| wikicamps-login-account | wikicamps-not-working | 1 / 21 | 1 / 25 |
| does-wikicamps-work-offline | wikicamps-not-working | 2 / 106 | 1 / 53 |
| free-camps-missing-wikicamps | wikicamps-not-working | 2 / 119 | 0 / 39 |
| moving-from-wikicamps | wikicamps-vs-aussiecamps | 1 / 23 | 0 / 24 |
| wikicamps-trip-planner-alternative | wikicamps-vs-aussiecamps | 0 / 9 | 0 / 45 |
| driving-in-australia-overseas-licence | overseas-driver-licence-australia-state-guide | 0 / 13 | 27 / 2249 |

- `wikicamps-not-working` gained "Why WikiCamps needs a login now", "Does WikiCamps work offline?" and "Are free camps missing from WikiCamps?".
- `wikicamps-vs-aussiecamps` gained "Before you switch: jot down your lists" and "Rebuild your next trip in minutes".
- `overseas-driver-licence-australia-state-guide` gained "Rental company conditions sit on top of the law" and "Australian road habits".

The old URL in every language is a noindex page that forwards at once to the same language's edition of
the new guide. The list is `lib/merged-guides.json`.

**Undo one:** delete its line from `lib/merged-guides.json`. The old article and its translations are
still in the repo, so the guide is back with the next build. The sections that moved stay in the other
guide until they are removed there too.

## Rewritten guides

Five weak guides that Google already showed but ranked low were rewritten on 28 December 2026, in English
and all 28 languages. Each is now a plan or checklist with checked prices, driving times and sources, and
has a new title (docs/growth/changelog.csv). Facts and pages: `docs/growth/seasonal/<slug>-facts.md`.

| Guide | What it is now |
|---|---|
| perth-to-broome-road-trip | Fifteen days up the coast, with Ningaloo closures |
| east-coast-road-trip-sydney-cairns | Fourteen days, one stop a night |
| great-ocean-road-camping-guide | Three days, with the new Twelve Apostles booking |
| south-west-wa-camping-loop | Twelve days, loop from Perth |
| camping-packing-list-australia | A checklist by kind of trip |

Another 21 weak English guides have not been rewritten yet. They are guides from August without sources and with
general text. Start with the ones Google shows most.

47 translations of these five guides are still in `lib/hidden-translations.json`, although their text is new.
They stay hidden so that the reading on 8 February 2027 compares like with like. Bring them back then if
the English guides have gained impressions.

## Hidden translations

2,946 of the 9,380 live translated guides are `noindex`: still live for readers and in the language
switcher, but in no sitemap and no hreflang set. English guides are never hidden this way.

A translation was hidden when all of these were true:

- live since 16 November 2026 or earlier, so Google had at least 40 days with it;
- no clicks in the three months, and fewer than 5 impressions;
- no more than 1 impression in the last 28 days (29 November to 26 December), so pages that were just
  starting to show were left alone;
- not about a season or event still to come (winter, Easter, whales, wildflowers, dated 2027 guides).

The list is `lib/hidden-translations.json`; `docs/growth/hidden-translations-2026-12-28.tsv` has each
page's numbers on the day.

**Undo one:** delete the slug under its language in `lib/hidden-translations.json`. **Undo all:** make the
file `{}`.

A hidden page can't earn impressions, so it will never look better by itself. Bring one back when its
English guide or its other languages start getting clicks, or after its translation has been rewritten.

Expect Search Console's indexed count to fall by up to about 3,100 over the following weeks, and
"Excluded by noindex tag" to rise by the same amount. That fall is planned.
