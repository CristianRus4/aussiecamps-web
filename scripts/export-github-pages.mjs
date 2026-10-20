import assert from "node:assert/strict";
import { access, cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { APP_STORE_URL } from "../lib/site.ts";
import { appStoreUrl } from "../lib/app-store.ts";
import { exportRoutes } from "../lib/routes.ts";
import { englishLocale, htmlLang, routedLocaleForSegment } from "../lib/locales.ts";
import { redirectProblems, redirectStub, redirects } from "../lib/redirects.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const output = resolve(root, "pages-dist");
// aussiecamps.app is a custom domain, so the site is served from the root. Only set
// PAGES_BASE_PATH when deploying to a project-page subpath instead.
const defaultLang = "en-AU";
const siteName = "AussieCamps";
const basePath = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
// Every published URL comes from the route manifest (lib/routes.ts), the same list the sitemaps,
// hreflang and generateStaticParams use. A route whose path ends in a file name is written as that
// file; every other route is a directory with an index.html.
const routes = exportRoutes();
const isFile = (path) => /\.[a-z0-9]+$/i.test(path);
const htmlRoutes = routes.filter((route) => !isFile(route.path) || route.path.endsWith(".html"));
const textRoutes = routes.filter((route) => isFile(route.path) && !route.path.endsWith(".html"));
/** The worker serves directory routes without their trailing slash. */
const requestPath = (path) => (path === "/" || isFile(path) ? path : path.replace(/\/$/, ""));
const targetFor = (path) => (isFile(path) ? resolve(output, path.slice(1)) : resolve(output, path.slice(1), "index.html"));

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(resolve(root, "dist/client"), output, { recursive: true });

const serverUrl = pathToFileURL(resolve(root, "dist/server/index.js"));
serverUrl.searchParams.set("pages-export", Date.now().toString());
const { default: worker } = await import(serverUrl.href);
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

// The root layout renders a single <html> element for every route, so localised pages inherited
// `lang="en-AU"`. Each route knows its own locale, so the tag is set from the registry here.
function prepareHtml(html, route) {
  return html
    .replace(/<html lang="[^"]*"/i, `<html lang="${htmlLang(route.locale)}"`)
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (script) => {
      const openingTag = script.slice(0, script.indexOf(">") + 1);
      // Structured data, the calculators (data-static-tools) and the analytics bootstrap
      // (data-static-keep) are the only scripts a static page needs. Everything else is the
      // runtime's own hydration and navigation code, which a static host cannot use.
      return /type="application\/ld\+json"|data-static-tools|data-static-keep/i.test(openingTag) ? script : "";
    })
    .replace(/<link\b[^>]*rel="modulepreload"[^>]*>/gi, "")
    .replace(/(href|src)="\/(?!\/)/g, `$1="${basePath}/`)
    .replace(/url\(\/(?!\/)/g, `url(${basePath}/`);
}

for (const route of htmlRoutes) {
  const response = await worker.fetch(new Request(`https://pages.local${requestPath(route.path)}`, { headers: { accept: "text/html" } }), env, ctx);
  assert.equal(response.status, 200, `Could not export ${route.path}`);
  const target = targetFor(route.path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, prepareHtml(await response.text(), route));
}

for (const route of textRoutes) {
  const response = await worker.fetch(new Request(`https://pages.local${route.path}`), env, ctx);
  assert.equal(response.status, 200, `Could not export ${route.path}`);
  const target = targetFor(route.path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, await response.text());
}

// Moved pages (lib/redirects.ts): a noindex meta-refresh stub with a canonical at each old path,
// written after every real page and never over one. Not in the manifest, so never in a sitemap.
const pagePaths = new Map(routes.filter((route) => route.kind !== "crawler").map((route) => [route.path, route]));
const redirectIssues = redirectProblems(redirects, { isRoute: (path) => pagePaths.has(path), isIndexable: (path) => pagePaths.get(path)?.indexable === true });
assert.deepEqual(redirectIssues, [], `lib/redirects.ts is invalid:\n- ${redirectIssues.join("\n- ")}`);
for (const [from, to] of Object.entries(redirects)) {
  const locale = routedLocaleForSegment(from.split("/")[1]);
  const target = targetFor(from);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, redirectStub(to, locale ? htmlLang(locale) : englishLocale.htmlLang).replace(/href="\//g, `href="${basePath}/`));
}

for (const name of await readdir(resolve(output, "assets"))) {
  if (name.endsWith(".js")) {
    await rm(resolve(output, "assets", name));
    continue;
  }
  if (!name.endsWith(".css")) continue;
  const path = resolve(output, "assets", name);
  const css = await readFile(path, "utf8");
  await writeFile(path, css.replace(/url\(\/(?!\/)/g, `url(${basePath}/`));
}

// A short, memorable download URL for print and link-in-bio. GitHub Pages cannot issue a 301, so
// this is the static equivalent: an immediate meta refresh, noindex so it never competes in search,
// and a real link for anything that ignores the refresh. It carries its own campaign token
// (`w_dl_en`); the canonical stays the clean store URL.
const downloadUrl = appStoreUrl({ placement: "dl" }).replace(/&/g, "&amp;");
await mkdir(resolve(output, "download"), { recursive: true });
await writeFile(resolve(output, "download/index.html"), `<!doctype html>
<html lang="${defaultLang}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${downloadUrl}">
<link rel="canonical" href="${APP_STORE_URL}">
<title>Download ${siteName}</title>
</head>
<body><p>Opening the App Store. <a href="${downloadUrl}" data-cta="dl">Continue to ${siteName} on the App Store</a>.</p></body>
</html>
`);

await writeFile(resolve(output, ".nojekyll"), "");
// GitHub Pages uses this file for unknown paths. Keep it a real 404 page rather than copying the
// homepage, which makes a missing URL look like a duplicate homepage to crawlers.
await writeFile(resolve(output, "404.html"), `<!doctype html>
<html lang="${defaultLang}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<title>Page not found | ${siteName}</title>
</head>
<body><main><h1>Page not found</h1><p><a href="${basePath || ""}/">Return to ${siteName}</a></p></main></body>
</html>
`);

// Without CNAME in the artifact GitHub Pages drops the aussiecamps.app custom domain on deploy.
if (!basePath) await cp(resolve(root, "CNAME"), resolve(output, "CNAME"));

const exportedHtml = [];
for (const route of htmlRoutes) {
  const html = await readFile(targetFor(route.path), "utf8");
  assert.doesNotMatch(html, /self\.__VINEXT|__VINEXT_RSC/, `${route.path} contains runtime navigation code`);
  if (basePath) assert.doesNotMatch(html, new RegExp(`(?:href|src)="/(?!/|${basePath.slice(1)}(?:/|"))`), `${route.path} contains a root-dependent internal URL`);
  exportedHtml.push([route.path, html]);
}

function localTarget(reference) {
  const clean = reference.split("#")[0].split("?")[0];
  if (!clean.startsWith(`${basePath}/`) || clean === `${basePath}/`) return clean === `${basePath}/` ? resolve(output, "index.html") : null;
  const local = clean.slice(basePath.length + 1);
  return /\.[a-z0-9]+$/i.test(local) ? resolve(output, local) : resolve(output, local, "index.html");
}

for (const [route, html] of exportedHtml) {
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = localTarget(match[1]);
    if (target) await access(target).catch(() => assert.fail(`${route} links to missing ${match[1]}`));
  }
}

console.log(`Exported ${htmlRoutes.length} HTML pages, ${textRoutes.length} crawler files and ${Object.keys(redirects).length} redirect stubs for ${basePath}.`);
