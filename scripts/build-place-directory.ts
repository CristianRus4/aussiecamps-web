/**
 * Writes lib/data/place-directory.json: what the page build needs to know about the listings by type
 * (lib/place-directory.ts) that scripts/export-place-pages.tsx renders for the Worker. The extra places
 * (lib/data/place-stubs.json) are too large to load in the page build and are not in the repository in
 * plain form; this small file of public page paths is:
 *
 *   states   every state with a place, its name and the listings it has, in listing order
 *   indexed    the Worker's indexable pages, for the sitemap: the listings that are on and their extra place
 *              pages with enough facts, less the twins
 *   redirects  each twin's page to the page of the place it repeats (lib/place-directory.ts `placeTwins`), which
 *              the Worker answers with a 301
 *
 * Runs before every build, after scripts/decrypt-places.mjs. Without the place data (no key on this
 * machine) the committed file stays. Fails when a listing's slug is also a place's slug in that state.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { isIndexedExtra, isListed, listingOf, listingPath, listings, placeTwins } from "../lib/place-directory";

type Row = { id: string; slug: string; type: string; stateSlug: string; stateName: string; state: string } & Parameters<typeof isIndexedExtra>[0];
const repo = resolve(import.meta.dirname, "..");
const read = (path: string): { exportedAt: string | null; places: Row[] } => (existsSync(resolve(repo, path)) ? JSON.parse(readFileSync(resolve(repo, path), "utf8")) : { exportedAt: null, places: [] });
const full = read("lib/data/places.json"), extra = read("lib/data/place-stubs.json");
const out = resolve(repo, "lib/data/place-directory.json");

if (extra.places.length === 0) {
  console.log("place directory: no place data here, keeping the committed file.");
} else {
  const all = [...full.places, ...extra.places];
  const states = new Map<string, { slug: string; name: string; code: string; listings: Set<string> }>();
  for (const place of all) {
    const listing = listingOf(place.type);
    const state = states.get(place.stateSlug) ?? states.set(place.stateSlug, { slug: place.stateSlug, name: place.stateName, code: place.state, listings: new Set() }).get(place.stateSlug)!;
    if (listing && isListed(place)) state.listings.add(listing.slug);
  }
  const slugs = new Set(all.map((place) => `${place.stateSlug}/${place.slug}`));
  for (const state of states.values()) for (const slug of state.listings) assert.ok(!slugs.has(`${state.slug}/${slug}`), `/places/${state.slug}/${slug}/ is both a place and a listing: give the listing another slug in lib/place-directory.ts`);
  const twins = placeTwins(extra.places);
  const indexedPlaces = extra.places.filter((place) => isIndexedExtra(place) && !twins.has(place));
  const indexedListings = listings.filter((listing) => listing.indexed && listing.listingIndexed !== false).flatMap((listing) => [...states.values()]
    .filter((state) => indexedPlaces.some((place) => place.stateSlug === state.slug && listing.types.includes(place.type))).map((state) => listingPath(state.slug, listing)));
  const data = {
    asOf: extra.exportedAt,
    states: [...states.values()].sort((a, b) => a.name.localeCompare(b.name)).map((state) => ({ slug: state.slug, name: state.name, code: state.code, listings: listings.map((listing) => listing.slug).filter((slug) => state.listings.has(slug)) })),
    indexed: [...indexedListings, ...indexedPlaces.map((place) => `/places/${place.stateSlug}/${place.slug}/`).sort()],
    redirects: Object.fromEntries([...twins].map(([twin, owner]) => [`/places/${twin.stateSlug}/${twin.slug}/`, `/places/${owner.stateSlug}/${owner.slug}/`]).sort(([a], [b]) => a.localeCompare(b))),
  };
  const text = `${JSON.stringify(data, null, 1)}\n`;
  if (!existsSync(out) || readFileSync(out, "utf8") !== text) writeFileSync(out, text);
  console.log(`place directory: ${data.states.reduce((sum, state) => sum + state.listings.length, 0)} listings in ${data.states.length} states, ${data.indexed.length} indexable Worker pages, ${twins.size} twins redirected.`);

  // lib/data/place-points.json (lib/place-points.ts): the indexable dump points and the open water filling
  // points, with what a place page needs to name and link the nearest ones. Built from the plain data, so it
  // is not committed either (.gitignore).
  const located = (place: Row) => Number.isFinite(place.lat) && Number.isFinite(place.lng);
  const round = (value: number) => Math.round(value * 10000) / 10000;
  const points = {
    dumpPoints: indexedPlaces.filter((place) => place.type === "public_dump_point" && located(place))
      .map((place) => [`/places/${place.stateSlug}/${place.slug}/`, place.name, place.locality, round(place.lat), round(place.lng)]),
    water: extra.places.filter((place) => place.type === "water_facility" && isListed(place) && !place.closed && located(place))
      .map((place) => [place.name, place.locality, round(place.lat), round(place.lng)]),
  };
  writeFileSync(resolve(repo, "lib/data/place-points.json"), `${JSON.stringify(points)}\n`);
  console.log(`place points: ${points.dumpPoints.length} indexable dump points, ${points.water.length} water filling points.`);
}
