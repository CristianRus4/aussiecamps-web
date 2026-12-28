import { allArticles, isScheduled } from "@/lib/site";
import { currentGuide } from "@/lib/merged-guides";
import { isPickedLink, pickedSpan } from "@/lib/picked-links";
import { isHiddenTranslation } from "@/lib/hidden-translations";
import type { LocaleCode } from "@/lib/locales";
import { localizedHref } from "@/lib/routes";

/**
 * Contextual links inside a guide's own prose.
 *
 * The site had none. Seventy guides covering overlapping subjects were connected only by a
 * three-card "Related guides" strip under the article, which gives Google almost nothing: no anchor
 * text, no sense of which guide is authoritative on a topic, and no path from a paragraph about
 * fire bans to the guide that explains them.
 *
 * Rather than rewriting seventy articles to insert links by hand, the phrases below are the ones
 * already being written naturally in the prose. Where one appears, its first occurrence in the
 * article becomes a link to the guide that covers that subject properly. The anchor text is
 * therefore the writer's own wording in its own sentence, which is what makes it worth anything.
 *
 * Rules the implementation enforces: never link a guide to itself, never link the same target twice
 * in one article, at most one link per paragraph, and a budget per article, so a guide reads as
 * prose and not as a link farm.
 */
type LinkTarget = { pattern: RegExp; slug: string };

const targets: LinkTarget[] = [
  // Cooloola and Teewah Beach guide (22 Dec 2026): distinctive phrases the guide's own prose uses, so no other guide's links change.
  { pattern: /\bCooloola and Teewah Beach camping guide\b/i, slug: "cooloola-teewah-beach-camping" },
  { pattern: /\bK'gari camping permits guide\b/i, slug: "kgari-fraser-island-camping-permits" },
  { pattern: /\bbeach driving rules guide\b/i, slug: "can-i-drive-on-the-beach-in-australia" },
  { pattern: /\bnational park campsites that sell out in summer guide\b/i, slug: "national-park-campsites-sell-out-summer-australia" },
  // Yamba and Bribie Island guides (Jan 2027): distinctive phrases their own prose uses.
  { pattern: /\bfree camping on the Mid North Coast\b/i, slug: "free-camping-mid-north-coast-nsw" },
  { pattern: /\bbeach camping rules guide\b/i, slug: "can-i-camp-on-the-beach-in-australia" },
  { pattern: /\bBrisbane to Coffs Harbour drive\b/i, slug: "brisbane-to-coffs-harbour-drive" },
  { pattern: /\bMoreton and Stradbroke guide\b/i, slug: "moreton-island-north-stradbroke-island-camping" },
  { pattern: /\bCooloola guide\b/i, slug: "cooloola-teewah-beach-camping" },
  // South West Rocks and Forster guides (Jan 2027).
  { pattern: /\bfree camping on the NSW Mid North Coast\b/i, slug: "free-camping-mid-north-coast-nsw" },
  { pattern: /\bfree camping guide for the Mid North Coast\b/i, slug: "free-camping-mid-north-coast-nsw" },
  { pattern: /\bNewcastle and Hunter free camping guide\b/i, slug: "free-camping-near-newcastle-hunter" },
  { pattern: /\bBIG4, Discovery and NRMA comparison\b/i, slug: "big4-vs-discovery-parks-vs-nrma" },
  // Hot springs and Great Ocean Road caravan park guides (Jan 2027).
  { pattern: /\bOodnadatta Track camping guide\b/i, slug: "oodnadatta-track-camping-guide" },
  { pattern: /\bwhether camping in Australia is dangerous\b/i, slug: "is-camping-in-australia-dangerous" },
  { pattern: /\bGreat Ocean Walk camping guide\b/i, slug: "great-ocean-walk-camping-2026-27" },
  { pattern: /\bfree camping guide for Geelong and the Great Ocean Road\b/i, slug: "free-camping-near-geelong-great-ocean-road" },
  // South coast guides (Jan 2027).
  { pattern: /\bSydney to the Sapphire Coast camping guide\b/i, slug: "sydney-south-coast-camping" },
  { pattern: /\bfree camping near Batemans Bay\b/i, slug: "free-camping-batemans-bay" },
  { pattern: /\bnational park campsites sell out\b/i, slug: "national-park-campsites-sell-out-summer-australia" },
  { pattern: /\bSydney to Melbourne drive\b/i, slug: "sydney-to-melbourne-drive" },
  { pattern: /\bfree camping in New South Wales\b/i, slug: "free-camping-new-south-wales" },
  { pattern: /\bfree camping in Jervis Bay\b/i, slug: "free-camping-jervis-bay" },
  { pattern: /\bcamping in Narooma, Merimbula and Eden\b/i, slug: "camping-narooma-merimbula-eden" },
  // Murray River and Yorke Peninsula guides (Jan 2027).
  { pattern: /\bfree camping guide for Echuca\b/i, slug: "free-camping-echuca" },
  { pattern: /\bRiverland camping guide\b/i, slug: "riverland-murray-river-camping-south-australia" },
  { pattern: /\bSouth Australian free camping guide\b/i, slug: "free-camping-south-australia" },
  // Sydney to Jervis Bay and Melbourne to Bright drives (Jan 2027).
  { pattern: /\bcamping in Kiama and Wollongong\b/i, slug: "camping-kiama-wollongong" },
  { pattern: /\bfree camping at Jervis Bay\b/i, slug: "free-camping-jervis-bay" },
  // Albany to Esperance and Hobart to Cradle Mountain drives (Jan 2027).
  { pattern: /\bPerth to Esperance drive\b/i, slug: "perth-to-esperance-drive" },
  { pattern: /\bEsperance camping guide\b/i, slug: "esperance-camping-guide" },
  { pattern: /\bLaunceston to Cradle Mountain drive\b/i, slug: "launceston-to-cradle-mountain-drive" },
  { pattern: /\bwest coast road trip through Strahan and Cradle Mountain\b/i, slug: "tasmania-west-coast-road-trip-strahan-cradle-mountain" },
  // Snakes and swag camping guides (Jan 2027).
  { pattern: /\bcamping without phone signal\b/i, slug: "camping-without-phone-signal" },
  { pattern: /\bsnakes and camping guide\b/i, slug: "snakes-camping-australia" },
  // Town, rest area and drive guides (Jan and Feb 2027): phrases only their own prose uses.
  { pattern: /\bguide to camping on the Nullarbor\b/i, slug: "nullarbor-crossing-camping-guide" },
  { pattern: /\bTamworth and Armidale guide\b/i, slug: "free-camping-tamworth-armidale" },
  { pattern: /\bwhole Stuart Highway list\b/i, slug: "rest-areas-stuart-highway" },
  { pattern: /\bOvernight stays at rest areas in each state\b/i, slug: "can-i-stay-overnight-at-a-rest-area-in-australia" },
  // Insurance, accident and medical cost guides (Feb and Mar 2027): phrases only their own prose uses.
  { pattern: /\bhospital and doctor costs guide\b/i, slug: "hospital-doctor-costs-visitors-australia" },
  { pattern: /\bambulance costs guide\b/i, slug: "ambulance-cost-australia-visitors" },
  { pattern: /\bcar accident guide\b/i, slug: "car-accident-australia-visitors" },
  { pattern: /\bcaravan and motorhome insurance guide\b/i, slug: "caravan-motorhome-insurance-australia" },
  { pattern: /\bmedicines and pharmacy guide\b/i, slug: "bringing-medicines-australia-pharmacy" },
  { pattern: /\btravel insurance for Australia guide\b/i, slug: "do-you-need-travel-insurance-australia" },
  { pattern: /\blost passport and theft guide\b/i, slug: "lost-stolen-passport-theft-camping-australia" },
  { pattern: /\btowing rules guide\b/i, slug: "towing-caravan-australia-road-rules" },
  { pattern: /\bworking holiday guide to buying a campervan\b/i, slug: "buying-a-campervan-australia-working-holiday" },
  { pattern: /\btyre changing guide\b/i, slug: "how-to-change-a-tyre-campervan-australia" },
  { pattern: /\bsolo travel guide\b/i, slug: "solo-campervan-travel-australia" },
  { pattern: /\bhitting a kangaroo guide\b/i, slug: "hit-a-kangaroo-what-to-do-australia" },
  // Electric car road trip guide (Feb 2027).
  { pattern: /\bOur fuel cost guide\b/i, slug: "australia-road-trip-fuel-cost-2026" },
  // One trip and without a car guides (Feb 2027).
  { pattern: /\bAustralia or New Zealand first by campervan\b/i, slug: "australia-or-new-zealand-campervan-first" },
  { pattern: /\bone week campervan itinerary from Sydney to Byron Bay\b/i, slug: "one-week-campervan-itinerary-sydney-byron-bay" },
  { pattern: /\btwo week campervan itinerary from Sydney to Brisbane\b/i, slug: "two-week-campervan-itinerary-sydney-brisbane" },
  { pattern: /\bEaster long weekend camping guide\b/i, slug: "easter-long-weekend-camping-australia-2027" },
  { pattern: /\bAustralia biosecurity guide\b/i, slug: "australia-biosecurity-camping-gear" },
  { pattern: /\bpublic transport costs guide\b/i, slug: "public-transport-costs-australia-2026" },
  { pattern: /\bbus and train costs guide\b/i, slug: "bus-train-costs-australia-2026" },
  { pattern: /\bdomestic flight costs guide\b/i, slug: "domestic-flight-costs-australia-2026" },
  { pattern: /\bcar hire guide\b/i, slug: "car-hire-australia" },
  // Rooftop tent and four week itinerary guides (Feb 2027).
  { pattern: /\bswag camping guide\b/i, slug: "swag-camping-australia" },
  { pattern: /\bpowered vs unpowered sites guide\b/i, slug: "powered-vs-unpowered-sites-australia" },
  { pattern: /\bcar hire in Australia guide\b/i, slug: "car-hire-australia" },
  { pattern: /(?<!with a tent, )\bovernight stays at rest areas\b/i, slug: "can-i-stay-overnight-at-a-rest-area-in-australia" },
  { pattern: /\bpetrol and diesel prices guide\b/i, slug: "petrol-diesel-prices-australia-2026" },
  { pattern: /\bSydney to Cairns road trip\b/i, slug: "east-coast-road-trip-sydney-cairns" },
  { pattern: /\b3 week campervan itinerary\b/i, slug: "australia-three-week-campervan-route" },
  // Perth to Kalgoorlie and Airlie Beach to Cairns drives (Jan and Feb 2027).
  { pattern: /\blong distance driving tips\b/i, slug: "long-distance-driving-tips-australia" },
  { pattern: /\brest areas in Western Australia and South Australia guide\b/i, slug: "rest-areas-western-australia-south-australia" },
  // Phone coverage and March and April guides (Jan 2027).
  { pattern: /\bEaster camping guide\b/i, slug: "easter-long-weekend-camping-australia-2027" },
  { pattern: /\bpublic holidays and school holidays guides\b/i, slug: "public-holidays-australia-2027" },
  // Pet friendly accommodation and car hire guides (Jan 2027).
  { pattern: /\bfarm stays guide\b/i, slug: "farm-stays-australia" },
  { pattern: /\bcampervan versus car and tent guide\b/i, slug: "campervan-vs-car-and-tent-australia" },
  { pattern: /\bcampervan hire insurance and excess guide\b/i, slug: "campervan-hire-insurance-excess-australia" },
  { pattern: /\b4WD hire basics guide\b/i, slug: "4wd-basics-hire-vehicles-australia" },
  { pattern: /\bfree camping with a tent guide\b/i, slug: "free-camping-with-a-tent-australia" },
  { pattern: /\bdriving in Australia with an overseas licence\b/i, slug: "driving-in-australia-overseas-licence" },
  // East Gippsland guide (Jan 2027).
  { pattern: /\bMelbourne to Lakes Entrance drive guide\b/i, slug: "melbourne-to-lakes-entrance-gippsland-drive" },
  // Cost answers added to the travel cost guides (Dec 2026).
  { pattern: /\bworking holiday road trip budget guide\b/i, slug: "working-holiday-road-trip-budget-australia-2026" },
  { pattern: /\btwo week budget guide\b/i, slug: "two-week-australia-trip-cost" },
  // App comparison guides: a distinctive phrase, first, so a paragraph that also names a dump point or a state still links the comparison.
  { pattern: /\broad trip (?:planner |planning )?apps?\b|\btrip (?:planner|planning) apps?\b|\broute planner apps?\b/i, slug: "best-road-trip-planner-apps-australia" },
  { pattern: /\bbest free camping apps?\b/i, slug: "best-free-camping-apps-australia" },
  { pattern: /\bbest camping apps?\b|\bcomparison of camping apps\b/i, slug: "best-camping-app-australia" },
  // WikiCamps switcher guides with distinctive phrases: first, so "free camps" or "no signal" in the same paragraph does not take the link.
  { pattern: /\bfree camps missing from WikiCamps\b/i, slug: "free-camps-missing-wikicamps" },
  { pattern: /\bwhether WikiCamps works offline\b/i, slug: "does-wikicamps-work-offline" },
  { pattern: /\bWikiCamps trip planner\b/, slug: "wikicamps-trip-planner-alternative" },
  { pattern: /\bmove your trip over\b|\bmoving from WikiCamps\b/i, slug: "moving-from-wikicamps" },
  { pattern: /\bshare the trip with your partner\b/i, slug: "share-camping-trip-aussiecamps" },
  // Seasonal guides first: their anchor phrases are specific, so they win a paragraph over the broader topics below.
  { pattern: /\bcamping over Christmas\b/i, slug: "christmas-summer-camping-australia-2026-27" },
  { pattern: /\bwet season camping\b/i, slug: "wet-season-camping-top-end-northern-wa" },
  { pattern: /\bfree camping\b|\bfree camps?\b/i, slug: "is-free-camping-legal-australia" },
  { pattern: /\bdump points?\b/i, slug: "dump-points-australia-guide" },
  { pattern: /\bcaravan parks?\b/i, slug: "caravan-park-vs-holiday-park" },
  { pattern: /\bfire bans?\b|\btotal fire ban\b|\bcampfires?\b/i, slug: "campfires-camping-australia" },
  { pattern: /\broad trains?\b/i, slug: "driving-with-road-trains-australia" },
  { pattern: /\boverseas (?:driver )?licence\b/i, slug: "overseas-driver-licence-australia-state-guide" },
  { pattern: /\btowing a caravan\b|\btow(?:ing)? a van\b/i, slug: "towing-caravan-australia-road-rules" },
  { pattern: /\bbiosecurity\b|\bfruit fly\b|\bquarantine bins?\b/i, slug: "interstate-biosecurity-road-trip" },
  { pattern: /\bpacking list\b/i, slug: "camping-packing-list-australia" },
  { pattern: /\bsleep(?:ing)? in your car\b|\bsleeping in a car\b/i, slug: "sleeping-in-car-australia" },
  { pattern: /\broad signs?\b/i, slug: "australian-road-signs-visitors-guide" },
  { pattern: /\bspeed limits?\b|\broad rules\b/i, slug: "australia-road-rules-state-differences" },
  { pattern: /\bfuel range\b|\bfuel planning\b|\bjerry cans?\b/i, slug: "road-trip-fuel-planning-australia" },
  { pattern: /\bfuel costs?\b|\bpetrol prices\b|\bdiesel prices\b/i, slug: "australia-road-trip-fuel-cost-2026" },
  { pattern: /\bcamping fees\b|\bnational park fees\b/i, slug: "camping-fees-australia-2026" },
  { pattern: /\bgrocery prices\b|\bsupermarket prices\b/i, slug: "australia-grocery-prices-2026" },
  { pattern: /\bresponsible camping\b|\bleave no trace\b/i, slug: "responsible-camping-australia" },
  { pattern: /\bcamping with dogs\b|\bdog-friendly\b/i, slug: "camping-with-dogs-australia" },
  { pattern: /\bno (?:phone )?(?:signal|reception)\b|\bbeyond (?:phone )?signal\b|\bsatellite messenger\b/i, slug: "camping-without-phone-signal" },
  { pattern: /\bdrinking water\b|\bwater planning\b|\bpotable water\b/i, slug: "camping-water-planning" },
  { pattern: /\bnight driving\b|\bkangaroos?\b|\bfatigue\b/i, slug: "australia-road-trip-fatigue-wildlife-safety" },
  { pattern: /\bheat\b.{0,12}\bwarnings?\b|\bsevere weather\b|\bflood(?:ing|ed)? roads?\b/i, slug: "camping-weather-safety-australia" },
  { pattern: /\bchoosing a campsite\b|\bpick(?:ing)? a campsite\b/i, slug: "choosing-campsite-australia" },
  { pattern: /\bbest time to camp\b|\bwhen to camp\b|\bwet season\b/i, slug: "best-time-camping-australia" },
  { pattern: /\bfirst campervan trip\b|\bfirst time in a campervan\b/i, slug: "first-campervan-trip-australia" },
  { pattern: /\bcampervan budget\b|\broad trip budget\b/i, slug: "campervan-road-trip-budget-australia" },
  { pattern: /\bdaily budget\b|\btravel costs?\b/i, slug: "australia-travel-cost-2026" },
  { pattern: /\beating out\b|\btakeaway\b/i, slug: "eating-out-australia-prices-2026" },
  { pattern: /\bflat white\b|\bcoffee prices\b|\bschooner\b|\bbeer prices\b|\bprice of a beer\b/i, slug: "alcohol-coffee-drink-prices-australia" },
  { pattern: /\bcigarette prices\b|\bprice of cigarettes\b/i, slug: "cigarette-prices-australia" },
  { pattern: /\bsmoking and vaping rules\b|\bduty[- ]free allowance\b|\bsmoke-free (?:areas?|places?|laws?)\b/i, slug: "smoking-vaping-rules-australia" },
  { pattern: /\bwhere to buy cigarettes\b|\btobacconists?\b/i, slug: "where-to-buy-cigarettes-vapes-australia" },
  { pattern: /\baccommodation costs?\b|\bhostels?\b/i, slug: "accommodation-costs-australia-2026" },
  { pattern: /\bpublic transport\b/i, slug: "public-transport-costs-australia-2026" },
  { pattern: /\bdomestic flights?\b/i, slug: "domestic-flight-costs-australia-2026" },
  { pattern: /\bGreyhound\b|\blong-distance (?:bus|train)\b|\bIndian Pacific\b|\bGhan\b/i, slug: "bus-train-costs-australia-2026" },
  { pattern: /\bcamping apps?\b|\bapps? (?:for|to find) (?:campsites|campgrounds|free camps)\b/i, slug: "best-camping-app-australia" },
  // WikiCamps switcher guides: specific phrases, ahead of the generic WikiCamps link.
  { pattern: /\bWikiCamps vs AussieCamps\b/, slug: "wikicamps-vs-aussiecamps" },
  { pattern: /\bWikiCamps price\b/, slug: "is-wikicamps-free" },
  { pattern: /\bwhether WikiCamps is (?:still )?worth\b/i, slug: "is-wikicamps-worth-it" },
  { pattern: /\bWikiCamps on (?:a|your) (?:laptop|PC|computer)\b/, slug: "wikicamps-for-pc" },
  { pattern: /\bWikiCamps (?:login|sign-in)\b/, slug: "wikicamps-login-account" },
  { pattern: /\bWikiCamps\b/, slug: "wikicamps-alternatives" },
  { pattern: /\bCamperMate\b/, slug: "campermate-alternatives" },
  { pattern: /\bfilters\b/i, slug: "how-to-use-aussiecamps-filters" },
  { pattern: /(?<!Dream |saved )\bcollections\b/i, slug: "save-collections-aussiecamps" },
  { pattern: /\btrip planner\b/i, slug: "how-to-plan-trip-aussiecamps" },
  { pattern: /\bwidgets?\b/i, slug: "aussiecamps-widgets-guide" },
  // State and territory rules, which are the phrases these guides use constantly.
  { pattern: /\bNew South Wales\b/, slug: "camping-rules-new-south-wales" },
  { pattern: /\bQueensland\b/, slug: "camping-rules-queensland" },
  { pattern: /\bVictoria\b(?! Rock\b)/, slug: "camping-rules-victoria" },
  { pattern: /\bTasmania\b/, slug: "camping-rules-tasmania" },
  { pattern: /\bSouth Australia\b/, slug: "camping-rules-south-australia" },
  { pattern: /\bWestern Australia\b/, slug: "camping-rules-western-australia" },
  { pattern: /\bNorthern Territory\b/, slug: "camping-rules-northern-territory" },
  { pattern: /\bthe ACT\b|\bAustralian Capital Territory\b/, slug: "camping-rules-act" },
];

const bySlug = new Map(allArticles.map((article) => [article.slug, article]));

/** A place name as a pattern: any run of spaces or hyphens between its words, apostrophes optional. */
const placePattern = (place: string) => place.trim().split(/[\s-]+/).map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "'?")).join("[\\s-]+");

/** The other names a state's free camping guide answers to (its title uses one of them). */
const stateNames: Record<string, string[]> = {
  "free-camping-new-south-wales": ["NSW", "New South Wales"],
  "free-camping-western-australia": ["WA", "Western Australia"],
  "free-camping-south-australia": ["SA", "South Australia"],
  "free-camping-northern-territory": ["the NT", "NT", "the Northern Territory", "Northern Territory"],
};

/** Drives whose title would add a link inside a guide that is already live, which would make its translations stale. */
const noDerivedLink = new Set(["albany-to-esperance-drive"]);

/**
 * Links to the guides that had none (SEO audit, 15 Dec 2026): 306 of 366 guides had no link inside another
 * guide's prose, the drive guides and the free camping guides for a state, region or town among them, so
 * "free camping" in a paragraph about Western Australia always went to the general legality guide.
 * Built from the guides' own titles, so a new drive or free camping guide is linked without a new rule:
 *   - "Free Camping in|Near|at|Around|on <Place>" links "free camping (or free camps) in|near|at|around|on <Place>";
 *   - "<From> to <To> Drive" links "<From> to <To>" (and the reverse for a guide that covers both ways).
 * They come before the general topics, so the specific guide wins the paragraph.
 */
const derivedTargets: LinkTarget[] = allArticles.flatMap((article): LinkTarget[] => {
  const camping = /^Free Camping (?:in|Near|at|Around|on) (?:the )?([^:,(]+?)(?: \d{4})?(?::|$)/.exec(article.title);
  if (camping && article.slug.startsWith("free-camping-") && !/with a tent/i.test(article.title)) {
    const places = stateNames[article.slug] ?? [camping[1].split(/ and /)[0]];
    return [{ pattern: new RegExp(`\\bfree (?:camping|camps?) (?:in|near|at|around|on|across) (?:the )?(?:${places.map(placePattern).join("|")})\\b`, "i"), slug: article.slug }];
  }
  const drive = /^(.+?) to (?:the )?(.+?)(?: and .+?)? Drive\b(.*)$/.exec(article.title);
  if (drive && article.slug.endsWith("-drive") && !noDerivedLink.has(article.slug)) {
    const [from, to] = [placePattern(drive[1]), placePattern(drive[2])];
    const routes = [`${from} to (?:the )?${to}`, ...(/Both Ways/i.test(drive[3]) ? [`${to} to (?:the )?${from}`] : [])];
    return [{ pattern: new RegExp(`\\b(?:${routes.join("|")})\\b`, "i"), slug: article.slug }];
  }
  return [];
});
targets.splice(targets.findIndex((target) => target.slug === "is-free-camping-legal-australia"), 0, ...derivedTargets);

/**
 * A target only counts if the guide it points at actually exists. A scheduled guide counts too, so
 * the choice of links (and the markup in en.json) does not move on its publish day; until then the
 * renderers below write its link as plain text.
 */
const live = targets.filter((target) => bySlug.has(target.slug));

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Links to the sister site, KiwiCamping, written into the English prose itself as
 * `<a data-sister="slug">phrase</a>`, where slug is a guide on campingapp.nz, or `tools/<key>` for one of
 * its calculators. A page carries at most one, as a single sentence pointing at its New Zealand twin. Translators keep the tag as they keep
 * `data-guide`. Every renderer escapes the prose and lets back in only this tag, rewritten to
 * https://campingapp.nz/guides/<slug>/ (or /tools/<key>/); plain-text uses strip it with the other tags.
 */
export const SISTER_SITE_URL = "https://campingapp.nz/";
const sisterMarkup = /<a data-sister="((?:tools\/)?[a-z0-9-]+)">([^<]*)<\/a>/g;
const sisterHref = (target: string) => `${SISTER_SITE_URL}${target.startsWith("tools/") ? target : `guides/${target}`}/`;
const sisterRanges = (paragraph: string) => [...paragraph.matchAll(sisterMarkup)].map((match) => [match.index!, match.index! + match[0].length] as const);
/** Escapes text, turning sister markup back into its link; `outside` first cleans the text around it. */
const escapeWithSister = (text: string, outside = (part: string) => part) => {
  let html = "";
  let last = 0;
  for (const match of text.matchAll(sisterMarkup)) {
    html += escapeHtml(outside(text.slice(last, match.index)));
    html += `<a href="${sisterHref(match[1])}">${escapeHtml(match[2])}</a>`;
    last = match.index! + match[0].length;
  }
  return html + escapeHtml(outside(text.slice(last)));
};
/** Plain text as HTML with only its sister-site links let through, for prose outside guides (calculator pages). */
export const renderSisterLinks = (text: string) => escapeWithSister(text, (part) => part.replace(/<\/?a\b[^>]*>/g, ""));
/** The first match of `pattern` in `paragraph` that does not fall inside sister markup. */
const firstMatchOutside = (pattern: RegExp, paragraph: string) => {
  const ranges = sisterRanges(paragraph);
  if (!ranges.length) return pattern.exec(paragraph);
  for (const match of paragraph.matchAll(new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : `${pattern.flags}g`))) {
    const end = match.index + match[0].length;
    if (!ranges.some(([from, to]) => match.index < to && end > from)) return match;
  }
  return null;
};

/** One chosen link: the phrase at [start, end) of its paragraph links to `slug`. */
export type LinkSpan = { start: number; end: number; slug: string };

/**
 * Chooses the contextual links for a run of paragraphs (one section's body): at most one per
 * paragraph, never the current guide, never the same target twice, at most `budget` in total.
 * Positions are in the raw text, so the same choice can be rendered as HTML (`linkProse`) or written
 * into the translation source as markup (`markGuideLinks`).
 */
export function selectLinks(paragraphs: readonly string[], currentSlug: string, budget = 4, withPicked = true): (LinkSpan | null)[] {
  // Hand-picked links first (lib/picked-links.json): they keep their paragraph, their target and their part of the budget.
  const picked = paragraphs.map((paragraph) => (withPicked ? pickedSpan(currentSlug, paragraph) : null));
  const used = new Set<string>([currentSlug, ...picked.flatMap((span) => span?.slug ?? [])]);
  let remaining = budget - picked.filter(Boolean).length;
  return paragraphs.map((paragraph, index) => {
    if (picked[index]) return picked[index];
    if (remaining <= 0) return null;
    for (const target of live) {
      if (used.has(target.slug)) continue;
      const match = firstMatchOutside(target.pattern, paragraph);
      if (!match) continue;
      used.add(target.slug);
      remaining -= 1;
      return { start: match.index, end: match.index + match[0].length, slug: target.slug };
    }
    return null;
  });
}

/**
 * Returns each paragraph as HTML, with at most one contextual link added per paragraph, to the guide in
 * `locale` when that locale publishes it and to the English guide otherwise.
 *
 * The text is escaped and the anchor inserted around the escaped phrase, so article prose can never
 * inject markup: the only HTML in the result is the anchor this function wrote.
 */
export function linkProse(paragraphs: readonly string[], currentSlug: string, locale: LocaleCode | "en" = "en", budget = 4): string[] {
  const hrefFor = (slug: string) => localizedHref(locale, `/guides/${slug}`);
  const spans = selectLinks(paragraphs, currentSlug, budget);
  return paragraphs.map((paragraph, index) => {
    const span = spans[index];
    // A link to a merged guide goes to its replacement, unless this is that guide.
    const slug = span && currentGuide(span.slug);
    if (!span || !slug || slug === currentSlug || isScheduled(slug)) return escapeWithSister(paragraph);
    return escapeWithSister(paragraph.slice(0, span.start))
      + `<a href="${hrefFor(slug)}">${escapeHtml(paragraph.slice(span.start, span.end))}</a>`
      + escapeWithSister(paragraph.slice(span.end));
  });
}

/**
 * The same links, as markup a translator carries across: `<a data-guide="slug">phrase</a>`.
 *
 * scripts/build-translation-source.mjs writes guide bodies into en.json this way. A translator keeps
 * the tag and its slug and moves it onto the natural phrase in their language; `renderGuideLinks`
 * turns it back into a link to that language's edition of the guide, or the English one.
 */
export function markGuideLinks(paragraphs: readonly string[], currentSlug: string, budget = 4): string[] {
  const spans = selectLinks(paragraphs, currentSlug, budget);
  return paragraphs.map((paragraph, index) => {
    const span = spans[index];
    if (!span) return paragraph;
    return `${paragraph.slice(0, span.start)}<a data-guide="${span.slug}">${paragraph.slice(span.start, span.end)}</a>${paragraph.slice(span.end)}`;
  });
}

const guideMarkup = /<a data-guide="([a-z0-9-]+)">([\s\S]*?)<\/a>/g;
/** True when translated prose carries link markup, rather than plain text from before the markup existed. */
export const hasGuideLinks = (paragraphs: readonly string[]) => paragraphs.some((paragraph) => /<a data-guide="/.test(paragraph));
/** Translated prose with its link markup removed, for structured data and plain-text uses. */
export const stripGuideLinks = (text: string) => text.replace(guideMarkup, "$2").replace(/<\/?a\b[^>]*>/g, "");

/**
 * Translated prose as HTML. Everything is escaped; the only markup let back in is
 * `<a data-guide="slug">` naming a guide that exists, rewritten to that guide's URL in `locale`, or to
 * the English guide when the locale has not translated it. Any other tag, or a link to an unknown or
 * not yet published guide, is reduced to its text. A link to a merged guide goes to its replacement
 * (lib/merged-guides.ts), or is text when `currentSlug` is that guide.
 */
export function renderGuideLinks(text: string, locale: LocaleCode | "en", currentSlug = ""): string {
  const clean = (part: string) => escapeWithSister(part, (text) => text.replace(/<\/?a\b[^>]*>/g, ""));
  // A hand-picked link waits as plain text while this edition keeps its target out of search (lib/hidden-translations.ts).
  const keptOut = (slug: string) => locale !== "en" && isHiddenTranslation(locale, slug) && isPickedLink(currentSlug, slug);
  let html = "";
  let last = 0;
  for (const match of text.matchAll(guideMarkup)) {
    html += clean(text.slice(last, match.index));
    const inner = clean(match[2]);
    const slug = currentGuide(match[1]);
    html += bySlug.has(slug) && slug !== currentSlug && !isScheduled(slug) && !keptOut(slug) ? `<a href="${localizedHref(locale, `/guides/${slug}`)}">${inner}</a>` : inner;
    last = match.index! + match[0].length;
  }
  return html + clean(text.slice(last));
}
