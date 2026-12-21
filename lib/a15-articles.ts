import type { Article } from "@/lib/site";
import cooloolaTeewah, { faq as faqCooloolaTeewah } from "@/lib/costs/cooloola-teewah-beach-camping";

/**
 * Guides added on 22 December 2026 from the new-topics research (docs/growth/seasonal/new-guide-topics-2026-12-22.md):
 * Cooloola and Teewah Beach camping, which publishes on 28 December 2026.
 */
export const a15Articles: Article[] = [cooloolaTeewah];
export const a15Faqs: Record<string, readonly (readonly [string, string])[]> = {
  [cooloolaTeewah.slug]: faqCooloolaTeewah,
};
