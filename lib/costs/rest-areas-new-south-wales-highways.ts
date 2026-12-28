import { article, section } from "@/lib/can-i/helpers";

/** Rest area answers for NSW by highway: 108 on the Trends scale, no page existed (28 Dec 2026). Facts and pages: docs/growth/seasonal/rest-areas-new-south-wales-highways-facts.md. */
export const faq = [
  ["How many rest areas are there in NSW?", "AussieCamps lists 855 from the national dataset, plus 14 more from Transport for NSW. Of the 855, 390 list toilets and 157 list barbecues, as of 28 December 2026."],
  ["Can you sleep overnight at a NSW rest area?", "It depends on the sign, and official advice conflicts. Rest when you are tired, but do not treat a rest area as a campsite."],
  ["Which rest areas on the Hume have toilets?", "AussieCamps lists 37 between Sydney and Albury, among them the larger ones named after Victoria Cross recipients. Check each one's facilities on the map."],
  ["How often should you stop on a long drive?", "At least every two hours, for fifteen minutes, and straight away if you yawn, drift or miss an exit."],
  ["Can cars use truck rest areas?", "Avoid the ones signed for heavy vehicles. Drivers have legal rest times and nowhere else to park."],
] as const;

export default article({
  slug: "rest-areas-new-south-wales-highways",
  publishAt: "2027-03-15",
  title: "Rest Areas in NSW 2027: Best Stops on the Hume, Pacific and Newell",
  description: "NSW rest areas by highway: where the toilets and barbecues are on the Pacific, Hume, New England and Newell, with distances and what the overnight signs mean.",
  category: "Road trips",
  region: "New South Wales",
  places: ["Pacific Highway", "Hume Highway", "New England Highway", "Newell Highway", "Princes Highway", "Great Western Highway"],
  imageAlt: "The Newell Highway running straight between gum trees north of Finley, New South Wales",
  related: ["can-i-stay-overnight-at-a-rest-area-in-australia", "sleeping-in-car-australia", "free-camping-new-south-wales", "brisbane-to-sydney-drive", "sydney-to-melbourne-drive", "melbourne-to-brisbane-drive"],
  intro: "NSW has more than 850 rest areas and fewer than half list a toilet, so it pays to know which ones do. The Pacific Highway is the best served, with a proper stop every half hour or so from Newcastle to the border. The Newell is where you should plan ahead. You may stop to rest at all of them. Whether you may sleep the night depends on the sign, and official advice here disagrees.",
  sections: [
    section("Which highway is best equipped", [
      "The count explains why one road feels relaxed and another does not. On the Pacific nearly every listed stop between Hexham and Tweed Heads has toilets. On the Newell and the New England it is about half. On the Great Western and Mitchell, once you are past Molong, the gaps become long.",
    ], ["Pacific: almost all have toilets", "Newell: about half"], {
      caption: "Rest areas listed in AussieCamps along each NSW highway on 28 December 2026.",
      head: ["Highway", "Stretch", "Rest areas listed", "With toilets"],
      rows: [
        ["Pacific", "Newcastle to Queensland", "51", "46"],
        ["Hume", "Sydney to Albury", "87", "37"],
        ["New England", "Branxton to Queensland", "50", "24"],
        ["Newell", "Tocumwal to Goondiwindi", "96", "43"],
        ["Great Western and Mitchell", "Sydney to Bourke", "42", "15"],
        ["Princes, south coast", "Wollongong to Victoria", "19", "14"],
      ],
    }),
    section("Pacific Highway: a stop every half hour", [
      "Going north, Twelve Mile Creek is the first after Hexham, then Nerong Waterholes, Wang Wauk and Four Mile Hill. Past Port Macquarie, Barrys Creek and Clybucca break the run to Coffs Harbour. North of there use Arrawarra, Pine Brush, New Italy and Woodburn's riverside park, which is the nicest for lunch.",
      "Near the border, Tyagarah and Sleepy Hollow are the last ones before the Gold Coast traffic.",
    ], ["Woodburn for lunch by the river", "Clybucca breaks the middle"]),
    section("Hume Highway: rests named for soldiers", [
      "Many Hume stops bear the names of Victoria Cross recipients: Partridge, Gordon, Mackey, Chowne, Derrick, French, Kibby and Borella. Read the plaque while you stretch.",
      "For families, Mundoonan near Yass has barbecues. Beyond Gundagai, Tumblong, Kyeamba Gap and Mullengandra keep the gap down before Albury. Trucks fill the larger ones after dark, so take the car bays and leave the long ones.",
    ], ["Mundoonan has barbecues", "Leave long bays to trucks"], {
      caption: "Rest areas and facilities listed in AussieCamps on 28 December 2026. Distances are approximate and follow the highway. Counted from south-west Sydney.",
      head: ["Rest area", "Approx. km", "Good to know"],
      rows: [
        ["Partridge VC", "36", "First stop out of Sydney"],
        ["Mackey VC", "109", "Before Goulburn"],
        ["Derrick VC", "160", "Past Goulburn"],
        ["Mundoonan", "236", "Barbecues, near Yass"],
        ["Coolac", "340", "Before Gundagai"],
        ["Kyeamba Gap", "439", "Quiet stretch"],
        ["Mullengandra", "504", "Last before Albury"],
      ],
    }),
    section("New England Highway: use the town parks", [
      "Up here the best stops belong to towns, not to the road authority. Townhead Park in Singleton, Moonbi Park, the memorial park in Bendemeer and McDonald Park in Armidale all have toilets, shade and a bakery near enough to walk to. Celtic Country at Glen Innes is worth a stop just for the standing stones.",
      "North of there it gets high and lonely. Bolivia Hill and Bluff Rock have views and less else, and black ice is a real risk on winter mornings.",
    ], ["Moonbi and Bendemeer", "Ice near Bolivia Hill"]),
    section("Newell Highway: where to plan", [
      "This is the freight route from Victoria to Queensland and it looks the same for hours, which is how people fall asleep. Stops with toilets include Gillenbah near Narrandera, Ardlethan, the parks in West Wyalong, Forbes and Parkes, Tomingley, and Yamminba in the Pilliga forest.",
      "North of Narrabri, Tookey Creek, Boolooroo and Mungle Creek are the ones to remember. Fuel and food are in the towns only, so match your break with the tank.",
    ], ["Stop every two hours", "Fuel in towns only"], {
      caption: "Rest areas and facilities listed in AussieCamps on 28 December 2026. Distances are approximate and follow the highway. Counted from Tocumwal.",
      head: ["Rest area", "Approx. km", "Nearest town"],
      rows: [
        ["Gillenbah", "156", "Narrandera"],
        ["Ardlethan", "218", "Ardlethan"],
        ["Forbes Apex Park", "414", "Forbes"],
        ["Tomingley", "517", "Peak Hill"],
        ["Yamminba", "767", "Coonabarabran"],
        ["Bohena Creek", "821", "Narrabri"],
        ["Boolooroo", "948", "Moree"],
      ],
    }),
    section("South coast and the west", [
      "Going south on the Princes Highway, the park on Flinders Street in Nowra has barbecues. After Batemans Bay you have Broulee Road, Bodalla Park and Quaama, then forest until the Victorian border at Wallagaraugh.",
      "To the west, use Lithgow, Bathurst and Molong's Rotary Park. Past Nyngan it is Coolabah and then Bourke. Carry ten litres of water for each person beyond that point, whatever the season.",
    ], ["Bodalla Park for a picnic", "Carry water past Nyngan"]),
    section("Can you sleep in one?", [
      "Official sources say different things. Service NSW says rest areas are not for camping, Transport for NSW says you cannot stay overnight, and a planning note from July 2026 says it may be possible unless a sign bans it. A driver too tired to go on should always pull over and sleep, since that is the purpose.",
      "What gets people into trouble is chairs, awnings and a second night. If you want to camp, our guide to free camping in NSW lists places. Overnight stays at rest areas in each state have a guide of their own.",
    ], ["The sign decides", "No awnings, no second night"]),
    { ...section("Set your two-hour breaks before leaving", [
      "A rest area helps only if you know it is coming. Lay your route out in AussieCamps and mark a stop with a toilet every two hours, then one more in case the first is full of trucks. On the Newell, add fuel towns.",
      "The listing notes facilities such as toilets, tables and barbecues, but not whether the tank ran dry this morning. AussieCamps is for iPhone.",
    ], ["One stop every two hours", "A spare for each"]), cta: true },
  ],
  sources: [
    { label: "Transport for NSW: rest areas", url: "https://www.transport.nsw.gov.au/" },
    { label: "Service NSW: rest areas and fatigue", url: "https://www.service.nsw.gov.au/" },
    { label: "NSW Department of Planning: camping practice note, July 2026", url: "https://www.planning.nsw.gov.au/" },
    { label: "NSW Centre for Road Safety: fatigue", url: "https://www.transport.nsw.gov.au/roadsafety" },
  ],
});
