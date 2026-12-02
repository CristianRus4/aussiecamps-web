/** The other Cntxt Labs apps, in this order, without AussieCamps. The company link stays in the footer's bottom row. */
const APPS = [
  { name: "Left", url: "https://getleft.app/" },
  { name: "txtpod", url: "https://txtpod.app/" },
  { name: "NoSnus", url: "https://nosnus.app/" },
  { name: "ftnss", url: "https://ftnss.app/" },
  { name: "KiwiCamping", url: "https://campingapp.nz/" },
  { name: "Levo", url: "https://omggg.wtf/levo/" },
] as const;


/**
 * One item at the end of the footer's Explore column that opens the list of the other apps. A plain
 * <details>, so it needs no script. App names are never translated; the label is (`ui.otherApps`).
 */
export function CntxtApps({ label = "Other apps" }: { label?: string }) {
  return (
    <details className="footer-apps">
      <summary>{label}</summary>
      <div className="footer-apps-list">{APPS.map((app) => <a href={app.url} key={app.name}>{app.name}</a>)}</div>
    </details>
  );
}
