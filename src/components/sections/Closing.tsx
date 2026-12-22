import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/**
 * Tancament de les pàgines interiors: el titular i la frase de «Valor añadido» de la presentació i el
 * botó de contacte, dins del plafó de degradat amb la «G» grisa de fons.
 */
export function Closing({ locale, t }: { locale: Locale; t: Dictionary }) {
  const title = t.value.heading;
  const text = t.value.text;
  return (
    <section aria-labelledby="cierre-title" className="relative overflow-hidden py-20 md:py-28">
      <span aria-hidden className="bubble drift left-[4%] top-6 size-48 max-md:hidden" />
      <div className="container-x relative">
        <div className="closing-panel reveal px-6 py-16 text-center md:px-16 md:py-24">
          <span aria-hidden className="absolute -left-24 -top-24 size-72 rounded-full bg-white/10" />
          <Image src="/images/gestgroup-g-gris.webp" alt="" width={342} height={349} className="pointer-events-none absolute -bottom-14 -right-10 w-56 opacity-25 md:w-72" />
          <h2 id="cierre-title" className="display relative mx-auto max-w-3xl text-[clamp(2rem,5vw,3.75rem)]">
            {title}
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-lg text-white/95 md:text-xl">{text}</p>
          <div className="relative mt-9">
            <Link href={routes.booking(locale)} className="btn btn-light">
              {t.nav.cta}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
