import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";
import { SectionTitle } from "./SectionTitle";

/**
 * «Valor añadido»: la foto de l'encaixada i el plafó de degradat amb la llista de quatre punts, com a
 * la diapositiva. És el tancament de la portada: la seva frase final porta al contacte.
 */
export function Value({ locale, t }: { locale: Locale; t: Dictionary }) {
  const v = t.value;
  return (
    <section aria-labelledby="valor-title" className="relative overflow-x-clip py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="valor-title">{v.title}</SectionTitle>
        <div className="value reveal mt-14">
          <div className="value-photo">
            <Image src="/images/valor.webp" alt={v.photoAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          </div>
          <div className="value-panel">
            <Image src="/images/gestgroup-g-gris.webp" alt="" width={342} height={349} className="value-g" />
            <h3 className="display relative text-[clamp(1.7rem,3.2vw,2.5rem)]">{v.heading}</h3>
            <p className="relative mt-4 text-lg text-white/95">{v.text}</p>
            <ul className="relative mt-7 grid grid-cols-2 gap-x-6 gap-y-3">
              {v.items.map((item) => (
                <li key={item} className="flex items-center gap-3 font-semibold">
                  <span aria-hidden className="value-check">
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m3.5 8.5 3 3 6-7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="relative mt-8 text-white/95">{v.cta}</p>
            <div className="relative mt-5">
              <Link href={routes.booking(locale)} className="btn btn-light">
                {t.nav.cta}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
