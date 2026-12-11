import { Clients } from "@/components/sections/Clients";
import { Closing } from "@/components/sections/Closing";
import { Words } from "@/components/sections/Words";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** «Quiénes somos» (briefing, apartat 8): text principal, com treballen, la trajectòria i les xifres. */
export function AboutView({ locale, t }: { locale: Locale; t: Dictionary }) {
  const a = t.about;
  return (
    <>
      <section aria-labelledby="qui-title" className="relative overflow-hidden pb-20 pt-[calc(var(--header-h)+4rem)] md:pb-28 md:pt-[calc(var(--header-h)+7rem)]">
        <div className="container-x">
          <p className="eyebrow reveal text-sky-light">{t.nav.about}</p>
          <h1 id="qui-title" className="display reveal-words mt-5 max-w-5xl text-[clamp(2.5rem,7vw,5.75rem)]">
            <Words text={a.title} />
          </h1>
          <div className="mt-10 grid max-w-3xl gap-5 text-lg md:text-2xl">
            {a.paragraphs.map((paragraph, i) => (
              <p key={i} className={`reveal ${i === 0 ? "" : "text-slate"}`} style={{ "--i": i + 3 } as React.CSSProperties}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="qui-com" className="band py-20 md:py-28">
        <div className="container-x">
          <h2 id="qui-com" className="display reveal text-[clamp(2rem,4.5vw,3.5rem)]">
            {a.how.title}
          </h2>
          <ul className="mt-12 grid gap-x-10 gap-y-9 md:grid-cols-3">
            {a.how.items.map((item, i) => (
              <li key={item.title} className="reveal border-l-2 border-[var(--band-line)] pl-5" style={{ "--i": i } as React.CSSProperties}>
                <h3 className="display text-xl md:text-2xl">{item.title}</h3>
                <p className="mt-2 text-lg text-[var(--band-ink-soft)]">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="qui-trajectoria" className="py-20 md:py-28">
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
