import type { Metadata } from "next";
import { siteConfig } from "@/site.config";
import { branches } from "@/data/branches";
import { absoluteUrl } from "@/lib/utils";

export function pageMetadata({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${siteConfig.fullName}`,
      description,
      url: absoluteUrl(path),
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.fullName,
    url: siteConfig.url,
    logo: absoluteUrl("/brand/logo.svg"),
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: Object.values(siteConfig.socials),
  };
}

/** One HairSalon (LocalBusiness) entity per branch */
export function branchesJsonLd() {
  return branches.map((b) => ({
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": absoluteUrl(`/contact#${b.id}`),
    name: `${siteConfig.fullName} – ${b.name}`,
    parentOrganization: { "@id": absoluteUrl("/#organization") },
    url: absoluteUrl("/contact"),
    image: absoluteUrl("/opengraph-image"),
    telephone: b.phone,
    priceRange: "Rs. 600 – Rs. 85,000",
    currenciesAccepted: siteConfig.currencyCode,
    paymentAccepted: "Cash, Credit Card, Koko, Mintpay",
    address: {
      "@type": "PostalAddress",
      streetAddress: b.street,
      addressLocality: b.locality,
      addressRegion: b.region,
      postalCode: b.postalCode,
      addressCountry: "LK",
    },
    geo: { "@type": "GeoCoordinates", latitude: b.geo.lat, longitude: b.geo.lng },
    hasMap: b.mapUrl,
    openingHoursSpecification: b.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek,
      opens: h.opens,
      closes: h.closes,
    })),
  }));
}
