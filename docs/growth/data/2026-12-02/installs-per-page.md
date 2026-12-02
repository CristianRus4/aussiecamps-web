# AussieCamps: installs per page, 2026-12-02 (job 7, first table and baseline)

Windows: Search Console 3 to 30 Nov; GA4 4 Nov to 1 Dec; App Store 3 to 30 Nov. All 28 days.

**Installs from the website, 3 to 30 Nov:** 41 first-time downloads with the website as referrer (App Store Connect, App Downloads Standard report, read with the asc command line). A further 26 came through an app referrer; on 9 to 15 Nov Apple named one of those rows: Chrome on iPhone with the `w_hdr_en` link, so some of them are site visitors using Chrome. They are not counted here.

**How installs are split by page.** Apple does not report downloads per page. Our links carry a token per link position and language (`ct=w_<placement>_<locale>`), not per page, and Apple hides any token below 5 downloads. So the installs column is an estimate: the site's web downloads split by each page's share of GA4 `app_store_click` events. GA4 misses most European visitors (consent), so translated pages are undercounted.

## By page type

| Page type | Search clicks | Views (GA4) | App Store clicks (GA4) | Clicks per 100 views | Installs, estimated |
|---|---|---|---|---|---|
| Guides, English | 514 | 1195 | 55 | 4.6 | 12.7 |
| Place pages | 73 | 266 | 42 | 15.8 | 9.7 |
| Guides, other languages | 1421 | 1700 | 41 | 2.4 | 9.4 |
| Home, English | 21 | 150 | 15 | 10.0 | 3.5 |
| Tools, English | 199 | 227 | 6 | 2.6 | 1.4 |
| Home, other languages | 18 | 38 | 6 | 15.8 | 1.4 |
| Shared trips and collections | 0 | 40 | 4 | 10.0 | 0.9 |
| Hubs and other, English | 68 | 135 | 4 | 3.0 | 0.9 |
| Shared pins | 0 | 15 | 3 | 20.0 | 0.7 |
| Hubs and other, other languages | 12 | 36 | 1 | 2.8 | 0.2 |
| Tools, other languages | 28 | 40 | 1 | 2.5 | 0.2 |
| Places directory and listings | 0 | 104 | 0 | 0.0 | 0.0 |

Search clicks by type come from the top 1,000 pages in Search Console (2354 of 2.4k clicks).

## Top pages (all languages of a page added together)

The top 20 pages by search clicks and the top 15 by App Store clicks.

| Page (all languages) | Search clicks | Views (GA4) | App Store clicks (GA4) | Installs, estimated |
|---|---|---|---|---|
| aussiecamps.app/ | 39 | 188 | 21 | 4.8 |
| aussiecamps.app/guides/sleeping-in-car-australia/ | 53 | 106 | 11 | 2.5 |
| aussiecamps.app/tools/drive-time-calculator/ | 202 | 209 | 6 | 1.4 |
| aussiecamps.app/guides/best-free-camping-apps-australia/ | under 13 | 17 | 6 | 1.4 |
| aussiecamps.app/guides/hipcamp-alternatives/ | 14 | 23 | 5 | 1.2 |
| aussiecamps.app/places/western-australia/amherst-point-campground/ | under 13 | 3 | 5 | 1.2 |
| aussiecamps.app/trip/ | under 13 | 29 | 4 | 0.9 |
| aussiecamps.app/guides/wikicamps-not-working/ | under 13 | 11 | 4 | 0.9 |
| aussiecamps.app/place/ | under 13 | 15 | 3 | 0.7 |
| aussiecamps.app/guides/wikicamps-alternatives/ | under 13 | 16 | 3 | 0.7 |
| aussiecamps.app/guides/best-caravan-rv-apps-australia/ | under 13 | 12 | 3 | 0.7 |
| aussiecamps.app/guides/best-travel-apps-australia/ | under 13 | 15 | 3 | 0.7 |
| aussiecamps.app/guides/free-camping-near-sydney/ | under 13 | 9 | 3 | 0.7 |
| aussiecamps.app/places/south-australia/moana-sands-conservation-park/ | under 13 | 2 | 3 | 0.7 |
| aussiecamps.app/guides/best-road-trip-planner-apps-australia/ | 25 | 59 | 2 | 0.5 |
| aussiecamps.app/guides/alcohol-coffee-drink-prices-australia/ | 64 | 98 | 1 | 0.2 |
| aussiecamps.app/guides/school-holidays-australia-2027/ | 38 | 24 | 1 | 0.2 |
| aussiecamps.app/guides/australian-road-signs-visitors-guide/ | 32 | 44 | 1 | 0.2 |
| aussiecamps.app/guides/toll-roads-australia-hire-car-campervan/ | 29 | 38 | 1 | 0.2 |
| aussiecamps.app/guides/left-side-driving-australia/ | 29 | 27 | 1 | 0.2 |
| aussiecamps.app/guides/smoking-vaping-rules-australia/ | 132 | 134 | 0 | 0.0 |
| aussiecamps.app/guides/cigarette-prices-australia/ | 130 | 139 | 0 | 0.0 |
| aussiecamps.app/guides/drink-driving-limits-australia-visitors/ | 52 | 59 | 0 | 0.0 |
| aussiecamps.app/guides/where-to-buy-cigarettes-vapes-australia/ | 52 | 41 | 0 | 0.0 |
| aussiecamps.app/guides/australia-grocery-prices-2026/ | 43 | 42 | 0 | 0.0 |
| aussiecamps.app/guides/eating-out-australia-prices-2026/ | 39 | 56 | 0 | 0.0 |
| aussiecamps.app/guides/australia-travel-cost-2026/ | 31 | 0 | 0 | 0.0 |
| aussiecamps.app/guides/mosquitoes-march-flies-camping-australia/ | 29 | 0 | 0 | 0.0 |
| aussiecamps.app/guides/petrol-diesel-prices-australia-2026/ | 26 | 0 | 0 | 0.0 |
| aussiecamps.app/guides/australia-biosecurity-camping-gear/ | 26 | 0 | 0 | 0.0 |
| aussiecamps.app/guides/national-park-passes-australia-2026-27/ | 22 | 0 | 0 | 0.0 |

Search clicks marked "under N" are pages outside the top 40 by search clicks.
