import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Can you travel around Australia without a car?", "Yes. Coaches and trains link the east coast from Melbourne to Cairns and reach Adelaide, Alice Springs, Darwin, Broome and Perth, with flights for the long gaps. National parks, beaches and camps away from towns are the hard part, and need a tour, a transfer or a few days of car hire."],
  ["Can you travel Australia by train?", "Partly. Trains run Sydney to Melbourne and Brisbane, Brisbane to Cairns, Melbourne to Adelaide, Adelaide to Darwin and Sydney to Perth. There is no railway along the whole coast of Western Australia, and the long outback trains are all-inclusive holidays with prices to match."],
  ["Is there a bus pass for Australia?", "Yes. Greyhound sells East Coast passes for Melbourne to Cairns from A$319 for 7 days, and National passes for any of its routes from A$465 for 15 days. The days run consecutively."],
  ["Can you travel Western Australia without a car?", "Yes, with planning. Transwa coaches and trains cover the south west and as far as Kalbarri and Esperance, and Integrity Coach Lines runs between Perth and Broome with hop-on, hop-off passes. Departures are not daily everywhere, so build the trip around the timetable."],
  ["Can you go camping in Australia without a car?", "Yes, at holiday parks within reach of a station or coach stop, and at walk-in campgrounds you can get to from one. Most free camps and many national park campgrounds need a vehicle."],
] as const;

export default article({
  slug: "travel-australia-without-a-car", publishAt: "2027-02-05",
  title: "Travel Australia Without a Car in 2027: Buses, Trains and Passes",
  description: "Can you travel Australia without a car? Yes on the east coast. Greyhound passes from A$319, the long-distance trains, WA and Tasmania, and how to camp.",
  category: "Trip planning", region: "Australia",
  places: ["Sydney", "Melbourne", "Brisbane", "Cairns", "Adelaide", "Alice Springs", "Darwin", "Perth", "Broome", "Tasmania"],
  imageAlt: "A blue and yellow NSW TrainLink XPT passenger train curving through farmland near Morrisons Hill, New South Wales, under a clear sky",
  intro: "You can travel Australia without a car, and it is easy between the towns and cities on the east coast, harder in Western Australia and the outback, and awkward anywhere the bus does not stop. Coaches do most of the work, trains cover a few long routes, and a flight or a few days of car hire fills the gaps. Fares and timetables below were checked on 23 December 2026.",
  related: ["bus-train-costs-australia-2026", "domestic-flight-costs-australia-2026", "public-transport-costs-australia-2026", "campervan-relocations-australia", "car-hire-australia", "east-coast-road-trip-sydney-cairns"],
  sections: [
    section("Where it works and where it does not", ["It works best on the east coast, where Melbourne, Sydney, Byron Bay, Brisbane, Noosa, Airlie Beach and Cairns sit on well-used coach routes and most have beds within reach of the stop. Cities have their own buses, trains and trams, and fares are covered in our public transport costs guide. For three or four weeks, this is the trip to plan without a licence.", "It works less well in the Kimberley, on the Nullarbor and in much of inland Queensland, where departures may be days apart. National parks are the other gap: a coach will drop you in the nearest town, then you need a tour or a transfer for the last stretch. Uluru is the clearest case, because the coach goes to Alice Springs and the rock is a long way further."], ["East coast: easy", "Outback: plan around timetables", "Parks: tours or transfers"]),
    section("Coach passes and what they cost", ["The cheapest way to cover a lot of ground is a Greyhound pass. An East Coast pass gives unlimited trips between Melbourne and Cairns in either direction, and a National pass covers any route on the company's network, including Adelaide to Darwin through Alice Springs, Brisbane to Mount Isa and Broome to Darwin.", "Count the days before you buy. A pass runs on consecutive days, so a week spent on one island or beach still uses it up. If you will make only three or four long moves, price single tickets first, which our bus and train costs guide helps you compare, and remember you can add days to a pass. Book seats early around Christmas and Easter."], ["East Coast: Melbourne to Cairns", "National: any Greyhound route", "Days run consecutively"], {
      caption: "Greyhound pass prices from the company's website, 23 December 2026, in Australian dollars. Offers change.",
      head: ["Pass length", "East Coast, from", "National, from"],
      rows: [
        ["7 days", "$319", "Not listed"],
        ["15 days", "$405", "$465"],
        ["30 days", "$489", "$575"],
        ["60 days", "$561", "$659"],
      ],
    }),
    section("The long-distance trains", ["Trains are a good swap for the longest coach legs where a line exists, and the two outback services are holidays in their own right. The Ghan and the Indian Pacific include cabins, meals and excursions and cost far more than a coach or a flight, so choose them for the journey. The regional trains are the practical ones.", "Timetables are thinner than you might expect. The Overland between Melbourne and Adelaide runs twice a week each way and the Brisbane to Cairns train four times a week, so check the day before you fix your plan. Coaches replace trains during track work, and NSW TrainLink sells a Discovery Pass for hopping on and off its network."], ["Book regional trains early", "Cairns train: four a week", "Adelaide: Mondays and Fridays from Melbourne"], {
      caption: "Long-distance passenger trains, from the operators' pages, 23 December 2026. Times are approximate.",
      head: ["Route", "Train", "How long", "When it runs"],
      rows: [
        ["Sydney to Melbourne", "NSW TrainLink XPT", "About 11 hours", "Morning from Central"],
        ["Sydney to Brisbane", "NSW TrainLink XPT", "About 15 hours", "Morning from Central, some legs by coach"],
        ["Brisbane to Cairns", "Spirit of Queensland", "About 25 hours", "Leaves Brisbane Mon, Wed, Fri, Sat"],
        ["Melbourne to Adelaide", "The Overland", "A full day", "Leaves Melbourne Mon and Fri"],
        ["Adelaide to Darwin", "The Ghan", "2 to 3 nights", "Set departure dates"],
        ["Sydney to Perth", "Indian Pacific", "3 to 4 nights", "Set departure dates"],
      ],
    }),
    section("Western Australia, the Northern Territory and the outback", ["You can see the west without a car, but you will be working to someone else's timetable. Transwa runs coaches and trains from Perth to Margaret River and Augusta, Albany, Esperance, Geraldton and Kalbarri. North of there, Integrity Coach Lines runs between Perth and Broome, with hop-on, hop-off passes that let you stop at towns such as Geraldton, Carnarvon and Port Hedland.", "For the Top End and the Red Centre, ride the coach or the Ghan to Darwin and Alice Springs, then join a tour for Kakadu, Litchfield or Uluru. Flying into Ayers Rock airport is the direct way to Uluru. Our domestic flight costs guide shows when a flight beats two days on a coach, which is often the case between the east and west coasts."], ["Perth to Broome by coach", "Tours from Darwin and Alice Springs", "Fly coast to coast"]),
    section("Tasmania and Bass Strait", ["Tasmania is one of the better places for a traveller without a car this summer and autumn, because public buses and the Derwent ferries are free until 30 June 2027. That covers general public services, not private shuttles or tours, and the trailheads at places such as Cradle Mountain are usually reached by a booked transfer.", "Get there by plane, or on the Spirit of Tasmania as a foot passenger from Geelong. Foot passengers check in inside the terminal, which opens 2.5 hours before departure and closes 45 minutes before sailing. A ferry suits travellers with heavy gear, while a flight is quicker. If you plan to take gas for a stove, buy it after you land, because gas cartridges cannot fly."], ["Free public buses to 30 June 2027", "Foot passengers can use the ferry", "Buy stove gas on arrival"]),
    section("Camping and national parks without a car", ["A tent works well with coaches if you choose the camp by the stop, so check the walk from the station before you book. Some holiday parks in coastal towns sit close enough to walk to, and others are a taxi ride out. In the outback, the Ayers Rock Campground at Yulara has tent sites and a complimentary shuttle to the resort's shops and restaurants, about 20 km from Uluru.", "From Melbourne, V/Line coaches reach Halls Gap in the Grampians via Ballarat, Ararat and Stawell, and run along the Great Ocean Road to Apollo Bay, with a summer timetable. The Blue Mountains are on the train line from Sydney. Once you are there, walk-in campgrounds are the ones that suit you, and each park's page says whether you need a booking and how far the walk is.", "Skip free camping as a plan. Most free camps are rest areas and reserves along roads with no coach stop, and camping outside a signed spot can bring a fine. Our guide to whether free camping is legal explains the rules."], ["Choose camps by the coach stop", "Halls Gap and Apollo Bay by coach", "Leave free camps to drivers"]),
    section("When to borrow a car", ["Hire a car for two or three days where the sights are close to each other but no bus links them: the Great Ocean Road, Margaret River, the Atherton Tableland or Kakadu in the dry. Picking up and dropping off in the same town avoids a one-way fee. Check your licence and the minimum age, and our car hire guide lists the fees and limits to look for.", "If you can drive but do not want to buy a car, a campervan relocation moves a hire van between cities for a very low daily rate, with a fixed route and date. It suits a flexible traveller who can leave at short notice, not someone on a timetable."], ["Hire for the spread-out bits", "Return to the same town", "Relocations need a licence"]),
    { ...section("Plan your stops in AussieCamps", ["AussieCamps lists campgrounds, holiday parks and other places to stay around the towns a coach passes through, along with drinking water points, from park agencies and public data. Save the places you can walk to from each stop and add them to a trip in order, so you know the night's options before the bus arrives.", "AussieCamps runs on iPhone."], ["Save camps near each stop", "Keep your stops in order", "Check before you book"]), cta: true },
  ],
  sources: [
    { label: "Greyhound Australia: travel passes", url: "https://www.greyhound.com.au/travel-passes/" },
    { label: "Greyhound Australia: bus routes", url: "https://www.greyhound.com.au/bus-routes/" },
    { label: "Transport for NSW: Sydney to Melbourne by train", url: "https://transportnsw.info/destination-route/SYD/MEL" },
    { label: "Transport for NSW: Sydney to Brisbane by train", url: "https://transportnsw.info/destination-route/SYD/BNE" },
    { label: "Queensland Rail Travel: Spirit of Queensland", url: "https://www.queenslandrailtravel.com.au/railexperiences/ourtrains/spiritofqueensland" },
    { label: "Journey Beyond: The Overland", url: "https://www.journeybeyondrail.com.au/the-overland/" },
    { label: "Journey Beyond: The Ghan", url: "https://www.journeybeyondrail.com.au/journeys/the-ghan/" },
    { label: "Journey Beyond: Indian Pacific", url: "https://www.journeybeyondrail.com.au/journeys/indian-pacific/" },
    { label: "Transwa", url: "https://www.transwa.wa.gov.au/" },
    { label: "Integrity Coach Lines", url: "https://www.integritycoachlines.com.au/" },
    { label: "V/Line: train and coach timetables", url: "https://www.vline.com.au/Timetables/Additional-pages/train-coach-timetable-list" },
    { label: "Tasmanian Government: a full year of free public transport", url: "https://www.building.tas.gov.au/news/a-full-year-of-free-public-transport-across-tasmania" },
    { label: "Spirit of Tasmania: sailing day information", url: "https://www.spiritoftasmania.com.au/sailing-information/check-in-and-boarding/" },
    { label: "Ayers Rock Resort: Ayers Rock Campground", url: "https://www.ayersrockresort.com.au/accommodation/ayers-rock-campground" },
    { label: "Civil Aviation Safety Authority: banned items", url: "https://www.casa.gov.au/packright/banned-items" },
  ],
});
