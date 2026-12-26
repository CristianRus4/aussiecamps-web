import { article, section } from "@/lib/can-i/helpers";

/** No guide on whether visitors need travel insurance; answers it by home country with hospital and ambulance prices. Facts and pages: docs/growth/seasonal/do-you-need-travel-insurance-australia-facts.md. */
export const faq = [
  ["Do you need travel insurance to enter Australia?", "No, not on most visas. It is compulsory only if your visa has condition 8501, which requires adequate health insurance for the whole stay. Working holiday visas do not require it, but Home Affairs strongly recommends it because you pay for your own health care."],
  ["Do UK travellers need travel insurance for Australia?", "It is not required, and UK residents get medically necessary care through Medicare. You would still pay for an ambulance, a private hospital, a flight home for treatment, a cancelled trip and stolen belongings, so a policy is worth having."],
  ["Do New Zealanders need travel insurance for Australia?", "It is not required. New Zealanders get necessary treatment in a public hospital by showing their passport, but not GP visits or ambulances. An ambulance in Queensland costs a visitor $1,559.57."],
  ["Can I buy travel insurance after I arrive in Australia?", "Some insurers sell policies to people who are already travelling, often with a waiting period before you can claim for illness. Australian health funds also sell overseas visitor cover by the month."],
  ["Does travel insurance cover campervan hire?", "Not always. Many policies cover the excess on a hire car but limit or exclude campervans and motorhomes. Search the policy document for those words before you buy."],
] as const;

export default article({
  slug: "do-you-need-travel-insurance-australia",
  publishAt: "2027-01-02",
  title: "Do You Need Travel Insurance for Australia in 2027?",
  description: "Travel insurance is not compulsory for most visitors to Australia, but Medicare helps people from only 11 countries. What a hospital and ambulance cost, and what to check.",
  category: "Trip planning",
  region: "Australia",
  places: ["Travel insurance", "Medicare", "Visa rules", "Road trips"],
  imageAlt: "Empty red scrub and a wide blue sky beside the Stuart Highway between Glendambo and Coober Pedy, South Australia",
  related: ["hospital-doctor-costs-visitors-australia", "ambulance-cost-australia-visitors", "health-insurance-working-holiday-visa-australia", "campervan-hire-insurance-excess-australia", "travel-insurance-within-australia", "driving-in-australia-overseas-licence"],
  intro: "You do not need travel insurance to enter Australia on most visitor and working holiday visas, but you should have it. Most visitors have no access to Medicare, so a night in a public hospital can cost more than $3,000 and an ambulance often costs more than $1,000. Visitors from 11 countries get some hospital care free, and even they pay for ambulances. Rules and prices here were read on official pages on 26 December 2026.",
  sections: [
    section("Is travel insurance compulsory for Australia?", [
      "Not for most travellers. Insurance is compulsory only when your visa carries condition 8501, which says you must keep adequate health insurance for your whole stay. Your visa grant letter lists its conditions, so check there first. The working holiday visas do not require cover, though the Department of Home Affairs strongly recommends it on both.",
      "The same department tells every visitor to consider private health insurance whatever the visa says. You are responsible for any health care debt you run up in Australia, and an unpaid one can count against you when you apply for another visa.",
    ], ["Look for condition 8501 on your visa", "Unpaid hospital bills can affect later visas"]),
    section("Who gets free hospital care, and who does not", [
      "Australia has reciprocal health care agreements with 11 countries. Visitors from those places get medically necessary treatment in a public hospital, and some get help with doctors and medicines as well. Everybody else is treated as a private patient and billed, even inside a public hospital.",
      "An agreement is a safety net and not a replacement for insurance. It does not pay for an ambulance, a private hospital, a flight home, a cancelled trip or a stolen bag. Our hospital and doctor costs guide sets out who qualifies and what to bring.",
    ], ["Emergency care is given first and billed later"], {
      caption: "What Medicare covers for short-stay visitors, by home country. Services Australia, read 26 December 2026.",
      head: ["You live in", "Public hospital", "Doctor visits", "Ambulance"],
      rows: [
        ["New Zealand or Ireland", "Covered when medically necessary", "Not covered", "Not covered"],
        ["United Kingdom, Belgium, Finland, Italy, Malta, Netherlands, Norway, Slovenia or Sweden", "Covered when medically necessary", "Covered when medically necessary, once enrolled", "Not covered"],
        ["Any other country, including the United States, Canada, Germany, France, Japan, China and India", "You pay", "You pay", "You pay"],
      ],
    }),
    section("What a bad day costs without cover", [
      "Royal Perth Hospital and its sister hospitals charge overseas patients $524 to $2,655 for an emergency department visit in 2026 to 2027, and $3,417 for each night in a bed. Doctors, scans and medicines are added to that. Victoria's health department estimates $6,881 a day for intensive care.",
      "Getting to the hospital is a second bill. An emergency ambulance costs overseas visitors $1,559.57 in Queensland, and $948 plus $8.56 a kilometre in New South Wales. In the bush those kilometres add up quickly, and a helicopter in Victoria is charged in the tens of thousands. The ambulance costs guide lists every state.",
    ], ["Emergency visit in Perth: from $524", "One night in a Perth hospital bed: $3,417"]),
    section("What to look for in a policy for a camping trip", [
      "Start with medical cover that has no low cap, then check that ambulance transport, evacuation from remote areas and travel home for treatment are all included. Those three items cause the largest bills on a road trip far from a city.",
      "Next, read how the policy treats vehicles. Many policies pay back the excess on a hire car, but campervans and motorhomes can be left out or limited, so look for the words motorhome or campervan in the document itself. Four wheel driving, unsealed roads and driving on a licence that is not valid in Australia are common reasons for a claim to fail.",
      "Then go through the activities you have planned. Diving, surfing lessons, multi-day hikes and motorbikes often need an add-on. Tell the insurer about any existing medical condition before you buy, because a condition you kept quiet about can undo the whole claim.",
    ], ["Ambulance, evacuation and travel home", "Campervan hire named in the policy", "Activities and existing conditions declared"]),
    section("What you may be covered for already", [
      "Your bank card may include travel insurance. Check whether you had to pay for the trip on that card, how many days it covers and whether campervans are excluded. Cover from home, such as a national health card, normally stops at the border unless your country is on the list above.",
      "Vehicle cover is separate. Every registered vehicle in Australia carries compulsory third party insurance, which deals with injuries to people but not with damage to cars or property. The hire company's own cover deals with the van, minus an excess that is often thousands of dollars. The campervan hire insurance and excess guide explains that part.",
    ], ["Card cover often has a day limit", "Hire cover protects the van, not you"]),
    section("When to buy it", [
      "Buy when you pay for flights or the campervan. Cancellation cover starts on the day the policy starts, so waiting until the week before you leave wastes the part most people claim on.",
      "If you are already in Australia without cover, you can still look for a policy. Some insurers sell to travellers who have left home, usually with a waiting period before you can claim for illness. Overseas visitor health cover, sold by Australian health funds, is another choice for a stay of several months.",
    ], ["Buy with the first booking", "Already here: ask about waiting periods"]),
    { ...section("Plan camps with help in reach in AussieCamps", [
      "Knowing how far you are from a town matters more when you are paying for the ambulance by the kilometre. AussieCamps shows campgrounds and holiday parks on a map, and puts the distance and drive time between the stops in your trip. AussieCamps is an iPhone app.",
    ], ["See the drive to the next town", "Keep your stops in order"]), cta: true },
  ],
  sources: [
    { label: "Home Affairs: adequate health insurance", url: "https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/adequate-health-insurance" },
    { label: "Services Australia: reciprocal health care agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" },
    { label: "myGov: if you get sick or injured while visiting Australia", url: "https://my.gov.au/en/services/living-arrangements/coming-to-australia/coming-to-australia-to-visit/tips-when-you-visit/staying-safe-when-you-visit-australia/if-you-get-sick-or-injured-while-visiting-australia" },
    { label: "Royal Perth Hospital: overseas patients", url: "https://www.rph.health.wa.gov.au/Patients-and-Visitors/Overseas-Patients" },
    { label: "Victorian Department of Health: patients not covered by Medicare", url: "https://www.health.vic.gov.au/patient-fees-charges/patients-not-covered-by-medicare" },
    { label: "Queensland Government: ambulance fees for visitors", url: "https://www.qld.gov.au/emergency/emergencies-services/qld-visitors-qas" },
    { label: "NSW Ambulance: accounts and fees", url: "https://www.ambulance.nsw.gov.au/our-services/accounts-and-fees" },
    { label: "Moneysmart: choosing car insurance", url: "https://moneysmart.gov.au/car-insurance/choosing-car-insurance" },
  ],
});
