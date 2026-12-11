import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds } from "@/i18n/types";
import { routes } from "@/lib/routes";

/** «Tres formas de ayudarte» (briefing 4.2): una targeta per línia de servei, que porta a la seva pàgina. */
export function Services({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative scroll-mt-[var(--header-h)] py-24 md:py-32">
      <div className="container-x">
        <h2 id="servicios-title" className="display reveal max-w-3xl text-[clamp(2rem,4.6vw,3.75rem)]">
          {t.services.title}
        </h2>
        <ul className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3">
          {serviceIds.map((id, i) => {
            const page = t.servicePages[id];
            return (
              <li key={id} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <Link
                  href={routes.service(locale, id)}
                  className="glow-card group flex h-full flex-col overflow-hidden [--band-2:var(--color-night-2)] [--band-line:var(--color-line)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-night-3">
                    <Image
                      src={page.image}
                      alt={page.imageAlt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="display gradient-text w-fit text-3xl">{page.name}</h3>
                    <p className="eyebrow mt-3 text-pink-light">{page.tagline}</p>
                    <p className="mt-4 text-lg text-slate">{page.cardText}</p>
                    <span className="mt-auto pt-6 font-bold text-sky-light underline-offset-4 group-hover:underline">{page.cardLink}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="reveal mt-10 text-center text-lg text-slate">{t.services.note}</p>
      </div>
    </section>
  );
}
