import type { Dictionary } from "@/i18n/dictionaries";

/** «Especialistas, no generalistas» (briefing 4.3). */
export function Why({ t }: { t: Dictionary }) {
  return (
    <section id="por-que" aria-labelledby="por-que-title" className="band py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2 id="por-que-title" className="display reveal text-[clamp(2rem,4.6vw,3.75rem)] lg:sticky lg:top-28 lg:self-start">
          {t.why.title}
        </h2>
        <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
          {t.why.items.map((item, i) => (
            <li key={item.title} className="reveal border-l-2 border-[var(--band-line)] pl-5" style={{ "--i": i } as React.CSSProperties}>
              <h3 className="display text-xl md:text-2xl">{item.title}</h3>
              <p className="mt-2 text-lg text-[var(--band-ink-soft)]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
