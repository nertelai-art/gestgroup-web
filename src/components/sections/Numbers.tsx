import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { Counter } from "./Counter";
import { SectionTitle } from "./SectionTitle";

/** Una icona blanca per xifra, en l'ordre de `figures.items`: empleats, estalvi, anys i clients. */
const icons = [
  <path key="a" d="M9 4.500a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-6 15c0-3.300 2.700-5.500 6-5.500s6 2.200 6 5.500M16 5a2.700 2.700 0 0 1 0 5.400M17.500 14.300c2.100.600 3.500 2.400 3.500 5.200" />,
  <path key="b" d="M6.500 5.500a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm11 9a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM18.500 5.500l-13 13" />,
  <path key="c" d="M12 3.500a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm-3.500 11L7 21l5-2.500 5 2.500-1.500-6.500M12 7v3l2 1" />,
  <path key="d" d="m3 9 4-3.500 5 2 5-2 4 3.500-3 8.500-6 3-6-3L3 9Zm9-1.500v13M7.500 13l4.500 2 4.500-2" />,
];

/**
 * «Gestgroup en números»: les quatre xifres en blanc sobre la foto tenyida de blau i violeta, com a la
 * diapositiva, i a sota «Presentes para ayudarle». És l'únic tram de color ple de la pàgina.
 */
export function Numbers({ t }: { t: Dictionary }) {
  const f = t.figures;
  return (
    <section aria-labelledby="numeros-title" className="numbers relative overflow-hidden py-20 md:py-28">
      <Image src="/images/numeros.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div className="container-x relative">
        <SectionTitle id="numeros-title" tone="light">
          {f.title}
        </SectionTitle>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {f.items.map((item, i) => (
            <li key={item.label} className="reveal text-center" style={{ "--i": i } as React.CSSProperties}>
              <svg aria-hidden viewBox="0 0 24 24" className="mx-auto size-11" fill="none" stroke="currentColor" strokeWidth="1.300" strokeLinecap="round" strokeLinejoin="round">
                {icons[i]}
              </svg>
              <p className="number-value num">
                <Counter value={item.value} prefix={item.prefix} suffix={item.suffix} />
              </p>
              <p className="number-label">{item.label}</p>
            </li>
          ))}
        </ul>
        <div className="reveal mx-auto mt-16 max-w-3xl text-center">
          <h3 className="display text-[clamp(1.5rem,3vw,2.2rem)]">{f.heading}</h3>
          <p className="mt-4 text-white/95">{f.text}</p>
        </div>
      </div>
    </section>
  );
}
