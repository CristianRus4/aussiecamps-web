import assert from "node:assert/strict";
import { fork } from "node:child_process";
import { once } from "node:events";
import { access, cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { APP_STORE_URL, SITE_URL } from "../lib/site.ts";
import { appStoreUrl } from "../lib/app-store.ts";
import { exportRoutes } from "../lib/routes.ts";
import { retiredHubRedirects } from "../lib/hubs/retired.ts";
import { mergedGuideRedirects } from "../lib/merged-redirects.ts";
import { htmlLang, textDirection } from "../lib/locales.ts";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
// PAGES_DIST writes the export elsewhere; tests/publish-schedule.test.mjs exports a second copy with it.
const output = resolve(root, process.env.PAGES_DIST ?? "pages-dist");
// aussiecamps.app is a custom domain, so the site is served from the root. Only set
// PAGES_BASE_PATH when deploying to a project-page subpath instead.
const defaultLang = "en-AU";
const siteName = "AussieCamps";
const basePath = (process.env.PAGES_BASE_PATH ?? "").replace(/\/$/, "");
// Every published URL comes from the route manifest (lib/routes.ts), the same list the sitemaps,
// hreflang and generateStaticParams use. A route whose path ends in a file name is written as that
// file; every other route is a directory with an index.html.
// PAGES_ONLY=/places,/ exports just the routes under those prefixes, for a quick local preview.
const only = process.env.PAGES_ONLY?.split(",").filter(Boolean);
const routes = exportRoutes().filter((route) => !only || only.some((prefix) => prefix === "/" ? route.path === "/" : route.path.startsWith(prefix)));
const isFile = (path) => /\.[a-z0-9]+$/i.test(path);
const htmlRoutes = routes.filter((route) => !isFile(route.path) || route.path.endsWith(".html"));
const textRoutes = routes.filter((route) => isFile(route.path) && !route.path.endsWith(".html"));
/** The worker serves directory routes without their trailing slash. */
const requestPath = (path) => (path === "/" || isFile(path) ? path : path.replace(/\/$/, ""));
const targetFor = (path) => (isFile(path) ? resolve(output, path.slice(1)) : resolve(output, path.slice(1), "index.html"));

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(resolve(root, "dist/client"), output, { recursive: true });

// The built server runs in its own plain node process: this script runs under tsx, which must not load it
// (scripts/render-worker.mjs says why). An empty execArgv keeps tsx's loader out of the child.
const renderer = fork(resolve(root, "scripts/render-worker.mjs"), [], { cwd: root, execArgv: [] });
const stopped = once(renderer, "exit").then(([code, signal]) => { throw new Error(`The page renderer stopped early (${signal ?? `exit code ${code}`})`); });
stopped.catch(() => {});
await Promise.race([once(renderer, "message"), stopped]);
async function render(path, headers = {}) {
  const reply = once(renderer, "message");
  renderer.send({ path, headers });
  const [{ status, body }] = await Promise.race([reply, stopped]);
  assert.equal(status, 200, `Could not export ${path}${status === 0 ? `: ${body}` : ` (status ${status})`}`);
  return body;
}

// The root layout renders a single <html> element for every route, so localised pages inherited
// `lang="en-AU"`. Each route knows its own locale, so the tag (and dir="rtl" for right-to-left
// languages) is set from the registry here.
function prepareHtml(html, route) {
  const dir = textDirection(route.locale) === "rtl" ? ' dir="rtl"' : "";
  return html
    .replace(/<html lang="[^"]*"/i, `<html lang="${htmlLang(route.locale)}"${dir}`)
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

// /trip/ and /place/ carry what they show in the URL's hash, which the server never sees. The Smart App
// Banner's app-argument must be the whole URL, hash included, so the app opens that trip or place after an
// install: a script right after the banner meta, in <head>, sets it before the page renders.
const bannerHash = `<script data-static-tools>(function(){var m=document.querySelector('meta[name="apple-itunes-app"]');if(m&&location.hash)m.setAttribute("content",m.getAttribute("content").replace(/app-argument=([^,#]*)[^,]*$/,function(_,url){return "app-argument="+url+location.hash;}));})();</script>`;
const withBannerHash = (html, route) => {
  if (route.kind !== "trip" && route.kind !== "place-link") return html;
  const banner = html.match(/<meta name="apple-itunes-app"[^>]*>/);
  assert.ok(banner && /app-argument=/.test(banner[0]), `${route.path} has no Smart App Banner with an app-argument`);
  return html.replace(banner[0], `${banner[0]}${bannerHash}`);
};

for (const route of htmlRoutes) {
  const html = await render(requestPath(route.path), { accept: "text/html" });
  const target = targetFor(route.path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, withBannerHash(prepareHtml(html, route), route));
}

for (const route of textRoutes) {
  const text = await render(route.path);
  const target = targetFor(route.path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, text);
}
renderer.disconnect();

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

// Retired hubs (lib/hubs/retired.ts): their URLs were live, so each still answers, sending the reader
// on to the state's camping hub; noindex, with a canonical to the new page. Merged guides
// (lib/merged-guides.ts) are sent to the guide that replaced them the same way.
if (!only) for (const { from, to, locale } of [...retiredHubRedirects(), ...mergedGuideRedirects()]) {
  const target = `${SITE_URL}${to}`;
  await mkdir(resolve(output, from.slice(1)), { recursive: true });
  await writeFile(resolve(output, from.slice(1), "index.html"), `<!doctype html>
<html lang="${htmlLang(locale)}" dir="${textDirection(locale)}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0; url=${to}">
<link rel="canonical" href="${target}">
<title>${siteName}</title>
</head>
<body><p><a href="${to}">Continue to ${siteName}</a>.</p></body>
</html>
`);
}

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


function localTarget(reference) {
  const clean = reference.split("#")[0].split("?")[0];
  if (!clean.startsWith(`${basePath}/`) || clean === `${basePath}/`) return clean === `${basePath}/` ? resolve(output, "index.html") : null;
  const local = clean.slice(basePath.length + 1);
  return /\.[a-z0-9]+$/i.test(local) ? resolve(output, local) : resolve(output, local, "index.html");
}

// The place pages the Cloudflare Worker serves (docs/places-cloudflare.md) are not in this export. The dump
// point and rest area hubs link to theirs (lib/data/hub-place-paths.json), the state pages and hubs link
// the listings by type, and every place page links its nearest indexable dump points (both in
// lib/data/place-directory.json: `indexed` holds the indexable Worker pages).
const directory = JSON.parse(await readFile(resolve(root, "lib/data/place-directory.json"), "utf8"));
const listingPaths = directory.states.flatMap((state) => state.listings.map((slug) => `/places/${state.slug}/${slug}`));
const workerPages = new Set([...Object.values(JSON.parse(await readFile(resolve(root, "lib/data/hub-place-paths.json"), "utf8"))), ...listingPaths, ...directory.indexed]
  .map((path) => resolve(output, `${basePath}${path}`.slice(basePath.length + 1).replace(/\/$/, ""), "index.html")));

// One page at a time: holding every exported page in memory at once ran the export out of heap.
const checked = new Set();
for (const route of htmlRoutes) {
  const html = await readFile(targetFor(route.path), "utf8");
  assert.doesNotMatch(html, /self\.__VINEXT|__VINEXT_RSC/, `${route.path} contains runtime navigation code`);
  if (basePath) assert.doesNotMatch(html, new RegExp(`(?:href|src)="/(?!/|${basePath.slice(1)}(?:/|"))`), `${route.path} contains a root-dependent internal URL`);
  if (only) continue;
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = localTarget(match[1]);
    if (!target || checked.has(target)) continue;
    await access(target).catch(() => workerPages.has(target) || assert.fail(`${route.path} links to missing ${match[1]}`));
    checked.add(target);
  }
}

console.log(`Exported ${htmlRoutes.length} HTML pages and ${textRoutes.length} crawler files for ${basePath}.`);
