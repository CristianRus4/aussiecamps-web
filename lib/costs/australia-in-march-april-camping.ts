import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Is March or April better for camping in Australia?", "March for swimming, April for walking and the Red Centre. March is warmer, with Sydney averaging 25.5°C by day and Melbourne 24.3°C. April is about 2 to 4°C cooler in the south, Darwin's rain drops from 313 mm to 102 mm, and Alice Springs falls to a mild 28.4°C."],
  ["Can you swim in Australia in April?", "Yes on much of the coast. Typical April sea temperatures are about 25 to 27°C off Brisbane, 22 to 23°C off Sydney and Perth, and 16 to 19°C off Melbourne and Hobart. In tropical Queensland stinger season typically runs to May, so wear a stinger suit and swim inside net enclosures."],
  ["Is it warm in Australia in April?", "Warm in the north, pleasant in the middle and cool in the far south. April daytime averages run from 17.5°C in Hobart and 20.5°C in Melbourne to 27.2°C in Brisbane and 32.8°C in Darwin. Nights are the change: Canberra averages 6.7°C."],
  ["What should I wear in Australia in March and April?", "Layers. Shorts and a T-shirt work for most days, with a fleece and long trousers for southern evenings, a waterproof jacket, and a warm sleeping bag for inland and high country nights. Keep the hat and sunscreen, because autumn sun still burns."],
  ["Is April a good time to visit the Top End or Kimberley?", "Early April is still the tail of the wet season, with attractions and roads that may be closed. Kakadu counts May to October as its dry season. If your trip is in April, go late in the month, stay flexible and check road and park reports before you drive."],
  ["When is Easter 2027?", "Good Friday is 26 March and Easter Monday is 29 March 2027. Anzac Day is Sunday 25 April, with an extra public holiday on Monday 26 April in New South Wales, Queensland, Western Australia, the ACT and the Northern Territory."],
] as const;

export default article({
  slug: "australia-in-march-april-camping", publishAt: "2027-01-30",
  title: "Australia in March and April: Weather and Where to Camp",
  description: "March still swims in the south and April suits walking and the Red Centre: Sydney averages 25.5°C then 23.1°C, Alice Springs 28.4°C in April. Weather and where to camp.",
  category: "Trip planning", region: "Australia",
  places: ["Sydney", "Melbourne", "Hobart", "Perth", "Alice Springs", "Exmouth", "Bright", "Cradle Mountain"],
  imageAlt: "A yellow autumn tree on a lawn in front of a tall row of dark conifers at Bright, Victoria",
  intro: "March and April are good months to camp in Australia: the southern summer heat eases, the sea is still warm from it and the desert becomes walkable again. Camp on the southern and east coasts in March, then move towards the Red Centre, Ningaloo or the autumn colour of the south east in April. Leave most of the Top End and Kimberley until May, and book Easter (26 to 29 March 2027) well ahead.",
  related: ["easter-long-weekend-camping-australia-2027", "public-holidays-australia-2027", "school-holidays-australia-2027", "best-time-camping-australia", "victoria-high-country-camping", "wet-season-camping-top-end-northern-wa"],
  sections: [
    section("Is March or April a good time to visit Australia?", [
      "Yes, both are, and for camping they are easier than January. It is autumn here, so days in the south are mild rather than hot, and the tropical cyclone season, which officially runs to 30 April, is in its second half. March still feels like summer on the coast. April brings cool nights, shorter evenings and comfortable weather inland.",
      "Daylight saving ends on Sunday 4 April 2027 in New South Wales, Victoria, South Australia, Tasmania and the ACT. From then it gets dark an hour earlier, so plan to reach camp by late afternoon. Queensland, Western Australia and the Northern Territory do not change their clocks.",
    ], ["March is late summer on the coast", "April has cool nights", "Clocks go back on 4 April"]),
    section("Weather in March and April", [
      "Expect March afternoons from about 20°C in Hobart to 30°C in Perth, and April about 2 to 4°C cooler, with more heat and rain in the far north. The table shows long-term Bureau of Meteorology averages as day and night temperatures, then monthly rain. They are averages, so a single week can run far hotter or wetter.",
      "Sydney gets more than 100 mm in each month, so pitch on raised, well drained ground on the New South Wales coast. Perth and Adelaide are dry in March and get more rain in April. Canberra shows what inland nights do: 11.3°C on average in March and 6.7°C in April, and higher country is colder again.",
    ], ["Perth and Adelaide dry in March", "Sydney is showery in both", "Inland nights turn cold"], {
      caption: "Long-term averages from Bureau of Meteorology climate statistics (day / night, then rain). Sea is the typical sea surface temperature just offshore for March and April, rounded from the Bureau's monthly maps.",
      head: ["Place", "March", "April", "Rain March / April", "Sea"],
      rows: [
        ["Hobart", "20.3 / 11.0°C", "17.5 / 9.0°C", "44 / 49 mm", "16 to 18°C"],
        ["Melbourne", "24.3 / 12.8°C", "20.5 / 10.3°C", "37 / 45 mm", "16 to 19°C"],
        ["Canberra", "25.3 / 11.3°C", "21.0 / 6.7°C", "64 / 41 mm", "Inland"],
        ["Adelaide", "26.1 / 15.2°C", "22.3 / 12.8°C", "23 / 43 mm", "17 to 19°C"],
        ["Sydney", "25.5 / 17.7°C", "23.1 / 14.4°C", "123 / 107 mm", "22 to 24°C"],
        ["Perth", "29.9 / 16.1°C", "25.7 / 13.0°C", "17 / 39 mm", "22 to 23°C"],
        ["Brisbane", "29.1 / 20.3°C", "27.2 / 17.4°C", "147 / 63 mm", "25 to 27°C"],
        ["Cairns", "30.7 / 23.2°C", "29.4 / 21.8°C", "424 / 202 mm", "27 to 29°C"],
        ["Darwin", "32.0 / 24.6°C", "32.8 / 24.1°C", "313 / 102 mm", "29 to 30°C"],
        ["Alice Springs", "32.8 / 17.7°C", "28.4 / 12.6°C", "34 / 17 mm", "Inland"],
      ],
    }),
    section("Can you swim in Australia in March and April?", [
      "Yes, on most coasts, and March is a good swimming month in the south. The water has had all summer to warm, so Sydney and Perth sit around 22 to 24°C and Brisbane around 26°C. Off Melbourne, Adelaide and Hobart it is a bracing 16 to 19°C, fine for a quick dip on a warm day.",
      "In tropical Queensland, treat both months as stinger season. Surf Life Saving says the season there typically runs from November through to May, and to wear a stinger suit and swim only inside net enclosures while it lasts. Box jellyfish can also be in other tropical northern waters, and elsewhere you should swim on patrolled beaches between the flags.",
    ], ["Sea at its warmest down south", "Stinger suits in the tropics", "Swim between the flags"]),
    section("Where to camp in March", [
      "Stay on the southern and east coasts in March. The New South Wales south coast, the Great Ocean Road, the Limestone Coast and the south west of Western Australia all have water near its warmest for the year and, once the school summer holidays are long over, more room on weekdays than in January. Tasmania is still mild at about 20°C by day, which suits long walks.",
      "Watch the long weekends. Western Australia has Labour Day on Monday 1 March, and Monday 8 March is a holiday in Victoria, South Australia, Tasmania and the ACT, so campgrounds there fill at once. Keep an eye on fire conditions too: New South Wales counts its bush fire danger period from October to March, and hot windy days still happen in early autumn across the south.",
      "On the Ningaloo Coast, March is the start of the whale shark season, which runs to August, and turtle hatchlings can still be making for the sea. It is hot in Exmouth then, so choose a camp close to the water and carry plenty of your own.",
    ], ["South and east coasts", "Long weekends on 1 and 8 March", "Whale sharks from March"]),
    section("Where to camp in April", [
      "Go inland or go for autumn colour in April. The Red Centre is the big change: Alice Springs averages 28.4°C by day and 12.6°C at night, and Uluru moves into its cool season. Walk in the cooler parts of the day, because the park still advises avoiding the hottest hours of the afternoon. Our Darwin to Alice Springs and Alice Springs to Uluru drive guides cover the stops.",
      "In Victoria, the Bright Autumn Festival runs from Friday 23 April to Sunday 2 May 2027, and its organisers say colour usually peaks from mid April to early May. Book early if your dates fall inside the festival. In Tasmania, the fagus (deciduous beech) turns in mid autumn and peaks around Anzac Day, at Lake Fenton and Tarn Shelf in Mount Field National Park and at Dove Lake and Crater Lake at Cradle Mountain. Take warm gear, as alpine nights are cold.",
      "On the west coast, Ningaloo and the Coral Coast are still warm and the whale sharks are about. It is a long way north, so plan the days with our Perth to Exmouth drive and see the free camping guide for Exmouth.",
    ], ["Red Centre opens up", "Bright colour late April", "Fagus around Anzac Day"]),
    section("Top End, Kimberley and the tropics", [
      "Wait until May if you can. April still belongs to the wet season up north: Kakadu counts November to April as its tropical summer, when flooding closes a number of attractions, and May to October as the dry season. Cairns averages 424 mm of rain in March and 202 mm in April.",
      "If April is your only window, keep to sealed roads and places open all year, such as Burrungkuy and Yellow Water in Kakadu, and check road reports each morning. Our wet season camping guide covers what stays open, and the Gibb River Road guide covers when the Kimberley track usually opens.",
    ], ["Wet season until about May", "Some sites closed by flooding", "Check roads daily"]),
    section("Easter, Anzac Day and school holidays", [
      "Book anything near the coast or a city now if you want it for Easter. In 2027 the Easter break runs from Good Friday, 26 March, to Easter Monday, 29 March. Victoria and Queensland are on school holidays from 26 March to 11 April, and New South Wales breaks from 10 April, so campgrounds stay busy well after Easter.",
      "Anzac Day falls on Sunday 25 April, with a holiday on Monday 26 April in New South Wales, Queensland, Western Australia, the ACT and the Northern Territory. Our Easter camping guide covers booking and what to do if you miss out, and the public holidays and school holidays guides list every date.",
    ], ["Easter is 26 to 29 March", "Holidays run into April", "Anzac Monday in five places"]),
    section("What to pack and wear", [
      "Pack for two seasons at once. Take light clothes and swimwear for the day, a fleece, long trousers and a beanie for the evening, a proper rain jacket, and a sleeping bag rated for the coldest night on your route. A beach trip in March can get by with much less than a High Country or desert trip in late April.",
      "Add sunscreen, a hat and insect repellent, food that needs no cooking for total fire ban days, and spare water for inland legs. Our camping packing list has the detail.",
    ], ["Layers, not one heavy coat", "Rain jacket", "Warm bag for inland nights"]),
    { ...section("Plan your autumn trip in AussieCamps", [
      "Save the camps you like to a trip in AussieCamps, put them in order and see the driving distance between stops, which helps once the evenings shorten. Each place page shows a forecast, so you can compare the coast with the inland before you commit.",
      "AussieCamps runs on iPhone.",
    ], ["Order stops by drive distance", "Compare forecasts"]), cta: true },
  ],
  sources: [
    { label: "Bureau of Meteorology: climate statistics for Australian locations", url: "https://www.bom.gov.au/climate/averages/tables/cw_066037.shtml" },
    { label: "Bureau of Meteorology: typical sea surface temperatures", url: "https://www.bom.gov.au/climate/ocean/long-range-forecasts" },
    { label: "Bureau of Meteorology: tropical cyclone season", url: "https://www.bom.gov.au/climate/cyclones/australia/" },
    { label: "Surf Life Saving: marine stingers", url: "https://lifesaving.com.au/safety-info/marine-stingers" },
    { label: "Surf Life Saving: North Queensland safety", url: "https://lifesaving.com.au/nq-safety" },
    { label: "Healthdirect: jellyfish stings", url: "https://www.healthdirect.gov.au/jellyfish-stings" },
    { label: "NSW Government: daylight saving", url: "https://www.nsw.gov.au/about-nsw/daylight-saving" },
    { label: "Fair Work Ombudsman: 2027 public holidays", url: "https://www.fairwork.gov.au/employment-conditions/public-holidays/2027-public-holidays" },
    { label: "NSW Department of Education: 2027 term dates", url: "https://education.nsw.gov.au/schooling/calendars/2027" },
    { label: "Victorian Government: school term dates", url: "https://www.vic.gov.au/school-term-dates-and-holidays-victoria" },
    { label: "Queensland Department of Education: term dates", url: "https://education.qld.gov.au/about-us/calendar/term-dates" },
    { label: "Parks Australia: Uluru-Kata Tjuta seasons", url: "https://uluru.gov.au/plan/when-come/seasons/" },
    { label: "Parks Australia: Uluru-Kata Tjuta, staying safe", url: "https://uluru.gov.au/plan/plan-your-trip/staying-safe/" },
    { label: "Parks Australia: Kakadu, when to come", url: "https://kakadu.gov.au/plan/when-to-come/" },
    { label: "Explore Parks WA: Ningaloo Marine Park", url: "https://exploreparks.dbca.wa.gov.au/park/ningaloo-marine-park" },
    { label: "Bright Autumn Festival", url: "https://www.brightautumnfestival.org.au/" },
    { label: "Parks Tasmania: fagus", url: "https://parks.tas.gov.au/discovery-and-learning/plants/fagus" },
    { label: "NSW National Parks: fire bans", url: "https://www.nationalparks.nsw.gov.au/safety/fire-safety/fire-bans" },
  ],
});
