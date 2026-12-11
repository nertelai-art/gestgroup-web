import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { themeScript } from "@/components/layout/ThemeToggle";
import { site } from "@/data/site";
import { defaultLocale, isLocale, localeInfo, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "../globals.css";

// Poppins és la lletra del «modelo de páginas» que Gestgroup ens va passar (docs/direccio-visual.md).
const poppins = Poppins({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const viewport: Viewport = {
  // El tema per defecte és el clar, sigui quin sigui el del sistema: el fosc només es tria amb el botó.
  themeColor: "#f6f7fa",
  colorScheme: "light dark",
};

/** El web no s'indexa mentre no sigui al domini del client. */
const indexable = process.env.SITE_INDEXABLE === "true";

export async function generateMetadata({ params }: Pick<LayoutProps<"/[lang]">, "params">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    robots: indexable ? undefined : { index: false, follow: false },
    alternates: {
      canonical: `/${lang}`,
      languages: { ...Object.fromEntries(locales.map((code) => [localeInfo[code].hreflang, `/${code}`])), "x-default": `/${defaultLocale}` },
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      locale: localeInfo[lang].og,
      siteName: "Gestgroup",
      type: "website",
    },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    // suppressHydrationWarning: l'script del tema posa data-theme a <html> abans que React hidrati.
    <html lang={lang} className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <span id="top" aria-hidden className="absolute left-0 top-0" />
        <a href="#contenido" className="skip-link">
          {t.skip}
        </a>
        <Header locale={lang} t={t} />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={lang} t={t} />
        <RevealObserver />
        <JsonLd locale={lang} t={t} />
      </body>
    </html>
  );
}
