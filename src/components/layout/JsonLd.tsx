import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** Dades estructurades del negoci (cercadors i assistents). */
export function JsonLd({ locale, t }: { locale: Locale; t: Dictionary }) {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: site.name,
      description: t.meta.description,
      url: `${site.url}/${locale}`,
      telephone: "+34 931 156 344",
      email: site.email,
      legalName: site.legal.name,
      taxID: site.legal.nif,
      founder: { "@type": "Person", name: site.ceo.fullName, jobTitle: "CEO", sameAs: [site.ceo.linkedin] },
      logo: `${site.url}/icon.svg`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        postalCode: site.postalCode,
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: site.country,
      },
      sameAs: [site.linkedin],
      areaServed: ["ES", "AD", "PT"],
      knowsAbout: ["Business communications", "Operator negotiation", "Communications invoice management", "Communications support"],
    },
  ];
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
