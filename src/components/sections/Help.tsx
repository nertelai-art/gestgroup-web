import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { SectionTitle } from "./SectionTitle";

/** Una icona per rajola, en l'ordre de `help.items`: negociació, estalvi, reporting, projectes i suport. */
const icons = [
  <path key="a" d="M12 3.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7ZM4.5 20.5c0-4 3.2-6.5 7.5-6.5s7.5 2.5 7.5 6.5M12 14v3.5" />,
  <path key="b" d="M4.5 7c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.300-7.500-3Zm0 0v5c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3V7m-15 5v5c0 1.700 3.400 3 7.500 3s7.500-1.300 7.500-3v-5" />,
  <path key="c" d="M9 4.500h6M8.500 3h7v3h-7V3ZM6 4.500H5v16h14v-16h-1M8.500 13l2.500 2.500 4.500-5" />,
  <path key="d" d="M5 3.500h5v17H5v-17Zm0 4h2.500M5 11.500h2.500M5 15.500h2.500M16.500 3.500l2.500 4v13h-5v-13l2.500-4Zm-2.500 13h5" />,
  <path key="e" d="M12 8.500a3.500 3.500 0 1 1 0 7 3.500 3.500 0 0 1 0-7Zm0-5 1.200 2.600 2.800-.7.700 2.800 2.600 1.200-1.300 2.600 1.300 2.600-2.600 1.200-.7 2.800-2.800-.7L12 20.500l-1.200-2.600-2.800.7-.7-2.800-2.600-1.200L6 12 4.700 9.400l2.600-1.200.7-2.800 2.800.7L12 3.500Z" />,
];
/** Quines rajoles van de color: l'escaquer de la diapositiva (Ahorro i Reporting). */
const filled = [false, true, true, false, false];

/**
 * «Servicios»: la pregunta i el text a l'esquerra i, a la dreta, l'escaquer de cinc rajoles de la
 * presentació, amb el símbol del logotip al forat de dalt a la dreta.
 */
export function Help({ t }: { t: Dictionary }) {
  const h = t.help;
  return (
    <section id="servicios" aria-labelledby="servicios-title" className="relative overflow-x-clip py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="servicios-title">{h.title}</SectionTitle>
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
          <div className="reveal">
            <p className="help-ask">
              {h.headingStart} <span className="gradient-text">{h.headingHighlight}</span> {h.headingEnd}
            </p>
            <p className="mt-6 text-slate">{h.text}</p>
          </div>
          <ul className="tiles">
            {h.items.map((item, i) => (
              <li key={item.title} className={`tile reveal${filled[i] ? " tile-fill" : ""}`} style={{ "--i": i } as React.CSSProperties}>
                <svg aria-hidden viewBox="0 0 24 24" className="tile-icon" fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round" strokeLinejoin="round">
                  {icons[i]}
                </svg>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
            <li aria-hidden className="tile tile-logo reveal">
              <Image src="/images/gestgroup-anillo.webp" alt="" width={114} height={113} />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
