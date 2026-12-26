import { article, section } from "@/lib/can-i/helpers";

/** Own-vehicle insurance searches had only the hire excess guide; explains compulsory and optional cover for caravans and motorhomes. Facts and pages: docs/growth/seasonal/caravan-motorhome-insurance-australia-facts.md. */
export const faq = [
  ["Is caravan insurance compulsory in Australia?", "No. A towed caravan does not need its own insurance by law, but you would pay for repairs, theft or a total loss yourself. The tow car needs compulsory third party insurance."],
  ["What insurance do I need for a campervan in Australia?", "Compulsory third party insurance is the legal minimum and comes with registration. It covers injuries only. Add third party property cover for damage to other vehicles, or comprehensive cover for your own van too."],
  ["Can a tourist insure a van in Australia?", "Yes, but not with every insurer. Ask about overseas licences, having no fixed address and sleeping in the vehicle before you buy it."],
  ["Does car insurance cover a caravan I am towing?", "Often only for damage the caravan does to other people's property, and not for the caravan. Ask your insurer to confirm it in writing."],
  ["Can I live full time in an insured motorhome?", "Only if the policy allows it. Many are written for holiday use, so tell the insurer you live in the vehicle and get the answer in writing."],
] as const;

export default article({
  slug: "caravan-motorhome-insurance-australia",
  publishAt: "2027-03-08",
  title: "Caravan and Motorhome Insurance in Australia: What You Need (2027)",
  description: "Which insurance is compulsory for a caravan, campervan or motorhome in Australia, what a caravan policy covers, and how to insure a van you bought to travel in.",
  category: "Costs & budget",
  region: "Australia",
  places: ["Caravan insurance", "Motorhome insurance", "Compulsory third party", "Buying a van"],
  imageAlt: "Caravans and four wheel drives behind a wooden fence and an old phone booth at Yalgoo Caravan Park, Western Australia",
  related: ["buying-a-campervan-australia-working-holiday", "towing-caravan-australia-road-rules", "campervan-hire-insurance-excess-australia", "car-accident-australia-visitors", "campervan-breakdown-roadside-assistance-australia", "health-insurance-working-holiday-visa-australia"],
  intro: "The only insurance the law makes you have for a campervan or motorhome in Australia is compulsory third party, which covers injuries to people. A caravan has no engine and no driver, so its own insurance is optional. Neither rule pays to fix your van or the car you hit, and that is what third party property and comprehensive policies are for. The details here were read on 26 December 2026.",
  sections: [
    section("What is compulsory and what is optional", [
      "Compulsory third party insurance, or CTP, must be in place before a campervan, motorhome or tow car can be registered. In some states it is built into the registration fee and in others you choose an insurer. It pays when a person is injured, and it pays nothing for vehicles, fences or buildings.",
      "Everything else is your choice. The table shows what each level does. If you cannot afford to replace the van, or to repair somebody else's, you need more than CTP.",
    ], ["CTP comes with registration", "Caravans: cover is optional"], {
      caption: "Types of vehicle insurance, from Moneysmart, read 26 December 2026.",
      head: ["Type", "Injuries to people", "Other people's vehicles and property", "Your own van"],
      rows: [
        ["Compulsory third party", "Yes", "No", "No"],
        ["Third party property", "No", "Yes", "No"],
        ["Third party property, fire and theft", "No", "Yes", "Only fire and theft"],
        ["Comprehensive", "No", "Yes", "Yes"],
      ],
    }),
    section("What a caravan policy covers", [
      "A caravan being towed is often covered for damage it does to others through the tow car's policy, but the caravan itself is not. Ask your car insurer to confirm that in writing. For the van you need a caravan policy.",
      "RACV's caravan insurance is a useful example of what is on offer. It has separate options for touring vans, for vans that stay on one site and for trailers. It includes liability cover of up to $20 million, up to $500 for emergency repairs, and transport and accommodation when you are more than 100 kilometres from home. Cover for an annexe is optional.",
      "Contents are the weak spot. Policies set a limit for the things inside, with lower limits for a single item, so bikes, cameras and laptops may need their own cover.",
    ], ["Ask whether the tow car's policy covers the van", "Check the contents limit", "Annexes can be an extra"]),
    section("Agreed value or market value", [
      "With agreed value, you and the insurer settle on a figure, and that is what you get if the van is written off. With market value, the insurer decides what the van was worth on the day. Agreed value costs more, but it suits a van with a fit-out, solar panels or lithium batteries that the market price would ignore.",
      "Whichever you choose, send the insurer a list of the changes you have made, with receipts and photos. A home-built conversion may need an engineer's certificate or a gas and electrical compliance plate before anyone will insure it.",
    ], ["Agreed value suits a fitted-out van", "Declare every modification"]),
    section("Insuring a van you bought to travel in", [
      "Visitors can insure a vehicle in Australia, although some insurers only take people with an Australian address or licence. Ask three questions before you buy the van: do you accept my overseas licence, do you accept a van people sleep in, and do you accept me having no fixed address?",
      "Be honest that you live in it. Many policies are written for holidays, and an insurer that finds out after a claim that the van was your home can refuse to pay. At the very least, take third party property cover. It is the cheapest level and it protects you from the bill for someone else's car. The working holiday guide to buying a campervan covers registration and the handover.",
    ], ["Tell them you sleep in it", "Third party property is the minimum to consider"]),
    section("Where the van goes matters", [
      "Read the clause on unsealed roads, beaches and four wheel drive tracks. Some policies cover any legal road, some exclude tracks that are not maintained, and some want an off-road van listed as such. Northern Australia in the wet season can bring cyclone rules and flood exclusions.",
      "Towing brings its own trap. If the caravan or car is over its legal weight, or the driver's licence does not match the load, the insurer can turn down the claim. The towing rules guide explains the weights to check.",
    ], ["Check unsealed road cover", "Overloading can void a claim"]),
    section("How to pay less", [
      "Get quotes from at least three insurers, including one that specialises in caravans and motorhomes, because prices for the same van vary a lot. A higher excess lowers the premium, and so do secure storage, a hitch lock and a limited number of days on the road.",
      "Do not pay twice for the same thing. Your roadside assistance may already include towing and accommodation, and a home contents policy may cover portable items. Compare those before adding options.",
    ], ["Quote with the same excess each time", "Look for doubled-up cover"]),
    { ...section("Find sites that fit your rig in AussieCamps", [
      "AussieCamps shows campgrounds and holiday parks with the facilities they publish, so you can look for powered sites, dump points and space for a longer rig. Save them to a trip and see the drive between them. AussieCamps is an iPhone app.",
    ], ["Look for powered sites and dump points", "Plan legs that suit towing"]), cta: true },
  ],
  sources: [
    { label: "Moneysmart: choosing car insurance", url: "https://moneysmart.gov.au/car-insurance/choosing-car-insurance" },
    { label: "RACV: caravan and trailer insurance", url: "https://www.racv.com.au/insurance/caravan-insurance.html" },
  ],
});
