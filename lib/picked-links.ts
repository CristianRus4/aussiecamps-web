import picked from "./picked-links.json";

/**
 * Links chosen by hand from Search Console: live guides that rank about 4 to 20, linked from other
 * guides that already mention their subject. docs/growth/internal-links.md has each round, the numbers
 * behind it and how to undo one.
 *
 * lib/picked-links.json lists them per guide that carries the link. `at` is a piece of that guide's
 * English prose, unique within the guide, with the linked words in square brackets; `to` is the guide
 * they link to. The prose itself never changes. `npm run content:check` fails when an `at` no longer
 * matches, so rewording the sentence means moving or removing its line here.
 */
export type PickedLink = { at: string; to: string };
export const pickedLinks: Readonly<Record<string, readonly PickedLink[]>> = picked;

/** The text around and inside the brackets of an `at`. */
export function pickedParts(at: string): { before: string; phrase: string; after: string } {
  const [open, close] = [at.indexOf("["), at.lastIndexOf("]")];
  return { before: at.slice(0, open), phrase: at.slice(open + 1, close), after: at.slice(close + 1) };
}

/** The hand-picked link of one paragraph of the guide `slug`, as a span of that paragraph, if it has one. */
export function pickedSpan(slug: string, paragraph: string): { start: number; end: number; slug: string } | null {
  for (const { at, to } of Object.hasOwn(pickedLinks, slug) ? pickedLinks[slug] : []) {
    const { before, phrase, after } = pickedParts(at);
    const found = paragraph.indexOf(before + phrase + after);
    if (found >= 0) return { start: found + before.length, end: found + before.length + phrase.length, slug: to };
  }
  return null;
}

/** True when the guide `from` carries a hand-picked link to `to`. */
export const isPickedLink = (from: string, to: string) => Object.hasOwn(pickedLinks, from) && pickedLinks[from].some((link) => link.to === to);
