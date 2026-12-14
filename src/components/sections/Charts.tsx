import type { Dictionary } from "@/i18n/dictionaries";
import { SectionTitle } from "./SectionTitle";

/** Els colors de les sèries: els tres del degradat de la marca. */
const series = ["#1c86cc", "#5a63d8", "#b00080"];

/**
 * «Resultados en cifras»: un tauler de tres plafons. A l'esquerra, l'anell del repartiment amb la xifra
 * més gran al mig; a la dreta, la corba dels clients (amb el darrer punt destacat) i, a sota, les barres
 * de l'estalvi per any.
 *
 * **Les dades de `t.charts` són inventades**: l'usuari va demanar veure com quedarien els gràfics i que no
 * s'hi digués que són d'exemple (14-12-2026). Abans de producció s'han de canviar per les de Gestgroup.
 */
export function Charts({ t }: { t: Dictionary }) {
  const c = t.charts;
  const summary = (items: { label: string; value: number }[], unit = "") => items.map((item) => `${item.label}: ${item.value}${unit}`).join(", ");

  /** On comença cada tram de l'anell: la suma dels anteriors. */
  const starts = c.donut.items.map((_, i) => c.donut.items.slice(0, i).reduce((sum, item) => sum + item.value, 0));
  const top = c.donut.items.reduce((best, item) => (item.value > best.value ? item : best));

  const barMax = Math.max(...c.bars.items.map((item) => item.value));
  const lastBar = c.bars.items.at(-1);

  // La corba: cada punt en percentatges de la caixa (x d'esquerra a dreta, y de dalt a baix).
  const lineMax = Math.max(...c.line.items.map((item) => item.value));
  const dots = c.line.items.map((item, i) => ({ ...item, x: (i / (c.line.items.length - 1)) * 100, y: 100 - (item.value / lineMax) * 82 }));
  const curve = dots.map((dot, i) => {
    const prev = dots[i - 1];
    if (!prev) return `M${dot.x},${dot.y}`;
    const mid = (prev.x + dot.x) / 2;
    return `C${mid},${prev.y} ${mid},${dot.y} ${dot.x},${dot.y}`;
  });
  const lastDot = dots.at(-1);

  return (
    <section aria-labelledby="charts-title" className="py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="charts-title">{c.title}</SectionTitle>
        <div className="dash mt-14">
          <figure className="dash-panel dash-donut reveal">
            <figcaption>{c.donut.title}</figcaption>
            <div className="donut" role="img" aria-label={`${c.donut.title}. ${summary(c.donut.items, " %")}`}>
              <svg aria-hidden viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="48" className="donut-track" />
                {c.donut.items.map((item, i) => (
                  <circle key={item.label} cx="60" cy="60" r="48" pathLength="100" stroke={series[i % series.length]} strokeDasharray={`${item.value - 3} ${100 - item.value + 3}`} strokeDashoffset={-(starts[i] ?? 0) - 1.5} />
                ))}
              </svg>
              <p aria-hidden>
                <strong className="num">{top.value} %</strong>
                <span>{top.label}</span>
              </p>
            </div>
            <ul className="dash-legend">
              {c.donut.items.map((item, i) => (
                <li key={item.label} style={{ "--c": series[i % series.length], "--v": `${item.value}%` } as React.CSSProperties}>
                  <span>{item.label}</span>
                  <strong className="num">{item.value} %</strong>
                  <i aria-hidden />
                </li>
              ))}
            </ul>
          </figure>

          <figure className="dash-panel reveal" style={{ "--i": 1 } as React.CSSProperties}>
            <figcaption>
              {c.line.title}
              {lastDot && <strong className="num">{lastDot.value}</strong>}
            </figcaption>
            <div className="curve" role="img" aria-label={`${c.line.title}. ${summary(c.line.items)}`}>
              <div aria-hidden className="curve-plot">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="curve-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#5a63d8" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#5a63d8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="curve-stroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="#1c86cc" />
                      <stop offset="0.6" stopColor="#5a63d8" />
                      <stop offset="1" stopColor="#b00080" />
                    </linearGradient>
                  </defs>
                  <path d={`${curve.join(" ")} L100,100 L0,100 Z`} fill="url(#curve-area)" />
                  <path d={curve.join(" ")} fill="none" stroke="url(#curve-stroke)" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                </svg>
                {dots.map((dot, i) => (
                  <span key={dot.label} className={`curve-dot${i === dots.length - 1 ? " curve-dot-last" : ""}`} style={{ left: `${dot.x}%`, top: `${dot.y}%` }}>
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

          <figure className="dash-panel reveal" style={{ "--i": 2 } as React.CSSProperties}>
            <figcaption>
              {c.bars.title}
              {lastBar && <strong className="num">{lastBar.value} %</strong>}
            </figcaption>
            <ul className="pills" role="img" aria-label={`${c.bars.title}. ${summary(c.bars.items, " %")}`}>
              {c.bars.items.map((item, i) => (
                <li key={item.label} aria-hidden className={i === c.bars.items.length - 1 ? "pill-last" : undefined}>
                  <span className="pill-track">
                    <span style={{ height: `${(item.value / barMax) * 100}%` }}>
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
