import { article, section } from "@/lib/can-i/helpers";

/** No guide on what public hospitals charge or cover for visitors; gives published fees and the 11 agreement countries. Facts and pages: docs/growth/seasonal/hospital-doctor-costs-visitors-australia-facts.md. */
export const faq = [
  ["Is health care free for tourists in Australia?", "Only partly, and only for some. Residents of 11 countries with a reciprocal agreement get medically necessary public hospital care free. Everyone else pays the full fee, even at a public hospital."],
  ["How much does a hospital visit cost in Australia without Medicare?", "At the Royal Perth Hospital group, an emergency visit costs an overseas patient $524 to $2,655 in 2026 to 2027, and a night in a bed costs $3,417. Victoria estimates $644 for an emergency visit and $1,957 a day on a medical ward. Doctors and tests are extra."],
  ["Will an Australian hospital treat me if I have no insurance?", "Yes, in an emergency. You will be treated first and billed afterwards. Unpaid health debts can be considered when you apply for another Australian visa."],
  ["Can UK visitors use Medicare in Australia?", "Yes, for care that is medically necessary and cannot wait until you are home. You must live in the UK, and you can enrol online through myGov. Ambulances are not covered."],
  ["Can a tourist see a doctor in Australia?", "Yes. Any GP clinic can see you as a private patient. Ask the price when you book, pay on the day and send the receipt to your insurer."],
] as const;

export default article({
  slug: "hospital-doctor-costs-visitors-australia",
  publishAt: "2027-03-04",
  title: "Hospital and Doctor Costs for Visitors to Australia (2027)",
  description: "What public hospitals charge visitors without Medicare, from $524 for an emergency visit in Perth, who gets free care and where to go when sick on the road.",
  category: "Costs & budget",
  region: "Australia",
  places: ["Public hospitals", "Medicare", "GP visits", "Emergency departments"],
  imageAlt: "The ambulance entrance beside the emergency department at Cairns Hospital, Queensland, under coloured panels",
  related: ["do-you-need-travel-insurance-australia", "ambulance-cost-australia-visitors", "bringing-medicines-australia-pharmacy", "emergency-numbers-australia", "health-insurance-working-holiday-visa-australia", "is-camping-in-australia-dangerous"],
  intro: "Public hospitals in Australia treat anyone in an emergency, but visitors without Medicare get the bill afterwards. In Perth an emergency visit costs an overseas patient $524 to $2,655 and a night in a bed costs $3,417. If you are from one of 11 countries with a health agreement, necessary public hospital care is free. Fees here were read on 26 December 2026 and most change on 1 July.",
  sections: [
    section("What public hospitals charge visitors", [
      "Each state sets its own fees for patients who are not eligible for Medicare. The bill has several parts: the visit or the bed, then the doctors, scans, blood tests, medicines and any operation. The table shows the published starting points for two states.",
      "Expect to be asked for your passport, your insurance details and a credit card. Royal Perth Hospital says it may ask for a deposit. Victorian hospitals set their own prices, so the state's figures are estimated averages and not a price list.",
    ], ["Emergency care is not refused because you cannot pay first", "Ask for an itemised bill for your insurer"], {
      caption: "Fees for patients without Medicare, 2026 to 2027, before doctors, tests and medicines. Read 26 December 2026.",
      head: ["Service", "Royal Perth Hospital group, WA", "Victoria, estimated average"],
      rows: [
        ["Emergency department visit", "$524 to $2,655, by urgency", "$644"],
        ["Night in a ward", "$3,417", "$1,957 medical, $2,016 surgical"],
        ["Same-day admission", "$3,258", "Ask the hospital"],
        ["Intensive care, per day", "Ask the hospital", "$6,881"],
        ["Outpatient appointment", "$397", "$386"],
      ],
    }),
    section("Who gets free public hospital care", [
      "Residents of New Zealand, Ireland, the United Kingdom, Belgium, Finland, Italy, Malta, the Netherlands, Norway, Slovenia and Sweden can get medically necessary care under a reciprocal agreement. That means treatment that cannot wait until you are home. It does not cover treatment you travelled to Australia to have.",
      "New Zealanders and Irish visitors do not enrol. Show your passport at the public hospital and ask to be treated under the agreement. Their cover is for the public hospital and some medicines, not for a GP visit.",
      "People from the other nine countries can also see a GP, and should enrol in Medicare. UK residents can do it online through myGov. If you get sick first, you can still enrol and claim afterwards. Italian and Maltese visitors are covered for six months only.",
    ], ["Bring your passport and home health card", "Ask to be treated as a public patient", "Italy and Malta: six months only"]),
    section("What seeing a GP costs", [
      "A general practitioner, or GP, is the right place for an infection, a rash, a bad stomach or a new prescription. Home Affairs describes a GP as normally the most cost-effective choice for visitors. Each clinic sets its own price, so ask for the private fee for a standard consultation when you book.",
      "You usually pay on the day and claim it back from your insurer. Keep the receipt with the item numbers on it. Many towns also have telehealth doctors who can see you by video, which helps when the closest clinic is 200 kilometres away.",
    ], ["Ask the fee when you book", "Keep the receipt with item numbers"]),
    section("Where to go when you are sick on the road", [
      "Call Triple Zero, 000, for chest pain, trouble breathing, heavy bleeding, a serious injury or anyone who cannot be woken. For anything less urgent, call healthdirect on 1800 022 222. Nurses answer day and night, the call is free apart from possible mobile charges, and they will tell you whether to go to a hospital, a clinic or a pharmacy. In Victoria the same service is called NURSE-ON-CALL.",
      "If English is hard for you, the interpreter service on 131 450 can join a call. Small country hospitals often have an emergency department but few specialists, so you may be moved to a larger one. That transfer can be a separate ambulance charge.",
    ], ["Emergency: 000", "Nurse advice: 1800 022 222", "Interpreter: 131 450"]),
    section("How to pay less without taking risks", [
      "Use a pharmacy or a GP for small problems and keep the emergency department for emergencies. Get treatment early, because an infected cut seen at a clinic is far cheaper than the same cut after three days in the bush.",
      "If you have insurance, ring the insurer's emergency line before you are admitted, or as soon as someone can. Insurers can pay a hospital directly for a stay, but only when they know about it. If you cannot pay the whole bill, speak to the hospital's overseas patient or billing office about instalments before you leave the country.",
    ], ["Ring your insurer before admission", "Ask the billing office about instalments"]),
    { ...section("Know your nearest town with AussieCamps", [
      "Pick camps with a town in reach when someone in the group is unwell. AussieCamps shows campgrounds and holiday parks on a map with the driving distance between your stops, so you can swap a remote night for one closer to a hospital town. AussieCamps is an iPhone app.",
    ], ["Swap a stop when plans change", "Check the drive before you commit"]), cta: true },
  ],
  sources: [
    { label: "Royal Perth Hospital: overseas patients", url: "https://www.rph.health.wa.gov.au/Patients-and-Visitors/Overseas-Patients" },
    { label: "Victorian Department of Health: patients not covered by Medicare", url: "https://www.health.vic.gov.au/patient-fees-charges/patients-not-covered-by-medicare" },
    { label: "Services Australia: reciprocal health care agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" },
    { label: "Home Affairs: adequate health insurance", url: "https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/health/adequate-health-insurance" },
    { label: "healthdirect: how healthdirect can help you", url: "https://www.healthdirect.gov.au/how-healthdirect-can-help-you" },
    { label: "Better Health Channel: overseas visitors and healthcare", url: "https://www.betterhealth.vic.gov.au/health/servicesandsupport/overseas-visitors-and-healthcare" },
  ],
});
