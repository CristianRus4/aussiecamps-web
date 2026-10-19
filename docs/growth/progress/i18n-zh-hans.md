# i18n-zh-hans progress (Max account)

Language: Simplified Chinese. Site file `lib/translations/zh-hans.json`, engine locale `zh-Hans`.
Branches: `i18n/a-zh-hans` (aussiecamps-web), `i18n/k-zh-hans` (kiwicamping-web).
Style guide: `docs/translation-style/zh-hans.md` (identical in both repos).

## Done
- Style guide and glossary (research: App Store zh-Hans keyword sets, app xcstrings, Tourism NSW
  Chinese pages, mainland 攻略 on 携程/知乎/motorhomerepublic 中文/环球房车).
- Engine config: a separate catalog per site for zh-Hans (`aussiecamps-website-zh-Hans`,
  `kiwicamping-website-zh-Hans`), shared catalog untouched. Testimonial keys excluded via
  `untranslatedKeys`.
- AU: all UI strings (except testimonials) + support, privacy, terms.
- NZ: all UI strings (except testimonials) + support, privacy, terms.
- Rebased on origin/main 2026-10-19: translated the new `consent` namespace and the rewritten privacy page
  (new analytics section, 19 October 2026 date) on both sites; removed the stale shifted paragraph.
- AU guides done (19/50): alcohol-coffee-drink-prices, sleeping-in-car, camping-rules-nsw, camping-rules-victoria, eating-out-2026, camping-rules-wa, camping-rules-sa, dump-points, public-transport-2026, domestic-flights-2026, camping-rules-qld, grocery-2026, camping-rules-act, camping-rules-tasmania, camping-rules-nt, is-free-camping-legal, caravan-park-vs-holiday-park, camping-without-phone-signal, campfires.
- NZ guides done (14/43): grocery-2026, doc-huts, doc-campsite-rules, campervan-road-rules, speed-limits, fuel-cost-2026, public-transport-2026, towing-caravan, travel-cost-2026, biosecurity, eating-out-2026, road-signs, council-camping-rules, sandflies.
- Working files (outside the repo): /tmp/zhhans (batches bNN, values vNN, brief.md for translators,
  tools/lint.py, tools/complete.py, tools/apply.sh, tools/regions.json).

## Next (guides, interleaved, by GSC impressions)
- In flight: AU b05 (best-time, road-rules-state-differences, camping-fees-2026), NZ b05 (domestic-flights-2026,
  wof-registration, accommodation-costs-2026). Staged: AU b06, NZ b06.
- AU order: /tmp/zhhans/au/order.json (alcohol-coffee-drink-prices, sleeping-in-car, camping-rules-nsw,
  camping-rules-victoria, eating-out-2026, camping-rules-wa, camping-rules-sa, dump-points,
  public-transport-2026, domestic-flights-2026, …).
- NZ order: /tmp/zhhans/nz/order.json (grocery-prices-2026, doc-huts, doc-campsite-rules,
  campervan-road-rules, speed-limits, fuel-cost-2026, public-transport-2026, towing-caravan,
  travel-cost-2026, biosecurity, …).
- Later: road trips, Kiwi legacy pages, consent/article/tools namespaces after the foundation merge.

## Notes for the orchestrator
1. **Protected terms vs Chinese.** The shared catalogs protect "New South Wales", "Queensland",
   "North Island", "South Island", "Tourism Australia" etc. A missing protected term is an apply
   error, so natural Chinese (新南威尔士州, 北岛) cannot be applied in the shared catalog. zh-Hans uses
   its own catalog with protected terms limited to brands, currency codes, DOC, Aotearoa, Aoraki and
   Waka Kotahi. The ja, ko and zh-Hant threads adopted the same structure. If `locales:sync`
   regenerates the config, it needs to keep per-locale protected terms for CJK.
2. **Testimonials vs the live gate.** `isTranslated` requires every `ui` key, including `review*`,
   which new locales must not translate. zh-hans can only go live once the gate exempts testimonial
   keys for new locales (or hides the block).
3. **Not wired yet.** zh-hans is not in `lib/localized.ts` / `lib/i18n.ts`, so `content:check` does
   not validate it until the foundation thread adds the locale.
4. **English-only date strings** render inside zh pages: `formatArticleDate` (en-GB),
   `exchangeRateDate` and price-table `asOf` ("12 August 2026"). UI fragments are written to read
   acceptably before an English date, but a localised date would be better.
5. **Pass boundary in English source.** support §5 says "Map and place details are free, together with
   two saved lists", which contradicts the Pass boundary in THREADS.md. Translated faithfully; the
   English needs the fix (content thread).
6. **App zh-Hans label mistranslations** (owner/app repo): Planner 规划师, Visited 访问过, Want to visit
   想要参观, Pins 针脚/掉针, All saved 全部保存, Look Around 环顾四周, Showers 阵雨, Dump station 垃圾站/转储点,
   No caravans 没有商队, Works out of range 工作超出范围, Offline maps 离线地图 (false claim). The website
   uses the natural terms from the style guide.
7. **English source issues found while translating** (translated faithfully unless noted):
   - AU dump points: FAQ 1 says emptying at a public toilet is illegal; section 8 allows cassette-ready public toilets.
   - AU public transport: FAQ says all four cities have tap-on caps and several accept contactless; section 4 says Melbourne mostly does not.
   - AU grocery: two different solo weekly figures (A$80 to A$140 in section 2, $100 to $170 in section 6).
   - AU Queensland: sections 7.2/7.3 sit under the dingo heading and repeat section 3.2.
   - NZ grocery: still names "Countdown" (now Woolworths NZ); FAQ "how much is a week of groceries" gives no figure.
   - NZ huts: "Huts are not staffed", yet serviced and Great Walk huts have wardens in season.
   - NZ road signs: FAQ 2 says "the large arrow is your direction", contradicting section 4. The Chinese follows section 4 (correct rule) instead of repeating the error.
   - NZ public transport FAQ 2 and AU WA sections 7.2/7.3 near-duplicates; several "How much…" FAQs give no figure.
