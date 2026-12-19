#!/usr/bin/env node
/**
 * Small, targeted translation batches: when a few guides change, a translator should not have to
 * read or rewrite a whole 4 MB locale file. A batch folder holds one `<code>.todo.json` per locale,
 * listing only the strings that are new or whose English changed:
 *
 *   { "locale": "de", "strings": [{ "key": "articles.<slug>.sections[0].body[1]", "en": "...", "previous": "..." }] }
 *
 * `previous` is the old translation of a string whose English was edited: keep its wording and
 * change only what the English changed. The translator writes `<code>.done.json` next to it, a flat
 * object `{ "<key>": "<translation>" }`, and runs:
 *
 *   node scripts/translation-todo.mjs apply <code> <batch folder>
 *
 * which checks the translations (every key filled, links, product name, money amounts, no em dashes)
 * and writes them into lib/translations/<code>.json. Then stamp the locale with
 * `node scripts/translations-stamp.mjs --locale <code>`. Neither step needs npm install. The full
 * check (`npm run content:check`, strict per locale) still runs before anything reaches main.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

/** `articles.slug.sections[0].table.rows[2][1]` → ["articles", "slug", "sections", 0, "table", "rows", 2, 1] */
export const parseKey = (key) => [...key.matchAll(/([^.[\]]+)|\[(\d+)\]/g)].map((match) => (match[2] === undefined ? match[1] : Number(match[2])));

const links = (text) => [...text.matchAll(/<a data-(guide|sister)="([^"]+)">/g)].map((match) => `${match[1]}:${match[2]}`).sort().join(",");
const brand = (text) => (text.match(/AussieCamps/g) ?? []).length;
/** Digits of each money amount, so 1,234.50 and 1.234,50 and 1 234,50 all read 123450. */
const amounts = (text) => [...text.matchAll(/(?:A\$|AU\$|\$)\s?(\d[\d.,\u00a0\u202f ]*\d|\d)/g)].map((match) => match[1].replace(/\D/g, ""));
const digitRuns = (text) => new Set([...text.matchAll(/\d[\d.,\u00a0\u202f ]*\d|\d/g)].map((match) => match[0].replace(/\D/g, "")));

export function check(todo, done) {
  const problems = [];
  for (const { key, en } of todo.strings) {
    const value = done[key];
    if (typeof value !== "string" || !value.trim()) { problems.push(`${key}: missing`); continue; }
    if (/\u2014/.test(value)) problems.push(`${key}: em dash`);
    if (links(en) !== links(value)) problems.push(`${key}: link markup differs from the English (${links(en) || "none"})`);
    if (brand(en) !== brand(value)) problems.push(`${key}: "AussieCamps" appears ${brand(value)} times, English has ${brand(en)}`);
    const have = digitRuns(value);
    for (const amount of amounts(en)) if (!have.has(amount)) problems.push(`${key}: amount with digits ${amount} from the English is missing or changed`);
  }
  const known = new Set(todo.strings.map((item) => item.key));
  for (const key of Object.keys(done)) if (!known.has(key)) problems.push(`${key}: not in the batch`);
  return problems;
}

export function apply(code, folder) {
  const todoPath = resolve(folder, `${code}.todo.json`);
  const donePath = resolve(folder, `${code}.done.json`);
  if (!existsSync(donePath)) throw new Error(`No ${donePath}: write the translations there first.`);
  const todo = JSON.parse(readFileSync(todoPath, "utf8"));
  const done = JSON.parse(readFileSync(donePath, "utf8"));
  const problems = check(todo, done);
  if (problems.length) {
    console.error(`${code}: ${problems.length} problem(s), nothing written:\n- ${problems.join("\n- ")}`);
    process.exit(1);
  }
  const localePath = resolve(root, "lib/translations", `${code}.json`);
  const document = JSON.parse(readFileSync(localePath, "utf8"));
  for (const { key } of todo.strings) {
    const path = parseKey(key);
    let node = document;
    for (const part of path.slice(0, -1)) {
      if (node[part] === undefined) throw new Error(`${key}: ${part} is missing in ${code}.json`);
      node = node[part];
    }
    node[path.at(-1)] = done[key];
  }
  writeFileSync(localePath, `${JSON.stringify(document, null, 2)}\n`);
  console.log(`${code}: wrote ${todo.strings.length} string(s). Next: node scripts/translations-stamp.mjs --locale ${code}`);
}

const [command, code, folder] = process.argv.slice(2);
if (command === "apply" && code && folder) apply(code, resolve(process.cwd(), folder));
else if (command) {
  console.error("Usage: node scripts/translation-todo.mjs apply <locale> <batch folder>");
  process.exit(1);
}
