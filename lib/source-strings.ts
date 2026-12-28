/**
 * The English source of truth for every translatable string on the site that is not article prose.
 *
 * Translators work from `lib/translations/en.json`, which `scripts/build-translation-source.mjs`
 * generates from this file plus the translatable articles. A locale file only needs the keys it has
 * actually translated: `lib/localized.ts` falls back to the English value here for anything missing,
 * so a half-finished translation renders as a mix rather than as blank text.
 */
export const uiStrings = {
  languageName: "English",

  /* Search-engine copy. Kept apart from the on-page headings because a page title and a headline
     have different jobs: the title has to win a click from a results page. */
  metaTitle: "AussieCamps: Australia Camping Map & Road Trip Planner",
  metaDescription: "Find 74,000+ campgrounds, caravan parks, free camps, rest areas and dump points across Australia. Offline place details, sharp filters and a stop-by-stop road trip planner for iPhone.",
  ogTitle: "AussieCamps: the camping map and road trip planner for Australia",
  ogDescription: "74,000+ campgrounds, caravan parks, free camps and useful stops, bundled offline. Filter, save and plan the whole lap.",
  metaKeywords: "camping app Australia, free camping Australia, campgrounds Australia, caravan parks Australia, big lap app, dump points Australia, rest areas Australia, road trip planner Australia",
  metaGuidesTitle: "Australian camping and road trip guides",
  metaGuidesDescription: "Camping rules by state, free camping and rest area limits, fire bans, road safety, seasonal timing, real costs and practical planning for an Australian road trip.",
  metaToolsTitle: "Australia road trip calculators",
  metaToolsDescription: "Convert Australian prices, work out road trip fuel, estimate a realistic driving day, plan water and waste capacity and compare campsite pricing.",
  metaSupportTitle: "Support and FAQ",
  metaSupportDescription: "Help with AussieCamps maps, place details, filters, collections, the trip planner, offline data, currency conversion and premium access.",

  navFeatures: "Features", navGuides: "Guides", navTools: "Tools", navSupport: "Support", download: "Download app", downloadShort: "Download",

  /* Alt text for the app screenshots. Real <img> elements need real alt text, and a German page
     describing its screenshots in English helps neither a reader nor an image search. */
  /** Prefix for the visible "Updated <date>" line in a guide header. */
  updated: "Updated",
  /** Heading above a guide's own two-question FAQ. */
  commonQuestions: "Common questions",

  altHero: "The AussieCamps map for Australia, with campground, caravan park and free camp pins across the coast and the Explore list of nearby places below",
  altPlaceScreen: "An AussieCamps place screen for a coastal campground, showing the fee, opening status, amenities and a booking link",
  altCollectionsScreen: "The AussieCamps collections screen with Want to visit, Visited, Pins and All saved lists over a satellite map",
  altTripScreen: "An AussieCamps road trip itinerary listing seven stops with driving distance, dates and the weather at each campground",
  altExploreScreen: "The AussieCamps Explore list showing campgrounds and caravan parks with their distance from the current map view",

  heroKicker: "The best camping app for Australia",
  heroTitle: "Australia is big, your plan can be simple",
  heroText: "74,000+ places across Australia, bundled offline so they still open with no signal. Filter down to exactly what you need, save it, and turn the shortlist into a road trip with routes, distance, dates, notes and to-dos.",
  seeHow: "See how it works",
  statPlaces: "74,000+", statPlacesLabel: "places across Australia",
  statOffline: "Offline", statOfflineLabel: "every place detail, no signal needed",
  statStays: "4,000+", statStaysLabel: "places to stay",

  trustLine: "Campsites, caravan parks and useful stops across Australia.",
  trustCampsites: "Campsites", trustCaravanParks: "Caravan parks", trustNationalParks: "National parks",
  trustRestAreas: "Rest areas", trustUsefulStops: "Useful stops", trustExperiences: "Experiences",

  processEyebrow: "From idea to open road",
  processTitle: "Find a camp. Build the trip.",
  processText: "Filter down to tonight’s camp, save tomorrow’s possibilities into collections and keep the route, distance, dates, notes and to-dos together in one trip.",
  findTitle: "Find the exact place",
  findText: "Search 74,000+ places, browse what is nearby, or stack filters until only the free camping areas with toilets and water in your corner of the map are left.",
  saveTitle: "Save it into a collection",
  saveText: "Like, star or mark a place as visited and the smart collections update themselves. Build your own named lists for a region, a season or a shortlist.",
  planTitle: "Turn it into a trip",
  planText: "Order the stops, see the distance between them, add dates and notes, check each stop’s weather, get directions and tick them off as you go.",

  featuresEyebrow: "The full toolkit",
  featuresTitle: "Find it. Save it. Plan the whole road ahead.",
  featuresText: "Explore places, compare the details, organise favourites and build a trip that stays useful after the planning table.",
  featureMainEyebrow: "Know the place before you get there",
  featureMainTitle: "Every place opens with the detail that decides it.",
  featureMainText: "Photos, a real description, opening hours, fees, terms and conditions, amenities and features grouped by type, current alerts, ratings, contact and booking details, the weather, and Street View to see the entrance from the road.",
  featureList1: "Photos, hours, fees, conditions and amenities",
  featureList2: "Street View, weather and directions built in",
  featureList3: "Bundled offline, it opens with no signal",

  feature1Title: "Smart collections and your own lists",
  feature1Text: "Liked, Starred, Want to visit and Visited fill themselves as you mark places. Build named collections on top for a region, a season or the shortlist you are still arguing about.",
  feature2Title: "Filters that answer a real question",
  feature2Text: "Ask for free camping areas with toilets and drinking water around the Gold Coast, then narrow further by category, fee, rating, online booking, state and detailed access, amenity, activity and service features.",
  feature3Title: "Standard, satellite and 3D maps",
  feature3Text: "Switch between the standard map and satellite imagery you can tilt and spin into real terrain. Pins group into counts when you are zoomed out and break apart as you move in.",
  feature4Title: "Street View before the turnoff",
  feature4Text: "Street View opens straight from the place screen where coverage exists, so you can see the entrance, the road surface and the surroundings before committing the van to the turnoff.",
  feature5Title: "Weather on every place",
  feature5Text: "Current conditions and the forecast sit on the place screen and beside each trip stop, so a choice between two camps can be made with the sky in mind.",
  feature6Title: "Costs in your own currency",
  feature6Text: "Visiting and not fluent in Australian dollars? Choose your currency and set the rate once, and reported fees are shown alongside in money you can judge at a glance.",

  plannerEyebrow: "The main event",
  plannerTitle: "Stop by stop. Day by day.",
  plannerText: "The trip planner is what everything else feeds. Add saved places as stops and drag them into the order you will actually drive. Every leg shows its distance, directions open to the next one, each stop carries its own date, arrival notes and weather, and you tick them off as visited while you travel. Nearby alternatives stay attached for the days that change, the packing list sits beside the itinerary, and the whole thing can sync to Calendar.",
  plannerMetric1Title: "Distance & directions", plannerMetric1Text: "leg by leg, and the whole trip",
  plannerMetric2Title: "Dates & notes", plannerMetric2Text: "attached to every stop",
  plannerMetric3Title: "Visited & to-dos", plannerMetric3Text: "progress you can see",
  plannerMetric4Title: "Weather per stop", plannerMetric4Text: "beside the itinerary",

  routesEyebrow: "Guides worth reading first",
  routesTitle: "Know the rules. Know the cost.",
  routesText: "Practical guides to camping rules, road safety, seasonal timing and what an Australian trip actually costs.",
  exploreRoutes: "Explore the guides",

  audiencesEyebrow: "However you carry home",
  audiencesTitle: "Made for tents, vans and big laps.",
  audience1Title: "Backpackers", audience1Text: "Make a tight budget and a flexible route work together.",
  audience2Title: "Campervans", audience2Text: "Find the facilities, access and overnight mix you need.",
  audience3Title: "Caravans & big rigs", audience3Text: "Filter for space, services and practical access notes.",
  audience4Title: "Weekend campers", audience4Text: "Keep nearby favourites ready when Friday arrives.",

  reviewsEyebrow: "What travellers say",
  reviewsTitle: "Made for plans that change.",

  principlesTitle: "Useful first. Honest always.",
  principle1Title: "Signs beat screens", principle1Text: "On-site notices, land managers and current emergency advice always take priority over a listing.",
  principle2Title: "Current checks matter", principle2Text: "Check the latest booking, road, fire and closure updates before departure.",
  principle3Title: "Leave places better", principle3Text: "Legal camping, thoughtful waste disposal and respect for Country keep these places open.",

  faqEyebrow: "A few straight answers",
  faqTitle: "Good questions. Clear answers.",
  faqIntro: "Straight answers about travelling with AussieCamps.",
  faq1q: "What is AussieCamps?",
  faq1a: "AussieCamps is an iPhone app for finding places to camp and stay around Australia. It bundles a directory of 74,000+ places so the details stay readable without reception, and it turns the ones you save into a road trip with an ordered route, dates, notes and to-dos.",
  faq2q: "What places are included?",
  faq2a: "More than 74,000 places: campgrounds, caravan parks, roofed accommodation, farm and station stays, backpacker hostels, roadside rest areas, day-use areas, dump points, potable water, laundromats, information centres, long-vehicle parking, experiences and other useful stops.",
  faq3q: "Does it work without reception?",
  faq3a: "The place directory is bundled with the app, so names, categories, descriptions, fees, amenities, opening hours and conditions stay readable well beyond signal. Live services such as weather, routing, Street View, photos and provider pages still need a connection.",
  faq4q: "Can I plan a multi-stop road trip?",
  faq4a: "Yes, and it is the app's main feature. Add places as stops, drag them into order, attach a date and arrival notes to each one, see the driving distance leg by leg and across the whole trip, open directions to the next stop, check the weather at each one, tick stops off as visited and keep the packing list beside the itinerary. Itinerary details can sync to Calendar.",
  faq5q: "What are collections?",
  faq5a: "Two kinds. Smart collections (Liked, Starred, Want to visit, Visited, Pins and All saved) fill themselves as you mark places. On top of those you can create your own named collections with an icon and notes for a region, a season, a vehicle or a shortlist.",
  faq6q: "Can I filter for free camps or caravan access?",
  faq6a: "Yes, and combinations of them. Filters cover category, fee type, minimum rating, online booking, state or territory, and detailed feature groups for access, amenities, activities, services and affiliations, so “free camping areas with toilets and drinking water in Queensland” is a single query.",
  faq7q: "What is on a place screen?",
  faq7a: "Photos, a description, opening hours, fees, terms and conditions, amenities and features grouped by type, current alerts, ratings, contact and booking details, weather, Street View where coverage exists, directions, and nearby alternatives.",
  faq8q: "What map views are there?",
  faq8a: "A standard map and a satellite view built on Apple's flyover imagery, which you can tilt and rotate for real 3D terrain. Street View, built on Apple's Look Around imagery, gives the street-level view from the place screen.",
  faq9q: "Can I see prices in my own currency?",
  faq9a: "Yes. Choose your currency in settings and set the conversion rate, and reported fees are shown in that currency alongside the Australian dollar figure.",
  faq10q: "Can I book a campsite in AussieCamps?",
  faq10a: "Open the booking details for a place to reach its provider and check live availability, prices and terms.",
  faq11q: "Are camping rules the same across Australia?",
  faq11a: "No. Rules vary by state, territory, council, park and individual site. Always follow current signs, land-manager conditions, fire restrictions and official alerts.",

  downloadEyebrow: "Your next place is out there",
  downloadTitle: "Find it. Save it. Plan the road ahead.",
  downloadText: "74,000+ Australian places offline, filters sharp enough to find the exact one, collections that organise themselves and a trip planner that holds the whole route. AussieCamps for iOS.",

  guidesEyebrow: "Australian camping guides",
  guidesTitle: "Follow the road somewhere good.",
  guidesIntro: "Detailed guides for camps, rules, local costs and practical trip planning across Australia.",
  guideSingular: "guide", guidePlural: "guides", readGuide: "Read guide",

  minuteRead: "minute read", places: "places", backToGuides: "Guides", photoCredits: "Photo credits",
  keepInMind: "Keep in mind", placesAlong: "Places along the way",
  checkBefore: "Check before you go",
  checkText: "Rules and conditions change. Recheck the official source and the page for your exact park or campground before departure.",
  priceTitle: "Price table in 10 currencies", pricesChecked: "Prices checked", conversionsUse: "Conversions use RBA rates from", item: "Item",
  currencyDisclaimer: "Currency figures are mechanical conversions of the AUD benchmark, not card or cash quotes. Banks and payment providers apply their own rates and fees.",
  related: "Related guides", takeRoad: "Take it on the road",
  savePlanTitle: "Save the stops. Plan the whole trip.",
  savePlanText: "Build an ordered route from saved places, calculate the distance and keep dates, notes and to-dos attached.",

  toolsEyebrow: "Useful numbers",
  toolsTitle: "Road trip tools. No mystery maths.",
  toolsIntro: "Quick planning calculators for Australian prices, distances and capacity. Every assumption stays visible so you can replace it with the number that fits your route.",
  currencyEyebrow: "Currency converter", currencyTitle: "Convert an Australian price.",
  currencyText: "Reference conversion for trip planning using Reserve Bank of Australia rates. Your bank or card may use another rate and add fees.",
  fuelEyebrow: "Fuel calculator", fuelTitle: "Price the driving distance.",
  fuelText: "Enter the full route distance, the vehicle’s loaded fuel use and the expected price per litre. Remote prices can exceed city benchmarks.",
  driveEyebrow: "Driving day estimator", driveTitle: "How long that day really takes.",
  driveText: "Routing apps give moving time on an ideal road. This adds the road character and your actual stops, which is where a day usually runs over.",
  tankEyebrow: "Water and waste planner", tankTitle: "How many days off grid.",
  tankText: "Capacity in litres only becomes useful once it is expressed in days. Grey water usually fills before fresh water empties, so both are shown.",
  campEyebrow: "Campsite comparison", campTitle: "Per person or per site?",
  campText: "A national park camp usually charges per adult and a holiday park usually charges per site. The cheaper option flips with party size, which catches families out.",
  amount: "Amount", from: "From", to: "To",
  labelDistance: "Distance (km)", labelConsumption: "Consumption (L/100 km)", labelFuelPrice: "Fuel price (AUD/L)",
  labelRoadType: "Road type", roadMotorway: "Motorway or open straight", roadHighway: "Main highway", roadWinding: "Winding or coastal", roadNarrow: "Narrow, steep or gravel",
  labelStops: "Stops", labelFresh: "Fresh water (L)", labelGrey: "Grey water (L)", labelPeople: "People",
  labelAdults: "Adults", labelNights: "Nights", labelPerAdult: "Per adult (AUD)", labelPerSite: "Per site (AUD)",
  toolsReadingTitle: "Build the budget from current benchmarks.",
  toolsReadingText: "The tools calculate exactly what you enter. Our cost guides explain where the starting figures came from, when they were checked and what can change the final price.",
  toolsReadingLink: "Explore cost guides",
  calculatorNote: "These calculators are planning aids, not live booking, fuel-station or foreign-exchange quotes. Tank estimates assume roughly 11 litres of fresh water and 9 litres of grey water per person per day, which varies with showering and cooking. Confirm current prices before purchase.",
  enterValidValues: "Enter valid values", enterValidAmount: "Enter a valid amount",
  daysFresh: "days fresh", daysGrey: "days grey", theSame: "the same", perAdultCheaper: "per-adult is cheaper", perSiteCheaper: "per-site is cheaper",

  supportTitle: "How can we help?",
  supportIntro: "Answers for finding places, saving favourites, planning trips and using AussieCamps on the road.",
  contact: "Contact support", privacy: "Privacy", terms: "Terms",
  explore: "Explore", help: "Help", getApp: "Get the app", travelGuides: "Travel guides",
  footerText: "Find 74,000+ Australian places offline, save the ones that matter and build complete road trips with routes, distance, dates, notes and to-dos.",
  footerLine: "Made for the long way around Australia.",
  otherApps: "Other apps",

  rulesSafety: "Rules & safety", roadTrips: "Road trips", campingGuides: "Camping guides", tripPlanning: "Trip planning", costsBudget: "Costs & budget", appGuides: "App guides",

  review1Title: "Made our trip so much simpler", review1Country: "France",
  review1Quote: "We crossed the country doing a mix of campsites and holiday parks and choosing each stop got so much easier. The offline details were a lifesaver more than once.",
  review2Title: "The filters alone are worth it", review2Country: "United States",
  review2Quote: "Filters are brilliant when you've got a big rig and need to know what you're driving into. Fast, no fuss.",
  review3Title: "useful for every kind of stop", review3Country: "Canada",
  review3Quote: "we found lovely holiday parks for the kids and a few quieter spots for later on. having the prices and access notes in one place saved so much time, i was doing all this in a spreadsheet before which was... not great",
  review4Title: "Good when plans change", review4Country: "Germany",
  review4Quote: "Helped us find a simple overnight stop when our plans fell apart, then somewhere lovely to stay a few days. Much better than searching town by town.",
  review5Title: "Clear and easy to trust", review5Country: "United Kingdom",
  review5Quote: "Clear maps, useful details, no nonsense. We used it for caravan parks, free camps and a couple of huts and it became part of the daily routine without me really noticing.",
  review6Title: "Did the big lap with this", review6Country: "Australia",
  review6Quote: "Ten months around the country and I opened it every single day. Filtering for rig length and access saved us a lot of wasted kilometres up north. The amount of times we would have driven somewhere that just doesn't fit a 7 metre van.",
  review7Title: "Less daunting", review7Country: "New Zealand",
  review7Quote: "Came over for six weeks with no idea where to start. Building the route stop by stop and actually seeing the distance made the whole thing feel manageable.",
  review8Title: "offline was the selling point", review8Country: "Netherlands",
  review8Quote: "between broome and darwin there is a LOT of nothing. having the place details still readable with no signal is the reason we kept using it",
  review9Title: "Good for a tent too!", review9Country: "Ireland",
  review9Quote: "Most of these apps feel built for big caravans. We were in a small car with a tent and still found plenty that actually suited us.",
} as const;

export type UiKey = keyof typeof uiStrings;
export type UiStrings = Record<UiKey, string>;
/** The testimonial strings (the home page review wall). A locale with `reviews: false` in
 * lib/locales.json neither shows nor translates them. */
export const reviewKeys = (Object.keys(uiStrings) as UiKey[]).filter((key) => key.startsWith("review"));

/**
 * The analytics consent bar and the footer link that reopens it.
 *
 * A separate namespace on purpose. A locale is published only when every `ui` string is translated
 * (see `isTranslated` in lib/localized.ts), so adding these to `ui` would have unpublished every
 * language at once. Here each string falls back to English on its own and never gates publishing.
 */
export const consentStrings = {
  label: "Privacy choices",
  message: "May we use Google Analytics cookies to see which pages are read and which App Store links are used? Nothing is used for advertising.",
  accept: "Accept",
  decline: "Decline",
  learnMore: "Privacy policy",
  privacyChoices: "Privacy choices",
} as const;
/**
 * The home page's "Summer 2026-27" block. Its own namespace for the same reason as the consent bar:
 * each string falls back to English on its own, so a language is never unpublished for lacking it.
 */
export const summerStrings = {
  eyebrow: "Summer 2026-27",
  title: "Planning for summer and Christmas?",
  text: "Booking windows, fire rules and the wet season, ahead of the holidays.",
} as const;
export type SummerKey = keyof typeof summerStrings;
export type SummerStrings = Record<SummerKey, string>;
export type ConsentKey = keyof typeof consentStrings;
export type ConsentStrings = Record<ConsentKey, string>;

/** `id` is an anchor that stays the same in every language, so links can point at one section. */
export type StaticPage = { effective?: string; title: string; lede: string; sections: { id?: string; heading: string; paragraphs: string[] }[] };
export type StaticPageKind = "support" | "privacy" | "terms";

export const staticPages: Record<StaticPageKind, StaticPage> = {
  support: {
    title: "How can we help?",
    lede: "Clear answers for maps, saved places, trip planning and the road ahead.",
    sections: [
      { heading: "Finding places", paragraphs: [
        "Use Explore to search by place name, address or description. Move the map and choose the current-area option to focus results around the visible region.",
        "Filter by place category, fee, rating, online booking, state and detailed feature groups for access, amenities, activities and services. Combine only the filters that matter so useful alternatives remain visible.",
        "Facilities, fees, access and management can change. Follow current signs and the land manager, then send a correction so the directory can improve.",
      ] },
      { heading: "Saved places", paragraphs: [
        "Liked, Visited, Want to Visit and Starred update automatically when you mark places. Pins and All Saved provide other quick views.",
        "Create named collections with an icon and notes, then add any place. Use them for a region, season, vehicle or shortlist.",
        "The app supports private iCloud sync for saved states, collections and trip data when iCloud is available and enabled.",
      ] },
      { heading: "Trip planner", paragraphs: [
        "Create a trip, add places and drag them into order. Each stop can carry its own arrival date, notes, weather and visited status, and the planner shows the driving distance leg by leg and across the whole trip.",
        "Road routing depends on available MapKit directions. The planner retains the stops if a leg fails, but you must confirm current road access yourself.",
        "Start with a camping essentials preset or make your own tasks. Trip progress keeps the list beside the itinerary, and itinerary details can sync to Calendar.",
      ] },
      { heading: "Maps, weather and live details", paragraphs: [
        "Switch between the standard map and a satellite view built on Apple's flyover imagery, which tilts and rotates into 3D terrain. Street View, built on Apple's Look Around imagery, opens from the place screen where coverage exists.",
        "Current and forecast weather requires live data. Save critical forecasts and official warnings before leaving coverage.",
        "The bundled place directory keeps core place details available beyond reliable signal. Live maps, routing, weather, photos and external provider pages may require reception.",
      ] },
      { heading: "Prices and currency", paragraphs: [
        "Choose your currency in settings and set the conversion rate. Reported fees are then shown in that currency alongside the Australian dollar figure, which helps when you are visiting and not fluent in AUD.",
        "Open a place's booking or contact details to check availability, price and terms with the provider. Prices in the app are reported figures, not live quotes.",
      ] },
      { heading: "Premium and account", paragraphs: [
        "AussieCamps is free to download, and the map and search show every place. Without the Pass, only bookable stays and tours from BookEasy open in full, along with a few guides.",
        "The Pass opens campgrounds, rest areas, dump points, water, toilets and every guide, and unlocks saving places, collections and the trip planner.",
        "Open the Premium screen and use Restore Purchases while signed into the Apple account used for the original transaction.",
      ] },
    ],
  },
  privacy: {
    effective: "Effective 21 December 2026",
    title: "Privacy policy",
    lede: "AussieCamps helps you plan a trip without turning your journey into an advertising profile.",
    sections: [
      { heading: "Information stored on your device", paragraphs: ["Saved places, collection membership, trips, notes, checklist items and preferences are stored for the app to work. Location can be used to show your position and nearby places after you grant permission."] },
      { heading: "iCloud", paragraphs: ["When iCloud is available and enabled, the app can use your private iCloud database to sync saved states, collections and app records across your devices. Apple provides the underlying service and applies its own terms."] },
      { heading: "Live Apple services", paragraphs: ["Map display, directions, Look Around, weather, calendar integration and widgets may use Apple frameworks. Requests and data handling for those services are governed by Apple. Calendar access occurs only after permission and is used to add trip itinerary information you request."] },
      { id: "app-analytics", heading: "App analytics and crash reports", paragraphs: [
        "The AussieCamps app uses Google Firebase Analytics and Firebase Crashlytics, provided by Google as our processor, to understand which features are used and to fix crashes. Analytics records anonymous, aggregated events such as which screens are opened, which filters and place types are chosen, how the onboarding and the Premium screen are used, and whether a purchase completed, together with your device model, iOS version, app version, language and an approximate country.",
        "Crashlytics sends a crash report when the app crashes or a serious error occurs: the technical state of the app at that moment, your device model, iOS version and app version.",
        "Both use a random app-instance identifier that is reset if you reinstall the app. They never receive your name, email address, precise location, notes, search text or anything you save in the app, and the app does not use the advertising identifier. This data is not used for advertising or to track you across other companies' apps or websites, and analytics data is deleted after 14 months.",
      ] },
      { heading: "External links and website logs", paragraphs: [
        "Place details can open booking providers, websites, social profiles, phone numbers, email addresses and map apps. Those services receive information according to their own policies when you choose to open them.",
        "Hosting providers may process routine technical logs such as IP address, browser type and requested URL for delivery, reliability and security.",
      ] },
      { id: "website-analytics", heading: "Website analytics", paragraphs: [
        "This website uses Google Analytics 4 to understand which pages are read and how visitors find the app. Google processes this data on our behalf as our processor. For visitors in the European Economic Area, the United Kingdom and Switzerland, the service is provided by Google Ireland Limited.",
        "Analytics records the pages you view, your device and browser type, an approximate location derived from your IP address and the App Store links you click. Google Analytics 4 does not log or store IP addresses, and it never receives your name, your email address or anything you save in the app.",
        "Analytics uses two first-party cookies, _ga and one whose name starts with _ga_ followed by our measurement ID, and both last up to 13 months. In the European Economic Area, the United Kingdom and Switzerland they are set only after you accept them. Until then no analytics cookie is stored and Google receives only cookieless measurements that carry no identifier. You can change your choice at any time with the Privacy choices link at the bottom of every page.",
        "Google signals and ad personalisation are switched off, and analytics data is deleted after 14 months. This website does not use advertising trackers.",
      ] },
      { heading: "Retention and control", paragraphs: [
        "You can delete app records through the app and manage iCloud data through your Apple account. Removing the app can remove local data, while synced copies may remain in iCloud until separately deleted.",
        "A “Send link” page stores what you chose to publish (the trip or collection name, its places and dates) to show the page, and removing the link deletes it.",
      ] },
      { heading: "Children and contact", paragraphs: [
        "AussieCamps is a general travel utility and is not directed to children. Do not submit personal information about a child through support.",
        "For privacy questions, contact AussieCamps support.",
      ] },
    ],
  },
  terms: {
    effective: "Effective 12 August 2026",
    title: "Terms of use",
    lede: "AussieCamps is a planning aid. It does not replace official signs, land-manager directions, emergency warnings, road advice or your responsibility to travel within your capability.",
    sections: [
      { heading: "Travel information changes", paragraphs: ["Places, prices, access, facilities, phone coverage, weather, fire conditions, roads and booking arrangements can change without notice. Verify critical details with the responsible authority or provider before travel and again close to departure."] },
      { heading: "No booking or access guarantee", paragraphs: ["A listing does not guarantee that a place is open, legal for your setup, reachable by your vehicle or available. External booking and contact links are provided for convenience. Contracts are between you and the third-party provider."] },
      { heading: "Safety and lawful use", paragraphs: ["You must obey signs, permits, closures, fire restrictions, road rules and directions from rangers, Traditional Owners, emergency services and land managers. Do not use the app while driving."] },
      { heading: "User data", paragraphs: ["You are responsible for notes, trip plans and other information you save. Keep separate copies of permits, bookings and safety-critical plans when loss of access could put a trip at risk."] },
      { heading: "Purchases", paragraphs: ["Any in-app purchase is processed by Apple and subject to the terms shown at purchase. Features, packaging and prices may change where allowed. Use Apple’s purchase tools for billing, cancellation and refund matters."] },
      { heading: "Intellectual property and contact", paragraphs: [
        "AussieCamps branding, interface and original editorial content belong to their respective owner. Place names and public facts remain the property or responsibility of their original sources.",
        "Questions can be sent to AussieCamps support.",
      ] },
    ],
  },
};

/**
 * The `tools` namespace: copy for the five standalone calculator pages under /tools/<tool>/.
 *
 * Deliberately not `ui`. A locale is published only when every `ui` string is translated, so a new
 * `ui` key would unpublish every language at once. These strings fall back to English instead, and a
 * localised tool page stays English, noindex and out of the sitemap until its own strings and the
 * shared `common` block are complete (lib/tools/strings.ts).
 *
 * `{dumpPoints}`, `{water}`, `{restAreas}` and `{campgrounds}` are filled from lib/data/product-facts.json
 * at render time; keep them as they are when translating.
 */
export const toolKeys = ["fuel-cost-calculator", "drive-time-calculator", "campsite-cost-calculator", "currency-converter", "water-tank-calculator"] as const;
export type ToolKey = (typeof toolKeys)[number];
/**
 * A reference table on a tool page. Only the words are translated: `rows` holds the row labels, and
 * every figure comes from lib/tools/tables.ts, so all languages show the same numbers.
 */
export type ToolTableCopy = { heading: string; caption: string; head: string[]; rows: string[]; note: string };
/** `answer` is the short direct answer shown above the calculator; `tables` follow the calculator. */
export type ToolCopy = {
  metaTitle: string; metaDescription: string; title: string; intro: string;
  answer?: string[]; tables?: ToolTableCopy[];
  formula: string[]; formulaNote: string; example: string[]; assumptions: string[];
  faq: [string, string][]; ctaTitle: string; ctaText: string;
};

export const toolStrings = {
  common: {
    home: "Home", tools: "Tools", calculator: "Calculator",
    howItWorks: "How it’s calculated", workedExample: "Worked example", assumptions: "Assumptions",
    commonQuestions: "Common questions", readNext: "Cost and planning guides", sources: "Sources",
    ctaEyebrow: "In the app", passNote: "AussieCamps is free to download. Bookable stays and tours are free to browse; campgrounds, rest areas, dump points, water, toilets and the trip planner need the Pass.",
    iphoneOnly: "AussieCamps is an iPhone app.", openTool: "Formula, worked example and questions", allTools: "All road trip tools",
  },
  index: {
    metaTitle: "Road Trip Calculators Australia: Fuel, Driving Time and More",
    metaDescription: "Five free road trip calculators for Australia: fuel cost per km, driving time with breaks, campsite fees per person or per site, AUD conversion and campervan water days.",
  },
  tools: {
    "fuel-cost-calculator": {
      metaTitle: "Fuel Cost Calculator Australia: Petrol and Diesel per km",
      metaDescription: "Work out a trip’s fuel cost and cost per km, with December 2026 petrol and diesel prices by capital city and typical fuel use for a car, campervan and 4WD.",
      title: "Road trip fuel cost calculator for Australia",
      intro: "Enter the distance, your vehicle’s loaded fuel use and the price per litre. You get the litres the drive will burn, the fuel bill and the cost per kilometre, so the whole route can be budgeted before the first fill.",
      answer: [
        "A trip’s fuel cost is the distance × litres per 100 km ÷ 100 × the price per litre. In the week to 6 December 2026, petrol averaged A$1.89 a litre and diesel A$2.43 across the five largest capital cities, according to the Australian Institute of Petroleum.",
        "At those prices a car using 8 L/100 km costs about A$15.10 per 100 km on petrol, and a 4WD towing a caravan at 18 L/100 km about A$43.79 per 100 km on diesel.",
      ],
      tables: [{
        heading: "Fuel prices by capital city",
        caption: "Average retail price per litre in the week to 6 December 2026.",
        head: ["City", "Unleaded petrol", "Diesel"],
        rows: ["Sydney", "Melbourne", "Brisbane", "Adelaide", "Perth", "Canberra", "Hobart", "Darwin", "Five largest cities", "Regional average, all states", "Regional Northern Territory"],
        note: "Weekly averages from the Australian Institute of Petroleum’s Weekly Petrol and Diesel Prices Reports for the week ending 6 December 2026, based on MotorMouth retail data. The five largest cities are Sydney, Melbourne, Brisbane, Adelaide and Perth. Prices change every week and differ between stations, and remote roadhouses can charge well above the regional average.",
      }, {
        heading: "Fuel cost per 100 km by vehicle",
        caption: "Planning fuel use for a loaded vehicle, priced at the five-city averages above.",
        head: ["Vehicle", "Fuel use", "Per 100 km", "Per km"],
        rows: ["Car (petrol)", "Campervan (diesel)", "4WD (diesel)", "4WD towing a caravan (diesel)"],
        note: "The fuel use figures are planning estimates for highway driving with a load, not manufacturer ratings. Wind, hills, speed, roof loads and air conditioning change them, so use your own measured figure when you have one.",
      }],
      formula: ["Litres = distance (km) × fuel use (L/100 km) ÷ 100", "Fuel cost = litres × price per litre (A$/L)", "Cost per km = fuel cost ÷ distance"],
      formulaNote: "The calculator rounds litres to one decimal place and money to the cent. Nothing else is added: tolls, oil and tyre wear are separate lines in a budget.",
      example: [
        "A 1,000 km drive in a vehicle using 12 L/100 km at A$1.89 a litre, the petrol average across the five largest cities in Australian Institute of Petroleum figures for the week ending 6 December 2026.",
        "1,000 × 12 ÷ 100 = 120 litres. 120 × A$1.89 = A$226.80. A$226.80 ÷ 1,000 km = about A$0.23 a kilometre.",
        "The same drive in a diesel vehicle at that week’s diesel average of A$2.43 a litre costs 120 × A$2.43 = A$291.60. Heading to New Zealand too? KiwiCamping has a <a data-sister=\"tools/fuel-cost-calculator\">fuel cost calculator for New Zealand roads</a>.",
      ],
      assumptions: [
        "Fuel use is the loaded figure. A campervan, a roof load or a caravan on the back burns more than the brochure number, so measure your own if you can.",
        "City averages are a starting point. Remote roadhouses usually charge more, so raise the price for outback legs.",
        "Distance is the whole route, including the detours to campgrounds, lookouts and towns off the highway.",
      ],
      faq: [
        ["How do I find my vehicle’s real fuel use?", "Fill the tank, reset the trip meter and drive as you normally would. At the next fill, divide the litres added by the kilometres driven and multiply by 100. That is your L/100 km for the vehicle as loaded, which is the number this calculator needs."],
        ["How do I work out fuel cost per km?", "Divide L/100 km by 100 and multiply by the price per litre. At 12 L/100 km and A$1.89 a litre that is 0.12 × 1.89, about A$0.23 a kilometre."],
        ["Which fuel price should I use?", "Use the fuel your vehicle takes and the latest price you can find for the region. In the week to 6 December 2026 the Australian Institute of Petroleum put the five-city averages at A$1.89 a litre for petrol and A$2.43 for diesel, and the regional averages at A$2.03 and A$2.52; expect more at remote roadhouses."],
        ["How much does fuel cost per km in Australia?", "About A$0.15 a kilometre for a petrol car using 8 L/100 km and A$0.29 for a diesel campervan using 12 L/100 km, at the five-city averages for the week to 6 December 2026. For your own figure, multiply L/100 km by the price per litre and divide by 100."],
        ["How much does fuel cost from Sydney to Melbourne?", "About A$131 in a petrol car using 8 L/100 km: 865 km × 8 ÷ 100 = 69.2 litres at the five-city average of A$1.89 a litre. A diesel campervan at 12 L/100 km burns 103.8 litres, about A$252 at A$2.43."],
      ],
      ctaTitle: "Plan the stops between fill-ups.",
      ctaText: "AussieCamps maps {restAreas} rest areas and {dumpPoints} dump points across Australia and turns saved places into a multi-stop route with distances.",
    },
    "drive-time-calculator": {
      metaTitle: "Driving Times and Distances Australia: Table + Calculator",
      metaDescription: "Sydney to Melbourne is 865 km, about 10 h 15 min at the wheel. Driving times with breaks between 15 Australian city pairs, and a calculator for any road trip.",
      title: "Driving time calculator for Australian road trips",
      intro: "Maps apps quote moving time on a clear road. This calculator plans the day you will actually drive: an average speed for the kind of road, plus the time spent stopped for fuel, food and breaks.",
      answer: [
        "To work out travelling time by car, divide the distance by a realistic average speed and add your breaks. In Australia, plan on about 85 km/h on motorways, 70 km/h on main highways and 60 km/h on winding roads, and stop for 15 minutes every two hours, as the Queensland, Western Australian and Tasmanian road safety agencies advise.",
        "Sydney to Melbourne is 865 km: about 10 h 15 min at the wheel on the Hume Highway, or 11 h 30 min with breaks, so most people drive it over two days.",
      ],
      tables: [{
        heading: "Driving times and distances between Australian cities",
        caption: "Road distance and time at the wheel between city centres, with a 15-minute break for every two hours of driving.",
        head: ["Route", "Distance", "Driving time", "With breaks", "Days at 8 h a day"],
        rows: [
          "Sydney to Newcastle", "Brisbane to Byron Bay", "Hobart to Launceston", "Sydney to Canberra", "Alice Springs to Uluru (Yulara)",
          "Melbourne to Canberra", "Melbourne to Adelaide", "Sydney to Melbourne", "Sydney to Brisbane", "Sydney to Adelaide",
          "Darwin to Alice Springs", "Melbourne to Brisbane (Newell Highway)", "Brisbane to Cairns", "Perth to Broome", "Adelaide to Perth (Nullarbor)",
        ],
        note: "Distances and driving times are OSRM routing on OpenStreetMap data, checked on 3 November 2026, with no traffic, roadworks or stops. The breaks follow the advice to stop for 15 minutes every two hours from the Queensland Government, the Road Safety Commission of Western Australia and Tasmania's Road Safety Advisory Council. The Queensland Government also advises never driving more than 10 hours in one day.",
      }],
      formula: ["Driving minutes = distance (km) ÷ average speed (km/h) × 60", "Total minutes = driving minutes + stops × 20", "Average speeds: 85 km/h motorway or open straight, 70 km/h main highway, 60 km/h winding or coastal, 45 km/h narrow, steep or gravel"],
      formulaNote: "The speeds are planning averages that allow for towns, roadworks, slow vehicles and overtaking lanes. They are not speed limits.",
      example: [
        "A 250 km day on a winding coastal road with three stops.",
        "250 ÷ 60 × 60 = 250 minutes of driving. Three stops add 3 × 20 = 60 minutes.",
        "The day takes 310 minutes, or 5 h 10 min. On a main highway at 70 km/h the same distance and stops take 4 h 34 min. Heading to New Zealand too? KiwiCamping has a <a data-sister=\"tools/drive-time-calculator\">drive time calculator for New Zealand</a>.",
      ],
      assumptions: [
        "Each stop counts as 20 minutes: a fuel stop, a meal, a toilet break or a driver change.",
        "Night driving is not planned for. Wildlife is most active around dawn and dusk, so aim to arrive before dark.",
        "Unsealed roads vary with the weather and the season. Check conditions with the state road authority before a gravel leg.",
      ],
      faq: [
        ["Why is the result longer than my maps app?", "Navigation apps estimate moving time close to the posted limits. This calculator adds the road character and the time you spend stopped, which is where a long day usually runs over."],
        ["Which road type should I choose for a campervan?", "Use main highway for most sealed national highways, winding or coastal for hilly and coastal routes, and narrow, steep or gravel for unsealed roads and mountain passes. A heavy campervan or a caravan on a climb is slower again."],
        ["Does the result include fuel and meal stops?", "Only the stops you enter. Add one for each refuel, meal or break you expect; each one adds 20 minutes to the day."],
        ["How long does it take to drive from Sydney to Melbourne?", "About 10 h 15 min of driving for the 865 km on the Hume Highway, by OSRM routing, or about 11 h 30 min with a 15-minute break every two hours. Most people split it over two days, with a night in one of the Hume Highway towns."],
        ["How long does it take to drive across Australia?", "Sydney to Perth by way of Adelaide and the Nullarbor is about 4,020 km and 47 h 40 min at the wheel by OSRM routing, so about six days at 8 hours a day before any rest days. Most people take a week to ten days. The Adelaide to Perth leg alone is 2,608 km, about 30 h 25 min of driving."],
        ["How far can you drive in a day in Australia?", "The Queensland Government advises a break of at least 15 minutes every 2 hours and never driving more than 10 hours in a single day. At this calculator's 70 km/h main highway average, 8 hours at the wheel covers about 560 km, which still leaves time to arrive before dusk."],
        ["What are the driving times and distances in NSW?", "Sydney to Newcastle is 162 km, about 2 h 15 min of driving, and Sydney to Canberra is 286 km, about 3 h 30 min, by OSRM routing. Check Live Traffic NSW for closures and roadworks before you go."],
      ],
      ctaTitle: "Know where the day ends before you start it.",
      ctaText: "AussieCamps maps {campgrounds} campgrounds and {restAreas} rest areas, and builds a multi-stop route with the driving distance between stops.",
    },
    "campsite-cost-calculator": {
      metaTitle: "Campsite Cost Calculator: Per Person vs Per Site",
      metaDescription: "Compare a campsite fee charged per adult with one charged per site for your party and nights. Shows the break-even party size, the formula and a worked example in AUD.",
      title: "Campsite cost calculator: per person or per site?",
      intro: "Some campgrounds charge per adult per night and others price the whole site. Which one is cheaper depends on how many adults are in your party, so this calculator prices both for the same stay.",
      formula: ["Per-adult total = adults × nights × fee per adult", "Per-site total = nights × fee per site", "Break-even party size = fee per site ÷ fee per adult"],
      formulaNote: "Above the break-even number of adults the per-site price is cheaper; below it the per-adult price is cheaper.",
      example: [
        "Two adults staying five nights, comparing A$20 per adult per night with A$50 per site per night.",
        "Per adult: 2 × 5 × A$20 = A$200. Per site: 5 × A$50 = A$250. Per adult is A$50 cheaper.",
        "The break-even party size is A$50 ÷ A$20 = 2.5 adults, so with three adults the per-adult total rises to A$300 and the per-site price wins. Heading to New Zealand too? KiwiCamping has a <a data-sister=\"tools/campsite-cost-calculator\">campsite cost calculator for New Zealand</a>.",
      ],
      assumptions: [
        "Children and concession holders are often charged a different rate. Enter adults only, or adjust the fee to an average.",
        "Booking fees and park entry fees are separate. Add them to the per-site figure when comparing like with like.",
        "The figures you enter are the only inputs; check the current fee on the official booking page.",
      ],
      faq: [
        ["When is a per-site fee cheaper?", "When the number of adults is larger than the per-site fee divided by the per-adult fee. At A$50 a site and A$20 an adult that is 2.5, so a party of three or more pays less per site."],
        ["Do national park campgrounds charge per person?", "Many state park campgrounds charge per adult per night, while holiday parks usually price a site. The fee basis is set by each land manager, so read it on the official page before comparing."],
      ],
      ctaTitle: "Compare campgrounds on the map.",
      ctaText: "AussieCamps maps {campgrounds} campgrounds with fees and facilities where the land manager lists them, and links each one to its official page.",
    },
    "currency-converter": {
      metaTitle: "AUD Currency Converter for Travellers (RBA Rates)",
      metaDescription: "Convert Australian dollar prices to and from NZD, USD, GBP, EUR, CNY, INR, SGD, JPY and KRW using dated Reserve Bank of Australia reference rates.",
      title: "Australian dollar converter for trip planning",
      intro: "Convert an Australian price into the currency you think in, or the other way round. The rates are Reserve Bank of Australia reference rates with a stated date, so you know exactly what the number is based on.",
      formula: ["Converted amount = amount ÷ rate of the currency you convert from × rate of the currency you convert to", "Each rate is the number of units of that currency per A$1"],
      formulaNote: "Converting through the Australian dollar keeps every pair consistent: NZD to USD uses the same two rates as the AUD conversions.",
      example: [
        "A$100 at a rate of 1.2033 NZD per Australian dollar.",
        "100 ÷ 1 × 1.2033 = NZ$120.33.",
        "Going the other way, NZ$100 ÷ 1.2033 × 1 = A$83.10.",
      ],
      assumptions: [
        "Reference rates are mid-market figures for planning. Banks, card networks and exchange counters add their own margin or fees.",
        "Rates move every business day. Use the result to judge a price, not as a quote.",
      ],
      faq: [
        ["Which exchange rates does the converter use?", "Reserve Bank of Australia reference rates, shown with the date they apply to, expressed as units of each currency per Australian dollar."],
        ["Why does my bank charge a different amount?", "Banks and card networks use their own rate and often add a margin or a foreign transaction fee, so the amount charged differs from a reference conversion."],
      ],
      ctaTitle: "See fees in your own currency.",
      ctaText: "AussieCamps shows reported fees alongside the Australian dollar figure in the currency you choose, at a conversion rate you set once.",
    },
    "water-tank-calculator": {
      metaTitle: "Campervan Water Tank Calculator: Days Off Grid",
      metaDescription: "Turn fresh and grey water tank sizes into days off grid for your party. Shows the litres per person used, the formula and a worked example for an Australian campervan trip.",
      title: "Campervan water tank calculator: how many days off grid?",
      intro: "Tank sizes in litres only become useful once they are expressed in days. Enter your fresh and grey water capacity and the number of people, and the calculator shows how long each tank lasts and which one sets your limit.",
      formula: ["Fresh water days = fresh tank (L) ÷ (people × 11 L)", "Grey water days = grey tank (L) ÷ (people × 9 L)", "Days off grid = whichever of the two is lower"],
      formulaNote: "11 litres of fresh water and 9 litres of grey water per person per day cover drinking, cooking and washing up with careful use. Showers on board use far more.",
      example: [
        "A campervan with a 100 L fresh tank and a 90 L grey tank, travelling with two people.",
        "Fresh: 100 ÷ (2 × 11) = 4.5 days. Grey: 90 ÷ (2 × 9) = 5.0 days.",
        "The fresh tank runs out first, after about four and a half days, so plan a refill before day five.",
      ],
      assumptions: [
        "The per-person figures are averages. Hot weather, cooking with water and showers raise them.",
        "Toilet cassettes are a separate tank and are not included.",
        "Empty grey water only where it is allowed, such as a dump point or an approved site.",
      ],
      faq: [
        ["How much water does one person use per day in a campervan?", "This calculator assumes about 11 litres of fresh water per person per day for drinking, cooking and washing up, and about 9 litres of grey water. A daily shower on board uses far more, so plan for it separately."],
        ["Which runs out first, fresh or grey water?", "Whichever tank gives the lower number of days. With the same tank sizes, more people or more washing shortens both; the calculator shows the two side by side so you know which one sets the limit."],
      ],
      ctaTitle: "Find the next refill and dump point.",
      ctaText: "AussieCamps maps {water} water filling points and {dumpPoints} dump points across Australia, with the facilities each one lists.",
    },
  } satisfies Record<ToolKey, ToolCopy>,
};
export type ToolStrings = typeof toolStrings;

/**
 * The `answerCta` namespace: one download line placed right under a page's opening answer, naming the
 * feature that solves the reader's problem (lib/answer-cta.ts maps pages to keys). Optional per
 * locale and never gating: a translated page shows the line only in its own language, and leaves it
 * out until it is translated, so no page mixes two languages.
 */
export const answerCtaStrings = {
  "drive-time-calculator": "Plan the whole route in AussieCamps: the trip planner shows the distance and drive time for every leg, with rest areas and campgrounds along the way.",
  "fuel-cost-calculator": "Plan the fill-ups in AussieCamps: the trip planner shows the distance of every leg, and the map has rest areas and dump points along the way.",
  "alcohol-coffee-drink-prices-australia": "Spend less on the basics: AussieCamps maps drinking water points and shows each campground’s fees and facilities before you arrive.",
  "best-camping-app-australia": "Try AussieCamps on iPhone: official campground, rest area and dump point details that stay readable with no signal, and a stop-by-stop trip planner.",
  "drive-guide": "Build this drive as a trip in AussieCamps: each overnight stop shows the distance and drive time from the last one and a forecast for your arrival day.",
};
export type AnswerCtaKey = keyof typeof answerCtaStrings;

/**
 * The `resultCta` namespace: one sentence and a store button right under a calculator's result, so a
 * reader who already has the answer sees the next step the app takes (placement `result`). Optional
 * per locale like `answerCta`: a translated tool page without its line simply leaves it out.
 */
export const resultCtaStrings = {
  "drive-time-calculator": "Got the day's drive time? Add your stops to a trip in AussieCamps to see the distance and drive time for every leg, with rest areas and campgrounds along the route.",
  "fuel-cost-calculator": "Got the fuel cost? Plan the trip stop by stop in AussieCamps to see the distance of every leg, with rest areas and dump points along the route.",
};
export type ResultCtaKey = keyof typeof resultCtaStrings;

/**
 * The `introCta` namespace: one sentence at the end of a guide's first paragraph saying what the app
 * does for that guide's reader, keyed by guide slug and rendered by components/intro-cta.tsx. The
 * words between <a> and </a> become the App Store link (placement `intro`); nothing else may be
 * markup. Like `answerCta` it is optional per locale and never gates a guide: a translated guide
 * without its sentence simply leaves it out.
 */
export const introCtaStrings = {
  "alcohol-coffee-drink-prices-australia": "To keep the nights cheap as well, the <a>AussieCamps app</a> maps free camping areas and filters campgrounds by fee type across Australia.",
  "sleeping-in-car-australia": "To find a place where an overnight stop is allowed, the <a>AussieCamps app</a> maps rest areas, free camps and campgrounds across Australia, each with its fees, conditions and current alerts.",
  "australia-grocery-prices-2026": "To pair cheap groceries with cheap nights, the <a>AussieCamps app</a> filters campgrounds by fee type and amenities, so free camping areas with toilets and drinking water are a single search.",
  "eating-out-australia-prices-2026": "If eating out is stretching the budget, the <a>AussieCamps app</a> shows what each campground charges before you arrive, in your own currency alongside the Australian dollar figure.",
  "australian-road-signs-visitors-guide": "To keep driving days short while the signs are still new, the <a>AussieCamps app</a> shows the distance of every leg of your trip and the rest areas and campgrounds along the way.",
  "australia-travel-cost-2026": "To see what your nights will cost, the <a>AussieCamps app</a> shows the reported fees of campgrounds, caravan parks and free camps across Australia, and plans the route stop by stop.",
  "driving-with-road-trains-australia": "To break long outback stretches into safe stages, the <a>AussieCamps app</a> maps the rest areas on your route and shows the distance of every leg between your stops.",
  "public-transport-costs-australia-2026": "If you are heading beyond the city, the <a>AussieCamps app</a> maps campgrounds, caravan parks and backpacker hostels across Australia, with fees and opening hours on every place.",
  "melbourne-to-adelaide-coastal-route": "To make the route your own, save the campgrounds as stops in the <a>AussieCamps app</a>, which keeps them in order with the distance of every leg and the weather at each stop.",
  "driving-in-australia-road-rules-visitors": "To keep each driving day short while you adjust, the <a>AussieCamps app</a> plans your trip stop by stop with the distance of every leg, and maps the rest areas along the way.",
  "best-camping-app-australia": "To try it yourself, <a>get AussieCamps for iPhone</a>: it is free to download, asks for no account and opens straight to a map of campgrounds, rest areas and dump points.",
  "camping-rules-tasmania": "In the <a>AussieCamps app</a> each of those places opens with its fees, conditions and current alerts, and filters narrow the map to free camping areas.",
  "overseas-driver-licence-australia-state-guide": "Once you are cleared to drive, the <a>AussieCamps app</a> helps plan the road trip itself, with campgrounds and rest areas on one map and the distance of every leg between your stops.",
  "camping-rules-western-australia": "In the <a>AussieCamps app</a> each one shows its fees, conditions and current alerts, and rest areas are mapped too for the long gaps between towns.",
  "camping-fees-australia-2026": "To compare before you book, the <a>AussieCamps app</a> shows each campground's reported fee, filters by fee type and opens the booking details where a site takes bookings.",
  "australia-road-rules-state-differences": "When a trip crosses several states, the <a>AussieCamps app</a> keeps the route in order stop by stop, with the distance of each leg and a note on each stop for the rules that change at the next border.",
  "best-fuel-price-apps-australia": "What it does do is plan the drive: the <a>AussieCamps app</a> shows the distance of every leg between your stops, so you can work out where to fill up.",
  "wikicamps-alternatives": "If you want to try ours, the <a>AussieCamps app</a> combines a map of campgrounds, rest areas and dump points with detailed filters and a stop-by-stop trip planner.",
  "wikicamps-trip-planner-alternative": "To try a different planner, the <a>AussieCamps app</a> plans your trip from Home to any address, with the distance and drive time of every leg.",
  "does-wikicamps-work-offline": "For your next trip out of range, the <a>AussieCamps app</a> keeps every campground, rest area and dump point detail on your phone, with no account to sign in to.",
  "is-wikicamps-free": "To try the option with no account, <a>get AussieCamps for iPhone</a>: it is free to download and opens straight to a map of campgrounds, rest areas and dump points.",
  "moving-from-wikicamps": "To make the move quickly, the <a>AussieCamps app</a> opens straight to the map with no account, and your saved places and trips sync through your own iCloud.",
  "is-wikicamps-worth-it": "If sign-ins or ads are the problem, <a>try AussieCamps for iPhone</a>: no account, no ads, and it opens straight to a map of campgrounds, rest areas and dump points.",
  "wikicamps-vs-aussiecamps": "To compare for yourself, <a>get AussieCamps for iPhone</a>; it is free to download and asks for no account before you search.",
  "wikicamps-for-pc": "For the trip itself, the <a>AussieCamps app</a> builds your stops on iPhone with the distance of every leg, and there is nothing to sign into.",
  "wikicamps-login-account": "If you would rather have no login at all, <a>get AussieCamps for iPhone</a>: no account, no email code, and your saved places sync through your own iCloud.",
  "share-camping-trip-aussiecamps": "To plan as a pair, the <a>AussieCamps app</a> lets you both edit the same trip live through iCloud, with no account to set up.",
  "free-camps-missing-wikicamps": "To find free stops from official sources, the <a>AussieCamps app</a> maps free rest areas, water points, dump points and toilets with one Free filter.",
  "best-road-trip-planner-apps-australia": "In the <a>AussieCamps app</a> you save campgrounds as stops, drag them into order and see the drive time, date and weather for each one, with no account to set up.",
  "campfires-camping-australia": "Before you light one, the <a>AussieCamps app</a> shows each campground's conditions, current alerts and weather, so you can check the site and the day together.",
  "kgari-fraser-island-camping-permits": "To plan the drive to the barge, the <a>AussieCamps app</a> maps campgrounds and rest areas on the Fraser Coast and shows the distance of every leg between your stops.",
  "sydney-to-byron-bay-drive": "To split the drive into easy days, the <a>AussieCamps app</a> saves campgrounds as stops along the Pacific Highway and shows the distance and drive time of every leg.",
  "brisbane-to-coffs-harbour-drive": "For a night on the way, the <a>AussieCamps app</a> maps campgrounds and rest areas along the Pacific Highway and shows the drive time of every leg.",
  "tanami-track-camping-guide": "To plan the long gaps, the <a>AussieCamps app</a> maps the campgrounds and rest areas along the way and shows the distance of every leg between your stops.",
  "caravan-park-vs-holiday-park": "To compare the three on one map, the <a>AussieCamps app</a> shows caravan parks, holiday parks and national park campgrounds with their reported fees and facilities, so each night matches what the trip needs.",
  "how-to-plan-trip-aussiecamps": "If you have not installed it yet, <a>get AussieCamps for iPhone</a>, free to download, and follow along with your own route.",
  "how-to-use-aussiecamps-filters": "To try the filters as you read, <a>download AussieCamps for iPhone</a>, which is free, and open the map on the area you are heading to.",
  "save-collections-aussiecamps": "To build collections while you read, <a>install AussieCamps on your iPhone</a> and save the first few places you would hate to lose.",
  "aussiecamps-place-details": "To follow along with a real place, <a>get AussieCamps for iPhone</a>, then open any campground or rest area from the map and read its details.",
  "aussiecamps-widgets-guide": "To add the widgets described here, <a>get AussieCamps for iPhone</a> first, then put your trips, collections or nearby places on the home screen.",
  "campermate-alternatives": "If you want something to use beside CamperMate or instead of it, the <a>AussieCamps app</a> maps campgrounds, rest areas and dump points with no ads and no account to sign in to.",
  "best-free-camping-apps-australia": "For the second kind of free, places where camping costs nothing, the <a>AussieCamps app</a> maps free camps and rest areas and filters campgrounds by fee type.",
  "best-caravan-rv-apps-australia": "For life with a rig, the <a>AussieCamps app</a> puts dump points, drinking water, rest areas and campgrounds on one map, with filters for fees and facilities to narrow the choice.",
  "best-apps-working-holiday-australia": "Between jobs, the <a>AussieCamps app</a> maps free camps, rest areas and campgrounds across Australia and filters them by fee, so a cheap place to sleep near the next town is quick to find.",
  "best-weather-apps-camping-australia": "Once you know the forecast, the <a>AussieCamps app</a> shows the weather on each campground's place screen beside its fees and alerts, so you can judge the site and the sky together.",
  "best-money-saving-travel-apps-australia": "To cut the biggest bill first, the <a>AussieCamps app</a> maps free camps and filters campgrounds by fee type, with each place's reported fee shown before you arrive.",
  "hipcamp-alternatives": "If you want a national park campground, a free camp or a holiday park instead of private land, the <a>AussieCamps app</a> maps all three, and it works beside Hipcamp for the nights in between.",
  "camps-australia-wide-alternatives": "For another way to find the same kind of stops, the <a>AussieCamps app</a> maps campgrounds, rest areas and dump points with filters for fee and facilities, beside CAMPS Australia Wide or instead of it.",
  "best-apps-lap-of-australia": "For the planning side of a lap, the <a>AussieCamps app</a> saves campgrounds and rest areas as stops and shows the distance and drive time of every leg between them.",
  "best-dump-point-toilet-apps-australia": "To find a dump point on your route, the <a>AussieCamps app</a> maps every one alongside campgrounds, rest areas and water, with filters to narrow the map to the facilities you need.",
  "best-national-park-apps-australia": "For the national park nights, the <a>AussieCamps app</a> maps campgrounds in every state with their fees and facilities, so you can compare parks without hopping between agency pages.",
  "exploroz-alternatives": "If you want a camp directory rather than a topographic map, the <a>AussieCamps app</a> maps campgrounds, rest areas, water and dump points, and can sit beside ExplorOz for the outback legs.",
  "freerange-camping-alternatives": "For a different way to search the same country, the <a>AussieCamps app</a> maps campgrounds, rest areas and dump points with filters for fee and facilities, and runs happily beside FreeRange Camping.",
  "roadtrippers-alternatives": "For a trip that knows Australian roads, the <a>AussieCamps app</a> plans your stops from Home to any address and shows the distance and drive time of every leg, with campgrounds and rest areas mapped.",
  "campervan-vs-caravan-australia": "Whichever you choose, the <a>AussieCamps app</a> maps campgrounds, caravan parks, rest areas and dump points across Australia, with fees and facilities on each place.",
  "powered-vs-unpowered-sites-australia": "To see which sites have power before you book, the <a>AussieCamps app</a> filters campgrounds by fee and facilities and shows each place's reported fee.",
  "best-travel-apps-australia": "For the sleeping part of the trip, the <a>AussieCamps app</a> maps campgrounds, rest areas and dump points with no ads and no account, alongside a stop-by-stop trip planner.",
  "wikicamps-not-working": "If you would rather skip the sign-in, <a>get AussieCamps for iPhone</a> and move a trip over in minutes: there is no account to create and no ads between you and the map.",
  "hipcamp-in-australia": "To find places to stay beyond private land, the <a>AussieCamps app</a> maps campgrounds, rest areas and free camps, and sits comfortably beside a Hipcamp booking.",
  "wikicamps-vs-camps-australia-wide-vs-campermate": "If none of the three suits, the <a>AussieCamps app</a> is a fourth option with no login and no ads, mapping campgrounds, rest areas and dump points on iPhone.",
  "best-campsite-booking-apps-australia": "Once you know where to book, the <a>AussieCamps app</a> helps you choose where, mapping campgrounds with their fees and linking to booking details where a site takes bookings.",
  "best-hiking-bushwalking-apps-australia": "For the camp at either end of the walk, the <a>AussieCamps app</a> maps campgrounds and rest areas with their fees and facilities, and keeps place details on your phone for when there is no signal.",
  "campervan-vs-car-and-tent-australia": "Whichever you pick, the <a>AussieCamps app</a> filters campgrounds by fee and facilities, so you can find free camps with toilets and water or a holiday park with more comforts.",
  "best-apps-tasmania-road-trip": "For the nights on the island, the <a>AussieCamps app</a> maps Tasmanian campgrounds and rest areas with their fees and alerts, and keeps place details on your phone for the stretches with no signal.",
  "overland-three-capes-booked-out-alternatives": "While you wait for a cancellation, the <a>AussieCamps app</a> maps campgrounds and rest areas across Tasmania with their fees and facilities, so a back-up plan is ready to save.",
  "east-coast-vs-west-coast-australia-campervan": "To plan either coast, the <a>AussieCamps app</a> saves campgrounds and rest areas as stops and shows the distance and drive time of every leg, which helps when fuel and water gaps are long.",
  "cooloola-teewah-beach-camping": "To book the right zone and keep the permits and the drive in one place, the <a>AussieCamps app</a> shows each Teewah Beach zone's fees, conditions and alerts and saves your camp to a trip with the distance of every leg.",
  "australia-in-january-february-camping": "Open the <a>AussieCamps app</a>, compare the 7-day forecast on each place page and save the coolest campgrounds to a trip, so the midday drives stay short.",
  "camping-noosa-sunshine-coast": "Zoom the <a>AussieCamps app</a> to Noosa and the Sunshine Coast, save the park you book and the ferry crossing to one trip, and see the drive between each stop.",
  "camping-in-yamba": "To compare the Yuraygir camps and the Yamba holiday parks side by side, save them to a trip in the <a>AussieCamps app</a> and see the drive between each one.",
  "bribie-island-camping": "To line up Ocean Beach or Bongaree with your fuel stop and your next camp, save them to a trip in the <a>AussieCamps app</a> and see the drive between them.",
  "camping-south-west-rocks-crescent-head": "To compare Trial Bay, Hat Head and Crescent Head side by side, the <a>AussieCamps app</a> shows each camp's fees and facilities and the driving distance between your stops.",
  "hot-springs-with-camping-australia": "To line up a spring, the camp beside it and the drive between them, the <a>AussieCamps app</a> shows each stop's distance and lets you save the whole run as a trip.",
  "great-ocean-road-caravan-parks-torquay-lorne-apollo-bay": "Save each night's park to a trip in the <a>AussieCamps app</a> and see the drive from Torquay to Apollo Bay.",
  "camping-forster-seal-rocks": "Plan the Forster to Seal Rocks leg in the <a>AussieCamps app</a> and see the distance between each camp.",
  "camping-narooma-merimbula-eden": "To weigh the Mimosa Rocks and Beowa beach camps against the town holiday parks, open them side by side in the <a>AussieCamps app</a> and save the ones that suit your run down the coast.",
  "camping-kiama-wollongong": "For a weekend that starts after work on Friday, check which Illawarra parks suit your rig in the <a>AussieCamps app</a> and put them on a trip with your Grand Pacific Drive stops.",
  "east-gippsland-coast-camping": "To line up a Cape Conran beach camp against a Mallacoota or Lakes Entrance park before you drive east, compare them in the <a>AussieCamps app</a> and save your picks to a trip.",
  "camping-inverloch-south-gippsland": "Before you pick between the Inverloch foreshore, Venus Bay and Walkerville, check which parks take your dog or your van in the <a>AussieCamps app</a>.",
  "murray-river-camping-nsw-victoria": "To compare the river camps with the town parks at Echuca, Cobram and Yarrawonga, save them side by side in the <a>AussieCamps app</a> before you pick a bank.",
  "yorke-peninsula-camping": "Put the Innes campgrounds, the council beach camps and the town parks on one map in the <a>AussieCamps app</a> before you decide which end of Yorke Peninsula to drive to.",
  "sydney-to-jervis-bay-drive": "Put your Kiama lunch stop, a Booderee site and a backup holiday park on one map in the <a>AussieCamps app</a> before you pull out of Sydney.",
  "melbourne-to-bright-drive": "Line up a lunch stop, a Bright base and a cool night on Mount Buffalo as one trip in the <a>AussieCamps app</a> before you head up the Ovens Valley.",
  "albany-to-esperance-drive": "Put your Bremer Bay night, a Hopetoun camp and a Lucky Bay booking on one trip in the <a>AussieCamps app</a> before you turn east out of Albany.",
  "hobart-to-cradle-mountain-drive": "Lay the Midland, Highland Lakes and west coast runs side by side in the <a>AussieCamps app</a> and pick your overnight stop before you leave Hobart.",
  "snakes-camping-australia": "When you choose where to sleep in snake country, the <a>AussieCamps app</a> shows each camp's facilities and how far it is from the last town.",
  "swag-camping-australia": "Before you strap the swag to the roof, check tonight's stop takes tents: the <a>AussieCamps app</a> shows each camp's facilities, fees and rules.",
  "caravan-park-cabins-australia": "Weighing up cabins along a route? Save each park to a trip in the <a>AussieCamps app</a> and see the drive between one night and the next.",
  "farm-stays-australia": "Driving out to a farm? Mark the rest stops and the farm on one trip in the <a>AussieCamps app</a> before you leave town.",
  "pet-friendly-accommodation-australia": "Travelling with the dog? Save each pet friendly stay to a trip in the <a>AussieCamps app</a> and see how long the dog will be in the car between them.",
  "car-hire-australia": "Planning the trip around a hire car? Map your campsites in the <a>AussieCamps app</a> and check each drive before you agree to the contract.",
  "esim-sim-card-phone-coverage-australia-camping": "Before you drive out of signal, put your next camps in a trip in the <a>AussieCamps app</a>, so the stops are in order when the bars drop.",
  "australia-in-march-april-camping": "Line up your March and April stops in the <a>AussieCamps app</a> and compare each camp's forecast before the nights turn cool.",
  "perth-to-kalgoorlie-drive": "Line up a Merredin or Southern Cross night and your Kalgoorlie park on one trip in the <a>AussieCamps app</a> before you head up Greenmount Hill.",
  "airlie-beach-to-cairns-drive": "Pin a Bowen or Home Hill night and your Mission Beach stop to one trip in the <a>AussieCamps app</a> before you pull out of the Whitsundays.",
  "rooftop-tents-australia": "Once the tent is on the roof, use the <a>AussieCamps app</a> to find camps where you can park right where you sleep.",
  "four-weeks-australia-campervan-itinerary": "Load the 15 stops into the <a>AussieCamps app</a> and you can swap any night for another camp nearby.",
  "australia-and-new-zealand-one-trip": "Splitting one holiday across the Tasman? Lay out the Australian nights in the <a>AussieCamps app</a> and see how many drives fit before your flight.",
  "travel-australia-without-a-car": "No licence, or no wish to drive? Keep the camps you can walk to from each coach stop in the <a>AussieCamps app</a>.",
  "electric-car-road-trip-australia": "Going electric? Set your overnight stops out in order in the <a>AussieCamps app</a> and check every leg against your car's range before you leave.",
  "australia-in-july-camping": "Chasing the warm side of July? Line up your northern stops in the <a>AussieCamps app</a> before the school holidays start.",
  "do-you-need-travel-insurance-australia": "Once your cover is sorted, plan the nights in the <a>AussieCamps app</a>, where you can see how far each camp is from the next town.",
  "hospital-doctor-costs-visitors-australia": "Add the last big town before each remote stretch to your trip in the <a>AussieCamps app</a>, so you know which way to drive if someone gets sick.",
  "ambulance-cost-australia-visitors": "Fees by the kilometre are a good reason to know your distances, and the <a>AussieCamps app</a> shows the drive between each stop on your trip.",
  "car-accident-australia-visitors": "Shorter days behind the wheel are the best insurance, so split long legs with an extra stop in the <a>AussieCamps app</a> before you leave.",
  "health-insurance-working-holiday-visa-australia": "Map the farm jobs and the free weekends together in the <a>AussieCamps app</a>, and you can see how far each camp is from work.",
  "caravan-motorhome-insurance-australia": "Insurers ask where the van sleeps, and the <a>AussieCamps app</a> helps you pick the next place that takes your size of rig.",
  "campervan-breakdown-roadside-assistance-australia": "Long gaps between towns are where a breakdown hurts, so check each leg in the <a>AussieCamps app</a> before you fill the tank.",
  "travel-insurance-within-australia": "Bookings you can cancel are the cheapest insurance, so compare camps and their fees in the <a>AussieCamps app</a> before you pay a deposit.",
  "bringing-medicines-australia-pharmacy": "Medicines that need a fridge need power too, so check which camps have it in the <a>AussieCamps app</a> before you head inland.",
  "lost-stolen-passport-theft-camping-australia": "A staffed park is a good place to sort out paperwork, and the <a>AussieCamps app</a> shows which ones are close to the city you need.",
  "emergency-numbers-australia": "Knowing the name of your campground speeds up any emergency call, and the <a>AussieCamps app</a> keeps it saved in your trip.",
  "free-camping-tamworth-armidale": "Compare Tamworth's river stops with the cooler ones up at Uralla in the <a>AussieCamps app</a>.",
  "sydney-to-tamworth-drive": "Choose a halfway stop in the Hunter, and a bed for the festival, with the <a>AussieCamps app</a>.",
  "camping-ballina-lennox-head": "Look at Flat Rock and its neighbours in the <a>AussieCamps app</a> to see which one fits a tent, a van or a big rig.",
  "camping-warrnambool-port-fairy-portland": "Use the <a>AussieCamps app</a> to see which of these camps still suits you once the wind off Bass Strait turns.",
  "camping-jurien-bay-lancelin": "See Sandy Cape's facilities and the wind for tomorrow in the <a>AussieCamps app</a> before you load the boat.",
  "camping-mandurah-dwellingup": "Check drive times from Perth and what each river camp has in the <a>AussieCamps app</a> before Friday.",
  "camping-hervey-bay-bundaberg": "Unsure which stop suits your rig? Open Hervey Bay in the <a>AussieCamps app</a> and compare facilities before you drive in.",
  "adelaide-to-perth-drive": "Save your overnight stops from Kimba to Merredin in the <a>AussieCamps app</a> before you leave Adelaide.",
  "rest-areas-new-south-wales-highways": "Low on energy? The <a>AussieCamps app</a> finds the closest NSW rest area with a toilet from where you are.",
  "rest-areas-queensland-bruce-highway": "Find the next Bruce Highway stop with a toilet, in your direction, using the <a>AussieCamps app</a>.",
  "free-camping-dubbo-mudgee-bathurst": "Work out your next river stop west of the mountains with the <a>AussieCamps app</a>.",
  "free-camping-ballarat-bendigo": "To see which of these has a toilet tonight and how the track looks after rain, open the <a>AussieCamps app</a>.",
  "free-camping-albury-wodonga-wagga": "Driving the Hume today? The <a>AussieCamps app</a> shows whether Albury or Wagga is the shorter hop from where you are.",
  "camping-toowoomba-stanthorpe-warwick": "Put Girraween and the free stops in one route with the <a>AussieCamps app</a> and see tonight's temperature at each.",
  "rest-areas-victoria-tasmania": "Need a toilet, not just a table? Check the facilities in the <a>AussieCamps app</a> before you pull off.",
  "camping-rockhampton-yeppoon-gladstone": "Check the exact entry, limits and nearest dump point for each stop in the <a>AussieCamps app</a>.",
  "camping-airlie-beach-bowen": "Compare Airlie prices with Bowen's by opening both in the <a>AussieCamps app</a> before you commit to the marina.",
  "rest-areas-stuart-highway": "Keep the next legal overnight stop in view with the <a>AussieCamps app</a> as you cross the Centre.",
  "melbourne-to-darwin-drive": "Plot the whole run north, with a legal stop each night, in the <a>AussieCamps app</a>.",
  "camping-app-prices-australia-2027": "For one more option to weigh, <a>get AussieCamps for iPhone</a>: it is free to download, with no ads and no account, and opens straight to a map of campgrounds, rest areas and dump points.",
  "best-offline-map-navigation-apps-australia": "Before the signal drops, the <a>AussieCamps app</a> keeps the details of every rest area, campground and dump point on your route stored on your phone.",
  "best-campervan-hire-apps-australia": "Once the van is booked, the <a>AussieCamps app</a> shows campgrounds, rest areas and dump points between your pick-up and drop-off, with the drive time for each leg.",
  "hema-vs-exploroz": "Whichever map you pick, the <a>AussieCamps app</a> lines up the camps, water and dump points for each night of a remote trip.",
  "big4-vs-discovery-parks-vs-nrma": "To see holiday parks next to the free camps and national park campgrounds around them, the <a>AussieCamps app</a> puts all of them on one map of Australia.",
  "bcf-vs-anaconda": "Once the kit is packed, the <a>AussieCamps app</a> shows which campgrounds have water, toilets or power, so you know what to bring.",
  "does-aussiecamps-work-offline": "If you have not tried it out of range yet, <a>get AussieCamps for iPhone</a>, free to download, and see search, filters and saved places keep working with no signal.",
  "aussiecamps-weather-street-view": "To run these checks on your own shortlist, <a>get AussieCamps for iPhone</a> and open any place to see its weather, Street View, photos, fees and alerts.",
  "aussiecamps-costs-in-your-currency": "To see the fees in your own money, <a>get AussieCamps for iPhone</a>, then choose your currency in settings and set the conversion rate once.",
  "perth-to-broome-road-trip": "Put the overnight stops into the <a>AussieCamps app</a> to see the distance of each leg and a backup for every park camp.",
  "east-coast-road-trip-sydney-cairns": "Build the route in the <a>AussieCamps app</a> to see each leg and the campsites close to it.",
  "great-ocean-road-camping-guide": "The <a>AussieCamps app</a> shows the coast's caravan parks and the Otway camps on one map.",
  "south-west-wa-camping-loop": "Find the park camps and a powered backup near each one in the <a>AussieCamps app</a>.",
  "camping-packing-list-australia": "Look up which campsites have drinking water and power in the <a>AussieCamps app</a>, and you can pack less.",
} satisfies Record<string, string>;
export type IntroCtaSlug = keyof typeof introCtaStrings;

/**
 * The `pitchUi` and `guidePitch` namespaces: the app box inside the first section of the guides that
 * bring search clicks but few App Store clicks (cigarette, drink, fuel and other cost and rules
 * guides). Each guide's box sells the app from that guide's own topic: a title, one or two sentences
 * and three short points, then links to the guides and place pages that do lead to installs
 * (lib/guide-pitch.ts picks the links; their labels are the target guides' own titles). It replaces the
 * generic box in that spot (placement `pitch`, `ct=w_pitch_<locale>`). Like `introCta` it is optional
 * per locale and never gates a guide: a translated guide whose box is not translated yet keeps the
 * generic box. Keep `points` at exactly three, and never promise free booking of paid stays.
 */
export const pitchUiStrings = {
  eyebrow: "AussieCamps for iPhone",
  readNext: "Read next",
  places: "Browse campgrounds and rest areas by state",
};
export type GuidePitchCopy = { title: string; text: string; points: readonly [string, string, string] };
export const guidePitchStrings = {
  "cigarette-prices-australia": {
    title: "Save on the nights instead",
    text: "At $40 to $60 a pack, smokes eat into a travel budget fast. AussieCamps maps free campgrounds and rest areas across Australia, and filters every place by cost.",
    points: ["Filter places by Free or Paid", "Free camps and rest areas on one map", "No account and no ads"],
  },
  "smoking-vaping-rules-australia": {
    title: "Check the camp before you light up",
    text: "Fire rules change from park to park. AussieCamps shows each campground's facilities and rules as the park agency publishes them, with a filter for sites that allow campfires.",
    points: ["Filter by campfires, toilets and water", "Rules and fees from the park agency", "Place details work with no signal"],
  },
  "where-to-buy-cigarettes-vapes-australia": {
    title: "Plan the restock before the remote stretch",
    text: "Out bush, the roadhouse is often the only shop. Build the trip in AussieCamps to see the distance and drive time of every leg, so you know the last big town before a remote run.",
    points: ["Distance and drive time for every leg", "Notes and a to-do list on each stop", "Campgrounds and rest areas on one map"],
  },
  "alcohol-coffee-drink-prices-australia": {
    title: "Cheap drinks at camp, and a cheap camp too",
    text: "Drinks taken back to camp are the best value, and the camp itself can cost little or nothing. AussieCamps maps free and paid campgrounds across Australia, with fees and facilities on every place.",
    points: ["Filter places by Free or Paid", "Filters for toilets, showers and water", "No account and no ads"],
  },
  "australia-grocery-prices-2026": {
    title: "Self-cater from a camp with water and power",
    text: "Cooking your own food works best when the camp has what you need. AussieCamps filters campgrounds by drinking water, toilets, showers and power, and by cost, so a free site with water is one search.",
    points: ["Filters for water, power and showers", "Free or Paid on every place", "A to-do list for the next shop"],
  },
  "petrol-diesel-prices-australia-2026": {
    title: "Know every leg before you fill up",
    text: "With fuel this dear, every detour costs money. AussieCamps adds up the driving distance and time between your stops, so you can see the long legs and plan where to fill.",
    points: ["Distance and drive time for every leg", "Rest areas and campgrounds along the route", "Save refuel towns as stops"],
  },
  "national-park-passes-australia-2026-27": {
    title: "Count your park nights before you buy a pass",
    text: "AussieCamps lists national park campgrounds with the fees and rules the park agency publishes. Save the parks to a trip to count the days before you pay for a pass, or filter for free sites.",
    points: ["Park campgrounds with fees and rules", "Filters for Free, dogs allowed and 4WD", "Dates on every stop of your trip"],
  },
  "australia-biosecurity-camping-gear": {
    title: "Through the airport? Find the first camp",
    text: "AussieCamps lists campgrounds, rest areas and drinking water around each arrival city, plus holiday parks and motels you can book in the app for a first night with a shower.",
    points: ["Campgrounds near each arrival city", "Book a first night in the app", "No account to set up"],
  },
  "drink-driving-limits-australia-visitors": {
    title: "Sleep near the pub, drive tomorrow",
    text: "The easiest way to keep drinking and driving apart is to stay where you eat. AussieCamps finds campgrounds and holiday parks close to towns, wineries and pubs, and shows how long tomorrow's leg takes.",
    points: ["Campgrounds and holiday parks near towns", "Holiday parks and motels you can book in the app", "Drive time for tomorrow's leg"],
  },
  "australia-travel-cost-2026": {
    title: "Price every night before you go",
    text: "Where you sleep is one of the biggest costs of a trip. AussieCamps shows the reported fees of campgrounds, caravan parks and free camps across Australia, and plans the route stop by stop.",
    points: ["Reported fees before you arrive", "Filter places by Free or Paid", "Plan the trip stop by stop"],
  },
  "mosquitoes-march-flies-camping-australia": {
    title: "Pick a breezier camp",
    text: "AussieCamps shows a 7-day forecast on every place page, so you can see a still, humid night coming, and filters for water, toilets and showers find a camp where you can close up early.",
    points: ["A 7-day forecast on each place", "Filters for water, toilets and showers", "Place details work with no signal"],
  },
  "school-holidays-australia-2027": {
    title: "Booked out? Find the next camp",
    text: "When your first choice is full for the holidays, AussieCamps shows campgrounds, rest areas and holiday parks on one map, so the next valley or town is a quick look away.",
    points: ["Campgrounds and holiday parks on one map", "Save the alternatives to your trip", "Holiday parks you can book in the app"],
  },
  "is-camping-in-australia-dangerous": {
    title: "Shorter days, known stops",
    text: "Most risks shrink when you know where the next stop is. AussieCamps puts campgrounds, rest areas and drinking water on one map, with the drive time of each leg and the forecast for each stop.",
    points: ["Rest areas and water on one map", "Drive time for every leg", "A forecast for each stop on your dates"],
  },
  "hit-a-kangaroo-what-to-do-australia": {
    title: "Reach camp before dusk",
    text: "Kangaroos are most active at dawn and dusk. Build the day in AussieCamps as ordered stops to see the distance and drive time of every leg, with rest areas and campgrounds to stop at before dark.",
    points: ["Drive time for every leg", "Rest areas and campgrounds along the way", "No account and no ads"],
  },
  "toll-roads-australia-hire-car-campervan": {
    title: "Sleep outside the city",
    text: "AussieCamps shows campgrounds, holiday parks and rest areas around Sydney, Melbourne and Brisbane, so you can stay out of town and plan the one day you cross it.",
    points: ["Camps around Sydney, Melbourne and Brisbane", "Distance and drive time for every leg", "Holiday parks you can book in the app"],
  },
  "eating-out-australia-prices-2026": {
    title: "Cook at camp and spend less on the camp too",
    text: "Cooking your own meals saves the most, and a cheaper camp saves more. AussieCamps filters campgrounds by cost and facilities, so a free site with drinking water and toilets is one search.",
    points: ["Filter places by Free or Paid", "Filters for water, toilets and showers", "Reported fees before you arrive"],
  },
} satisfies Record<string, GuidePitchCopy>;
export type GuidePitchSlug = keyof typeof guidePitchStrings;
