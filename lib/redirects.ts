import { SITE_URL } from "@/lib/site";

/**
 * Moved pages.
 *
 * GitHub Pages cannot send a 301, so a page that moves leaves a stub at its old path: noindex, an
 * immediate meta refresh, a canonical naming the new URL and a plain link for anything that ignores
 * the refresh. Google treats a zero-second meta refresh as a permanent redirect and the canonical
 * confirms it, so the old URL's signals pass to the new one instead of ending in a 404.
 *
 * Map the old path to the new one, both as served (trailing slash, or the .html file name):
 *
 *   "/guides/old-slug/": "/guides/new-slug/",
 *
 * The static exporter writes the stubs (after every real page, so a stub can never overwrite one),
 * they stay out of the sitemaps and hreflang, and scripts/audit-seo.mjs checks each one. A URL in
 * docs/growth/ranking-urls.txt must never be listed here: those pages keep their URL.
 */
export const redirects: Record<string, string> = {};

const servedPath = /^\/(?:[a-z0-9-]+\/)*(?:[a-z0-9-]+\.html)?$/;

/**
 * Problems with the map; the exporter refuses to run while there are any. `isRoute` says whether a
 * path is still published (in the route manifest), `isIndexable` whether it is an indexable page: a
 * redirect must land on one, or the moved page's signals go nowhere.
 */
export function redirectProblems(
  map: Record<string, string>,
  { isRoute, isIndexable }: { isRoute: (path: string) => boolean; isIndexable: (path: string) => boolean },
): string[] {
  const problems: string[] = [];
  for (const [from, to] of Object.entries(map)) {
    if (!servedPath.test(from)) problems.push(`${from}: the old path must end in / or .html`);
    if (!servedPath.test(to)) problems.push(`${from}: the new path ${to} must end in / or .html`);
    if (from === to) problems.push(`${from}: redirects to itself`);
    if (map[to]) problems.push(`${from}: redirects to ${to}, which redirects again; point it at the final page`);
    if (isRoute(from)) problems.push(`${from}: is still a published page; remove the page or the redirect`);
    if (!isIndexable(to)) problems.push(`${from}: redirects to ${to}, which is not an indexable page`);
  }
  return problems;
}

/** The stub written at the old path. `lang` is the <html lang> of the old path's language. */
export function redirectStub(to: string, lang: string): string {
  const url = `${SITE_URL}${to}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${url}">
<link rel="canonical" href="${url}">
<title>Moved | AussieCamps</title>
</head>
<body><p>This page has moved to <a href="${to}">${url}</a>.</p></body>
</html>
`;
}
