import type { ExportRoute } from "@/lib/routes";

/**
 * The last day the place page template changed what every place page says (19 Dec 2026: the price, nearest
 * town, dump point and water, and pros and cons of lib/place-facts.ts). A page's lastmod is this or its
 * data's export day, whichever is later, so search engines see that the pages changed. Move it only when
 * the words or links of every place page change, never for styling.
 */
const PLACE_TEMPLATE_CHANGED = "2026-12-19";
const latest = (date: string | null | undefined) => (date && date > PLACE_TEMPLATE_CHANGED ? date : PLACE_TEMPLATE_CHANGED);
import { isIndexablePlace } from "@/lib/place-facts";
import { directoryAsOf, directoryStates, indexedWorkerPaths, listingPaths, placePath, places, placesAsOf, placesPath, placeStatePath, placeStates } from "@/lib/places";

/**
 * The places directory, one page per state and one per place, in English. A place page is indexable when it
 * has enough facts of its own (lib/place-facts.ts, 19 Dec 2026); the rest are built but noindex and out of the
 * sitemap. A state with only
 * extra places (Norfolk Island) has a noindex state page that links its listings. Nothing is routed when
 * the build has no place data.
 */
export function placeRoutes(): ExportRoute[] {
  if (places.length === 0) return [];
  const lastmod = latest(placesAsOf);
  return [
    { path: placesPath(), locale: "en", kind: "places", indexable: true, pageKey: "places", lastmod },
    ...directoryStates.map((state) => ({ path: placeStatePath(state), locale: "en" as const, kind: "places" as const, indexable: placeStates.includes(state), pageKey: `places:${state.slug}`, lastmod })),
    ...places.map((place) => ({ path: placePath(place), locale: "en" as const, kind: "place" as const, indexable: isIndexablePlace(place), pageKey: `place:${place.stateSlug}/${place.slug}`, lastmod })),
  ];
}

/**
 * The Worker's indexable pages (lib/place-directory.ts: the listings that are on and their place pages with
 * enough facts), for the English sitemap only. They are not in the Pages export, so they are not routes.
 */
export function workerSitemapRoutes(): ExportRoute[] {
  if (places.length === 0) return [];
  return indexedWorkerPaths.map((path) => ({ path, locale: "en" as const, kind: listingPaths.includes(path) ? "places" as const : "place" as const, indexable: true, pageKey: `worker:${path}`, lastmod: latest(directoryAsOf) }));
}
