import townsFile from "./data/towns.json";
import { distanceKm, isCampingType, type Place } from "@/lib/places";
import { nearbyDumpPoints, nearestWater, type NearbyPoint } from "@/lib/place-points";

/**
 * What a place page adds to the operator's or the parks agency's own words (19 Dec 2026, after the December
 * core update halved the place pages' impressions): the price where an official fee applies, how far the
 * nearest town, dump point and water are, and pros and cons read from the facts. Every line comes from a fact
 * in the data, an official fee or a distance worked out from the coordinates; a missing fact makes no line.
 *
 * A page with too few facts of its own is noindex (`isIndexablePlace`): Google treats thin directory pages
 * that repeat the park's own description as low value, and they drag the rest of the site down.
 */
type TownRow = [name: string, lat: number, lng: number, population: number];
const towns = (townsFile as unknown as { towns: TownRow[] }).towns.map(([name, lat, lng, population]) => ({ name, lat, lng, population }));

/** The day the facts sections went live: the place pages' sitemap date is at least this. */
export const FACTS_DATE = "2026-12-19";

export const kmText = (km: number) => `${km < 1 ? "under 1" : Math.round(km)} km`;
const located = (place: Pick<Place, "lat" | "lng">) => Number.isFinite(place.lat) && Number.isFinite(place.lng);

/**
 * Queensland's camping permit fee, the same in every national park, state forest and recreation area that
 * QPWS runs. Read on parks.qld.gov.au on 19 Dec 2026 ("From 1 July ... $7.75 per person per night, or $31.00
 * per family per night"). Update it each July.
 */
const QPWS_FEE = { person: 7.75, family: 31, checked: "19 December 2026", url: "https://parks.qld.gov.au/camping/bookings" };

/** The nearest town of 1,000 people or more (GeoNames): where the supermarket and fuel usually are. */
export function nearestTown(place: Pick<Place, "lat" | "lng">): { name: string; km: number; population: number } | undefined {
  if (!located(place)) return undefined;
  let best: { name: string; km: number; population: number } | undefined;
  for (const town of towns) {
    const km = distanceKm(place, town);
    if (!best || km < best.km) best = { name: town.name, km, population: town.population };
  }
  return best;
}

export const nearestDump = (place: Place): NearbyPoint | undefined => nearbyDumpPoints(place, 1, 150)[0];

const qpws = (place: Place) => place.type === "campground" && place.credit === "QPWS";
const drivable = (place: Place) => (place.type === "campground" || place.type === "holiday_park") && place.vehicle !== "walk-in";

/** The place's price in plain sentences: an official fee where one applies, or what we know about a holiday park's. */
export function priceLines(place: Place): string[] {
  if (place.type === "holiday_park") return [place.booking ? "Prices change with the date and the site: Book now shows the live price for your nights." : "The park sets its own prices; ask the park for your dates."];
  if (qpws(place)) return [`A Queensland national parks camping permit: $${QPWS_FEE.person.toFixed(2)} per person a night, or $${QPWS_FEE.family.toFixed(2)} for a family (one or two adults and their children, up to eight people). Children under 5 camp free.`, "Book and pay online before you arrive."];
  return [];
}

export function priceSource(place: Place): { text: string; href?: string } | undefined {
  if (qpws(place)) return { text: `Queensland Parks and Wildlife Service fee, checked on ${QPWS_FEE.checked}. Fees change each July.`, href: QPWS_FEE.url };
  return undefined;
}

export type ProCon = { text: string; own: boolean };

/** Pros and cons read from the facts. `own` marks a line from the place's own data rather than a distance. */
export function prosAndCons(place: Place): { pros: ProCon[]; cons: ProCon[] } {
  const amenities = place.amenities;
  const has = (pattern: RegExp) => amenities.some((amenity) => pattern.test(amenity));
  const full = amenities.length === place.amenityCount && amenities.length >= 3;
  const campground = place.type === "campground", park = place.type === "holiday_park";
  const pros: ProCon[] = [], cons: ProCon[] = [];
  const pro = (text: string, own = true) => pros.push({ text, own });
  const con = (text: string, own = true) => cons.push({ text, own });

  if (place.stars && place.stars >= 4) pro(`Rated ${place.stars} stars`);
  if (qpws(place)) pro(`Cheap at $${QPWS_FEE.person.toFixed(2)} per person a night`);
  if (has(/^showers$/i)) pro("Showers");
  if (has(/^flush toilets$/i)) pro("Flush toilets");
  if (has(/drinking water/i)) pro("Drinking water");
  if (has(/phone reception/i)) pro("Phone reception");
  if (has(/barbecue/i)) pro("Barbecues");
  if (has(/campfires allowed/i)) pro("Campfires allowed");
  if (has(/^caravan sites$/i)) pro("Caravan sites");
  else if (has(/camper trailer/i)) pro("Camper trailer sites");
  if (has(/tent beside car/i)) pro("Park beside your tent");
  if (has(/dump point/i)) pro("Dump point on site");
  if (has(/swimming pool/i)) pro("Swimming pool");
  if (has(/^spa$/i)) pro("Spa");
  if (has(/laundry/i)) pro("Laundry");
  if (has(/^wifi$/i)) pro("WiFi");
  if (has(/playground/i)) pro("Playground for kids");
  if (has(/air conditioning/i)) pro("Air-conditioned rooms");
  if (has(/boat ramp/i)) pro("Boat ramp");
  if (has(/wheelchair accessible|accessible toilet/i)) pro("Wheelchair accessible");
  if (has(/generators/i)) pro("Generators allowed");
  if (place.pets === 1) pro("Dogs allowed");
  if (place.road === "sealed") pro("Sealed road all the way");
  if (place.vehicle === "2wd") pro("Reachable in a 2WD");
  if (place.weather === "all-weather") pro("All-weather access");
  if (place.booking) pro("Book online with live prices");
  if (place.sites && place.sites >= 50) pro(`Room for many: ${place.sites} sites`);

  if (place.pets === 0 || has(/^no (dogs|pets)$/i)) con("No dogs");
  if (has(/non flush toilets/i) && !has(/^flush toilets$/i)) con("Drop toilets, not flush");
  if (campground && full && !has(/drinking water/i)) con("No drinking water listed: bring your own");
  if (campground && full && !has(/toilet/i)) con("No toilets listed");
  if (campground && full && !has(/shower/i)) con("No showers");
  if (place.road === "unsealed") con("Unsealed road in");
  else if (place.road === "mixed") con("Part of the road in is unsealed");
  if (place.vehicle === "4wd") con("4WD only");
  else if (place.vehicle === "high-clearance-4wd") con("High-clearance 4WD only");
  else if (place.vehicle === "walk-in") con("Walk-in only");
  if (place.weather === "dry-only") con("Dry-weather access only");
  else if (place.weather === "4wd-when-wet") con("4WD needed after rain");
  else if (place.weather === "snow-chains") con("Snow chains needed after snow");
  if (place.maxVehicleLength) con(`Vehicles over ${place.maxVehicleLength} m long won't fit`);
  if (place.bookingRequired && !park) con("Must be booked ahead");
  if (campground && place.sites && place.sites <= 10) con(`Only ${place.sites} sites, so it can fill up in the holidays`);

  const town = nearestTown(place);
  if (town && town.km <= 15) pro(`Shops close by: ${town.name} is ${kmText(town.km)} away`, false);
  if (town && town.km > 60 && !park) con(`Remote: the nearest town of over 1,000 people, ${town.name}, is ${kmText(town.km)} away`, false);
  if (drivable(place) && !has(/dump point/i)) {
    const dump = nearestDump(place);
    if (dump && dump.km <= 15) pro(`Dump point ${kmText(dump.km)} away`, false);
    if (!dump || dump.km > 80) con("No dump point within 80 km", false);
  }
  if (campground && !has(/drinking water/i)) {
    const water = nearestWater(place, 25);
    if (water) pro(`Water refill ${kmText(water.km)} away`, false);
  }
  return { pros, cons };
}

/**
 * Whether the page has enough of its own to be worth indexing: three facts of its own among its price and
 * pros and cons (a distance does not count, since every page has one). Thinner pages stay up for the app's
 * links and readers, noindex and out of the sitemap.
 */
export function ownFactCount(place: Place): number {
  const { pros, cons } = prosAndCons(place);
  return [...pros, ...cons].filter((entry) => entry.own).length + (qpws(place) ? 1 : 0);
}
export const MIN_OWN_FACTS = 3;
export const isIndexablePlace = (place: Place) => isCampingType(place.type) && ownFactCount(place) >= MIN_OWN_FACTS;
/** Whether a page is indexable: a page from the extra places carries its own flag (lib/place-directory.ts). */
export const pageIndexable = (place: Place) => place.indexable ?? isIndexablePlace(place);
