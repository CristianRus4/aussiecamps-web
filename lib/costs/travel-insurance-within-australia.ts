import { article, section } from "@/lib/can-i/helpers";

/** Domestic travel insurance searches had no guide; says when it is worth it for camping and hire vans. Facts and pages: docs/growth/seasonal/travel-insurance-within-australia-facts.md. */
export const faq = [
  ["Do I need travel insurance within Australia?", "No, it is not required. It is worth considering if you hire a vehicle, prepay for a lot of the trip or go somewhere remote where an ambulance or helicopter would be expensive."],
  ["How much is domestic travel insurance in Australia?", "CHOICE found an average of about $90 for one person, $123 for a couple and $137 for a family for seven days."],
  ["Does domestic travel insurance cover medical costs?", "Generally not hospital or doctor bills, because Medicare covers those. Many policies cover medical evacuation, so check that part if you are going somewhere remote."],
  ["Does domestic travel insurance cover rental car excess?", "Usually, up to a limit. Check that it includes campervans if you are hiring one, that all drivers are named, and that you can pay the hire company first and claim it back."],
] as const;

export default article({
  slug: "travel-insurance-within-australia",
  publishAt: "2027-03-10",
  title: "Do You Need Travel Insurance Within Australia? (2027)",
  description: "Domestic travel insurance costs about $90 for a week. When it is worth it for a road trip or camping holiday, what Medicare does not pay for, and when to skip it.",
  category: "Trip planning",
  region: "Australia",
  places: ["Domestic travel insurance", "Hire car excess", "Ambulance cover", "Cancellations"],
  imageAlt: "Early light on the peaks of Warrumbungle National Park, New South Wales, seen from Camp Blackman",
  related: ["ambulance-cost-australia-visitors", "campervan-hire-insurance-excess-australia", "car-hire-australia", "campervan-breakdown-roadside-assistance-australia", "do-you-need-travel-insurance-australia", "caravan-motorhome-insurance-australia"],
  intro: "Australians do not need travel insurance for a holiday at home, and for a cheap weekend away it is rarely worth buying. It earns its price when you hire a vehicle, book a lot in advance or go somewhere remote, because Medicare does not pay for ambulances. CHOICE puts the average at about $90 for one person for seven days. The prices and rules here come from official pages read on 26 December 2026.",
  sections: [
    section("When it is worth buying", [
      "Think about what you would lose if the trip stopped tomorrow. A week at a campground with free cancellation loses almost nothing. A $4,000 campervan hire, flights to Darwin and a prepaid Kakadu tour lose a great deal.",
      "It is also worth a quote if you are hiring a car or van, carrying expensive bikes or boards, or walking somewhere a helicopter would have to fetch you. For most other trips you can carry the risk yourself.",
    ], ["Big prepaid costs: get a quote", "Free cancellation: probably skip it"], {
      caption: "Is a domestic policy worth it? A quick guide by type of trip.",
      head: ["Trip", "Worth a quote?", "Why"],
      rows: [
        ["Weekend at a nearby campground", "Rarely", "Little to lose"],
        ["Hired campervan or car", "Yes", "It can cover the excess"],
        ["Flights plus prepaid tours", "Yes", "It covers cancellation"],
        ["Remote hike or four wheel drive trip", "Yes", "Rescue transport is expensive"],
        ["Your own caravan, no bookings", "Sometimes", "Check your van policy first"],
      ],
    }),
    section("What Medicare does and does not do away from home", [
      "Medicare works the same in every state, so you can see a doctor or go to a public hospital anywhere in Australia. That is why domestic policies do not include hospital or doctor bills.",
      "The ambulance is the gap. Medicare does not pay for one, and each state has its own rules for people from elsewhere. Queenslanders pay nothing at home, for example, but a visitor to Queensland is charged $1,559.57. New South Wales charges interstate patients $948 plus $8.56 a kilometre.",
      "You can fix that without travel insurance. Ambulance membership in your own state or ambulance cover with a health fund may include the rest of the country. Ring and ask whether it covers interstate trips and air transport.",
    ], ["Hospitals: covered by Medicare", "Ambulances: not covered", "Ask your fund about interstate trips"]),
    section("How it helps with a hire car or campervan", [
      "CHOICE says rental companies charge around $40 to $70 a day to cut the excess, so a policy for the whole trip can cost less than two or three days of that. Most domestic policies include an amount for hire vehicle excess.",
      "Read the details before you turn down the counter offer. Look for the words campervan and motorhome, since some policies cover cars only. Every driver should be named on the policy. If something happens, you normally pay the hire company first and claim it back, so you need room on your card. Anything the rental contract excludes, such as a cracked windscreen, will probably be excluded by the insurer too.",
    ], ["Name every driver", "You pay first and claim later", "Check that campervans are included"]),
    section("Floods, fires and cancelled flights", [
      "Most insurers cover a trip you have to cancel because of a natural disaster, but not one that was already in the news when you bought the policy. If you are booking for cyclone season in the north or bushfire season in the south, buy the policy on the day you book.",
      "Airlines are different. If the airline cancels for its own reasons, many policies pay nothing and you deal with the airline. Campgrounds have their own refund rules as well. National parks often refund a site they close, so ask there before you claim.",
    ], ["Buy on the day you book", "Known events are not covered"]),
    section("What it usually will not cover", [
      "Existing medical conditions need to be declared, even though the policy does not pay doctors, because they can cause a cancellation. Unattended belongings are a common refusal, and that includes a bag on a picnic table or a laptop left on the seat of a van.",
      "Tents, awnings and camping gear often have a low limit for each item or are not covered while in use. If you own a caravan, its own policy may already cover contents and emergency accommodation, so you would be paying twice.",
    ], ["Declare existing conditions", "Do not leave gear unattended", "Check your caravan policy first"]),
    section("Travelling interstate from overseas or New Zealand", [
      "This kind of policy is made for people with full Medicare. If you are visiting Australia, you need a policy with medical cover instead, and the travel insurance for Australia guide explains what to look for.",
      "A cruise is the other exception. A ship can be outside Medicare even when it never leaves Australian waters, so CHOICE suggests a policy with medical and evacuation cover for that part of the trip.",
    ], ["Visitors need medical cover", "Cruises need their own policy"]),
    { ...section("Keep plans flexible with AussieCamps", [
      "When weather closes a park, the useful thing is a second choice nearby. AussieCamps lets you save several campgrounds to a trip and compare their facilities and forecast, so a closure means a change of camp and not a ruined week. AussieCamps is an iPhone app.",
    ], ["Save a backup for each night", "Compare the forecast before you go"]), cta: true },
  ],
  sources: [
    { label: "CHOICE: do you need domestic travel insurance?", url: "https://www.choice.com.au/travel/money-travel/travel-insurance/articles/domestic-travel-insurance" },
    { label: "Queensland Government: ambulance fees for visitors", url: "https://www.qld.gov.au/emergency/emergencies-services/qld-visitors-qas" },
    { label: "NSW Ambulance: accounts and fees", url: "https://www.ambulance.nsw.gov.au/our-services/accounts-and-fees" },
  ],
});
