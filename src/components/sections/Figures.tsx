import type { Dictionary } from "@/i18n/dictionaries";
import { Counter } from "./Counter";
import { gaugeFill } from "./gauge";

/**
 * Xifres clau (briefing 4.4), amb els discos blancs d'anell de la pàgina «¿Dónde podemos economizar?»
 * del model. L'anell només és proporció on la xifra ho és (el percentatge, i els minuts sobre una hora).
 */
export function Figures({ t }: { t: Dictionary }) {
  return (
    <section id="cifras" aria-labelledby="cifras-title" className="figures-band relative overflow-hidden py-20 md:py-24">
      <span aria-hidden className="absolute -right-40 -top-56 size-[38rem] rounded-full bg-white/10" />
      <span aria-hidden className="absolute -left-10 bottom-6 size-32 rounded-full bg-white/10" />
      <div className="container-x relative">
        <h2 id="cifras-title" className="sr-only">
          {t.figures.title}
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {t.figures.items.map((item, i) => (
            <li key={item.label} className="reveal text-center" style={{ "--i": i } as React.CSSProperties}>
              <div className="gauge">
                <svg viewBox="0 0 100 100" aria-hidden>
                  <circle className="gauge-track" cx="50" cy="50" r="46" />
                  <circle className="gauge-arc" cx="50" cy="50" r="46" pathLength={100} style={{ "--p": gaugeFill(item) } as React.CSSProperties} />
                </svg>
                <Counter value={item.value} prefix={item.prefix} suffix={item.suffix} className="display relative text-[clamp(1.6rem,3.4vw,2.4rem)]" />
              </div>
              <p className="mx-auto mt-5 max-w-[13rem] font-semibold md:text-lg">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
