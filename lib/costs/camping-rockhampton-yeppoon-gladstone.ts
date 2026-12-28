import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Rockhampton, Yeppoon and Gladstone: uncovered demand on the Bruce Highway (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-rockhampton-yeppoon-gladstone-facts.md. */
export const faq = [
  ["Where can you stay free in Rockhampton?", "At Kershaw Gardens for up to 48 hours, if your vehicle has a built-in toilet, shower and sink. There are 35 spaces and no bookings."],
  ["Can you tent camp for free near Gladstone?", "Boynedale Bush Camp at Lake Awoonga allows stays of up to seven days in 30. Check signs at Futter Creek, which allows 72 hours."],
  ["Do you need a 4WD for Byfield?", "Only for Nine Mile Beach, Five Rocks and the national park tracks. Upper Stony, Red Rock and Water Park Creek are fine in a normal car."],
  ["Are dogs allowed at Byfield?", "No, not in the camping areas we checked. Calliope River allows dogs on a lead."],
  ["Is there free camping in Yeppoon?", "We could not confirm any legal free stop there. Stay at a holiday park, or in Rockhampton if you are self-contained."],
] as const;

export default article({
  slug: "camping-rockhampton-yeppoon-gladstone",
  publishAt: "2027-02-05",
  title: "Camping in Rockhampton and Yeppoon 2027: Free Stops and Byfield",
  description: "Camping in Rockhampton, Yeppoon and Gladstone: the free 48-hour city stop and its rules, Calliope River, Byfield permits at $7.75 and what a 2WD can reach.",
  category: "Camping guides",
  region: "Queensland",
  places: ["Rockhampton", "Yeppoon", "Emu Park", "Byfield", "Gladstone", "Calliope", "Boyne Island"],
  imageAlt: "A long bay of green water and pale sand in Capricorn Coast National Park, near Yeppoon",
  related: ["free-camping-queensland", "brisbane-to-airlie-beach-drive", "brisbane-to-cairns-drive", "safe-swimming-queensland-crocodiles-stingers", "free-camping-near-townsville-mackay", "cooloola-teewah-beach-camping"],
  intro: "Rockhampton is one of the few Queensland cities that lets travellers sleep near the centre for free. Kershaw Gardens takes up to 35 self-contained vehicles for 48 hours. If you have a tent, that is not for you: go to Boynedale Bush Camp near Gladstone, free for up to a week, or up to Byfield, where a permit is $7.75 a person. The coast at Yeppoon is where you pay for a beach.",
  sections: [
    section("Kershaw Gardens and its small print", [
      "The entry is off High Street on the northern side of the river. Self-contained here means your sink, shower and toilet are built in. A bucket and a bag do not count. Tents and fires are out, and generators may run from 8am to 7pm.",
      "It has no dump point. Empty at the Heritage Village, at the visitor centre in Curtis Park, or at Cedric Archer Park in Gracemere, then come in. In winter the 35 spaces go by early afternoon.",
    ], ["Built-in toilet, shower and sink", "Come before 2pm in winter", "No dump point on site"]),
    section("Free stops around Gladstone", [
      "Calliope River, next to the old highway bridge, is a favourite: shade, water views, 48 hours. It wants self-contained vehicles, and dogs go on a lead. Futter Creek has toilets and gives you 72 hours. Boynedale Bush Camp, by Lake Awoonga, allows up to a week in every 30 days.",
      "The Boyne River rest area no longer lets people camp, even though older apps say so.",
    ], ["Calliope: 48 hours", "Boynedale: a week", "Not at Boyne River"], {
      caption: "Free stops from Rockhampton to Gladstone, from the councils' pages read on 28 December 2026.",
      head: ["Stop", "Limit", "Tents", "Toilets"],
      rows: [
        ["Kershaw Gardens, Rockhampton", "48 hours", "No", "Use your own"],
        ["Calliope River", "48 hours", "No", "Use your own"],
        ["Futter Creek", "72 hours", "Check sign", "Yes"],
        ["Boynedale Bush Camp", "7 days in 30", "Yes", "Yes"],
      ],
    }),
    section("Byfield: forest for cars, dunes for 4WDs", [
      "People turn back from Byfield because they think it needs a four-wheel drive. The beach does. The state forest does not: Upper Stony, Red Rock and Water Park Creek can all be reached in an ordinary car, and Upper Stony has space for caravans plus a cold, clear swimming hole.",
      "Nine Mile Beach and Five Rocks are for high-clearance 4WDs with recovery gear and reduced tyre pressure. All of it needs a permit in advance, seven nights at most, and no dogs.",
    ], ["Upper Stony by 2WD", "Nine Mile by 4WD", "$7.75 a person, $31 a family"]),
    section("Yeppoon and Emu Park", [
      "The Capricorn Coast has gentle beaches, islands offshore and holiday parks along the Scenic Highway. NRMA's Capricorn park is the large resort type. Emu Park is calmer, and its singing ship sculpture hums in the wind.",
      "We could not confirm Livingstone Shire's current rules for sleeping in a vehicle, so use a park or ask the visitor centre in Yeppoon. Great Keppel Island boats leave from the marina at Rosslyn Bay.",
    ], ["Emu Park for quiet", "Ask before sleeping in a van"]),
    section("Putting it on a map", [
      "Yeppoon is a beach day from Rockhampton. Gladstone deserves its own night, since it is well over an hour down the Bruce Highway.",
    ], ["Beach and city in one stay"], {
      caption: "From central Rockhampton by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Gracemere", "About 12 km", "About 13 min"],
        ["Yaamba", "About 37 km", "About 35 min"],
        ["Mount Morgan", "About 39 km", "About 40 min"],
        ["Yeppoon", "About 41 km", "About 45 min"],
        ["Emu Park", "About 45 km", "About 50 min"],
        ["Upper Stony, Byfield", "About 72 km", "About 1 h 25 min"],
        ["Calliope River", "About 103 km", "About 1 h 20 min"],
        ["Gladstone", "About 108 km", "About 1 h 30 min"],
      ],
    }),
    section("Heat, crocodiles and the calendar", [
      "The Fitzroy River runs through the middle of the city and has large crocodiles. Do not launch, wade or let the dog drink from it. Water Park Creek has warning signs at its lower end too, so swim only where locals and signs agree.",
      "May to September is dry, mild and busy. From December to March it is steamy, with storms that can cut the highway for days.",
    ], ["No wading in the Fitzroy", "May to September is ideal"]),
    section("Worth the stop", [
      "Eat a steak, since this is the beef capital, and see the free zoo in the botanic gardens. Capricorn Caves north of town are cool on a hot day.",
      "At Mount Morgan, the old mine town gives you fossil footprints, a railway museum and a climb called the Razorback that caravans should take slowly.",
    ], ["Free zoo in the gardens", "Slow down on the Razorback"]),
    { ...section("Chain the free stops up the Bruce", [
      "Kershaw Gardens, Calliope River and Futter Creek sit on the same drive, so you can cross this region for nothing if your vehicle qualifies. Lay them out in AussieCamps in the direction you are travelling, then place a dump point and one paid night at the beach between them.",
      "Queensland Parks sells the Byfield permit. AussieCamps is on iPhone.",
    ], ["Put stops in driving order", "One paid beach night"]), cta: true },
  ],
  sources: [
    { label: "Rockhampton Regional Council: Kershaw Gardens RV stop", url: "https://www.rockhamptonregion.qld.gov.au/" },
    { label: "Gladstone Regional Council: camping", url: "https://www.gladstone.qld.gov.au/camping" },
    { label: "Queensland Parks: Byfield camping", url: "https://parks.qld.gov.au/parks/byfield" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
