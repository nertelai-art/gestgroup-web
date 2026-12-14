import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/**
 * La portada de la presentació del 14-12-2026: el lema en degradat blau-violeta al costat de la foto
 * del perfil amb la ciutat, i a sota les seves quatre paraules. Els dos botons són nostres.
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip">
      <div className="container-x relative grid items-center gap-10 pb-16 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[min(100svh,50rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-6 lg:pb-20">
        <div>
          <h1 id="hero-title" className="hero-title gradient-text reveal">
            {t.hero.title}
          </h1>
          <ul className="hero-keys reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {t.hero.keywords.map((word) => (
              <li key={word}>{word}</li>
            ))}
          </ul>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 2 } as React.CSSProperties}>
            <Link href={routes.booking(locale)} className="btn btn-primary">
              {t.nav.cta}
            </Link>
            <Link href={`${routes.home(locale)}#servicios`} className="btn btn-ghost">
              {t.hero.secondary}
            </Link>
          </div>
        </div>
        <div className="hero-shot reveal" style={{ "--i": 1 } as React.CSSProperties}>
          <Image src="/images/portada.webp" alt={t.hero.photoAlt} width={1024} height={713} priority sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
