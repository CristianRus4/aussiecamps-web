import type { ExportRoute } from "@/lib/routes";
import { liveLocales, localeEntry, type LocaleCode } from "@/lib/locales";

/**
 * The sitemap files the sitemap index points at: one per language (/sitemaps/en.xml, /sitemaps/de.xml, …),
 * with the English place directory in its own /sitemaps/places.xml, so Search Console reports the place
 * pages' coverage apart from the guides'.
 */
export const PLACES_SITEMAP = "places";

/**
 * Live languages left out of the sitemaps, to spend Google's crawl on the pages that earn it. Their pages
 * stay live, indexable and linked (language switcher, hreflang), so Google still finds and keeps them; they
 * are just not submitted. Chosen on 7 Dec 2026 as the eight languages with the fewest impressions in Search
 * Console (8 Nov to 5 Dec, clicks / impressions): sl 12 / 432, ms 9 / 641, sk 21 / 861, hu 12 / 867,
 * he 16 / 1,090, el 24 / 1,170, pt 21 / 1,230, tr 17 / 1,320. German, the most, had 354 / 19,800.
 * docs/growth/indexing/2026-12-07-crawl-backlog.md.
 */
export const SITEMAP_OFF_LOCALES: readonly LocaleCode[] = ["sl", "ms", "sk", "hu", "he", "el", "pt", "tr"];
/** The live languages that have a sitemap. */
export const sitemapLocales = () => liveLocales.filter((code) => !SITEMAP_OFF_LOCALES.includes(code));
export const sitemapNames = () => ["en", PLACES_SITEMAP, ...sitemapLocales().map((code) => localeEntry(code).segment)];

/** robots.txt, the sitemap index and its per-language sitemaps, and llms.txt. Never indexable pages. */
export function crawlerRoutes(): ExportRoute[] {
  const file = (path: string): ExportRoute => ({ path, locale: "en", kind: "crawler", indexable: false, pageKey: path });
  return [file("/robots.txt"), file("/sitemap.xml"), ...sitemapNames().map((name) => file(`/sitemaps/${name}.xml`)), file("/llms.txt")];
}
