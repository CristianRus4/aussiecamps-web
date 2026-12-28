import { article, section } from "@/lib/can-i/helpers";

/** Town guide for Dubbo, Mudgee, Bathurst and Orange: uncovered free camping demand (Google Trends, 28 Dec 2026). Facts and pages: docs/growth/seasonal/free-camping-dubbo-mudgee-bathurst-facts.md. */
export const faq = [
  ["Where can you camp free near Dubbo?", "Terramungamine Reserve on the Macquarie River, north of the city, has toilets and lots of room. Ponto Falls is about 55 minutes away, near Wellington."],
  ["Is Chifley Dam camping free?", "Yes, for up to four nights at the primitive camping area. No bookings, pets or fires."],
  ["Is there free camping in Mudgee?", "We could not confirm a free site in town. Mudgee Showground and Cudgegong Waters are the budget options."],
  ["Can I take my dog to a free camp near Bathurst?", "Yes, to Flat Rock at O'Connell on a lead, or to Macquarie Woods. Chifley Dam does not allow pets."],
  ["Which free camp here has drinking water?", "Chifley Dam. Carry your own to the river reserves and the forest."],
] as const;

export default article({
  slug: "free-camping-dubbo-mudgee-bathurst",
  publishAt: "2027-01-31",
  title: "Free Camping in Dubbo, Mudgee and Bathurst 2027: Central West Stops",
  description: "Free camping near Dubbo, Mudgee, Bathurst and Orange: river reserves, four nights at Chifley Dam, Macquarie Woods, Hill End and the free dump points between them.",
  category: "Camping guides",
  region: "New South Wales",
  places: ["Dubbo", "Mudgee", "Bathurst", "Orange", "Wellington", "Hill End", "Parkes"],
  imageAlt: "The old iron railway bridge over the Macquarie River in Dubbo, New South Wales, among river trees",
  related: ["sydney-to-dubbo-drive", "free-camping-new-south-wales", "free-camping-broken-hill", "dump-points-australia-guide", "can-i-camp-in-a-state-forest-in-australia", "sydney-to-perth-drive"],
  intro: "The Macquarie River gives the Central West its best free camps. Near Dubbo, park under the gums at Terramungamine Reserve. Near Wellington, Ponto Falls has a small beach, toilets and even a dump point. Closer to Sydney, Chifley Dam outside Bathurst is free for up to four nights, with tap water. Mudgee is the exception, where you will probably pay.",
  sections: [
    section("Best free stops by town", [
      "All five below are first come, first served. Read the pets column if you travel with a dog, because the best-equipped one says no.",
    ], ["River camps at Dubbo and Wellington", "Dam at Bathurst"], {
      caption: "Free camps in the Central West, from council and visitor information read on 28 December 2026.",
      head: ["Camp", "Near", "Toilets", "Drinking water", "Pets"],
      rows: [
        ["Terramungamine Reserve", "Dubbo", "Yes", "Bring it", "Check sign"],
        ["Ponto Falls", "Wellington", "Yes", "Bring it", "Check sign"],
        ["Chifley Dam", "Bathurst", "Daytime only", "Yes", "No"],
        ["Flat Rock, O'Connell", "Bathurst", "Drop toilets", "No", "On a lead"],
        ["Macquarie Woods", "Orange and Bathurst", "Pit toilets", "No", "Yes"],
      ],
    }),
    section("Dubbo and Wellington: camping on the Macquarie", [
      "Terramungamine is north of Dubbo, a wide bend of river with grinding grooves left by the Tubba-Gah people at one end. Look, do not touch or camp on them. The ground is soft after rain and red gums drop limbs without warning, so set up away from the trunks.",
      "Ponto Falls is not much of a waterfall, but it is a good swim when the river is low. It suits people doing the zoo who do not want to pay for a site in town for three nights.",
    ], ["Do not camp under red gums", "Ponto Falls: swim at low water"]),
    section("Bathurst: dam, river and forest", [
      "At Chifley Dam the primitive camping area is free for four nights. The gates and toilets keep daytime hours, so arrive before evening. No pets, no fires. O'Connell's Flat Rock is the choice with a dog, on the Fish River.",
      "Macquarie Woods is halfway to Orange in pine and native forest, cooler in summer and frosty by April. For a proper adventure, the Bridle Track strings thirteen camps along the river towards Hill End and needs a four-wheel drive.",
    ], ["Chifley: four nights, no dogs", "Bridle Track: 4WD"]),
    section("Mudgee and the wineries", [
      "Wine towns rarely give sites away. Cudgegong Waters Park, on Lake Windamere, is the pleasant paid choice near Mudgee. The last prices we saw were from 2020, at $23 unpowered and $32 powered, so expect more, and bring drinking water.",
      "Mudgee Showground takes travellers without bookings when no event is on. From either you can ride to a few cellar doors on back roads.",
    ], ["Expect to pay in Mudgee", "Take water to Cudgegong"]),
    section("Hill End and the gold country", [
      "Hill End is a gold town that emptied out and stayed standing. National Parks runs two campgrounds there, Village and Glendora, both with showers, which feels luxurious after a week by the river. The sealed way in is from Mudgee or Bathurst via Sofala.",
      "Turon National Park, close by, has quiet riverside camps for people with a 4WD or a sturdy car in dry weather.",
    ], ["Showers at Hill End", "Come by the Sofala road"]),
    section("Distances between the towns", [
      "Dubbo and Bathurst are nearly three hours apart. Most people make a triangle of it with Mudgee over three or four nights.",
    ], ["Allow three nights for the loop"], {
      caption: "From central Dubbo by car without stops, from OSRM routing on OpenStreetMap data computed on 28 December 2026, rounded.",
      head: ["Place", "Distance", "Driving time"],
      rows: [
        ["Ponto Falls", "About 45 km", "About 55 min"],
        ["Wellington", "About 51 km", "About 45 min"],
        ["Parkes", "About 119 km", "About 1 h 30 min"],
        ["Mudgee", "About 127 km", "About 1 h 55 min"],
        ["Orange", "About 150 km", "About 2 h"],
        ["Hill End", "About 190 km", "About 2 h 45 min"],
        ["Bathurst", "About 205 km", "About 2 h 45 min"],
        ["Sydney", "About 408 km", "About 6 h"],
      ],
    }),
    section("Zoo, telescope and timing", [
      "Buy the two-day pass at Taronga Western Plains Zoo and go at opening time, when the animals move. The radio telescope outside Parkes is free to visit and has a good cafe.",
      "Spring and autumn are the seasons to come. January reaches 40 degrees on the plains, and Bathurst's race week in October takes every bed for 100 kilometres. Dump points are in Dubbo, Wellington, Narromine, Mudgee, Gulgong and at Bathurst Showground.",
    ], ["Zoo at opening time", "Avoid race week in October"]),
    { ...section("Follow the river west in AussieCamps", [
      "River camps go under quickly, so check rainfall upstream before you settle in. AussieCamps gives the forecast at each reserve, with dump points in Dubbo, Wellington and Gulgong close by. Put a Hill End night in the middle for the showers.",
      "Offered on iPhone only.",
    ], ["Rain upstream matters", "Hill End for showers"]), cta: true },
  ],
  sources: [
    { label: "Bathurst Region: camping", url: "https://www.visitbathurst.com.au/" },
    { label: "Dubbo Regional Council: visitor information", url: "https://www.dubbo.nsw.gov.au/" },
    { label: "NSW National Parks: Hill End campgrounds", url: "https://www.nationalparks.nsw.gov.au/visit-a-park/parks/hill-end-historic-site" },
    { label: "Forestry Corporation: Macquarie Woods", url: "https://www.forestrycorporation.com.au/visit/forests/macquarie-woods" },
    { label: "OSRM routing on OpenStreetMap data (computed 28 December 2026)", url: "https://project-osrm.org/" },
  ],
});
