import { article, section } from "@/lib/can-i/helpers";

/** Emergency number searches had no guide; covers 000, 112, 106 and getting help without a signal. Facts and pages: docs/growth/seasonal/emergency-numbers-australia-facts.md. */
export const faq = [
  ["What is the emergency number in Australia?", "It is 000 for police, fire and ambulance. From a mobile you can also call 112, which reaches the same service. Both are free."],
  ["Does 911 or 999 work in Australia?", "Do not rely on either. Dial 000 from any phone or 112 from a mobile."],
  ["What is the 106 emergency number in Australia?", "It is a text emergency service for people who are deaf or have a hearing or speech impairment. It works only from a TTY device, not as a text message from a mobile."],
  ["Can I call 000 without a phone signal?", "Only if another network covers the area, because emergency calls can use any of them. With no coverage at all, you need a satellite phone or a personal locator beacon."],
  ["What is the non-emergency police number in Australia?", "It is 131 444. Use it to report a theft that is over, a minor crash or a noise problem."],
] as const;

export default article({
  slug: "emergency-numbers-australia",
  publishAt: "2027-03-13",
  title: "Emergency Numbers in Australia: 000, 112, 106 and 131 444",
  description: "Call 000 for police, fire or ambulance in Australia. When 112 and 106 work, who to call when it can wait, and how to get help from a campsite with no phone signal.",
  category: "Rules & safety",
  region: "Australia",
  places: ["Triple Zero", "No phone signal", "Beacons", "Emergency+ app"],
  imageAlt: "A yellow road sign for a Royal Flying Doctor Service emergency airstrip beside the highway on the Nullarbor",
  related: ["camping-without-phone-signal", "ambulance-cost-australia-visitors", "hospital-doctor-costs-visitors-australia", "is-camping-in-australia-dangerous", "campervan-breakdown-roadside-assistance-australia", "snakes-camping-australia"],
  intro: "The emergency number in Australia is 000, called Triple Zero, and it reaches police, fire and ambulance. The call is free from any mobile, landline or satellite phone. On a mobile you can also dial 112, which goes to the same place. You cannot text 000, and you cannot reach it where no network has coverage, so remote camps need a second plan. These numbers were checked on 26 December 2026.",
  sections: [
    section("Which number to call", [
      "Use 000 when someone is badly hurt or very sick, when there is a fire, or when a crime is happening. For everything else there is a number that will help you faster and keep the emergency line clear. Save the ones in the table before you leave the city.",
      "The number 911 is not the emergency number here, so do not count on it. Teach children who are travelling with you to dial 000.",
    ], ["Life or property in danger: 000", "Save the other numbers now"], {
      caption: "Emergency and help numbers in Australia, read 26 December 2026.",
      head: ["Number", "What it is for", "Works from"],
      rows: [
        ["000", "Police, fire, ambulance", "Any mobile, landline or satellite phone"],
        ["112", "The same emergency service", "Mobiles only"],
        ["106", "Text emergency relay for deaf, hard of hearing or speech impaired people", "TTY devices only"],
        ["132 500", "State Emergency Service, for storm and flood damage", "Most phones"],
        ["131 444", "Police when it is not urgent", "Most phones"],
        ["1800 022 222", "healthdirect nurses, day and night", "Most phones"],
        ["1800 333 000", "Crime Stoppers, to give information", "Most phones"],
        ["131 450", "Interpreter service", "Most phones"],
      ],
    }),
    section("What happens when you call 000", [
      "An operator asks which service you want: police, fire or ambulance. Say one word and stay on the line. You are then put through to that service in your state, and they ask where you are before anything else.",
      "Have the best address you can. The name of the campground, the site number, the road, the nearest crossroad and the last town you passed all help. Stay on the line until they tell you to hang up. If you do not speak English well, say the service you need and then your language, and they can bring in an interpreter.",
    ], ["Say police, fire or ambulance", "Give your location first"]),
    section("Finding your location to tell them", [
      "The free Emergency+ app, made by Australia's emergency services, uses your phone's GPS to show where you are, so you can read the position out during the call. Install it before you need it.",
      "No app? Open the map on your phone and hold your finger on the blue dot to see the coordinates. Rural properties often have a numbered sign at the gate, and long highways have distance markers with a letter and a number. Either one is enough to find you.",
    ], ["Install Emergency+", "Read out coordinates or a road marker"]),
    section("No signal: what works and what does not", [
      "An emergency call uses any mobile network it can find, not only the one you pay for. So try 000 even when your phone shows no service. If no network at all covers the spot, the call will fail, and 112 is no better.",
      "The best back-up is a personal locator beacon. You set it off when life is in danger, and it sends your position by satellite to the rescue centre in Canberra. Registration with the Australian Maritime Safety Authority is free, on 1800 406 406, and you can hire a beacon for one trip. Some newer phones can send an emergency message by satellite, but check that yours does it in Australia. A satellite phone can call 000 directly.",
    ], ["Try 000 on any network", "Beacon: only for danger to life", "Register the beacon, it is free"]),
    section("Fire, flood and storm warnings", [
      "Each state has its own warning app and website for bushfires, floods and storms. Get the one for the state you are in and change it when you cross the border. ABC local radio carries warnings as well, and works in many places where the phone does not.",
      "If an official message tells you to leave, go early, by the road they name, and never drive through flood water. For a tree on the caravan or a leaking roof after a storm, call the State Emergency Service on 132 500.",
    ], ["Change apps at the state border", "ABC radio for warnings", "Storm damage: 132 500"]),
    section("Before you go somewhere remote", [
      "Tell someone at home where you are going and what time to worry. Write down the campground name, the route and the number plate. Check in when you are back in range, so nobody starts a search for people who are simply late.",
      "Then look at how the camp communicates. Some national park campgrounds have an emergency phone or a ranger on site, and many have neither. The guide to camping without phone signal goes deeper into planning for that.",
    ], ["Leave a plan and a time", "Ask whether there is an emergency phone"]),
    { ...section("Keep camp details handy with AussieCamps", [
      "When you ring for help, the first question is where you are. AussieCamps keeps the name of each campground in your trip and shows it on the map, along with the distance to your next stop. It does not call for help or replace a beacon. AussieCamps is an iPhone app.",
    ], ["Know the camp's exact name", "See which town is closest"]), cta: true },
  ],
  sources: [
    { label: "Australian Government: Triple Zero and other numbers", url: "https://www.infrastructure.gov.au/media-communications/phone/triple-zero" },
    { label: "Emergency+ app", url: "https://www.emergencyplus.com.au/" },
    { label: "healthdirect: how healthdirect can help you", url: "https://www.healthdirect.gov.au/how-healthdirect-can-help-you" },
    { label: "AMSA: distress beacons", url: "https://beacons.amsa.gov.au/" },
  ],
});
