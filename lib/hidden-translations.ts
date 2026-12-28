import hidden from "./hidden-translations.json";
import type { LocaleCode } from "@/lib/locales";

/**
 * Translated guides kept out of search: locale to guide slugs. The page stays live for readers and in
 * the language switcher, but it is noindex, in no sitemap and in no hreflang set (lib/routes/guides.ts).
 *
 * The English guide is never listed here. docs/growth/weak-pages.md has the rule that picked these and
 * how to undo it: remove the slug from lib/hidden-translations.json and the page is indexable again.
 */
const table = new Map(Object.entries(hidden as Record<string, string[]>).map(([locale, slugs]) => [locale, new Set(slugs)]));
export const isHiddenTranslation = (locale: LocaleCode, slug: string) => table.get(locale)?.has(slug) ?? false;
