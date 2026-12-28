import { hasArticleTranslation } from "@/lib/localized";
import { localeRoot, routedLocales, type LocaleCode } from "@/lib/locales";
import { mergedInto } from "@/lib/merged-guides";
import { allArticles, getArticle, sitePath } from "@/lib/site";

/**
 * The old URLs of merged guides (lib/merged-guides.ts), each to its replacement in the same language, or
 * in English when that language has no edition of it. The export writes one redirect stub for each.
 */
export function mergedGuideRedirects(): { from: string; to: string; locale: LocaleCode | "en" }[] {
  return Object.entries(mergedInto).flatMap(([from, to]) => {
    if (!allArticles.some((item) => item.slug === from) || !getArticle(to)) throw new Error(`lib/merged-guides.json: ${from} to ${to} must name a written guide and a published one`);
    return [
      { from: sitePath(`/guides/${from}`), to: sitePath(`/guides/${to}`), locale: "en" as const },
      ...routedLocales.map((locale) => ({ from: sitePath(`${localeRoot(locale)}/guides/${from}`), to: sitePath(`${hasArticleTranslation(locale, to) ? localeRoot(locale) : ""}/guides/${to}`), locale })),
    ];
  });
}
