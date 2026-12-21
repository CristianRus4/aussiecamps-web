import type { Article } from "@/lib/site";
import campingInYamba, { faq as faqCampingInYamba } from "@/lib/costs/camping-in-yamba";
import bribieIslandCamping, { faq as faqBribieIslandCamping } from "@/lib/costs/bribie-island-camping";

/**
 * Gap guides added from the 22 December 2026 gaps job, in publish-date order.
 */
export const gapsArticles: Article[] = [campingInYamba, bribieIslandCamping];
export const gapsFaqs: Record<string, readonly (readonly [string, string])[]> = {
  [campingInYamba.slug]: faqCampingInYamba,
  [bribieIslandCamping.slug]: faqBribieIslandCamping,
};
