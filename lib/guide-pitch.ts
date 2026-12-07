import { translationFiles } from "./translations/index";
import { guidePitchStrings, pitchUiStrings, type GuidePitchCopy, type GuidePitchSlug } from "./source-strings";
import { articles, isScheduled } from "./site";

type PitchUi = typeof pitchUiStrings;
const files = translationFiles as unknown as Record<string, { pitchUi?: Partial<PitchUi>; guidePitch?: Partial<Record<GuidePitchSlug, Partial<GuidePitchCopy>>> }>;

/**
 * Where each guide's app box sends readers next: the guides that lead to the most App Store clicks
 * (sleeping in your car, the app comparisons, rest areas and free camping, the long drives), chosen
 * to suit the guide's reader. The box also links the place directory, whose place pages carry their
 * own store button. Measured in GA4 as app_store_click by page (docs/growth/data/2026-12-06/).
 */
export const guidePitchLinks: Record<GuidePitchSlug, readonly string[]> = {
  "cigarette-prices-australia": ["sleeping-in-car-australia", "best-free-camping-apps-australia", "can-i-stay-overnight-at-a-rest-area-in-australia"],
  "smoking-vaping-rules-australia": ["sleeping-in-car-australia", "best-free-camping-apps-australia", "is-free-camping-legal-australia"],
  "where-to-buy-cigarettes-vapes-australia": ["sleeping-in-car-australia", "can-i-stay-overnight-at-a-rest-area-in-australia", "best-camping-app-australia"],
  "alcohol-coffee-drink-prices-australia": ["sleeping-in-car-australia", "best-free-camping-apps-australia", "campervan-road-trip-budget-australia"],
  "australia-grocery-prices-2026": ["best-free-camping-apps-australia", "sleeping-in-car-australia", "campervan-road-trip-budget-australia"],
  "petrol-diesel-prices-australia-2026": ["sleeping-in-car-australia", "can-i-stay-overnight-at-a-rest-area-in-australia", "best-camping-app-australia"],
  "national-park-passes-australia-2026-27": ["best-free-camping-apps-australia", "is-free-camping-legal-australia", "sleeping-in-car-australia"],
  "australia-biosecurity-camping-gear": ["sleeping-in-car-australia", "best-camping-app-australia", "best-free-camping-apps-australia"],
  "drink-driving-limits-australia-visitors": ["can-i-stay-overnight-at-a-rest-area-in-australia", "sleeping-in-car-australia", "best-camping-app-australia"],
  "australia-travel-cost-2026": ["campervan-road-trip-budget-australia", "sleeping-in-car-australia", "best-free-camping-apps-australia"],
  "mosquitoes-march-flies-camping-australia": ["sleeping-in-car-australia", "best-free-camping-apps-australia", "is-free-camping-legal-australia"],
  "school-holidays-australia-2027": ["hipcamp-alternatives", "best-free-camping-apps-australia", "sleeping-in-car-australia"],
  "is-camping-in-australia-dangerous": ["sleeping-in-car-australia", "can-i-stay-overnight-at-a-rest-area-in-australia", "best-camping-app-australia"],
  "hit-a-kangaroo-what-to-do-australia": ["can-i-stay-overnight-at-a-rest-area-in-australia", "sleeping-in-car-australia", "melbourne-to-perth-drive"],
  "toll-roads-australia-hire-car-campervan": ["free-camping-near-sydney", "sleeping-in-car-australia", "hipcamp-alternatives"],
  "eating-out-australia-prices-2026": ["best-free-camping-apps-australia", "campervan-road-trip-budget-australia", "sleeping-in-car-australia"],
};

/** The English path of the place directory every box links last. */
export const PITCH_PLACES_PATH = "/places";

const published = new Set(articles.map((article) => article.slug));

/** The guides a box links, leaving out any that is not published yet. */
export const pitchLinkSlugs = (slug: string): string[] =>
  slug in guidePitchLinks ? guidePitchLinks[slug as GuidePitchSlug].filter((target) => target !== slug && published.has(target) && !isScheduled(target)) : [];

const filled = (text: unknown): text is string => typeof text === "string" && text.trim().length > 0;
const completeCopy = (copy: Partial<GuidePitchCopy> | undefined): copy is GuidePitchCopy =>
  !!copy && filled(copy.title) && filled(copy.text) && Array.isArray(copy.points) && copy.points.length === 3 && copy.points.every(filled);
const completeUi = (ui: Partial<PitchUi> | undefined): ui is PitchUi => !!ui && filled(ui.eyebrow) && filled(ui.readNext) && filled(ui.places);

export type GuidePitch = { copy: GuidePitchCopy; ui: PitchUi };

/**
 * A guide's app box in the language its body is rendered in: English when the body is English
 * (including an English fallback on a localised URL), the translation when the body is translated and
 * the box is too, and nothing otherwise, so the guide keeps its generic box and never mixes languages.
 * Never part of a guide's completeness check (lib/localized.ts).
 */
export function guidePitch(slug: string, locale: string, translatedBody: boolean): GuidePitch | undefined {
  if (!(slug in guidePitchStrings)) return undefined;
  if (locale === "en" || !translatedBody) return { copy: guidePitchStrings[slug as GuidePitchSlug], ui: pitchUiStrings };
  const file = files[locale];
  const copy = file?.guidePitch?.[slug as GuidePitchSlug];
  if (!completeCopy(copy) || !completeUi(file?.pitchUi)) return undefined;
  return { copy, ui: file.pitchUi };
}

export const isCompletePitchCopy = completeCopy;
export const isCompletePitchUi = completeUi;
