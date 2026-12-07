import type { ExportRoute } from "@/lib/routes";
import { liveLocales, localeEntry } from "@/lib/locales";

/**
 * The sitemap files the sitemap index points at: one per language (/sitemaps/en.xml, /sitemaps/de.xml, …),
 * with the English place directory in its own /sitemaps/places.xml, so Search Console reports the place
 * pages' coverage apart from the guides'.
 */
export const PLACES_SITEMAP = "places";
export const sitemapNames = () => ["en", PLACES_SITEMAP, ...liveLocales.map((code) => localeEntry(code).segment)];

/** robots.txt, the sitemap index and its per-language sitemaps, and llms.txt. Never indexable pages. */
export function crawlerRoutes(): ExportRoute[] {
  const file = (path: string): ExportRoute => ({ path, locale: "en", kind: "crawler", indexable: false, pageKey: path });
  return [file("/robots.txt"), file("/sitemap.xml"), ...sitemapNames().map((name) => file(`/sitemaps/${name}.xml`)), file("/llms.txt")];
}
