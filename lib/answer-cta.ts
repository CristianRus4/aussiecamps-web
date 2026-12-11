import { translationFiles } from "./translations/index";
import { answerCtaStrings, resultCtaStrings, type AnswerCtaKey, type ResultCtaKey } from "./source-strings";

/** The tools that carry a download line under their opening answer. Guides use the intro sentence instead (lib/intro-cta.ts). */
const toolKeys: Record<string, AnswerCtaKey> = {
  "drive-time-calculator": "drive-time-calculator",
  "fuel-cost-calculator": "fuel-cost-calculator",
};

const files = translationFiles as unknown as Record<string, { answerCta?: Partial<Record<AnswerCtaKey, string>>; resultCta?: Partial<Record<ResultCtaKey, string>> }>;

/**
 * The line for one page, in the language its body is rendered in: English when the page body is
 * English (including an English fallback on a localised URL), the translation when the body is
 * translated, and nothing when the body is translated but this line is not yet.
 */
function line(key: AnswerCtaKey | undefined, locale: string, translatedBody: boolean): string | undefined {
  if (!key) return undefined;
  if (locale === "en" || !translatedBody) return answerCtaStrings[key];
  return files[locale]?.answerCta?.[key]?.trim() || undefined;
}

export const toolAnswerCta = (tool: string, locale: string, translatedBody: boolean) => line(toolKeys[tool], locale, translatedBody);

/** The line under a calculator's result, in the language of the page body (same rules as the answer line). */
export function toolResultCta(tool: string, locale: string, translatedBody: boolean): string | undefined {
  if (!(tool in resultCtaStrings)) return undefined;
  const key = tool as ResultCtaKey;
  if (locale === "en" || !translatedBody) return resultCtaStrings[key];
  return files[locale]?.resultCta?.[key]?.trim() || undefined;
}
