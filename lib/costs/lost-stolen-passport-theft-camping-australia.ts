import { article, section } from "@/lib/can-i/helpers";

/** No guide on lost passports or theft from vans; gives the police number, the visa update and the ETA exception. Facts and pages: docs/growth/seasonal/lost-stolen-passport-theft-camping-australia-facts.md. */
export const faq = [
  ["What do I do if I lose my passport in Australia?", "Report it to the police and get a report number, then contact your embassy or consulate for a replacement or an emergency travel document. When the new passport comes, link it to your visa in ImmiAccount."],
  ["Do I lose my Australian visa if my passport is stolen?", "No. The visa is electronic and stays valid, but you have to link it to the new passport number. An Electronic Travel Authority, subclass 601, cannot be transferred, so you apply for a new one."],
  ["What number do I call for a stolen bag in Australia?", "Call 131 444 for a theft that has already happened, or report it online where the state allows it. Call 000 if the thief is still there or you feel unsafe."],
  ["Does travel insurance cover theft from a campervan?", "Often, but only if the van was locked, nothing was left in view and you reported it to police, usually within 24 hours. Check the limit for a single item."],
] as const;

export default article({
  slug: "lost-stolen-passport-theft-camping-australia",
  publishAt: "2027-03-12",
  title: "Lost Passport or Stolen Bags on a Road Trip in Australia",
  description: "What to do if your passport is lost or your van is broken into in Australia: the police report, your embassy, your visa, your cards and the insurance claim.",
  category: "Rules & safety",
  region: "Australia",
  places: ["Lost passport", "Van break-ins", "Police reports", "Visa details"],
  imageAlt: "Rows of parked cars among gum trees at the Mount Coot-tha lookout car park in Brisbane",
  related: ["do-you-need-travel-insurance-australia", "emergency-numbers-australia", "solo-campervan-travel-australia", "is-camping-in-australia-dangerous", "car-accident-australia-visitors", "first-two-weeks-working-holiday-australia"],
  intro: "If your passport is lost or your van is broken into in Australia, report it to the police first, because the embassy and your insurer will both ask for the report. For a theft that is over, call 131 444 or report it online. Call 000 only if it is happening now or someone is in danger. Then ring your embassy, and link the new passport to your visa when it arrives. The steps were checked on 26 December 2026.",
  sections: [
    section("What to do in the first hour", [
      "Lock or freeze your bank cards in the app, and block the phone if it was taken. Change the password of your email account next, since it is the key to everything else. Then write a list of what is missing, with serial numbers if you have them.",
      "If the van was broken into, photograph the damage and touch as little as possible until you have asked the police whether they want to look at it. Tape a rubbish bag over the window and move to a staffed campground for the night.",
    ], ["Freeze the cards", "Change your email password", "Photograph the damage"]),
    section("Reporting it to the police", [
      "The number for crimes that are over is 131 444, and in Queensland it reaches Policelink. Many states also take reports of theft and lost property online. Ask for the report number and for a copy or a receipt in writing.",
      "Do it on the same day. Travel policies often give you 24 hours, and a late report is one of the easiest reasons to refuse a claim.",
    ], ["Theft that is over: 131 444", "Happening now: 000", "Get the report number in writing"], {
      caption: "Who to contact after a loss or theft in Australia.",
      head: ["What is gone", "Contact first", "Then"],
      rows: [
        ["Passport", "Police, for a report number", "Your embassy or consulate"],
        ["Bank cards", "Your bank's app or hotline", "Police, if stolen"],
        ["Phone", "Your network, to block it", "Police, with the IMEI number"],
        ["Hire van, or things in it", "Police", "Hire company, then your insurer"],
        ["Driver licence", "The office that issued it", "Hire company, before you drive again"],
      ],
    }),
    section("Getting a new passport", [
      "Contact the embassy or consulate of the country that issued the passport. Most are in Canberra, with consulates in Sydney, Melbourne, Brisbane and Perth. Ask about two things: a full replacement, which can take weeks, and an emergency travel document, which is faster but may only be good for the trip home.",
      "Expect to be asked for the police report, photos, proof of who you are and a fee. A photo of your lost passport, saved in your email or in the cloud, makes this much quicker. Do not book a flight until you have the document in your hand.",
    ], ["Ask for an emergency document", "A photo of the old passport helps"]),
    section("What happens to your visa", [
      "Your Australian visa is electronic and tied to your passport number. Losing the passport does not cancel it, but the new number has to be linked before you fly. You do that in ImmiAccount under change of passport details, and Home Affairs says it takes up to three business days.",
      "There is one exception. If you came on an Electronic Travel Authority, subclass 601, it cannot be moved to a new passport. You apply for a new one instead. If your visa is about to end while you wait, contact Home Affairs before the date, not after.",
    ], ["Update ImmiAccount before you travel", "An ETA cannot be transferred"]),
    section("Claiming on insurance", [
      "Insurers ask for the police report, proof that you owned the things and proof of what they cost. Receipts, bank statements and photos all work. Most policies set a limit for each item, and that limit is often lower than the price of a laptop or a camera.",
      "A hire company's cover pays for the van and not for your belongings. The broken window may fall under your excess. Things left in plain sight, or in an unlocked vehicle, are commonly refused.",
    ], ["Police report and proof of purchase", "Hire cover does not include your bags"]),
    section("How to make a break-in less likely", [
      "Beach car parks, trailheads and city streets are where vans get hit, usually while people are swimming or walking. Leave nothing visible, not even a charging cable. Close the curtains before you arrive, not after you park, and take passports, cards and medicines with you in a small dry bag.",
      "Keep a second bank card and some cash away from your wallet. Give someone at home copies of your passport, licence, visa and policy. At night, a campground with other people around is safer than an empty car park, and the solo travel guide has more on choosing one.",
    ], ["Nothing in sight", "Second card in another place", "Copies with someone at home"]),
    { ...section("Choose a safer place to park with AussieCamps", [
      "When you need to stay put for a few days and wait for documents, a holiday park with a reception is easier than a roadside stop. AussieCamps shows parks and their facilities on a map, close to the city where your consulate is. AussieCamps is an iPhone app.",
    ], ["Look for a staffed park", "Stay near the consulate"]), cta: true },
  ],
  sources: [
    { label: "Home Affairs: you have a new passport", url: "https://immi.homeaffairs.gov.au/change-in-situation/passport-details" },
    { label: "Queensland Police: Policelink reporting", url: "https://www.police.qld.gov.au/policelink-reporting" },
    { label: "Australian Government: Triple Zero and other numbers", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" },
    { label: "Smartraveller: travel insurance", url: "https://www.smartraveller.gov.au/travel-essentials/travel-insurance" },
  ],
});
