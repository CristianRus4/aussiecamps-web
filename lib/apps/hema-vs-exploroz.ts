import { article, section } from "@/lib/drives/helpers";

export const faq = [
  ["Is Hema or ExplorOz better for 4WD trips?", "For most outback trips in 2027, ExplorOz Traveller is the more current app: it was updated through 2026, has 100,000+ places with traveller reviews and track access notes, and its EOTopo map works offline once you buy map access. Hema 4WD Maps is the cheaper long-term buy at about A$99 once, with Hema's familiar touring and 4WD maps, but the Hema app on the App Store was last updated in September 2022, and Hema's website now describes a newer app built with Memory-Map."],
  ["How much does ExplorOz cost in 2027?", "The app is A$59.99 once on the Australian App Store. Offline maps are extra: EOTopo Annual Access at A$59.99 a year, a single EOTopo 2026 edition at A$79.99 that works offline for up to four years, or ExplorOz Pro Access at A$99.99 a year with live tracking, the web app and GPX export."],
  ["Is the Hema 4x4 Explorer app still available?", "Not on the Australian App Store: its listing (4x4 Explorer) returned page not found on 21 December 2026. Hema 4WD Maps is still sold at A$99.99 on the App Store, Hema's website sells a newer Hema 4WD Maps app with a A$99 map pack, and Memory-Map for All, a free app, describes itself as Hema's officially supported app for Hema 4WD Maps."],
  ["Do Hema and ExplorOz work without phone signal?", "Yes, once the maps are on the device. Hema 4WD Maps comes with its maps preloaded, and ExplorOz needs one of its EOTopo map purchases before the full map works offline. A Wi-Fi-only iPad has no GPS, so both apps need an external Bluetooth GPS receiver on one."],
] as const;

export default article({
  slug: "hema-vs-exploroz", publishAt: "2026-12-31",
  title: "Hema vs ExplorOz 2027: Which 4WD Map App for Outback Trips?",
  description: "Hema 4WD Maps against ExplorOz Traveller for 4WD and outback trips in 2027: price over four years, offline maps, tracks and places, devices, GPX and which to choose.",
  category: "App guides", region: "Australia",
  places: ["Simpson Desert", "Cape York", "Canning Stock Route", "Victorian High Country", "Great Central Road"],
  imageAlt: "A red dirt track dropping to the Pentecost River crossing below the Cockburn Range on the Gibb River Road in the Kimberley",
  intro: "For most 4WD and outback trips in 2027, ExplorOz Traveller is the stronger app: it is still being updated, carries more than 100,000 places with traveller reviews and track access notes, and its EOTopo map works fully offline once you buy map access. Hema 4WD Maps wins on long-term cost, at about A$99 once with Hema's maps and no subscription, but the Hema app on the App Store was last updated in September 2022. Below we compare the two on price, maps, data and devices, from their Australian App Store listings read on 21 December 2026, and end with which suits which traveller. We make AussieCamps, a stop planner rather than a map, and it appears only in the last section.",
  related: ["exploroz-alternatives", "camping-without-phone-signal", "4wd-basics-hire-vehicles-australia", "cairns-to-cape-york-camping-route", "gibb-river-road-camping", "queensland-outback-way", "oodnadatta-track-camping-guide", "tanami-track-camping-guide", "best-apps-lap-of-australia"],
  sections: [
    section("Hema vs ExplorOz at a glance", ["Both apps put a topographic map with 4WD tracks on your phone or tablet and keep working with no signal. They differ in how you pay, how fresh the app is and how much information sits on top of the map."], undefined, {
      caption: "Hema 4WD Maps and ExplorOz Traveller compared. Australian App Store listings, prices and ratings checked 21 December 2026.",
      head: ["", "Hema 4WD Maps", "ExplorOz Traveller"],
      rows: [
        ["App price", "A$99.99 once", "A$59.99 once, per platform"],
        ["Offline maps", "Hema touring and 4WD maps preloaded", "EOTopo, bought separately from A$59.99 a year"],
        ["Extra maps", "State topo maps A$99.99 each", "Included in EOTopo access"],
        ["Places and reviews", "Points of interest on the maps", "100,000+ places with traveller reviews and photos"],
        ["GPX export", "Not mentioned in its listing", "With Pro Access"],
        ["Last App Store update", "September 2022", "2026"],
        ["Rating (AU)", "3.9 from 1,797", "4.3 from 1,371"],
      ],
    }),
    section("Which Hema app you are actually buying", ["Hema's app line-up has changed several times, and that matters before you pay. Its newer 4x4 Explorer app returned page not found on the Australian, New Zealand and UK App Stores on 21 December 2026, so the app still sold on the App Store is Hema 4WD Maps, whose version history goes back to 2011.", "Hema 4WD Maps' listing warns it is not compatible with iOS 27 on iPad and points iPad owners to Memory-Map for All, a free app that calls itself Hema's officially supported app for Hema 4WD Maps. Hema's own website also describes a newer Hema 4WD Maps app, powered by Memory-Map: it is free to download, and the 4WD Map Pack is a one-off A$99 with no subscription, with a A$60 option for owners of the earlier app. We could not find it as a separate listing in Australian App Store search, so every price and rating in the tables below is for the App Store app. Hema maps are also sold inside Avenza Maps as single map products at A$7.99 and A$14.99."], ["4x4 Explorer is gone from the App Store", "Hema 4WD Maps is still sold", "Newer Hema app: A$99 map pack"]),
    section("Price over one year and four years", ["Hema is the simpler sum: A$99.99 once, and that covers every Hema 4WD map in the app with no renewal. ExplorOz splits the cost into the app and the offline map, so the total depends on whether you want updates.", "Over four years, the EOTopo 2026 edition is the cheapest way into ExplorOz, but it is a single edition with no map updates. Annual access keeps the map current, and Pro Access adds live tracking, the web planner and GPX export."], ["Hema: one payment", "ExplorOz: app plus map access", "Four-year edition gets no updates"], {
      caption: "What each option costs on the Australian App Store, checked 21 December 2026. Totals assume no price changes.",
      head: ["Option", "First year", "Over four years"],
      rows: [
        ["Hema 4WD Maps", "A$99.99", "A$99.99"],
        ["Hema 4WD Maps plus one state topo map", "A$199.98", "A$199.98"],
        ["ExplorOz plus EOTopo 2026 4-Year Access", "A$139.98", "A$139.98, no map updates"],
        ["ExplorOz plus EOTopo Annual Access", "A$119.98", "A$299.95"],
        ["ExplorOz plus Pro Access", "A$159.98", "A$459.95"],
      ],
    }),
    section("Offline maps", ["Hema 4WD Maps arrives with its maps already in the 1.8 GB download: an Australia-wide 1:250,000 topographic base, the Hema Explorer Map and regional maps such as Great Desert Tracks, Cape York, the Victorian High Country, Fraser Island and the Flinders Ranges. Its last update refreshed the Great Desert Tracks and Simpson Desert maps and added the Nullarbor Plain. The style is close to Hema's paper maps, which many 4WD travellers already know.", "ExplorOz's listing says EOTopo maps are required for offline use, and once bought the whole Australian map downloads to the device. EOTopo is one seamless map across the country, built by the ExplorOz team, with sealed roads, unsealed roads and 4WD-only tracks styled differently, plus contours, dunes and escarpments."], ["Hema: maps preloaded", "ExplorOz: buy EOTopo first", "Both fully usable offline"]),
    section("Tracks, places and data", ["This is where ExplorOz pulls ahead. Its listing counts more than 100,000 places, from campsites and overnight stops to fuel, water, toilets and dump points, with reviews, photos and updates from other travellers, and track access notes on permits, restrictions, gates and closures. Remote features such as bores, airstrips and water sources are on the map.", "Hema's strength is the map itself rather than a places database: its touring and 4WD maps carry points of interest, but there is no list of places with reviews or recent updates from other travellers. If you want to read what others found at a camp last month, that is ExplorOz."], ["ExplorOz: 100,000+ places", "Track access, gates and closures", "Hema: map points, no reviews"]),
    section("Trip planning, navigation and GPX", ["Hema 4WD Maps lets you drop waypoints, plot routes, search place names, record tracklogs and share tracks and waypoints, and with the Memory-Map desktop software you can plan on a Windows PC or Mac. Memory-Map for All, the supported app, imports and exports marks, routes and tracks as GPX.", "ExplorOz Traveller offers route guidance and trip planning offline, GPS tracking and trip recording, a library of routes (formerly called Treks) and 3D terrain. GPX export, live tracking and the Traveller Web-App for planning on a computer come with Pro Access at A$99.99 a year."], ["Hema: waypoints and tracklogs", "Memory-Map handles GPX", "ExplorOz GPX needs Pro"]),
    section("Phones, tablets and computers", ["Both run on iPhone and iPad. Both listings point out that a Wi-Fi-only iPad has no built-in GPS, so a large-screen tablet on the dash needs a cellular model or an external Bluetooth GPS receiver. Neither App Store listing mentions Apple CarPlay.", "ExplorOz says its app purchase is platform specific, with Family Sharing on Apple devices, so moving between iPhone and Android means buying again. For Hema maps on a laptop, the Memory-Map software for Windows and Mac uses the same maps and overlays, with maps sold separately."], ["Wi-Fi iPads need an external GPS", "No CarPlay listed for either", "ExplorOz is bought per platform"]),
    section("Ratings and how current they are", ["On the Australian App Store, ExplorOz Traveller is rated 4.3 from 1,371 ratings and shipped versions in April and July 2026, including new subscription options and the EOTopo 2026 edition. Hema 4WD Maps is rated 3.9 from 1,797 ratings, and its latest version on the App Store, 2.4.2, dates from 7 September 2022.", "An app without updates can still work well, and some reviewers still call Hema their go-to map, but each new iOS release is a risk, as the iPad warning already shows. Memory-Map for All is rated 4.6 from 195 Australian ratings."], ["ExplorOz: 4.3, updated 2026", "Hema 4WD Maps: 3.9, last updated 2022", "Memory-Map for All: 4.6"]),
    section("Which to choose", ["Pick by how you travel and how long you will keep the app. The table gives a starting point."], undefined, {
      caption: "A starting point by type of traveller, based on listings checked 21 December 2026.",
      head: ["You are", "Choose", "Why"],
      rows: [
        ["Doing one big outback trip this year", "ExplorOz with EOTopo Annual Access", "Current map, places and track notes for A$119.98"],
        ["A long-time Hema paper map user", "Hema 4WD Maps or Memory-Map for All", "Familiar maps, one payment"],
        ["On a budget over several years", "Hema 4WD Maps", "A$99.99 with no renewals"],
        ["Planning on a computer and sharing tracks", "ExplorOz Pro Access", "Web planner, live tracking and GPX export"],
        ["Using an iPad on iOS 27", "ExplorOz, or Memory-Map for Hema maps", "Hema 4WD Maps does not support it"],
        ["Mostly on sealed roads", "Neither; a free offline map", "Topo detail is wasted on highways"],
      ],
    }),
    { ...section("Pair either one with AussieCamps for the stops", ["Hema and ExplorOz show the track; AussieCamps is for deciding where each day ends. We make it, and it maps 5,552 rest areas, 1,838 campgrounds, 1,393 dump points and 3,004 drinking water points from park agencies, road authorities and public datasets, with fees, facilities and access notes. Order your nights into a trip and it gives each leg's drive time and the forecast for your arrival day.", "It is not a substitute for either map app. It has no offline map, the map, directions and forecasts need signal, it runs on iPhone only and it has no traveller reviews, though place details stay readable on the phone when you lose coverage. It is free to download, with the AussieCamps Pass listed at A$3.99 to A$15.99."], ["Plan nights, water and dump points", "Use beside Hema or ExplorOz", "No offline map; iPhone only"]), cta: true },
    section("How we compared them", ["We read the Australian App Store listings for Hema 4WD Maps, ExplorOz Traveller, Memory-Map for All and Avenza Maps on 21 December 2026, read Hema's own page for its Memory-Map app, including their in-app purchase prices, ratings and version histories, and checked the Hema 4x4 Explorer listing in three countries. Four-year totals are simple sums of today's prices.", "Neither Hema nor ExplorOz paid to be in this comparison. If a price, map edition or app has changed, tell us through the support page and we will check it again."], ["Checked 21 December 2026", "App Store listings and version notes", "No paid placements"]),
  ],
  sources: [
    { label: "Hema 4WD Maps app by Memory-Map", url: "https://www.hemamaps.com/pages/hema-4wd-maps-app" },
    { label: "ExplorOz Traveller", url: "https://www.exploroz.com/traveller" },
    { label: "Memory-Map for All", url: "https://memory-map.com/" },
    { label: "Avenza Maps", url: "https://www.avenza.com/avenza-maps/" },
  ],
});
