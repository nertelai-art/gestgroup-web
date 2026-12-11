import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { ServiceMark } from "@/components/layout/ServiceMark";
import { ServiceArt } from "@/components/sections/Anatomy";

/** El color de cada servei: cel i lila (els dos del model de pàgines) i el magenta del logotip. */
const colors = ["#1d74b3", "#6a52e0", "#b00080"];

/**
 * «Tres formas de ayudarte» (briefing 4.2): una targeta per línia de servei, que porta a la seva pàgina.
 * Cada targeta ensenya a dalt el dibuix del servei (el mateix que la seva pàgina munta amb el scroll:
 * la factura, el mòbil, els graons) i a sota el nom, la frase i l'enllaç, tot del briefing. Les targetes
 * de color pla d'abans les fan servir encara «Quiénes somos» i el peu de les pàgines de servei (`svc-card`).
 */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative scroll-mt-[var(--header-h)] overflow-x-clip py-24 md:py-32">
      {/* La taca va a baix a la dreta: a dalt passava per sota de la frase del costat del titular. */}
      <span aria-hidden className="blob drift -right-24 bottom-16 size-64 max-md:size-40" />
      <span aria-hidden className="bubble drift -left-16 top-10 size-72 max-md:hidden" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 id="servicios-title" className="display plate reveal text-[clamp(1.7rem,3.6vw,2.9rem)]">
            {t.services.title}
          </h2>
          <p className="reveal max-w-sm text-lg text-slate lg:text-right">{t.services.note}</p>
        </div>
        <ul className="mt-12 grid gap-7 md:mt-16 lg:grid-cols-3 lg:gap-8">
          {serviceIds.map((id, i) => {
            const page = t.servicePages[id];
            return (
              <li key={id} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <Link href={routes.service(locale, id)} className="svc-tile" style={{ "--svc": colors[i] } as React.CSSProperties}>
                  <span aria-hidden className="svc-tile-stage">
                    <span className="svc-tile-num num">0{i + 1}</span>
                    <span className="svc-tile-art">
                      <ServiceArt id={id} />
                    </span>
                  </span>
                  <span className="svc-tile-body">
                    <span className="svc-tile-mark">
                      <ServiceMark id={id} />
                    </span>
                    <h3 className="display mt-4 text-[1.75rem]">{page.name}</h3>
                    <span className="svc-tile-tag mt-1 block font-semibold">{page.tagline}</span>
                    <span className="mb-7 mt-3 block text-lg text-slate">{page.cardText}</span>
                    <span className="svc-tile-link">{page.cardLink}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
