import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { locales, type Locale } from "@/i18n/config";
import { pagePaths } from "./routes";

declare global {
  // Vite el resol en compilar la prova; els seus tipus no són al projecte.
  interface ImportMeta {
    glob<T>(pattern: string): Record<string, () => Promise<T>>;
  }
}

type Page = { generateMetadata: (props: { params: Promise<{ lang: Locale }>; searchParams: Promise<object> }) => Promise<Metadata> };

/** Els textos legals són en castellà a tots els idiomes: només se n'indexa la versió castellana. */
const legal: readonly string[] = ["/aviso-legal", "/privacidad", "/cookies"];
const pages = import.meta.glob<Page>("../app/\\[lang\\]/**/page.tsx");

async function metadata(path: string, lang: Locale): Promise<Metadata> {
  const load = pages[`../app/[lang]${path}/page.tsx`];
  if (!load) throw new Error(`Sense pàgina: ${path}`);
  return (await load()).generateMetadata({ params: Promise.resolve({ lang }), searchParams: Promise.resolve({}) });
}

const cases = pagePaths.flatMap((path) => locales.map((lang) => ({ path, lang })));

// El 22-12-2026 només la portada declarava les versions en altres idiomes: les altres pàgines tornaven
// `alternates` amb la canònica sola, i Next substitueix l'objecte sencer del layout, no el barreja.
describe("metadades de cada pàgina", () => {
  it.each(cases.filter(({ path }) => !legal.includes(path)))("$lang $path declara la canònica i tots els idiomes", async ({ path, lang }) => {
    const { alternates } = await metadata(path, lang);
    expect(alternates?.canonical).toBe(`/${lang}${path}`);
    expect(alternates?.languages).toEqual({ es: `/es${path}`, ca: `/ca${path}`, fr: `/fr${path}`, en: `/en${path}`, "x-default": path === "" ? "/" : `/es${path}` });
  });

  it.each(cases.filter(({ path }) => legal.includes(path)))("$lang $path té per canònica la versió castellana", async ({ path, lang }) => {
    expect((await metadata(path, lang)).alternates).toEqual({ canonical: `/es${path}` });
  });

  it.each(cases)("$lang $path porta imatge, nom del web i idioma per compartir", async ({ path, lang }) => {
    const { openGraph } = await metadata(path, lang);
    expect(openGraph).toMatchObject({ siteName: "Gestgroup", url: `/${lang}${path}`, images: [{ url: "/images/og.jpg", width: 1200, height: 630 }] });
    expect(existsSync("public/images/og.jpg")).toBe(true);
  });

  it("cada títol i cada descripció són únics i hi caben", async () => {
    const all = await Promise.all(cases.filter(({ path }) => !legal.includes(path)).map(({ path, lang }) => metadata(path, lang)));
    expect(new Set(all.map((m) => m.title)).size).toBe(all.length);
    for (const { title, description } of all) {
      expect(String(title).length, String(title)).toBeLessThanOrEqual(60);
      expect(String(description).length, String(description)).toBeLessThanOrEqual(160);
    }
  });
});
