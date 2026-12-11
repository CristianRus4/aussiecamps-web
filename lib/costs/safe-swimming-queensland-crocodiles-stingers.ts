import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Where are there crocodiles in Queensland?", "Saltwater crocodiles live in rivers, creeks, estuaries and some beaches from near Gladstone north to Cape York and the Gulf of Carpentaria, and they can turn up in any waterway in that range, including places with no warning sign. Treat all tropical north Queensland waterways as crocodile habitat unless a sign says otherwise."],
  ["When is stinger season in Queensland?", "Box jellyfish and Irukandji are most common in the tropical north from about November to May, and they can be there at other times. Swim inside a stinger net where there is one, wear a full-body stinger suit, and get out of the water if you feel a sting."],
  ["Is it safe to swim at Queensland beaches?", "It is safest at patrolled beaches, between the red and yellow flags, and in the south, where there are no saltwater crocodiles. Rips, surf and bluebottles are the main risks there, so read the signs and ask the lifeguards."],
  ["Where can you swim safely in north Queensland?", "In stinger nets at beaches such as Palm Cove, Mission Beach and Port Douglas, in lagoons such as the Cairns Esplanade and Airlie Beach lagoons, in pools at campgrounds and in freshwater swimming holes with signs that say swimming is allowed. Always read the local signs first."],
] as const;

export default article({
  slug: "safe-swimming-queensland-crocodiles-stingers",
  title: "Safe Swimming in Queensland: Crocodiles, Stingers and Where to Swim",
  description: "How to swim safely in Queensland: where crocodiles live, when stingers are in the water, patrolled beaches, lagoons, stinger nets and freshwater swimming holes to choose, with tips for campers.",
  category: "Rules & safety", region: "Queensland",
  places: ["Cairns", "Palm Cove", "Mission Beach", "Airlie Beach", "Atherton Tablelands", "K'gari"],
  imageAlt: "Whitehaven Beach, Whitsunday Islands",
  intro: "Queensland has some of the best swimming in Australia and some of the biggest hazards: saltwater crocodiles in the north, stingers in the warm months and rips and surf along the whole coast. You can still swim, but you need to pick the place. Below is where the risks are, when they apply and where campers can swim with confidence.",
  related: ["camping-rules-queensland", "brisbane-to-cairns-drive", "east-coast-road-trip-sydney-cairns", "camping-weather-safety-australia", "sunshine-coast-hinterland-camping", "wet-season-camping-top-end-northern-wa", "daintree-cape-tribulation-camping"],
  sections: [
    section("Crocodiles in the north", ["Saltwater crocodiles live in the rivers, creeks, estuaries and mangroves of tropical Queensland, from near Gladstone north to Cape York and the Gulf of Carpentaria, and they move between the sea and the rivers. A waterway with no sign can still hold a crocodile, and a calm creek is not a safe one.", "Do not swim in rivers, creeks or the sea in crocodile country unless a sign says swimming is allowed, camp well back from the water's edge and never clean fish or leave food near the water. Never feed or approach a crocodile."], ["Treat all tropical waterways as crocodile habitat", "No signs does not mean no crocodiles", "Camp back from the water"]),
    section("Stingers: box jellyfish and Irukandji", ["Marine stingers are in the warm tropical waters of the north coast and islands, most often from about November to May, and they can be present at other times. Beaches in the area put up stinger nets and signs, and a lifesaver or a council sign will tell you whether it is stinger season.", "Swim inside the net, wear a full-body stinger suit, and get out of the water if you feel a sting. Pour vinegar on the sting and call 000 for a serious reaction."], ["November to May is the main season", "Swim in a net, wear a suit", "Vinegar for the sting, call 000"]),
    section("Where campers can swim safely in the north", ["Patrolled beaches with a stinger net, such as Palm Cove, Mission Beach and Port Douglas, are the safest places to swim in the sea in summer. Lagoons are even safer, including the Cairns Esplanade Lagoon and the Airlie Beach Lagoon, which are free and have no crocodiles or stingers.", "Freshwater swimming holes in the rainforest, in places such as the Atherton Tablelands, are popular, and crater lakes such as Lake Eacham are well known. Swim only where a sign allows it, because some creeks and gorges have strong currents or crocodiles."], ["Netted beaches in summer", "Free lagoons at Cairns and Airlie Beach", "Tablelands crater lakes"], {
      caption: "Swimming hazards along the Queensland coast by region, from the Queensland Government's Be Crocwise pages, Queensland Health and the K'gari park alerts, checked on 11 December 2026. The signs at the water come first.",
      head: ["Region", "Crocodiles", "Stingers", "Where to swim"],
      rows: [
        ["Cape York and the Gulf", "Yes, all year", "Mainly November to May", "Campground pools; stay out of rivers, creeks and the sea"],
        ["Cairns, Palm Cove and Port Douglas", "Yes, all year", "Mainly November to May", "Netted, patrolled beaches and the Cairns Esplanade Lagoon"],
        ["Mission Beach to the Whitsundays", "Yes, all year", "Mainly November to May", "The Mission Beach stinger net and the Airlie Beach Lagoon"],
        ["Atherton Tablelands", "Read the signs", "None in fresh water", "Crater lakes such as Lake Eacham, where signs allow it"],
        ["K'gari (Fraser Island)", "Read the park alerts", "Read the park alerts", "Freshwater lakes such as Lake McKenzie, not the ocean"],
        ["Sunshine Coast and Gold Coast", "No", "Bluebottles", "Between the red and yellow flags at a patrolled beach"],
      ],
    }),
    section("Southern Queensland and K'gari", ["South of the crocodile range, the risks are rips, surf and bluebottles. Swim between the red and yellow flags at a patrolled beach, ask the lifeguards where it is safe and avoid swimming alone. On the Sunshine Coast, the Gold Coast and in the hinterland, many creeks and rock pools are safe for a swim in the warmer months.", "On K'gari (Fraser Island) the ocean has strong currents and sharks and swimming in it is not recommended, so swim in the freshwater lakes such as Lake McKenzie instead."], ["Swim between the flags", "Rips and surf are the risk", "K'gari: swim in the lakes"]),
    section("Camping tips for water safety", ["Choose a campground with a pool, a lagoon or a patrolled beach in north Queensland, and read the signs at the beach and the boat ramp. Do not leave children unsupervised near the water, and do not swim at dusk, at night or after rain, when rivers and creeks run higher and murkier.", "Carry a first aid kit with vinegar, and know where the nearest help is. The Queensland camping rules guide covers national parks and the wet season, and the weather safety guide covers floods and storms."], ["Pick a camp with a pool or lagoon", "Not at dusk or after rain", "Carry vinegar"]),
    { ...section("Plan the trip in AussieCamps", ["AussieCamps lists 1,838 campgrounds and 745 national parks from the state park agencies, and each place page shows the facilities and fees those sources publish. Look for camps with a beach or a pool, save the places you want to stay and build the trip as ordered stops with the distance and drive time for each leg.", "The iPhone app is free to download, with in-app purchases."], ["Find camps near safe swimming", "Save places to a trip", "Free to download"]), cta: true },
  ],
  sources: [
    { label: "Queensland Government: be Crocwise", url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/crocodiles/becrocwise" },
    { label: "Queensland Government: where are crocodiles found?", url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/crocodiles/becrocwise/where-is-croc-country" },
    { label: "Queensland Health: marine stingers", url: "https://www.health.qld.gov.au/public-health/topics/environmental-health/marine-stingers" },
    { label: "Surf Life Saving Queensland: beach safety", url: "https://lifesaving.com.au/" },
    { label: "Queensland Parks and Forests: K'gari (Fraser Island)", url: "https://parks.desi.qld.gov.au/parks/kgari-fraser-island" },
  ],
});
