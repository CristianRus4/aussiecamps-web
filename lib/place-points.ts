import pointsFile from "./data/place-points.json";
import { distanceKm } from "@/lib/places";
import { sitePath } from "@/lib/site";

/**
 * The dump points with an indexable page and the water filling points, for the "Dump points nearby" list
 * every place page shows and for the dump point pages' own facts (the next dump points, the nearest water).
 * Written by scripts/build-place-directory.ts from the plain place data; empty without it.
 *
 * The list links only dump points that are indexable and in the sitemap, so the links lead search engines
 * to pages they may index, from every full listing and every Worker page.
 */
type DumpRow = [path: string, name: string, locality: string | null, lat: number, lng: number];
type WaterRow = [name: string, locality: string | null, lat: number, lng: number];
const file = pointsFile as unknown as { dumpPoints: DumpRow[]; water: WaterRow[] };

export type NearbyPoint = { name: string; locality: string | null; href?: string; km: number };
const dumpPoints = file.dumpPoints.map(([path, name, locality, lat, lng]) => ({ path, name, locality, lat, lng }));
const water = file.water.map(([name, locality, lat, lng]) => ({ name, locality, lat, lng }));

const located = (point: { lat: number; lng: number }) => Number.isFinite(point.lat) && Number.isFinite(point.lng);

/** The nearest indexable dump points within `radius` km, nearest first, leaving out the page's own. */
export function nearbyDumpPoints(place: { lat: number; lng: number; stateSlug: string; slug: string }, count = 3, radius = 100): NearbyPoint[] {
  if (!located(place)) return [];
  const own = `/places/${place.stateSlug}/${place.slug}/`;
  return dumpPoints.filter((point) => point.path !== own).map((point) => ({ point, km: distanceKm(place, point) }))
    .filter((entry) => entry.km <= radius).sort((a, b) => a.km - b.km).slice(0, count)
    .map(({ point, km }) => ({ name: point.name, locality: point.locality, href: sitePath(point.path), km }));
}

/** The nearest water filling point within `radius` km. Its page is noindex, so it is named, not linked. */
export function nearestWater(place: { lat: number; lng: number }, radius = 50): NearbyPoint | undefined {
  if (!located(place)) return undefined;
  let best: NearbyPoint | undefined;
  for (const point of water) {
    const km = distanceKm(place, point);
    if (km <= radius && (!best || km < best.km)) best = { name: point.name, locality: point.locality, km };
  }
  return best;
}

export const kmText = (km: number) => `${km < 1 ? "under 1" : Math.round(km)} km`;

/** A dump point's page (an extra place: its type is the app's, outside the full listings' PlaceType). */
export const isDumpPoint = (place: { type: string }) => place.type === "public_dump_point";
