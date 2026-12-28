import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Ballina and Lennox Head: uncovered demand south of Byron (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-ballina-lennox-head-facts.md. */
export const faq = [
  ["Can caravans stay at Flat Rock Tent Park?", "It is set up for tents, camper trailers and campervans on unpowered sites. We could not confirm that caravans are accepted, so call the park first."],
  ["Is there free camping in Ballina?", "We found none that is legal in town. The cheapest options are Nimbin Showground at $15 for one and Lismore Showground at $25."],
  ["What is the best caravan park in Ballina for families?", "Shaws Bay, because of its calm swimming. The parks on the highway side have more playgrounds and pools."],
  ["Can I take a dog camping in Ballina?", "Shaws Bay takes dogs on some sites. Most coastal parks restrict them in school holidays, so confirm the dates."],
  ["Is Ballina cheaper than Byron Bay for camping?", "Usually, and easier to book. It is about 35 minutes away, so a day trip to Byron still works."],
] as const;

export default article({
  slug: "camping-ballina-lennox-head",
  publishAt: "2027-03-08",
  title: "Camping in Ballina and Lennox Head 2027: Tent Park, River and Showgrounds",
  description: "Camping in Ballina and Lennox Head: a tent and campervan park by the beach from $38, showgrounds at Nimbin and Lismore from $15, and why sleeping at the beach is risky.",
  category: "Camping guides",
  region: "New South Wales",
  places: ["Ballina", "Lennox Head", "Flat Rock", "Lismore", "Nimbin", "Evans Head"],
  imageAlt: "Lennox Head Beach looking south to the headland, with surf and grassy dunes",
  related: ["camping-byron-bay", "byron-noosa-gold-coast-campervan-rules", "brisbane-to-byron-bay-drive", "camping-in-yamba", "sydney-to-byron-bay-drive", "free-camping-new-south-wales"],
  intro: "Half an hour south of Byron Bay you get the same surf with room to park. The camp to know is Flat Rock Tent Park, between Ballina and Lennox Head, a grassy site above the ocean for tents and campervans, from $38. River lovers stay at Shaws Bay. If the coast is too dear, the showgrounds at Nimbin and Lismore take campers for $15 to $25 a night.",
  sections: [
    section("Flat Rock, the tent park", [
      "Sites are unpowered and grassy, with a path to the beach and nothing built in between. It caters for tents, camper trailers and campervans, with hot showers, barbecues and an outdoor kitchen. You hear waves, not air conditioners.",
      "It is also exposed, so peg everything and pick the most sheltered corner if a southerly is forecast. Surfers paddle out at the point, while children should swim at the patrolled beaches.",
    ], ["From $38, unpowered", "Ask before bringing a caravan", "Peg well: it is exposed"]),
    section("Choosing between river, lake and surf", [
      "Shaws Bay in East Ballina has a sheltered tidal pool for small children and lets dogs stay on some sites. Lennox Head's Reflections park is on Lake Ainsworth, tea-coloured from the paperbarks and warm. Ballina's own park sits on the Richmond River in the centre, close to the club and shops.",
      "There are private parks as well, along the highway side, with pools and jumping pillows. They are cheaper for families in a caravan and further from the sand.",
    ], ["Shaws Bay: safe swimming", "Lake Ainsworth: warm water", "Town park: walk to dinner"], {
      caption: "From central Ballina by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Flat Rock", "About 6 km", "About 8 min"],
        ["Lennox Head", "About 12 km", "About 16 min"],
        ["Lismore", "About 33 km", "About 35 min"],
        ["Byron Bay", "About 37 km", "About 35 min"],
        ["Evans Head", "About 41 km", "About 35 min"],
        ["Nimbin", "About 63 km", "About 1 h 5 min"],
        ["Woody Head", "About 90 km", "About 1 h 10 min"],
        ["Brisbane", "About 187 km", "About 2 h 20 min"],
      ],
    }),
    section("Showgrounds: the cheap option in the hills", [
      "Nimbin Showground charges $15 for one person or $25 for a couple and lets you stay a week. You wake up under rainforest hills a short walk from the main street. Lismore's is $25 a night or $140 a week, on flat ground beside the city.",
      "Both close for events. Lismore shuts from 15 to 31 October for the show and again from 18 December to 8 January. Lismore also floods, badly, so do not stay there with heavy rain in the forecast.",
    ], ["Nimbin: $15 single", "Lismore closes over Christmas", "Never camp in a flood warning"], {
      caption: "Budget nights near Ballina, from the operators' pages and listings read on 28 December 2026.",
      head: ["Place", "Price", "Limit", "Closed"],
      rows: [
        ["Nimbin Showground", "$15 single, $25 couple", "7 nights", "During events"],
        ["Lismore Showground", "$25, or $140 a week", "Ask", "15 to 31 Oct, 18 Dec to 8 Jan"],
        ["Flat Rock Tent Park", "From $38", "Ask", "No"],
      ],
    }),
    section("Sleeping in the car by the beach", [
      "We could not find a Ballina council page that allows it, and the signs in beach car parks say no. In August 2025 the authorities cleared a long-running camp at Lennox Head, so patrols are paying attention. Just north, Byron Shire fines $110.",
      "If you are only tired, use a highway rest area. New Italy and Woodburn are half an hour south on the M1.",
    ], ["Assume no at beach car parks", "Rest areas at Woodburn and New Italy"]),
    section("What the coast here is good for", [
      "Walk or ride the shared path from Ballina to Lennox Head along the cliffs, with whales offshore in winter. Climb Pat Morton lookout at sunrise when the surfers are out. The Big Prawn makes a fine meeting point and nothing more.",
      "On a rainy day, go up to Nimbin, Minyon Falls or the Bangalow market. The road climbs steeply, so leave the caravan behind.",
    ], ["Coastal path with whales in winter", "Leave the van for the hills"]),
    section("Timing and practical stuff", [
      "Prices double at Christmas and Easter and settle in February, when the sea is warmest. Ticks are common in long grass from spring, so check children and dogs at night.",
      "Dump points are at the BP travel centre off the highway, Lismore Showground and Evans Head.",
    ], ["February: warm and cheaper", "Check for ticks"]),
    { ...section("A quieter plan than Byron Bay", [
      "Start with the drive, because Byron's traffic is what you are avoiding. AussieCamps lists the camps from Evans Head to Lennox with the distances between them, so you can put surf, river and one hinterland night in the right order.",
      "Check the river level and rain warnings before adding Lismore. The app is made for iPhone.",
    ], ["Order coast and hinterland", "Watch the rain at Lismore"]), cta: true },
  ],
  sources: [
    { label: "Flat Rock Tent Park", url: "https://flatrockcamping.com.au/" },
    { label: "Reflections Holidays: Shaws Bay", url: "https://reflectionsholidays.com.au/" },
    { label: "Nimbin Showground", url: "https://www.nimbinshowground.com/" },
    { label: "Lismore Showground", url: "https://www.lismoreshow.com/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
