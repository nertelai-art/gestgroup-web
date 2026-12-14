import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Quina rajola de «Servicios» explica cada paraula de la portada: negociació, estalvi, reporting i suport. */
const explains = [0, 1, 2, 4];

/**
 * La portada: un sol plafó arrodonit amb el degradat de la marca (com la portada del seu PowerPoint, que
 * és de color ple), el lema en blanc, el perfil de la ciutat retallat recolzat a baix a la dreta sobre
 * els anells del logotip, i al peu del plafó les quatre paraules de la seva portada amb la frase que la
 * presentació dona a cadascuna. El disseny d'abans (plafó esglaonat darrere del cap) no va agradar
 * (l'usuari, 14-12-2026).
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const h = t.hero;
  return (
    <section aria-labelledby="hero-title" className="hero">
      <div className="container-x">
        <div className="hero-panel">
          <span aria-hidden className="hero-rings" />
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
          <div className="hero-figure reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <Image src="/images/portada-perfil.webp" alt={h.photoAlt} width={621} height={701} priority sizes="(min-width: 1024px) 36vw, 70vw" />
          </div>
          <ul className="hero-strip">
            {h.keywords.map((word, i) => (
              <li key={word}>
                <strong>{word}</strong>
                <span>{t.help.items[explains[i] ?? 0]?.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
