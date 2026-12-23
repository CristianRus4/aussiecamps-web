/**
 * Renders the built site's pages for scripts/export-github-pages.mjs, which forks this file.
 *
 * It must run under plain node. tsx rewrites every .js file it imports, and rewriting the built server,
 * one file of more than 120 MB, took over 14 GB: nearly all the memory of the machine that builds the
 * site. Plain node loads the same file in under 1 GB.
 *
 * It answers one request at a time: { path, headers } with { status, body }.
 */
if (!process.send) throw new Error("scripts/export-github-pages.mjs runs this file; it does nothing on its own");

const { default: worker } = await import(new URL("../dist/server/index.js", import.meta.url).href);
const env = { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } };
const ctx = { waitUntil() {}, passThroughOnException() {} };

process.on("message", async ({ path, headers }) => {
  try {
    const response = await worker.fetch(new Request(`https://pages.local${path}`, { headers }), env, ctx);
    process.send({ status: response.status, body: await response.text() });
  } catch (error) {
    process.send({ status: 0, body: String(error?.stack ?? error) });
  }
});
process.on("disconnect", () => process.exit(0));
process.send({ ready: true });
