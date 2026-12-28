import { article, section } from "@/lib/can-i/helpers";

/** Rest area answers for the Bruce Highway: no page existed (28 Dec 2026). Facts and pages: docs/growth/seasonal/rest-areas-queensland-bruce-highway-facts.md. */
export const faq = [
  ["Can you sleep at a rest area in Queensland?", "Yes, for up to 20 hours in a 24-hour period, unless a sign sets another limit or bans it. It is for resting, so do not set up camp."],
  ["Which Bruce Highway rest areas have showers?", "St Lawrence Recreation Ground has showers and a dump point. So does the Comfort Stop in Home Hill, free of charge. Most rest areas have none."],
  ["How many rest areas are on the Bruce Highway?", "AussieCamps lists 298 between Brisbane and Cairns, 138 of them with toilets, counting town parks beside the road."],
  ["How long does it take to drive from Brisbane to Cairns?", "It is about 1,760 kilometres and around 20 hours at the wheel. Give it five days or more. Our Brisbane to Cairns drive guide has a plan."],
  ["Can I use a generator at a rest area?", "Only between 7am and 7pm, and not where a sign forbids it."],
] as const;

export default article({
  slug: "rest-areas-queensland-bruce-highway",
  publishAt: "2027-06-17",
  title: "Bruce Highway Rest Areas 2027: Brisbane to Cairns, 20-Hour Stops",
  description: "Bruce Highway rest areas from Brisbane to Cairns: where the toilets and showers are, how the 20-hour rule works, generator hours and fines for truck bays.",
  category: "Road trips",
  region: "Queensland",
  places: ["Bruce Highway", "Gin Gin", "Miriam Vale", "St Lawrence", "Bowen", "Cardwell", "Innisfail"],
  imageAlt: "Cardwell Jetty reaching into calm blue water beside the Bruce Highway in north Queensland",
  related: ["can-i-stay-overnight-at-a-rest-area-in-australia", "brisbane-to-cairns-drive", "free-camping-queensland", "camping-rockhampton-yeppoon-gladstone", "camping-hervey-bay-bundaberg", "cyclone-flood-season-camping-australia"],
  intro: "You can rest for up to 20 hours at a Queensland rest area unless its sign says something else, which makes the 1,760-kilometre Bruce Highway one of the easier long drives in the country to do slowly. The best stops are at Gin Gin, St Lawrence and Cardwell. The hardest stretch is between Rockhampton and Mackay, where towns are few. It is a rest, not a campsite: no fires, and generators go off at 7pm.",
  sections: [
    section("The 20-hour rule in plain words", [
      "The clock starts when you arrive, and you get 20 hours within any 24. A sign can shorten or forbid that, and then the sign is the law. You may not light a fire. Generators must be silent between 7pm and 7am.",
      "Areas marked for heavy vehicles are for trucks only. The fine starts at $266, and the maximum for ignoring a rest area sign is 20 penalty units. A council park beside the highway has its own rules.",
    ], ["20 hours in any 24", "No generator 7pm to 7am", "Truck bays: from $266"]),
    section("Stops worth planning around", [
      "We listed the ones with toilets that fall at useful intervals. Many have shelters and water, but bring your own to drink, as tank water is often not treated.",
    ], ["Bring drinking water"], {
      caption: "Bruce Highway stops with toilets listed in AussieCamps on 28 December 2026. Distances are approximate, from Brisbane.",
      head: ["Stop", "Approx. km", "Why stop"],
      rows: [
        ["Tiaro", "234", "Village, council RV stop"],
        ["Childers", "312", "Shops and shade"],
        ["Gin Gin", "382", "Water and dump point"],
        ["Miriam Vale", "442", "Halfway to Rockhampton"],
        ["Yaamba", "696", "20 hours, north of Rockhampton"],
        ["St Lawrence Recreation Ground", "846", "Showers, dump point"],
        ["Bloomsbury", "1,096", "Before Proserpine"],
        ["Home Hill Comfort Stop", "1,307", "Hot showers, barbecues"],
        ["Cardwell", "1,585", "Beachfront"],
        ["Babinda", "1,709", "Last before Cairns"],
      ],
    }),
    section("Brisbane to Rockhampton", [
      "The first two hours are motorway, and the useful stops start after Gympie. Gunalda has a 20-hour rest area. Gin Gin's, just past the town, gives water and a dump point, so it is a natural first night if you leave Brisbane after lunch.",
      "From Miriam Vale to Benaraby there are several with shade. Granite Creek, between Gin Gin and Benaraby, was rebuilt and is a good choice if you tow.",
    ], ["Gunalda or Gin Gin first", "Granite Creek suits caravans"]),
    section("The lonely part: Rockhampton to Mackay", [
      "It is about 330 kilometres with few services, and wandering cattle. Break it at Tooloombah Creek or turn off for St Lawrence, a wetland village whose recreation ground has showers and a dump point. The detour is short.",
      "Fill the tank in Rockhampton. Do not drive this part at dusk, when kangaroos are out and the trucks are running for the night.",
    ], ["St Lawrence: hot shower", "Not at dusk"]),
    section("Mackay to Cairns", [
      "Bloomsbury and Bowen come first, then Home Hill and Ayr on either side of the Burdekin bridge. Home Hill's Comfort Stop has free hot showers, sinks and barbecues, and self-contained vans can stay behind it, with no generators. Sources differ on the limit, 48 hours or two nights in a fortnight, so read the sign. North of Townsville, stop at Blue Water, Ingham and Cardwell, where the road touches the sea and Hinchinbrook Island fills the view.",
      "After Cardwell it rains more. Tully and Babinda compete for the wettest town in the country, so grass parking gets boggy. Do not swim in rivers or on open beaches here, whatever the temperature.",
    ], ["Cardwell for the view", "No swimming in rivers"]),
    section("Coffee and people to talk to", [
      "Driver Reviver volunteers serve free coffee at some of these places during school holidays and long weekends, for example at Yaamba, Waverley Creek, Bowen and Ayr. Hours depend on who turns up.",
      "If you do not feel sleepy but the driver before you did not feel sleepy either, stop anyway. Fifteen minutes of sleep, with the seat back, does more than a coffee.",
    ], ["Free coffee in holidays", "A 15 minute nap works"]),
    section("When the road floods", [
      "From December to April parts of the Bruce close after heavy rain, often near Ingham, the Haughton River and Proserpine. Look at QLDTraffic before you set off each day, and stay in a town with food rather than at an isolated rest area if rain is coming.",
      "Never drive through water over the road. Wait. In most cases it falls within a day or two.",
    ], ["QLDTraffic each morning", "Wait in a town, not a lay-by"]),
    { ...section("Drive the Bruce a day at a time", [
      "Aim for four to five hours of driving and a stop you have chosen, not one you settle for. In AussieCamps you can see what lies beyond Rockhampton before you leave it, including which stops have toilets, tables or a dump point, and what the weather is doing 300 kilometres ahead.",
      "Save two choices for each night. An iPhone is needed.",
    ], ["Two choices a night", "See weather further north"]), cta: true },
  ],
  sources: [
    { label: "Queensland Government: rest areas", url: "https://www.qld.gov.au/transport/safety/holiday-travel/stops" },
    { label: "Queensland Government: driver fatigue and Driver Reviver", url: "https://www.qld.gov.au/transport/safety/holiday-travel" },
    { label: "Visit Burdekin: Home Hill Comfort Stop", url: "https://www.visitburdekin.com.au/directory-record/161/comfort-stop" },
    { label: "QLDTraffic: road conditions", url: "https://qldtraffic.qld.gov.au/" },
  ],
});
