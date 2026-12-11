import Image from "next/image";
import Link from "next/link";
import { Clients } from "@/components/sections/Clients";
import { Closing } from "@/components/sections/Closing";
import { DashRing } from "@/components/sections/DashRing";
import { Interview } from "@/components/sections/Interview";
import { Words } from "@/components/sections/Words";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Els mateixos tres colors de les targetes de servei de la portada. */
const colors = ["#1d74b3", "#6a52e0", "#b00080"];
/** Els retrats de «Quién te atiende», en l'ordre de `people.items`. Surten del seu PDF corporatiu. */
const founderPortrait = "/images/equipo-albert.webp";
const portraits = [founderPortrait, "/images/equipo-cristian.webp"];

/**
 * «Quiénes somos» (briefing, apartat 8): text principal, com treballen, la trajectòria i les xifres,
 * amb el llenguatge del model de pàgines. El que hi hem afegit nosaltres perquè es vegi qui són (el
 * retrat, la cita del fundador, «Quién te atiende» i l'entrevista) no és del briefing: surt de la seva
 * web, del seu PDF i del pòdcast, i ho han de confirmar (docs/redisseny-2026-12.md).
 */
export function AboutView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const a = t.about;
  const p = t.people;
  return (
    <>
      <section aria-labelledby="qui-title" className="relative overflow-x-clip">
        <span aria-hidden className="aurora -right-48 -top-56 size-[44rem] max-md:size-[24rem]" />
        <span aria-hidden className="bubble left-[7%] top-[14%] size-52 max-md:hidden" />
        <span aria-hidden className="blob -bottom-36 -left-28 z-10 size-72 rotate-180 max-md:-bottom-20 max-md:-left-20 max-md:size-40" />
        <div className="container-x relative grid items-center gap-12 pb-20 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[min(100svh,52rem)] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-10 lg:pb-24">
          <div className="hero-copy">
            <p className="eyebrow reveal text-sky-light">{t.nav.about}</p>
            <h1 id="qui-title" className="display reveal-words mt-4 text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[1.06]">
              <Words text={a.title} />
            </h1>
            <div className="mt-7 grid max-w-2xl gap-4 text-lg md:text-xl">
              {a.paragraphs.map((paragraph, i) => (
                <p key={i} className={`reveal ${i === 0 ? "" : "text-slate"}`} style={{ "--i": i + 3 } as React.CSSProperties}>
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="reveal mt-8" style={{ "--i": 5 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
          <div className="reveal max-lg:px-[14%]" style={{ "--i": 2 } as React.CSSProperties}>
            <div className="hero-art about-art">
              <span aria-hidden className="blob hero-disc" />
              <DashRing />
              <div className="hero-photo">
                <Image src="/images/albert-giro.webp" alt={p.founderAlt} fill priority sizes="(min-width: 1024px) 24rem, 70vw" className="object-cover object-[50%_12%]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="qui-com" className="relative overflow-x-clip py-20 md:py-28">
        <span aria-hidden className="blob drift -right-24 -top-16 size-56 max-md:size-36" />
        <div className="container-x relative">
          <h2 id="qui-com" className="display plate reveal text-[clamp(1.7rem,3.6vw,2.9rem)]">
            {a.how.title}
          </h2>
          <ul className="mt-14 grid gap-x-12 gap-y-10 pl-6 md:grid-cols-3 md:gap-x-10">
            {a.how.items.map((item, i) => (
              <li key={item.title} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <div className="svc-card" style={{ "--svc": colors[i] } as React.CSSProperties}>
                  <span aria-hidden className="svc-num num">
                    0{i + 1}
                  </span>
                  <h3 className="display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-lg text-white/95">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="qui-equip" className="relative overflow-x-clip pb-20 md:pb-28">
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <figure className="closing-panel quote-panel reveal">
            <Image src="/images/gestgroup-g-gris.webp" alt="" width={342} height={349} className="pointer-events-none absolute -bottom-12 -right-8 w-52 opacity-20" />
            <svg viewBox="0 0 48 36" aria-hidden className="relative w-12 text-white/80">
              <path d="M0 36V21C0 8 7 1 19 0l2 6c-6 2-9 6-9 12h9v18zm27 0V21C27 8 34 1 46 0l2 6c-6 2-9 6-9 12h9v18z" fill="currentColor" />
            </svg>
            <blockquote className="relative mt-6 text-xl leading-relaxed md:text-2xl">{p.quote}</blockquote>
            {p.items.slice(0, 1).map((founder) => (
              <figcaption key={founder.name} className="relative mt-7 flex items-center gap-4">
                <span className="quote-face">
                  <Image src={founderPortrait} alt="" width={480} height={480} sizes="4rem" />
                </span>
                <span>
                  <span className="display block text-lg">{founder.name}</span>
                  <span className="text-white/90">{founder.role}</span>
                </span>
              </figcaption>
            ))}
          </figure>

          <div>
            <h2 id="qui-equip" className="display reveal text-[clamp(1.8rem,3.8vw,3rem)]">
              {p.title}
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-6">
              {p.items.map((person, i) => (
                <li key={person.name} className="reveal text-center" style={{ "--i": i + 1 } as React.CSSProperties}>
                  <div className="person-photo">
                    <DashRing />
                    <span>
                      <Image src={portraits[i] ?? founderPortrait} alt={person.alt} width={480} height={480} sizes="(min-width: 1024px) 13rem, 40vw" />
                    </span>
                  </div>
                  <h3 className="display mt-5 text-xl">{person.name}</h3>
                  <p className="text-slate">{person.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Interview t={t} />

      <section aria-labelledby="qui-trajectoria" className="band py-20 md:py-28">
        <div className="container-x">
          <h2 id="qui-trajectoria" className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {a.history.title}
          </h2>
          <ol className="history reveal relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden className="history-line absolute left-[1.15rem] top-2 h-[calc(100%-1rem)] w-0.5 bg-[image:var(--brand-gradient)] md:left-0 md:top-[1.15rem] md:h-0.5 md:w-full" />
            {a.history.items.map((item) => (
              <li key={item.when} className="relative pl-14 md:pl-0 md:pt-14">
                <span aria-hidden className="absolute left-0 top-0 grid size-10 place-items-center rounded-full border border-line bg-night-2">
                  <span className="size-3 rounded-full bg-[image:var(--brand-gradient)]" />
                </span>
                <p className="num display gradient-text w-fit text-3xl">{item.when}</p>
                <p className="mt-2 text-lg">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="qui-xifres" className="relative overflow-hidden bg-[linear-gradient(100deg,#0a6fb0,#4d46c0_45%,#8d1fb0_75%,#b00080)] py-16 text-white md:py-20">
        <div className="container-x">
          <h2 id="qui-xifres" className="sr-only">
            {a.figures.title}
          </h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {a.figures.items.map((item, i) => (
              <li key={item} className="display reveal num text-[clamp(2rem,4.2vw,3.25rem)]" style={{ "--i": i } as React.CSSProperties}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Clients t={t} />
      <Closing locale={locale} t={t} title={t.closing.title} text={t.closing.text} />
    </>
  );
}
