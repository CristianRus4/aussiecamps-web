import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Ballarat and Bendigo: uncovered free camping demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/free-camping-ballarat-bendigo-facts.md. */
export const faq = [
  ["Is there free camping in Ballarat?", "Not in the city. Lake Burrumbeet's foreshore and Slaty Creek at Creswick are both free and around twenty minutes away."],
  ["Can you camp for free in Bendigo?", "Notley campground, about 12 km from the centre in the national park, is the closest. The showgrounds do not take campers."],
  ["Which free camp near Ballarat has toilets?", "Lake Burrumbeet has long drops, and Slaty Creek number 1 has a toilet. Slaty Creek 2 and 3 do not."],
  ["Can I take a caravan to Slaty Creek?", "A large one, no. The clearings and tracks are small. Use Lake Burrumbeet in dry weather instead."],
  ["Can I look for gold where I camp?", "You need a miner's right, which is cheap and sold online by the state government, and some parts of the parks are closed to prospecting."],
] as const;

export default article({
  slug: "free-camping-ballarat-bendigo",
  publishAt: "2027-02-01",
  title: "Free Camping Near Ballarat and Bendigo 2027: Goldfields Sites",
  description: "Free camping near Ballarat and Bendigo: Lake Burrumbeet foreshore, Slaty Creek at Creswick, Notley near Bendigo, which sites have toilets and what big vans can use.",
  category: "Camping guides",
  region: "Victoria",
  places: ["Ballarat", "Bendigo", "Creswick", "Lake Burrumbeet", "Castlemaine", "Maldon", "Laanecoorie"],
  imageAlt: "Shallow water and mudflats at Lake Burrumbeet near Ballarat, with farmland behind",
  related: ["free-camping-victoria", "can-i-camp-in-a-state-forest-in-australia", "adelaide-to-melbourne-drive", "melbourne-to-mildura-drive", "camping-with-dogs-australia", "free-camping-near-geelong-great-ocean-road"],
  intro: "The Goldfields are full of free bush camps, and most visitors drive straight past them to a caravan park. Near Ballarat, choose Lake Burrumbeet for a caravan or Slaty Creek at Creswick for a tent. Near Bendigo, Notley campground is twelve kilometres from town. None has power or rubbish bins, and half of them have no toilet, so read the table before you load the car.",
  sections: [
    section("Free sites compared", [
      "What people get wrong is size. The forest camps were cleared for tents and utes. If you tow, stay with the lake, or the river flat at Laanecoorie.",
    ], ["Tents: forest", "Caravans: lake or river"], {
      caption: "Free camps near Ballarat and Bendigo, from council, park and forest information read on 28 December 2026.",
      head: ["Camp", "Nearest town", "Toilet", "Large vans"],
      rows: [
        ["Lake Burrumbeet foreshore", "Ballarat", "Long drop", "Yes, when dry"],
        ["Slaty Creek 1", "Creswick", "Yes", "No"],
        ["Slaty Creek 2 and 3", "Creswick", "No", "No"],
        ["Notley", "Bendigo", "Check on arrival", "Check access"],
        ["Laanecoorie, Loddon River", "Maryborough", "Check on arrival", "Yes"],
      ],
    }),
    section("Lake Burrumbeet, west of Ballarat", [
      "Several stretches of the foreshore, on the southern and western sides, are open to campers for nothing. You cannot book. There are long-drop toilets and big skies, and no tap or socket. After rain the tracks turn to grease and only four-wheel drives get out.",
      "The lake dries up in bad years and has blue-green algae in others, so look before you let the dog in. There is a caravan park on the shore too, with a dump point, for when you want a wash.",
    ], ["Dry weather only in a 2WD", "Check for algae signs"]),
    section("Slaty Creek at Creswick", [
      "Three small clearings in the regional park, twenty minutes north of Ballarat, under tall gums by a creek where people still pan for gold. Only the first has a toilet. It fills on Friday nights with families from Melbourne, so arrive in daylight.",
      "Deep mine shafts are scattered through this forest and are not all fenced. Keep children on the tracks and do not wander about in the dark.",
    ], ["Site 1 for the toilet", "Watch for old mine shafts"]),
    section("Around Bendigo and Castlemaine", [
      "Notley, in Greater Bendigo National Park, is the handiest, among ironbarks with wrens hopping around the table. Kimbolton, near Lake Eppalock, is a bit further in state forest. Waanyarra, once a gold town, is a favourite of detectorists.",
      "Bendigo Showgrounds on Holmes Road is worth knowing for its free dump point, but does not take campers. The free stop at Old Pioneer Park has closed, although some lists still show it.",
    ], ["Notley: closest to Bendigo", "Showgrounds: dump point only"]),
    section("Two cities, two hours of country between", [
      "Do not commute between them. Move camp, and spend the middle day in Castlemaine, Maldon or Daylesford, which are the best part.",
    ], ["Move camp halfway"], {
      caption: "From central Ballarat by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Creswick", "About 18 km", "About 20 min"],
        ["Daylesford", "About 44 km", "About 40 min"],
        ["Castlemaine", "About 81 km", "About 1 h 10 min"],
        ["Maldon", "About 84 km", "About 1 h 20 min"],
        ["Melbourne", "About 115 km", "About 1 h 30 min"],
        ["Bendigo", "About 119 km", "About 1 h 45 min"],
        ["Notley", "About 134 km", "About 2 h 10 min"],
      ],
    }),
    section("Forest rules worth knowing", [
      "In a Victorian state forest you may stay up to 28 nights in one place and must camp at least 20 metres from any waterway. National and regional parks are stricter and only allow it at marked sites.",
      "From November to April a fire danger period applies and on total fire ban days you cannot use a gas ring outdoors in the open without meeting strict conditions. Campfires must be in a pit and never left alone, even while you pop to the car.",
    ], ["28 nights in state forest", "Check the CFA page daily"]),
    section("When you would rather pay", [
      "Ballarat has parks close to Sovereign Hill, useful with children, since that museum takes a full day. Bendigo's are on the edges of town with a pool. Winter nights here drop close to zero, and a heater and powered site feel less like cheating in July.",
      "If you came for food and wine rather than quiet, book near Heathcote or Daylesford at a weekend well ahead.",
    ], ["Sovereign Hill needs a day", "Powered sites in winter"]),
    { ...section("Two camps, one gold town day", [
      "Build this one as a short loop in AussieCamps: Burrumbeet or Slaty Creek first, Castlemaine for lunch, Notley last. Each camp page tells you about toilets and pets, and the forecast warns you when the lake tracks will be too soft for a van.",
      "Phone coverage is patchy under the ironbarks. The app is for iPhone.",
    ], ["Loop the Goldfields", "Skip the lake after rain"]), cta: true },
  ],
  sources: [
    { label: "City of Ballarat: camping at Lake Burrumbeet", url: "https://www.ballarat.vic.gov.au/" },
    { label: "Victorian Government: camping in state forests", url: "https://www.vic.gov.au/camping-state-forests" },
    { label: "Parks Victoria: Creswick and Greater Bendigo", url: "https://www.parks.vic.gov.au/" },
    { label: "Country Fire Authority: can I or can't I", url: "https://www.cfa.vic.gov.au/warnings-restrictions/can-i-or-cant-i" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
