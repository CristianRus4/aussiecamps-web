import { FaApple } from "react-icons/fa6";
import { appStoreUrl } from "@/lib/app-store";

/** The download line right under a page's opening answer (or a calculator's result): one sentence naming the feature, one button. */
export function AnswerCta({ text, label, locale, placement = "ans" }: { text: string; label: string; locale: string; placement?: "ans" | "result" }) {
  return <div className={placement === "result" ? "answer-cta result-cta" : "answer-cta"}>
    <p>{text}</p>
    <a className="store-button" href={appStoreUrl({ placement, locale })} data-cta={placement}><FaApple aria-hidden="true" /><span>{label}</span></a>
  </div>;
}
