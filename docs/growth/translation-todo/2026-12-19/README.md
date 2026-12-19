# Translation batch, 19 December 2026

Four AussieCamps guides were reworked: each now opens with a dated 2026 and 2027 table with named sources, and a few sentences were updated.

- cigarette-prices-australia
- smoking-vaping-rules-australia
- speed-limits-australia-visitors
- alcohol-coffee-drink-prices-australia

Each live locale has `<code>.todo.json` here with only the strings to translate (about 164 strings, 1,700 words). Translate one locale per session.

## Steps for one locale

1. Start from branch `claude/project-thread-leotgy` (pull it first). Make a branch `translate/a-<code>-1219`.
2. Read `docs/translation-style/<code>.md` if it exists, and the "House rules" in `docs/TRANSLATIONS.md`.
3. Read `<code>.todo.json`. For each string, write a natural translation in the voice locals use, not a literal one.
   - Where an item has `previous`, that is the old translation of a sentence whose English was edited: keep its wording and change only what the English changed.
   - For table cells and headings in the same guide, keep terms consistent with the rest of that guide in `lib/translations/<code>.json`.
   - Keep every `<a data-guide="...">` and `<a data-sister="...">` tag and its slug exactly, around the natural phrase.
   - Keep every money amount's value (write it in your language's decimal style if you like), dates as real dates, `km/h`, `mL`, `g`, `kg`.
   - Never translate "AussieCamps". Keep official body names (Australian Taxation Office, Australian Border Force, NSW Rural Fire Service, Queensland Government, Transport for NSW, My Licence SA, NT Government, Tourism Australia, Office of Drug Control, Therapeutic Goods Administration, Department of Health) and state names in English, as the rest of the locale does.
   - No em dashes.
4. Write `<code>.done.json` in this folder: one flat JSON object, `{ "<key>": "<translation>", ... }`, with every key from the todo file.
5. Run from the repo root (no npm install needed):

   ```bash
   node scripts/translation-todo.mjs apply <code> docs/growth/translation-todo/2026-12-19
   node scripts/translations-stamp.mjs --locale <code>
   ```

   Fix anything the first command lists and run it again.
6. Commit only `lib/translations/<code>.json` and `lib/translations/meta/<code>.json` (not the done file) with the message `Translations (<code>): dated 2026 and 2027 tables in the smoking, cigarette, alcohol and speed guides`, and push the branch `translate/a-<code>-1219` to origin. Never push to main.
7. Reply with one line: the locale, the commit hash, and "machine translated, not reviewed by a person".
