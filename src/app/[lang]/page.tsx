import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Clients } from "@/components/sections/Clients";
import { DiagTeaser } from "@/components/sections/DiagTeaser";
import { Help } from "@/components/sections/Help";
import { Hero } from "@/components/sections/Hero";
import { Interview } from "@/components/sections/Interview";
import { Lines } from "@/components/sections/Lines";
import { Charts } from "@/components/sections/Charts";
import { Numbers } from "@/components/sections/Numbers";
import { Support } from "@/components/sections/Support";
import { Value } from "@/components/sections/Value";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMetadata("", lang, getDictionary(lang).meta);
}

// Els blocs i l'ordre són els de les diapositives de la presentació del 14-12-2026: portada, serveis,
// xifres, suport, clients i valor afegit. Les quatre línies (que a la presentació tenen una diapositiva
// cadascuna) hi surten com a targetes cap a la seva pàgina; la crida al diagnòstic i l'entrevista són
// proposta nostra (docs/presentacio-2026-12.md).
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Hero locale={lang} t={t} />
      <Help t={t} />
      <Lines locale={lang} t={t} />
      <Numbers t={t} />
      <Charts t={t} />
      <Support t={t} />
      <DiagTeaser locale={lang} t={t} />
      <Clients t={t} />
      <Interview t={t} />
      <Value locale={lang} t={t} />
    </>
  );
}
