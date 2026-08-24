import { siteConfig } from "../config/site.config";
import { openingHoursSchema } from "./hours";

/**
 * Strukturerad data av typen HairSalon. Det är den här informationen Google
 * använder för att visa öppettider, adress, karta och telefonnummer direkt i
 * sökresultatet – den viktigaste enskilda detaljen för lokal sökning.
 */
export function salonSchema() {
  const { contact, socials } = siteConfig;
  const base = siteConfig.url.replace(/\/$/, "");

  const sameAs = [socials.instagram, socials.facebook].filter(
    (link): link is string => Boolean(link),
  );

  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${base}/#salong`,
    name: siteConfig.salonName,
    description: siteConfig.description,
    url: base,
    telephone: contact.phoneHref,
    ...(contact.email ? { email: contact.email } : {}),
    image: `${base}${siteConfig.seo.ogImage}`,
    logo: `${base}${siteConfig.logo.onLight}`,
    priceRange: siteConfig.priceRange,
    currenciesAccepted: "SEK",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.street,
      postalCode: contact.postalCode,
      addressLocality: contact.city,
      addressCountry: contact.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.latitude,
      longitude: contact.geo.longitude,
    },
    openingHoursSpecification: openingHoursSchema(),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    hasMap: siteConfig.googleMapsLink,
    areaServed: { "@type": "City", name: contact.city },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tjänster och priser",
      itemListElement: siteConfig.services.map((service) => ({
        "@type": "Offer",
        name: service.name,
        description: service.description,
        price: service.price,
        priceCurrency: "SEK",
        category: service.category,
      })),
    },
  };
}

/** Grundläggande information om själva webbplatsen. */
export function websiteSchema() {
  const base = siteConfig.url.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base}/#webbplats`,
    url: base,
    name: siteConfig.salonName,
    inLanguage: siteConfig.locale,
    publisher: { "@id": `${base}/#salong` },
  };
}
