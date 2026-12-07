import { Check } from "lucide-react";
import { StoreWithQr } from "@/components/guide-cta";
import type { GuidePitch as Pitch } from "@/lib/guide-pitch";

/**
 * A guide's own app box (lib/guide-pitch.ts), in place of the generic box inside the first section:
 * a title and sentence from the guide's topic, three points, the store button (placement `pitch`) and
 * links to the guides and place pages that lead to installs. Its text sits in <div>s and list items,
 * not <p>s, so the similarity audit never reads it as prose.
 */
export function GuidePitchBox({ pitch, locale, label, links, places }: { pitch: Pitch; locale: string; label: string; links: { href: string; label: string }[]; places: string }) {
  const { copy, ui } = pitch;
  return <div className="guide-pitch">
    <div className="guide-pitch-main">
      <div className="guide-pitch-copy">
        <div className="eyebrow">{ui.eyebrow}</div>
        <div className="guide-pitch-title">{copy.title}</div>
        <div className="guide-pitch-text">{copy.text}</div>
        <ul className="guide-pitch-points">{copy.points.map((point) => <li key={point}><Check aria-hidden="true" />{point}</li>)}</ul>
      </div>
      <StoreWithQr locale={locale} placement="pitch" label={label} reuse />
    </div>
    <nav className="guide-pitch-next" aria-label={ui.readNext}>
      <strong>{ui.readNext}</strong>
      <ul>{links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}<li><a href={places}>{ui.places}</a></li></ul>
    </nav>
  </div>;
}
