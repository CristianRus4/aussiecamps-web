# AussieCamps data, 2026-12-06

Two parts:
- **Mac, read 7 Dec (NZ), read only:** Search Console and GA4 through Cristian's signed-in browser, and App Store downloads with `asc`. See `search-console-28d.md`, `ga4-28d.md`, `app-store/` and `installs-per-page.md`. Bing Webmaster Tools was not read because the browser is not signed in to it.
- **Cloud, read 6 Dec, 19:40 to 19:50 UTC:** sitemap, broken links, page speed and rivals, below.

## Sitemap
- https://aussiecamps.app/sitemap.xml is an index of 29 locale sitemaps with **13,803 URLs** (10,926 on 18 Nov).
- English 4,152. Most other locales have 348; es-419, pt-br and he have 321; hu 338; id and fi 347.
- By path, all locales: 3,803 under `/places/`, 311 under `/guides/` in English plus translations elsewhere, 8 dump-point hubs and 6 tools in English.

## Broken links
- **Sitemap sample:** 400 URLs drawn at random from the whole sitemap. All 400 answered 200. See `sitemap-sample-status.txt`.
- **Internal links:** every internal link on 10 pages: home, /guides/, /places/, drive-time calculator, sleeping in your car, best free camping apps, smoking and vaping rules, /dump-points/, /de/ and /ja/guides/. That is 897 unique URLs. 896 answered 200. /es-419/ answered 503 once, then 200 on three retries, so it was a passing GitHub Pages or Cloudflare error. See `internal-links-status.txt`.

## Page speed
The PageSpeed Insights API answered "quota exceeded", because the shared anonymous daily quota was used up. Instead, Chromium loaded each page with Playwright as an iPhone 13. This was a single run over an unthrottled cloud connection, so it is a floor, not field data.

| Page | TTFB ms | LCP ms | CLS | Transfer KB | Requests |
|---|---|---|---|---|---|
| / | 288 | 808 | 0 | 1,177 | 35 |
| /tools/drive-time-calculator/ | 157 | 424 | 0 | 796 | 7 |
| /guides/sleeping-in-car-australia/ | 138 | 396 | 0 | 863 | 8 |
| /places/western-australia/amherst-point-campground/ | 406 | 632 | 0 | 797 | 14 |
| /de/guides/smoking-vaping-rules-australia/ | 137 | 380 | 0 | 1,018 | 8 |

## Rivals in public search
These searches used the web search tool, which is a US engine and not Google Australia. Treat the results as directional.
- **"best camping app Australia 2027":** WikiCamps, CAMPS Australia Wide, CamperMate, TerrainOne and Maps.Me, through listicles from Camplify, Travellers Autobarn and The PC Doctor. AussieCamps does not appear.
- **"free camping app Australia":** App Store listings for Camping Australia (id6761671553, a newer app claiming 1,000+ free sites), Anycamp, StayFree and CAMPS. Also the Travellers Autobarn listicle. AussieCamps does not appear.
- **"WikiCamps alternative":** mostly unrelated Wikimedia pages. No camping app ranks well here on this engine.
- **"aussiecamps app":** the brand search does not return aussiecamps.app or the App Store listing. It returns CAMPS Australia Wide and others.
- **"sleeping in your car Australia rules":** CarsGuide, CarExpert, RAA, Lawpath and Yahoo. AussieCamps does not appear in the top 10.
