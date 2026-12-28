import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Albury, Wodonga and Wagga Wagga: uncovered free camping demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/free-camping-albury-wodonga-wagga-facts.md. */
export const faq = [
  ["Where can you camp for free in Albury?", "The closest free stop is Ludlows Reserve at Ebden on Lake Hume, about 20 minutes away, for caravans and motorhomes for 24 hours."],
  ["How long can you stay at Wilks Park in Wagga?", "Up to 72 hours in a self-contained vehicle. It has drinking water and a dump point. Tents are not allowed."],
  ["Can I pitch a tent for free near Albury?", "Yes, in Victorian state forest, for example at Yackandandah Creek. There are few or no facilities, and fire restrictions apply."],
  ["Is there a dump point in Albury?", "Yes, a free one at the railway station. The showground has one as well."],
  ["What is halfway between Sydney and Melbourne?", "Roughly Tarcutta and Holbrook. Gundagai and Albury are the usual places to stay on either side."],
] as const;

export default article({
  slug: "free-camping-albury-wodonga-wagga",
  publishAt: "2027-02-02",
  title: "Free Camping in Albury, Wodonga and Wagga Wagga 2027: Hume Stops",
  description: "Free camping near Albury, Wodonga and Wagga Wagga: 24 hours by Lake Hume, 72 hours at Wilks Park, showgrounds from $22, tent options and free dump points.",
  category: "Camping guides",
  region: "New South Wales",
  places: ["Albury", "Wodonga", "Wagga Wagga", "Lake Hume", "Beechworth", "Gundagai", "Yackandandah"],
  imageAlt: "The steel arches of Bethanga Bridge over Lake Hume, near Wodonga",
  related: ["sydney-to-melbourne-drive", "free-camping-new-south-wales", "free-camping-victoria", "murray-river-camping-nsw-victoria", "victoria-high-country-camping", "dump-points-australia-guide"],
  intro: "Halfway between Sydney and Melbourne, two free stops do most of the work. Ludlows Reserve at Ebden puts your van beside Lake Hume for 24 hours. Wilks Park in Wagga Wagga lets self-contained vehicles rest for up to 72 hours by the Murrumbidgee, with drinking water and a dump point. Neither takes tents. For those, go up into the state forest near Yackandandah.",
  sections: [
    section("Which free stop fits your vehicle", [
      "The two councils have opposite priorities. Wodonga wants quick turnover at a pretty lake. Wagga wants you to stay, shop and use the clubs, so you get three days.",
      "In both, turn up early and keep your awning modest. There is no booking and no ranger to hold a spot.",
    ], ["Lake Hume: 24 hours", "Wilks Park: 72 hours", "No tents at either"], {
      caption: "Low-cost stops around Albury, Wodonga and Wagga Wagga, from council pages and showground brochures read on 28 December 2026.",
      head: ["Stop", "Price", "Limit", "Tents", "Dump point"],
      rows: [
        ["Ludlows Reserve, Ebden", "Free", "24 hours", "No, nor camper trailers", "No"],
        ["Wilks Park, Wagga Wagga", "Free", "72 hours", "No", "Yes"],
        ["Albury Showground", "$22, or $30 powered", "21 nights", "Ask", "Yes"],
        ["Wodonga Showground", "$30", "Ask", "No", "Ask"],
        ["Yackandandah Creek", "Free", "See forest rules", "Yes", "No"],
      ],
    }),
    section("Ludlows Reserve on Lake Hume", [
      "You park facing the water at Ebden, twenty minutes from Wodonga, with toilets, barbecues and a boat ramp. Pets may come. Water levels swing a lot, so by late summer the shore can be a long walk across dry mud.",
      "It is popular with locals during the day. If the reserve is packed with boat trailers on a hot Sunday, wait until six and half of it empties.",
    ], ["Toilets and barbecues", "Dry shoreline by March"]),
    section("Wilks Park, Wagga Wagga", [
      "The park is on Hampden Avenue, over the bridge from the city, among river red gums. Vehicles need to be self-contained. From here it is a short trip to Wagga's river beach, which has soft sand and a slow current in summer and is one of the best inland swims in the state.",
      "Uranquinty, to the south, has a rest area with barbecues, toilets and its own free dump point. It is louder, because of the trains, but useful when Wilks is full.",
    ], ["Swim at the river beach", "Uranquinty as a backup"]),
    section("Where tents can go", [
      "Yackandandah Creek has about ten free places in state forest, with nothing supplied. Take water, a trowel and a map, and check the fire rules. Victoria lets you camp in most state forests for up to 28 nights, as long as you are 20 metres from the water.",
      "In New South Wales, Woomargama National Park has the Samual Bollard campground, close to the freeway. Livingstone, south of Wagga, is for four-wheel drives and has no facilities.",
    ], ["20 m from any creek", "Samual Bollard: near the Hume"]),
    section("Paying for a hot shower", [
      "Albury Showground has unpowered sites at $22 and powered at $30 and stays open most of the year apart from events. Prices come from its 2025 brochure, so ring first. Wodonga's showground costs $30 and does not take tents.",
      "If you have time, Beechworth's Lake Sambell park is a prettier place to pay: a lake, a gold town and a very good bakery on foot. Gundagai's riverside park is handy for a night nearer Sydney.",
    ], ["Ring for current rates", "Beechworth for a rest day"]),
    section("Spacing out the Hume", [
      "From Sydney, Albury is a long day at more than six hours of driving. Gundagai at four and a half is kinder. From Melbourne, Albury is under four hours and Wagga about five and a half.",
    ], ["Sydney leavers: stop at Gundagai"], {
      caption: "From Albury by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Wodonga", "About 6 km", "About 9 min"],
        ["Ebden, Lake Hume", "About 22 km", "About 20 min"],
        ["Yackandandah", "About 35 km", "About 30 min"],
        ["Beechworth", "About 45 km", "About 40 min"],
        ["Holbrook", "About 61 km", "About 45 min"],
        ["Wagga Wagga", "About 128 km", "About 1 h 45 min"],
        ["Gundagai", "About 179 km", "About 2 h 5 min"],
        ["Melbourne", "About 314 km", "About 3 h 50 min"],
        ["Sydney", "About 552 km", "About 6 h 25 min"],
      ],
    }),
    section("Fruit rules and emptying the tanks", [
      "Free dump points are at Albury Railway Station, Wilks Park, Uranquinty and Tarcutta. Fill water at the same time.",
      "You are crossing a state line, and rules on carrying fruit, vegetables and plants apply in parts of both states. Eat the oranges before the bridge and read our biosecurity guide if you are heading towards Sunraysia or South Australia.",
    ], ["Four free dump points", "Check fruit rules at the border"]),
    { ...section("Decide at Goulburn or Seymour, not at midnight", [
      "Fatigue is what gets people on the Hume. When you stop for coffee, open AussieCamps and see the driving time to Ebden, Wilks Park and Gundagai from that spot, and check that the stop you pick takes your kind of vehicle. If it is after dark, choose the showground, where there is a caretaker and a light.",
      "It is an iPhone app.",
    ], ["Pick your stop at the coffee break", "After dark, pay for a site"]), cta: true },
  ],
  sources: [
    { label: "City of Wodonga: Ludlows Reserve", url: "https://www.wodonga.vic.gov.au/" },
    { label: "City of Wagga Wagga: Wilks Park RV stop", url: "https://wagga.nsw.gov.au/" },
    { label: "AlburyCity: dump points", url: "https://www.alburycity.nsw.gov.au/" },
    { label: "Victorian Government: camping in state forests", url: "https://www.vic.gov.au/camping-state-forests" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
