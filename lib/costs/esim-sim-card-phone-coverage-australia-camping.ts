import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["Which network has the best coverage in Australia for camping?", "Telstra is the safest pick for camping away from the cities, and it says it has over 2,000 more mobile sites than any other network. No network covers the whole country, so check all three coverage maps for the camps on your route before you choose."],
  ["Can I use an eSIM in Australia?", "Yes. Telstra, Optus and Vodafone all sell prepaid eSIMs, and you can keep your home SIM in the phone beside it. The phone itself still has to work with Australia's Triple Zero rules, or the network will block it, eSIM or not."],
  ["How much is a prepaid SIM in Australia?", "A 28 day prepaid plan is $40 to $74 at Vodafone, Telstra and Optus, at the prices on their websites in December 2026, before any introductory offer. Telstra also has a $15 plan that lasts 7 days."],
  ["Will my overseas phone work in Australia?", "Not necessarily. A phone that cannot make Triple Zero calls over 4G is blocked from Australian networks, which also stops its mobile data and texts. Telstra has an online checker that uses your IMEI number, which you can find by dialling *#06#."],
  ["Can I call 000 with no reception?", "Not on an ordinary phone if no network at all reaches you. An iPhone 14 or later can text emergency services by satellite from outside with a clear view of the sky, and a registered personal locator beacon works with any phone or none."],
  ["Do I need Starlink or a satellite messenger for camping?", "Not for trips that stay on highways and near towns. For remote tracks, carry a personal locator beacon for emergencies, and add a satellite messenger if you want to send ordinary messages home from places with no mobile signal."],
] as const;

export default article({
  slug: "esim-sim-card-phone-coverage-australia-camping", publishAt: "2027-01-29",
  title: "eSIM and SIM Cards in Australia 2027: Coverage for Camping",
  description: "Which network to pick for camping in Australia, what 28 day prepaid SIM and eSIM plans cost ($40 to $74), and why some overseas phones are blocked on arrival.",
  category: "Trip planning", region: "Australia",
  places: ["Australia", "Outback", "Nullarbor", "Kimberley", "Caravan parks", "National park campgrounds"],
  imageAlt: "A lattice radio mast on a dark ridge in the Pilbara, Western Australia, silhouetted against a red and yellow sunset sky",
  intro: "For camping in Australia, buy a Telstra prepaid SIM or eSIM if you can only have one, because it says it has over 2,000 more mobile sites than any other network, most of that lead outside the cities. A 28 day prepaid plan costs $40 to $74 across Telstra, Optus and Vodafone, at December 2026 prices. No plan gets you signal everywhere, so sort out how you will call for help before you head to a remote camp.",
  related: ["camping-without-phone-signal", "car-hire-australia", "campervan-driving-australia-safety-guide", "solo-campervan-travel-australia", "nullarbor-crossing-camping-guide", "first-two-weeks-working-holiday-australia"],
  sections: [
    section("Which network to choose for camping", [
      "Choose Telstra if your trip includes remote camps, and compare on price if you will stay on the coast and close to towns. Telstra says its network has over 2,000 more mobile sites than any other in Australia, with the biggest lead in regional and remote areas. Optus is the next one to check. Vodafone's regional reach grew a lot in 2025, when it began sharing Optus's network outside the cities, so an old opinion about it may be out of date.",
      "Cheaper brands rent space on these three networks, and not all of them get the same reach. Boost says it runs on the full Telstra prepaid network. ALDI Mobile says it uses the Telstra Wholesale network. Before you buy from any smaller brand, open that brand's own coverage map and look at the places you plan to sleep, not only the cities.",
      "If you travel as a pair, two different networks are better than two of the same, at $84 to $138 for the pair for 28 days. When one phone has nothing at a camp, the other sometimes has a bar or two, enough for a forecast or a text.",
    ], ["Telstra for remote trips", "Check the reseller's own map", "Two networks for two people"]),
    section("Prepaid SIM and eSIM plans for visitors", [
      "A 28 day prepaid plan from one of the three networks is the right buy for most visitors, at $40 to $74 with no contract. The table shows the standard price and the data you keep getting on later recharges. All three often add bonus data or cut the price of the first recharge for new customers, and those offers change every few weeks, so treat them as a welcome extra.",
      "For a short stay, Telstra's $15 plan lasts 7 days with 4GB and no international calls. For a long one, Telstra sells 80GB over 6 months for $200 and 180GB over 12 months for $395, which suits a working holiday or a lap with light data use. Optus lists unlimited standard calls to selected countries on its travel plans, and Vodafone includes a set of international minutes, so check that your home country is on the list.",
      "Travel eSIMs bought from overseas sellers are often data only. They are handy for maps and messages, but ask which Australian network they use before you pay, and remember that you will have no Australian number for campground bookings that send a text.",
    ], ["28 days for $40 to $74", "Ignore short offers when comparing", "Data only eSIMs have no number"], {
      caption: "Standard prepaid prices and ongoing data on each network's website at 23 December 2026. Introductory bonuses are left out.",
      head: ["Network and plan", "Lasts", "Data"],
      rows: [
        ["Vodafone $40", "28 days", "30GB"],
        ["Vodafone $50", "28 days", "40GB"],
        ["Vodafone $60", "28 days", "55GB"],
        ["Telstra $44", "28 days", "20GB"],
        ["Telstra $54", "28 days", "35GB"],
        ["Telstra $64, eSIM only", "28 days", "45GB"],
        ["Telstra $74, eSIM only", "28 days", "80GB"],
        ["Optus $44", "28 days", "35GB"],
        ["Optus $54", "28 days", "45GB"],
        ["Optus $64", "28 days", "55GB"],
      ],
    }),
    section("Buying and activating it", [
      "An eSIM is the easier choice if your phone takes one, because you can set it up on arrival without a shop or a SIM tray. Dial *#06# to check: a phone with eSIM shows a long EID number. Physical SIMs are sold online and in shops, and Telstra says a posted card usually takes about 5 days to reach metro areas, too slow if you collect a campervan the day you land.",
      "Every prepaid service needs an identity check before it works. The provider has to take your name, date of birth and home address and verify who you are, so carry your passport and activate while you are still in the city on airport or hostel Wi-Fi. Doing it at your first bush camp is the wrong time to find a problem.",
      "Keep your home SIM in the phone for bank codes if it has room for both, and set mobile data to the Australian one so you do not pay roaming by accident. Sort this out on the same day as your car hire or campervan pick-up, while help is a short drive away.",
    ], ["Dial *#06# for eSIM support", "Carry your passport", "Activate before you leave town"]),
    section("Check your overseas phone before you fly", [
      "Some phones bought overseas do not work in Australia at all. Since the 3G networks closed, the law has required networks to block any phone that cannot call Triple Zero (000), and Telstra says a visitor's incompatible phone is blocked as soon as it is first turned on here. A blocked phone cannot make calls, use mobile data or send texts, though Wi-Fi still works for the internet. It works normally again after you leave.",
      "The phones at risk are older 4G models and ones set up for another country, including imported and refurbished handsets. A phone needs 4G calling (VoLTE) that also works for emergency calls on Australian networks. Telstra has an online blocked device checker, and it blocks by model, so it cannot unblock a single phone for you.",
      "Check before you leave home with your IMEI number, found by dialling *#06#. If you already hold an Australian service, you can text 3 to 3498 for free and your provider will reply about your phone. Never test it by calling 000. If the phone fails, a cheap Australian handset bought on arrival solves it.",
    ], ["Old and overseas models at risk", "Check the IMEI before flying", "Never test by calling 000"]),
    section("Reception at campsites", [
      "Expect good signal in towns and along busy highways, patchy or none in gorges, valleys and forests, and none across large stretches of the outback. A caravan park on the edge of a town is usually fine. A national park campground half an hour down a gravel road often is not, even when it looks close to town on a map. A Nullarbor crossing or a Kimberley leg should be planned as if you will be out of touch between roadhouses.",
      "Since 30 June 2026 the networks have had to publish 4G and 5G maps with the same four levels: good, moderate, basic and no coverage, updated at least every three months. That makes them fair to compare. The maps predict outdoor signal only, so a tent or a van can get less, and basic coverage may be too slow for video calls.",
      "A blank spot on the map does not always mean silence, but never count on it. Walking to a rise can bring a signal back, and an external antenna on the vehicle helps at the fringe. Search the forecast, book your next camp and message home while you still have bars, then switch to flight mode to save the battery.",
    ], ["Four coverage levels", "Maps show outdoor signal only", "Do bookings before you lose bars"]),
    section("Satellite texting and Starlink", [
      "An iPhone 14 or later can reach emergency services by satellite when there is no mobile or Wi-Fi coverage, free for two years after the phone is activated. Stand outside with a clear view of the sky and try calling 000 first. If the call fails, your iPhone offers to text emergency services via satellite. It needs iOS 16.4 or later in Australia, works for most visitors too, and is not offered on iPhones bought in mainland China, Russia and a few other places. Apple has a satellite demo on the phone, worth trying before the trip.",
      "Ordinary messages by satellite are a different service. Telstra includes satellite messaging on its monthly Upfront plans with a compatible phone, not as part of a visitor's prepaid plan, and it cannot call or text 000. It also does not work in the Radio Quiet Zone north-east of Geraldton in Western Australia.",
      "For regular messages from remote camps without an Upfront plan, the choices are a satellite messenger with its own subscription, or a satellite internet kit such as Starlink for a van that stays put in the evenings. Neither is needed for a coast road trip.",
    ], ["iPhone SOS via satellite", "Telstra satellite is not on prepaid", "Satellite texting is not Triple Zero"]),
    section("Calling for help without reception", [
      "Call 000 in an emergency, and know that a mobile cannot reach it where no network at all has coverage. You can also dial 112 from a mobile, which goes to the same service. Neither works by ordinary text message.",
      "For remote walking, tracks and beaches, carry a personal locator beacon. Pick one with GPS, register it with the Australian Maritime Safety Authority (registration is free), and keep it on your body, not in the glovebox. It summons rescue without any phone signal and has no subscription. Our guide to camping without phone signal covers trip plans, power and what to do if the vehicle stops.",
    ], ["000 or 112 from a mobile", "Register your beacon", "Wear the beacon, do not stow it"], {
      caption: "What still works when the mobile signal goes.",
      head: ["Option", "Reaches emergency services with no mobile network?", "Good for"],
      rows: [
        ["Mobile call to 000 or 112", "No", "Anywhere with coverage from any network"],
        ["iPhone 14 or later, SOS via satellite", "Yes, by text, under open sky", "A backup you already carry"],
        ["Telstra satellite messaging", "No", "Texts home on eligible Upfront plans"],
        ["Personal locator beacon", "Yes", "Life threatening emergencies anywhere remote"],
      ],
    }),
    { ...section("Plan your camps in AussieCamps", [
      "Save the camps on your route to a trip in AussieCamps while you still have coverage, in the order you plan to reach them. Check the weather for each one and make any bookings then too, so a dead spot later does not catch you out.",
      "AussieCamps runs on iPhone.",
    ], ["Save camps before you go", "Check weather while connected"]), cta: true },
  ],
  sources: [
    { label: "Telstra: prepaid plans and SIM cards for travellers", url: "https://www.telstra.com.au/prepaid/mobile-plans/traveller-sim" },
    { label: "Optus: SIM for travel in Australia", url: "https://www.optus.com.au/prepaid/traveller-sim" },
    { label: "Vodafone: prepaid plans", url: "https://www.vodafone.com.au/prepaid/plans" },
    { label: "Vodafone: regional network expansion", url: "https://www.vodafone.com.au/news/double-mobile-coverage" },
    { label: "Telstra: the new mobile coverage maps standard", url: "https://www.telstra.com.au/exchange/making-sense-of-australia-s-new-mobile-coverage-maps-standard-" },
    { label: "ACMA: new rules for mobile phone coverage maps", url: "https://www.acma.gov.au/articles/2026-03/new-rules-mobile-phone-coverage-maps" },
    { label: "ACMA: 3G network switch off", url: "https://www.acma.gov.au/3g-network-switch" },
    { label: "ACMA: ID checks for prepaid mobiles", url: "https://www.acma.gov.au/id-checks-prepaid-mobiles" },
    { label: "Telstra: 3G closure and blocked devices", url: "https://www.telstra.com.au/support/mobiles-devices/3g-closure" },
    { label: "Telstra: satellite messaging", url: "https://www.telstra.com.au/coverage-networks/mobile-technology/satellite-to-mobile" },
    { label: "Apple Support: Emergency SOS via satellite", url: "https://support.apple.com/en-au/101573" },
    { label: "Australian Government: Triple Zero", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" },
    { label: "AMSA: distress beacons", url: "https://beacons.amsa.gov.au/purchasing/choosing-a-beacon.asp" },
    { label: "Boost Mobile: coverage", url: "https://boost.com.au/coverage" },
    { label: "ALDI Mobile: coverage", url: "https://www.aldimobile.com.au/pages/coverage" },
  ],
});
