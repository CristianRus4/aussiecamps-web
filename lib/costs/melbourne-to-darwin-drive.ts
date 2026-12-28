import { article, section } from "@/lib/can-i/helpers";

/** Drive guide Melbourne to Darwin: searched, no page existed (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/melbourne-to-darwin-drive-facts.md. */
export const faq = [
  ["How long does it take to drive from Melbourne to Darwin?", "About 42 hours of driving. Allow ten days for the direct route, and two weeks with Uluru and a rest day."],
  ["Is it faster through Adelaide or Mildura?", "Adelaide is slightly shorter, 1,035 against about 1,080 kilometres to Port Augusta, and the times are similar. Mildura is quieter."],
  ["Do I need a 4WD to drive from Melbourne to Darwin?", "No. The whole route is sealed. A 4WD only helps on side trips such as the inner West MacDonnell tracks or parts of Litchfield."],
  ["What is the best month to drive to Darwin?", "June to August for the driest weather, May and September for fewer people."],
  ["Can you sleep at rest areas on the way?", "In the Northern Territory, for up to 24 hours at the officially listed stops. In Victoria and South Australia, follow each sign."],
] as const;

export default article({
  slug: "melbourne-to-darwin-drive",
  publishAt: "2027-05-10",
  title: "Melbourne to Darwin Drive 2027: 3,770 km Through the Red Centre",
  description: "Melbourne to Darwin by road: 3,770 km and about 42 hours of driving, two ways to Port Augusta, a ten-day plan, legal overnight stops and dry season timing.",
  category: "Road trips",
  region: "Australia",
  places: ["Melbourne", "Adelaide", "Port Augusta", "Coober Pedy", "Alice Springs", "Katherine", "Darwin"],
  imageAlt: "The brick cairn that marks the highest point of the Stuart Highway, 727 metres above sea level, north of Alice Springs",
  related: ["adelaide-to-darwin-drive", "darwin-to-alice-springs-drive", "adelaide-to-melbourne-drive", "melbourne-to-mildura-drive", "rest-areas-stuart-highway", "adelaide-to-uluru-road-trip"],
  intro: "Melbourne to Darwin is about 3,770 kilometres and 42 hours of driving, bottom to top of the country on sealed road. Ten days is comfortable, two weeks is better, and Uluru needs two more. Head for Port Augusta through Adelaide or Mildura, then follow the Stuart Highway until the sea. Go between May and September. In the wet months the north is hot, humid and sometimes cut off.",
  sections: [
    section("Every leg to Darwin", [
      "The first thousand kilometres is a choice. After Port Augusta there is just one road, and it is 2,700 kilometres long.",
    ], ["Port Augusta is the hinge"], {
      caption: "Melbourne to Darwin via Adelaide. OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded, without stops.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Melbourne to Horsham", "About 300 km", "About 3 h 55 min"],
        ["Horsham to Adelaide", "About 427 km", "About 5 h 25 min"],
        ["Adelaide to Port Augusta", "About 308 km", "About 3 h 40 min"],
        ["Port Augusta to Coober Pedy", "About 542 km", "About 6 h 25 min"],
        ["Coober Pedy to Kulgera", "About 413 km", "About 4 h 40 min"],
        ["Kulgera to Alice Springs", "About 274 km", "About 2 h 50 min"],
        ["Alice Springs to Tennant Creek", "About 506 km", "About 5 h 5 min"],
        ["Tennant Creek to Daly Waters", "About 405 km", "About 4 h 5 min"],
        ["Daly Waters to Katherine", "About 274 km", "About 2 h 50 min"],
        ["Katherine to Darwin", "About 316 km", "About 3 h 30 min"],
      ],
    }),
    section("Through Adelaide or through Mildura?", [
      "They are nearly the same length. By Adelaide it is 1,035 kilometres to Port Augusta, mostly on big highways, with a proper city for repairs and shopping. By Mildura and Burra it is about 1,080, with less traffic, river camps and old copper towns.",
      "Take Mildura if you have seen Adelaide, or if you leave Melbourne from the north or west side. In either case, fruit and vegetables cannot come into the Riverland or South Australia, so shop after the checkpoint.",
    ], ["40 km apart in length", "Mildura: less traffic", "Shop after the fruit check"]),
    section("Ten days, done properly", [
      "One: Melbourne to Horsham or Mildura. Two: to Clare or Port Augusta. Three: Coober Pedy, for a night underground. Four: Kulgera or Erldunda. Five: Alice Springs, with an early finish. Six: rest, or drive out to Ormiston Gorge.",
      "Seven: Devils Marbles. Eight: Daly Waters and its pub. Nine: Mataranka's warm springs and Katherine. Ten: Edith Falls for a swim, then Darwin. Uluru is 250 kilometres off the highway at Erldunda, and deserves at least two nights more.",
    ], ["Rest day in Alice Springs", "Uluru: add two nights"]),
    section("Legal places to stop overnight", [
      "In Victoria and South Australia, use council parks and free camps, because rest areas there have few facilities. Past the border, the NT Government lists stops where you may stay 24 hours, such as Finke River, Taylor Creek, Attack Creek and King. They are free, apart from the Marbles.",
      "For a shower, mix in a roadhouse every second or third night. We have a separate page with the whole Stuart Highway list and distances.",
    ], ["NT: official 24-hour stops", "Roadhouse shower every third night"]),
    section("Getting the car ready", [
      "It is a sealed road but a long way to a mechanic. Fit good tyres, carry a full-size spare, fresh coolant and a fuel can if your range is under 400 kilometres. The bigger gaps between pumps are around 250 kilometres, for example from Glendambo to Coober Pedy.",
      "Join a roadside assistance scheme that covers towing over long distances. A tow in the Territory can cost more than the car is worth.",
    ], ["400 km of range or a can", "Long-distance towing cover"]),
    section("Choose your season", [
      "From May to September you get dry air, cool nights in the Centre and swimming holes that are open in the Top End. Desert nights in July fall below zero, so pack for both ends. Everyone else is going too, and Katherine and Litchfield camps fill by lunch.",
      "From November to April storms can flood the highway north of Katherine, waterfalls close for crocodile surveys, and nights stay hot. It is beautiful and hard work.",
    ], ["May to September", "Below zero in July at Alice"]),
    section("What it costs to think about", [
      "Fuel is the largest part. Multiply 3,770 kilometres by your car's real consumption, with a tenth more for headwinds and side trips. Outback roadhouses charge far more than Melbourne, so fill in Port Augusta, Coober Pedy, Alice Springs, Tennant Creek and Katherine.",
      "If you are hiring, a one-way fee to Darwin is common, and some companies forbid driving after dark north of Alice. Check for relocation deals too, since vehicles need moving north before the dry.",
    ], ["Fill in the towns", "Ask about relocations"]),
    { ...section("Break 3,770 km into good days", [
      "The mistake on this road is one huge day followed by one lost to exhaustion. In AussieCamps, set your overnight stops first and keep each day under six hours. You will see how the temperature climbs as you go north, which helps you pack.",
      "Between towns there is no signal, so settle tomorrow before dinner. AussieCamps runs on iPhone.",
    ], ["Under six hours a day", "Settle tomorrow tonight"]), cta: true },
  ],
  sources: [
    { label: "NT Government: road rest stops", url: "https://nt.gov.au/driving/safety/road-rest-stops-in-nt" },
    { label: "NT road report", url: "https://roadreport.nt.gov.au/" },
    { label: "PIRSA: bringing fruit into South Australia", url: "https://pir.sa.gov.au/biosecurity/fruit_fly" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
