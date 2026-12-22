import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { defaultLocale, locales } from "@/i18n/config";
import { pagePaths } from "@/lib/routes";
import { languageAlternates, legalPaths } from "@/lib/seo";

/** Només adreces canòniques: els textos legals hi surten un cop, en castellà. */
export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.flatMap((path) => {
    if (legalPaths.includes(path)) return [{ url: `${site.url}/${defaultLocale}${path}` }];
    const languages = Object.fromEntries(Object.entries(languageAlternates(path)).map(([code, url]) => [code, `${site.url}${url}`]));
    return locales.map((lang) => ({ url: `${site.url}/${lang}${path}`, alternates: { languages } }));
  });
}
