import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";
import { DashRing } from "./DashRing";
import { Words } from "./Words";

/**
 * Primera pantalla, com la portada del «modelo de páginas» de Gestgroup: el text a l'esquerra i, a la
 * dreta, la foto en cercle davant del disc de degradat amb l'anell discontinu taronja. El disc respira
 * i l'anell gira a poc a poc; en baixar, el text es fon i el disc puja: tot és CSS (globals.css), sense
 * JavaScript. Les taques surten de la secció a posta (overflow-x-clip): tallades pel caire de baix
 * quedaven com un error. El que hi ha
 * a l'HTML ja és la composició sencera.
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const startWords = t.hero.titleStart.split(" ").length;
  const highlightWords = t.hero.titleHighlight.split(" ").length;

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-x-clip">
      <span aria-hidden className="aurora -right-48 -top-56 size-[46rem] max-md:size-[26rem]" />
      <span aria-hidden className="aurora -left-64 bottom-0 size-[30rem] opacity-[0.16] max-md:hidden" />
      {/* Les taques i els cercles pàl·lids del fons del model. */}
      <span aria-hidden className="bubble left-[9%] top-[12%] size-56 max-md:hidden" />
      <span aria-hidden className="bubble bottom-[6%] left-[38%] size-36 max-md:hidden" />
      <span aria-hidden className="blob -bottom-40 -left-32 z-10 size-80 rotate-180 max-md:-bottom-24 max-md:-left-24 max-md:size-44" />
      <span aria-hidden className="absolute -left-6 top-28 h-40 w-12 rounded-full bg-[#4fc3ff] max-md:hidden" />

      <div className="container-x relative grid items-center gap-12 pb-20 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[min(100svh,54rem)] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8 lg:pb-24">
        <div className="hero-copy">
          <h1 id="hero-title" className="display reveal-words text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.05]">
            <Words text={t.hero.titleStart} />
            <Words text={t.hero.titleHighlight} offset={startWords} className="gradient-text pb-[0.08em]" />
            <Words text={t.hero.titleEnd} offset={startWords + highlightWords} />
          </h1>
          <p className="reveal mt-6 max-w-[34rem] text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
            {t.hero.lead}
          </p>
          <div className="reveal mt-8 flex flex-wrap items-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
            <Link href={routes.booking(locale)} className="btn btn-primary">
              {t.hero.cta}
            </Link>
            <a href="#servicios" className="btn btn-ghost">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="reveal max-lg:px-[8%]" style={{ "--i": 2 } as React.CSSProperties}>
          <div className="hero-art">
            <span aria-hidden className="blob hero-disc" />
            <DashRing />
            <div className="hero-photo">
              <Image src="/images/portada-revision.webp" alt={t.hero.photoAlt} fill priority sizes="(min-width: 1024px) 30rem, 80vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
