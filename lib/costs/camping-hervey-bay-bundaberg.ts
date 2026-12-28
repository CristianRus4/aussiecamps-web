import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Hervey Bay and Bundaberg: the most searched uncovered free camping town in Australia (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-hervey-bay-bundaberg-facts.md. */
export const faq = [
  ["Can you camp for free in Hervey Bay?", "Yes, for 48 hours at the visitor information centre, if your vehicle is self-contained and you have the free council permit. Tents are not allowed there."],
  ["Is there free camping in Bundaberg?", "Not overnight in the city. Sharon Gorge, Childers, Apple Tree Creek and Gin Gin nearby allow up to 20 hours."],
  ["Can you still free camp at Workmans Beach in Agnes Water?", "No. The council lists it as a day-use area only."],
  ["Which council caravan park in Hervey Bay is best for walking to shops?", "Torquay or Scarness. Both are on the esplanade with cafes across the road."],
  ["When is the best time to camp in Hervey Bay?", "August to October for whales and dry weather. Turtle season at Bundaberg runs from November to March, when it is hot and humid."],
] as const;

export default article({
  slug: "camping-hervey-bay-bundaberg",
  publishAt: "2027-01-26",
  title: "Camping in Hervey Bay and Bundaberg 2027: Free Stops and Beach Parks",
  description: "Camping in Hervey Bay and Bundaberg: free 48-hour RV stops and who qualifies, council beachfront parks, fees at QPWS beach camps and why Agnes Water closed its free site.",
  category: "Camping guides",
  region: "Queensland",
  places: ["Hervey Bay", "Bundaberg", "Maryborough", "Burrum Heads", "Childers", "Bargara", "Agnes Water"],
  imageAlt: "The long wooden Urangan Pier in Hervey Bay, seen from the sand at low tide",
  related: ["free-camping-queensland", "kgari-fraser-island-camping-permits", "brisbane-to-noosa-hervey-bay-drive", "whale-watching-marine-wildlife-camping-australia", "cooloola-teewah-beach-camping", "free-camping-near-brisbane"],
  intro: "If your van is self-contained, the Fraser Coast is one of the more generous parts of Queensland. The council runs a string of free stops, including one at the Hervey Bay visitor centre, and lets you stay 20 or 48 hours. Tents and basic campers do better at one of its four beachfront parks, where the grass ends at the sand. Bundaberg is stricter by the sea but has 20-hour stops inland.",
  sections: [
    section("Free stops run by Fraser Coast Council", [
      "Each place has its own time limit and its own idea of who may use it. At the visitor centre in Hervey Bay you need a free permit and a vehicle that holds its own waste, and there is no water, tents, fires or generators. Howard asks for no permit but gives you only 20 hours.",
      "A council fact sheet put the fine for getting it wrong at $154. Signs win over anything you read online, this page included.",
    ], ["Get the permit first", "Self-contained means a toilet and tanks", "Leave on time"], {
      caption: "Selected free stops around Hervey Bay and Maryborough, from Fraser Coast Regional Council's list read on 28 December 2026.",
      head: ["Stop", "Limit", "Self-contained only", "Permit"],
      rows: [
        ["Hervey Bay Information Centre", "48 hours", "Yes", "Yes, free"],
        ["Alan and June Brown Car Park, Maryborough", "48 hours", "Check sign", "Yes, free"],
        ["Steley Street, Howard", "20 hours", "Yes", "No"],
        ["Petrie Park and Tiaro Memorial Park", "48 hours", "Check sign", "Check sign"],
        ["Teebar", "7 nights", "Check sign", "Check sign"],
      ],
    }),
    section("Council beachfront parks", [
      "Burrum Heads, Torquay, Scarness and Pialba are owned by the council and share the same formula: simple, clean, and across the path from the water. Torquay and Scarness put you among the cafes. Burrum Heads, on a river mouth to the north, is where people go to fish.",
      "Whale season, from late July to October, fills them midweek as well as on weekends. In summer the bay is flat and warm, though stingers and heat make shade more valuable than a view.",
    ], ["Torquay for cafes", "Burrum Heads for fishing", "Book ahead for whale season"]),
    section("How far everything is", [
      "Hervey Bay and Bundaberg look like neighbours on a map and are more than an hour and a half apart. Choose one, or split your nights around Childers and Woodgate, which are in the middle.",
    ], ["Childers splits the drive"], {
      caption: "From central Hervey Bay by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Burrum Heads", "About 34 km", "About 30 min"],
        ["Maryborough", "About 36 km", "About 35 min"],
        ["Childers", "About 68 km", "About 55 min"],
        ["Woodgate", "About 103 km", "About 1 h 25 min"],
        ["Bundaberg", "About 119 km", "About 1 h 35 min"],
        ["Bargara", "About 130 km", "About 1 h 50 min"],
        ["Agnes Water", "About 236 km", "About 3 h"],
        ["Brisbane", "About 287 km", "About 3 h 45 min"],
      ],
    }),
    section("Bundaberg: 20 hours inland, paid by the sea", [
      "The council allows a 20-hour stay for self-contained vehicles at Sharon Gorge and Crescent Street in Childers, and lists Apple Tree Creek, Gin Gin and Yandaran at the same limit. Hinkler Lions Park in the city has water and a dump point but is for daytime only, from 5.30am to 6.30pm.",
      "On the coast you pay. Elliott Heads, Burnett Heads, Moore Park Beach and Miara have council holiday parks, and Norval Park takes tents and camper trailers for a fee.",
    ], ["Hinkler Lions: day use only", "Gin Gin has water and a dump point", "Beach stays are paid"]),
    section("Camping in a national park", [
      "Queensland Parks charges $7.75 a person or $31 a family per night, and you book before you arrive. Burrum Point, close to Woodgate, has cold showers and toilets but needs a high-clearance 4WD, and caravans cannot get in. Kinkuna is wilder still and also for four-wheel drives. Wongi Waterholes, in the forest off the highway, suits a hot day.",
      "K'gari, across the strait, needs its own vehicle and camping permits. The K'gari camping permits guide covers that trip.",
    ], ["$7.75 a person", "Woodgate camps: 4WD only", "Book online first"]),
    section("The free camp at Agnes Water has gone", [
      "Older posts still recommend sleeping at Workmans Beach. The council now lists it for day use only, with no overnight stays. In Agnes Water and Seventeen Seventy, book one of the holiday parks instead, and do it early for any school break.",
    ], ["Workmans Beach: no overnight stays"]),
    section("Two good days without a tour", [
      "In Bundaberg, turtles come ashore at Mon Repos from November to March. Tours for this season run from 7 November 2026 to 21 March 2027 and tickets went on sale in June, so check seats before planning the rest. From late January you may see hatchlings. The rum distillery is five minutes from the centre.",
      "In Hervey Bay, walk the Urangan Pier at dusk with a fishing line, then ride the esplanade path as far as your legs want. It is flat for its whole length.",
    ], ["Mon Repos: buy tickets early", "Esplanade path is flat"]),
    { ...section("Sort the stops by what your van has", [
      "Fraser Coast's rules turn on one question, whether you carry a toilet and tanks. In AussieCamps, look at the facilities at each stop between Tiaro and Gin Gin and mark the ones you can legally use. Then add a dump point: the Hervey Bay one was out of service when we looked, so Maryborough or Childers may be the better plan.",
      "AussieCamps is an iPhone app. Permits come from the council.",
    ], ["Mark stops you qualify for", "Plan a dump point inland"]), cta: true },
  ],
  sources: [
    { label: "Fraser Coast Regional Council: camping and RV stops", url: "https://www.frasercoast.qld.gov.au/" },
    { label: "Bundaberg Regional Council: RV and caravan stops", url: "https://www.bundaberg.qld.gov.au/" },
    { label: "Gladstone Regional Council: camping", url: "https://www.gladstone.qld.gov.au/camping" },
    { label: "Queensland Parks: Mon Repos turtle tours", url: "https://parks.qld.gov.au/parks/mon-repos/attractions/mon-repos-turtle-encounter-tours" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
