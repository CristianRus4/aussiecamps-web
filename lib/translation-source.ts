import { answerCtaStrings, resultCtaStrings, consentStrings, guidePitchStrings, introCtaStrings, pitchUiStrings, staticPages, summerStrings, toolStrings, uiStrings } from "@/lib/source-strings";
import { translatableArticles } from "@/lib/localized";
import { markGuideLinks } from "@/lib/internal-links";
import type { Article } from "@/lib/site";

/**
 * The complete English source a translator works from, in the exact shape of a locale file. Written
 * to lib/translations/en.json by `npm run translations:source`; `npm run content:check` fails when the
 * committed en.json no longer matches it.
 */
const forTranslation = (article: Article) => ({
  title: article.title,
  description: article.description,
  region: article.region,
  imageAlt: article.imageAlt,
  intro: article.intro,
  sections: article.sections.map((part) => ({ heading: part.heading, body: markGuideLinks(part.body, article.slug), tips: part.tips ?? [], ...(part.table && { table: { caption: part.table.caption, head: part.table.head, rows: part.table.rows } }) })),
  faq: (article.faq ?? []).map(([question, answer]) => [question, answer]),
  sources: (article.sources ?? []).map((source) => ({ label: source.label })),
  priceTable: article.priceTable ? { note: article.priceTable.note, rows: article.priceTable.rows.map((row) => ({ label: row.label, unit: row.unit ?? "" })) } : null,
});

export function translationSource() {
  return {
    locale: "en",
    ui: uiStrings,
    // Its own namespace: these never gate publishing (see consentStrings in lib/source-strings.ts).
    consent: consentStrings,
    summer: summerStrings,
    // The calculator pages' own namespace (lib/tools/strings.ts). Optional per locale: a tool whose
    // strings are not complete stays English and noindex, and never gates anything else.
    tools: { common: toolStrings.common, tools: toolStrings.tools },
    // The download line under a page's opening answer (lib/answer-cta.ts). Optional per locale.
    answerCta: answerCtaStrings,
    // The line and button right under a calculator's result (lib/answer-cta.ts). Optional per locale.
    resultCta: resultCtaStrings,
    // The app sentence at the end of a guide's first paragraph (lib/intro-cta.ts). Optional per
    // locale; keep the <a>…</a> around the linked words.
    introCta: introCtaStrings,
    // The app box inside the first section of the guides that rank but rarely lead to installs
    // (lib/guide-pitch.ts). Optional per locale: translate pitchUi and a guide's whole entry, title, text
    // and exactly three points, or leave both out. No markup.
    pitchUi: pitchUiStrings,
    guidePitch: guidePitchStrings,
    // `id` is a fixed anchor, not copy, so translators never see it.
    pages: Object.fromEntries(Object.entries(staticPages).map(([kind, page]) => [kind, { ...page, sections: page.sections.map((section) => ({ heading: section.heading, paragraphs: section.paragraphs })) }])),
    articles: Object.fromEntries(translatableArticles.map((article) => [article.slug, forTranslation(article)])),
  };
}

export const translationSourceText = () => `${JSON.stringify(translationSource(), null, 2)}\n`;
