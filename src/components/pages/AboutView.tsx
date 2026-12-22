import Image from "next/image";
import Link from "next/link";
import { Clients } from "@/components/sections/Clients";
import { Interview } from "@/components/sections/Interview";
import { Numbers } from "@/components/sections/Numbers";
import { SectionTitle } from "@/components/sections/SectionTitle";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** Els retrats dels assessors, en l'ordre de `people.items`: són els de la diapositiva de contacte. */
const portraits = ["/images/equipo-albert.webp", "/images/equipo-cristian.webp"];

/**
 * «Quiénes somos», amb les diapositives de la presentació del 14-12-2026: «Compañía» (la foto amb el
 * rètol vertical i els quatre paràgrafs), la visió i la missió (del PowerPoint original), «Historia de la compañía» (els anys en negreta gruixuda), les
 * xifres i «Asesores especializados», amb els dos retrats. Els seus mòbils i correus personals no es
 * publiquen: el botó porta al contacte. L'entrevista del pòdcast és proposta nostra.
 */
export function AboutView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const a = t.about;
  return (
    <>
      <section aria-labelledby="qui-title" className="relative overflow-x-clip pb-20 pt-[calc(var(--header-h)+3rem)] md:pb-28">
        <div className="container-x">
          <SectionTitle id="qui-title" as="h1">
            {a.title}
          </SectionTitle>
          <p className="reveal mx-auto mt-6 max-w-3xl text-center text-lg text-slate md:text-xl">{a.growing.text}</p>
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="company-photo reveal">
              <Image src="/images/compania.webp" alt={a.photoAlt} fill priority sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
              <span aria-hidden className="company-side">
                {a.side}
              </span>
            </div>
            <div>
              <h2 className="svc-name reveal">
                <span className="svc-word">{a.label}</span>
              </h2>
              <span aria-hidden className="svc-bar reveal mt-4" />
              <div className="mt-7 grid gap-4">
                {a.paragraphs.map((paragraph, i) => (
                  <p key={paragraph} className={`reveal ${i === 0 ? "text-lg font-semibold" : "text-slate"}`} style={{ "--i": i + 1 } as React.CSSProperties}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={`${a.vision.title} · ${a.mission.title}`} className="pb-20 md:pb-28">
        <div className="container-x">
        <ul className="checker md:grid-cols-2">
          {[a.vision, a.mission].map((item, i) => (
            <li key={item.title} className={`sq info-card aim-card reveal${i === 0 ? " sq-fill" : ""}`} style={{ "--i": i } as React.CSSProperties}>
              <svg aria-hidden viewBox="0 0 24 24" className="aim-icon" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {i === 0 ? (
                  <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.500-3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" />
                ) : (
                  <path d="M12 3.500a8.500 8.500 0 1 0 8.500 8.500M12 7.500a4.500 4.500 0 1 0 4.500 4.500M12 12l8-8m-3 0h3v3" />
                )}
              </svg>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section aria-labelledby="qui-historia" className="band py-20 md:py-28">
        <div className="container-x">
          <SectionTitle id="qui-historia">{a.history.title}</SectionTitle>
          <ol className="years mt-14">
            {a.history.items.map((item, i) => (
              <li key={item.when} className="reveal" style={{ "--i": i % 3 } as React.CSSProperties}>
                <p className="year num">{item.when}</p>
                <h3>{item.label}</h3>
                <p className="text-slate">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Numbers t={t} />

      <section aria-labelledby="qui-asesores" className="relative overflow-x-clip py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow reveal text-sky-light">{a.advisors.label}</p>
            <h2 id="qui-asesores" className="display reveal mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
              {a.advisors.title}
            </h2>
            <p className="reveal mt-5 text-lg text-slate" style={{ "--i": 1 } as React.CSSProperties}>
              {a.advisors.text}
            </p>
            <p className="reveal mt-6 text-lg font-semibold" style={{ "--i": 2 } as React.CSSProperties}>
              {a.advisors.note}
            </p>
            <div className="reveal mt-8" style={{ "--i": 3 } as React.CSSProperties}>
              <Link href={routes.booking(locale)} className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </div>
          <ul className="grid grid-cols-2 gap-6">
            {t.people.items.map((person, i) => (
              <li key={person.name} className="reveal text-center" style={{ "--i": i + 1 } as React.CSSProperties}>
                <div className="advisor-photo">
                  <Image src={portraits[i] ?? "/images/equipo-albert.webp"} alt={person.alt} width={480} height={480} sizes="(min-width: 1024px) 13rem, 40vw" />
                </div>
                <h3 className="display mt-5 text-xl">{person.name}</h3>
                <p className="text-slate">{person.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Interview t={t} />
      <Clients t={t} />
    </>
  );
}
