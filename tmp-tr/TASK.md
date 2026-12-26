# Translate the insurance, accident and medical cost guides

One worker handles one batch: some guides in one group of languages. English is in `tmp-tr/en/<slug>.json`, a flat object of key to text. For each language write `tmp-tr/out/<code>/<slug>.json` with exactly the same keys and the translated texts. Write nothing else and change no other file in the repository. Never build the site.

Before each language, skim `docs/translation-style/<code>.md` (es-419 uses es.md, pt-br uses pt.md; with no file, follow the tone of the newest guides in `lib/translations/<code>.json`).

Rules
- It must read as if a native travel writer wrote it. Do not follow the English sentence order when it sounds stiff.
- This is safety, money and legal advice. Keep the meaning exact: who pays, who is covered, "at least", "up to", "from", "usually", "strongly recommended" against "required". Never make advice sound more certain than the English.
- Emergency and helpline numbers, prices, dates and percentages stay exactly the same figures. Phone numbers keep their spacing. Currency stays in Australian or New Zealand dollars, written the way other guides in that language do.
- "Excess" is what the traveller pays first when something goes wrong (Selbstbeteiligung, franchise, franquicia, franchigia, eigen risico, 免責額 and so on). "Bond" is the deposit held on the card. Keep the two apart.
- Keep official names as they are: Medicare, ACC, PBS, CTP, Healthline, healthdirect, TAC, RACQ, NRMA, AA, Hato Hone St John, Wellington Free Ambulance, Home Affairs, Smartraveller, Triple Zero, 111 TXT. Explain a name in a few words in your language the first time, when the English does or when the reader could mistake it. Medicare here is Australia's public health scheme, not the US one. "Reciprocal health care agreement" is an agreement between two countries for health care.
- Subclass numbers and visa names: use the usual name in your language with the number.
- Keep every `<a ...>` tag with its attributes exactly, and translate the text inside. In `introCta` the text inside the tag keeps the app name.
- App names AussieCamps and KiwiCamping stay as they are, the same number of times.
- No long dashes (— or –) as punctuation. No idioms that do not exist in your language.
- `title`: what people in that language type into a search engine, under about 60 characters. `description`: about 140 to 160 characters (shorter in Japanese, Chinese and Korean).
- `sources[n].label`: keep the organisation's name, translate the rest.
- Say nothing about free or paid parts of the app and nothing about offline maps.

When a language is finished, read it through once as a reader, then run `node tmp-tr/check.mjs <code> <slug> ...` and fix what it lists. A listed number is fine only when your language must write it as a word; otherwise put it back. When all your languages pass, reply with one line per language and stop. Do not commit: the session that started you does that.
