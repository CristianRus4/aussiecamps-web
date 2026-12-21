import type { Article } from "@/lib/site";
import offlineMaps, { faq as faqOfflineMaps } from "@/lib/apps/best-offline-map-navigation-apps-australia";
import campervanHire, { faq as faqCampervanHire } from "@/lib/apps/best-campervan-hire-apps-australia";
import hemaExploroz, { faq as faqHemaExploroz } from "@/lib/apps/hema-vs-exploroz";
import parkChains, { faq as faqParkChains } from "@/lib/apps/big4-vs-discovery-parks-vs-nrma";
import bcfAnaconda, { faq as faqBcfAnaconda } from "@/lib/apps/bcf-vs-anaconda";

/**
 * Guides added on 21 December 2026 to grow the app and brand comparisons, which bring 5 to 10 times
 * more clicks than single-competitor pages: offline maps, campervan hire, Hema vs ExplorOz, the
 * holiday park chains and BCF vs Anaconda (Search Console 22 Sep to 19 Dec 2026; report in project
 * files, weekly-checks/competitor-guides-2026-12-21).
 */
export const a14Articles: Article[] = [offlineMaps, campervanHire, hemaExploroz, parkChains, bcfAnaconda];
export const a14Faqs: Record<string, readonly (readonly [string, string])[]> = {
  [offlineMaps.slug]: faqOfflineMaps,
  [campervanHire.slug]: faqCampervanHire,
  [hemaExploroz.slug]: faqHemaExploroz,
  [parkChains.slug]: faqParkChains,
  [bcfAnaconda.slug]: faqBcfAnaconda,
};
