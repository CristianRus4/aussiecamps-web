import merged from "./merged-guides.json";

/**
 * Guides folded into a stronger guide on the same subject: old slug to the slug that replaced it.
 *
 * A merged guide leaves the build the way a scheduled one does (lib/site.ts): no page, sitemap entry,
 * hreflang or listing in any language. Its old URL in every language becomes a redirect stub to the
 * same language's edition of the replacement, and prose links to it point at the replacement.
 *
 * The old article and its translations stay in the repo, so removing its line from
 * lib/merged-guides.json brings the guide back. docs/growth/weak-pages.md says why each one is here.
 */
export const mergedInto: Readonly<Record<string, string>> = merged;
export const isMerged = (slug: string) => Object.hasOwn(mergedInto, slug);
/** The guide to link for `slug`: its replacement when it was merged, otherwise itself. */
export const currentGuide = (slug: string) => (isMerged(slug) ? mergedInto[slug] : slug);
