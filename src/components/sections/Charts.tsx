import type { Dictionary } from "@/i18n/dictionaries";
import { Counter } from "./Counter";
import { SectionTitle } from "./SectionTitle";

/** Els colors de les sèries: els tres del degradat de la marca. */
const series = ["#1c86cc", "#5a63d8", "#b00080"];

/**
 * «Resultados en cifras»: tres gràfics, cadascun amb un sol missatge i la seva xifra gran, que es
 * dibuixen en entrar a la pantalla (`.reveal` → `data-shown`; sense moviment, es veuen acabats).
 *  - La corba dels clients, sobre el degradat de la marca: es traça d'esquerra a dreta, els punts hi
 *    apareixen un per un, l'últim batega, i el titular compta fins a la xifra amb el creixement al costat.
 *  - L'anell del repartiment: els trams s'omplen un darrere l'altre. Van amb els caps rectes i una
 *    escletxa entre ells: amb caps rodons cada tram s'allargava i semblava més gran del que és.
 *  - Les barres de l'estalvi per any: pugen esglaonades.
 *
 * **Les dades de `t.charts` són inventades**: l'usuari va demanar veure com quedarien els gràfics i que no
 * s'hi digués que són d'exemple (14-12-2026). Abans de producció s'han de canviar per les de Gestgroup.
 */
export function Charts({ t }: { t: Dictionary }) {
  const c = t.charts;
  const summary = (items: { label: string; value: number }[], unit = "") => items.map((item) => `${item.label}: ${item.value}${unit}`).join(", ");
  const span = (items: { label: string }[]) => `${items[0]?.label}–${items.at(-1)?.label}`;

  /** On comença cada tram de l'anell: la suma dels anteriors. */
  const starts = c.donut.items.map((_, i) => c.donut.items.slice(0, i).reduce((sum, item) => sum + item.value, 0));
  const top = c.donut.items.reduce((best, item) => (item.value > best.value ? item : best));

  const barMax = Math.max(...c.bars.items.map((item) => item.value));
  const lastBar = c.bars.items.at(-1);

  // La corba: cada punt en percentatges de la caixa (x d'esquerra a dreta, y de dalt a baix).
  const lineMax = Math.max(...c.line.items.map((item) => item.value));
  const dots = c.line.items.map((item, i) => ({ ...item, x: (i / (c.line.items.length - 1)) * 100, y: 100 - (item.value / lineMax) * 80 }));
  const curve = dots.map((dot, i) => {
    const prev = dots[i - 1];
    if (!prev) return `M${dot.x},${dot.y}`;
    const mid = (prev.x + dot.x) / 2;
    return `C${mid},${prev.y} ${mid},${dot.y} ${dot.x},${dot.y}`;
  });
  const first = dots[0];
  const last = dots.at(-1);
  const growth = first && last ? Math.round(((last.value - first.value) / first.value) * 100) : 0;

  return (
    <section aria-labelledby="charts-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="charts-title">{c.title}</SectionTitle>
        <div className="viz mt-14">
          <figure className="viz-hero reveal">
            <figcaption>
              <span className="viz-label">{c.line.title}</span>
              <strong className="viz-big num">{last && <Counter value={last.value} />}</strong>
              <span className="viz-chip num">
                <svg aria-hidden viewBox="0 0 12 12">
                  <path d="M6 1.500 11 9.500H1L6 1.500Z" />
                </svg>
                +{growth} % · {span(c.line.items)}
              </span>
            </figcaption>
            <div className="curve" role="img" aria-label={`${c.line.title}. ${summary(c.line.items)}`}>
              <div aria-hidden className="curve-plot">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="curve-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#fff" stopOpacity="0.38" />
                      <stop offset="1" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={`${curve.join(" ")} L100,100 L0,100 Z`} fill="url(#curve-area)" />
                  <path d={curve.join(" ")} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
                {dots.map((dot, i) => (
                  <span key={dot.label} className={`curve-dot${i === dots.length - 1 ? " curve-dot-last" : ""}`} style={{ left: `${dot.x}%`, top: `${dot.y}%`, "--n": i } as React.CSSProperties}>
                    <b className="num">{dot.value}</b>
                  </span>
                ))}
              </div>
              <ul aria-hidden className="curve-axis num">
                {dots.map((dot) => (
                  <li key={dot.label}>{dot.label}</li>
                ))}
              </ul>
            </div>
          </figure>

          <figure className="viz-panel reveal">
            <figcaption>
              <span className="viz-label">{c.donut.title}</span>
            </figcaption>
            <div className="viz-split">
              <div className="donut" role="img" aria-label={`${c.donut.title}. ${summary(c.donut.items, " %")}`}>
                <svg aria-hidden viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="48" className="donut-track" />
                  {c.donut.items.map((item, i) => (
                    <circle
                      key={item.label}
                      cx="60"
                      cy="60"
                      r="48"
                      pathLength="100"
                      className="donut-seg"
                      stroke={series[i % series.length]}
                      strokeDashoffset={-(starts[i] ?? 0) - 0.6}
                      style={{ "--len": item.value - 1.2, "--n": i } as React.CSSProperties}
                    />
                  ))}
                </svg>
                <p aria-hidden>
                  <strong className="num">
                    <Counter value={top.value} suffix=" %" />
                  </strong>
                  <span>{top.label}</span>
                </p>
              </div>
              <ul className="viz-legend">
                {c.donut.items.map((item, i) => (
                  <li key={item.label} style={{ "--c": series[i % series.length], "--v": `${item.value}%`, "--n": i } as React.CSSProperties}>
                    <span>{item.label}</span>
                    <strong className="num">{item.value} %</strong>
                    <i aria-hidden>
                      <b />
                    </i>
                  </li>
                ))}
              </ul>
            </div>
          </figure>

          <figure className="viz-panel reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <figcaption>
              <span className="viz-label">{c.bars.title}</span>
              <strong className="viz-big num">{lastBar && <Counter value={lastBar.value} suffix=" %" />}</strong>
              <span className="viz-chip num">{span(c.bars.items)}</span>
            </figcaption>
            <ul className="pills" role="img" aria-label={`${c.bars.title}. ${summary(c.bars.items, " %")}`}>
              {c.bars.items.map((item, i) => (
                <li key={item.label} aria-hidden className={i === c.bars.items.length - 1 ? "pill-last" : undefined}>
                  <span className="pill-track">
                    <span style={{ "--h": `${(item.value / barMax) * 100}%`, "--n": i } as React.CSSProperties}>
                      <b className="num">{item.value}</b>
                    </span>
                  </span>
                  <small className="num">{item.label}</small>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </div>
    </section>
  );
}
