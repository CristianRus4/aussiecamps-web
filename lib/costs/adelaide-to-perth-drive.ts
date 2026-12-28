import { article, section } from "@/lib/can-i/helpers";

/** Drive guide Adelaide to Perth: the most searched drive without a page (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/adelaide-to-perth-drive-facts.md. */
export const faq = [
  ["How long does it take to drive from Adelaide to Perth?", "About 31 hours of driving for 2,700 kilometres. Plan on five to seven days, and four at the very least with two drivers."],
  ["Is the road from Adelaide to Perth sealed?", "Yes, all of it. You do not need a four-wheel drive."],
  ["How far apart are petrol stations on the Nullarbor?", "Under 200 kilometres on the main highway. Fill at every second one at least and check opening hours, since some close at night."],
  ["Can you take fruit from Adelaide to Perth?", "No fresh fruit, vegetables, honey or plants may enter Western Australia at the border. Eat it before you reach Border Village."],
  ["Is it cheaper to drive or fly from Adelaide to Perth?", "For one or two people, flying usually is. Driving wins when you have several passengers, a pet, a move or time to enjoy the trip."],
] as const;

export default article({
  slug: "adelaide-to-perth-drive",
  publishAt: "2027-03-29",
  title: "Adelaide to Perth Drive 2027: 2,700 km Across the Nullarbor, Day by Day",
  description: "Adelaide to Perth by road: about 2,700 km and 31 hours of driving, a six-day plan with stops, fuel gaps, border fruit checks, rest areas and when to go.",
  category: "Road trips",
  region: "Australia",
  places: ["Adelaide", "Port Augusta", "Ceduna", "Nullarbor", "Norseman", "Coolgardie", "Perth"],
  imageAlt: "A brown Nullarbor Plain sign beside the straight Eyre Highway in South Australia",
  related: ["nullarbor-crossing-camping-guide", "perth-to-kalgoorlie-drive", "melbourne-to-perth-drive", "interstate-biosecurity-road-trip", "road-trip-fuel-planning-australia", "rest-areas-western-australia-south-australia"],
  intro: "Adelaide to Perth is about 2,700 kilometres and a little over 30 hours at the wheel. Most people take five to seven days. You follow the gulf to Port Augusta, cross the Eyre Peninsula to Ceduna, then drive the Nullarbor to Norseman and the wheatbelt to the coast. It is sealed all the way and suits any reliable car. What it needs is planning for fuel, sleep and the fruit in your fridge.",
  sections: [
    section("The route leg by leg", [
      "Think of it as three drives. The first day and a half is farmland and gulf. The middle two days are the empty part. The last day and a half is gold country and wheat.",
    ], ["31 hours without breaks", "Sealed throughout"], {
      caption: "Adelaide to Perth on the A1, Eyre Highway and Great Eastern Highway. OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded, without stops.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Adelaide to Port Augusta", "About 308 km", "About 3 h 40 min"],
        ["Port Augusta to Kimba", "About 156 km", "About 1 h 50 min"],
        ["Kimba to Ceduna", "About 312 km", "About 3 h 35 min"],
        ["Ceduna to Nullarbor Roadhouse", "About 296 km", "About 3 h 25 min"],
        ["Nullarbor Roadhouse to Border Village", "About 185 km", "About 2 h 5 min"],
        ["Border Village to Norseman", "About 720 km", "About 7 h 45 min"],
        ["Norseman to Coolgardie", "About 167 km", "About 2 h"],
        ["Coolgardie to Merredin", "About 296 km", "About 3 h 30 min"],
        ["Merredin to Perth", "About 261 km", "About 3 h 20 min"],
      ],
    }),
    section("A plan for six days", [
      "Day one, Adelaide to Kimba, five and a half hours, with lunch in Port Augusta. Day two, Kimba to Ceduna and an oyster dinner, or push on to the Fowlers Bay turn-off. Day three, along the Bight to Border Village. That one has the whales, cliffs and lookouts, so keep it short.",
      "Day four is the long straight to Balladonia, including 146 kilometres without a bend. Day five gets you to Coolgardie or Kalgoorlie, where a night in a gold rush pub is a reward. Day six is wheat silos all the way to Perth. Add a day for the Eyre Peninsula coast if you can.",
    ], ["Day 3: whales and cliffs", "Day 5: gold country", "Seven days is nicer"]),
    section("Where to sleep", [
      "Councils on the Eyre Peninsula are kind to travellers. Kimba and Ceduna both have places to stay, and along the Nullarbor each roadhouse has a caravan area with showers.",
      "There are also many free rest areas. The app lists 167 between Port Augusta and Norseman, though only eleven with toilets. Jillah Rockhole, Moodini Bluff and Southern Hill are three with toilets in Western Australia, and Southern Hill has a dump point. You may stay up to 24 hours at the ones signed for it. Our guide to camping on the Nullarbor compares them.",
    ], ["WA: sleep only where signed", "Southern Hill has a dump point"]),
    section("Fuel and water", [
      "The longest gap between pumps is under 200 kilometres, so a normal tank is enough if you fill at every second roadhouse. Prices on the Nullarbor are far above the city's. Fill in Ceduna and Norseman, and buy only what you need between.",
      "Water is more precious. Roadhouses do not give it away, because it is trucked in or desalinated. Leave Ceduna with 10 litres a person and keep half of it until Norseman.",
    ], ["Fill at Ceduna and Norseman", "10 litres each from Ceduna"]),
    section("The border check", [
      "At Border Village, officers search every vehicle going into Western Australia for fruit, vegetables, honey, nuts, plants and seeds. Eat it or cook it before then. Going the other way, the check is at Ceduna.",
      "Clocks change too. Perth is an hour and a half behind Adelaide, or two and a half during daylight saving, with a local quarter-hour time in between that few people outside Eucla use. You gain an evening when you drive west.",
    ], ["No fruit or honey into WA", "You gain at least 90 minutes"]),
    section("Animals, trucks and wind", [
      "Kangaroos, emus, camels and wombats cross at dawn and dusk. Drive from eight to four. A road train can be 36 metres long or more, so give yourself a kilometre of clear road, or wait.",
      "The wind usually comes from the west and can raise your fuel use a lot with a caravan. If your consumption jumps, slow down to 90. It helps more than anything else.",
    ], ["Drive 8am to 4pm", "Slow to 90 in a headwind"]),
    section("When to go", [
      "April, May, September and October have mild days. From June to September whales rest at the Head of Bight, and that is the most popular time. Summer regularly passes 40 degrees and brings fires that can close the Great Eastern or Eyre Highway for days.",
      "Check road conditions in both states each morning. If you must go in January, leave at first light and stop at one.",
    ], ["Whales: June to September", "January: finish by 1pm"]),
    section("Should you fly instead?", [
      "Flying is quicker and, for one or two people, normally cheaper than fuel, food and six nights. Driving makes sense if you are moving, touring for weeks or taking the dog. A one-way hire car or campervan usually comes with a large extra fee, so get the full quote first.",
    ], ["Ask about one-way fees"]),
    { ...section("Line up six nights across the Nullarbor", [
      "Start with the nights, not the kilometres. In AussieCamps, drop Kimba, Ceduna, Border Village, Balladonia and Coolgardie into a trip and see how long each day becomes. Then attach a rest area with a toilet to each leg and check the wind for the exposed days.",
      "Phone reception is limited to roadhouses and towns, so do this before Ceduna. On iPhone.",
    ], ["Build it before Ceduna", "One toilet stop a leg"]), cta: true },
  ],
  sources: [
    { label: "Main Roads Western Australia: rest areas and travel map", url: "https://travelmap.mainroads.wa.gov.au/" },
    { label: "WA DPIRD: quarantine for travellers", url: "https://www.dpird.wa.gov.au/" },
    { label: "Traffic SA: outback road conditions", url: "https://www.traffic.sa.gov.au/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
