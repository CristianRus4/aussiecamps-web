import Link from "next/link";
import { PlaceMap } from "@/components/places/place-map";
import { Images, MapPin, Star } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GuideEndCta, GuideSideCard, StoreWithQr } from "@/components/guide-cta";
import { mainData } from "@/lib/analytics";
import { SITE_URL } from "@/lib/site";
import { uiStrings } from "@/lib/source-strings";
import { mapLabel, feeLabel, isCampingType, nearbyPlaces, parkHubPath, photoUrl, placePath, placesPath, placeStatePath, stateHubPath, typeLabel, type Place } from "@/lib/places";
import { placeQuestions, placeSummary } from "@/lib/places-copy";
import { placeGuides, rulesGuideFor } from "@/lib/place-guides";
import { isDumpPoint, kmText, nearbyDumpPoints, nearestWater } from "@/lib/place-points";
import { LinkList } from "@/components/places/listing";
import { kmText as factKm, nearestTown, pageIndexable, priceLines, priceSource, prosAndCons } from "@/lib/place-facts";
import { Check, X } from "lucide-react";
import { appStoreUrl } from "@/lib/app-store";
import { appLink, openAppScript } from "@/lib/open-app";
import { articles, getArticle, sitePath } from "@/lib/site";

/**
 * One place page. Every part that has more in the app (description, facilities, fees) shows a little
 * and fades out; the description ends on the page's one store button, so the rest is one tap away in
 * AussieCamps. Holiday parks lead with the booking banner on our BookEasy agent link.
 */
function Faded({ children, openApp, qr }: { children: React.ReactNode; openApp?: string; qr?: string }) {
  return <div className="pl-fade">
    <div className="pl-fade-body">{children}</div>
    {openApp && <div className="pl-fade-cta"><StoreWithQr locale="en" placement="place" label={uiStrings.download} openApp={openApp} qr={qr} reuse /></div>}
  </div>;
}

function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return <span className="pl-stars" role="img" aria-label={`${value} out of 5 stars`}>
    {[0, 1, 2, 3, 4].map((index) => index < full ? <Star key={index} className="on" aria-hidden="true" /> : index === full && half ? <span key={index} className="pl-star-half" aria-hidden="true"><Star /><Star className="on" /></span> : <Star key={index} aria-hidden="true" />)}
  </span>;
}

/** Google Maps by default; the page script swaps in Apple Maps on an iPhone or iPad. */
function MapsButton({ place }: { place: Place }) {
  const google = `https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`;
  const apple = `https://maps.apple.com/?ll=${place.lat},${place.lng}&q=${encodeURIComponent(place.name)}`;
  return <a className="store-button pl-maps" href={google} data-apple-maps={apple} rel="nofollow noopener" target="_blank"><MapPin aria-hidden="true" /><span>Open in Maps</span></a>;
}
const mapsScript = `(function(){if(/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1)){document.querySelectorAll("[data-apple-maps]").forEach(function(a){a.href=a.getAttribute("data-apple-maps");});}})();`;

export function PlacePage({ place }: { place: Place }) {
  const type = typeLabel(place);
  const where = place.park ?? place.locality ?? place.stateName;
  const url = `${SITE_URL}${placePath(place)}`;
  const openApp = appLink(placePath(place));
  const nearby = nearbyPlaces(place);
  const dumpPoints = nearbyDumpPoints(place);
  const parkHub = parkHubPath(place);
  const stateHub = stateHubPath({ slug: place.stateSlug });
  const fee = feeLabel(place.fee);
  const summary = placeSummary(place);
  const questions = placeQuestions(place);
  const rulesGuide = articles.find((article) => article.slug === rulesGuideFor(place.state));
  const guides = placeGuides(place).flatMap((slug) => getArticle(slug) ?? []);
  const shown = place.photos.length >= 5 ? 5 : place.photos.length >= 3 ? 3 : place.photos.length;
  const camping = isCampingType(place.type);
  // A few places have no coordinates (the app still opens them by id): their page has no map.
  const located = Number.isFinite(place.lat) && Number.isFinite(place.lng);
  const morePhotos = place.photoCount - shown;
  const price = priceLines(place);
  const source = priceSource(place);
  const priceGuide = place.type === "holiday_park" ? getArticle("holiday-park-prices-australia-2026") : undefined;
  const town = located ? nearestTown(place) : undefined;
  const water = located && place.type === "campground" && !place.amenities.some((amenity) => /drinking water/i.test(amenity)) ? nearestWater(place, 50) : undefined;
  const { pros, cons } = prosAndCons(place);
  const gettingThere = [place.road && { sealed: "Sealed road", unsealed: "Unsealed road", mixed: "Sealed and unsealed road" }[place.road],
    place.vehicle && { "2wd": "fine for 2WD vehicles", "4wd": "4WD only", "high-clearance-4wd": "high-clearance 4WD only", "walk-in": "walk-in only" }[place.vehicle],
    place.weather && { "all-weather": "open in all weather", "dry-only": "dry weather only", "4wd-when-wet": "4WD needed after rain", "snow-chains": "snow chains after snow" }[place.weather],
    place.maxVehicleLength && `vehicles up to ${place.maxVehicleLength} m`].filter(Boolean).join(", ");

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": place.type === "campground" || place.type === "holiday_park" ? "Campground" : place.type === "walking_track" || place.type === "historic_site" ? "TouristAttraction" : camping ? "Park" : "Place",
        "@id": `${url}#place`, name: place.name, url, description: summary.join(" "),
        image: place.photos.map(photoUrl),
        address: { "@type": "PostalAddress", ...(place.locality ? { addressLocality: place.locality } : {}), addressRegion: place.stateName, addressCountry: "AU" },
        ...(located ? { geo: { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng } } : {}),
        ...(place.park ? { containedInPlace: { "@type": "Park", name: place.park } } : {}),
        ...(place.amenities.length ? { amenityFeature: place.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) } : {}),
        ...(place.pets === 1 || place.pets === 0 ? { petsAllowed: place.pets === 1 } : {}),
        ...(fee === "Free" ? { isAccessibleForFree: true } : {}),
        ...(place.stars ? { starRating: { "@type": "Rating", ratingValue: place.stars, bestRating: 5 } } : {}),
      },
      ...(questions.length ? [{ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: questions.map((entry) => ({ "@type": "Question", name: entry.question, acceptedAnswer: { "@type": "Answer", text: entry.answer } })) }] : []),
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Places", item: `${SITE_URL}${placesPath()}` },
        { "@type": "ListItem", position: 2, name: place.stateName, item: `${SITE_URL}${placeStatePath({ slug: place.stateSlug })}` },
        { "@type": "ListItem", position: 3, name: place.name, item: url },
      ] },
    ],
  };

  return <>
    <Header openApp={openApp} />
    <main {...mainData({ kind: "place", slug: `${place.stateSlug}/${place.slug}`, category: type.one })}>
      <article className="pl-page">
        <div className="pl-wrap">
          <nav className="pl-crumbs" aria-label="Breadcrumb"><Link href={placesPath()}>Places</Link><span aria-hidden="true">/</span><Link href={placeStatePath({ slug: place.stateSlug })}>{place.stateName}</Link></nav>
          <header className="pl-header">
            <h1>{place.name}</h1>
            <p className="pl-meta">{place.stars ? <Stars value={place.stars} /> : null}<span>{type.one} in {where}</span>{place.closed && <span>Closed</span>}</p>
          </header>
          {shown > 0 && <div className={`pl-gallery pl-gallery-${shown}`}>
            {place.photos.slice(0, shown).map((file, index) => <img key={file} src={photoUrl(file)} alt={index === 0 ? `${place.name}, ${type.one.toLowerCase()} in ${place.stateName}` : `${place.name}, photo ${index + 1}`} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} decoding="async" referrerPolicy="no-referrer" />)}
            {morePhotos > 0 && shown > 1 && <a className="pl-more-photos" href={appStoreUrl({ placement: "place" })} data-cta="place" data-open-app={openApp}><Images aria-hidden="true" />+{morePhotos} photos in the app</a>}
          </div>}
          <div className="pl-layout">
            <div className="pl-main">
              {place.booking && <div className="pl-book-banner">
                <div><div className="eyebrow">Book your stay</div><div className="pl-book-title">Live prices and availability for your dates</div>{(place.checkIn || place.checkOut) && <div className="pl-book-times">{[place.checkIn && `Check-in from ${place.checkIn}`, place.checkOut && `check-out by ${place.checkOut}`].filter(Boolean).join(", ")}</div>}</div>
                <a className="store-button pl-book" href={place.booking} rel="sponsored nofollow noopener" target="_blank" data-book="bookeasy">Book now</a>
              </div>}
              <section>
                <h2>About {place.name}</h2>
                <p className="pl-summary">{summary.join(" ")}</p>
                {place.description ? <Faded openApp={openApp} qr={url}><p>{place.description}</p></Faded>
                  : <div className="pl-fade-cta"><StoreWithQr locale="en" placement="place" label={uiStrings.download} openApp={openApp} qr={url} reuse /></div>}
              </section>
              <section className="pl-glance">
                <h2>{place.name} at a glance</h2>
                <dl>
                  {price.length > 0 && <div><dt>Price</dt><dd>{price.join(" ")}{priceGuide && <> Our <Link href={sitePath(`/guides/${priceGuide.slug}`)}>holiday park price guide</Link> lists what parks charge by state.</>}{source && <small>{source.href ? <a href={source.href} rel="nofollow noopener" target="_blank">{source.text}</a> : source.text}</small>}</dd></div>}
                  {town && <div><dt>Nearest town</dt><dd>{town.name} (about {town.population.toLocaleString("en-AU")} people), {factKm(town.km)} in a straight line</dd></div>}
                  {water && <div><dt>Nearest water refill</dt><dd>{water.name}{water.locality && !water.name.includes(water.locality) ? `, ${water.locality}` : ""}, {factKm(water.km)}</dd></div>}
                  {gettingThere && <div><dt>Getting there</dt><dd>{gettingThere[0].toUpperCase()}{gettingThere.slice(1)}.</dd></div>}
                  {(place.checkIn || place.checkOut) && <div><dt>Check-in</dt><dd>{[place.checkIn && `From ${place.checkIn}`, place.checkOut && `check-out by ${place.checkOut}`].filter(Boolean).join(", ")}</dd></div>}
                </dl>
                <p className="pl-glance-note">Distances are straight-line from the map pin; by road they are longer. Towns are places of over 1,000 people (GeoNames).</p>
              </section>
              {(pros.length > 0 || cons.length > 0) && <section className="pl-proscons">
                <h2>Pros and cons</h2>
                <div>
                  {pros.length > 0 && <div className="pl-pros"><h3>Good</h3><ul>{pros.map((entry) => <li key={entry.text}><Check aria-hidden="true" />{entry.text}</li>)}</ul></div>}
                  {cons.length > 0 && <div className="pl-cons"><h3>Watch out for</h3><ul>{cons.map((entry) => <li key={entry.text}><X aria-hidden="true" />{entry.text}</li>)}</ul></div>}
                </div>
              </section>}
              {place.amenities.length > 0 && <section>
                <h2>Facilities</h2>
                <Faded><ul className="pl-amenities">{place.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul></Faded>
              </section>}
              {place.activities.length > 0 && <section>
                <h2>Things to do</h2>
                <Faded><ul className="pl-amenities">{place.activities.map((activity) => <li key={activity}>{activity}</li>)}</ul></Faded>
              </section>}
              {!place.booking && price.length === 0 && (camping || fee) && <section>
                <h2>Fees</h2>
                <Faded><p>{fee ? `${fee}. ` : ""}{camping ? "Fees change with the season and the site, and some sites must be booked ahead. AussieCamps shows the current fee, how to book and what each site offers." : ""}</p></Faded>
              </section>}
              <section>
                <h2>Location</h2>
                <p>{place.locality && `${place.locality}, `}{place.park && (parkHub ? <><Link href={parkHub}>{place.park}</Link>, </> : `${place.park}, `)}{stateHub ? <Link href={stateHub}>{place.stateName}</Link> : place.stateName}</p>
                {located && <PlaceMap points={nearby.map(({ place: other }) => [other.lng, other.lat] as [number, number])} labels={nearby.map(({ place: other }) => mapLabel(other))} focus={[place.lng, place.lat]} label={`${place.name} on the map`} precision={3} small><MapsButton place={place} /></PlaceMap>}
              </section>
              {nearby.length > 0 && <section>
                <h2>Nearby</h2>
                <ul className="pl-rows">{nearby.map(({ place: other, km }) => <li key={other.id}><Link href={placePath(other)}>
                  <img src={photoUrl(other.photos[1] ?? other.photos[0])} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
                  <span><strong>{other.name}</strong><small>{typeLabel(other).one} · {km < 1 ? "under 1" : Math.round(km)} km</small></span>
                </Link></li>)}</ul>
              </section>}
              {dumpPoints.length > 0 && <LinkList title={isDumpPoint(place) ? "Other dump points nearby" : "Dump points nearby"} links={dumpPoints.map((point) => ({ href: point.href!, label: `${point.name}${point.locality && !point.name.includes(point.locality) ? `, ${point.locality}` : ""} · ${kmText(point.km)}` }))} />}
              <LinkList title={`Guides for ${place.stateName}`} links={guides.map((guide) => ({ href: sitePath(`/guides/${guide.slug}`), label: guide.title }))} />
              {questions.length > 0 && <section className="pl-faq">
                <h2>Questions about {place.name}</h2>
                {questions.map((entry) => <details key={entry.question}><summary>{entry.question}<span aria-hidden="true">+</span></summary><p>{entry.answer}</p></details>)}
                {rulesGuide && <p className="pl-rules">Read the <Link href={`/guides/${rulesGuide.slug}/`}>camping rules for {place.stateName}</Link> before you go.</p>}
              </section>}
              {/* The licence of these sources requires the credit; other sources and the booking feed get none. */}
              {/CC BY/.test(place.credit) && <p className="pl-credit">© {place.credit}</p>}
              <GuideEndCta locale="en" placement="place" label={uiStrings.download} openApp={openApp} qr={url} eyebrow={uiStrings.takeRoad} title={uiStrings.savePlanTitle} text={uiStrings.savePlanText} />
            </div>
            <aside><GuideSideCard locale="en" placement="place" label={uiStrings.download} openApp={openApp} qr={url} eyebrow={uiStrings.downloadEyebrow} title={uiStrings.downloadTitle} /></aside>
          </div>
        </div>
      </article>
    </main>
    <Footer pageKey={`place:${place.stateSlug}/${place.slug}`} openApp={openApp} />
    {pageIndexable(place) && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />}
    <script data-static-tools dangerouslySetInnerHTML={{ __html: mapsScript }} />
    <script data-static-tools dangerouslySetInnerHTML={{ __html: openAppScript }} />
  </>;
}
