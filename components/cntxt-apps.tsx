/** The other Cntxt Labs apps, in this order, without AussieCamps. The company link stays in the footer's bottom row. */
const APPS = [
  { name: "Left", url: "https://getleft.app/" },
  { name: "txtpod", url: "https://txtpod.app/" },
  { name: "NoSnus", url: "https://nosnus.app/" },
  { name: "ftnss", url: "https://ftnss.app/" },
  { name: "KiwiCamping", url: "https://campingapp.nz/" },
  { name: "Levo", url: "https://omggg.wtf/levo/" },
] as const;

const LABELS: Record<string, string> = {
  en: "Other apps", de: "Weitere Apps", es: "Otras apps", "es-419": "Otras apps", fr: "Autres apps", it: "Altre app",
  nl: "Andere apps", pt: "Outras apps", "pt-br": "Outros apps", ja: "その他のアプリ", ko: "다른 앱", "zh-hans": "其他应用",
  "zh-hant": "其他 App", da: "Andre apps", sv: "Andra appar", nb: "Andre apper", cs: "Další aplikace", pl: "Inne aplikacje",
  id: "Aplikasi lainnya", ms: "Aplikasi lain", vi: "Ứng dụng khác", th: "แอปอื่น ๆ", tr: "Diğer uygulamalar",
  fi: "Muut sovellukset", hu: "További alkalmazások", el: "Άλλες εφαρμογές", sk: "Ďalšie aplikácie", sl: "Druge aplikacije",
  he: "אפליקציות נוספות",
};

/**
 * One item at the end of the footer's Explore column that opens the list of the other apps. A plain
 * <details>, so it needs no script. App names are never translated; the item's label is.
 */
export function CntxtApps({ locale = "en" }: { locale?: string }) {
  return (
    <details className="footer-apps">
      <summary>{LABELS[locale] || "Other apps"}</summary>
      <div className="footer-apps-list">{APPS.map((app) => <a href={app.url} key={app.name}>{app.name}</a>)}</div>
    </details>
  );
}
