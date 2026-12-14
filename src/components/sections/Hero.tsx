import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Quina rajola de «Servicios» explica cada paraula de la portada: negociació, estalvi, reporting i suport. */
const explains = [0, 1, 2, 4];

/**
 * La portada: el lema de la presentació en degradat, a tota l'alçada, amb el perfil de la ciutat
 * retallat sobre el plafó esglaonat de degradat (el de les seves diapositives de tancament), i a sota
 * les quatre paraules de la seva portada, cadascuna amb la frase que la presentació li dona a «Servicios».
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.hero;
  return (
    <section aria-labelledby="hero-title" className="hero">
      <span aria-hidden className="hero-steps" />
      <div className="container-x hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal text-sky-light">{h.eyebrow}</p>
          <h1 id="hero-title" className="hero-title gradient-text reveal" style={{ "--i": 1 } as React.CSSProperties}>
            {h.title}
          </h1>
          <p className="hero-lead reveal" style={{ "--i": 2 } as React.CSSProperties}>
            {h.lead}
          </p>
          <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <Link href={routes.booking(locale)} className="btn btn-primary">
              {t.nav.cta}
            </Link>
            <Link href={`${routes.home(locale)}#servicios`} className="btn btn-ghost">
              {h.secondary}
            </Link>
          </div>
        </div>
        <div className="hero-figure reveal" style={{ "--i": 1 } as React.CSSProperties}>
          <Image src="/images/portada-perfil.webp" alt={h.photoAlt} width={621} height={701} priority sizes="(min-width: 1024px) 42vw, 80vw" />
        </div>
      </div>
      <div className="container-x relative">
        <ul className="hero-strip reveal" style={{ "--i": 4 } as React.CSSProperties}>
          {h.keywords.map((word, i) => (
            <li key={word}>
              <span aria-hidden className="hero-strip-num num">
                0{i + 1}
              </span>
              <strong>{word}</strong>
              <span>{t.help.items[explains[i] ?? 0]?.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
