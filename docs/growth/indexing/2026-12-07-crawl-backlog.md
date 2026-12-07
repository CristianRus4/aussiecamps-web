# Crawl backlog, 7 Dec 2026

Read in Search Console (sc-domain:aussiecamps.app) on 7 Dec through the Mac, read only. Report last updated 4 to 6 Dec.

## Where the pages are

- **Indexed 11.1k** (10.9k on the 6 Dec check). Not indexed 2.83k.
- **Discovered, not indexed: 1,694** (2,580 on 6 Dec). Google crawled about 760 of them on 5 and 6 Dec.
- **Crawled, not indexed: 759** (42 on 6 Dec). 695 were crawled on 6 Dec and 62 on 5 Dec: the same burst. Pages often sit here a few days before they are indexed or dropped.
- Other reasons: page with redirect 221, noindex 152, 404 2.

Search Console shows 1,000 example URLs per reason. By kind:

| Reason | Full place listings (GitHub Pages) | Dump point pages (Worker) | Translated guides | Other |
|---|---|---|---|---|
| Discovered, not indexed (1,000 of 1,694) | 312 | 395 | 283 | 10 hubs and indexes |
| Crawled, not indexed (all 759) | 220 | 215 | 314 | 10 |

The sitemap lists 13,803 URLs: 8,708 translated guides, 3,803 English place directory pages (2,435 full listings, 1,352 dump points, 16 state and listing pages) and 292 others.

## What Google spends its crawl on

Crawl stats (90 days): 37.7k requests, about 400 a day, 160 ms average response, 98% answered 200. Of the last 991 discovery crawls, 722 (73%) were translated guides and 140 (14%) place pages. Refresh crawls look the same. The translated guides are 63% of the sitemap and take most of the crawl.

## Thin pages

799 of the 1,352 indexable dump point pages had nothing but the type and a fee: "X is a dump Point in Y. Its facilities include dump Point." 215 dump point pages are in Crawled, not indexed.

## Changed on 7 Dec

1. **Every place page links the three nearest dump points** with an indexable page (within 100 km), as "Dump points nearby" ("Other dump points nearby" on a dump point page). Before, a dump point page was linked only from its state's dump point listing and hub. Now the 2,435 full listings and the Worker pages link them.
2. **Dump point pages say more:** the next two dump points with their towns and distances, and the nearest water filling point (named, not linked: water pages are noindex). New question: "Where can I fill up with water near X?". Campground and park pages get "Where is the nearest dump point to X?".
3. **Copy fixes on Worker pages:** "a dump point" instead of "a dump Point", and a facility that only repeats the type ("Dump Point") is no longer listed as a facility.
4. **Translated guides show five place cards** for the guide's state, like the English guides. Each language shows a different five of the thirty nearest, so the 28 editions together link many place pages instead of the same five. The translated guides are what Google crawls most, so this is the fastest path from a crawled page to the place pages. Heading from the translated hub strings ("Camping in {state}"); the button links the translated state hub where it is indexable.
5. **Sitemap:** the English place directory moved from /sitemaps/en.xml to its own /sitemaps/places.xml (same URLs). Submitted in Search Console so the Pages report can be filtered to place pages.

## Not changed (owner's call)

- The 8,708 translated guides stay in the sitemap. They take 73% of the crawl, and 600 of them sit in the two not-indexed reasons. Dropping the languages with almost no impressions from the sitemap would free crawl for the place pages, but it is a product decision.
- /places/ is 915 KB (a 267 KB map attribute with every point, plus the same data again in the page's scripts) and the state pages are about 480 KB. Lighter pages crawl faster.
- Indexing requests stay with the owner's daily routine.

## Check

At the 13 Dec weekly check: Pages report filtered to /sitemaps/places.xml (indexed against 3,803), and the two not-indexed reasons by kind again.
