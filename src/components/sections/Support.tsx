import type { Dictionary } from "@/i18n/dictionaries";
import { SectionTitle } from "./SectionTitle";

/**
 * El centre del ventall i, per sector (de més gran a més petit, com `support.chart`): angles, radi, color,
 * mida de la xifra i mida de l'etiqueta quan va en una segona línia (0: tot en una).
 */
const cx = 310;
const cy = 330;
const wedges = [
  { from: 70, to: 12, r: 290, color: "#b8208f", size: 46, unit: 15 },
  { from: 116, to: 73, r: 195, color: "#1c86cc", size: 28, unit: 12 },
  { from: 159, to: 119, r: 150, color: "#2b9fe0", size: 20, unit: 0 },
  { from: 197, to: 162, r: 105, color: "#2f9db8", size: 13, unit: 0 },
];

const point = (angle: number, r: number) => {
  const rad = (angle * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy - r * Math.sin(rad)].map((n) => n.toFixed(1)).join(" ");
};

/**
 * «Servicio soporte»: el gràfic de ventall de la presentació (quatre sectors que surten del cercle de
 * degradat) i les quatre notes al voltant, cadascuna amb el punt del color del seu sector.
 */
export function Support({ t }: { t: Dictionary }) {
  const s = t.support;
  const note = (i: number, side: "left" | "right") => {
    const item = s.items[i];
    if (!item) return null;
    return (
      <li key={item.title} className={`fan-note fan-note-${side} reveal`} style={{ "--dot": wedges[i]?.color, "--i": i } as React.CSSProperties}>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </li>
    );
  };
  return (
    <section aria-labelledby="soporte-title" className="relative overflow-x-clip py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id="soporte-title">{s.title}</SectionTitle>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-6">
          <ul className="grid gap-10 max-lg:order-2 sm:max-lg:grid-cols-2">
            {note(3, "left")}
            {note(2, "left")}
          </ul>
          <svg viewBox="190 25 425 355" role="img" aria-label={s.chartLabel} className="fan reveal max-lg:order-1">
            <defs>
              <linearGradient id="fan-core" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4dc3ff" />
                <stop offset="1" stopColor="#7030a0" />
              </linearGradient>
            </defs>
            {wedges.map((wedge, i) => {
              const label = s.chart[i];
              const middle = (wedge.from + wedge.to) / 2;
              const [x, y] = point(middle, wedge.r * 0.66).split(" ");
              return (
                <g key={wedge.color} className="fan-wedge" style={{ "--i": wedges.length - i } as React.CSSProperties}>
                  <path d={`M${cx} ${cy} L${point(wedge.from, wedge.r)} A${wedge.r} ${wedge.r} 0 0 1 ${point(wedge.to, wedge.r)} Z`} fill={wedge.color} />
                  {label ? (
                    <text x={x} y={y} textAnchor="middle" fill="#fff">
                      <tspan className="fan-value" fontSize={wedge.size} x={x} dy={wedge.unit ? -wedge.unit * 0.6 : 0}>
                        {label.value}
                        {wedge.unit ? "" : ` ${label.label}`}
                      </tspan>
                      {wedge.unit ? (
                        <tspan x={x} dy={wedge.size * 0.5 + wedge.unit * 0.7} fontSize={wedge.unit} className="fan-unit">
                          {label.label}
                        </tspan>
                      ) : null}
                    </text>
                  ) : null}
                </g>
              );
            })}
            <circle cx={cx} cy={cy} r="46" fill="var(--color-night)" />
            <circle cx={cx} cy={cy} r="40" fill="url(#fan-core)" />
          </svg>
          <ul className="grid gap-10 max-lg:order-3 sm:max-lg:grid-cols-2">
            {note(1, "right")}
            {note(0, "right")}
          </ul>
        </div>
      </div>
    </section>
  );
}
