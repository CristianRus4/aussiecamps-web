import type { Article } from "@/lib/site";
import publicHolidays, { faq as faqPublicHolidays } from "@/lib/costs/public-holidays-australia-2027";
import acrossAustralia, { faq as faqAcrossAustralia } from "@/lib/drives/how-long-to-drive-across-australia";
import appPrices, { faq as faqAppPrices } from "@/lib/costs/camping-app-prices-australia-2027";
import sydneyPerth, { faq as faqSydneyPerth } from "@/lib/drives/sydney-to-perth-drive";
import adelaideDarwin, { faq as faqAdelaideDarwin } from "@/lib/drives/adelaide-to-darwin-drive";

/**
 * Guides added on 19 December 2026 to grow what gained in Google's December 2026 core update:
 * 2027 holiday dates, long drive routes and app comparisons (picked from Search Console queries).
 */
export const a13Articles: Article[] = [publicHolidays, acrossAustralia, appPrices, sydneyPerth, adelaideDarwin];
export const a13Faqs: Record<string, readonly (readonly [string, string])[]> = {
  [publicHolidays.slug]: faqPublicHolidays,
  [acrossAustralia.slug]: faqAcrossAustralia,
  [appPrices.slug]: faqAppPrices,
  [sydneyPerth.slug]: faqSydneyPerth,
  [adelaideDarwin.slug]: faqAdelaideDarwin,
};
