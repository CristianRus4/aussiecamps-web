import { feeLabel, isCampingType, nearbyPlaces, typeLabel, type Place } from "@/lib/places";
import { priceLines } from "@/lib/place-facts";
import { isDumpPoint, kmText, nearbyDumpPoints, nearestWater, type NearbyPoint } from "@/lib/place-points";

/**
 * The words a place page writes from the app's facts: the summary under the photos, the questions and
 * answers, and the meta description. Every sentence comes from a known fact, so a page says nothing it
 * cannot back up and each page reads differently from the next. Nothing is invented when a fact is missing.
 */
const lower = (value: string) => value.charAt(0).toLowerCase() + value.slice(1);
const list = (items: string[]) => items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
const article = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");
/** The type in running text: "campground", "dump point" (the app's own names are title case: "Dump Point"). */
const typeWord = (place: Place) => isCampingType(place.type) ? lower(typeLabel(place).one) : typeLabel(place).one.toLowerCase();
/** The facilities that say more than the type: a dump point's "Dump Point" is not one. */
export const facilitiesOf = (place: Place) => place.amenities.filter((amenity) => amenity.toLowerCase() !== typeLabel(place).one.toLowerCase());
const pointPhrase = (point: NearbyPoint) => `${point.name}${point.locality && !point.name.includes(point.locality) ? ` in ${point.locality}` : ""} (${kmText(point.km)})`;

const roads = { sealed: "a sealed road", unsealed: "an unsealed road", mixed: "sealed and unsealed roads" } as const;
const vehicles = { "2wd": "2WD vehicles", "4wd": "4WD vehicles", "high-clearance-4wd": "high-clearance 4WDs", "walk-in": "walkers only" } as const;
const weathers = { "all-weather": "in all weather", "dry-only": "in dry weather only", "4wd-when-wet": "though a 4WD is needed after rain", "snow-chains": "with snow chains after snow" } as const;

/** Where a place is, in one phrase: "in Cape Le Grand National Park, Western Australia". */
export function wherePhrase(place: Place) {
  const parts = [place.park && !place.name.includes(place.park) ? place.park : undefined, place.locality && place.locality !== place.park ? place.locality : undefined, place.stateName];
  return parts.filter(Boolean).join(", ");
}

export function placeSummary(place: Place): string[] {
  const type = typeWord(place);
  const sentences = [`${place.name} is ${article(type)} ${type} in ${wherePhrase(place)}.`];
  if (place.stars) sentences.push(`It is rated ${place.stars} stars.`);
  const facilities = facilitiesOf(place);
  const counted = place.amenityCount - (place.amenities.length - facilities.length);
  if (facilities.length) sentences.push(`Its facilities include ${list(facilities.slice(0, 3).map(lower))}${counted > 3 ? `, ${counted} in all` : ""}.`);
  if (place.activities.length) sentences.push(`Things to do here include ${list(place.activities.slice(0, 3).map(lower))}.`);
  if (place.road || place.vehicle) sentences.push(`${place.road ? `It is reached by ${roads[place.road]}` : "Access suits"}${place.vehicle ? `${place.road ? " suited to " : " "}${vehicles[place.vehicle]}` : ""}${place.weather ? ` ${weathers[place.weather]}` : ""}.`);
  if (place.maxVehicleLength) sentences.push(`Vehicles up to ${place.maxVehicleLength} m long fit.`);
  if (place.pets === 1) sentences.push("Dogs are allowed.");
  if (place.pets === 0) sentences.push("Dogs are not allowed.");
  if (place.bookingRequired) sentences.push("Sites must be booked ahead.");
  if (isDumpPoint(place)) {
    // A dump point's own page says where the next ones are and where to refill with water: what someone
    // emptying a cassette or a tank wants to know next.
    const next = nearbyDumpPoints(place, 2);
    if (next.length) sentences.push(`The ${next.length === 1 ? "next dump point" : "next dump points"} in AussieCamps ${next.length === 1 ? "is" : "are"} ${list(next.map(pointPhrase))}.`);
    const water = nearestWater(place);
    if (water) sentences.push(`The nearest water filling point is ${pointPhrase(water)}.`);
  }
  const nearest = nearbyPlaces(place, 1)[0];
  if (nearest) sentences.push(`The nearest other place in AussieCamps is ${nearest.place.name}, ${nearest.km < 1 ? "under 1" : Math.round(nearest.km)} km away.`);
  return sentences;
}

export type PlaceQuestion = { question: string; answer: string };

/** Questions people search for, answered only where the data has the answer. */
export function placeQuestions(place: Place): PlaceQuestion[] {
  const questions: PlaceQuestion[] = [];
  const fee = feeLabel(place.fee);
  if (place.type === "holiday_park" && place.booking) questions.push({ question: `How do I book ${place.name}?`, answer: `Use the Book now button on this page to see live prices and availability for your dates and book with the park.` });
  else if (fee === "Free") questions.push({ question: `Is ${place.name} free?`, answer: `Yes. ${place.name} is listed as free. Conditions can change, so check the latest details in AussieCamps before you go.` });
  else if (fee || priceLines(place).length) {
    const price = place.type === "holiday_park" ? [] : priceLines(place);
    questions.push({ question: `How much does it cost to stay at ${place.name}?`, answer: price.length ? `${price.join(" ")} Fees change each July, so check before you go.` : `Fees apply and change with the season and the site. AussieCamps shows the current fee and how to book.` });
  }
  if (place.bookingRequired) questions.push({ question: `Do you need to book ${place.name}?`, answer: `Yes. Sites at ${place.name} must be booked ahead.` });
  if (place.pets === 1 || place.pets === 0) questions.push({ question: `Are dogs allowed at ${place.name}?`, answer: place.pets === 1 ? `Yes, dogs are allowed at ${place.name}.` : `No, dogs are not allowed at ${place.name}.` });
  if (place.vehicle) {
    const answer = place.vehicle === "2wd" ? `Yes. ${place.name} is reachable in a 2WD${place.weather === "4wd-when-wet" ? ", though a 4WD is needed after rain" : place.weather === "dry-only" ? " in dry weather" : ""}.`
      : place.vehicle === "walk-in" ? `No. ${place.name} is walk-in only.` : `No. You need ${place.vehicle === "high-clearance-4wd" ? "a high-clearance 4WD" : "a 4WD"} to reach ${place.name}.`;
    questions.push({ question: `Can you get to ${place.name} in a 2WD?`, answer });
  }
  const facilities = facilitiesOf(place);
  const counted = place.amenityCount - (place.amenities.length - facilities.length);
  if (facilities.length) questions.push({ question: `What facilities does ${place.name} have?`, answer: `${list(facilities.slice(0, 5))}${counted > 5 ? `, and ${counted - 5} more listed in AussieCamps` : ""}.` });
  if (isDumpPoint(place)) {
    const water = nearestWater(place);
    if (water) questions.push({ question: `Where can I fill up with water near ${place.name}?`, answer: `The nearest water filling point in AussieCamps is ${pointPhrase(water)}. Check that the tap is drinking water before you fill your tank.` });
  } else {
    const dump = nearbyDumpPoints(place, 1)[0];
    if (dump && isCampingType(place.type)) questions.push({ question: `Where is the nearest dump point to ${place.name}?`, answer: `The nearest dump point in AussieCamps is ${pointPhrase(dump)}.` });
  }
  return questions;
}

/** The meta description: the summary's opening facts, under 155 characters. */
export function placeDescription(place: Place) {
  const text = placeSummary(place).slice(0, 3).join(" ");
  return text.length <= 155 ? text : `${text.slice(0, text.lastIndexOf(" ", 154))}…`;
}
