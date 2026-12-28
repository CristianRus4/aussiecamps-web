import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Tamworth and Armidale: uncovered free camping demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/free-camping-tamworth-armidale-facts.md. */
export const faq = [
  ["Where is free camping near Tamworth?", "Bendemeer, the Namoi River at Manilla and Sheba Dams near Nundle are all free and between 35 minutes and just over an hour away."],
  ["Can you camp in Tamworth during the festival?", "Yes. The council's Riverside Camping costs $270 per vehicle for 14 to 24 January 2027, or $100 for the final weekend. Sites are unpowered and not numbered, so arrive early."],
  ["Is there free camping in Armidale?", "The best free option is Wooldridge Reserve outside Uralla, about half an hour from Armidale. In the city, the showground is the cheapest place."],
  ["Can caravans get to Sheba Dams?", "Small ones, with care. The road up from Nundle is steep and winding. Large vans should stay by Chaffey Dam."],
  ["Can you fossick at Wooldridge Reserve?", "Yes. It is a designated fossicking spot where people look for gold and gemstones with hand tools."],
] as const;

export default article({
  slug: "free-camping-tamworth-armidale",
  publishAt: "2026-12-31",
  title: "Free Camping in Tamworth and Armidale 2027: Rivers, Dams and Gorges",
  description: "Free camping near Tamworth and Armidale: Sheba Dams, Bendemeer, Uralla's fossicking reserve, Lake Keepit, gorge camps and what changes in festival week.",
  category: "Camping guides",
  region: "New South Wales",
  places: ["Tamworth", "Armidale", "Uralla", "Nundle", "Bendemeer", "Manilla", "Lake Keepit"],
  imageAlt: "Wollomombi Falls dropping into a deep rocky gorge east of Armidale, New South Wales",
  related: ["free-camping-new-south-wales", "sydney-to-tamworth-drive", "brisbane-to-sydney-drive", "newcastle-hunter-barrington-tops-camping-loop", "dump-points-australia-guide", "melbourne-to-brisbane-drive"],
  intro: "For eleven months of the year Tamworth is easy and cheap, and in January it is neither, because the Country Music Festival takes over. Outside that fortnight you can camp free at Sheba Dams above Nundle, by the river in Bendemeer, or at the fossicking reserve outside Uralla, which has drinking water. Near Armidale, the campsites on the edge of the gorges are the ones you will remember.",
  sections: [
    section("Free places to camp", [
      "None of these needs a booking. The difference is altitude: Nundle and Uralla are high and cool, Manilla is down on the hot plains.",
    ], ["High camps in summer", "River camps in spring"], {
      caption: "Free and low-cost camps near Tamworth and Armidale, from council and visitor information read on 28 December 2026.",
      head: ["Camp", "Nearest town", "Cost", "What it has"],
      rows: [
        ["Sheba Dams Reserve", "Nundle", "Free", "Toilets, fireplaces"],
        ["Bendemeer", "Bendemeer", "Free", "Toilets, river"],
        ["Namoi River, Manilla", "Manilla", "Free", "River bank"],
        ["Wooldridge Reserve", "Uralla", "Free", "Toilets, drinking water"],
        ["Armidale Showground", "Armidale", "$25, or $30 powered", "Showers, caretaker"],
      ],
    }),
    section("Tamworth side: water and hills", [
      "Sheba Dams was dug by gold miners and is now two small ponds in tall forest at over a thousand metres. It is an hour out of Tamworth on a steep road that heavy caravans will not enjoy. Below it, Chaffey Dam and Bowling Alley Point have reserves with toilets and showers.",
      "Lake Keepit, west of town, is the big holiday lake with sailing, gliders overhead and paid sites. Bendemeer, on the highway to Armidale, is the easy one: pull in, walk to the pub, watch for platypus at dusk.",
    ], ["Sheba Dams: steep access", "Bendemeer: easiest stop"]),
    section("Festival fortnight", [
      "The next Tamworth Country Music Festival runs from 15 to 24 January 2027 and thousands of people camp on the river flats and sports fields. The council's Riverside Camping, beside the Peel River and a short walk from the stages, opens at midday on 8 January 2027. Sites are unpowered, the fee is charged per vehicle, and showers are included. Leashed pets are welcome and fires are not.",
      "If you are not there for the music, stay at Uralla or Nundle and give the city a miss until February. If you are, buy online or pay by card at the Carter Street gate, bring shade, and remember that the ground floods, so follow any order to leave.",
    ], ["Festival: 15 to 24 January 2027", "Card only at the gate"], {
      caption: "Riverside Camping during the 2027 festival, per vehicle, from Tamworth Regional Council's page read on 28 December 2026.",
      head: ["Dates", "Price", "What it covers"],
      rows: [
        ["8 to 24 January", "$380", "Countdown and festival"],
        ["14 to 24 January", "$270", "Festival"],
        ["22 to 24 January", "$100", "Final weekend"],
      ],
    }),
    section("Uralla and Armidale", [
      "Wooldridge Reserve is six kilometres from Uralla on the Kingstown road, by Rocky River, and you can fossick there. It has toilets and drinking water, and dogs stay on a lead. Uralla has better coffee than a town that size should.",
      "Armidale's showground sells unpowered sites for $25 and powered for $30, handy near the university and shops. There is no legal street camping in town that we could confirm.",
    ], ["6 km from Uralla", "Showground: from $25"]),
    section("Gorge camps in Oxley Wild Rivers", [
      "East of Armidale the tableland ends in cliffs. Dangars Gorge and Wollomombi campgrounds are near the rim, on the Waterfall Way side, with walks to lookouts over some of the highest falls in the country. The falls need rain, so come after a wet week.",
      "Long Point and Halls Peak are quieter, and the latter is a serious 4WD descent. National Parks charges fees and wants a booking for most sites, so check each page.",
    ], ["Go after rain", "Halls Peak: 4WD only"]),
    section("Driving distances", [
      "Tamworth to Armidale is an hour and a half on the New England Highway, climbing the Moonbi hills. In winter, that climb can bring ice and even snow.",
    ], ["Ice on the Moonbis in winter"], {
      caption: "From central Tamworth by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Bendemeer", "About 41 km", "About 35 min"],
        ["Manilla", "About 45 km", "About 40 min"],
        ["Lake Keepit", "About 58 km", "About 1 h"],
        ["Nundle", "About 59 km", "About 55 min"],
        ["Sheba Dams", "About 67 km", "About 1 h 5 min"],
        ["Uralla", "About 88 km", "About 1 h 15 min"],
        ["Armidale", "About 113 km", "About 1 h 35 min"],
        ["Dangars Gorge", "About 125 km", "About 1 h 40 min"],
        ["Wollomombi", "About 151 km", "About 2 h 10 min"],
      ],
    }),
    section("Dump points and weather", [
      "You will find dump points at the East and South Tamworth rest areas, the airport rest area, Armidale Showground, Uralla and Manilla. That is unusually good, so arrive empty at the free camps.",
      "Armidale has frosts from April to October and autumn leaves to match. Tamworth is ten degrees warmer on many summer afternoons, which is reason enough to camp high.",
    ], ["Six dump points", "Autumn colour in April"]),
    { ...section("Pick your altitude before your campsite", [
      "On a January day it can be 38 in Manilla and 27 at Uralla. AussieCamps lists both with their forecast, so sort your week by heat instead of by name. In winter, turn the idea round and stay low.",
      "Remember to add the gorge camps from Armidale. For iPhone.",
    ], ["Hot week: camp at Uralla", "Cold week: stay near Tamworth"]), cta: true },
  ],
  sources: [
    { label: "Uralla Shire Council: camping", url: "https://www.uralla.nsw.gov.au/" },
    { label: "Tamworth Regional Council: Riverside Camping", url: "https://entertainmentvenues.com.au/riverside-camping" },
    { label: "Destination Tamworth: free camping", url: "https://www.destinationtamworth.com.au/" },
    { label: "NSW National Parks: Oxley Wild Rivers camping", url: "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/oxley-wild-rivers-national-park" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
