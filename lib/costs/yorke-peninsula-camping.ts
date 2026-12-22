import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Do you need a permit to camp on Yorke Peninsula?", "Yes, at Yorke Peninsula Council's 19 bush campgrounds. Buy it online before you arrive, $20 a night per vehicle plus a booking fee. Camping elsewhere on council land, on roads or on the foreshore is not allowed, and the fine is more than $300. Innes National Park and caravan parks are booked separately."],
  ["Is there free camping on Yorke Peninsula?", "Not at the council bush camps, which all need a paid permit. At $20 a night for a vehicle they are still the cheapest way to sleep by the beach on most of the peninsula. Caravan parks cost more but add water, showers and power."],
  ["Can you take a dog camping on Yorke Peninsula?", "Yes at the council bush camps, where dogs must be under effective control, on a lead no longer than 2 metres or close by and in sight inside the campground. No in Dhilba Guuranda-Innes National Park, where only assistance dogs are allowed."],
  ["Can you have a campfire on Yorke Peninsula in summer?", "No. The Yorke Peninsula Fire Danger Season runs from 1 November 2026 to 30 April 2027, and wood fires are banned in the council bush camps during it. In Innes National Park wood and solid fuel fires are banned from 1 November 2026 to 24 March 2027."],
  ["How far is Yorke Peninsula from Adelaide?", "About 2 hours to Moonta, two and a half hours to Port Vincent, three hours to Edithburgh or Point Turton, and about four hours, or 305 km, to Pondalowie Bay in Innes National Park."],
] as const;

export default article({
  slug: "yorke-peninsula-camping", publishAt: "2027-01-18",
  title: "Yorke Peninsula Camping 2027: Innes, Beach Camps and Permits",
  description: "Yorke Peninsula camping: $20 a night council beach camp permits, $27.50 Innes National Park campsites plus vehicle entry, caravan park prices, dog and fire rules.",
  category: "Camping guides", region: "South Australia",
  places: ["Dhilba Guuranda-Innes National Park", "Pondalowie Bay", "Marion Bay", "Point Turton", "Edithburgh", "Port Vincent", "Moonta", "Ardrossan", "Balgowan", "Corny Point"],
  imageAlt: "The long curve of white sand at Pondalowie Bay in Dhilba Guuranda-Innes National Park, with turquoise water, two people fishing in the shallows and low dunes under a clear blue sky",
  intro: "Camp in Dhilba Guuranda-Innes National Park for the best scenery, at a council bush camp for the cheapest beach nights, and in a town caravan park for showers, power and water. Innes campsites are $27.50 a night plus $14.40 vehicle entry, and council bush camp permits are $20 a night per vehicle, both booked online before you arrive. In summer there are no campfires at either, and popular sites sell out.",
  related: ["free-camping-south-australia", "free-camping-near-adelaide", "camping-rules-south-australia", "can-i-camp-on-the-beach-in-australia", "campfires-camping-australia", "eyre-peninsula-coastal-camping-route"],
  sections: [
    section("Where to camp: park, bush camp or caravan park", ["Choose Innes for surf, cliffs and wildlife at the south western tip, a council bush camp for your own patch of coast anywhere else on the peninsula, and a caravan park if you have young children or no toilet and water of your own. Innes is the far end, about 305 km from Adelaide, so it suits three nights or more.", "For a weekend from Adelaide, stay up the peninsula: Moonta and Balgowan on the west side or Ardrossan and Port Vincent on the east are two to two and a half hours away. The south coast and the toe around Corny Point are for longer trips."], ["Innes for scenery", "Council camps for price", "Town parks for comfort"], {
      caption: "Driving distances from Adelaide by the shortest road route from OpenStreetMap data, rounded. Allow longer towing.",
      head: ["Base", "From Adelaide", "Choose it for"],
      rows: [
        ["Ardrossan", "About 150 km, 2 hours", "Parara bush camp close to town"],
        ["Moonta", "About 165 km, 2 hours", "A short weekend on the west coast"],
        ["Port Vincent", "About 195 km, 2.5 hours", "Beachfront caravan park"],
        ["Edithburgh", "About 230 km, 3 hours", "Foreshore sites and nearby bush camps"],
        ["Point Turton", "About 240 km, 3 hours", "The north coast camps and Corny Point"],
        ["Marion Bay", "About 285 km, 3.5 hours", "A town bed next to Innes"],
        ["Pondalowie Bay, Innes", "About 305 km, 4 hours", "Surf and national park camping"],
      ],
    }),
    section("Camping in Dhilba Guuranda-Innes National Park", ["Book Innes online before you go: sites are $27.50 a night, and every vehicle also pays $14.40 entry ($11.60 concession), which you can add to the booking. There are seven campgrounds, all with long drop toilets, no power and no dogs, and two-wheel drives can reach all of the park.", "Pondalowie is the favourite for surfing and fishing and has a tents only campground of 26 sites and another for caravans and camper trailers. Stenhouse Bay is the biggest, with 27 sites near the beach. Shell Beach has just five shady, sheltered sites beside a sandy beach with a rock pool. Gym Beach, on the park's northern edge, is reached only by the Corny Point road and is the pick for snorkelling.", "Mobile coverage is patchy. The visitor centre is open daily from 10 am to 3 pm. Between swims, see the Ethel shipwreck and the old township of Inneston, or walk the Stenhouse Bay lookout trail."], ["Book before you drive", "No dogs", "Bring your own water"], {
      caption: "Innes campgrounds, from National Parks and Wildlife Service South Australia pages read on 23 December 2026. Sites are $27.50 a night.",
      head: ["Campground", "Sites", "Suits"],
      rows: [
        ["Pondalowie Bay", "26", "Tents only"],
        ["Pondalowie caravan and trailers", "26", "Camper trailers and caravans"],
        ["Stenhouse Bay", "27", "Tents, caravans, camper trailers"],
        ["Casuarina", "10", "Tents and camper trailers"],
        ["Cable Bay", "9", "Tents, campervans, some caravans"],
        ["Gym Beach", "6", "Tents, camper trailers, some caravans"],
        ["Shell Beach", "5", "Tents and camper trailers"],
      ],
    }),
    section("Council bush camps and permits", ["Buy a Yorke Peninsula Council bush camping permit before you set up: $20 a night plus a booking fee, for one vehicle (with its caravan or trailer) and one campground. Each campground has a set limit, so once it is full no more permits are sold for that night. Book on the Visit Yorke Peninsula website or call 1800 202 445. You can book up to 30 nights, and fees are not refunded within seven days of the stay.", "The 19 campgrounds run around the coast. On the west side are The Gap, The Bamboos and Tiparra Rocks at Balgowan, then Wauraltee (not on the beach), Barkers Rocks and Port Minlacowie. Around the toe are Len Barker Reserve, Burners Beach, Gravel Bay, Swincer Rocks, Gleesons Landing and Daly Head. The south coast has Foul Bay Boat Ramp, South Coast, Sturt Bay and Mozzie Flat, and the east has Goldsmiths Beach, Wattle Point and Parara near Ardrossan.", "Bring drinking water and toilet paper. There is no power or shower, and Foul Bay Boat Ramp, Tiparra Rocks and parts of Burners Beach and Port Minlacowie have no toilet, so be self contained. Only Gleesons Landing and Burners Beach have bin banks on site."], ["One permit per vehicle", "$20 a night", "Self contained is best"]),
    section("Caravan parks and what they cost", ["Expect about $45 to $55 a night for a powered site for two in January at the parks below. Peak rates apply in school holidays, and summer is peak at Edithburgh from the start of the December holidays to the March long weekend.", "Point Turton Caravan Park, on the north coast, and Marion Bay, the nearest town to Innes, are worth checking too: ask each park for a price for your own dates."], ["Book January early", "Ask about one night stays", "Prices for two people"], {
      caption: "Nightly prices for two people from each park's own website, read on 23 December 2026. Prices can change.",
      head: ["Park", "Powered site", "Other"],
      rows: [
        ["Port Vincent Caravan Park", "$50 peak, $55 beachfront", "Unpowered $30, economy cabins from $95"],
        ["Edithburgh Caravan Park", "$47 peak, $52 foreshore", "Unpowered $34, units from $125"],
        ["BIG4 Port Hughes Holiday Park, Moonta", "From $45", "Cabins from $189"],
      ],
    }),
    section("Fires, dogs and summer safety", ["Cook on gas: campfires are banned in the council bush camps and in Innes for the whole summer. The Fire Danger Season runs from 1 November 2026 to 30 April 2027, and wood fires are banned in the council camps for all of it. During it a gas or electric cooker is allowed there if the area 4 metres around is clear, someone who can control it stays with it, an extinguisher is at hand and no Total Fire Ban is forecast.", "In Innes, wood fires are banned from 1 November 2026 to 24 March 2027, and gas is allowed except on a Total Fire Ban day. Plan a cold meal for those days. Never take wood from a roadside, reserve or national park.", "The park closes on days of Catastrophic fire danger and may close on Extreme days. The council recommends leaving its bush camps the night before an Extreme or Catastrophic day. Check the Country Fire Service rating each morning. The park also warns of kangaroo ticks, so check your legs after walking."], ["Gas, never wood", "Check the fire rating daily", "Dogs stay out of Innes"]),
    section("A short Yorke Peninsula itinerary", ["Three nights is enough for one end of the peninsula, five to seven for a loop. From Adelaide drive the east side for a first night at Ardrossan or Port Vincent, spend two or three nights around Marion Bay and Innes, then come back up the west side through Point Turton, Balgowan and Moonta.", "With children, sleep in town parks and make day trips to the beaches. With a surfboard or a tent and a full water tank, put the nights into Pondalowie and Gleesons Landing. Buy fuel and food in the towns before you head to the toe, because the bush camps have nothing to sell."], ["Three nights for one end", "A week for a loop", "Shop before the toe"]),
    section("When to go", ["Summer is warm, dry and the best for swimming, but it brings the fire ban and full campgrounds in the January school holidays. Autumn is cooler and suits walking and fishing, spring brings wildflowers in Innes, and winter has big surf and, from the cliffs at Stenhouse Bay and Cape Spencer, a chance of southern right whales.", "Book Innes and the council permits as early as you can for long weekends and Easter. If your camp is full, the South Australian free camping guide covers other options, and our camping rules for South Australia explain the wider law."], ["Summer for swimming", "Spring for wildflowers", "Winter for whales"]),
    { ...section("Plan your Yorke Peninsula trip in AussieCamps", ["AussieCamps brings places to stay across the peninsula into one map, with the details published for each, so you can save the caravan parks and camps you like into a trip and see the distance between them. Permits and park bookings are made with the council and National Parks.", "AussieCamps runs on iPhone."], ["Save camps to a trip", "Book permits separately", "iPhone only"]), cta: true },
  ],
  sources: [
    { label: "Yorke Peninsula Council: bush camping", url: "https://yorke.sa.gov.au/discover/things-to-do/bush-camping/" },
    { label: "Yorke Peninsula Council: camping permits and fees", url: "https://yorke.sa.gov.au/discover/things-to-do/bush-camping/camping-permits-and-fees/" },
    { label: "Yorke Peninsula Council: bush camping permit terms and conditions", url: "https://yorke.sa.gov.au/content/uploads/2024/06/IS274-Bush-Camping-Permit-Terms-and-Conditions.pdf" },
    { label: "Visit Yorke Peninsula: bush campground locations", url: "https://www.visityorkepeninsula.com.au/camping/campground-locations" },
    { label: "National Parks and Wildlife Service SA: Dhilba Guuranda-Innes National Park", url: "https://www.parks.sa.gov.au/parks/dhilba-guuranda-innes-national-park" },
    { label: "National Parks and Wildlife Service SA: park fire restrictions 2026-27", url: "https://cdn.environment.sa.gov.au/parks/docs/NPWS-Park-Fire-Restrictions-2026-27.pdf" },
    { label: "Country Fire Service: Fire Danger Season dates", url: "https://www.cfs.sa.gov.au/warnings-restrictions/restrictions/fire-danger-season-dates-permits/" },
    { label: "Port Vincent Caravan Park: rates", url: "https://portvincentcaravanpark.com.au/rates/" },
    { label: "Edithburgh Caravan Park: rates", url: "https://edithburghcaravanpark.com.au/rates" },
    { label: "BIG4 Port Hughes Holiday Park", url: "https://www.big4.com.au/caravan-parks/sa/yorke-peninsula/port-hughes-holiday-park" },
  ],
});
