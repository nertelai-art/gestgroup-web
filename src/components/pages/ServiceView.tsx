import Image from "next/image";
import Link from "next/link";
import { Anatomy } from "@/components/sections/Anatomy";
import { Closing } from "@/components/sections/Closing";
import { DashRing } from "@/components/sections/DashRing";
import { Words } from "@/components/sections/Words";
import { ServiceMark } from "@/components/layout/ServiceMark";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds, type ServiceId, type ServiceSection } from "@/i18n/types";
import { routes } from "@/lib/routes";

/** Els colors de les targetes de servei, en l'ordre de `serviceIds` (els mateixos de la portada). */
const colors = ["#1d74b3", "#6a52e0", "#b00080"];

/**
 * Quin bloc de cada pàgina es pinta com a «anatomia» (l'escena fixa amb el dibuix per peces): el de
 * «Servicios» a Gestcost i GestHelp, i «Qué aporta» a GestMentoring, que no té targetes.
 */
const anatomyAt: Record<ServiceId, number> = { gestcost: 0, gesthelp: 0, gestmentoring: 1 };

/**
 * Pàgina d'una línia de servei (briefing, apartats 5 a 7): hero, els seus blocs i el tancament, amb el
 * llenguatge del model de pàgines (redisseny de l'11-12-2026). Els textos són els del briefing; al final
 * hi ha les altres dues línies, amb els mateixos textos de les targetes de la portada.
 */
export function ServiceView({ id, locale, t }: { id: ServiceId; locale: Locale; t: Dictionary }) {
  const page = t.servicePages[id];
  const color = colors[serviceIds.indexOf(id)];
  return (
    <div style={{ "--svc": color } as React.CSSProperties}>
      <section aria-labelledby="servei-title" className="relative overflow-x-clip">
        <span aria-hidden className="aurora -right-48 -top-56 size-[44rem] max-md:size-[24rem]" />
        <span aria-hidden className="bubble left-[8%] top-[13%] size-52 max-md:hidden" />
        <span aria-hidden className="blob -bottom-36 -left-28 z-10 size-72 rotate-180 max-md:-bottom-20 max-md:-left-20 max-md:size-40" />
        <div className="container-x relative grid items-center gap-12 pb-20 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[min(100svh,52rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:pb-24">
          <div className="hero-copy">
            <p className="svc-tag reveal">
              <span>
                <ServiceMark id={id} />
              </span>
              {page.name}
            </p>
            <h1 id="servei-title" className="display reveal-words mt-5 text-[clamp(2.3rem,4.8vw,4.3rem)] leading-[1.05]">
              <Words text={page.hero.title} />
            </h1>
            <p className="reveal mt-6 max-w-xl text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
              {page.hero.subtitle}
            </p>
            <div className="reveal mt-8" style={{ "--i": 4 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
          <div className="reveal max-lg:px-[10%]" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="hero-art svc-art">
              <span aria-hidden className="blob hero-disc" />
              <DashRing />
              <div className="hero-photo">
                <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 1024px) 30rem, 80vw" className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {page.sections.map((section, i) => (
        <Section key={section.title} id={id} section={section} index={i} anatomy={i === anatomyAt[id]} />
      ))}

      <section aria-labelledby="altres-title" className="relative overflow-x-clip pb-6 pt-20 md:pt-28">
        <div className="container-x">
          <h2 id="altres-title" className="reveal text-center text-lg text-slate md:text-xl">
            {t.services.note}
          </h2>
          <ul className="mx-auto mt-12 grid max-w-4xl gap-x-12 gap-y-10 pl-6 md:grid-cols-2">
            {serviceIds.map((other, i) => {
              if (other === id) return null;
              const otherPage = t.servicePages[other];
              return (
                <li key={other}>
                  <Link href={routes.service(locale, other)} className="svc-card" style={{ "--svc": colors[i] } as React.CSSProperties}>
                    <span aria-hidden className="svc-num num">
                      0{i + 1}
                    </span>
                    <h3 className="display text-[1.6rem]">{otherPage.name}</h3>
                    <p className="mt-2 font-semibold text-white/90">{otherPage.tagline}</p>
                    <p className="mb-7 mt-3 text-lg text-white/95">{otherPage.cardText}</p>
                    <span className="svc-link">{otherPage.cardLink}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Closing locale={locale} t={t} title={page.closing} />
    </div>
  );
}

function Section({ id, section, index, anatomy }: { id: ServiceId; section: ServiceSection; index: number; anatomy: boolean }) {
  const titleId = `bloc-${index}`;
  if (anatomy && section.kind !== "statement") {
    const items = section.kind === "cards" ? section.items : section.items.map((text) => ({ text }));
    return <Anatomy id={id} title={section.title} items={items} note={section.kind === "cards" ? section.note : []} headingId={titleId} />;
  }
  if (section.kind === "cards") {
    return (
      <section aria-labelledby={titleId} className="relative overflow-x-clip py-20 md:py-28">
        <div className="container-x">
          <h2 id={titleId} className="display plate reveal text-[clamp(1.7rem,3.6vw,2.9rem)]">
            {section.title}
          </h2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 pl-6 md:grid-cols-3 md:gap-x-10">
            {section.items.map((item, i) => (
              <li key={item.title} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <div className="svc-card" style={{ "--svc": colors[i % colors.length] } as React.CSSProperties}>
                  <span aria-hidden className="svc-num num">
                    0{i + 1}
                  </span>
                  <h3 className="display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-lg text-white/95">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {section.note.map((line) => (
            <p key={line} className="reveal mt-10 text-lg text-slate">
              {line}
            </p>
          ))}
        </div>
      </section>
    );
  }
  if (section.kind === "list") {
    return (
      <section aria-labelledby={titleId} className="band relative overflow-x-clip py-20 md:py-28">
        <span aria-hidden className="blob drift -right-24 bottom-10 size-56 max-md:hidden" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="relative">
            <span aria-hidden className="gain-mark" />
            <h2 id={titleId} className="display reveal relative text-[clamp(2.1rem,4.8vw,3.9rem)] leading-[1.05]">
              {section.title}
            </h2>
          </div>
          <ul className="grid gap-4">
            {section.items.map((item, i) => (
              <li key={item} className="gain-row" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden className="check">
                  <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={titleId} className="relative overflow-x-clip py-24 md:py-36">
      <span aria-hidden className="bubble drift left-[10%] top-8 size-64 max-md:hidden" />
      <span aria-hidden className="aurora -right-40 top-0 size-[30rem] opacity-20" />
      <div className="container-x relative text-center">
        <h2 id={titleId} className="display plate reveal text-[clamp(1.1rem,2vw,1.5rem)]">
          {section.title}
        </h2>
        <p className="display statement gradient-text mx-auto mt-8 w-fit max-w-5xl pb-[0.1em] text-[clamp(2.2rem,6vw,5rem)] leading-[1.06]">{section.text}</p>
      </div>
    </section>
  );
}
