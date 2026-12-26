import { article, section } from "@/lib/can-i/helpers";

/** No guide on breakdowns beyond tyre changes; gives club prices, tow distances and what hire companies leave out. Facts and pages: docs/growth/seasonal/campervan-breakdown-roadside-assistance-australia-facts.md. */
export const faq = [
  ["Who do I call if I break down in Australia?", "In a hire van, call the hire company. In your own vehicle, call your motoring club or roadside provider, or 13 11 11 for club roadside help. Call 000 if you are stuck in traffic or in danger."],
  ["Can I get roadside assistance in Australia if I am not a member?", "Yes. RACQ in Queensland lets you buy cover and get help straight away, with a $140 surcharge for non-members. Other clubs have their own joining rules, so ask when you call."],
  ["How much is roadside assistance in Australia?", "NRMA plans cost $143.88, $275.88 or $347.88 a year, mostly depending on how far they will tow you. Check that your campervan is under the 3.5 tonne limit."],
  ["Does roadside assistance cover flat tyres?", "Usually a patrol will fit your own spare, but hire companies often charge for tyre call-outs. The cost of a new tyre is yours unless you bought tyre cover."],
] as const;

export default article({
  slug: "campervan-breakdown-roadside-assistance-australia",
  publishAt: "2027-03-09",
  title: "Campervan Breakdown in Australia: Roadside Help and What It Costs",
  description: "What to do when a campervan breaks down in Australia, what NRMA and RACQ roadside help costs, how far a free tow goes, and how to cope in the outback.",
  category: "Rules & safety",
  region: "Australia",
  places: ["Roadside assistance", "Breakdowns", "Outback driving", "Hire campervans"],
  imageAlt: "A silver car on the back of a yellow and white RACQ tow truck in Brisbane",
  related: ["how-to-change-a-tyre-campervan-australia", "campervan-hire-insurance-excess-australia", "camping-without-phone-signal", "car-accident-australia-visitors", "caravan-motorhome-insurance-australia", "buying-a-campervan-australia-working-holiday"],
  intro: "If your campervan breaks down in Australia, get it off the road, turn on the hazard lights and wait somewhere safe before you ring anyone. In a hire van, call the hire company's number first. In your own, call the motoring club, where yearly cover starts at $143.88 with the NRMA and a non-member can join on the spot with RACQ for a $140 surcharge on top of the cover. Prices were read on 26 December 2026.",
  sections: [
    section("First steps when the van stops", [
      "Steer left and off the road, into a breakdown bay if there is one. Put on the hazard and parking lights. If you cannot get clear of the traffic, call 000, because a stopped van in a live lane is an emergency.",
      "Then choose where to wait. RACQ's advice is to keep your seatbelt on if you stay in the vehicle, and to stand behind the roadside barrier if you get out. Keep children and dogs on the side away from the traffic. Do not crawl under the van on the shoulder of a highway to have a look.",
    ], ["Pull over to the left", "Hazard lights on", "Wait behind the barrier"]),
    section("Who to call", [
      "For a hire van, the number is on the key tag, the dashboard or the first page of the agreement. The company decides who comes out and which workshop to use. If you arrange your own repair without asking, you may not get the money back.",
      "For a van you own, call your motoring club or the roadside service that came with your insurance. The clubs work together, so one membership is normally recognised in the other states. The national number for club roadside help is 13 11 11. If you have an overseas club membership, bring the card and ask what it gives you here.",
    ], ["Hire van: the company first", "Club roadside help: 13 11 11"]),
    section("What roadside cover costs", [
      "The NRMA sells three levels, and the big difference is how far they will tow you. A short city tow is fine around Sydney but does not go far on the Nullarbor. RACQ lets people without cover buy it when they are already stuck, for a one-time surcharge of $140 if they are not members.",
      "Check the size limit before you join. NRMA cover is for vehicles up to 3.5 tonnes, which leaves out some larger motorhomes. If you tow a caravan, ask whether the caravan is towed as well as the car.",
    ], ["Tow distance matters more than price", "Check the 3.5 tonne limit"], {
      caption: "NRMA roadside plans, yearly price paid monthly, read 26 December 2026.",
      head: ["Plan", "Per year", "City tow", "Country tow"],
      rows: [
        ["Everyday", "$143.88", "25 km", "To the nearest service centre"],
        ["Complete", "$275.88", "50 km", "50 km"],
        ["Ultimate", "$347.88", "100 km", "100 km"],
      ],
    }),
    section("What hire companies do not pay for", [
      "Basic roadside help on a hire van covers a mechanical fault in the vehicle. It often leaves out things you caused or could have avoided: a flat battery from lights left on, keys locked inside, an empty tank, the wrong fuel, a flat tyre or a bogged wheel. You are charged for the call-out, and in remote areas that can cost more than the repair.",
      "Ask two questions at pick-up. How long until you replace the van if it cannot be fixed? And do you pay for a motel while it is in the workshop? Get the answers by email, because they decide how much of your holiday a breakdown will take.",
    ], ["Flat batteries and lost keys are often extra", "Ask about a replacement van"]),
    section("Breaking down in the outback", [
      "Stay with the vehicle. It is shade, shelter and far easier to find than a person walking. Carry several days of drinking water, food that needs no cooking, a hat, a torch and any medicines you take.",
      "Do not rely on your phone. Large parts of the outback have no mobile signal on any network, and 000 cannot connect without one. A satellite phone or a personal locator beacon solves that problem. The beacon is for danger to life, not for a broken fan belt. Before an unsealed route, tell someone your plan and when to raise the alarm, and read the guide to camping without phone signal.",
    ], ["Stay with the van", "Carry several days of water", "Beacon for life-threatening trouble only"]),
    section("Small checks that prevent most of it", [
      "Batteries, tyres and overheating are the usual causes. Check the tyre pressure, oil and coolant when the engine is cold, every few days on a long trip. Listen for new noises and watch the temperature gauge on long climbs in summer.",
      "Fill up at half a tank in remote areas, since the next roadhouse may be shut. Know where the spare tyre and jack are and practise once in a car park. The tyre changing guide shows the steps for a loaded van. If you bought an older campervan, have it inspected before you head inland, not after.",
    ], ["Check fluids every few days", "Refuel at half a tank", "Practise a tyre change"]),
    { ...section("Plan safer legs in AussieCamps", [
      "Shorter legs mean less time stuck if something goes wrong. AussieCamps shows the distance and drive time between stops and marks rest areas along the way, so you can plan a break before the engine and the driver both need one. AussieCamps is an iPhone app.",
    ], ["Spot rest areas on the route", "Break up the longest legs"]), cta: true },
  ],
  sources: [
    { label: "NRMA: roadside assistance", url: "https://www.mynrma.com.au/roadside-assistance" },
    { label: "RACQ: get emergency roadside assistance", url: "https://www.racq.com.au/car/roadside-assistance/get-emergency-help-now" },
    { label: "Australian Government: Triple Zero", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" },
    { label: "AMSA: distress beacons", url: "https://beacons.amsa.gov.au/" },
  ],
});
