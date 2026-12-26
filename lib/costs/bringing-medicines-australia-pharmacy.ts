import { article, section } from "@/lib/can-i/helpers";

/** No guide on bringing or replacing medicines; gives the three month limit and what to do when supplies run out. Facts and pages: docs/growth/seasonal/bringing-medicines-australia-pharmacy-facts.md. */
export const faq = [
  ["Can I bring prescription medicine to Australia?", "Yes, up to three months' supply for your own use. Keep it in the original packaging, carry a prescription or a doctor's letter, and declare it when you arrive."],
  ["Can I use a foreign prescription in an Australian pharmacy?", "No. You need a prescription from an Australian prescriber, such as a GP. Take the box and your old prescription to the appointment."],
  ["Can I bring codeine or strong painkillers to Australia?", "Yes, if they were prescribed to you, for up to three months. Carry the prescription or letter and declare them. In Australia, codeine is sold only on prescription."],
  ["Do I have to declare paracetamol and ibuprofen?", "Declare any medicine if you are unsure. Ordinary painkillers in their packaging are allowed for personal use, and declaring them causes no trouble."],
  ["Can I bring ADHD medicine into Australia?", "Yes. Methylphenidate and similar medicines come under the traveller's exemption for up to three months, with a prescription or doctor's letter and the original packaging."],
] as const;

export default article({
  slug: "bringing-medicines-australia-pharmacy",
  publishAt: "2027-03-11",
  title: "Bringing Medicines to Australia and Using a Pharmacy (2027)",
  description: "You can bring up to three months of prescription medicine to Australia with a prescription or doctor's letter. What to declare, and how to get more when you run out.",
  category: "Rules & safety",
  region: "Australia",
  places: ["Prescription medicines", "Pharmacies", "Border rules", "First aid"],
  imageAlt: "Cars parked outside the pharmacy in an old corner building on Yass Street in Gunning, New South Wales",
  related: ["hospital-doctor-costs-visitors-australia", "do-you-need-travel-insurance-australia", "health-insurance-working-holiday-visa-australia", "emergency-numbers-australia", "snakes-camping-australia", "lost-stolen-passport-theft-camping-australia"],
  intro: "You can bring up to three months' supply of your own medicine into Australia, as long as you carry a prescription or a doctor's letter and keep it in its original packaging. Declare it when you arrive. If you run out, an Australian pharmacy cannot simply fill a script from home, so you will need to see a doctor here. The rules were read on 26 December 2026.",
  sections: [
    section("What you can bring", [
      "Australia calls it the traveller's exemption. It lets you carry up to three months' supply of a medicine for yourself, or for a close family member who is travelling with you, and medical devices as well. It covers strong medicines too, such as morphine, oxycodone, methylphenidate for ADHD and benzodiazepines.",
      "You cannot carry medicine for a friend, or bring a parcel for somebody who is already here. When you leave, take what is left with you.",
    ], ["Three months' supply at most", "For you or family on the same trip"], {
      caption: "What to pack with each kind of medicine. Office of Drug Control and TGA, read 26 December 2026.",
      head: ["Medicine", "What to carry", "Limit"],
      rows: [
        ["Prescription medicine", "Prescription or doctor's letter, original packaging with the label", "3 months"],
        ["Strong painkillers, ADHD medicine, sleeping tablets", "The same, with the name and dose spelled out", "3 months"],
        ["Medicinal cannabis", "A valid prescription; a cannabis card is not enough", "3 months"],
        ["Needles and syringes", "A doctor's letter that says why you need them", "What you need for the trip"],
      ],
    }),
    section("The letter to ask your doctor for", [
      "Ask for one page in English before you fly. It should name you, the medicine by its generic name, the dose and how much you are carrying, and say it is for your own use. Brand names change from country to country, but the generic name is the same everywhere.",
      "Keep the letter with the medicine in your hand luggage. Take photos of both, and of the label on each box, in case the bag goes missing. If you use a weekly pill organiser, bring the original boxes as well.",
    ], ["Generic name and dose", "Hand luggage, not checked bags", "Photograph the labels"]),
    section("What to say at the border", [
      "Tick yes on the arrival card if you have medicine and show it with the letter. Declaring something that is allowed costs you a minute. Not declaring something that is restricted can cost you the medicine and a fine.",
      "Some food supplements, herbal products and traditional remedies fall under biosecurity rules because they contain plants or animal products. Declare those as well, and be ready to lose them.",
    ], ["Declare it, even if you think it is fine", "Herbal remedies can be a biosecurity issue"]),
    section("If you run out or lose your medicine", [
      "See a GP, a nurse practitioner or, for dental problems, a dentist. They can write an Australian prescription, and any pharmacy can then fill it. Bring the box, the letter and your old prescription so they can match the medicine, which may be sold here under another name.",
      "You pay for the appointment and the full price of the medicine unless your country has a health agreement with Australia. Visitors who can use Medicare pay the general rate, about $25, for most items on the subsidised list. The hospital and doctor costs guide explains who qualifies.",
      "Having medicine posted from home is possible for up to three months' supply under a different set of rules, but strong medicines may need a permit. It is slow and it can be stopped, so treat it as the second choice.",
    ], ["Book a GP a week before you run out", "Bring the original box"]),
    section("What you can buy without a prescription", [
      "Pharmacies, also called chemists, are in nearly every town, and the pharmacist gives free advice. Paracetamol, ibuprofen, antihistamines, rehydration salts, sunscreen, insect repellent and basic wound care are sold over the counter, and supermarkets sell some of them for less.",
      "Some things that are on the shelf at home need a script here. Painkillers with codeine are one of them, and so are most antibiotics. Outback towns can be hundreds of kilometres apart, so stock up before you leave a larger one.",
    ], ["Codeine needs a prescription", "Stock up before remote stretches"]),
    section("Keeping medicine safe in a van", [
      "A parked van in summer gets far hotter than the 25 or 30 degrees written on most boxes. Keep tablets in the coolest cupboard, out of the sun, and take them with you when you go to the beach. Insulin and some other medicines belong in a fridge that stays on, so plan powered sites or test the battery first.",
      "Keep two days' supply in a separate bag. If the van breaks down or is stolen, you will still have your next doses, and the lost passport and theft guide covers what to do about the rest.",
    ], ["Never leave medicine on the dashboard", "Two days' supply in another bag"]),
    { ...section("Find powered sites with AussieCamps", [
      "If you carry insulin or run a CPAP machine, power is not optional. AussieCamps shows which campgrounds and holiday parks publish powered sites, and lets you string them together into a trip. AussieCamps is an iPhone app.",
    ], ["Plan a powered site when you need one", "See the drive to the next town"]), cta: true },
  ],
  sources: [
    { label: "Office of Drug Control: travelling with medicines and medical devices", url: "https://www.odc.gov.au/travellers/travelling-or-australia-medicines-and-medical-devices" },
    { label: "TGA: entering Australia with medicines", url: "https://www.tga.gov.au/products/travelling-medicines-and-medical-devices/entering-australia" },
    { label: "Services Australia: reciprocal health care agreements", url: "https://www.servicesaustralia.gov.au/reciprocal-health-care-agreements" },
  ],
});
