import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/sections/Closing";
import { Lines } from "@/components/sections/Lines";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceId } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { serviceColors } from "@/lib/service-colors";

/**
 * Pàgina d'una línia de servei, amb la composició de la seva diapositiva (presentació del 14-12-2026):
 * a l'esquerra el rètol («GEST» + la paraula de color), el lema, la barra inclinada i el text; al mig la
 * foto tenyida amb la «G» gegant; a la dreta els tres punts, cadascun amb la seva lletra dins d'un
 * cercle que trepitja la foto. A sota, les altres línies i el tancament.
 */
export function ServiceView({ id, locale, t }: { id: ServiceId; locale: Locale; t: Dictionary }) {
  const page = t.servicePages[id];
  return (
    <div style={{ "--svc": serviceColors[id] } as React.CSSProperties}>
      <section aria-labelledby="servei-title" className="svc-stage">
        <div className="svc-intro">
          <Image src="/images/gestgroup-anillo.webp" alt="" width={114} height={113} className="reveal w-16" />
          <h1 id="servei-title" className="svc-name svc-name-xl reveal mt-8">
            <span>Gest</span>
            <span className="svc-word">{page.word}</span>
          </h1>
          <p className="svc-tagline reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {page.tagline}
          </p>
          <span aria-hidden className="svc-bar svc-bar-xl reveal" style={{ "--i": 2 } as React.CSSProperties} />
          <p className="reveal mt-7 text-slate" style={{ "--i": 3 } as React.CSSProperties}>
            {page.intro}
          </p>
          <div className="reveal mt-8" style={{ "--i": 4 } as React.CSSProperties}>
            <Link href={routes.booking(locale)} className="btn btn-primary">
              {t.nav.cta}
            </Link>
          </div>
        </div>
        <div className="svc-photo">
          <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
          <span aria-hidden className="svc-g">
            G
          </span>
        </div>
        <ol className="svc-points">
          {page.points.map((item, i) => (
            <li key={item.title + item.subtitle} className="svc-point reveal" style={{ "--i": i + 1 } as React.CSSProperties}>
              <span aria-hidden className="svc-chip">
                {item.mark}
              </span>
              <h2>
                <span className="svc-point-title">{item.title}</span>
                <span className="svc-point-sub">{item.subtitle}</span>
              </h2>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Lines locale={locale} t={t} except={id} headingId="altres-title" />
      <Closing locale={locale} t={t} />
    </div>
  );
}
