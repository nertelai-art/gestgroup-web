import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/sections/Closing";
import { Words } from "@/components/sections/Words";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ServiceId, ServiceSection } from "@/i18n/types";
import { routes } from "@/lib/routes";

/** Pàgina d'una línia de servei (briefing, apartats 5 a 7): hero, els seus blocs i el tancament. */
export function ServiceView({ id, locale, t }: { id: ServiceId; locale: Locale; t: Dictionary }) {
  const page = t.servicePages[id];
  return (
    <>
      <section aria-labelledby="servei-title" className="relative overflow-hidden pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-28 md:pt-[calc(var(--header-h)+6rem)]">
        <div className="container-x grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <p className="eyebrow reveal text-sky-light">{page.name}</p>
            <h1 id="servei-title" className="display reveal-words mt-5 text-[clamp(2.4rem,6vw,5rem)]">
              <Words text={page.hero.title} />
            </h1>
            <p className="reveal mt-7 max-w-xl text-lg text-slate md:text-xl" style={{ "--i": 3 } as React.CSSProperties}>
              {page.hero.subtitle}
            </p>
            <div className="reveal mt-9" style={{ "--i": 4 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
          <div className="reveal relative mx-auto w-full max-w-md md:max-w-none">
            <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-[image:var(--brand-gradient)] opacity-60 blur-xl" />
            <div className="relative aspect-[6/5] overflow-hidden rounded-[1.75rem] bg-night-3">
              <Image src={page.image} alt={page.imageAlt} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {page.sections.map((section, i) => (
        <Section key={section.title} section={section} index={i} />
      ))}

      <Closing locale={locale} t={t} title={page.closing} />
    </>
  );
}

function Section({ section, index }: { section: ServiceSection; index: number }) {
  const titleId = `bloc-${index}`;
  if (section.kind === "cards") {
    return (
      <section aria-labelledby={titleId} className="py-16 md:py-24">
        <div className="container-x">
          <h2 id={titleId} className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {section.title}
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {section.items.map((item, i) => (
              <li
                key={item.title}
                className="glow-card reveal p-7 [--band-2:var(--color-night-2)] [--band-line:var(--color-line)] md:p-8"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span aria-hidden className="num display gradient-text block w-fit text-4xl">
                  0{i + 1}
                </span>
                <h3 className="display mt-4 text-2xl">{item.title}</h3>
                <p className="mt-3 text-lg text-slate">{item.text}</p>
              </li>
            ))}
          </ul>
          {section.note.map((line) => (
            <p key={line} className="reveal mt-9 text-lg text-slate">
              {line}
            </p>
          ))}
        </div>
      </section>
    );
  }
  if (section.kind === "list") {
    return (
      <section aria-labelledby={titleId} className="band py-16 md:py-24">
        <div className="container-x grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <h2 id={titleId} className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {section.title}
          </h2>
          <ul className="grid content-start gap-5">
            {section.items.map((item, i) => (
              <li key={item} className="reveal flex items-start gap-4 text-xl md:text-2xl" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-[image:var(--brand-gradient)] text-white">
                  <svg viewBox="0 0 16 16" className="size-4">
                    <path d="M3.5 8.5l3 3 6-6.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={titleId} className="py-16 md:py-24">
      <div className="container-x">
        <h2 id={titleId} className="eyebrow reveal text-pink-light">
          {section.title}
        </h2>
        <p className="display reveal gradient-text mt-5 w-fit max-w-4xl pb-[0.08em] text-[clamp(2rem,5vw,4rem)]">{section.text}</p>
      </div>
    </section>
  );
}
