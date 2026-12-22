import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/layout/JsonLd";
import { Closing } from "@/components/sections/Closing";
import { Lines } from "@/components/sections/Lines";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { Support } from "@/components/sections/Support";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceBlock, ServiceId } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { serviceJsonLd } from "@/lib/seo";
import { serviceColors } from "@/lib/service-colors";

/**
 * Pàgina d'una línia de servei. A dalt, el rètol de la seva diapositiva («GEST» + la paraula de color),
 * el lema i el text, al costat de la foto dins del disc de degradat amb els cercles de les tres lletres;
 * a sota, els tres punts en targetes i els blocs de més que el PowerPoint original dona a cada línia
 * (`blocks`). Les fotos de la presentació són petites (uns 300 px): per això van en un marc estret i no
 * a tota l'alçada, on es veien pixelades.
 */
export function ServiceView({ id, locale, t }: { id: ServiceId; locale: Locale; t: Dictionary }) {
  const page = t.servicePages[id];
  return (
    <div style={{ "--svc": serviceColors[id] } as React.CSSProperties}>
      <JsonLd data={serviceJsonLd(id, locale, t)} />
      <section aria-labelledby="servei-title" className="svc-hero">
        <div className="container-x svc-hero-grid">
          <div>
            <h1 id="servei-title" className="svc-name svc-name-xl reveal">
              <span>Gest</span>
              <span className="svc-word">{page.word}</span>
            </h1>
            <span aria-hidden className="svc-bar svc-bar-xl reveal" style={{ "--i": 1 } as React.CSSProperties} />
            <p className="svc-tagline reveal" style={{ "--i": 1 } as React.CSSProperties}>
              {page.tagline}
            </p>
            <p className="reveal mt-5 max-w-xl text-lg text-slate" style={{ "--i": 2 } as React.CSSProperties}>
              {page.intro}
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
          <div className="svc-visual reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <span aria-hidden className="svc-disc" />
            <div className="svc-frame">
              <Image src={page.image} alt={page.imageAlt} fill priority sizes="18rem" className="object-cover" />
            </div>
            <ul aria-hidden className="svc-marks">
              {page.points.map((item, i) => (
                <li key={i} className="svc-chip">
                  {item.mark}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label={page.name} className="pb-20 md:pb-28">
        <div className="container-x">
        <ol className="checker md:grid-cols-3">
          {page.points.map((item, i) => (
            <li key={item.title + item.subtitle} className={`sq point-card reveal${i === 1 ? " sq-fill" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden className="sq-mark">
                {item.mark}
              </span>
              <h2>
                <span className="point-title">{item.title}</span>
                <span className="point-sub">{item.subtitle}</span>
              </h2>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        </div>
      </section>

      {page.blocks.map((block, i) => (
        <Block key={i} block={block} index={i} locale={locale} t={t} />
      ))}

      <Lines locale={locale} t={t} except={id} headingId="altres-title" />
      <Closing locale={locale} t={t} />
    </div>
  );
}

const check = (
  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);

/** Un bloc de més de la pàgina. Les franges clares i blanques s'alternen perquè no quedin enganxats. */
function Block({ block, index, locale, t }: { block: ServiceBlock; index: number; locale: Locale; t: Dictionary }) {
  const titleId = `bloc-${index}`;
  if (block.kind === "support") return <Support t={t} />;

  if (block.kind === "steps") {
    const { value, suffix, label } = block.figure;
    return (
      <section aria-labelledby={titleId} className="band py-20 md:py-28">
        <div className="container-x">
          <SectionTitle id={titleId}>{block.title}</SectionTitle>
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <div className="ring-figure reveal" role="img" aria-label={`${value}${suffix} ${label}`}>
              <svg aria-hidden viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" pathLength="100" className="ring-track" />
                <circle cx="60" cy="60" r="50" pathLength="100" className="ring-value" strokeDasharray={`${value} 100`} />
              </svg>
              <p aria-hidden>
                <span className="ring-number num">
                  {value}
                  {suffix}
                </span>
                <span className="ring-label">{label}</span>
              </p>
            </div>
            <ol className="steps">
              {block.items.map((item, i) => (
                <li key={item.title} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                  <span aria-hidden className="step-num num">
                    0{i + 1}.
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  if (block.kind === "audit") {
    return (
      <section aria-labelledby={titleId} className="py-20 md:py-28">
        <div className="container-x">
          <div className="audit reveal">
            <div>
              <p className="eyebrow text-white/90">{block.title}</p>
              <h2 id={titleId} className="display mt-4 text-[clamp(1.7rem,3.4vw,2.6rem)]">
                {block.heading}
              </h2>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-lg text-white/95">
                  {paragraph}
                </p>
              ))}
              <ul className="mt-6 grid gap-2 font-semibold">
                {block.facts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href={routes.booking(locale)} className="btn btn-light">
                  {t.nav.cta}
                </Link>
              </div>
            </div>
            <ol className="audit-phases">
              {block.phases.map((phase) => (
                <li key={phase}>
                  <span aria-hidden className="value-check">
                    {check}
                  </span>
                  {phase}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    );
  }

  if (block.kind === "cards") {
    return (
      <section aria-labelledby={titleId} className={`${index % 2 === 0 ? "band " : ""}py-20 md:py-28`}>
        <div className="container-x">
          <SectionTitle id={titleId}>{block.title}</SectionTitle>
          <ul className={`checker mt-14 ${block.items.length === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-3"}`}>
            {block.items.map((item, i) => (
              <li key={item.title} className={`sq info-card reveal${(block.items.length === 2 ? i === 0 : i % 2 === 1) ? " sq-fill" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden className="sq-mark">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby={titleId} className="world-band">
      <Image src="/images/mundo.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="container-x relative text-center">
        <h2 id={titleId} className="display reveal text-[clamp(2.2rem,5.5vw,4.2rem)]">
          {block.title}
        </h2>
        <p className="world-motto reveal" style={{ "--i": 1 } as React.CSSProperties}>
          {block.text}
        </p>
        <ul aria-hidden className="world-words reveal" style={{ "--i": 2 } as React.CSSProperties}>
          {block.words.map((word) => (
            <li key={word}>{word}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
