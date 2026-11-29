/** The other Cntxt Labs apps, in this order, without AussieCamps. The company link stays in the footer's bottom row. */
const APPS = [
  { name: "Left", url: "https://getleft.app/" },
  { name: "txtpod", url: "https://txtpod.app/" },
  { name: "NoSnus", url: "https://nosnus.app/" },
  { name: "ftnss", url: "https://ftnss.app/" },
  { name: "KiwiCamping", url: "https://campingapp.nz/" },
  { name: "Levo", url: "https://omggg.wtf/levo/" },
] as const;

/** One footer column, shared by the English and the translated footers. App names are never translated. */
export function CntxtApps() {
  return <div><strong>Cntxt Labs</strong>{APPS.map((app) => <a href={app.url} key={app.name}>{app.name}</a>)}</div>;
}
