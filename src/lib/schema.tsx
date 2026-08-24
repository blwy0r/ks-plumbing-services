import { faqs, services, site } from "@/data/site";

/**
 * Structured data.
 *
 * Only fields backed by the business's published information are emitted.
 * Notably absent, and deliberately so:
 *   - aggregateRating / Review — the published testimonials carry no star
 *     ratings, and inventing them would misrepresent the business.
 *   - openingHours, priceRange, email, geo coordinates, sameAs — not published.
 */

const BASE = site.url;

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": `${BASE}/#business`,
  name: site.name,
  description: site.metaDescription,
  url: BASE,
  image: `${BASE}/images/bathroom-shower.jpg`,
  logo: `${BASE}/images/logo.png`,
  telephone: "+353 87 690 3590",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.locality,
    addressRegion: "LS",
    addressCountry: "IE",
  },
  areaServed: {
    "@type": "City",
    name: "Portlaoise",
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "County Laois",
    },
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Plumbing and heating services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.title,
        provider: { "@id": `${BASE}/#business` },
        areaServed: { "@type": "City", name: "Portlaoise" },
      },
    })),
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE}/#website`,
  name: site.name,
  url: BASE,
  publisher: { "@id": `${BASE}/#business` },
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${BASE}${crumb.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data) ? data : [data];
  return (
    <>
      {payload.map((entry, i) => (
        <script
          key={i}
          type="application/ld+json"
          // Structured data is generated from local, trusted constants only.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }}
        />
      ))}
    </>
  );
}
