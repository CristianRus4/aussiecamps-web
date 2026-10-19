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

## Next (guides, interleaved, by GSC impressions)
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
