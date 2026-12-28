import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Jurien Bay, Cervantes and Lancelin: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-jurien-bay-lancelin-facts.md. */
export const faq = [
  ["How much does it cost to camp at Sandy Cape?", "From $25 a night for a site in the main campground, booked online. There is no power or drinking water."],
  ["Can you free camp in Lancelin?", "No. The Shire of Gingin allows camping only in licensed parks or, for a few nights, on private land with permission. Infringements start at $100."],
  ["Are campfires allowed at Sandy Cape?", "Not until April 2027. Bring a gas stove, and check for a total fire ban before using it."],
  ["Can you camp at the Pinnacles?", "No. The desert is day use. Stay in Cervantes, about 20 minutes away, or at Sandy Cape."],
  ["When is the best time to camp in Jurien Bay?", "March to May for warm water and light wind. August to October is cooler, with wildflowers. In summer, plan the beach for the morning."],
] as const;

export default article({
  slug: "camping-jurien-bay-lancelin",
  publishAt: "2027-01-24",
  title: "Camping in Jurien Bay and Lancelin 2027: Sandy Cape From $25",
  description: "Camping in Jurien Bay, Cervantes and Lancelin: Sandy Cape from $25 a night, the $20 transit park, no-camping zones with $100 fines and WA park fees.",
  category: "Camping guides",
  region: "Western Australia",
  places: ["Jurien Bay", "Sandy Cape", "Cervantes", "Lancelin", "Ledge Point", "Green Head", "Geraldton"],
  imageAlt: "A boardwalk lookout above white dunes and turquoise water at Sandy Cape, near Jurien Bay",
  related: ["free-camping-near-perth", "perth-to-geraldton-kalbarri-drive", "free-camping-western-australia", "wa-wildflower-season-camping-australia", "kalbarri-coral-coast-camping", "rest-areas-western-australia-south-australia"],
  intro: "The camp everyone means on the Turquoise Coast is Sandy Cape, a sheltered bay north of Jurien where you can put the van a few steps from the water from $25 a night. You must book online and bring your own drinking water. Jurien Bay's transit park costs $20 if you want a shower. Lancelin, closer to Perth, has caravan parks but no legal roadside camping.",
  sections: [
    section("Booking Sandy Cape", [
      "The Shire of Dandaragan manages it. You can stay up to nine nights, check in from 11am and leave by 10am. There are eco-toilets but no power and no drinking water. Campfires are off until April 2027.",
      "Autumn is when Perth families compete for it. Bookings for 1 March to 31 May 2027 open on 1 February at 9am Perth time, so be online. In summer the sea breeze arrives after lunch and blows sand into everything, but mornings are glassy.",
    ], ["From $25 a night", "Nine nights at most", "1 February, 9am: autumn opens"]),
    section("If Sandy Cape is full", [
      "The Dandaragan Transit Park in Jurien Bay takes vans for up to three nights from $20, with showers and a dump point, on powered or unpowered sites. There are commercial parks in Jurien Bay, Cervantes and Green Head too.",
      "For bush rather than beach, Lesueur National Park has a small camp called Karda. Dogs stay home. WA park camping is $10.50, $16 or $21 an adult depending on what is there, and entry is $18 a vehicle, both since 18 December 2026.",
    ], ["Transit park: $20, three nights", "Karda: no dogs"], {
      caption: "Low-cost nights on the Turquoise Coast, from shire and Parks and Wildlife pages read on 28 December 2026.",
      head: ["Camp", "From", "Longest stay", "Showers"],
      rows: [
        ["Sandy Cape", "$25 a site", "9 nights", "No"],
        ["Dandaragan Transit Park", "$20 a site", "3 nights", "Yes"],
        ["National park camps", "$10.50 an adult", "Check booking page", "Usually no"],
        ["Ellendale Pool, near Geraldton", "Free", "5 days", "Check locally"],
      ],
    }),
    section("Lancelin and the fines", [
      "Lancelin is an easy first weekend from Perth, with dunes at the end of the main street and two caravan parks. Ledge Point, just south, has a bigger one. Kitesurfers arrive with the strong summer wind and love it.",
      "It is in the Shire of Gingin, which allows camping only in licensed parks, or on private land for up to three nights in 28 days. Penalties start at $100 and can reach $1,000. The Moore River stretch of Indian Ocean Drive is closed to camping as well.",
    ], ["Licensed parks only", "From $100 if caught"]),
    section("Distances that surprise people", [
      "Jurien Bay and Lancelin are both on the same coast road, but they are more than an hour apart. Trying to do both in a weekend wastes half of it.",
    ], ["Pick one end"], {
      caption: "From Jurien Bay by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Sandy Cape", "About 18 km", "About 18 min"],
        ["Cervantes", "About 27 km", "About 20 min"],
        ["Green Head", "About 32 km", "About 25 min"],
        ["The Pinnacles", "About 41 km", "About 30 min"],
        ["Lancelin", "About 108 km", "About 1 h 15 min"],
        ["Dongara", "About 131 km", "About 1 h 35 min"],
        ["Geraldton", "About 195 km", "About 2 h 20 min"],
        ["Perth", "About 218 km", "About 2 h 45 min"],
      ],
    }),
    section("Pinnacles, sea lions and lobster", [
      "Drive the Pinnacles loop at sunset when the limestone turns gold, then stay for the stars. Kangaroos are out on the road back, so go slowly. Sea lions live on the islands off Jurien and Green Head, and small boats run trips to swim near them.",
      "In Cervantes, the lobster shed sells lunch by the plate. From August to October, turn inland for wildflowers around Lesueur, one of the richest patches in the state.",
    ], ["Pinnacles at sunset", "Flowers: August to October"]),
    section("North towards Geraldton", [
      "Ellendale Pool, inland from Dongara, is a free stop beside a gorge with a five-day maximum. Do not put your head under the water, because of the amoeba warning signs there in warm weather. Coronation Beach, past Geraldton, is a windsurfers' camp run by its shire for a small nightly fee.",
      "Fill up with drinking water in town each time. North of Dongara you will not find much of it beside a campsite.",
    ], ["Ellendale: free, keep your head dry", "Fill water in town"]),
    { ...section("Time the wind on the Turquoise Coast", [
      "Sea breeze is the real booking decision here. In AussieCamps, put Sandy Cape, Cervantes and Ledge Point side by side and compare the afternoon wind for your dates. Dump points in Jurien Bay, Cervantes, Green Head and Lancelin are on the same map.",
      "The shire handles Sandy Cape bookings. AussieCamps works on iPhone.",
    ], ["Compare afternoon wind", "Dump points in four towns"]), cta: true },
  ],
  sources: [
    { label: "Shire of Dandaragan: Sandy Cape Recreation Park", url: "https://www.dandaragan.wa.gov.au/" },
    { label: "Shire of Gingin: camping and caravanning", url: "https://www.gingin.wa.gov.au/" },
    { label: "Parks and Wildlife Service WA: camping fees", url: "https://exploreparks.dbca.wa.gov.au/" },
    { label: "Shire of Irwin and City of Greater Geraldton visitor pages", url: "https://www.cgg.wa.gov.au/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
