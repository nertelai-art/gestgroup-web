import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Diagnostic } from "@/components/sections/Diagnostic";
import { Words } from "@/components/sections/Words";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/diagnostico">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { meta } = getDictionary(lang).diag;
  return { title: meta.title, description: meta.description, alternates: { canonical: `/${lang}/diagnostico` }, openGraph: meta };
}

/** El diagnòstic de cinc preguntes (proposta nostra, no de la presentació: docs/presentacio-2026-12.md). */
export default async function Page({ params }: PageProps<"/[lang]/diagnostico">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <section aria-labelledby="diag-title" className="relative overflow-x-clip pb-24 pt-[calc(var(--header-h)+3rem)] md:pb-32 md:pt-[calc(var(--header-h)+5rem)]">
      <span aria-hidden className="aurora -right-48 -top-56 size-[40rem] max-md:size-[24rem]" />
      <span aria-hidden className="bubble left-[6%] top-[18%] size-48 max-md:hidden" />
      <span aria-hidden className="blob bottom-10 -left-24 size-64 rotate-180 max-md:size-36" />
      <div className="container-x relative">
        <h1 id="diag-title" className="display reveal-words max-w-4xl text-[clamp(2.2rem,5.4vw,4.2rem)] leading-[1.05]">
          <Words text={t.diag.title} />
        </h1>
        <p className="reveal mt-5 max-w-2xl text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
          {t.diag.lead}
        </p>
        <div className="reveal mt-10 md:mt-14" style={{ "--i": 4 } as React.CSSProperties}>
          <Diagnostic locale={lang} t={t} />
        </div>
      </div>
    </section>
  );
}
