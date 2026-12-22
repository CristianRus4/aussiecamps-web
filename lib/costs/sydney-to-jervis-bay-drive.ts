import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["How long does it take to drive from Sydney to Jervis Bay?", "About 2 hours 50 minutes for the roughly 185 km from central Sydney to Huskisson by car, without stops. Allow longer in a campervan, on a Friday afternoon or in school holidays. The Grand Pacific Drive through Royal National Park and over the Sea Cliff Bridge takes about 3 hours 45 minutes of driving."],
  ["Can you do Jervis Bay as a day trip from Sydney?", "Yes, but it is close to six hours in the car for the return, so you get an afternoon at the bay at most. One night, or better two, is the trip to plan if you can."],
  ["Can you get from Sydney to Jervis Bay by train or bus?", "Yes. Take the South Coast Line train to Bomaderry, next to Nowra, then a local bus towards Huskisson, or book a coach from Sydney. Check the connection on transportnsw.info before you leave, because the bay itself has no railway."],
  ["How much does it cost to camp at Jervis Bay?", "In Booderee National Park, a standard site for up to five people is $100 a night in peak periods at Green Patch or Bristol Point and $80 at Cave Beach, and the park pass is included. In off-peak periods the same sites are $35 and $30. At holiday parks outside Booderee, a February weeknight for two adults starts at about $45 to $50 unpowered and $65 to $78 powered."],
  ["Are dogs allowed on a Jervis Bay trip?", "Not in Booderee National Park, where no animals are allowed at all. Some holiday parks around the bay take dogs, including Holiday Haven Huskisson Beach, Holiday Haven Currarong and Tasman Holiday Parks Jervis Bay."],
] as const;

export default article({
  slug: "sydney-to-jervis-bay-drive", publishAt: "2027-01-19",
  title: "Sydney to Jervis Bay Drive 2027: 185 km, Stops and Camping",
  description: "Sydney to Jervis Bay is about 185 km and under 3 hours by car. The Grand Pacific Drive, stops on the way, train and bus, and Booderee camping from $30 a night.",
  category: "Road trips", region: "New South Wales",
  places: ["Royal National Park", "Wollongong", "Kiama", "Berry", "Nowra", "Huskisson", "Hyams Beach", "Booderee National Park"],
  imageAlt: "The Sea Cliff Bridge curving around a cliff above the surf, with the Illawarra coast and escarpment behind",
  intro: "Sydney to Jervis Bay is about 185 km to Huskisson, the main town on the bay, and takes about 2 hours 50 minutes by car on the Princes Motorway and Princes Highway. Take that road if you want to be on the sand by lunch, or give the Grand Pacific Drive a full day if the drive is part of the holiday. Book your bed or campsite first, because summer weekends around the bay fill well ahead.",
  related: ["free-camping-jervis-bay", "camping-kiama-wollongong", "sydney-south-coast-camping", "camping-in-sydney", "camping-rules-new-south-wales", "sydney-to-canberra-drive", "free-camping-near-sydney"],
  sections: [
    section("Which way to drive", ["The motorway route is the one to choose for most trips: south from Sydney to Wollongong, past Kiama and Berry to Nowra, then left onto Jervis Bay Road. The Grand Pacific Drive follows the same general line but leaves through Royal National Park and takes the coast road over the Sea Cliff Bridge, adding about an hour of driving before you count any stops.", "The third way goes inland through the Southern Highlands and down through Kangaroo Valley to Nowra. It is the longest of the three and suits a second trip, or the drive home when you want hills instead of surf. From Canberra, Huskisson is about 190 km and 3 hours, and from Sydney Airport about 175 km."], ["Motorway: quickest", "Grand Pacific Drive: allow a day", "Kangaroo Valley: the inland way home"], {
      caption: "Central Sydney to Huskisson by car, without stops. Rounded from OpenStreetMap routing; allow longer in a campervan.",
      head: ["Route", "Distance", "Drive time", "Pick it if"],
      rows: [
        ["Motorway via Wollongong and Nowra", "About 185 km", "About 2 h 50 min", "You want the beach sooner"],
        ["Grand Pacific Drive via Royal National Park", "About 200 km", "About 3 h 45 min", "The coast views matter"],
        ["Southern Highlands and Kangaroo Valley", "About 210 km", "About 3 h 15 min", "You have already seen the coast"],
      ],
    }),
    section("Where to stop on the way", ["Stop once at Kiama or Berry on the quick route, and more often on the coast road. Royal National Park charges $12 per vehicle per day and is open from 7am to 8.30pm, so do not plan a late drive through it. Past the park, the Sea Cliff Bridge runs 665 m along the cliffs between Coalcliff and Clifton, with Bald Hill Lookout at Stanwell Tops just before it.", "Kiama is the natural lunch stop, with its blowhole beside the harbour, and our guide to camping in Kiama and Wollongong covers where to sleep if you break the trip there. Berry has a good main street for coffee and food, and Nowra is the last big town for a supermarket run before the bay."], ["Pay $12 in Royal National Park", "Sea Cliff Bridge after Stanwell Tops", "Shop in Nowra"], {
      caption: "Legs of the quick route, by car. The Grand Pacific Drive takes longer between Sydney and Kiama.",
      head: ["Leg", "Distance", "Drive time"],
      rows: [
        ["Sydney to Wollongong", "About 85 km", "About 1 h 20 min"],
        ["Wollongong to Kiama", "About 35 km", "About 35 min"],
        ["Kiama to Berry", "About 25 km", "About 20 min"],
        ["Berry to Nowra", "About 20 km", "About 25 min"],
        ["Nowra to Huskisson", "About 25 km", "About 25 min"],
      ],
    }),
    section("Train, bus and day trips", ["You can get to Jervis Bay without a car, but it takes more planning. The South Coast Line train from Sydney runs as far as Bomaderry, across the river from Nowra, and a local bus carries on towards the bay. Coaches also run from Sydney and from Canberra. Look up the whole trip on transportnsw.info, and check the last bus back if you are not staying.", "A day trip by car works if you leave early and stick to the motorway, but that is nearly six hours of driving for an afternoon by the water. If you only have one day, choose one side of the bay. Huskisson has the dolphin and whale watching cruises and places to eat, while Booderee National Park has the quiet beaches. From Huskisson it is about 11 km to Hyams Beach and about 17 km to Green Patch in Booderee."], ["Train to Bomaderry, then bus", "Day trip: pick one side of the bay", "Stay a night if you can"]),
    section("Camping in Booderee National Park", ["Booderee is the first choice at Jervis Bay if you have a tent or a small van, with three campgrounds near the beach and no powered sites. Green Patch suits families, with hot showers, barbecues and drive-in or walk-in sites. Bristol Point sits in bushland within walking distance of the beaches. Cave Beach is for tents only in practice: you carry everything about 300 m from the car park, sites are 5 m square, and there are toilets, fresh water and cold showers.", "Book online with Parks Australia before you go. Weekend sites at Green Patch and Bristol Point are generally booked out up to a month ahead from October to May. The camping fee includes your park pass, while day visitors pay $20 a vehicle. Peak rates cover NSW school holidays outside winter, Easter, and Friday and Saturday nights from October to the end of April, so two people pay $200 for two peak nights at Green Patch and $160 at Cave Beach.", "Dogs and other animals are not allowed anywhere in the park, and generators are banned. Fires are only allowed in the fireplaces provided, using the firewood supplied. On a total fire ban day even gas stoves are prohibited, so pack food you can eat cold. Refunds need 14 days' notice."], ["Book online first", "No dogs, no generators", "Total fire ban: no gas either"], {
      caption: "Booderee camping fees per site per night, standard site for up to 5 people, from Parks Australia in December 2026.",
      head: ["Campground", "Peak", "Shoulder", "Off-peak"],
      rows: [
        ["Green Patch and Bristol Point", "$100", "$70", "$35"],
        ["Cave Beach", "$80", "$55", "$30"],
      ],
    }),
    section("Holiday parks and other camps", ["Choose a holiday park for power, a cabin, a dog or a walk to dinner. Huskisson has Holiday Haven Huskisson Beach on the foreshore and Holiday Haven White Sands, Tasman Holiday Parks has a park on Woollamia Road just outside town, and Holiday Haven Currarong sits on the northern side of the bay. For two adults on a February weeknight outside school holidays, the cheapest sites are about $45 to $50 unpowered and $65 to $78 powered.", "Honeymoon Bay, on Defence land past Currarong, is the simple alternative: a booked campground with portable toilets and bins, about 50 km from Huskisson by road. The area is generally open on weekends and in NSW public and school holidays, but it can close for Defence exercises or when the car park is full. Bookings open 14 days before arrival, with special release dates for the summer holidays.", "Do not count on sleeping in your car by the beach. Our guide to free camping at Jervis Bay explains what to do when the camps are full, and the camping rules for New South Wales cover the rest."], ["Currarong for the north side", "Honeymoon Bay opens around Defence use", "No sleeping at the beach"], {
      caption: "Cheapest site a night for two adults on Wednesday 17 February 2027 at the normal rate, and dog rules, as listed in December 2026. The $65 sites at Huskisson Beach take tents and campervans only.",
      head: ["Park", "Where", "Dogs", "Unpowered", "Powered"],
      rows: [
        ["Holiday Haven Huskisson Beach", "Huskisson", "Yes, dog-friendly sites", "None listed", "$65"],
        ["Holiday Haven White Sands", "Huskisson", "No dog-friendly options", "None listed", "$78"],
        ["Tasman Holiday Parks Jervis Bay", "Woollamia", "Yes, up to two small or medium dogs on sites", "$45", "$65"],
        ["Holiday Haven Currarong", "Currarong", "Yes, dog-friendly sites", "$50", "$70"],
        ["Honeymoon Bay", "Beecroft Peninsula", "Check before you book", "See the booking page", "None"],
      ],
    }),
    section("What to do when you arrive", ["Start on the water's edge at Greenfield Beach, where the White Sands walk in Jervis Bay National Park follows the shore past Chinamans Beach and on towards Hyams Beach. Hyams is the beach everyone has heard of for its white sand, so walking in from Greenfield also saves you hunting for a park in the village.", "In Booderee, Murrays Beach is a good spot to swim and snorkel, the Botanic Gardens are the only Aboriginal-owned botanic gardens in Australia and are included in your pass, and Cape St George lighthouse ruin is a place to watch whales from May to November. From October to April the gardens close at 5pm on weekdays and 6pm on weekends and public holidays. None of the beaches in Booderee has lifeguards, so watch children closely and swim somewhere patrolled if you are not sure."], ["White Sands walk to Hyams", "Whales from May to November", "No lifeguards in Booderee"]),
    section("Tolls, roadworks and summer timing", ["Leave early on the first days of the school holidays and on long weekend Fridays, when the Princes Highway is slowest. If your way out of Sydney uses a toll road and you have no tag or pass, you have 72 hours after travel to pay or open an account.", "Expect roadworks at the Jervis Bay Road turn-off on the Princes Highway, where a new overpass is being built with completion expected in late 2027. Check Live Traffic NSW on the morning you go, for the highway and for any closure on the coast road. Fire danger can close park roads and campgrounds in summer, so check the park alerts too. If you are carrying on south, the Sydney to the Sapphire Coast camping guide picks up where this drive ends."], ["Leave early in the holidays", "Slow down at the Jervis Bay Road works", "Check alerts the same day"]),
    { ...section("Plan the drive in AussieCamps", ["Put your stops into a trip in AussieCamps in order, a lunch break at Kiama, your camp and the beaches you want, to see the driving distance between them. Save a second camp too in case the first is full.", "Book Booderee and the holiday parks with each operator. AussieCamps runs on iPhone."], ["Add stops in order", "Keep a backup camp", "Book with the operator"]), cta: true },
  ],
  sources: [
    { label: "OpenStreetMap routing (OSRM), distances and drive times", url: "https://project-osrm.org/" },
    { label: "Grand Pacific Drive (official touring route)", url: "https://www.grandpacificdrive.com.au/" },
    { label: "Destination Wollongong: Sea Cliff Bridge", url: "https://www.visitwollongong.com.au/listing/sea-cliff-bridge/" },
    { label: "NSW National Parks: Royal National Park", url: "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/royal-national-park" },
    { label: "Destination NSW: Jervis Bay", url: "https://www.visitnsw.com/destinations/south-coast/jervis-bay-and-shoalhaven/jervis-bay" },
    { label: "Parks Australia: camping at Booderee", url: "https://parksaustralia.gov.au/booderee/camping/camping-booderee/" },
    { label: "Parks Australia: Booderee park passes", url: "https://parksaustralia.gov.au/booderee/plan/park-passes-permits/" },
    { label: "Parks Australia: Booderee beaches", url: "https://parksaustralia.gov.au/booderee/things-do/visit/beaches/" },
    { label: "Parks Australia: Booderee Botanic Gardens", url: "https://parksaustralia.gov.au/booderee/things-do/visit/botanic-gardens/" },
    { label: "NSW National Parks: White Sands walk and Scribbly Gum track", url: "https://www.nationalparks.nsw.gov.au/things-to-do/walking-tracks/white-sands-walk-and-scribbly-gum-track" },
    { label: "Destination NSW: Honeymoon Bay", url: "https://www.visitnsw.com/destinations/south-coast/jervis-bay-and-shoalhaven/currarong/accommodation/honeymoon-bay" },
    { label: "Holiday Haven: Huskisson Beach", url: "https://www.holidayhaven.com.au/huskisson-beach" },
    { label: "Holiday Haven: online booking", url: "https://book.holidayhaven.com.au/" },
    { label: "Tasman Holiday Parks Jervis Bay: booking", url: "https://book.tasmanholidayparks.com/jervis-bay/" },
    { label: "Holiday Haven: White Sands", url: "https://www.holidayhaven.com.au/white-sands" },
    { label: "Holiday Haven: Currarong", url: "https://www.holidayhaven.com.au/currarong" },
    { label: "Tasman Holiday Parks: Jervis Bay", url: "https://tasmanholidayparks.com/new-south-wales/south-coast/jervis-bay/" },
    { label: "NSW Government: Jervis Bay Road intersection", url: "https://www.nsw.gov.au/media-releases/jervis-bay-road-intersection" },
    { label: "NSW Government: paying a toll or toll notice", url: "https://www.nsw.gov.au/driving-boating-and-transport/tolling/toll-notices/paying-a-toll-or-toll-notice" },
  ],
});
