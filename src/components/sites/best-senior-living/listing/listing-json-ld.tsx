import { absUrl, breadcrumbLd, faqLd, jsonLdString } from "@/lib/seo";
import { routes } from "../data";
import { listingHref } from "../listing-card";
import { faqs, type ListingView } from "./view";

const MEDICAL = new Set(["Skilled nursing", "In-home care", "Hospice care"]);

/**
 * schema.org data for a listing profile: the provider (name, address, phone, map position, website),
 * the breadcrumb trail and the visible FAQs. Ratings are deliberately left out: Medicare star ratings
 * are not reviews, and we have no verified family reviews to describe.
 */
export function listingJsonLd(v: ListingView): object[] {
  const { l } = v;
  const url = absUrl(listingHref(l.slug));
  const provider = {
    "@context": "https://schema.org",
    "@type": MEDICAL.has(l.careTypes[0]) ? "MedicalBusiness" : "LocalBusiness",
    "@id": `${url}#provider`,
    name: l.name,
    url,
    description: `${l.careTypes.join(", ")} in ${l.city}, ${v.stateName}.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.address,
      addressLocality: l.city,
      addressRegion: l.state,
      postalCode: l.zip,
      addressCountry: "US",
    },
    ...(l.phone ? { telephone: l.phone } : {}),
    ...(l.geo ? { geo: { "@type": "GeoCoordinates", latitude: l.geo[0], longitude: l.geo[1] } } : {}),
    ...(v.website ? { sameAs: [v.website] } : {}),
    ...(l.partOf ? { parentOrganization: { "@type": "Organization", name: l.partOf } } : {}),
    knowsAbout: l.careTypes,
  };
  return [
    provider,
    breadcrumbLd([
      { label: "All communities", href: routes.communities },
      { label: v.stateName, href: v.statePath },
      { label: l.city, href: v.cityPath },
      { label: l.name, href: listingHref(l.slug) },
    ]),
    faqLd(faqs(v)),
  ];
}

export function ListingJsonLd({ v }: { v: ListingView }) {
  // JSON-LD has to be inlined; jsonLdString escapes "<".
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(listingJsonLd(v)) }} />;
}
