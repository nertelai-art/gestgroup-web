import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * «Especialistas, no generalistas» (briefing 4.3). La foto amb el costat dret rodó i el titular a
 * sobre, i els punts amb el senyal taronja, són els de la pàgina «Nuestro valor añadido» del model.
 */
export function Why({ t }: { t: Dictionary }) {
  return (
    <section id="por-que" aria-labelledby="por-que-title" className="band relative overflow-hidden py-24 md:py-32">
      <span aria-hidden className="bubble drift right-[6%] top-10 size-60 max-md:hidden" />
      <span aria-hidden className="blob drift -bottom-28 right-[18%] size-56 max-md:hidden" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div className="d-photo reveal aspect-[4/5] max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
          <Image src="/images/especialistas.webp" alt={t.why.photoAlt} fill sizes="(min-width: 1024px) 38vw, 90vw" className="object-cover" />
          <h2 id="por-que-title" className="display absolute bottom-[9%] left-[8%] z-10 max-w-[72%] text-[clamp(1.9rem,3.6vw,3rem)] text-white">
            {t.why.title}
          </h2>
        </div>
        <ul className="grid gap-9">
          {t.why.items.map((item, i) => (
            <li key={item.title} className="reveal flex gap-5" style={{ "--i": i } as React.CSSProperties}>
              <span aria-hidden className="check mt-1">
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
              </span>
              <div>
                <h3 className="display text-xl md:text-2xl">{item.title}</h3>
                <p className="mt-1.5 text-lg text-[var(--band-ink-soft)]">{item.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
