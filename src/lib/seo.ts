import type { Metadata } from "next";
import { site } from "@/data/site";
import { defaultLocale, localeInfo, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceId } from "@/i18n/types";
import { routes } from "./routes";

/** Els textos legals són en castellà a tots els idiomes: la canònica és sempre la castellana. */
export const legalPaths: readonly string[] = ["/aviso-legal", "/privacidad", "/cookies"];

/** El web no s'indexa mentre no sigui al domini del client. */
const indexable = process.env.SITE_INDEXABLE === "true";

/**
 * Les versions d'una pàgina en cada idioma, recíproques. L'`x-default` de la portada és l'arrel, que tria
 * segons el navegador; a la resta, el castellà, perquè no hi ha cap adreça sense idioma.
 */
export function languageAlternates(path: string): Record<string, string> {
  return { ...Object.fromEntries(locales.map((code) => [localeInfo[code].hreflang, `/${code}${path}`])), "x-default": path === "" ? "/" : `/${defaultLocale}${path}` };
}

/**
 * Les metadades senceres d'una pàgina. Cada pàgina les ha de donar totes: Next substitueix `alternates` i
 * `openGraph` del layout, no els barreja, i per això les pàgines interiors havien perdut els idiomes.
 */
export function pageMetadata(path: string, locale: Locale, meta: { title: string; description?: string }): Metadata {
  const image = { url: "/images/og.jpg", width: 1200, height: 630, alt: site.name };
  return {
    title: meta.title,
    description: meta.description,
    // Amb els límits oberts, Google i els assistents poden citar fragments llargs i ensenyar la imatge gran.
    robots: indexable
      ? { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 }
      : { index: false, follow: false },
    alternates: legalPaths.includes(path) ? { canonical: `/${defaultLocale}${path}` } : { canonical: `/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: localeInfo[locale].og,
      alternateLocale: locales.filter((code) => code !== locale).map((code) => localeInfo[code].og),
      url: `/${locale}${path}`,
      title: meta.title,
      description: meta.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [image.url] },
  };
}

const businessId = `${site.url}/#empresa`;
const websiteId = `${site.url}/#web`;

/** El web i l'empresa (cercadors i assistents). Sense any de fundació: Gestcost és del 2010, però la societat és del 2023. */
export function siteJsonLd(locale: Locale, t: Dictionary) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": websiteId, name: site.name, url: `${site.url}/${locale}`, inLanguage: locale, publisher: { "@id": businessId } },
      {
        "@type": "ProfessionalService",
        "@id": businessId,
        name: site.name,
        legalName: site.legal.name,
        taxID: site.legal.nif,
        description: t.meta.description,
        url: site.url,
        telephone: site.phoneHref.replace("tel:", ""),
        email: site.email,
        logo: `${site.url}/images/gestgroup-logo.webp`,
        image: `${site.url}/images/og.jpg`,
        founder: { "@type": "Person", name: site.ceo.fullName, jobTitle: "CEO", sameAs: [site.ceo.linkedin] },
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
      },
    ],
  };
}

/** Una línia de servei i on és dins del web. */
export function serviceJsonLd(id: ServiceId, locale: Locale, t: Dictionary) {
  const page = t.servicePages[id];
  const url = `${site.url}${routes.service(locale, id)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Service", "@id": `${url}#servicio`, name: page.name, serviceType: page.tagline, description: page.meta.description, url, provider: { "@id": businessId } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}${routes.home(locale)}` },
          { "@type": "ListItem", position: 2, name: page.name, item: url },
        ],
      },
    ],
  };
}

/** El resum en text pla per als assistents (`/llms.txt`), tret del diccionari castellà. */
export function llmsText(t: Dictionary): string {
  const link = (name: string, path: string, text: string) => `- [${name}](${site.url}${path}): ${text}`;
  return [
    `# ${site.name}`,
    `> ${t.meta.description}`,
    "## Servicios",
    Object.entries(t.servicePages)
      .map(([id, page]) => link(page.name, routes.service(defaultLocale, id as ServiceId), page.meta.description))
      .join("\n"),
    "## Empresa",
    [link(t.nav.about, routes.about(defaultLocale), t.about.meta.description), link(t.nav.cta, routes.booking(defaultLocale), t.contact.meta.description)].join("\n"),
    "## Contacto",
    `- ${site.phone}\n- ${site.email}\n- ${site.street}, ${site.postalCode} ${site.city}`,
  ].join("\n\n") + "\n";
}
