import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Mandurah and Dwellingup: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-mandurah-dwellingup-facts.md. */
export const faq = [
  ["Can you camp for free in Mandurah?", "Not in the city. The nearest free stop is the RV area in Pinjarra, for 24 hours. Mandurah requires approval for camping outside caravan parks."],
  ["Do you need to book Lane Poole Reserve?", "Yes, book online with Parks and Wildlife. Weekends and school holidays go quickly."],
  ["Can you have a campfire at Lane Poole Reserve?", "Not during the summer restrictions. In the cooler months it depends on the camp and the day's fire danger."],
  ["Are dogs allowed at Lane Poole?", "Yes, on a lead. They are not allowed at Martins Tank in Yalgorup National Park."],
  ["How far is Dwellingup from Perth?", "Around an hour and a quarter by car, and about 45 minutes from Mandurah."],
] as const;

export default article({
  slug: "camping-mandurah-dwellingup",
  publishAt: "2027-09-20",
  title: "Camping in Mandurah and Dwellingup 2027: River, Lake and Forest",
  description: "Camping near Mandurah: Herron Point on the estuary at $27.50, Lane Poole Reserve on the Murray River, a free 24-hour RV stop in Pinjarra and the local fines.",
  category: "Camping guides",
  region: "Western Australia",
  places: ["Mandurah", "Dwellingup", "Lane Poole Reserve", "Herron Point", "Pinjarra", "Yalgorup National Park"],
  imageAlt: "Red carriages and a yellow station building of the Hotham Valley Railway in Dwellingup, Western Australia",
  related: ["free-camping-near-perth", "free-camping-near-bunbury-busselton", "perth-to-margaret-river-drive", "free-camping-western-australia", "caravan-park-cabins-australia", "rest-areas-western-australia-south-australia"],
  intro: "An hour south of Perth you can go crabbing at breakfast and be in jarrah forest for lunch. Mandurah has the caravan parks and the estuary. For a real camp, book Herron Point, a waterside spot the Shire of Murray rents for $27.50 a site, or go up to Dwellingup and sleep by the river in Lane Poole Reserve. Vans with a toilet can use a free 24-hour stop in Pinjarra.",
  sections: [
    section("Lane Poole Reserve: which camp to book", [
      "All the camps are near the Murray River and share pine or jarrah shade, but not the same crowd. Baden Powell is first after the entrance, with the busiest swimming hole. Charlies Flat is the next step down in size. Nanga Mill and Nanga Townsite, further in, are better for tents and early nights.",
      "A leashed dog can come. Phones do not work, so agree on a meeting place with friends before you leave Dwellingup. Fires are banned over summer, and Parks and Wildlife expects a booking.",
    ], ["Baden Powell: busiest", "Nanga: quieter", "No phone signal"]),
    section("Herron Point on the estuary", [
      "This is the local secret that is not secret any more. You camp near the water of the Harvey Estuary at $27.50 a site and wade out for blue swimmer crabs. The shire allows five nights in any 21 days, booked online.",
      "Mosquitoes breed in the salt marsh and carry Ross River virus in this district. Long sleeves at dusk are not optional. Crab rules, including size, bag limit and closed season, change, so read the Fisheries page that week.",
    ], ["$27.50 a site", "5 nights in 21 days", "Cover up at dusk"], {
      caption: "Camps near Mandurah that are not caravan parks, from council and Parks and Wildlife information read on 28 December 2026.",
      head: ["Camp", "Setting", "Dogs", "Good to know"],
      rows: [
        ["Herron Point", "Estuary", "Check when booking", "$27.50 a site"],
        ["Lane Poole camps", "River and forest", "On a lead", "No phone coverage"],
        ["Martins Tank", "Lake in coastal bush", "No", "Yalgorup National Park"],
        ["Pinjarra RV stop", "Town car park", "Yes", "24 hours, vans only"],
      ],
    }),
    section("Free overnight in Pinjarra", [
      "The Shire of Murray has a designated spot at 21 Pinjarra-Williams Road with about fifteen bays and a dump point. A report from 2024 gave the limit as 24 hours, with a 28-day gap before you return. Read the sign for current terms.",
      "Everywhere else in the shire you must be in a caravan park or that area, or risk a $100 fine. The City of Mandurah also requires approval to camp outside a caravan park, which rules out the foreshore.",
    ], ["24 hours, then move on", "$100 outside marked areas"]),
    section("Where each place is", [
      "Dwellingup is a scenic drive up the scarp. Allow longer with a caravan, since the road past Pinjarra bends and climbs, and log trucks use it.",
    ], ["Go early on Fridays"], {
      caption: "From central Mandurah by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Pinjarra", "About 20 km", "About 20 min"],
        ["Herron Point", "About 32 km", "About 25 min"],
        ["Dwellingup", "About 43 km", "About 45 min"],
        ["Baden Powell, Lane Poole", "About 53 km", "About 1 h"],
        ["Lake Navarino, Waroona", "About 56 km", "About 1 h"],
        ["Martins Tank", "About 63 km", "About 1 h 10 min"],
        ["Perth", "About 73 km", "About 1 h"],
      ],
    }),
    section("Caravan parks and the lake alternative", [
      "Mandurah has two or three parks that work for families who want a pool, a dump point and dolphins off the jetty. In Dwellingup the caravan park is small and close to the pub, the bakery and the trail centre.",
      "If Lane Poole is booked out, try the lake at Navarino near Waroona, which has skiing, kayaks and powered sites. It is the backup most people only find on the drive home.",
    ], ["Dwellingup park: walk to the pub", "Navarino when Lane Poole is full"]),
    section("Trails, thrombolites and trains", [
      "Dwellingup has become a mountain bike town, with tracks starting at the visitor centre and bikes for hire. Canoe hire on the Murray is best from spring, before the river slows down.",
      "Down the coast, stop at Lake Clifton to see the thrombolites, rounded living rocks that very few places on earth have. The Hotham Valley railway runs tourist trains from Dwellingup on selected days.",
    ], ["Hire a bike in Dwellingup", "Thrombolites at Lake Clifton"]),
    section("Fire, heat and the right month", [
      "The forest gets closed when the danger rating climbs, sometimes at a few hours' notice. Look at the emergency map each morning from December to March and know which road leads out.",
      "April, May, October and November are the best months: warm days, cool nights and legal campfires at times.",
    ], ["Check closures each morning", "Autumn and spring win"]),
    { ...section("Leave Perth with a second choice", [
      "Lane Poole sells out on most warm weekends. Before you go, use AussieCamps to line up Herron Point or Navarino as the plan B, with driving time from where you are. Look at the fire weather for the forest and the wind on the estuary, because they often point in different directions.",
      "No signal at the river means doing this at home. The app is for iPhone.",
    ], ["Plan B before you leave", "No signal in the valley"]), cta: true },
  ],
  sources: [
    { label: "Shire of Murray: camping and RV areas", url: "https://www.murray.wa.gov.au/" },
    { label: "City of Mandurah: caravans and camping", url: "https://www.mandurah.wa.gov.au/" },
    { label: "Parks and Wildlife Service WA: Lane Poole Reserve", url: "https://exploreparks.dbca.wa.gov.au/park/lane-poole-reserve" },
    { label: "Emergency WA: warnings and incidents", url: "https://www.emergency.wa.gov.au/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
