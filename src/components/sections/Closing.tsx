import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Tancament d'una pàgina: un titular, una frase (només a la portada) i el botó de reserva. */
export function Closing({ locale, t, title, text }: { locale: Locale; t: Dictionary; title: string; text?: string }) {
  return (
    <section aria-labelledby="cierre-title" className="relative overflow-hidden py-24 md:py-36">
      <div aria-hidden className="absolute inset-x-0 top-0 h-full bg-[image:radial-gradient(ellipse_at_top,rgba(77,70,192,0.35),transparent_65%)]" />
      <div className="container-x relative text-center">
        <h2 id="cierre-title" className="display reveal mx-auto max-w-4xl text-[clamp(2.2rem,5.5vw,4.25rem)]">
          {title}
        </h2>
        {text ? <p className="reveal mx-auto mt-6 max-w-xl text-lg text-slate md:text-xl">{text}</p> : null}
        <div className="reveal mt-9">
          <Link href={routes.booking(locale)} className="btn btn-primary">
            {t.nav.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
