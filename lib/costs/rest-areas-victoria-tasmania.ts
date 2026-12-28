import { article, section } from "@/lib/can-i/helpers";

/** Rest area answers for Victoria and Tasmania: no page existed (28 Dec 2026). Facts and pages: docs/growth/seasonal/rest-areas-victoria-tasmania-facts.md. */
export const faq = [
  ["Can you stay overnight at a rest area in Victoria?", "There is no statewide time limit that we could find. The sign and the council decide, and some councils ban sleeping in vehicles."],
  ["Do Victorian rest areas have toilets?", "Fewer than a third. Of the 651 in the national dataset that AussieCamps uses, 184 list toilets and 333 list barbecues."],
  ["Where can I park a campervan overnight for free in Tasmania?", "Northern Midlands Council allows self-contained vehicles 48 hours free at its stopovers, with an online permit."],
  ["Which rest areas in Tasmania have toilets?", "St Peters Pass, Parramatta Creek, Hellyer Gorge, Fossey River and Hillwood are among them."],
  ["Is it safe to drive at night in Tasmania?", "It is legal but risky because of wildlife. Slow down to 65 km/h or less after dark, or better, stop."],
] as const;

export default article({
  slug: "rest-areas-victoria-tasmania",
  publishAt: "2027-09-09",
  title: "Rest Areas in Victoria and Tasmania 2027: Toilets, Barbecues, Rules",
  description: "Rest areas in Victoria and Tasmania: the best stops with toilets and barbecues by highway, what councils allow overnight, and Tasmanian permits from free to $15.",
  category: "Road trips",
  region: "Australia",
  places: ["Hume Freeway", "Western Highway", "Calder Highway", "Princes Highway East", "Midland Highway", "Bass Highway"],
  imageAlt: "Tree ferns along the rainforest path at Hellyer Gorge, a rest stop in north-west Tasmania",
  related: ["can-i-stay-overnight-at-a-rest-area-in-australia", "free-camping-victoria", "free-camping-tasmania", "adelaide-to-melbourne-drive", "melbourne-to-mildura-drive", "sydney-to-melbourne-drive"],
  intro: "Victoria is barbecue country: half of its 651 listed rest areas have one, but fewer than a third list a toilet. Tasmania has few rest areas at all, 81 in total, and makes up for it with cheap council stopovers for vans. Neither state publishes a time limit for sleeping, so the sign and the local council decide. Below are the stops worth knowing, highway by highway.",
  sections: [
    section("Victoria's highways at a glance", [
      "The numbers show where to be careful. On the Calder you may pass five stops in a row with a table and nothing else. If you travel with children, plan by toilets and treat everything else as a bonus.",
    ], ["Toilets are the scarce thing"], {
      caption: "Rest areas along Victorian highways listed in AussieCamps on 28 December 2026.",
      head: ["Highway", "Rest areas listed", "With toilets", "Good stop with toilets"],
      rows: [
        ["Western, Melbourne to South Australia", "50", "14", "Ararat"],
        ["Hume, Melbourne to Wodonga", "40", "12", "Benalla"],
        ["Calder, Melbourne to Mildura", "36", "7", "Kyneton Mineral Spring"],
        ["Princes, east to NSW", "29", "6", "Nowa Nowa"],
      ],
    }),
    section("Heading west and north-west", [
      "On the Western Highway, Ballan is the first comfortable break. Bungaree has barbecues, and Gong Gong Reservoir Park near Ballarat has lawns, water birds and a playground. Golton, before Horsham, and Lawloit, past Nhill, break up the wheat country.",
      "Towards Bendigo and Mildura, stop at Carlsruhe, or taste the fizzy water at Kyneton's mineral spring. After Bendigo there is a long gap until Dumosa, so use the towns.",
    ], ["Gong Gong with children", "Kyneton for mineral water"]),
    section("Up the Hume and into Gippsland", [
      "The Hume Freeway has large, plain stops on both sides at Wandong, Tallarook, Grass Tree, Creightons Creek, Balmattum, Benalla and Springhurst. Nearly all have barbecues, and all of them are loud.",
      "The Princes Highway east is prettier. Willow Park in Rosedale and Providence Ponds have barbecues, Nowa Nowa has a gorge walk, and the McKenzie River stop has a short rainforest boardwalk just off the road. Fatigue is a bigger risk on this one, with logging trucks and no freeway after Sale.",
    ], ["McKenzie River rainforest walk", "Allow longer after Sale"]),
    section("Sleeping in a Victorian rest area", [
      "We found no statewide limit. Councils write their own local laws and some, such as Warrnambool, forbid sleeping in a vehicle on any council land. If there is no sign, a tired driver resting for some hours is what the place is for, but a holiday camp is not.",
      "State forest is the better answer: free in most of it, for up to 28 nights, and never far from these highways.",
    ], ["Read the sign, then the council rule", "State forest beats a lay-by"]),
    section("Tasmania: a few good stops", [
      "Distances are short, but the roads are slow, so two breaks between Hobart and Burnie are sensible. These are the ones with something to offer.",
    ], ["Two breaks, Hobart to Burnie"], {
      caption: "Tasmanian rest areas with facilities listed in AussieCamps on 28 December 2026.",
      head: ["Rest area", "Where", "Toilets", "Barbecue"],
      rows: [
        ["St Peters Pass", "Midland Highway, near Oatlands", "Yes", "Yes"],
        ["Conara", "Midland Highway", "No", "Yes"],
        ["Parramatta Creek", "Bass Highway, near Sassafras", "Yes", "Yes"],
        ["Hellyer Gorge", "Murchison Highway", "Yes", "No"],
        ["Fossey River", "Near Guildford", "Yes", "No"],
        ["Hillwood", "East of the Tamar", "Yes", "No"],
      ],
    }),
    section("Tasmanian councils that let you stay", [
      "Each has its own scheme. Northern Midlands gives self-contained vehicles 48 hours for nothing, with a permit you fill in online. Deloraine asks $3 a night for up to four nights. Latrobe wants $10 for each of two nights in any 14 days and can fine you $600. Central Coast, around Ulverstone, charges $15 a night since February 2026.",
      "Sorell also has a permit. All of these are for vehicles that hold their waste. In a tent, use a national park or a paid site.",
    ], ["Northern Midlands: free, 48 hours", "Deloraine: $3 a night", "Get the permit first"], {
      caption: "Council stopovers for self-contained vehicles in Tasmania, as published by the councils in 2026.",
      head: ["Council", "Price a night", "Limit"],
      rows: [
        ["Northern Midlands", "Free, with permit", "48 hours"],
        ["Meander Valley, Deloraine", "$3", "4 nights"],
        ["Latrobe", "$10", "2 nights in 14 days"],
        ["Central Coast", "$15", "See permit"],
      ],
    }),
    section("Wildlife on the road after dark", [
      "Tasmania has more roadkill than anywhere else in the country. Wombats and pademelons are out from dusk, and hitting one wrecks a hire car as well as the animal, often without insurance cover at night. Be parked by sunset.",
      "In Victoria, look for kangaroos between Horsham and the border and fog on the Hume near Benalla in winter.",
    ], ["Off the road by sunset", "Winter fog near Benalla"]),
    { ...section("Filter by what you need, not by distance", [
      "The next rest area may only have a bin. In AussieCamps you can tell before turning off, because each listing shows whether it has toilets, tables, a barbecue or drinking water. On a Tasmanian loop, save the council stopovers too, and fill in the permit while you still have reception.",
      "For iPhone.",
    ], ["Look before the exit", "Permit before you park"]), cta: true },
  ],
  sources: [
    { label: "Transport Victoria: rest areas", url: "https://transport.vic.gov.au/" },
    { label: "Victorian Government: camping in state forests", url: "https://www.vic.gov.au/camping-state-forests" },
    { label: "Northern Midlands Council: free camping permit", url: "https://www.northernmidlands.tas.gov.au/" },
    { label: "Latrobe Council: self-contained vehicles", url: "https://www.latrobe.tas.gov.au/" },
    { label: "Central Coast Council: overnight stops", url: "https://www.centralcoast.tas.gov.au/" },
  ],
});
