import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { defaultLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-poppins", display: "swap" });

// L'únic layout arrel és el de /[lang]: les adreces sense idioma vàlid cauen aquí.
export const metadata: Metadata = { title: "404 · Gestgroup", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang={defaultLocale} className={poppins.variable}>
      <body>
        <main>
          <NotFoundView locale={defaultLocale} t={getDictionary(defaultLocale)} />
        </main>
      </body>
    </html>
  );
}
