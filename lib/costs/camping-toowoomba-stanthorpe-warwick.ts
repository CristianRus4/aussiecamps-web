import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Toowoomba, Warwick and Stanthorpe: uncovered demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/camping-toowoomba-stanthorpe-warwick-facts.md. */
export const faq = [
  ["Can you free camp in Toowoomba?", "Not legally in the city as far as we could confirm. The nearest council free stop we found is Allora, about 50 minutes south, for 24 hours."],
  ["How much is it to stay at Toowoomba Showgrounds?", "$40 a night for two adults, or $45 with two children. No bookings are taken."],
  ["Can I stay in a tent at Toowoomba Showgrounds?", "No. Ground tents and swags are not accepted. Rooftop tents may stay one night."],
  ["Is there free camping in Stanthorpe?", "The closest is Jim Mitchell Park at Dalveen, on the highway to the north, with a 24-hour limit."],
  ["Does Girraween have powered sites?", "No. It has showers and toilets but no power, and generators are not allowed. Book on the Queensland Parks site."],
] as const;

export default article({
  slug: "camping-toowoomba-stanthorpe-warwick",
  publishAt: "2027-02-03",
  title: "Camping in Toowoomba, Warwick and Stanthorpe 2027: Granite Belt Sites",
  description: "Camping in Toowoomba, Warwick and Stanthorpe: 24-hour free stops, 72 hours at Leyburn, showgrounds at $40, Girraween at $7.75 and how cold winter nights get.",
  category: "Camping guides",
  region: "Queensland",
  places: ["Toowoomba", "Warwick", "Stanthorpe", "Leyburn", "Allora", "Girraween National Park", "Leslie Dam"],
  imageAlt: "A granite hill rising above bushland in Girraween National Park, near Stanthorpe, Queensland",
  related: ["free-camping-near-brisbane", "free-camping-queensland", "melbourne-to-brisbane-drive", "wine-regions-campervan-australia", "dump-points-australia-guide", "brisbane-to-sydney-drive"],
  intro: "Climb the range from Brisbane and the air drops ten degrees. The Southern Downs council gives travellers three free stops, at Allora, Dalveen and Leyburn, from 24 to 72 hours. Toowoomba charges, with the showgrounds at $40 for two adults. If you have just one night, make it Girraween National Park, where you camp among granite boulders for $7.75 a person.",
  sections: [
    section("Free stops on the Southern Downs", [
      "Dalrymple Creek Park in Allora and Jim Mitchell Park in Dalveen are roadside greens where you may stay for 24 hours. Leyburn's sports ground gives you 72, in a village that is silent all year except for its historic car sprints in August.",
      "They are for travellers, so do not set up as if you were on holiday. Buy something in town. That is the deal that keeps them open.",
    ], ["Allora and Dalveen: 24 hours", "Leyburn: 72 hours"], {
      caption: "Budget stays from Toowoomba to the border, from council, showground and Queensland Parks pages read on 28 December 2026.",
      head: ["Place", "Price", "Limit", "Book"],
      rows: [
        ["Dalrymple Creek Park, Allora", "Free", "24 hours", "No"],
        ["Jim Mitchell Park, Dalveen", "Free", "24 hours", "No"],
        ["Leyburn Sports Grounds", "Check sign", "72 hours", "No"],
        ["Toowoomba Showgrounds", "$40 for two adults", "7 nights", "No"],
        ["Washpool Reserve, Leslie Dam", "Ask by phone", "7 nights", "Yes"],
        ["Girraween National Park", "$7.75 a person", "Check booking page", "Yes"],
      ],
    }),
    section("Toowoomba Showgrounds", [
      "It is $40 for two adults and $45 with two children, with $15 for another adult. You cannot book, and check-in starts after 11am. Caravans may stay a week, camper trailers three nights and rooftop tents one. Ground tents, swags and people sleeping in cars are turned away.",
      "Pets are fine. Guests use the dump point free, and passing travellers pay $5.",
    ], ["From 11am, no booking", "No swags or ground tents", "Rooftop tents: one night"]),
    section("Leslie Dam near Warwick", [
      "Washpool Reserve has 34 powered and 46 unpowered sites with showers and a dump point, on granite banks above the water. You ring the caretaker to book. No dogs. It is for fishing, skiing and sunset photographs, in that order.",
      "The council also runs a camping area at Connolly Dam. At Storm King Dam, near Stanthorpe, you may picnic but not stay.",
    ], ["80 sites, no dogs", "Not at Storm King Dam"]),
    section("Girraween and the granite", [
      "There are three campgrounds near the start of the walks, all with toilets and showers. Terrawambella has the open sites for large caravans and motorhomes, Castle Rock takes tents and small vans, and Kambuwal is tucked among the boulders. Campfires, generators and dogs are not allowed. The Pyramid is a steep scramble up bare rock with a view of balancing boulders. Do it before nine in summer, and never when the granite is wet.",
      "Sundown, to the west, is hotter and wilder, with a river camp called Broadwater that ordinary cars can reach. Both must be booked online.",
    ], ["Large vans: Terrawambella", "Pyramid before 9am"]),
    section("Just how far apart", [
      "The road from Toowoomba to Stanthorpe is an easy two hours along the New England Highway. Brisbane is closer to Warwick through Cunninghams Gap.",
    ], ["Loop back through the Gap"], {
      caption: "From central Toowoomba by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Crows Nest", "About 43 km", "About 40 min"],
        ["Allora", "About 58 km", "About 50 min"],
        ["Leyburn", "About 67 km", "About 1 h"],
        ["Warwick", "About 83 km", "About 1 h 10 min"],
        ["Leslie Dam", "About 90 km", "About 1 h 20 min"],
        ["Brisbane", "About 125 km", "About 1 h 45 min"],
        ["Stanthorpe", "About 142 km", "About 2 h"],
        ["Girraween", "About 169 km", "About 2 h 20 min"],
      ],
    }),
    section("The coldest camping in Queensland", [
      "Stanthorpe regularly has the lowest temperatures in the state, and water pipes freeze in July. That is part of the charm: wood fires, red wine, and people driving up in the hope of snow that seldom comes. Bring a sleeping bag rated below zero.",
      "Summer is the smart season for coast people, with warm days and nights you can sleep through. Storms bring hail, so park under a roof if you can find one.",
    ], ["Sub-zero bag in July", "Summer nights are cool"]),
    section("Wine, apples and flowers", [
      "The Granite Belt has dozens of small wineries, many growing grapes you have not heard of. Pick apples from February to May. In September, Toowoomba's Carnival of Flowers fills the parks, the streets and every caravan site.",
      "Dump points are at Morgan Park and Australiana Park in Warwick, and in Allora, Leyburn, Dalveen and Stanthorpe.",
    ], ["Apples: February to May", "Book early for the Carnival"]),
    { ...section("Use temperature as your filter", [
      "Between Toowoomba and Wallangarra the difference from one valley to the next can be five degrees. AussieCamps shows the overnight low for each stop, so in winter you can pick Allora over Stanthorpe, and in January the opposite. Add Girraween and check what your vehicle needs.",
      "The app is on iPhone. Park permits come from Queensland Parks.",
    ], ["Compare overnight lows", "Book Girraween separately"]), cta: true },
  ],
  sources: [
    { label: "Southern Downs Regional Council: camping and RV stops", url: "https://www.sdrc.qld.gov.au/" },
    { label: "Toowoomba Showgrounds: campgrounds", url: "https://www.toowoombashow.com.au/campgrounds/" },
    { label: "Queensland Parks: Girraween camping", url: "https://parks.qld.gov.au/parks/girraween" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
