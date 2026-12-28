# Hand-picked internal links (AussieCamps)

Links from guides that already mention a subject to the guide that covers it, for guides Google already
ranks about 4 to 20. The site owner asked for the first round on 28 December 2026.

## How it works

- `lib/picked-links.json` lists the links, per guide that carries them. `at` is a piece of that guide's
  English prose with the linked words in square brackets, `to` is the guide they link to. The prose itself
  is never changed.
- Translations carry the same link around their own words, as `<a data-guide="slug">` (docs/TRANSLATIONS.md).
- In a language where the target guide is hidden from Google (`lib/hidden-translations.json`), the link
  shows as plain text. It turns into a link by itself when that translation is brought back.
- `npm run content:check` fails when a listed sentence no longer exists, so a rewrite can't lose a link
  unnoticed.
- The Related guides cards ignore these links, so a round doesn't reshuffle the cards.

## Rules for a round

1. Targets: live guides with an average position of about 4 to 20 over the last 28 days (Search Console),
   with real impressions. Prefer those that no other guide's text links to.
2. At most five links per guide, one per paragraph, never in a heading or the first paragraph, never twice
   to the same guide.
3. Link words that are already there. Start with "see the ... guide" mentions that have no link. Let the
   wording vary; don't repeat the target's top search every time.
4. Leave out guides whose rewrite is being measured, merged guides and guides that are not open yet
   (those are in links-february-2027.md).
5. All languages in the same change.

## Undo

One link: delete its line from `lib/picked-links.json`, run `npm run translations:source`, and remove the
tag from that paragraph in each `lib/translations/<code>.json` (then stamp). The whole round: revert its commit.

## Round 1, 28 December 2026

106 links to 58 guides, from 86 guides, in English and 28 languages. 50 of the 58 had no link in any
other guide's text before. Numbers are Search Console, English page, 29 November to 26 December 2026.

Left out until the reading on 8 February 2027, as targets and as pages to edit: perth-to-broome-road-trip, east-coast-road-trip-sydney-cairns, great-ocean-road-camping-guide, south-west-wa-camping-loop, camping-packing-list-australia.

Read the result from about 8 February 2027: average position and clicks of the targets below against these
numbers. Google's December core update ended on 18 December, inside this window, so judge the
targets against the site's other guides over the same weeks, not on their own.

| Guide linked to | Position | Impressions | Clicks | Text links before | New links from |
|---|---|---|---|---|---|
| sleeping-in-car-australia | 7.6 | 3563 | 57 | 2 | is-free-camping-legal-australia: "sleeping in a vehicle"<br>free-camping-coober-pedy: "sleep in the vehicle" |
| holiday-park-memberships-australia-2027 | 10.2 | 2964 | 11 | 0 | caravan-park-vs-holiday-park: "paid memberships" |
| speed-limits-australia-visitors | 9.6 | 2478 | 5 | 0 | towing-caravan-australia-road-rules: "100 km/h cap" |
| free-camping-mid-north-coast-nsw | 8.7 | 2241 | 29 | 0 | sydney-to-gold-coast-drive: "Coffs Harbour"<br>two-week-campervan-itinerary-sydney-brisbane: "Port Macquarie" |
| kgari-fraser-island-camping-permits | 12.8 | 2218 | 1 | 1 | brisbane-to-noosa-hervey-bay-drive: "K'gari permits guide" |
| can-i-drive-on-the-beach-in-australia | 8.6 | 2174 | 9 | 1 | can-i-camp-on-the-beach-in-australia: "beach driving guide"<br>can-i-drive-a-2wd-hire-campervan-on-4wd-roads-in-australia: "beach driving guide"<br>4wd-basics-hire-vehicles-australia: "beach driving guide"<br>moreton-island-north-stradbroke-island-camping: "guide to driving on the beach" |
| national-park-passes-australia-2026-27 | 11.2 | 1851 | 22 | 0 | tasmania-camping-loop: "valid pass"<br>darwin-kakadu-litchfield-loop: "park pass"<br>adelaide-to-uluru-road-trip: "park entry" |
| campervan-relocations-australia | 18.3 | 1443 | 14 | 0 | east-coast-vs-west-coast-australia-campervan: "Relocation deals"<br>two-week-campervan-itinerary-sydney-brisbane: "relocation deals"<br>one-week-campervan-itinerary-sydney-byron-bay: "relocation offers"<br>domestic-flight-costs-australia-2026: "Vehicle relocation deals" |
| wilsons-promontory-camping | 11.6 | 1424 | 0 | 0 | easy-overnight-bushwalks-huts-families: "Wilsons Promontory National Park"<br>camping-rules-victoria: "Wilsons Promontory"<br>free-camping-near-melbourne: "Wilsons Promontory" |
| free-camping-near-newcastle-hunter | 8.1 | 1246 | 14 | 0 | starting-campervan-trip-sydney: "Newcastle"<br>brisbane-to-sydney-drive: "Newcastle"<br>free-camping-new-south-wales: "Hunter Valley" |
| free-camping-jervis-bay | 9.1 | 1242 | 30 | 0 | starting-campervan-trip-sydney: "Jervis Bay"<br>sydney-south-coast-camping: "Jervis Bay" |
| big-lap-of-australia-guide | 11.5 | 1199 | 12 | 0 | east-coast-vs-west-coast-australia-campervan: "big lap guide"<br>best-time-camping-australia: "big lap" |
| can-i-camp-on-private-land-or-a-farm-in-australia | 6 | 1175 | 23 | 0 | hipcamp-in-australia: "camping on private land guide" |
| can-i-stay-overnight-at-a-rest-area-in-australia | 6.9 | 955 | 20 | 0 | brisbane-to-darwin-drive: "overnight rest area guide"<br>free-camping-near-sydney: "guide to sleeping at a rest area" |
| holiday-park-prices-australia-2026 | 11 | 855 | 11 | 0 | best-family-holiday-parks-australia: "holiday park prices guide" |
| tanami-track-camping-guide | 9 | 815 | 5 | 0 | can-i-camp-on-aboriginal-land-without-a-permit: "Tanami Road" |
| free-camping-batemans-bay | 7.7 | 719 | 11 | 0 | sydney-south-coast-camping: "Batemans Bay"<br>free-camping-jervis-bay: "Batemans Bay"<br>national-park-campsites-sell-out-summer-australia: "Batemans Bay" |
| sydney-to-port-macquarie-drive | 9.3 | 684 | 2 | 0 | sydney-to-byron-bay-drive: "Port Macquarie" |
| is-wikicamps-free | 7.6 | 577 | 5 | 1 | camping-app-prices-australia-2027: "whether WikiCamps is free" |
| sydney-to-dubbo-drive | 10 | 554 | 1 | 1 | sydney-to-perth-drive: "Dubbo" |
| melbourne-to-lakes-entrance-gippsland-drive | 13.1 | 544 | 1 | 0 | australia-three-week-campervan-route: "Lakes Entrance" |
| safe-swimming-queensland-crocodiles-stingers | 7.3 | 495 | 8 | 0 | brisbane-to-cape-tribulation: "Estuarine crocodiles"<br>camping-rules-queensland: "Estuarine crocodiles" |
| can-i-collect-firewood-while-camping-in-australia | 9.9 | 491 | 4 | 0 | camping-rules-victoria: "Firewood is scarce"<br>responsible-camping-australia: "Collecting firewood" |
| can-i-fish-without-a-licence-while-camping-in-australia | 10.5 | 490 | 2 | 0 | victoria-high-country-camping: "recreational fishing licence" |
| toll-roads-australia-hire-car-campervan | 11.4 | 478 | 3 | 0 | sydney-to-byron-bay-drive: "toll roads guide"<br>sydney-to-gold-coast-drive: "toll roads guide"<br>brisbane-to-coffs-harbour-drive: "toll roads guide"<br>sydney-to-dubbo-drive: "toll roads guide"<br>camping-in-sydney: "toll roads guide"<br>camping-in-melbourne: "toll roads guide"<br>sydney-to-port-macquarie-drive: "guide to toll roads in Australia" |
| brisbane-to-airlie-beach-drive | 14 | 438 | 2 | 0 | brisbane-to-cape-tribulation: "Airlie Beach" |
| byron-noosa-gold-coast-campervan-rules | 7 | 437 | 4 | 0 | camping-byron-bay: "Byron, Noosa and Gold Coast campervan rules guide"<br>brisbane-to-noosa-hervey-bay-drive: "guide to campervan rules in Byron Bay, Noosa and the Gold Coast"<br>sunrise-spots-near-campsites-australia: "Byron, Noosa and Gold Coast campervan rules guide" |
| left-side-driving-australia | 10.5 | 432 | 0 | 0 | starting-campervan-trip-sydney: "Drive on the left"<br>hobart-to-launceston-drive: "always drive on the left" |
| mosquitoes-march-flies-camping-australia | 11.1 | 427 | 4 | 0 | choosing-campsite-australia: "Mosquitoes and sandflies"<br>is-camping-in-australia-dangerous: "Mosquitoes"<br>melbourne-gippsland-wilsons-promontory-camping-loop: "mosquitoes and March flies" |
| can-i-fly-a-drone-while-camping-in-australia | 12.1 | 416 | 1 | 0 | camping-rules-queensland: "Drones are banned"<br>national-park-campsite-rules-australia: "Drones usually need written permission" |
| free-camping-near-shepparton-goulburn-valley | 9.7 | 399 | 1 | 0 | melbourne-to-brisbane-drive: "Shepparton" |
| drink-driving-limits-australia-visitors | 17.3 | 385 | 1 | 0 | wine-regions-campervan-australia: "drink-driving guide for visitors"<br>newcastle-hunter-barrington-tops-camping-loop: "drink-driving limits guide for visitors" |
| can-i-take-alcohol-into-restricted-areas-on-an-outback-road-trip | 7.9 | 373 | 4 | 0 | tanami-track-camping-guide: "outback alcohol guide" |
| best-weather-apps-camping-australia | 10.6 | 369 | 0 | 0 | best-camping-app-australia: "BOM Weather app" |
| melbourne-to-adelaide-coastal-route | 7.6 | 357 | 14 | 0 | adelaide-to-melbourne-drive: "Melbourne to Adelaide coastal route guide" |
| camping-rules-act | 10.1 | 344 | 2 | 4 | lakeside-river-camping-australia: "ACT guide" |
| free-camping-margaret-river | 12 | 338 | 2 | 0 | free-camping-near-bunbury-busselton: "Margaret River guide" |
| free-camping-near-canberra | 8.7 | 336 | 2 | 4 | sydney-to-canberra-drive: "Canberra" |
| free-camping-near-bunbury-busselton | 9.4 | 312 | 4 | 0 | free-camping-margaret-river: "Busselton"<br>perth-to-margaret-river-drive: "Bunbury" |
| hipcamp-alternatives | 6 | 294 | 32 | 0 | can-i-camp-on-private-land-or-a-farm-in-australia: "Hipcamp alternatives guide"<br>hipcamp-in-australia: "Hipcamp alternatives guide" |
| free-camping-broken-hill | 9.8 | 289 | 3 | 0 | sydney-to-adelaide-drive: "Broken Hill"<br>sydney-to-perth-drive: "Broken Hill" |
| can-i-use-a-generator-at-a-campsite-in-australia | 7.4 | 279 | 1 | 0 | solar-power-for-campers-australia: "generator guide" |
| powered-campsites-australia-by-state | 11.9 | 278 | 6 | 0 | melbourne-to-adelaide-coastal-route: "powered site"<br>sleeping-in-car-australia: "powered site with shade" |
| hit-a-kangaroo-what-to-do-australia | 10.3 | 269 | 1 | 0 | wildlife-encounters-campervan-australia: "what to do if you hit a kangaroo" |
| free-camping-near-launceston-tamar-valley | 9.2 | 267 | 10 | 0 | tasmania-camping-loop: "Launceston" |
| canberra-to-jindabyne-snowy-mountains-drive | 8.9 | 259 | 5 | 0 | free-camping-near-canberra: "Jindabyne"<br>australian-alps-camping-route: "Jindabyne" |
| tasmania-west-coast-road-trip-strahan-cradle-mountain | 12.2 | 243 | 2 | 0 | tasmania-camping-loop: "Strahan and the west coast" |
| hut-stays-australia | 20.3 | 217 | 3 | 0 | easy-overnight-bushwalks-huts-families: "hut stays guide"<br>bushwalking-camp-rules-etiquette-australia: "hut stays guide"<br>australian-alps-walking-track: "hut stays guide" |
| free-camping-near-albany-south-coast-wa | 13.1 | 199 | 5 | 0 | esperance-camping-guide: "Albany and the south coast" |
| overseas-driver-licence-australia-state-guide | 16.5 | 182 | 0 | 5 | buying-selling-a-car-australia-rego-roadworthy-pink-slip: "licence guide" |
| oodnadatta-track-camping-guide | 14 | 179 | 2 | 0 | camping-rules-south-australia: "Oodnadatta" |
| snow-chains-winter-driving-australia | 12.2 | 178 | 0 | 0 | australian-alps-walking-track: "snow chains guide"<br>snowy-mountains-kosciuszko-camping-road-trip: "snow chains guide"<br>canberra-to-jindabyne-snowy-mountains-drive: "snow chains and winter driving guide" |
| campervan-driving-australia-safety-guide | 19.9 | 162 | 1 | 0 | how-to-change-a-tyre-campervan-australia: "campervan driving safety guide"<br>can-i-drive-a-campervan-on-a-car-licence-in-australia: "campervan driving guide"<br>starting-campervan-trip-sydney: "campervan driving guide" |
| can-i-camp-on-aboriginal-land-without-a-permit | 11.6 | 147 | 0 | 0 | can-i-take-alcohol-into-restricted-areas-on-an-outback-road-trip: "Aboriginal land permit guide"<br>tanami-track-camping-guide: "guide to camping on Aboriginal land" |
| campervan-vs-car-and-tent-australia | 13.5 | 131 | 5 | 0 | two-week-australia-trip-cost: "campervan vs car and tent guide" |
| exploroz-alternatives | 18.7 | 126 | 2 | 0 | best-hiking-bushwalking-apps-australia: "ExplorOz alternatives guide" |
| campervan-hire-cost-australia-2026 | 12.1 | 122 | 1 | 0 | campervan-relocations-australia: "campervan hire cost guide"<br>hit-a-kangaroo-what-to-do-australia: "campervan hire cost guide"<br>solar-power-for-campers-australia: "campervan hire cost guide" |
| overland-track-2026-27 | 10.3 | 114 | 1 | 0 | best-multi-day-walks-australia-2026-27: "Overland Track guide" |
