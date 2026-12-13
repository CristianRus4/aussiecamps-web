# AussieCamps data, 2026-12-13

Two parts:
- **Mac, read 13 to 14 Dec (NZ), read only:** Search Console (Search results, Generative AI features, query mining, Indexing), GA4 and Bing Webmaster Tools through the Claude app's built-in browser, after Cristian signed in to Google and Bing there. App Store downloads with `asc`. See `search-console-28d.md`, `ai-answers-28d.md`, `query-mining.md`, `ga4-28d.md`, `bing.md`, `app-store/` and `installs-per-page.md`.
- **Cloud, read 13 Dec, 19:45 to 20:00 UTC:** sitemap, broken links, page speed and rivals, below.

## App Store (asc, App Downloads Standard report)
- `app-store/aussiecamps-first-time-downloads-by-source-daily.csv`: 6 Nov to 12 Dec. Apple no longer holds the daily files for 1 to 5 Nov. Each date is counted once, from its newest file.
- 28 days, 15 Nov to 12 Dec: web referrer 54, App Store search 340, app referrer 34, browse 4, total 432.
- Weekly web referrer (Sat to Fri): 15-21 Nov 7, 22-28 Nov 15, 29 Nov-5 Dec 16, 6-12 Dec 16.
- Weekly App Store search: 20, 53, 152, 115. All sources: 36, 79, 176, 141.
- The App Downloads Detailed report has empty Campaign and Source Info columns on every row: no `ct` token or referrer domain is above Apple's threshold.

## Sitemap
- https://aussiecamps.app/sitemap.xml is an index of 22 sitemaps with **11,203 URLs** (13,803 on 6 Dec, before the eight smallest languages left the sitemaps on 7 Dec).
- places.xml 3,803; en 356; most languages 355; es-419 and pt-br 328; id and fi 354.
- This week's revert takes the 7 dump point listings out (11,196 after the deploy).

## Broken links
- **Sitemap sample:** 400 URLs drawn at random from the whole sitemap. All 400 answered 200 (`sitemap-sample-status.txt`).
- **Internal links:** every internal link on 11 pages (home, /guides/, /places/, drive-time calculator, sleeping in your car, best camping app, holiday park memberships, /dump-points/, /de/, /ja/guides/, /places/queensland/): 1,560 unique URLs. 1,558 answered 200. /cdn-cgi/l/email-protection is Cloudflare's email obfuscation link (404 without JavaScript, expected). /places/queensland/thilba-thalba-walkers-camp/ answered 503 once and 200 on three retries (`internal-links-status.txt`).

## Page speed
PageSpeed Insights was over its shared daily quota again. Chromium loaded each page with Playwright as an iPhone 13, once, over an unthrottled cloud connection: a floor, not field data.

| Page | TTFB ms | LCP ms | CLS | Transfer KB | Requests |
|---|---|---|---|---|---|
| / | 188 | 720 | 0 | 1,265 | 8 |
| /tools/drive-time-calculator/ | 151 | 412 | 0 | 84 | 6 |
| /guides/sleeping-in-car-australia/ | 4,123 | 4,356 | 0 | 163 | 7 |
| /guides/best-camping-app-australia/ | 149 | 428 | 0 | 1,090 | 7 |
| /places/western-australia/amherst-point-campground/ | 1,521 | 1,768 | 0 | 816 | 6 |
| /de/guides/smoking-vaping-rules-australia/ | 150 | 400 | 0 | 1,068 | 7 |

The slow sleeping-in-your-car load was a one-off: three repeat requests answered in 135 to 229 ms. The place page answered in 410 to 525 ms on repeats (Worker, not cached at the edge).

## Rivals in public search
The web search tool is a US engine, not Google Australia. Treat these as directional.
- **"best camping app Australia 2027":** Camplify, The PC Doctor, Indie Campers and Travellers Autobarn listicles; CAMPS Australia Wide on the App Store. WikiCamps, CamperMate, CAMPS, TerrainOne and Maps.Me are the apps named. AussieCamps does not appear.
- **"free camping app Australia":** App Store listings for Camping Australia (id6761671553), Anycamp/Aircamp, StayFree and CAMPS, plus the Travellers Autobarn listicle. AussieCamps does not appear.
- **"road trip planner app Australia":** NRMA, Travellers Autobarn, carsales and YourLifeChoices listicles, thl Roadtrip. Roadtrippers and WikiCamps are the apps named most. AussieCamps does not appear.
- **"aussiecamps app":** returns There & Back (id6749313313, A$2.95 a month), CAMPS, TerrainOne, WikiCamps and CamperMate, not aussiecamps.app or our App Store listing.
