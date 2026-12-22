import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Quina rajola de «Servicios» explica cada paraula de la portada: negociació, estalvi, reporting i suport. */
const explains = [0, 1, 2, 4];

/**
 * La portada: una franja de degradat de banda a banda (no una targeta), tallada en diagonal per baix com
 * la barra inclinada dels rètols, amb el lema en blanc i el perfil de la ciutat recolzat al tall. A
 * sota, ja sobre el blanc de la pàgina, les quatre paraules de la seva portada amb la barra inclinada.
 * Versions que no van agradar (14-12-2026): el plafó esglaonat darrere del cap i el plafó arrodonit
 * («una card gran, poc integrada»).
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.hero;
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="hero-band">
        <span aria-hidden className="hero-rings" />
        <div className="container-x hero-grid">
          <div className="hero-copy">
            <p className="eyebrow reveal">{h.eyebrow}</p>
            <h1 id="hero-title" className="hero-title reveal" style={{ "--i": 1 } as React.CSSProperties}>
              {h.title}
            </h1>
            <p className="hero-lead reveal" style={{ "--i": 2 } as React.CSSProperties}>
              {h.lead}
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-light">
                {t.nav.cta}
              </Link>
              <Link href={`${routes.home(locale)}#servicios`} className="btn hero-secondary">
                {h.secondary}
              </Link>
            </div>
          </div>
          <div className="hero-figure">
            <Image src="/images/portada-perfil.webp" alt={h.photoAlt} width={621} height={701} priority sizes="(min-width: 1024px) 40vw, 80vw" />
          </div>
        </div>
      </div>
      <div className="container-x">
        <ul className="hero-strip">
          {h.keywords.map((word, i) => (
            <li key={word} className="reveal" style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden className="svc-bar" />
              <strong>{word}</strong>
              <span>{t.help.items[explains[i] ?? 0]?.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
