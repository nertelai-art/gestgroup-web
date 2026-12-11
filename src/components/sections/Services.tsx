import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds } from "@/i18n/types";
import { routes } from "@/lib/routes";

/** El color de cada targeta: cel i lila (els dos del model de pàgines) i el magenta del logotip. Blanc a sobre, AA. */
const colors = ["#1d74b3", "#6a52e0", "#b00080"];

/**
 * «Tres formas de ayudarte» (briefing 4.2): una targeta per línia de servei, que porta a la seva pàgina.
 * El rètol magenta i les targetes de color amb el número en cercle són els del model de pàgines.
 */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative scroll-mt-[var(--header-h)] overflow-x-clip py-24 md:py-32">
      <span aria-hidden className="blob drift -right-24 -top-20 size-64 max-md:size-40" />
      <span aria-hidden className="bubble drift -left-16 bottom-10 size-72 max-md:hidden" />
      <div className="container-x relative">
        <h2 id="servicios-title" className="display plate reveal text-[clamp(1.7rem,3.6vw,2.9rem)]">
          {t.services.title}
        </h2>
        <ul className="mt-14 grid gap-x-12 gap-y-10 pl-6 md:mt-16 md:grid-cols-3 md:gap-x-10">
          {serviceIds.map((id, i) => {
            const page = t.servicePages[id];
            return (
              <li key={id} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <Link href={routes.service(locale, id)} className="svc-card" style={{ "--svc": colors[i] } as React.CSSProperties}>
                  <span aria-hidden className="svc-num num">
                    0{i + 1}
                  </span>
                  <h3 className="display text-[1.75rem]">{page.name}</h3>
                  <p className="mt-2 font-semibold text-white/90">{page.tagline}</p>
                  <p className="mb-7 mt-4 text-lg text-white/95">{page.cardText}</p>
                  <span className="svc-link">{page.cardLink}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="reveal mt-12 text-center text-lg text-slate">{t.services.note}</p>
      </div>
    </section>
  );
}
