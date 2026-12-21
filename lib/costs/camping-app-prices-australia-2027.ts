import { article, section } from "@/lib/drives/helpers";

export const faq = [
  ["Which camping apps are free in Australia?", "CamperMate and Hipcamp are free to download, and Hipcamp charges for the stays you book. AussieCamps and Full Range Camping are free to download with paid upgrades, and CAMPS gives a seven-day free trial before its yearly fee. WikiCamps is paid, at A$9.99 once."],
  ["How much is WikiCamps in 2027?", "A$9.99, paid once for iPhone or once for Android, with no subscription. The New Zealand app is a separate purchase."],
  ["How much is the CAMPS app (Camps Australia Wide)?", "Seven days free, then A$14.99 a year, which you can cancel at any time. We read the price on the Camps Australia Wide site on 19 December 2026."],
  ["Which camping app has a free trial and an annual subscription?", "CAMPS (Camps Australia Wide) has a seven-day free trial and then A$14.99 a year. Full Range Camping's Premium is a yearly membership or a lifetime purchase, and ExplorOz sells yearly map access as an in-app purchase."],
] as const;

export default article({
  slug: "camping-app-prices-australia-2027", publishAt: "2026-12-25", listicle: true,
  title: "Camping App Prices Australia 2027: WikiCamps, CAMPS, CamperMate and More Compared",
  description: "What each Australian camping app costs in 2027: WikiCamps A$9.99 once, CAMPS A$14.99 a year after a free trial, CamperMate and Hipcamp free, Full Range and ExplorOz memberships, and AussieCamps.",
  category: "App guides", region: "Australia",
  places: ["WikiCamps", "CAMPS Australia Wide", "CamperMate", "Hipcamp", "Full Range Camping", "ExplorOz", "AussieCamps"],
  imageAlt: "Tents and camp chairs on the Freemans camping ground at Wybung on the New South Wales Central Coast",
  intro: "Australian camping apps cost anything from nothing to about A$100 a year. WikiCamps is A$9.99 once, CAMPS (Camps Australia Wide) is seven days free and then A$14.99 a year, CamperMate and Hipcamp are free to download, and Full Range Camping and ExplorOz sell yearly memberships or upgrades. The table below compares what each app costs, what the money gets you and whether it shows ads, from the App Store and each developer's site, read on 20 October and 19 December 2026. We make AussieCamps, which is in the table too.",
  related: ["best-camping-app-australia", "is-wikicamps-free", "is-wikicamps-worth-it", "wikicamps-alternatives", "best-free-camping-apps-australia", "best-campsite-booking-apps-australia"],
  sections: [
    section("What each app costs in 2027", ["Prices fall into three groups. One-off purchases, where WikiCamps is the main example, cost the most on day one and nothing after. Subscriptions and memberships, such as CAMPS, Full Range Camping Premium and ExplorOz's map access, cost less to start but renew every year. Free apps either earn from bookings, like Hipcamp, or from ads and optional extras.", "The cheapest choice depends on how long you travel. For a two-week holiday, a free app or a short subscription costs least. For someone on the road every year, a one-off purchase or a yearly plan works out cheaper over time. Prices below are in Australian dollars from the Australian App Store and the developers' own sites."], ["One-off, subscription or free", "Short trip: free or short plans", "Every year: one-off or yearly"], {
      caption: "Camping app prices in Australia. App Store AU listings read 20 October 2026; WikiCamps and CAMPS prices re-read on their sites on 19 December 2026. Prices can change.",
      head: ["App", "Price", "Type of payment"],
      rows: [
        ["WikiCamps Australia", "A$9.99 per platform", "One-off purchase, no subscription"],
        ["CAMPS (Camps Australia Wide)", "7 days free, then A$14.99 a year", "Yearly subscription"],
        ["CamperMate", "Free, with optional in-app purchases", "Free with ads"],
        ["Hipcamp", "Free app; you pay for each stay you book", "Pay per booking"],
        ["Full Range Camping", "Free; Premium A$49.99 a year or A$99.99 lifetime", "Free tier plus membership"],
        ["ExplorOz Traveller", "A$59.99 upfront; topo maps and Pro access extra", "Upfront plus in-app purchases"],
        ["AussieCamps", "Free download; AussieCamps Pass from A$3.99 to A$15.99", "Weekly Pass or one-off lifetime Pass, no ads"],
      ],
    }),
    section("WikiCamps: pay once, then ads", ["WikiCamps Australia costs A$9.99, paid once, and its site says there are no subscriptions. One purchase covers one platform, so moving from Android to iPhone means buying it again, and WikiCamps New Zealand is a separate app with its own price.", "What you get is the largest user-built list of Australian camps, with reviews and photos from other travellers and up to three trips available without signal. The trade-offs are ads inside the paid app and an account you need to stay signed in to. The guide on whether WikiCamps is free covers the details."], ["A$9.99 once per platform", "Ads stay after you pay", "Account required"]),
    section("CAMPS: free trial, then yearly", ["CAMPS, the app from Camps Australia Wide, is free to try for seven days and then costs A$14.99 a year, which you can cancel any time. Its team has been on the road since 1992, and the company says it visits and checks its listed sites itself, with no paid listings.", "In the first year it costs A$5 more than WikiCamps, and over three years about A$45, against WikiCamps' A$9.99 once. Offline maps and full site information are part of the paid access."], ["7 days free, then A$14.99 a year", "Checked sites, no paid listings", "About A$45 over three years"]),
    section("Free apps: CamperMate and Hipcamp", ["CamperMate is free to download and covers Australia and New Zealand, with community reviews and photos and some optional in-app purchases. It shows ads. Hipcamp's app is free too, but Hipcamp is a booking marketplace for private land, glamping and farm stays, so what you pay is the price of each stay you book.", "Free apps are the right starting point for a short trip. The free camping apps guide compares what each one shows without paying, which matters more than the price if you mainly want free camps and rest areas."], ["CamperMate: free, with ads", "Hipcamp: pay per booking", "Fine for a short trip"]),
    section("Memberships: Full Range Camping and ExplorOz", ["Full Range Camping, formerly FreeRange Camping, is free to use with a Premium membership at A$49.99 a year or A$99.99 for life on the App Store. Premium adds offline access to the listings and member discounts, and the app also carries house sitting and Help Out listings.", "ExplorOz Traveller is A$59.99 upfront and aimed at four-wheel drivers and remote travel. Its EOTopo topographic maps, needed for offline use, and its Pro access are sold separately as in-app purchases, with yearly options. It is the most expensive app here and the most detailed for tracks and remote areas."], ["Full Range Premium: A$49.99 a year", "ExplorOz: A$59.99, maps extra", "Best for remote 4WD trips"]),
    { ...section("AussieCamps: free to download, no ads, no login", ["AussieCamps is free to download. Searching the map, and booking hotels, motels, holiday parks and tours through our partner BookEasy, cost nothing. Campgrounds, rest areas, dump points, water, national parks, guides, collections and trips need the AussieCamps Pass, a weekly subscription or a one-off lifetime purchase, with in-app purchases listed at A$3.99 to A$15.99 on the Australian App Store.", "There are no ads and no account, so the app cannot log you out at a camp with no signal, and saved places sync through iCloud. AussieCamps lists 1,838 campgrounds, 5,552 rest areas and 1,393 dump points from park agencies, road authorities and public datasets, and place details are stored on the phone. It runs on iPhone only and has no traveller reviews, which is the main reason some campers keep WikiCamps as well."], ["Free download, Pass from A$3.99", "No ads, no account", "iPhone only, no reviews"]), cta: true },
    section("Which one is cheapest for your trip", ["For a one or two-week holiday, start with a free app or a short AussieCamps Pass, and only pay for something bigger if it misses places you need. For a gap year or a working holiday, a one-off purchase such as WikiCamps or an AussieCamps lifetime Pass costs the same whether you travel for three months or three years.", "For grey nomads on the road every year, compare a one-off purchase with A$14.99 a year for CAMPS or A$49.99 for Full Range Premium over the years you expect to travel. Many travellers use two apps together: one for reviews and one for official data and trip planning."], ["Short holiday: free or short Pass", "Long trip: one-off purchase", "Many people use two apps"]),
  ],
  sources: [
    { label: "WikiCamps Australia: pricing", url: "https://www.wikicamps.com.au/" },
    { label: "Camps Australia Wide: the Camps App", url: "https://www.campsaustraliawide.com/app/" },
    { label: "CamperMate", url: "https://campermate.com/" },
    { label: "Hipcamp Australia", url: "https://www.hipcamp.com/en-AU" },
    { label: "Full Range Camping: Premium membership", url: "https://www.fullrangecamping.com.au/" },
    { label: "ExplorOz: Traveller app", url: "https://www.exploroz.com/traveller" },
  ],
});
