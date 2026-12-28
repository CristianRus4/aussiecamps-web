import { article, section } from "@/lib/can-i/helpers";

/** Drive guide Sydney to Tamworth, timed for the January festival (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/sydney-to-tamworth-drive-facts.md. */
export const faq = [
  ["How long is the drive from Sydney to Tamworth?", "About five hours for 407 kilometres by the Hunter Expressway, plus stops. Through central Newcastle it is about six and a half hours."],
  ["What is halfway between Sydney and Tamworth?", "Singleton. It is about two and a half hours from Sydney by the direct road, with shops, parks and fuel."],
  ["Is the road to Tamworth good for caravans?", "Yes. It is wide and sealed, with overtaking lanes. The only real climb is over the range north of Murrurundi."],
  ["When should I drive to the Tamworth festival?", "Midweek, or before six in the morning. The opening Friday and Saturday have the longest queues."],
  ["Can you do Sydney to Tamworth as a day trip?", "Not sensibly. It is ten hours of driving return. Stay at least one night, and two if there is music on."],
] as const;

export default article({
  slug: "sydney-to-tamworth-drive",
  publishAt: "2027-01-07",
  title: "Sydney to Tamworth Drive 2027: Hunter Route, Stops and Festival Tips",
  description: "Sydney to Tamworth by road: about 407 km direct or 471 km through Newcastle, town-by-town distances, good rest stops, camps on the way and festival traffic.",
  category: "Road trips",
  region: "New South Wales",
  places: ["Sydney", "Newcastle", "Singleton", "Muswellbrook", "Scone", "Murrurundi", "Tamworth"],
  imageAlt: "The New England Highway entering the village of Moonbi, north of Tamworth, under tall trees",
  related: ["free-camping-tamworth-armidale", "newcastle-hunter-barrington-tops-camping-loop", "free-camping-near-newcastle-hunter", "free-camping-new-south-wales", "brisbane-to-sydney-drive", "rest-areas-new-south-wales-highways"],
  intro: "Sydney to Tamworth is about 407 kilometres and five hours by the direct route, up the M1 and the Hunter Expressway, then along the New England Highway. Going into Newcastle first makes it 471 kilometres and six and a half. The road is easy, with coal trucks as the main annoyance. Leave early in January, when the Country Music Festival sends half the state the same way.",
  sections: [
    section("Two ways out of Sydney", [
      "Skip Newcastle unless you want the beach. The Hunter Expressway leaves the M1 before the city and rejoins the highway near Branxton, saving more than an hour. If you have a full day, the beach for breakfast and Scone for lunch is a nice way to do it.",
    ], ["Direct: about 5 hours", "Through Newcastle: about 6.5"], {
      caption: "Sydney to Tamworth through Newcastle, leg by leg. OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded, without stops.",
      head: ["Leg", "Distance", "Driving time"],
      rows: [
        ["Sydney to Newcastle", "About 171 km", "About 2 h 25 min"],
        ["Newcastle to Singleton", "About 86 km", "About 1 h 15 min"],
        ["Singleton to Muswellbrook", "About 49 km", "About 40 min"],
        ["Muswellbrook to Scone", "About 26 km", "About 25 min"],
        ["Scone to Murrurundi", "About 40 km", "About 35 min"],
        ["Murrurundi to Willow Tree", "About 36 km", "About 30 min"],
        ["Willow Tree to Tamworth", "About 64 km", "About 55 min"],
      ],
    }),
    section("Where to stop on the way", [
      "Townhead Park in Singleton comes at the right time for a first coffee, with toilets and room for a trailer. Aberdeen's Taylor Park and the rest area at Burning Mountain are next. That one has a walk to a coal seam that has been smouldering underground for thousands of years, about four kilometres return.",
      "Murrurundi is the prettiest, at the foot of the range, with a cafe or two and a bakery. After it, the road climbs over the Liverpool Range, and the plains open out on the other side.",
    ], ["Singleton for coffee", "Burning Mountain walk", "Murrurundi for lunch"]),
    section("Camping halfway", [
      "You can do this in a day, so a stop is a choice. Lake Glenbawn, near Scone, is the obvious one, with kangaroos on the lawns and boats on the water. Lake St Clair, north of Singleton, is similar and smaller.",
      "For free places, look at the back roads around the Barrington Tops and our Hunter guide. Rest areas along this highway are for a nap, not for a night, unless a sign says otherwise.",
    ], ["Lake Glenbawn near Scone", "Lake St Clair near Singleton"]),
    section("Driving in festival week", [
      "The Tamworth Country Music Festival runs from 15 to 24 January 2027. Expect the heaviest traffic north on the opening Friday and Saturday, and south on the last Sunday and Monday, when the campground has to be empty by midday.",
      "Leave Sydney by six, or go on a Wednesday. Fuel up in Scone or Muswellbrook, since queues form in Tamworth. Once there, park the van and walk or take the shuttle, because streets in the centre close and police do random breath tests, mornings included.",
    ], ["Go midweek or by 6am", "Breath tests in the morning too"]),
    section("Where to sleep in Tamworth", [
      "In a normal week you have caravan parks and several free river camps within an hour, at Bendemeer, Manilla and up at Sheba Dams. During the festival the council's Riverside Camping by the Peel charges $270 per vehicle for 14 to 24 January, or $100 for the final weekend, and you can buy at the gate by card.",
      "The Tamworth and Armidale guide lists each place with prices and facilities. If the city is full, Quirindi and Nundle are quieter and within an hour.",
    ], ["Free camps within an hour", "Festival sites are paid"]),
    section("Trucks, roos and fog", [
      "Between Singleton and Muswellbrook the mines change shift around six in the morning and six at night, and the road fills with utes in a hurry. Stay left and let them by. In winter, fog sits in the valley until nine.",
      "Kangaroos are thick from Murrurundi on after sunset. If you left work on a Friday at five, stop at Scone and finish in daylight.",
    ], ["Avoid mine shift changes", "Do not cross the range at night"]),
    section("Carrying on to Brisbane", [
      "Tamworth is not the end of the road. The New England Highway goes on through Armidale, Glen Innes and Tenterfield, high, cool and full of old towns, to the Granite Belt and Brisbane. It takes about as long as the coast road and has a fraction of the traffic.",
      "From Tamworth, count on another hour and a half to Armidale. Take a jumper, even in summer.",
    ], ["Armidale: 1 h 35 min more", "Cooler than the coast"]),
    { ...section("Time it around the traffic", [
      "Two things spoil this trip, festival queues and dusk on the range. In AussieCamps you can place a stop at Glenbawn or Scone and see the driving time from there, so you know when to turn off. Check the river camps around Tamworth before you go, because rain closes them.",
      "AussieCamps is available on iPhone.",
    ], ["Know when to turn off", "Look at river camps first"]), cta: true },
  ],
  sources: [
    { label: "Live Traffic NSW", url: "https://www.livetraffic.com/" },
    { label: "NSW National Parks: Burning Mountain Nature Reserve", url: "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/burning-mountain-nature-reserve" },
    { label: "Tamworth Regional Council: Riverside Camping", url: "https://entertainmentvenues.com.au/riverside-camping" },
    { label: "Tamworth Country Music Festival", url: "https://www.tcmf.com.au/" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
