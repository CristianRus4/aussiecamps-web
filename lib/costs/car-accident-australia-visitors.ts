import { article, section } from "@/lib/can-i/helpers";

/** No guide on what to do after a crash; covers police reports by state, compulsory third party and hire excess. Facts and pages: docs/growth/seasonal/car-accident-australia-visitors-facts.md. */
export const faq = [
  ["What happens if you have an accident in Australia as a tourist?", "You follow the same rules as a local driver: stop, help, swap details and report the crash to police when the state requires it. Injuries go through compulsory third party insurance. Damage goes through your hire cover or your own policy, and you pay the excess."],
  ["Do I have to call the police after a minor crash in Australia?", "Not always. If nobody is hurt and everyone has swapped details, many crashes only need a report online or by phone. Call 131 444 if you are not sure, and call 000 if anyone is injured or in danger."],
  ["Who pays hospital bills after a car accident in Australia?", "It depends on the state. In Victoria the TAC pays for treatment for anyone hurt in a transport accident there. In other states you claim from the compulsory third party insurer. Give the hospital the police report number and your insurance details."],
  ["What if I crash a rental campervan?", "Call the hire company the same day, take photos, get the other driver's details and do not admit fault. You pay up to the excess in your contract, or the full cost if you broke its rules."],
  ["Does my overseas licence affect a claim?", "Yes. If your licence is not valid in that state, or you do not have the translation it requires, an insurer or hire company can refuse the claim. Check the rules before you drive."],
] as const;

export default article({
  slug: "car-accident-australia-visitors",
  publishAt: "2027-03-06",
  title: "Car or Campervan Accident in Australia: What to Do and Who Pays",
  description: "What to do after a crash in Australia: when to call 000 or 131 444, which details to swap, when police need a report, and who pays for injuries and damage.",
  category: "Rules & safety",
  region: "Australia",
  places: ["Road accidents", "Compulsory third party", "Hire vehicles", "Police reports"],
  imageAlt: "A yellow tow truck and a fire truck at a single vehicle accident on a tree-lined street in Fairfield, Queensland",
  related: ["campervan-hire-insurance-excess-australia", "hit-a-kangaroo-what-to-do-australia", "ambulance-cost-australia-visitors", "campervan-breakdown-roadside-assistance-australia", "driving-in-australia-overseas-licence", "car-hire-australia"],
  intro: "After a crash in Australia, stop, make the scene safe, help anyone who is hurt and call 000 if there is an injury or danger. Then swap names, addresses and registration numbers, take photos and ring your hire company or insurer. Injuries are dealt with through compulsory insurance on the vehicles, while damage to cars and vans is not, so that part depends on your own cover. Rules here were read on 26 December 2026.",
  sections: [
    section("What to do in the first ten minutes", [
      "Stop as close as is safe and turn on your hazard lights. Leaving a crash without stopping is an offence in every state. Check everyone, including people in the other vehicle, and call 000 if anyone is hurt, someone is trapped, fuel is leaking or the road is blocked.",
      "If nobody is hurt and the vehicles move, get them off the road. Stand well away from traffic, behind a barrier if there is one. At night or on a road train route this matters more than the paperwork, because a second crash is often worse than the first.",
    ], ["Stop and put your hazards on", "000 for injuries or danger", "Move off the road if you can"]),
    section("Details to swap and photos to take", [
      "Give your name and address and the registration number, and get the same from every driver. Ask who owns the vehicle if it is not the driver, and note the insurer. Write down the time, the place and any witness's phone number.",
      "Photograph the whole scene, each vehicle, the number plates, the road surface and the signs before anything is moved, if it is safe. Do not admit fault or agree to pay on the spot. Your hire contract probably forbids it, and the insurers decide it later.",
    ], ["Names, addresses and plates", "Photos before the vehicles move", "Do not admit fault"]),
    section("When you have to tell the police", [
      "Each state writes its own rule. Everywhere, call police if someone is injured or killed, if a driver leaves without giving details, or if you think a driver has been drinking. For the rest, use the table and report within 24 hours when you are unsure.",
      "The Police Assistance Line, 131 444, takes calls that are not an emergency. In Queensland it is called Policelink. Write down the report number, because your insurer and the hire company will ask for it.",
    ], ["Not urgent: 131 444", "Keep the report number"], {
      caption: "Reporting a crash, from each state's own page, read 26 December 2026.",
      head: ["Where", "Report it when", "How"],
      rows: [
        ["New South Wales", "Someone is hurt, a driver does not stop or swap details, or a vehicle is towed", "Police Assistance Line 131 444"],
        ["Queensland", "Any crash you need on record; police attend injuries and hazards", "Online or Policelink 131 444"],
        ["Western Australia", "Someone is hurt, damage is over $3,000, or the owner is not there", "Online crash report"],
        ["Tasmania", "Online only if nobody is hurt, details were swapped and nothing was towed", "Online, or a police station"],
        ["Other states and territories", "Ask when you call", "131 444"],
      ],
    }),
    section("Who pays if someone is hurt", [
      "Every registered vehicle has compulsory third party insurance, known as CTP. It covers injuries to people and nothing else. A hire campervan has it through its registration, so you do not buy it separately.",
      "Victoria is the most generous state for visitors. The Transport Accident Commission pays for treatment after a transport accident there whoever caused it, and that includes people who live outside Victoria. In other states the claim goes to the CTP insurer, and what you get can depend on who was at fault, so report the crash and start the claim early.",
      "CTP does not replace travel insurance. It has nothing for a missed flight, a relative who flies in to help, or treatment after you get home.",
    ], ["CTP covers people, not vehicles", "In Victoria, contact the TAC"]),
    section("Who pays for the damage", [
      "In a hire van you owe the damage up to your excess, sometimes even when the other driver was at fault. The company can take it from your card first and give it back once it recovers the money. Breaking the contract, for example by driving on a banned road or after dark where that is not allowed, can leave you with the full cost.",
      "If you own the vehicle, comprehensive insurance repairs yours and the other person's. Third party property insurance pays only for theirs. With CTP alone, you pay for both yourself. Moneysmart gives the example of a driver without cover who hit a new sports car and faced a $20,000 repair.",
    ], ["Tell the hire company the same day", "CTP alone leaves you paying for damage"]),
    section("Towing, and carrying on with the trip", [
      "You can choose your own tow truck in New South Wales, and you should not sign anything until you know where the vehicle is going and what it costs. Ring the hire company or insurer first, since many will only pay their own towing firm.",
      "Ask for the claim number, where you can wait and whether a replacement van is available. Remote areas can mean a day or two without wheels, so pack medicines, water and documents into one bag before the truck leaves. If you hit a kangaroo or another animal, the hitting a kangaroo guide covers the wildlife rescue side.",
    ], ["Call the hire company before towing", "Take medicines and passports with you"]),
    { ...section("Rework the route with AussieCamps", [
      "A crash can cost you two or three days. With AussieCamps you can take stops out of the trip, find a holiday park near the repairer and see the new driving distances straight away. It is an iPhone app, and it does not replace emergency services or your insurer.",
    ], ["Find a park near the repairer", "Reorder the stops you have left"]), cta: true },
  ],
  sources: [
    { label: "NSW Government: crashes", url: "https://www.nsw.gov.au/driving-boating-and-transport/roads-safety-and-rules/warnings-and-hazards/crashes" },
    { label: "WA Government: report a traffic crash", url: "https://www.wa.gov.au/service/security/law-enforcement/report-traffic-crash" },
    { label: "Queensland Police: Policelink reporting", url: "https://www.police.qld.gov.au/policelink-reporting" },
    { label: "Tasmania Police: traffic crash reporting", url: "https://reportacrash.police.tas.gov.au/TCR/crashReport/welcome" },
    { label: "TAC Victoria: eligibility for benefits", url: "https://www.tac.vic.gov.au/clients/how-we-can-help/treatments-and-services/policies/other/eligibility-for-benefits" },
    { label: "Moneysmart: choosing car insurance", url: "https://moneysmart.gov.au/car-insurance/choosing-car-insurance" },
  ],
});
