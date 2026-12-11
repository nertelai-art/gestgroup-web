import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** «Cómo empezamos» (briefing 4.5): els tres passos de la reunió de 20 minuts. */
export function Start({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section id="como-empezamos" aria-labelledby="como-empezamos-title" className="py-24 md:py-32">
      <div className="container-x">
        <h2 id="como-empezamos-title" className="display reveal max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)]">
          {t.start.title}
        </h2>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-16 md:grid-cols-3">
          {t.start.steps.map((step, i) => (
            <li key={step} className="reveal bg-night p-7 md:p-9" style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden className="num display gradient-text block w-fit text-6xl md:text-7xl">
                {i + 1}
              </span>
              <p className="mt-5 text-lg">{step}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-10">
          <Link href={routes.booking(locale)} className="btn btn-primary">
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
