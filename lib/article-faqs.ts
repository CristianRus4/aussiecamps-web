/**
 * Two questions per guide, in the words people search them, answered in two or three sentences.
 * Comparison guides ("best apps", "alternatives") carry up to four, drawn from searches that name
 * the competing apps.
 *
 * These are the guide's own questions, not the homepage's: a site that answers "what is
 * AussieCamps?" in twelve FAQPage blocks is competing with itself, so nothing here repeats a
 * homepage question. Road trip guides carry none. An itinerary is not a question-shaped search, and
 * Google points FAQ markup at pages that answer questions.
 *
 * They live in one file rather than inside each article record so the whole set can be read, and
 * repetition spotted, in one screen. `lib/site.ts` attaches them by slug.
 *
 * Answers stay at the level the guide can stand behind. Almost everything here is set by a state,
 * a territory or a council rather than nationally, so where a rule would date the answer says who
 * sets it and sends the reader to that authority, which is the standard the articles themselves
 * hold to.
 */
export const articleFaqs: Record<string, readonly (readonly [string, string])[]> = {
  // --- Rules & safety, state by state ---------------------------------------
  "camping-rules-new-south-wales": [
    ["Can you free camp in New South Wales?", "Yes. Every NSW state forest except Cumberland and Strickland allows free camping for up to four weeks, first come first served. Some national park campgrounds have no camping fee but still need a booking with a $6 booking fee."],
    ["Do you need to book NSW national park campsites?", "For most listed campgrounds, yes, including free ones, which charge a $6 booking fee, and popular coastal campgrounds can book out over summer and school holidays. A few basic listed sites, such as Tuross River campground, and remote camping at unlisted sites need no booking."],
  ],
  "camping-rules-queensland": [
    ["Do you need a permit to camp in Queensland national parks?", "Yes. Every camp in a Queensland national park, state forest or recreation area needs a permit booked and paid for before you arrive, $7.75 per person or $31 per family a night in 2026, and the tag or permit details must be displayed at camp."],
    ["Where can you free camp in Queensland?", "Not in parks or forests, which all charge. Free camping means council campgrounds that allow it. Roadside rest areas let you stop for up to 20 hours unless a sign says otherwise, but the state says they are not camping sites, and many coastal councils, including Cairns, ban camping on council land."],
  ],
  "camping-rules-victoria": [
    ["Can you camp for free in Victoria?", "Yes. You can camp in most of Victoria's state forests at no charge for up to 28 consecutive nights, at least 20 metres from waterways, every state forest campground is free except Murrindindi Scenic Reserve, and some Parks Victoria campgrounds such as King Hut and Warby-Ovens are free with no booking."],
    ["Do Victorian national park campsites need booking?", "Bookable campgrounds do, and their camping fees have been half price since July 2025 and stay that way until July 2027. Wilsons Promontory uses quarterly booking releases rather than a ballot, and some Great Ocean Road sites are now booked through the Great Ocean Road Coast and Parks Authority."],
  ],
  "camping-rules-tasmania": [
    ["Do you need a parks pass to camp in Tasmania?", "Yes, inside a national park. The pass covers entry and most park campgrounds charge a fee on top. The holiday pass, $98.35 per vehicle for up to two months, beats daily passes from the third day, and council campgrounds outside parks need no pass."],
    ["Can you free camp in Tasmania?", "Yes, at council sites that allow it, at free park campgrounds such as Huon and Teds Beach in Southwest National Park, and on most Sustainable Timber Tasmania land unless signs say otherwise. On reserved land you cannot camp within 500 metres of a road outside a designated camping area."],
  ],
  "camping-rules-south-australia": [
    ["Do you need a permit to camp in South Australian parks?", "Yes, almost everywhere. National park campsites are booked and paid for before you arrive, online or through a booking agent, and the booking usually covers vehicle entry to that park. The Simpson Desert parks use the 12-month Desert Parks Pass instead, which is also compulsory east of Dalhousie Springs in Witjira."],
    ["Can you park a campervan anywhere in South Australia?", "No. You can camp on Crown land for up to 21 days without approval, at council sites and rest areas where signs allow an overnight stop, and at booked park campsites. Some councils ban or limit overnight stays, so read the sign at the exact spot."],
  ],
  "camping-rules-western-australia": [
    ["Can you camp anywhere in Western Australia?", "No. Camping outside a licensed caravan park or camping ground needs approval, national park camping is limited to designated campgrounds, and signed overnight rest stops allow up to 24 consecutive hours without approval."],
    ["Do WA national parks charge an entry fee?", "Some do. Karijini and Cape Range charge $18 per standard vehicle, or $10.50 with a concession, on top of camping fees of $10.50 to $21 per adult a night at most campgrounds. The All Parks Pass costs $135 a year and holiday passes start at $32."],
  ],
  "camping-rules-northern-territory": [
    ["Do you need a permit to camp in the Northern Territory?", "In NT parks you book and pay for a campsite online and, as a visitor, also hold an NT Parks Visitor Pass. Camping outside a designated campground needs its own permit, and entering Aboriginal land needs a land council permit arranged before you go."],
    ["When is camping in the Northern Territory not possible?", "Many Top End campgrounds and unsealed roads close during the wet and run-off, roughly November to April, and parks can close at short notice for flooding or fire. Garig Gunak Barlu opens only in the dry season, and Kakadu's Jim Jim and Twin Falls area is closed for all of 2026."],
  ],
  "camping-rules-act": [
    ["Can you free camp in the ACT?", "No. Vehicle-based camping is allowed only at established campgrounds, all of which need a booking and charge a fee, and camping on other public land without a permit can bring up to 20 penalty units. Bushwalkers may camp in remote parts of Namadgi."],
    ["Do you need to book camping in Namadgi National Park?", "Yes. Honeysuckle, Orroral and Mount Clear need bookings made in advance, fees apply and stays are capped at seven consecutive days, although entry to the park itself is free. Woods Reserve is closed until early 2027."],
  ],
  "is-free-camping-legal-australia": [
    ["Is free camping legal in Australia?", "Yes, but only where the land manager allows it, through signs or a standing rule: there is no national right to camp wherever a vehicle can park. Most state forests in New South Wales and Victoria, South Australian Crown land for up to 21 days, council sites that say so and rest areas whose rules allow an overnight stop are the main legal options; most national park campgrounds charge a fee or need a booking."],
    ["Can you camp on the side of the road in Australia?", "Usually not. Roadside stops are limited to rest areas whose rules or signs allow an overnight stop, such as Western Australia's signed 24-hour stops. Queensland lets you stop at a rest area for up to 20 hours unless a sign says otherwise, but says rest areas are not camping sites, and it bans camping on state roads outside a narrow 4pm to 8am fatigue exception."],
  ],
  "campfires-camping-australia": [
    ["Can you have a campfire while camping in Australia?", "Yes, when there is no fire ban for the district and the campground allows fires, using the fireplace provided and wood you bring in. During a Total Fire Ban, or a local fire ban in Queensland, solid-fuel fires are illegal everywhere in that area, fire rings included."],
    ["Can you use a gas stove on a total fire ban day?", "It depends on the state and the land. NSW national parks generally ban visitor-owned gas cookers on those days, ACT parks switch off gas barbecues, Tasmania allows LPG and electric stoves but not liquid-fuel ones, and Queensland allows contained gas and spirit stoves during a fire ban. In South Australia, check the park fire restrictions for the park you are in."],
  ],
  "sleeping-in-car-australia": [
    ["Is it legal to sleep in your car in Australia?", "Yes, where camping is allowed: booked campgrounds, state forests that permit camping, and rest areas whose rules or signs allow an overnight stop. Many councils count sleeping in a parked car as camping and fine it on streets, beaches and car parks, such as Surf Coast Shire's $300 on-the-spot fine."],
    ["Can you sleep in your car in a national park?", "Only where the park allows camping, which usually means a designated campground booked in advance. A car left overnight at a day-use area or trailhead counts as camping without permission."],
  ],
  "driving-in-australia-overseas-licence": [
    ["Can you drive in Australia on an overseas licence?", "Yes, as a visitor, provided the licence is current and covers the class of vehicle. The rules are set per state, and each has its own time limit and its own point at which a visitor becomes a resident who must convert."],
    ["Do you need an International Driving Permit in Australia?", "Only if your licence is not in English. Where it is not, you must carry an official English translation or an International Driving Permit together with the original licence."],
  ],
  "overseas-driver-licence-australia-state-guide": [
    ["How long can you drive on a foreign licence in Australia?", "As a genuine visitor, for the length of your stay in most states. The clock only starts when you become a permanent resident, and then the window to convert is short, often three months, and it differs by state."],
    ["Which state's rules apply if you are driving across Australia?", "The state you are in at the time, not the one you landed in. Licence recognition, demerit points and the rules for probationary drivers are all state matters, which is why they change as you cross a border."],
  ],
  "interstate-biosecurity-road-trip": [
    ["Can you take fruit and vegetables across Australian state borders?", "Often not. Fruit fly exclusion zones and interstate quarantine rules restrict fresh fruit, vegetables, honey and plants, and the restricted list changes by direction of travel and by zone."],
    ["What happens at an Australian quarantine checkpoint?", "You either bin the restricted items in the disposal bins provided before the line, or you declare them. Disposing costs nothing; being caught with them carries an on-the-spot fine, and inspections on the WA and SA borders are routine."],
  ],
  "camping-weather-safety-australia": [
    ["What weather should campers in Australia plan for?", "Heat and fire in the south over summer, the wet season and cyclones in the north, and flash flooding almost anywhere. The Bureau of Meteorology's warnings are the source that matters, and they change through the day."],
    ["What should you do if a bushfire starts near your campsite?", "Leave early, before it is close. Waiting to see costs people their lives every summer here, and a campsite is not defendable. Know your exit road, and treat a total fire ban day near bush as a day to be somewhere else."],
  ],
  "driving-in-australia-road-rules-visitors": [
    ["What are the most important road rules for visitors to Australia?", "Drive on the left, keep to the posted limit, which is enforced by camera far more than by patrol, and observe the 0.05 blood alcohol limit. Give way rules at roundabouts and the rules for school zones catch visitors out most often."],
    ["What is the speed limit in Australia?", "Typically 100 or 110 km/h on the open road and 50 km/h in built-up areas, but limits are set per state and differ. The Northern Territory has some 130 km/h sections, and school zones drop sharply at posted times."],
  ],
  "australian-road-signs-visitors-guide": [
    ["What Australian road signs do visitors need to know?", "The ones with no overseas equivalent: floodway and depth markers, road train warnings, kangaroo and livestock signs, and the yellow advisory speed on a curve. Grid and unfenced stock signs mean animals may be on the road."],
    ["What does a floodway sign mean?", "That the road crosses a watercourse and can be under water without warning. The depth markers beside it show how deep, and the rule is the national one: if it is flooded, forget it. Most flood deaths in Australia happen in vehicles."],
  ],
  "campervan-driving-australia-safety-guide": [
    ["What do you need to know about driving a campervan in Australia?", "Its height, its width and how it behaves in crosswind, because all three matter on narrow roads and when a road train passes. Most rental agreements also restrict unsealed roads, which rules out a lot of the good camping."],
    ["Do campervans have a different speed limit in Australia?", "Under 4.5 tonnes, generally no. Heavier vehicles and anything towing face lower limits in some states, and the limit is a maximum rather than a target for a high-sided vehicle in wind."],
  ],
  "towing-caravan-australia-road-rules": [
    ["What is the speed limit for towing a caravan in Australia?", "It depends on the state. Western Australia caps any vehicle towing a trailer or caravan at 100 km/h. In NSW the 100 km/h cap applies when the towing vehicle's GVM or GCM is over 4.5 tonnes; below that the posted limit applies. Check each state's towing rules before crossing a border, and drive to the rig's stability and the conditions."],
    ["Do you need a special licence to tow a caravan in Australia?", "A standard car licence covers a tow vehicle of up to 4.5 tonnes gross vehicle mass (GVM); a heavier vehicle needs a light rigid licence or higher. The licence does not raise towing limits: the loaded caravan must stay within the lowest of the vehicle's towing capacity, the towbar and coupling rating, the caravan's own rating and the tyres' load rating. In NSW, learners cannot tow and P1 drivers may only tow trailers up to 250 kg unladen."],
  ],
  "driving-with-road-trains-australia": [
    ["How do you safely overtake a road train?", "With a very long clear stretch and a firm decision. A road train can run to 53.5 metres, so overtaking takes far more road than a truck, and pulling back in early is what causes the crashes. If in doubt, do not."],
    ["What should you do when a road train comes the other way?", "Slow down, move as far left as you safely can and expect a wall of air and stones as it passes. On a single-lane bitumen road you are expected to put your left wheels onto the gravel, and the driver will do the same."],
  ],
  "australia-road-trip-fatigue-wildlife-safety": [
    ["Why should you avoid driving at night in outback Australia?", "Because that is when kangaroos, cattle and camels are on the road, and they move toward headlights rather than away. Almost every experienced outback driver keeps to the hours between sunrise and late afternoon for this reason."],
    ["What should you do if an animal runs onto the road?", "Brake in a straight line and accept the hit rather than swerving. Swerving at highway speed is what rolls vehicles, and it turns an insurance claim into a serious crash."],
  ],
  "australia-road-rules-state-differences": [
    ["Do Australian road rules change between states?", "Yes, more than visitors expect. Speed limits, towing limits, mobile phone penalties, keep-left rules and the treatment of overseas licences are all set by each state and territory, and they apply from the moment you cross the border."],
    ["Which rules differ most across Australian states?", "Towing speed limits, the minimum passing distance for cyclists, the rules for driving on unsealed roads in a rental, and school zone times. Most states record demerit points from an interstate offence on your home licence, although Western Australia does not."],
  ],

  // --- Camping guides -------------------------------------------------------
  "camping-with-dogs-australia": [
    ["Can you take a dog camping in Australia?", "In many places, but not national parks. Dogs are banned from almost all Australian national parks, and state forests, council reserves and caravan parks are where dog-friendly camping actually is."],
    ["Why are dogs banned in Australian national parks?", "Because of the risk to native wildlife, and because 1080 baiting for foxes and wild dogs is used in and around many parks. A baited dog dies quickly, and the baits are not always signed as clearly as you would hope."],
  ],
  "caravan-park-vs-holiday-park": [
    ["What is the difference between a caravan park and a holiday park?", "Very little in practice: both are commercial parks with powered and unpowered sites, amenities and usually cabins. Holiday park usually signals more family facilities such as a pool, playground or activities, and often more cabins."],
    ["When is a caravan park worth the money?", "When you need power, hot showers, laundry and a resupply at once, or when the free and low-cost options nearby are full. Many long-trip travellers book one serviced night after two or three nights of bush camping."],
  ],
  "dump-points-australia-guide": [
    ["Where can you empty a caravan toilet in Australia?", "At a dump point. Public ones sit at showgrounds, rest areas, visitor centres and roadhouses and are listed on the National Public Toilet Map, and many caravan parks have their own. Never use a drain or the ground, and use a toilet only where it is signed for cassette disposal."],
    ["Can you empty grey water on the ground in Australia?", "Not as a rule. Grey water goes into a dump point or wherever the campground directs, and where there are no facilities the Victorian state forest standard is to tip washing-up water at least 50 metres from waterways."],
  ],
  "camping-water-planning": [
    ["How much water do you need for remote camping in Australia?", "Plan on at least five litres per person per day for drinking and cooking, more in heat, and carry a reserve on top for a breakdown. On outback tracks the standard advice is enough water to sit still for several days."],
    ["Is campground tap water in Australia safe to drink?", "In towns and caravan parks, generally yes. In national parks and remote campgrounds, tank water and bore water are common and often signed as not for drinking, so carry a filter or boil it."],
  ],
  "responsible-camping-australia": [
    ["What does responsible camping mean in Australia?", "Camping only where it is permitted, carrying out every piece of rubbish, using dump points for waste, keeping to fire rules and leaving no trace of the site. The free camping that still exists here survives because most people do this."],
    ["What is the biggest mistake campers make in Australia?", "Toilet waste, and after that fire. Human waste near a campsite or a waterway is what closes free sites, and an escaped campfire in the wrong conditions is a criminal matter as well as a catastrophic one."],
  ],
  "choosing-campsite-australia": [
    ["How do you choose a good campsite in Australia?", "Look at the ground, the trees above it and the water near it before the view. Flat, well-drained ground away from overhanging limbs and above any watercourse is worth more than a photogenic spot, particularly in summer storms."],
    ["What should you avoid when picking a campsite?", "Dry creek beds and floodways, ground under large eucalypts, which drop limbs without warning, and anywhere downhill of a slope in fire season. Also check where the afternoon sun and the prevailing wind will be."],
  ],

  // --- Trip planning --------------------------------------------------------
  "camping-packing-list-australia": [
    ["What do you need to pack for camping in Australia?", "A tent, a tarp for shade, warm bedding, head torches, a stove, at least 20 litres of water capacity, sun protection, insect repellent and a first aid kit with two wide elastic bandages. The guide has a full table for two people."],
    ["How much water should you carry when camping in Australia?", "South Australia's parks service advises 6 litres a person a day in mild weather and 10 litres in the heat, plus a reserve for three to four days in remote areas."],
    ["Can you bring camping gear into Australia?", "Yes, if it is clean. Remove all soil and seeds from boots, tents and pegs, and declare the gear on arrival. Gas canisters are not allowed on planes, so buy them there."],
    ["What do people most often forget on an Australian camping trip?", "Warm clothing for cold inland nights, a tarp for shade, and enough water containers. A 12 volt charger comes next, because many park camps have no power."],
  ],
  // --- Road trips rewritten as day-by-day plans (28 December 2026) -----------
  "perth-to-broome-road-trip": [
    ["How long does it take to drive from Perth to Broome?", "The direct drive is about 2,215 km and 26 hours at the wheel, so three to four days. With Kalbarri, Shark Bay, Ningaloo and Karijini, allow 15 days for about 3,300 km."],
    ["What is the best time to drive from Perth to Broome?", "May to September. It is dry and the days are warm. From November to April, cyclones and floods can close roads, and the heat is extreme."],
    ["Are the Ningaloo campsites open after Cyclone Narelle?", "Most camps in Cape Range National Park are open again. All five Nyinggulara National Park camps were still closed on 28 December 2026, and 14 Mile closes from 1 January 2027. Check ParkStay before you go."],
    ["Do you need a 4WD to drive from Perth to Broome?", "No. The main road is sealed and a campervan can reach Kalbarri, Exmouth and Cape Range. Karijini has some gravel roads, so ask about them after rain and check your hire agreement."],
  ],
  "east-coast-road-trip-sydney-cairns": [
    ["Can you drive from Sydney to Cairns in two weeks?", "Yes. It is about 3,050 km along the coast, or around three hours of driving a day, with one full day off at Airlie Beach. Three or four weeks is more relaxed."],
    ["How far is Sydney to Cairns by road?", "About 2,410 km and 31 hours of driving by the direct route, or about 3,050 km with the coastal stops in this plan."],
    ["When is the best time to drive from Sydney to Cairns?", "May to October. The north is dry, and the risk from stinging jellyfish is lower. It is also outside the cyclone season, which is 1 November to 30 April."],
    ["Can you swim in the sea in north Queensland?", "From November to May, only inside a stinger net and in a full suit. Crocodiles are a risk all year in the north, so follow the signs or use the free lagoons in Airlie Beach and Cairns."],
  ],
  "great-ocean-road-camping-guide": [
    ["Do you have to book to see the Twelve Apostles?", "Yes, since 16 October 2026 visits are booked by time slot on twelveapostles.org.au. Entry is free until 12 April 2027. You may get in without a booking if there is space."],
    ["Where can you camp on the Great Ocean Road?", "At caravan parks in Torquay, Anglesea, Lorne, Apollo Bay and Port Campbell, or at seven drive-in camps in Great Otway National Park, including Aire River and Johanna Beach. All need a booking."],
    ["How many days do you need for the Great Ocean Road?", "Three days from Melbourne to Warrnambool, with nights at Apollo Bay and in the Otways. Two days is possible if you turn back at Port Campbell."],
    ["Can you sleep in your car on the Great Ocean Road?", "No. Councils and the coast authority ban sleeping in vehicles outside marked campsites, and they fine people in season."],
  ],
  "south-west-wa-camping-loop": [
    ["How long do you need for a South West WA road trip?", "Twelve days for the full loop through Margaret River, Albany and Esperance, about 2,150 km. Ten days is enough if you turn back at Albany."],
    ["Can you still climb the trees near Pemberton?", "Yes. The Gloucester Tree reopened in June 2026 and goes up to 37 m. The Bicentennial Tree is open only to the first platform at 20 m while it is upgraded."],
    ["How much does it cost to camp at Lucky Bay?", "$21 an adult and $5 for children aged 6 to 15 a night, plus $18 park entry for each vehicle. You must book online, up to 180 days ahead."],
    ["When is wildflower season in South West WA?", "August to November, moving south as the months pass. September and October are best between Margaret River and Esperance."],
  ],
  "campervan-road-trip-budget-australia": [
    ["How much does a campervan trip around Australia cost?", "Fuel and the vehicle dominate, and campsites are usually the smallest line. The guide breaks a realistic day into vehicle, fuel, camp fees, food and park passes, with dated Australian dollar figures."],
    ["How do people keep an Australian road trip cheap?", "By moving slowly, which cuts the fuel that dominates the budget, by mixing free and low-cost council sites with the occasional caravan park, and by cooking rather than eating out. Distance is the expensive part of Australia."],
  ],
  "best-time-camping-australia": [
    ["When is the best time to camp in Australia?", "It depends which half you are in, and they are opposite. The north is dry season, roughly May to September; the south is spring and autumn, with summer too hot and fire-prone inland and winter cold in the high country."],
    ["Can you camp in northern Australia in the wet season?", "Mostly not. From November to April the Top End and the Kimberley see road closures, campground closures, extreme humidity and cyclones, and many unsealed roads are impassable for months."],
  ],
  "first-campervan-trip-australia": [
    ["What should you know before your first campervan trip in Australia?", "That the distances are longer than they look, that the vehicle is taller and wider than you are used to, and that booking ahead matters over school holidays. Start with shorter driving days than you think you need."],
    ["How far should you drive on the first day?", "Not far. A few hours is plenty while you are learning the vehicle, particularly after a long flight, and it leaves daylight to set up and find out what the van does and does not have."],
  ],
  "camping-without-phone-signal": [
    ["How much of Australia has mobile coverage?", "A small fraction of the land area, though most of the population. Telstra has the widest rural network by some margin, and away from highways and towns you should plan on no coverage at all."],
    ["What should you carry for camping beyond phone signal?", "Offline maps and place details, a paper map as backup, and for genuinely remote travel a satellite messenger or a PLB. A PLB is the one that summons rescue, and it is often available to hire rather than buy."],
  ],
  "road-trip-fuel-planning-australia": [
    ["How far apart are fuel stops in outback Australia?", "Hundreds of kilometres on the main outback routes, and further on the tracks. Plan your range on reaching the stop after the one you intend to use, because roadhouses run dry, close early and have card systems that fail."],
    ["Should you carry jerry cans in Australia?", "On the remote routes, yes, and they should be proper approved containers carried outside the living space. On sealed highway routes between towns it is unnecessary weight."],
  ],

  // --- App guides -----------------------------------------------------------
  "how-to-plan-trip-aussiecamps": [
    ["How do you plan a road trip in AussieCamps?", "Save the places you are considering, add them to a trip as stops, then drag them into the order you will drive. Each leg shows its distance, and each stop carries its own date, arrival notes and weather."],
    ["Can you change a trip once it has started?", "That is what the ordering is for. Stops can be reordered, dated and ticked off as you go, so a weather change or a full campground means moving a stop rather than rebuilding the plan."],
  ],
  "how-to-use-aussiecamps-filters": [
    ["Can you filter for free camps with toilets?", "Yes, and that combination is the point of the filters. Fee, amenities, access features, place type, state, rating and online booking stack together, so \"free camps with toilets and drinking water\" is a single query."],
    ["Why does a filtered search return nothing?", "Almost always because the filters are stacked tighter than the area allows. Widen the map or drop the least important amenity, and clear the rating filter first, since it excludes places that simply have no ratings yet."],
  ],
  "save-collections-aussiecamps": [
    ["What is the difference between smart and custom collections?", "Smart collections fill themselves: Liked, Starred, Want to visit, Visited, Pins and All saved update as you mark places. Custom collections are ones you name and build, for a state, a season, a vehicle or a shortlist."],
    ["Do saved places sync between devices?", "With iCloud enabled, yes: saved states, collections and trip data follow your Apple Account. Without it, everything stays on the one device."],
  ],
  "aussiecamps-place-details": [
    ["What information does a place screen show?", "Photos, a description, opening information, fees, terms and conditions, amenities grouped by type, current alerts, ratings, contact and booking details, weather, and directions."],
    ["How do you tell whether a campground suits your vehicle?", "Read the access and amenity detail rather than the category. Access notes, surface, size limits and power availability are what decide whether a site works for a big rig, and none of it is visible from a pin on a map."],
  ],
  "aussiecamps-widgets-guide": [
    ["What can AussieCamps widgets show?", "The next stop on your current trip, a collection you are working from, and places near you, on the home screen without opening the app. They are most useful on a travel day, when the question is simply what is next."],
    ["Do widgets work without reception?", "The parts drawn from the bundled place data do. Anything live, such as weather, updates when there is a connection and shows the last value it had until then."],
  ],
  "best-camping-app-australia": [
    ["What is the best camping app in Australia?", "It depends on your phone and how you travel. On iPhone, AussieCamps pairs official campground, rest area and dump point data that stays readable without signal with a full trip planner, and needs no account. WikiCamps Australia has a community-built database of more than 60,000 sites for a one-off A$9.99, and CAMPS lists sites its own team has checked."],
    ["Is WikiCamps free?", "No. As of December 2026, WikiCamps Australia costs A$9.99 as a one-off purchase on each platform, with no subscription, and the App Store lists advertising in the app. CamperMate is a free alternative."],
    ["Which camping app works without phone signal?", "They keep different things. AussieCamps stores place details on the phone with no download step, while map tiles, directions and weather need signal. WikiCamps keeps downloaded content and up to three planned trips, CAMPS and CamperMate let you download maps and site information, and Full Range Camping keeps listings offline with Premium."],
    ["Is there a free camping app for Australia?", "CamperMate is free, with ads, and Hipcamp is free to download with each stay paid to its host. AussieCamps is a free download with free hotel, motel and holiday park listings, but its campground, rest area and dump point data needs the Pass."],
    ["Is there a camping app with no login and no ads?", "Yes. AussieCamps has no account, sign-in or email code and never shows an ad, and your saved places and trips sync through iCloud. WikiCamps now needs an account with an emailed code, and both WikiCamps and CamperMate list advertising on the App Store."],
    ["What is the best camping app for caravans and motorhomes?", "On iPhone, AussieCamps maps 1,393 dump points (230 with a washout), 3,004 drinking water points and 5,552 rest areas from official sources. CAMPS Australia Wide filters sites by set-up, including big rigs, and runs on Android too."],
  ],
  "wikicamps-alternatives": [
    ["What is a good alternative to WikiCamps?", "It depends on what you want to change. AussieCamps has no login and no ads, with official park and road authority data on iPhone, CAMPS lists sites its own team has checked, and CamperMate is free and also covers New Zealand."],
    ["Is there a free alternative to WikiCamps?", "CamperMate is free with no in-app purchases. Hipcamp is free to download, but you pay each host for a booking. AussieCamps is also free to download, with in-app purchases, and it never shows ads."],
    ["Is WikiCamps still worth it in 2027?", "Many long-time users are less sure than they were. They say the new version is harder to use, logs them out and shows ads in an app they paid for, which is why many try an alternative such as AussieCamps."],
    ["Does WikiCamps have ads?", "Yes. WikiCamps shows ads inside the app, even though you pay for it. AussieCamps has no ads at all."],
  ],
  "campermate-alternatives": [
    ["What is better than CamperMate?", "It depends on what you want that CamperMate does not give you. AussieCamps uses park agency and road authority data with every place detail available offline on iPhone, WikiCamps Australia has 1.3 million traveller reviews by its own count for A$9.99 once, and CAMPS lists sites its own team has checked."],
    ["Is CamperMate free?", "Yes. As of October 2026 it is free to download with no in-app purchases on the Australian App Store. It shows ads and offers bookings and deals from partners."],
    ["Does CamperMate work offline?", "Partly. You can download maps and key information for use without signal, and version 5.8 added a satellite view that works with those downloaded maps."],
    ["Is there one app for camping in Australia and New Zealand?", "CamperMate covers both countries in one free app. WikiCamps sells separate apps for each country, and AussieCamps and KiwiCamping are separate iPhone apps for Australia and New Zealand."],
  ],
  "best-fuel-price-apps-australia": [
    ["What is the best app for cheap fuel in Australia?", "For travel across state lines, Petrol Spy shows official prices from most states in one free app. Within one state, the government tool is the cleanest source: FuelCheck in NSW and the ACT, Servo Saver in Victoria, FuelWatch in WA, FuelCheck TAS and MyFuel NT."],
    ["Is there a fuel price app for Victoria?", "Yes. Servo Saver in the free Service Victoria app shows prices that stations must report within 30 minutes, and from 4pm it shows the next day's maximum price."],
    ["Can you see tomorrow's petrol prices in Australia?", "In Western Australia and Victoria, yes. FuelWatch publishes WA's next-day prices from 2:30pm, and Servo Saver shows Victoria's next-day caps from 4pm. Both apply from 6am for 24 hours."],
    ["Which fuel app should I use in Queensland?", "Queensland has no government app. Its reporting scheme sends station prices to private apps, and Queensland Treasury lists those that receive the data, including Petrol Spy, FuelMap, MotorMouth, Pumped and RACQ Fuel and Deals."],
  ],
  "best-road-trip-planner-apps-australia": [
    ["What is the best app to plan a road trip in Australia?", "Use two kinds of app. A planner such as AussieCamps decides the stops, nights and dates, with distance and drive time for each leg and a forecast for each stop, and a navigation app such as Google Maps or Apple Maps handles the drive itself. For remote 4WD tracks, ExplorOz Traveller does both on its own maps."],
    ["How many stops can you add in Google Maps?", "Up to 9 stops on one route, counting the final destination, according to Google's help pages. Apple Maps allows up to 14 stops on a driving route. Longer trips need splitting into several routes or a dedicated trip planner."],
    ["Does Roadtrippers work in Australia?", "Its App Store listing says it is designed for road trips in the USA and Canada only, so it is not a good fit for Australia."],
    ["Can I plan a road trip offline in Australia?", "Partly. Google Maps and Apple Maps can navigate within downloaded areas, AussieCamps keeps place details on the phone with the Pass, WikiCamps keeps up to three downloaded trips and CAMPS downloads maps and sites. Live traffic, forecasts and new routes still need signal in most apps."],
    ["Is there a free road trip planner app for Australia?", "Google Maps and Apple Maps are free but cap a route at 9 and 14 stops. Wanderlog plans unlimited stops for free, with offline access in Pro. AussieCamps is free to download, and its trip planner comes with the Pass, from A$3.99."],
    ["Can two people plan the same road trip?", "In AussieCamps, yes: choose Collaborate when you share a trip and you both edit it live through iCloud, with no account to set up. Send copy makes a link anyone can open in a browser."],
  ],
  "best-caravan-rv-apps-australia": [
    ["What is the best app for caravanning in Australia?", "It depends on the question you need answered. CAMPS Australia Wide filters sites by set-up, including big rigs, AussieCamps uses official data for dump points, water and rest areas on iPhone, and WikiCamps has more than a million traveller reviews by its own count. Many caravanners pair one of these with a navigation app."],
    ["Is there an app that shows big rig friendly campsites?", "CAMPS Australia Wide lets you filter by camping set-up, including big rig, and shows big rig access on its dump points. WikiCamps lists site features for vehicle access, recorded by its users. Hipcamp has a rig type filter for its private-land stays. Check the site details before you commit to a narrow track."],
    ["What is an RV Friendly town?", "A town in the CMCA's RV Friendly program, which offers short-term, low-cost overnight parking of 24 or 48 hours for self-contained recreational vehicles, plus drinking water and a free dump point. CMCA publishes a map of them."],
    ["Do caravan apps work without phone signal?", "Partly. CAMPS, WikiCamps, CamperMate and CMCA Traveller let you download maps or site data before you go, and AussieCamps keeps place details on the phone. Live maps, routing and weather still need signal in most apps."],
  ],
  "best-apps-working-holiday-australia": [
    ["What apps do I need for a working holiday in Australia?", "Start with the free government apps: myVEVO for your visa conditions, myGov and the ATO app for tax and super, and the Fair Work Ombudsman's Record My Hours for your shifts. Add a job app such as SEEK, Indeed or Jora, and an app for places to stay, such as AussieCamps or Hostelworld."],
    ["How do I prove my work rights to an employer?", "Use myVEVO, the free Home Affairs app, to see your visa conditions and email them to the employer. Employers can also check your work rights through VEVO online with your permission."],
    ["How many days of farm work do I need for a second year visa?", "At least 3 months of specified work, a minimum of 88 calendar days, in an eligible industry and postcode for your visa. A third visa needs 6 months, at least 179 calendar days. UK passport holders applying for a 417 on or after 1 July 2024 are exempt."],
    ["What tax do working holiday makers pay in Australia?", "15% on income up to A$45,000 in 2025-26 and 2026-27, with higher rates above that. Your employer withholds at that rate only if registered with the ATO as an employer of working holiday makers, and must withhold 45% if you give no tax file number."],
  ],
  "best-weather-apps-camping-australia": [
    ["What is the best weather app for camping in Australia?", "Start with BOM Weather: it is free, carries the Bureau of Meteorology's warnings with notifications, and shows the radar and the district fire danger rating. Add WillyWeather for tides and swell at coastal camps, or Weatherzone or Windy for lightning and wind."],
    ["Does the BOM Weather app work offline?", "Partly. Its offline mode shows the data you viewed recently, so open the forecast for your next camp before you lose signal. New forecasts, radar and warnings need a connection."],
    ["Which weather app shows lightning in Australia?", "Weatherzone's free radar has a lightning layer, and its Pro subscription adds individual strikes and lightning alerts. Windy has a lightning tracker with alerts when strikes come close, and Elders Weather's Silver membership adds lightning on the national radar."],
    ["Where do I check fire danger and total fire bans?", "BOM Weather shows the fire danger rating for your district. State and territory fire agencies set those ratings and declare total fire bans, and state apps such as VicEmergency show total fire ban status."],
  ],
  "best-money-saving-travel-apps-australia": [
    ["What apps save money when travelling in Australia?", "Start with the biggest bills. AussieCamps finds free and low-cost campgrounds and shows their reported fees, Petrol Spy and the state fuel apps find cheaper fuel, WiseList compares Coles, Woolworths and ALDI, and Too Good To Go and EatClub cut food costs in the cities."],
    ["How can I save on fuel on an Australian road trip?", "Check a fuel price app before you fill up: Petrol Spy covers most states, and New South Wales, Victoria, Western Australia, Tasmania and the Northern Territory run their own official fuel price apps. My 7-Eleven can hold a 7-Eleven price for 7 days, and Flybuys offers 4 cents off a litre at Coles Express and Reddy Express."],
    ["Which app compares supermarket prices in Australia?", "WiseList compares Coles, Woolworths and ALDI prices as you build a shopping list, free with ads. Its paid WiseList+ tier adds splitting a list by store and barcode scan and compare."],
    ["Is there an app for cheap food in Australian cities?", "Too Good To Go sells surprise bags of unsold food from cafes and bakeries from A$6.99, and EatClub offers up to 50% off the bill at restaurants with spare tables."],
  ],
  "camps-australia-wide-alternatives": [
    ["What is the best alternative to CAMPS Australia Wide?", "It depends on what you want from the app. WikiCamps has the largest catalogue of traveller reviews for A$9.99 once per platform, CamperMate is free with offline maps, and AussieCamps gives you park agency data and a trip plan on iPhone."],
    ["Is there a free alternative to CAMPS?", "CamperMate is free with no in-app purchases. Full Range Camping's directory is free to browse, though offline access is a Premium feature, and the NSW National Parks app is free for NSW parks."],
    ["How much does the CAMPS app cost?", "It is free to download and free for the first 7 days, then A$14.99 a year. You need a payment method to start the trial, so cancel before it ends if you do not want to be charged."],
    ["Does CAMPS work without phone signal?", "Yes, once you have downloaded a state's maps over Wi-Fi. The app switches to offline mode when you leave coverage, but the map files need updating by hand to stay current."],
  ],
  "best-apps-lap-of-australia": [
    ["What apps do I need for a lap of Australia?", "Most travellers combine a camp and stop directory such as AussieCamps, WikiCamps or CAMPS, an offline map for remote stretches, a fuel app, BOM Weather for warnings and Google or Apple Maps for navigation."],
    ["Which app is best for finding free camps on a Big Lap?", "WikiCamps has the largest community catalogue of free and low-cost camps for A$9.99 once per platform, and CAMPS lists sites its team has checked for A$14.99 a year after a 7-day trial."],
    ["Do I need offline maps for a lap of Australia?", "Yes for the remote sections. Tourism Australia says Nullarbor services are often 150 to 200 km apart, so download maps in Google Maps, CAMPS or ExplorOz while you still have coverage."],
    ["Is there an app that plans the whole Big Lap?", "No single app plans every part. AussieCamps builds a trip of ordered stops with driving distance and time for each leg and forecasts for your arrival dates, and Google Maps limits a route to 9 stops, so a full lap is split into several routes."],
  ],
  "best-dump-point-toilet-apps-australia": [
    ["What is the best app for finding dump points in Australia?", "For one dedicated app, Caravan Helper is a A$4.99 dump point finder with community checks. Camping apps such as AussieCamps, WikiCamps and CAMPS list dump points beside campgrounds, and the National Public Toilet Map is the free official source."],
    ["Is there a free app for public toilets in Australia?", "Yes. The National Public Toilet Map app is free, is run with the Australian Government's data and covers more than 23,000 facilities, with accessibility detail, opening hours and sharps disposal."],
    ["Do dump points cost money in Australia?", "It varies. Many council dump points are free, and some park-run ones charge a small fee. Check the fee and whether a key is needed in the app or on the council page before you arrive."],
    ["Do dump point apps work offline?", "Some do. WikiCamps has an Offline Mode, CAMPS has downloadable offline maps, CamperMate lets you download maps, and AussieCamps keeps place details on the phone while its map and directions need signal. Convenience and Caravan Helper do not state their offline behaviour."],
  ],
  "best-national-park-apps-australia": [
    ["Is there an app for Australian national parks?", "There is no single national park app. NSW has an official app covering more than 225 parks, Parks Australia has apps for Uluru and Kakadu, and AussieCamps, CAMPS and AllTrails cover parks across the country."],
    ["Is there a national park pass for all of Australia?", "No. Each state and territory sets its own entry fees and passes, and Uluru-Kata Tjuta and Kakadu have their own Parks Australia passes, each valid only for that park."],
    ["Do national park apps work offline?", "Some do. The NSW National Parks app lets you download a park before you go, the Uluru and Kakadu apps let you download their content, and CAMPS has offline maps. AussieCamps keeps place details on the phone while its map, weather and photos need signal."],
    ["How do I check if a national park is closed?", "Check the park agency, such as NSW National Parks, the VicEmergency website and app for Victoria, or Queensland's park alerts page. Apps can show where a park is, but the agency is the source for closures."],
  ],
  "exploroz-alternatives": [
    ["What is the best alternative to ExplorOz?", "For offline topographic maps, Hema 4WD Maps and Newtracs are the closest, and CAMPS and WikiCamps add offline camp data. AussieCamps is not an offline map, but it keeps rest area, dump point and water details readable on the phone."],
    ["How much does ExplorOz cost?", "ExplorOz Traveller costs A$59.99. Full offline EOTopo maps are in-app purchases: Pro Access at A$99.99 a year, EOTopo Annual Access at A$59.99 a year, or a 4-year edition at A$79.99 once."],
    ["Is there a free alternative to ExplorOz?", "Newtracs is free to download with a paid Premium tier and shows track difficulty ratings. Google Maps, Apple Maps and Organic Maps are free with offline areas, and are best kept as a backup in remote country."],
    ["Which apps work without phone signal in the outback?", "ExplorOz, Hema 4WD Maps, Newtracs, CAMPS and WikiCamps all have offline modes or downloadable maps. AussieCamps keeps place details on the phone, but its map, directions and weather need signal."],
  ],
  "hipcamp-alternatives": [
    ["What is like Hipcamp in Australia?", "For bookable stays, AussieCamps lists farm and station stays and holiday parks from BookEasy, and G'day Parks books its own holiday parks. For public camping, AussieCamps, WikiCamps, CAMPS and CamperMate cover national park campgrounds and free camps, and each state's park agency takes bookings directly."],
    ["How do I book a national park campsite in Australia?", "Through the park agency for that state or territory, such as NSW National Parks, Parks Victoria or Queensland Parks and Wildlife Service. In Queensland, every camp in a national park, state forest or recreation area needs a permit booked before you arrive."],
    ["Is there a free alternative to Hipcamp?", "CamperMate is free with no in-app purchases and lists free camps and holiday parks. Many state forest and some national park campgrounds charge nothing to camp, though some still need booking, so check the land manager first."],
    ["Where else can I find farm stays in Australia?", "AussieCamps lists bookable farm and station stays from BookEasy, and Airbnb and Stayz list rural cabins and farm stays too. Hipcamp remains the app built specifically around private-land camping."],
  ],
  "best-free-camping-apps-australia": [
    ["What is the best free camping app in Australia?", "If the app itself must cost nothing, CamperMate is free with no in-app purchases and lists free camps among its places. AussieCamps is free to download but needs the Pass for its official campground and rest area data, and WikiCamps costs A$9.99 once per platform."],
    ["Is there a free app for free camps in Australia?", "Yes. CamperMate is free, and Full Range Camping's directory, including its Free Camps category, is free to browse. Government park and forest agencies also publish their campgrounds for free, though many of those sites charge a camping fee."],
    ["Do free campsites still need booking?", "Sometimes. Queensland needs a paid permit for every camp in its parks and forests, NSW National Parks charges a booking fee even where camping is free, and almost all Victorian state forest campgrounds are free and cannot be booked. Check the land manager for each site."],
    ["Can you sleep at rest areas in Australia?", "Only where the road authority or sign allows it. Queensland lets vehicles stop at rest areas for up to 20 hours unless signed otherwise, and Main Roads WA allows up to 24 hours only at rest areas signed for it. Read the sign before you stay."],
  ],

  // --- Costs & budget -------------------------------------------------------
  "australia-travel-cost-2026": [
    ["How much does it cost to travel Australia in 2026?", "The total is driven by distance more than anything else, because fuel and domestic flights are where the money goes. The guide sets out dated Australian dollar benchmarks for transport, accommodation and food, converted into ten currencies."],
    ["Is Australia expensive to travel in?", "Yes, particularly for accommodation, eating out and covering distance. Camping and self-catering are where it stops being expensive, which is why the gap between a camping trip and a hotel trip is unusually wide here."],
    ["How much money do I need per day in Australia?", "About $80 to $130 a person camping and cooking almost every meal, and $160 to $260 with a caravan park every third night, some meals out and a few paid activities. The vehicle, long drives and flights are extra."],
    ["How much spending money do I need per week in Australia?", "About $560 to $910 a person on the frugal budget and $1,120 to $1,820 on the mixed one. Both include food and beds, so if your accommodation is already paid for, you will need less."],
    ["How much does it cost to travel Australia for 3 months or a year?", "For one person, three months comes to about $7,280 to $11,830 frugal or $14,560 to $23,660 mixed, and a year to about $29,200 to $47,450 or $58,400 to $94,900, before the vehicle, long drives and flights."],
  ],
  "australia-grocery-prices-2026": [
    ["How much do groceries cost in Australia?", "On Numbeo's community-reported national averages for October 2026, milk is $2.45 a litre, bread $3.96 a loaf, eggs $7.19 a dozen and chicken fillets $13.14 a kilo. A solo week of core staples comes to about $85 before pantry items, and remote stores charge more."],
    ["Where is the cheapest place to buy food in Australia?", "The major supermarket chains in towns of any size, and Aldi where there is one. The price gap to a remote roadhouse or a small-town store can be large, so stocking up before a long leg usually pays."],
  ],
  "eating-out-australia-prices-2026": [
    ["How much is a meal out in Australia?", "An inexpensive restaurant meal costs about $20 to $45 a person in Sydney and a fast-food combo $15 to $18, on October 2026 community price data. A three-course dinner for two at a mid-range restaurant runs $80 to $200 before drinks."],
    ["Do you tip in Australia?", "No. Tipping is not expected and restaurant staff are paid award wages, though rounding up or leaving something for exceptional service is welcome. Sunday and public holiday surcharges are normal and legal when the menu shows them."],
  ],
  "alcohol-coffee-drink-prices-australia": [
    ["How much is a beer in Australia?", "A schooner (425 ml) of mainstream beer costs about $8 to $13 in a city pub in November 2026, and a pint (570 ml) about $12 to $18. From a bottle shop, a six-pack costs about $20 to $28 and a slab of 24 about $55 to $72, which is less than half the pub price per beer."],
    ["How much is a pint in Australia?", "About $12 to $18 for 570 ml of mainstream beer in a city pub, with Perth and country pubs at the cheap end and inner Melbourne and Sydney at the top. In South Australia a pint is the 425 ml glass, which costs about $8.50 to $12; ask for an imperial pint to get 570 ml."],
    ["How much is a schooner of beer?", "A schooner of mainstream beer, the 425 ml glass, costs about $8 to $13 in a city pub in November 2026: about $9 to $13 in Sydney, $8 to $12 in Perth and $7 to $10 in a country pub. In South Australia a schooner is the smaller 285 ml glass, and the 425 ml glass is called a pint there."],
    ["Where is the cheapest beer in Australia?", "Perth and country pubs pour the cheapest beer, and clubs such as RSLs and bowls clubs usually undercut pubs; visitors sign in with photo ID. Weekday happy hours bring schooners down to about $6 to $9, but a slab from the bottle shop, at about $2 a standard drink, is cheapest of all."],
    ["How much does coffee cost in Australia?", "A regular cappuccino or flat white costs about $4 to $8, with inner-city cafes often at the top of the range. Two coffees a day for two people becomes a real budget line on a long trip, so many campers make the morning cup themselves."],
  ],
  "accommodation-costs-australia-2026": [
    ["How much is accommodation in Australia per night?", "It runs from a hostel dorm through a caravan park cabin and a motel to a hotel room, and the guide prices each with dated figures. Coastal Queensland and Sydney over summer sit well above the national picture."],
    ["What is the cheapest way to sleep in Australia?", "Camping, by a wide margin, and a council or national park site costs a fraction of a hostel dorm. The saving holds only if the vehicle and fuel to reach those sites are already part of the plan."],
  ],
  "camping-fees-australia-2026": [
    ["How much does camping cost per night in Australia?", "In national parks, from nothing to more than $40 a night at the busiest serviced sites in 2026: Queensland charges $7.75 per person, WA $10.50 to $21 per adult and the NT $10 to $20, Victoria's half-price bookable campgrounds start at $16 a site, and some NSW campgrounds charge only a $6 booking fee. Commercial holiday parks set their own prices."],
    ["Do you pay park entry on top of camping fees?", "In some states. Tasmania requires a Parks Pass for every national park, WA charges $18 a vehicle at parks such as Karijini, 45 NSW parks charge vehicle entry, and NT visitors need a Parks Visitor Pass. South Australia waives entry with most campground bookings, and Queensland has no general park entry fee, but driving on K'gari and the other sand islands needs a paid vehicle access permit."],
  ],
  "australia-road-trip-fuel-cost-2026": [
    ["How much does fuel cost in Australia?", "The guide gives dated prices per litre for petrol and diesel and works them through real routes. Remote roadhouse prices run far above city prices, sometimes by half again, which is what breaks outback budgets."],
    ["How do you estimate fuel for an Australian road trip?", "Take the route distance and add a fifth for detours, multiply by your vehicle's real consumption in litres per 100 km and divide by 100 to get litres, then multiply by the price per litre. So a van using 12 litres per 100 km needs about 120 litres for every 1,000 km driven. Use real consumption, not the brochure figure: a loaded van into a headwind will not meet its rated economy."],
  ],
  "public-transport-costs-australia-2026": [
    ["Can you travel Australia without a car?", "Between the capitals, yes. Beyond them the network thins fast, and many of the coastal and outback places most people come for are hard to reach without a vehicle or a tour."],
    ["How much does public transport cost in Australian cities?", "Queensland charges a flat 50 cents a trip, Perth caps a day at $7 and Sundays are free with a SmartRider or bank card, Melbourne's daily cap is $5.70 until 1 January 2027, and Sydney's adult Opal cap is $19.30 Monday to Thursday and $9.65 Friday to Sunday and on public holidays."],
  ],
  "domestic-flight-costs-australia-2026": [
    ["How much are domestic flights in Australia?", "2026 sale fares started at $49 one way for Sydney to Ballina, $105 for Melbourne to Sydney and $245 for Sydney to Perth, but those were limited seats without checked baggage. Outside a sale, and with bags added, expect to pay more."],
    ["Is it cheaper to fly or drive in Australia?", "For crossing the continent, flying usually wins on time, and often on cost for one or two travellers. For anything under a day's drive the vehicle usually wins, especially once a one-way rental drop-off fee is in the comparison."],
  ],
  "bus-train-costs-australia-2026": [
    ["How much do long-distance buses cost in Australia?", "Greyhound and the regional operators are the cheapest way to cover distance without a car, and the guide gives dated fares on the main corridors. Passes priced by distance or by time suit a slow east coast run."],
    ["Are Australia's long-distance trains worth it?", "As an experience rather than transport. The Ghan and the Indian Pacific are priced as journeys in their own right and cost far more than flying the same route, so treat them as the holiday rather than the way to it."],
  ],
  "wet-season-camping-top-end-northern-wa": [
    ["Can you camp in the Top End during the wet season?", "Yes, with limits. Tourism NT says you can camp in the build-up and the wet if you have a robust set-up and good shelter, and that Litchfield camping in the wet is not recommended unless your equipment can withstand the rain. Some campgrounds, such as Walker Creek, are open only in the dry season, and flooding closes roads and sites, so check Road Report NT and the park's live alerts each day."],
    ["Is the Gibb River Road open in the wet season?", "Usually not. DBCA says the Gibb River Road is closed throughout the wet season, and Main Roads WA says it is often closed during the wet, which generally runs from December to April, and is typically open from May to November. It reopens only when river crossings are low enough and flood repairs are done, and no fixed dates are published."],
    ["Is Kakadu open in the wet season?", "Yes, but flooding closes a number of sites. Parks Australia says Burrungkuy (Nourlangie) and Yellow Water are open all year round, and publishes a live Kakadu Access Report for roads, walks and campgrounds. Jim Jim Falls, Twin Falls and Karnamarr campground are closed through 2026 for road and infrastructure upgrades, and Parks Australia expects them to reopen for the 2027 dry season."],
    ["When is cyclone season in northern Australia?", "The Bureau of Meteorology's official tropical cyclone season for the Australian region runs from 1 November to 30 April. Follow Bureau warnings and the advice of NT Police, Fire and Emergency Services or the Department of Fire and Emergency Services in Western Australia."],
  ],
  "christmas-summer-camping-australia-2026-27": [
    ["How far ahead should I book Christmas camping in Australia?", "As early as the agency allows. Parks Victoria's summer stays to 28 February 2027 are already open, Western Australia opens bookable campgrounds outside the Ningaloo Coast 180 days ahead, and Queensland and South Australia advise booking up to 12 months ahead. Some Victorian campgrounds, such as Tidal River and Cape Conran, have 7-night minimum stays over Christmas."],
    ["When are the 2026-27 summer school holidays in Australia?", "For government schools, term 4 ends between 11 December (Queensland and South Australia) and 18 December (Victoria and Tasmania), and term 1 2027 starts between 27 January and 4 February for most states, with Western Australia on 1 February and New South Wales on 3 February (10 February in its Western division)."],
    ["Can I use a camp stove on a total fire ban day?", "It depends on the state and the fuel. Solid-fuel and liquid-fuel stoves are banned on total fire ban days in New South Wales, Victoria, Western Australia and Tasmania. In NSW national parks visitor-owned gas and electric cookers are generally prohibited too, except inside a caravan or its enclosed annexe. Victoria and Western Australia allow gas barbecues that meet set conditions, Tasmania allows electric and LPG cookers (but not at Freycinet), Queensland allows gas and spirit stoves that are contained and attended, and South Australia bans all fires and most barbecues, including gas, in parks. Check the state fire agency on the day."],
    ["What can I do if every campground is booked out?", "Keep checking the agency's booking system, because Parks Victoria says a cancelled site goes back online straight away for someone else to book. Victorian state forests allow camping at least 20 metres from waterways for up to 28 consecutive nights, a bookable holiday park or motel is another option, and rest areas are for resting unless a sign allows overnight stays: Queensland allows up to 20 hours, and Western Australia allows 24 hours at the 63 rest areas that permit it."],
  ],
  "freerange-camping-alternatives": [
    ["What is the best alternative to FreeRange Camping?", "For official park data and trip planning on iPhone, AussieCamps. For the largest bank of traveller reviews, WikiCamps, and for checked budget camps, CAMPS Australia Wide. CamperMate is the free option."],
    ["Is FreeRange Camping free?", "Downloading it costs nothing and the online maps are free. Offline listings, weather on listings and radar sit behind the Premium Club, an annual or lifetime membership whose price was not on the pages read."],
    ["Which camping app works without phone signal?", "FreeRange Camping offers offline caching with the Premium Club, WikiCamps has an Offline Mode, and CAMPS downloads maps by state. AussieCamps keeps place details on the phone but needs signal for map tiles, routing and weather."],
    ["Is there a free camping app for Australia?", "CamperMate is free to download, and FreeRange Camping and AussieCamps are free to download with optional purchases. Hipcamp is free to download but you pay for each booking."],
  ],
  "roadtrippers-alternatives": [
    ["Does Roadtrippers work in Australia?", "Its own pages show United States examples and do not list the countries covered, so test an Australian route on the free plan before paying. For Australian camps, rest areas and dump points, an Australian app is the safer base."],
    ["What is the best Roadtrippers alternative for Australia?", "AussieCamps plans the stops and nights, and Google Maps or Apple Maps handle the driving. Wanderlog suits a trip that mixes cities and drives."],
    ["Is there a free road trip planner for Australia?", "Google Maps and Apple Maps are free, and Wanderlog is free to plan with, though offline plans need Pro. AussieCamps is free to download with in-app purchases."],
    ["How many stops can I add to a route?", "Google Maps allows nine including the destination and Apple Maps allows fourteen. AussieCamps and Wanderlog state no limit on stops in a trip."],
  ],
};
