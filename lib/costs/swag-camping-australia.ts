import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Is a swag better than a tent?", "For quick one night stops with a vehicle, yes: the mattress and bedding stay inside and you roll it out in minutes. For several nights in one camp, rain or a family, a tent is better, because you can stand or sit up in it and keep gear dry."],
  ["Are swags waterproof?", "A good canvas swag sheds rain, but a new one may need seasoning first: wet the canvas and let it dry two or three times, and seal the seams if the maker says to. Some makers say theirs are ready out of the bag, so read the instructions."],
  ["Can you go swag camping at Uluru?", "Not inside Uluru-Kata Tjuta National Park, where there is no camping. Stay at Ayers Rock Campground at Yulara, which lists its tent-only site from $30 a night and its unpowered site from $55 a night."],
  ["Can I sleep in a swag at a rest area?", "Do not count on it. Queensland says rest areas are not camping sites, and Western Australia says even its 24-hour rest areas are not intended for camping. Read the sign and check the road authority before you roll out."],
  ["Can I use a heater or cooker in my swag?", "No. NSW National Parks says never to use gas stoves or fuel burners to heat a tent and never to cook in an enclosed camping space, because of carbon monoxide. Warm up with a sleeping bag and a hat instead."],
] as const;

export default article({
  slug: "swag-camping-australia", publishAt: "2027-01-24",
  title: "Swag Camping in Australia: Types, Set-Up and Where You Can (2027)",
  description: "Single or double swag, what they cost (from about $215 new), how to set one up and season it, swag against tent, and where you can legally roll one out.",
  category: "Camping guides", region: "Australia",
  places: ["Single and double swags", "Swag against tent", "Uluru and Yulara", "Rest areas and campgrounds"],
  imageAlt: "An unrolled canvas swag with a sleeping bag on red earth beside a brick fireplace at sunrise at William Creek, South Australia",
  intro: "A swag is a canvas bedroll with a built-in mattress, and it suits you if you travel by vehicle, move most days and want a bed made up and ready. Buy a single for one person and a double for two, budget from about $215 for a new one, and sleep in it wherever tent camping is allowed. Skip it if you are on foot or want room to sit out a wet day.",
  related: ["free-camping-with-a-tent-australia", "camping-packing-list-australia", "snakes-camping-australia", "can-i-stay-overnight-at-a-rest-area-in-australia", "camper-trailer-guide-australia", "campervan-vs-car-and-tent-australia"],
  sections: [
    section("Which swag to buy", ["Choose the smallest swag you will sleep well in, because it has to live in the car. A traditional swag is a flat envelope of canvas with a mattress, a zip and a head flap. It needs almost no setting up and rolls up flatter than a framed one. A dome or freestanding swag adds poles, so the canvas sits off your face, with mesh windows to keep insects out and air moving. Some have an air mattress that inflates itself.", "A single is for one person. A double suits a couple, or one person who wants space for a bag. Darche, for example, sells sleeping areas from 900 mm wide for one person to 1,400 mm and more for two, mostly 2,150 mm long. Before you buy, measure the boot or tray: even rolled, a swag is often over a metre long. Lie in one in the shop if you can."], ["Traditional is quickest", "Dome gives head room", "Measure the car first"], {
      caption: "Recommended retail prices for OZtrail swags on 23 December 2026. Sales often bring them lower.",
      head: ["Swag", "Sleeps", "Price", "Best for"],
      rows: [
        ["Cooper Expedition, no poles, about 4.5 kg", "1", "$214.99", "Quick overnighters"],
        ["Mitchell 900, freestanding", "1", "$249.99", "A first swag"],
        ["Biker Expedition", "1", "$269.99", "Motorcycle touring"],
        ["Mitchell 1550, freestanding", "2", "$359.99", "A couple on a budget"],
        ["Sundowner 900", "1", "$569.99", "Longer trips and more room"],
        ["Sundowner 1550", "2", "$779.99", "Two adults touring"],
      ],
    }),
    section("Swag or tent, or rooftop tent", ["Take a swag for moving every day and a tent for staying put. The swag wins on speed: the bedding stays rolled inside, so arriving late means undoing two straps and sleeping. The tent wins on room and on wet days.", "A rooftop tent keeps you off the ground but stays on the car, so you pack it up every time you drive to the shops. A swag on a stretcher also lifts you off the ground, at the cost of more bulk. If you want a kitchen and storage that travel with the bed, look at a camper trailer instead."], ["Swag for short stops", "Tent for base camps", "Stretcher lifts a swag off the ground"], {
      caption: "How a swag compares.",
      head: ["", "Swag", "Tent"],
      rows: [
        ["Set up", "Minutes, or just unroll", "Longer: pitch, then make the bed"],
        ["Room", "Lying down only", "Sit or stand, with gear inside"],
        ["Pack size", "Bulky roll with the mattress in it", "Smaller bag, plus a separate mattress"],
        ["Long wet spell", "Cramped", "Much better"],
        ["Best for", "Road trips, station stays, late arrivals", "Families and several nights"],
      ],
    }),
    section("How to set up a swag", ["Pick level, slightly raised ground and clear sticks and stones from it before you unroll. Stay out of creek beds, dips and road drains where water collects, and camp above the line of flood debris. Look up as well: South Australian parks warn against camping directly under large gum trees, which can drop branches.", "Lay the swag with your feet pointing downhill if there is any slope, and turn the head end away from the wind and the campfire smoke. Fit the poles, peg the corners and guy ropes, and open the windows under their flaps so your breath can get out. Keep it well clear of the fire, since sparks travel.", "Zip it closed until you get in. That keeps out mosquitoes, ants and anything else looking for a warm spot, and our snakes and camping guide has the habits for snake country. Keep food in the vehicle, never in the swag."], ["Level, raised, clear ground", "Not under big gum branches", "Zip it until bedtime"]),
    section("Swag camping essentials", ["Beyond the swag you need only a handful of things. Bring a sleeping bag rated for the coldest night you expect, because the canvas stops wind but the bag does the warming. Desert and inland nights can be far colder than the days. Add a pillow, a small tarp to stand on, a head torch, and somewhere dry for your boots.", "An awning or a second tarp makes rain bearable. A stretcher helps on stony or boggy ground and for anyone who finds it hard to get up from the floor. For the rest of the trip, water, cooking gear and first aid, use our camping packing list."], ["Sleeping bag for the coldest night", "Head torch and boot cover", "Tarp or awning for rain"]),
    section("Rain, condensation and seasoning", ["Season a new canvas swag at home before its first trip, unless the maker says it is not needed. OZtrail's method is to pitch it fully, hose all of the canvas with extra water on the seams, let it dry completely, and repeat for two or three cycles, then use a seam sealer on the stitching. Darche says its swags come seam sealed and do not need seasoning, though doing it will not hurt.", "In rain, keep bags and clothes off the canvas walls, keep the flaps over the windows and do not close everything up: some airflow cuts condensation. In heat, open the mesh and sleep on top of the bag. If you roll up wet, unroll it again the same day or as soon as you are home. Canvas packed damp grows mildew, which is hard to remove and weakens it."], ["Hose it, dry it, repeat", "Leave some airflow", "Never store it damp"]),
    section("Where you can roll out a swag", ["Treat a swag as a tent: you can use it where camping is allowed, and not where it is banned. In national parks that means a booked or signed campsite. In Queensland you must buy the camping permit before you set up, and on K'gari the parks service strongly recommends that families with children under 14 camp in a fenced area because of dingoes.", "Rest areas are the common trap. Queensland lets vehicles stop for up to 20 hours unless signed otherwise but says rest areas are not camping sites, and Western Australia says its 24-hour rest areas are not intended for camping. Beaches and town foreshores often ban overnight camping altogether. Our guides to free camping with a tent, overnight stays at rest areas and camping on the beach set out the rules."], ["Booked or signed campsite", "Permit first in Queensland parks", "A rest area is not a campground"]),
    section("Swag camping at Uluru", ["You cannot camp inside Uluru-Kata Tjuta National Park, so sleep at Ayers Rock Campground at Yulara, about 20 km from the rock. It has powered and unpowered sites, a tent-only site, a pool, barbecues and laundry. It lists the tent-only site from $30 a night and the unpowered site from $55 a night, at prices read on 23 December 2026 that change with dates and demand.", "The tent-only site does not take any vehicle, so choose a site that does if you want your car beside your swag. Curtin Springs, further out on a working cattle station, is the other camp Parks Australia points to. Our camping near Uluru guide compares the options."], ["No camping in the national park", "Yulara is the base", "Check which sites take vehicles"]),
    section("Cleaning and storing", ["Brush off dirt, spot clean with a soft brush and damp cloth, and use only a mild soap or canvas cleaner, rinsed out well. Darche says never to machine wash a swag, and detergent and bleach strip the waterproofing. Wash the mattress cover separately by its care label.", "Dry the whole swag, especially the base and seams, then store it somewhere cool and dry, away from rats and mice. Re-proof it when water starts soaking in instead of beading."], ["No washing machine", "Dry the base and seams", "Store it away from rodents"]),
    { ...section("Plan swag nights in AussieCamps", ["AussieCamps puts campgrounds, caravan parks and rest areas on one map, with the facilities, fees and rules that the agencies publish, so you can see which stops take tents before you head for them. Save the camps to a trip and check the distance and weather for each night.", "Rules change and signs win, so check the land manager's page before you roll out. AussieCamps runs on iPhone."], ["Check what a camp allows", "Save each night to a trip", "Signs beat listings"]), cta: true },
  ],
  sources: [
    { label: "OZtrail: swags", url: "https://www.oztrail.com.au/collections/swags" },
    { label: "OZtrail: how to season a swag", url: "https://www.oztrail.com.au/blogs/different-types-of-tents-you-can-take-camping/learn-how-to-season-your-swag-for-complete-waterproofing-and-seam-sealing" },
    { label: "Darche: swag care", url: "https://darche.com.au/blogs/blog/camping-swag-maintenance-tips-for-keeping-your-swag-in-top-condition" },
    { label: "Darche: camping swags", url: "https://darche.co.nz/collections/camping-swags" },
    { label: "NSW National Parks: camping safety", url: "https://www.nationalparks.nsw.gov.au/safety/camping-safety" },
    { label: "National Parks and Wildlife Service South Australia: camping safely", url: "https://www.parks.sa.gov.au/insider-tips/camping-safely" },
    { label: "Queensland Parks and Forests: camping bookings", url: "https://parks.qld.gov.au/camping/bookings" },
    { label: "Queensland Parks and Forests: be dingo-safe on K'gari", url: "https://parks.qld.gov.au/parks/kgari-fraser/about/wongari-dingoes/dingo-safe" },
    { label: "Queensland Government: rest areas", url: "https://www.qld.gov.au/transport/safety/holiday-travel/stops/rest" },
    { label: "Main Roads Western Australia: long distance driving", url: "https://www.mainroads.wa.gov.au/travel-information/driving-in-wa/long-distance-driving/" },
    { label: "Parks Australia: camping at Uluru-Kata Tjuta", url: "https://uluru.gov.au/stay/camping/" },
    { label: "Ayers Rock Resort: Ayers Rock Campground", url: "https://www.ayersrockresort.com.au/accommodation/ayers-rock-campground" },
  ],
});
