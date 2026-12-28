import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Warrnambool, Port Fairy and Portland: uncovered free camping demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-warrnambool-port-fairy-portland-facts.md. */
export const faq = [
  ["Can you free camp in Warrnambool?", "No. The council's local law bans camping on public land without a permit. The closest free overnight stop for vans is Henty Park in Portland."],
  ["How much is a powered site in Port Fairy?", "$76 at peak times and $44 off-peak at the Gardens and Southcombe parks, from Moyne Shire's 2026-27 prices."],
  ["Which Port Fairy caravan park allows dogs?", "Southcombe. Check the conditions for peak dates when you book."],
  ["Where can you see whales while camping?", "Logans Beach in Warrnambool from June to September. Surfside Holiday Park is a short drive away."],
  ["Is Killarney Beach good for kids?", "Yes. A reef keeps the lagoon shallow and calm at most tides, and the camp opens straight onto it."],
] as const;

export default article({
  slug: "camping-warrnambool-port-fairy-portland",
  publishAt: "2027-02-08",
  title: "Camping in Warrnambool and Port Fairy 2027: Parks, Prices, Free Portland",
  description: "Camping in Warrnambool, Port Fairy and Portland: council park prices from $33, the free 48-hour stop in Portland, whale season and where you may not sleep.",
  category: "Camping guides",
  region: "Victoria",
  places: ["Warrnambool", "Port Fairy", "Killarney", "Portland", "Koroit", "Discovery Bay"],
  imageAlt: "The mouth of the Moyne River in Port Fairy, Victoria, between stone training walls",
  related: ["free-camping-near-geelong-great-ocean-road", "great-ocean-road-camping-guide", "free-camping-victoria", "melbourne-to-adelaide-coastal-route", "limestone-coast-camping-route-adelaide-mount-gambier", "whale-watching-marine-wildlife-camping-australia"],
  intro: "This is the end of the Great Ocean Road that fewer people reach, and its best camps are run by councils. Killarney Beach, between Warrnambool and Port Fairy, has unpowered sites from $33 beside a calm lagoon. In Port Fairy you can walk to the pubs. For a free night, keep driving to Portland, which gives self-contained vans 48 hours near the foreshore. Warrnambool itself does not allow sleeping on council land.",
  sections: [
    section("What the council parks cost", [
      "Public parks here publish their prices, so you can compare like with like. Gardens is beside Port Fairy's botanical gardens and the footbridge to town. Southcombe is on the other side of town and takes dogs. Killarney is the quiet one, with its own reef-sheltered beach for children.",
      "Peak means Christmas, Easter and the folk festival over the March long weekend, when Port Fairy grows several times over. Book that one a year ahead or avoid it.",
    ], ["Southcombe takes dogs", "Killarney for calm water", "Skip the folk festival weekend"], {
      caption: "Site prices per night from Moyne Shire and Warrnambool City Council pages read on 28 December 2026.",
      head: ["Park", "Powered, peak", "Powered, off-peak", "Unpowered"],
      rows: [
        ["Gardens and Southcombe, Port Fairy", "$76", "$44", "$37 to $66"],
        ["Killarney Beach", "$50", "$34", "$33 to $43"],
        ["Surfside, Warrnambool", "$87 a couple or family", "Ask", "Ask"],
      ],
    }),
    section("Portland's free 48 hours", [
      "Glenelg Shire lets self-contained vehicles stop for up to 48 hours at Henty Park, behind the cable tram depot. You do not book. It is a stroll from the harbour and the shops.",
      "A bit east, Sawpit picnic area in Mount Clay state forest is free too, with tables and fire pits, and suits tents. Bring your own water and check for a total fire ban before you light anything.",
    ], ["Henty Park: vans only", "Sawpit: tents and fire pits"]),
    section("Where you cannot sleep", [
      "Warrnambool's local law forbids camping in a tent, van or car on council land without a permit, and that includes the lookout car parks on the bay. Moyne Shire has the same rule outside its parks. Rangers do the rounds at the breakwater and at Logans Beach.",
      "Rest areas on the Princes Highway at Panmure, Tower Hill, Tyrendarra and Fitzroy River are for breaking a drive when you are tired, not for a beach weekend.",
    ], ["No sleeping at beach car parks", "Rest areas are for fatigue"]),
    section("Measuring the coast", [
      "The towns are close enough that one camp covers them all. Portland is the exception, over an hour away, and pairs with Cape Bridgewater or the Discovery Bay camps instead.",
    ], ["One base from Port Campbell to Port Fairy"], {
      caption: "From central Warrnambool by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Koroit", "About 17 km", "About 17 min"],
        ["Killarney", "About 20 km", "About 20 min"],
        ["Port Fairy", "About 28 km", "About 30 min"],
        ["Port Campbell", "About 63 km", "About 55 min"],
        ["Portland", "About 99 km", "About 1 h 25 min"],
        ["Swan Lake, Discovery Bay", "About 129 km", "About 2 h"],
        ["Melbourne, inland route", "About 256 km", "About 3 h 25 min"],
      ],
    }),
    section("Discovery Bay: dunes at the edge of the state", [
      "Swan Lake Campground has only five sites among huge dunes, and Parks Victoria charges about $16 to $18 depending on the season. You must book. Access is on gravel and sand tracks, and fishermen tow things down there that you should not.",
      "It lies on the Great South West Walk, so you may share the tap with someone who has been walking for two weeks.",
    ], ["Five sites, so book", "Gravel and sand access"]),
    section("Whales, emus and a volcano", [
      "Southern right whales calve close to shore at Logans Beach from June to September. The platform is free and a pair of binoculars is plenty. It is also cold, wet and windy, so book a powered site and run the heater.",
      "In the other seasons walk the rim at Tower Hill, a crater full of emus and koalas, or ride the rail trail from Warrnambool to Port Fairy. In Port Fairy, cross to Griffiths Island at dusk between October and April to see shearwaters return.",
    ], ["Whales: June to September", "Shearwaters: October to April"]),
    section("Emptying the tank", [
      "Warrnambool's dump point is at 120 Pertobe Road, usually open from 5.30am to 5.30pm. It stays open later at busy times, but do not count on arriving after dinner.",
    ], ["Pertobe Road, daytime"]),
    { ...section("Follow the wind along the Shipwreck Coast", [
      "A southerly makes Surfside miserable while Killarney's lagoon stays flat. AussieCamps shows you that before you choose, since every camp from Port Campbell to Portland has a forecast next to its facilities.",
      "If you are continuing to South Australia, add Portland and Nelson to the trip now. On iPhone.",
    ], ["Forecast before you pick", "Carry on to Nelson"]), cta: true },
  ],
  sources: [
    { label: "Moyne Shire Council: caravan parks", url: "https://www.moyne.vic.gov.au/" },
    { label: "Warrnambool City Council: Surfside Holiday Park", url: "https://surfsidepark.com.au/" },
    { label: "Glenelg Shire Council: RV friendly parking in Portland", url: "https://www.glenelg.vic.gov.au/" },
    { label: "Parks Victoria: Discovery Bay Coastal Park", url: "https://www.parks.vic.gov.au/places-to-see/parks/discovery-bay-coastal-park" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
