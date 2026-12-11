import { notFound } from "next/navigation";
import { Clients } from "@/components/sections/Clients";
import { DiagTeaser } from "@/components/sections/DiagTeaser";
import { Figures } from "@/components/sections/Figures";
import { Hero } from "@/components/sections/Hero";
import { Interview } from "@/components/sections/Interview";
import { Services } from "@/components/sections/Services";
import { Start } from "@/components/sections/Start";
import { Why } from "@/components/sections/Why";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Els blocs i l'ordre són els de l'apartat 4 del briefing v2.1, menys el tancament (4.7): repetia la
// crida de «Cómo empezamos» i l'usuari el va treure de la portada (11-12-2026). La crida al diagnòstic i
// l'entrevista tampoc són del briefing: són proposta nostra (docs/redisseny-2026-12.md).
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Hero locale={lang} t={t} />
      <Services locale={lang} t={t} />
      <DiagTeaser locale={lang} t={t} />
      <Why t={t} />
      <Figures t={t} />
      <Start locale={lang} t={t} />
      <Clients t={t} />
      <Interview t={t} />
    </>
  );
}
