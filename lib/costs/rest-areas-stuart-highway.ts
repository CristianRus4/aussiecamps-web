import { article, section } from "@/lib/can-i/helpers";

/** Rest area answers for the Stuart Highway from the official NT list: no page existed (28 Dec 2026). Facts and pages: docs/growth/seasonal/rest-areas-stuart-highway-facts.md. */
export const faq = [
  ["Can you camp at rest areas on the Stuart Highway?", "In the Northern Territory, yes, for up to 24 hours at the stops on the government's list. In South Australia follow the sign at each one."],
  ["Which Stuart Highway stops have toilets?", "In the Territory, most on the official list. Bonney Well, Central Mount Stuart and Connors Well have none. In South Australia, plan on roadhouses."],
  ["Is camping at the Devils Marbles free?", "No. It is in a reserve managed by NT Parks, and a camping fee applies. Bonney Well, 14 kilometres north, is free but has no toilet."],
  ["How far apart are the overnight stops?", "Between 14 and about 250 kilometres. The longest gap is between Warloch and Newcastle Waters."],
  ["Is it safe to sleep at a rest area in the Outback?", "Generally, and you are rarely alone in the dry season. Stop at one with other travellers, lock the doors and tell someone your plan."],
] as const;

export default article({
  slug: "rest-areas-stuart-highway",
  publishAt: "2027-02-07",
  title: "Stuart Highway Rest Areas 2027: Official 24-Hour Stops, NT and SA",
  description: "Stuart Highway rest areas from Darwin to Port Augusta: the NT's official list of 24-hour overnight stops with toilets and km, and what to expect in South Australia.",
  category: "Road trips",
  region: "Australia",
  places: ["Stuart Highway", "Katherine", "Tennant Creek", "Alice Springs", "Coober Pedy", "Port Augusta", "Barkly Highway"],
  imageAlt: "Split red granite boulders at Karlu Karlu, the Devils Marbles, beside the Stuart Highway",
  related: ["darwin-to-alice-springs-drive", "adelaide-to-darwin-drive", "free-camping-northern-territory", "free-camping-coober-pedy", "driving-with-road-trains-australia", "can-i-stay-overnight-at-a-rest-area-in-australia"],
  intro: "The Northern Territory makes this simple: it publishes a list of highway stops where you may camp for up to 24 hours. There are sixteen on the Stuart Highway between Darwin and the South Australian border, most with a toilet, and they cost nothing apart from the Devils Marbles. South of the border it changes. South Australia lists dozens of stops, almost all bare gravel, so carry water and a toilet of your own.",
  sections: [
    section("The NT's official overnight stops", [
      "All of these allow a stay of up to 24 hours. Kilometres are counted from Darwin, so subtract if you are coming the other way. The Marbles campground is run by NT Parks and charges a fee.",
    ], ["24 hours at each", "Distances from Darwin"], {
      caption: "Stuart Highway stops where the NT Government permits 24-hour overnight camping, from nt.gov.au read on 28 December 2026.",
      head: ["Stop", "Km from Darwin", "Toilet"],
      rows: [
        ["Bridge Creek", "146", "Yes"],
        ["King", "361", "Yes"],
        ["Warloch", "457", "Yes"],
        ["Newcastle Waters", "711", "Yes"],
        ["Attack Creek", "913", "Yes"],
        ["Bonney Well", "1,074", "No"],
        ["Devils Marbles (Karlu Karlu)", "1,088", "Yes, fee applies"],
        ["Taylor Creek", "1,169", "Yes"],
        ["Central Mount Stuart", "1,278", "No"],
        ["Prowse Gap", "1,345", "Yes"],
        ["Connors Well", "1,398", "No"],
        ["Tropic of Capricorn", "1,461", "Yes"],
        ["Mount Polhill", "1,551", "Yes"],
        ["Finke River", "1,616", "Yes"],
        ["Desert Oaks", "1,658", "Yes"],
        ["NT and SA border", "1,786", "Yes"],
      ],
    }),
    section("Where you may not camp", [
      "Coomalie Creek is marked as no camping. Manton Dam was closed for the time being when we read the page. Several monuments beside the road are for a photograph, not a night, including the John Flynn and Sir Charles Todd memorials, Ryans Well and Warburton.",
      "The list gives no permission for those, so drive on to the next in the table. It is rarely more than an hour.",
    ], ["Not at Coomalie Creek", "Monuments are day stops"]),
    section("The stops we would choose", [
      "Attack Creek is a good first night south of Daly Waters. The Devils Marbles are worth the fee: be there an hour before sunset and again at dawn. Tropic of Capricorn is only 29 kilometres from Alice Springs, so use it for an early arrival in town rather than paying for a late one.",
      "Farther south, Desert Oaks has the best trees, and the border stop has the best stars. Take the corner far from the trucks, whose fridge motors run all night.",
    ], ["Marbles at sunset", "Capricorn before Alice", "Park away from trucks"]),
    section("Crossing into South Australia", [
      "From the border to Port Augusta is about 926 kilometres. The app lists 39 rest areas there, none of them with a toilet in the data, and drinking water at only a handful. The state has improved some of them, with work at Wirraminna and Bakers Well finished in April 2025.",
      "There is no statewide time limit that we could find, so follow the sign. The places to stop properly are the roadhouses and towns: Marla, Cadney, Coober Pedy, Glendambo and Pimba.",
    ], ["Carry a toilet", "Roadhouses for showers"]),
    section("East on the Barkly Highway", [
      "If you are turning towards Mount Isa at Threeways, the same official list covers you. Forty-One Mile Bore, Frewena, Wonarah Bore, Soudan Bore and Avon Downs all permit an overnight stop. Avon Downs has toilets and is the usual last night before Queensland.",
      "Fuel is at Barkly Homestead and Camooweal, with about 260 kilometres between them. Fill both times.",
    ], ["Five legal stops", "Fill at Barkly Homestead"]),
    section("Rest area manners in the Outback", [
      "People here arrive late, tired and in very big vehicles. Park to one side, keep lights low, and leave the marked bays for road trains. Fires are usually not allowed, and wood should not be taken from the roadside.",
      "Take all rubbish to the next town. Bins overflow in the dry season, and dingoes and crows do the rest. Cover food at night.",
    ], ["Leave road train bays free", "Take rubbish with you"]),
    section("Water, heat and distance", [
      "Carry at least ten litres a person and refill at each town. Bore water at stops may be salty or unsafe to drink. From November to March it can be 45 degrees in the shade with no shade, and storms can close the road at the river crossings north of Katherine.",
      "The speed limit reaches 130 km/h in the Territory, but you see cattle later than you think. Finish driving by four in the afternoon and you miss both the animals and the rush for the good spots.",
    ], ["10 litres a person", "Stop by 4pm"]),
    { ...section("Cross the Centre one legal stop at a time", [
      "Set tonight's stop when you leave this morning's. AussieCamps has the Stuart's rest areas in order, with the facilities at each, so you can compare Taylor Creek with the Marbles while you still have signal in Tennant Creek. In South Australia use it to find the next roadhouse with a shower.",
      "Mobile coverage is mostly near towns. The app is for iPhone.",
    ], ["Choose tonight's stop in the morning", "Check while in town"]), cta: true },
  ],
  sources: [
    { label: "NT Government: road rest stops", url: "https://nt.gov.au/driving/safety/road-rest-stops-in-nt" },
    { label: "SA Department for Infrastructure and Transport: rest areas", url: "https://dit.sa.gov.au/" },
    { label: "NT road report", url: "https://roadreport.nt.gov.au/" },
  ],
});
