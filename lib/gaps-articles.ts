import type { Article } from "@/lib/site";
import australiaInJanuaryFebruaryCamping, { faq as faqAustraliaInJanuaryFebruaryCamping } from "@/lib/costs/australia-in-january-february-camping";
import campingNoosaSunshineCoast, { faq as faqCampingNoosaSunshineCoast } from "@/lib/costs/camping-noosa-sunshine-coast";
import campingInYamba, { faq as faqCampingInYamba } from "@/lib/costs/camping-in-yamba";
import bribieIslandCamping, { faq as faqBribieIslandCamping } from "@/lib/costs/bribie-island-camping";
import campingSouthWestRocksCrescentHead, { faq as faqCampingSouthWestRocksCrescentHead } from "@/lib/costs/camping-south-west-rocks-crescent-head";
import campingForsterSealRocks, { faq as faqCampingForsterSealRocks } from "@/lib/costs/camping-forster-seal-rocks";

/**
 * Gap guides added from the 22 December 2026 gaps job, in publish-date order.
 */
export const gapsArticles: Article[] = [australiaInJanuaryFebruaryCamping, campingNoosaSunshineCoast, campingInYamba, bribieIslandCamping, campingSouthWestRocksCrescentHead, campingForsterSealRocks];
export const gapsFaqs: Record<string, readonly (readonly [string, string])[]> = {
  [australiaInJanuaryFebruaryCamping.slug]: faqAustraliaInJanuaryFebruaryCamping,
  [campingNoosaSunshineCoast.slug]: faqCampingNoosaSunshineCoast,
  [campingInYamba.slug]: faqCampingInYamba,
  [bribieIslandCamping.slug]: faqBribieIslandCamping,
  [campingSouthWestRocksCrescentHead.slug]: faqCampingSouthWestRocksCrescentHead,
  [campingForsterSealRocks.slug]: faqCampingForsterSealRocks,
};
