# Place pages: facts of their own and the noindex rule (19 Dec 2026)

Why: from 15 Dec (the December 2026 core update) the place pages lost about half their impressions (5.6k to
2.9k a week). Most repeated the parks agency's or the operator's own description, which Google treats as thin.
Approved by Cristian on 19 Dec ("give holiday park and campsite pages unique info ... and noindex the ones that
have none").

What every place page now shows (lib/place-facts.ts, components/places/place-page.tsx):
- **Price** where an official fee applies: QPWS campgrounds show Queensland's camping permit fee ($7.75 per
  person, $31 per family a night, read on parks.qld.gov.au on 19 Dec 2026; update QPWS_FEE each July). Holiday
  parks: Book now for live prices, plus the holiday park price guide.
- **Nearest town** of over 1,000 people (lib/data/towns.json: GeoNames via the all-the-cities package) and, for
  campgrounds without drinking water, the **nearest water refill** (lib/data/place-points.json), straight-line.
  The nearby dump points list was already on every page.
- **Pros and cons** read from the facts (facilities, dogs, road and vehicle access, weather, booking, distances).

The noindex rule: a full place page stays indexable when it has 3 or more facts of its own (an official fee, and
pros and cons from its own data; distances do not count). The rest are built, noindex, out of the sitemap.
On 19 Dec 2026: 1,028 of 2,435 indexable. Noindex: 527 of 573 national parks, 253 of 1,037 campgrounds, 161 of
334 holiday parks and most reserves and state forests (they have a short description and one or two
facilities). The list is in place-facts-noindex-2026-12-19.tsv (path, type, facts). The Worker's dump point
pages keep their own rule (lib/place-directory.ts).

Next: official fees for the other states (NSW NPWS, Parks Victoria, DBCA WA, SA, NT, Tasmania) where the
data says which fee class a campground is in; more facilities for holiday parks from BookEasy.

Judge on or after 28 Jan 2027 with complete days, against 8-14 Dec: place page impressions and clicks, and
whether the noindexed pages' searches moved to the hubs and state pages. To bring a page back, add facts rather
than lowering the bar.
