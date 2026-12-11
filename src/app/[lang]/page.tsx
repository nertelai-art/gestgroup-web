import { notFound } from "next/navigation";
import { Clients } from "@/components/sections/Clients";
import { Closing } from "@/components/sections/Closing";
import { Figures } from "@/components/sections/Figures";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Start } from "@/components/sections/Start";
import { Why } from "@/components/sections/Why";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

// Els blocs i l'ordre són els de l'apartat 4 del briefing v2.1.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <>
      <Hero locale={lang} t={t} />
      <Services locale={lang} t={t} />
      <Why t={t} />
      <Figures t={t} />
      <Start locale={lang} t={t} />
      <Clients t={t} />
      <Closing locale={lang} t={t} title={t.closing.title} text={t.closing.text} />
    </>
  );
}
