import type { Dictionary } from "@/i18n/dictionaries";
import { SectionTitle } from "./SectionTitle";

/** Els colors de les sèries: els tres del degradat de la marca. */
const series = ["#1c86cc", "#5a63d8", "#b00080"];

/**
 * «Resultados en cifras»: un anell, unes barres i una línia, a l'estil dels gràfics de la plantilla del
 * PowerPoint. **Les dades són d'exemple** (`t.charts`): l'usuari va demanar veure com quedarien
 * (14-12-2026). Per això porta l'etiqueta i l'avís, com la reserva; el dia que Gestgroup passi xifres
 * reals es canvien al diccionari i es treuen l'etiqueta i l'avís.
 */
export function Charts({ t }: { t: Dictionary }) {
  const c = t.charts;
  const barMax = Math.max(...c.bars.items.map((item) => item.value));
  const lineMax = Math.max(...c.line.items.map((item) => item.value));
  const step = 300 / (c.line.items.length - 1);
  const points = c.line.items.map((item, i) => `${(i * step).toFixed(1)},${(130 - (item.value / lineMax) * 110).toFixed(1)}`);
  const summary = (items: { label: string; value: number }[], unit = "") => items.map((item) => `${item.label}: ${item.value}${unit}`).join(", ");
  /** On comença cada tram de l'anell: la suma dels anteriors. */
  const starts = c.donut.items.map((_, i) => c.donut.items.slice(0, i).reduce((sum, item) => sum + item.value, 0));

  return (
    <section aria-labelledby="charts-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="charts-title">{c.title}</SectionTitle>
        <p className="reveal mt-5 text-center">
          <span className="chart-demo">{c.demo}</span>
        </p>
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
          <figure className="chart reveal">
            <figcaption>{c.donut.title}</figcaption>
            <div className="chart-donut" role="img" aria-label={`${c.donut.title}. ${summary(c.donut.items, " %")}`}>
              <svg aria-hidden viewBox="0 0 120 120">
                {c.donut.items.map((item, i) => (
                  <circle key={item.label} cx="60" cy="60" r="46" pathLength="100" stroke={series[i % series.length]} strokeDasharray={`${item.value - 1.2} ${100 - item.value + 1.2}`} strokeDashoffset={-(starts[i] ?? 0)} />
                ))}
              </svg>
            </div>
            <ul className="chart-legend">
              {c.donut.items.map((item, i) => (
                <li key={item.label}>
                  <span aria-hidden style={{ background: series[i % series.length] }} />
                  {item.label}
                  <strong className="num">{item.value} %</strong>
                </li>
              ))}
            </ul>
          </figure>

          <figure className="chart reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <figcaption>{c.bars.title}</figcaption>
            <ul className="chart-bars" role="img" aria-label={`${c.bars.title}. ${summary(c.bars.items, " %")}`}>
              {c.bars.items.map((item) => (
                <li key={item.label} aria-hidden>
                  <strong className="num">{item.value} %</strong>
                  <span style={{ height: `${(item.value / barMax) * 100}%` }} />
                  <small className="num">{item.label}</small>
                </li>
              ))}
            </ul>
          </figure>

          <figure className="chart reveal" style={{ "--i": 2 } as React.CSSProperties}>
            <figcaption>{c.line.title}</figcaption>
            <div className="chart-line" role="img" aria-label={`${c.line.title}. ${summary(c.line.items)}`}>
              <svg aria-hidden viewBox="-8 0 316 140" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#5a63d8" stopOpacity="0.32" />
                    <stop offset="1" stopColor="#5a63d8" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon points={`0,140 ${points.join(" ")} 300,140`} fill="url(#chart-area)" />
                <polyline points={points.join(" ")} fill="none" stroke="#5a63d8" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              </svg>
              <ul aria-hidden>
                {c.line.items.map((item) => (
                  <li key={item.label}>
                    <strong className="num">{item.value}</strong>
                    <small className="num">{item.label}</small>
                  </li>
                ))}
              </ul>
            </div>
          </figure>
        </div>
        <p className="reveal mx-auto mt-12 max-w-2xl text-center text-sm text-slate">{c.note}</p>
      </div>
    </section>
  );
}
