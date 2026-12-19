import { GA_MEASUREMENT_ID } from "@/lib/site";

/**
 * Website analytics: GA4 behind Google Consent Mode v2.
 *
 * The site is a static export with every script stripped except the ones it marks to keep, so the
 * whole of analytics is one inline script (`data-static-keep="analytics"`, rendered early in <body>
 * by the root layout). It:
 *
 * 1. sets the Consent Mode defaults before anything else: everything denied in the EEA, the UK and
 *    Switzerland; elsewhere only `analytics_storage` granted; ad storage, ad user data and ad
 *    personalisation denied everywhere;
 * 2. re-applies a visitor's stored choice (localStorage, so no cookie is needed to remember "no");
 * 3. loads gtag.js and configures GA4 with Google signals and ad personalisation off, tagging the
 *    page with the `data-*` attributes the page put on <main>;
 * 4. shows the consent bar only to visitors with no stored choice whose time zone is in Europe
 *    (Google's own per-region default above is the backstop when the time zone is wrong), and
 *    reopens it from the footer's "Privacy choices" link;
 * 5. sends `app_store_click` for every App Store link through one delegated listener, and exposes
 *    `window.acTrack(name, params)` for tools and other pages to send their own events.
 *
 * With GA_MEASUREMENT_ID empty none of this renders: no script, no bar, no link.
 */
export const analyticsEnabled = GA_MEASUREMENT_ID !== "";

/** Where a refusal must be the default: the 27 EU states, the rest of the EEA, the UK and CH. */
export const consentRegions = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV", "LT",
  "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
  "IS", "LI", "NO", "GB", "CH",
  // EU outermost regions and territories Google geolocates under their own codes, the Crown
  // dependencies and Gibraltar (their own GDPR-style laws) and the European microstates.
  "RE", "GP", "MQ", "GF", "YT", "MF", "AX", "GI", "JE", "GG", "IM", "MC", "AD", "SM", "VA",
] as const;

export const CONSENT_STORAGE_KEY = "ac_consent";

/** The kinds of page the site has, as `data-page-kind` on <main> and `page_kind` in GA4. */
export type PageKind = "home" | "guide" | "guides" | "tools" | "support" | "legal" | "hub" | "tool" | "place" | "places" | "trip" | "place-link";

/**
 * The attributes every page puts on its <main>, read by the analytics script for page-level
 * dimensions. `locale` is `en` for English. `category` is always the English category name so
 * reports group the same guide across languages.
 */
export function mainData({ kind, locale = "en", slug, category }: { kind: PageKind; locale?: string; slug?: string; category?: string }) {
  return {
    "data-page-kind": kind,
    "data-locale": locale,
    ...(slug ? { "data-slug": slug } : {}),
    ...(category ? { "data-category": category } : {}),
  };
}

/**
 * The inline bootstrap. Kept ES5 so it runs on any browser that can render the page.
 *
 * Headless crawlers that report a screen no real display has (square, like 1366 × 1366 or
 * 1600 × 1600, or 1280 × 1200) get nothing: no tag, no events, only a no-op `acTrack`. In November
 * 2026 they were most of KiwiCamping's GA4 users, from Singapore and China, with no engagement. *
 * The same goes for the automated browsers that made up most of the "Direct" sessions in December
 * 2026 (2 to 8% engaged, 0 to 5 seconds): a browser that says it is automated (`navigator.webdriver`),
 * headless Chrome's default window sizes (800 × 600, 1600 × 1200), the phones Chrome's device
 * emulation pretends to be (Android 6.0, iOS 13.2.3, neither able to run a current browser) and a
 * mainland China time zone. China was 60% of each site's Direct users with under 1% engaged and
 * no App Store clicks; Google search does not reach there, so real readers are a handful at most.
 * Hong Kong, Taipei and Chinese-speaking readers elsewhere are unaffected.
 */
export function analyticsBootstrap(measurementId: string = GA_MEASUREMENT_ID): string {
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) throw new Error(`Invalid GA4 measurement ID: ${measurementId}`);
  const denied = `ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"`;
  return `(function(){
var w=window,d=document,ID=${JSON.stringify(measurementId)},KEY=${JSON.stringify(CONSENT_STORAGE_KEY)};
var sw=w.screen&&w.screen.width,sh=w.screen&&w.screen.height,nv=w.navigator||{},ua=nv.userAgent||"",tz0="";
try{tz0=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
if(nv.webdriver||(sw>=1000&&sw===sh)||(sw===1280&&(sh===1200||sh===1600))||(sw===800&&sh===600)||(sw===1600&&sh===1200)||/HeadlessChrome|Android 6\\.0|iPhone OS 13_2_3 /.test(ua)||/^(Asia\\/(Shanghai|Chongqing|Chungking|Harbin|Urumqi|Kashgar)|PRC)$/.test(tz0)){w.acTrack=function(){};return;}
var dl=w.dataLayer=w.dataLayer||[];
function gtag(){dl.push(arguments);}
w.gtag=gtag;
gtag("consent","default",{${denied},analytics_storage:"denied",region:${JSON.stringify(consentRegions)},wait_for_update:500});
gtag("consent","default",{${denied},analytics_storage:"granted"});
var stored=null;
try{stored=w.localStorage.getItem(KEY);}catch(e){}
if(stored!=="granted"&&stored!=="denied")stored=null;
if(stored)gtag("consent","update",{analytics_storage:stored});
if(!stored&&europe())gtag("consent","update",{analytics_storage:"denied"});
gtag("js",new Date());
var s=d.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+ID;
(d.head||d.documentElement).appendChild(s);
function page(){var m=d.querySelector("main"),x=(m&&m.dataset)||{};return{page_kind:x.pageKind||"",site_locale:x.locale||"",guide_slug:x.slug||"",guide_category:x.category||"",page_location:x.pageLocation||""};}
function europe(){try{var z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";return z.indexOf("Europe/")===0||/^(Atlantic\\/(Canary|Madeira|Azores|Reykjavik)|Asia\\/(Nicosia|Famagusta)|Africa\\/Ceuta|America\\/(Guadeloupe|Martinique|Cayenne|Marigot)|Indian\\/(Reunion|Mayotte))$/.test(z);}catch(e){return false;}}
function show(open){var b=d.querySelector("[data-consent-bar]");if(!b)return;b.hidden=!open;d.documentElement.classList.toggle("consent-open",open);}
function clearCookies(){try{var h=(w.location&&w.location.hostname)||"";String(d.cookie||"").split(";").forEach(function(c){var n=c.split("=")[0].trim();if(/^_ga(_|$)/.test(n))["",h,"."+h.replace(/^www\\./,"")].forEach(function(dom){d.cookie=n+"=; Max-Age=0; path=/"+(dom?"; domain="+dom:"");});});}catch(e){}}
function choose(value){stored=value;try{w.localStorage.setItem(KEY,value);}catch(e){}gtag("consent","update",{analytics_storage:value});if(value==="denied")clearCookies();show(false);}
w.acTrack=function(name,params){var p=page(),o={site_locale:p.site_locale,page_kind:p.page_kind};if(params)for(var k in params)if(Object.prototype.hasOwnProperty.call(params,k))o[k]=params[k];gtag("event",name,o);};
function ready(){
var p=page();
var c={allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:34128000,content_group:p.page_kind,page_kind:p.page_kind,site_locale:p.site_locale};
// A live link's id is its only key: its page reports the path without it.
if(p.page_location)c.page_location=w.location.origin+p.page_location;
gtag("config",ID,c);
if(!stored&&europe())show(true);
d.addEventListener("click",function(e){
var t=e.target,c=t&&t.closest?t.closest("[data-consent-choice],[data-consent-open]"):null;
if(c){if(c.hasAttribute("data-consent-open")){e.preventDefault();show(true);}else{choose(c.getAttribute("data-consent-choice")==="granted"?"granted":"denied");}return;}
var a=t&&t.closest?t.closest('a[href*="apps.apple.com"]'):null;
if(!a)return;
var ct="";try{ct=new URL(a.href).searchParams.get("ct")||"";}catch(e){}
var q=page();
gtag("event","app_store_click",{placement:a.getAttribute("data-cta")||"",site_locale:q.site_locale,page_kind:q.page_kind,guide_slug:q.guide_slug,guide_category:q.guide_category,campaign_token:ct,link_url:a.href,transport_type:"beacon"});
});
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",ready);else ready();
})();`;
}
