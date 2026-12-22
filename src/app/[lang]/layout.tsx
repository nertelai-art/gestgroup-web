import type { Metadata, Viewport } from "next";
import { Open_Sans, Source_Sans_3, Work_Sans } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/layout/JsonLd";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { themeScript } from "@/components/layout/ThemeToggle";
import { site } from "@/data/site";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { siteJsonLd } from "@/lib/seo";
import "../globals.css";

// Les tres lletres de la presentació del 14-12-2026 (les que porta incrustades el PDF): Open Sans al
// text, Source Sans als titulars de secció i al lema, i Work Sans als rètols gruixuts (GEST COST, anys, xifres).
const openSans = Open_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-open-sans", display: "swap" });
const sourceSans = Source_Sans_3({ subsets: ["latin", "latin-ext"], variable: "--font-source-sans", display: "swap" });
const workSans = Work_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-work-sans", display: "swap" });
const fonts = `${openSans.variable} ${sourceSans.variable} ${workSans.variable}`;

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));
export const viewport: Viewport = {
  // El tema per defecte és el clar, sigui quin sigui el del sistema: el fosc només es tria amb el botó.
  themeColor: "#ffffff",
  colorScheme: "light dark",
};

/** La resta de metadades les dona cada pàgina sencera (`pageMetadata`). */
export const metadata: Metadata = { metadataBase: new URL(site.url) };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    // suppressHydrationWarning: l'script del tema posa data-theme a <html> abans que React hidrati.
    <html lang={lang} className={fonts} suppressHydrationWarning>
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
        <JsonLd data={siteJsonLd(lang, t)} />
      </body>
    </html>
  );
}
