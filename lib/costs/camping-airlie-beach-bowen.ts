import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Airlie Beach and Bowen: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-airlie-beach-bowen-facts.md. */
export const faq = [
  ["Is there free camping in Airlie Beach?", "No. The nearest free stop is in Proserpine, for fully self-contained vehicles, from April to November."],
  ["How much does it cost to camp on a Whitsunday island?", "$7.75 a person or $31 a family a night, plus the boat transfer, which costs far more than the site."],
  ["Where can I put up a tent for free near Airlie Beach?", "Collinsville RV Park accepts tents, but it is about two hours away. Closer to Airlie, expect to pay."],
  ["Is Bowen better than Airlie Beach for camping?", "For swimming, space and price, yes. Airlie is better for reef tours, restaurants and going without a car."],
  ["Can you swim in Airlie Beach in summer?", "Use the free stinger-free lagoon. In the sea, wear a full suit from November to May and stay out of estuaries at any time of year."],
] as const;

export default article({
  slug: "camping-airlie-beach-bowen",
  publishAt: "2027-02-06",
  title: "Camping in Airlie Beach and Bowen 2027: Parks, RV Stops, Island Camps",
  description: "Camping in Airlie Beach and Bowen: why the free RV stops are inland, Proserpine's April to November rule, council parks from $30 and Whitsunday island camps at $7.75.",
  category: "Camping guides",
  region: "Queensland",
  places: ["Airlie Beach", "Bowen", "Proserpine", "Collinsville", "Lake Proserpine", "Shute Harbour"],
  imageAlt: "Airlie Beach from the hill, with palm trees, the main street and turquoise water beyond",
  related: ["free-camping-near-townsville-mackay", "brisbane-to-airlie-beach-drive", "airlie-beach-to-cairns-drive", "safe-swimming-queensland-crocodiles-stingers", "cyclone-flood-season-camping-australia", "free-camping-queensland"],
  intro: "Airlie Beach itself has no free camping. You either pay for a holiday park near the marina or sleep half an hour away in Proserpine or an hour north in Bowen, where the beaches are better and the sites cheaper. The exception is on the water: a campsite on a Whitsunday island costs $7.75 a person. In the wet months from November to May, wherever you stay, plan for stingers, storms and heat.",
  sections: [
    section("Three towns, three budgets", [
      "Airlie is for boats and nightlife. Bowen is for swimming: Horseshoe Bay and Rose Bay are small, clear coves you can walk between. Proserpine is a sugar town with a supermarket, a free stop in season and a road out to the lake.",
      "If the reef trip leaves at seven, sleep in Airlie that one night. The rest of the week can be somewhere that costs half as much.",
    ], ["Airlie: one night before a tour", "Bowen: swimming bays", "Proserpine: supplies"], {
      caption: "From Airlie Beach by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Shute Harbour", "About 11 km", "About 12 min"],
        ["Proserpine", "About 25 km", "About 25 min"],
        ["Conway Beach", "About 38 km", "About 35 min"],
        ["Lake Proserpine", "About 50 km", "About 45 min"],
        ["Hydeaway Bay", "About 59 km", "About 1 h 15 min"],
        ["Bowen", "About 79 km", "About 1 h 5 min"],
        ["Mackay", "About 149 km", "About 2 h"],
        ["Collinsville", "About 159 km", "About 2 h 5 min"],
      ],
    }),
    section("Free RV stops: Proserpine and Collinsville", [
      "The Proserpine stop on Main Street works from 1 April to 30 November only. You get 48 hours, and your vehicle must have a built-in toilet, shower and sink. You check in with a QR code, and there is water and a dump point. It closed in 2023 and the council voted in October 2025 to reopen it for each dry season, so older pages that say it is gone are out of date. Confirm the opening dates before you rely on it.",
      "Collinsville is open all year, for 72 hours, with hot showers and toilets, and tents are fine. It is two hours inland, so it is a stop on the way west rather than a base for the islands.",
    ], ["Proserpine: 1 April to 30 November", "Collinsville: tents allowed", "Confirm the opening dates"], {
      caption: "Whitsunday council stops and parks, from council pages read on 28 December 2026.",
      head: ["Place", "Cost", "Stay", "Who"],
      rows: [
        ["Proserpine RV Park", "Free", "48 hours, April to November", "Fully self-contained"],
        ["Collinsville RV Park", "Free", "72 hours, all year", "Anyone, tents too"],
        ["Queens Beach, Bowen", "From $30", "Booked nights", "Anyone"],
        ["Lake Proserpine", "Paid", "Booked nights", "Anyone"],
      ],
    }),
    section("Bowen's caravan parks", [
      "Queens Beach, run by the council, has more than 80 powered sites and long flat sand for dog walkers and kite flyers. Rose Bay's park is tiny and near the best snorkelling, at $50 in the low season and $59 in the high. NRMA has a larger one with a pool from about $42.",
      "Farm workers and southern retirees fill the place from May to September. In January it is half empty, for reasons your thermometer will explain.",
    ], ["Queens Beach: council run", "Rose Bay: snorkel from the sand"]),
    section("Holiday parks in Airlie Beach", [
      "Several big parks line the road between Cannonvale and Shute Harbour, with pools and shade. Being near the lagoon and the marina is worth paying for only if you have no car. Look for a tour bus pick-up at the gate, which most tours offer.",
      "Rates swing with school holidays, race week in August and the winter peak, so ask for a figure for your exact dates and rig.",
    ], ["Ask about tour pick-ups", "August race week fills up"]),
    section("Camping on a Whitsunday island", [
      "Queensland Parks has basic sites on Whitsunday, Hook, Henning and other islands for $7.75 a person or $31 a family. A water taxi drops you with your tent and everything you will drink. There is no tap, no bin and no shop, and boats do not run in a strong wind warning.",
      "Take five litres of water a day for each person, a spare day's food and a stove. Fires are banned. From November to May wear a stinger suit each time you go in.",
    ], ["Bring all your water", "Spare food for a windy day", "Book the permit and boat together"]),
    section("Crocodiles, stingers and cyclones", [
      "Proserpine River has one of the densest crocodile populations in Queensland. Camp well back from creeks and boat ramps and never clean fish beside your tent. In town, the free lagoon solves the swimming question.",
      "Cyclone season runs from November to April. Keep the tank full, watch the Bureau's warnings and move inland early, because the Bruce Highway floods on both sides of Proserpine.",
    ], ["Swim in the lagoon", "Move early, not late"]),
    { ...section("Weigh up Airlie, Bowen and the lake", [
      "Distance is what this coast hides. In AussieCamps, plot your nights from Mackay to Bowen and see whether one Airlie stay and two Bowen stays beats three in town. Each stop has its forecast, which in February decides more than the price does.",
      "Save Collinsville too if floods might cut the coast road. The app is for iPhone, and island permits come from Queensland Parks.",
    ], ["Mix one Airlie night with Bowen", "Keep an inland option"]), cta: true },
  ],
  sources: [
    { label: "Whitsunday Regional Council: camping, holiday parks and RV parks", url: "https://www.whitsundayrc.qld.gov.au/Community-and-Environment/Facilities-and-Recreation/Camping-Holiday-Parks-and-RV-Parks" },
    { label: "Whitsunday Regional Council: Proserpine RV stop reopens", url: "https://www.whitsundayrc.qld.gov.au/Our-Council/Publications-and-Media/Latest-News/Council-reopens-Proserpine-RV-Rest-Stop" },
    { label: "Queensland Parks: Whitsunday Islands camping", url: "https://parks.qld.gov.au/parks/whitsunday-islands/camping" },
    { label: "Bureau of Meteorology: tropical cyclones", url: "http://www.bom.gov.au/cyclone/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
