import { useId } from "react";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Les 60 marques de l'esfera: una per minut, més llarga cada cinc. */
const ticks = Array.from({ length: 60 }, (_, minute) => minute);

/**
 * «Cómo empezamos» (briefing 4.5): els tres passos de la reunió de 20 minuts, amb l'esfera d'un
 * rellotge que marca aquests 20 minuts. On el navegador ho permet, la secció queda fixa i el scroll fa
 * avançar l'agulla i encén els passos (CSS, globals.css). L'HTML porta l'estat final: els 20 minuts
 * marcats i els tres passos a la vista.
 *
 * Fa de tancament de la portada: el rètol «¿Hablamos 20 minutos?»
 * del briefing (4.7) repetia la mateixa crida just a sota i l'usuari el va treure (11-12-2026). Va ser
 * una escena fosca unes hores; l'usuari la va voler en clar com la resta.
 */
export function Start({ locale, t }: { locale: Locale; t: Dictionary }) {
  const gradient = useId().replace(/:/g, "");
  return (
    <section id="como-empezamos" aria-labelledby="como-empezamos-title" className="dial-scene relative">
      <div className="dial-sticky flex items-center overflow-hidden pb-16 pt-[calc(var(--header-h)+1.5rem)] lg:py-28">
        <span aria-hidden className="bubble -left-20 top-[14%] size-64 max-md:hidden" />
        <span aria-hidden className="aurora -right-40 -top-40 size-[34rem] opacity-20" />
        <span aria-hidden className="blob -right-28 bottom-[-9rem] size-72 max-md:size-44" />
        {/* Mòbil: titular i esfera en una fila, i els passos a sota. Escriptori: l'esfera ocupa la columna dreta. */}
        <div className="container-x relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-x-16 lg:gap-y-10">
          <h2 id="como-empezamos-title" className="display col-start-1 row-start-1 max-w-2xl text-[clamp(1.6rem,4.2vw,3.4rem)] lg:self-end">
              {t.start.title}
          </h2>
          <div className="col-span-2 row-start-2 lg:col-span-1 lg:self-start">
            <ol className="grid gap-4 lg:gap-6">
              {t.start.steps.map((step, i) => (
                <li key={step} className="dial-step">
                  <span aria-hidden className="dial-step-num num">
                    {i + 1}
                  </span>
                  <p className="pt-2 lg:text-lg">{step}</p>
                </li>
              ))}
            </ol>
            <div className="dial-cta mt-7 lg:mt-10">
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>

          <div className="dial col-start-2 row-start-1 lg:row-span-2" role="img" aria-label={t.start.dialLabel}>
            <div className="dial-face" />
            <svg viewBox="0 0 200 200" aria-hidden>
              <defs>
                {/* De les 12 (cel) cap a les 4 (magenta): el sentit en què avança l'arc. */}
                <linearGradient id={gradient} x1="0.5" y1="0" x2="0.95" y2="0.75">
                  <stop offset="0" stopColor="#3593cb" />
                  <stop offset="0.5" stopColor="#7b65e8" />
                  <stop offset="1" stopColor="#c2188f" />
                </linearGradient>
              </defs>
              <g className="dial-ring">
                <circle cx="100" cy="100" r="98" />
              </g>
              {ticks.map((minute) => (
                <line
                  key={minute}
                  className={minute % 5 === 0 ? "dial-tick dial-tick-5" : "dial-tick"}
                  x1="100"
                  y1={minute % 5 === 0 ? 19 : 21}
                  x2="100"
                  y2="25"
                  transform={`rotate(${minute * 6} 100 100)`}
                />
              ))}
              <circle className="dial-track" cx="100" cy="100" r="64" />
              <circle className="dial-arc" cx="100" cy="100" r="64" pathLength={60} stroke={`url(#${gradient})`} />
              <line className="dial-hand" x1="100" y1="100" x2="100" y2="44" />
              <circle className="dial-hub" cx="100" cy="100" r="5" />
            </svg>
            <p aria-hidden className="dial-read">
              <span className="dial-num" />
              <span className="dial-unit">min</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
