import { article, section } from "@/lib/can-i/helpers";

/** Ambulance price searches had no guide; lists the visitor fee in every state from each ambulance service. Facts and pages: docs/growth/seasonal/ambulance-cost-australia-visitors-facts.md. */
export const faq = [
  ["How much is an ambulance in Australia for tourists?", "From about $950 to $2,200 for an emergency trip by road, depending on the state. Queensland charges $1,559.57, Melbourne $1,477 and Perth $1,772. New South Wales, South Australia and the Northern Territory add a fee for each kilometre."],
  ["Is an ambulance free in Queensland?", "Only for Queensland residents. Visitors from other states and overseas are charged $1,559.57 for an emergency trip and $158.39 for treatment without transport."],
  ["Does Medicare cover ambulances for UK or New Zealand visitors?", "No. Reciprocal health agreements do not include ambulance services. You need travel insurance or you pay the bill."],
  ["Does travel insurance pay for an ambulance?", "Most policies with medical cover include ambulance transport, but read the limit and the rules for air evacuation. Keep the invoice and claim it back, or ask the insurer to pay it."],
  ["What happens if I cannot pay an ambulance bill?", "Contact the ambulance service named on the invoice before the due date and ask about paying in instalments. Unpaid health debts can count against you in a later visa application."],
] as const;

export default article({
  slug: "ambulance-cost-australia-visitors",
  publishAt: "2027-01-06",
  title: "Ambulance Cost in Australia for Visitors: Every State (2027)",
  description: "An emergency ambulance costs visitors from $948 plus $8.56 a km in NSW to $2,179 in regional Victoria. Fees for each state, helicopters, and who pays after a crash.",
  category: "Costs & budget",
  region: "Australia",
  places: ["Ambulance fees", "Helicopter rescue", "NSW", "Queensland", "Victoria"],
  imageAlt: "A white and green Queensland Ambulance Service Land Cruiser parked in the outback town of Dirranbandi",
  related: ["do-you-need-travel-insurance-australia", "hospital-doctor-costs-visitors-australia", "emergency-numbers-australia", "car-accident-australia-visitors", "camping-without-phone-signal", "travel-insurance-within-australia"],
  intro: "An ambulance is not free in most of Australia, and visitors pay more than locals in several states. An emergency trip costs an overseas visitor $1,559.57 in Queensland, $1,477 in Melbourne and $948 plus $8.56 a kilometre in New South Wales. No reciprocal health agreement covers it. Never let the price stop you calling 000. These fees were read on 26 December 2026 and most run until 30 June 2027.",
  sections: [
    section("Ambulance fees for visitors in each state", [
      "Ambulances are run by the states and territories, so the price changes at each border. Some charge one flat fee and others add a rate for every kilometre. The person who was carried gets the bill, even when a stranger made the call.",
      "Treatment at the roadside without a trip to hospital is charged as well in most places. It costs $158.39 in Queensland, $637 in Victoria, $279 in South Australia, $816 in the ACT and $250 in the Northern Territory.",
    ], ["You pay even if someone else called", "Treatment without transport can be charged"], {
      caption: "Emergency road ambulance fees for people who live outside each state, read 26 December 2026.",
      head: ["State or territory", "Emergency trip", "Per kilometre"],
      rows: [
        ["New South Wales", "$948", "$8.56"],
        ["Victoria, Melbourne", "$1,477", "Included"],
        ["Victoria, regional and rural", "$2,179", "Included"],
        ["Queensland", "$1,559.57", "Included"],
        ["South Australia", "$1,247", "$7.15"],
        ["Western Australia, Perth", "$1,772", "Included"],
        ["Western Australia, country", "$2,120", "Included for trips under 200 km"],
        ["ACT", "$1,180", "$15 outside the ACT"],
        ["Northern Territory", "$1,133", "$6.50 after the first 10 km"],
        ["Tasmania", "Overseas visitors are charged; ask Ambulance Tasmania", "Not published on its visitor page"],
      ],
    }),
    section("Why distance matters in the bush", [
      "In New South Wales the kilometres are counted from the ambulance station and back, not just from you to the hospital. A round trip of 200 kilometres adds $1,712 to the $948 fee, so one call from a national park camp can pass $2,600.",
      "South Australia and the Northern Territory work on distance too. A 150 kilometre trip in South Australia comes to about $2,320. If you are camping far from a town, those are the numbers to compare with the price of a policy.",
    ], ["NSW counts the return journey", "150 km in South Australia: about $2,320"]),
    section("Helicopters, planes and the Flying Doctor", [
      "Air transport is priced on another scale. Victoria's ambulance service lists $13,175 as the variable charge for a helicopter, with a separate fixed charge of $31,363 that some patients also face. A fixed-wing flight has a $2,619 variable charge and a $3,542 fixed one. Any road trips at each end are billed on top.",
      "The Royal Flying Doctor Service has said it does not charge a patient for an emergency evacuation, although it may bill an insurer. Moving between hospitals or going home by air is another matter, and that is where insurance with evacuation cover pays for itself.",
    ], ["Helicopter in Victoria: from $13,175", "Look for evacuation cover in your policy"]),
    section("Who pays after a road crash", [
      "It depends on where the crash happened. In Victoria the Transport Accident Commission pays reasonable treatment costs for people hurt in a transport accident in the state, whoever was at fault and wherever they live. South Australia does not charge for the first ambulance attendance at a motor vehicle accident, and the ACT does not charge people hurt in a crash on its roads.",
      "Elsewhere, a claim usually goes to the compulsory insurer of a vehicle in the crash. Keep the ambulance invoice, the police report number and the registration of every vehicle. The car accident guide goes through that process.",
    ], ["Victoria: the TAC pays for crash injuries", "Keep the invoice and police report number"]),
    section("Cover for Australians and for the Northern Territory", [
      "Australians are not automatically covered in other states either. Queensland residents are covered at home and should ask before relying on it interstate, while Western Australia ended its arrangement with other states on 1 January 2026. An ambulance membership or a health fund policy with ambulance cover fixes that. Medicare does not pay for ambulances.",
      "The Northern Territory sells something rare: holiday cover from St John for up to 21 days, at $35 for one person or $55 for a family. It covers ambulance transport within the Territory and is open to interstate and overseas visitors. For a trip to Kakadu or Uluru it is cheap peace of mind, though it is not travel insurance.",
    ], ["Medicare does not cover ambulances", "NT holiday cover: $35 single, $55 family"]),
    section("Should you drive yourself to hospital?", [
      "Not when it is serious. Call 000 for chest pain, trouble breathing, a snake bite, heavy bleeding, a head injury or a burn, and follow what the operator says. Paramedics start treatment where you are, and a passenger who collapses in a moving car cannot be helped.",
      "For something that can wait, call healthdirect on 1800 022 222 and speak to a nurse. If the nurse says a car is fine, get someone else to drive.",
    ], ["Serious: call 000 and wait", "Not sure: 1800 022 222"]),
    { ...section("Check how remote a camp is in AussieCamps", [
      "Look at the distance before you book the prettiest camp on the map. AussieCamps puts campgrounds, rest areas and holiday parks on one map and shows the drive time between the stops you save. AussieCamps is an iPhone app.",
    ], ["Compare a remote camp with one near town", "See each leg before you leave"]), cta: true },
  ],
  sources: [
    { label: "NSW Ambulance: accounts and fees", url: "https://www.ambulance.nsw.gov.au/our-services/accounts-and-fees" },
    { label: "Victorian Department of Health: ambulance fees", url: "https://www.health.vic.gov.au/patient-care/ambulance-fees" },
    { label: "Queensland Government: ambulance fees for visitors", url: "https://www.qld.gov.au/emergency/emergencies-services/qld-visitors-qas" },
    { label: "SA Ambulance Service: fees and charges", url: "https://saambulance.sa.gov.au/what-we-do/fees-and-charges/" },
    { label: "St John WA: ambulance fees", url: "https://www.stjohnwa.com.au/ambulance-and-health-services/metro-ambulance-service/metro-ambulance-fees" },
    { label: "ACT Emergency Services Agency: ambulance fees and charges", url: "https://esa.act.gov.au/about-esa-emergency-services/ambulance/fees-and-charges" },
    { label: "St John NT: ambulance transport cover", url: "https://www.stjohnnt.org.au/ambulance-services/emergency-ambulance-transport-cover" },
    { label: "Tasmanian Department of Health: ambulance costs for visitors", url: "https://www.health.tas.gov.au/hospitals/ambulance/ambulance-costs/ambulance-costs-if-you-are-visiting-tasmania" },
    { label: "TAC Victoria: eligibility for benefits", url: "https://www.tac.vic.gov.au/clients/how-we-can-help/treatments-and-services/policies/other/eligibility-for-benefits" },
  ],
});
