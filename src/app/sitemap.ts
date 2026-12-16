import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";
import { pagePaths } from "@/lib/routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return pagePaths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}/${lang}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((other) => [other, `${site.url}/${other}${path}`])) },
    })),
  );
}
