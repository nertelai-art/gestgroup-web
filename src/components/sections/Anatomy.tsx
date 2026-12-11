import type { ServiceId } from "@/i18n/types";

/** Un color per peça: els tres de les targetes de servei. */
const colors = ["#1d74b3", "#6a52e0", "#b00080"];

type Item = { title?: string; text: string };

/**
 * L'«anatomia» d'un servei: un dibuix fet de tres peces, una per punt del bloc. La composició de l'HTML
 * és la final (dibuix muntat, tres punts a la vista). On el navegador ho permet, la secció queda fixa i
 * el scroll va encaixant cada peça mentre s'encén el seu punt (CSS, globals.css: «.ana-»); al mòbil no
 * es fixa i el dibuix es munta en entrar. Els textos són els del briefing; el dibuix és decoració.
 */
export function Anatomy({ id, title, items, note = [], headingId }: { id: ServiceId; title: string; items: Item[]; note?: string[]; headingId: string }) {
  const Art = art[id];
  return (
    <section aria-labelledby={headingId} className="ana-scene relative">
      <div className="ana-sticky flex items-center overflow-x-clip py-20 lg:py-24">
        <span aria-hidden className="aurora -left-48 top-0 size-[32rem] opacity-20 max-md:hidden" />
        <span aria-hidden className="bubble right-[6%] top-[12%] size-44 max-md:hidden" />
        <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div aria-hidden className="ana-figure max-lg:order-last">
            <span className="blob ana-disc" />
            <Art />
          </div>
          <div>
            <h2 id={headingId} className="display plate text-[clamp(1.7rem,3.6vw,2.9rem)]">
              {title}
            </h2>
            <ol className="mt-10 grid gap-5 pl-6">
              {items.map((item, i) => (
                <li key={item.text} className="ana-step" style={{ "--svc": colors[i % colors.length] } as React.CSSProperties}>
                  <span aria-hidden className="svc-num num">
                    0{i + 1}
                  </span>
                  {item.title ? <h3 className="display text-xl md:text-2xl">{item.title}</h3> : null}
                  <p className={item.title ? "mt-1.5 text-lg text-slate" : "text-lg font-semibold md:text-xl"}>{item.text}</p>
                </li>
              ))}
            </ol>
            {note.map((line) => (
              <p key={line} className="ana-note mt-7 pl-6 text-lg text-slate">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** El número de cada peça, com el de les targetes del model. */
function Pin({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g className="ana-pin" style={{ "--svc": colors[n - 1] } as React.CSSProperties}>
      <circle cx={x} cy={y} r="19" />
      <text x={x} y={y + 5} textAnchor="middle">
        0{n}
      </text>
    </g>
  );
}

const check = "m-6 0 4.5 4.5 8-9";

/** Gestcost: una factura en tres trossos (qui la cobra, què s'hi cobra i el que queda controlat). Sense imports. */
function Invoice() {
  return (
    <svg viewBox="0 0 400 420" className="ana-art">
      <g className="ana-part ana-part-1" style={{ "--dy": "-34px", "--rot": "-4deg" } as React.CSSProperties}>
        <path className="ana-paper" d="M98 30h204a18 18 0 0 1 18 18v80H80V48a18 18 0 0 1 18-18z" />
        <circle cx="122" cy="80" r="20" fill={colors[0]} />
        <rect x="156" y="66" width="118" height="11" rx="5.5" fill={colors[0]} />
        <rect x="156" y="87" width="74" height="9" rx="4.5" className="ana-soft" />
        <Pin n={1} x={76} y={50} />
      </g>
      <g className="ana-part ana-part-2" style={{ "--dx": "26px", "--rot": "3deg" } as React.CSSProperties}>
        <rect className="ana-paper" x="80" y="136" width="240" height="152" />
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(0 ${row * 33})`}>
            <circle cx="112" cy="162" r="9" fill={colors[1]} />
            <path d={check} transform="translate(112 162) scale(0.62)" className="ana-tick" />
            <rect x="134" y="157" width={[112, 86, 124, 70][row]} height="10" rx="5" className="ana-soft" />
            <rect x="262" y="157" width="34" height="10" rx="5" className="ana-soft" />
          </g>
        ))}
        <Pin n={2} x={324} y={212} />
      </g>
      <g className="ana-part ana-part-3" style={{ "--dy": "36px", "--rot": "-3deg" } as React.CSSProperties}>
        <path className="ana-paper" d="M80 296h240v76a18 18 0 0 1-18 18H98a18 18 0 0 1-18-18z" />
        <rect x="104" y="322" width="128" height="16" rx="8" fill={colors[2]} />
        <rect x="104" y="350" width="84" height="9" rx="4.5" className="ana-soft" />
        <circle cx="280" cy="342" r="25" className="ana-seal" />
        <path d={check} transform="translate(280 342) scale(1.5)" className="ana-tick" />
        <Pin n={3} x={76} y={376} />
      </g>
    </svg>
  );
}

/** GestHelp: un mòbil amb l'anell de les 24 hores, el senyal de l'operador i les incidències que es posen en ordre. */
function Phone() {
  return (
    <svg viewBox="0 0 400 420" className="ana-art">
      <g className="ana-part ana-part-1 ana-ring" style={{ "--rot": "-70deg" } as React.CSSProperties}>
        <circle cx="200" cy="210" r="176" pathLength={48} fill="none" stroke={colors[0]} strokeWidth="12" strokeDasharray="0.42 1.58" />
        <Pin n={1} x={76} y={86} />
      </g>
      <rect className="ana-paper" x="126" y="52" width="148" height="316" rx="30" />
      <rect x="176" y="66" width="48" height="8" rx="4" className="ana-soft" />
      <g className="ana-part ana-part-2" style={{ "--dx": "34px", "--dy": "-30px" } as React.CSSProperties}>
        {[24, 42, 60].map((r) => (
          <path key={r} d={`M${274} ${70 - r}a${r} ${r} 0 0 1 ${r} ${r}`} fill="none" stroke={colors[1]} strokeWidth="8" strokeLinecap="round" />
        ))}
        <circle cx="274" cy="70" r="9" fill={colors[1]} />
        <Pin n={2} x={338} y={104} />
      </g>
      {[
        { y: 100, dx: "-52px", rot: "-13deg" },
        { y: 158, dx: "46px", rot: "10deg" },
        { y: 216, dx: "-30px", rot: "7deg" },
      ].map((row) => (
        <g key={row.y} className="ana-part ana-part-3" style={{ "--dx": row.dx, "--rot": row.rot } as React.CSSProperties}>
          <rect x="142" y={row.y} width="116" height="46" rx="12" className="ana-soft" />
          <circle cx="164" cy={row.y + 23} r="10" fill={colors[2]} />
          <path d={check} transform={`translate(164 ${row.y + 23}) scale(0.66)`} className="ana-tick" />
          <rect x="184" y={row.y + 13} width="58" height="8" rx="4" className="ana-paper-line" />
          <rect x="184" y={row.y + 27} width="38" height="7" rx="3.5" className="ana-paper-line" />
        </g>
      ))}
      <g className="ana-part ana-part-3">
        <Pin n={3} x={118} y={262} />
      </g>
      <rect x="150" y="300" width="100" height="34" rx="17" fill={colors[0]} />
      <rect x="176" y="313" width="48" height="8" rx="4" fill="#fff" opacity="0.9" />
    </svg>
  );
}

/** GestMentoring: tres graons, del tècnic al responsable. */
function Steps() {
  const blocks = [
    { x: 50, y: 290 },
    { x: 150, y: 215 },
    { x: 250, y: 140 },
  ];
  return (
    <svg viewBox="0 0 400 420" className="ana-art">
      <path d="M100 232C150 120 230 90 300 82" fill="none" stroke="#ffad20" strokeWidth="2.4" strokeDasharray="7 7" strokeLinecap="round" />
      {blocks.map((block, i) => (
        <g key={block.x} className={`ana-part ana-part-${i + 1}`} style={{ "--dy": `${46 + i * 14}px` } as React.CSSProperties}>
          <path d={`M${block.x} ${block.y + 16}a16 16 0 0 1 16-16h68a16 16 0 0 1 16 16V390H${block.x}z`} fill={colors[i]} />
          <text x={block.x + 50} y="368" textAnchor="middle" className="ana-big">
            0{i + 1}
          </text>
          <circle cx={block.x + 50} cy={block.y - 42} r="32" className="ana-paper" />
          <g transform={`translate(${block.x + 50} ${block.y - 42})`}>
            {i === 0 ? (
              <>
                <rect x="-15" y="-2" width="7" height="14" rx="3.5" fill={colors[0]} />
                <rect x="-3.5" y="-12" width="7" height="24" rx="3.5" fill={colors[0]} />
                <rect x="8" y="-7" width="7" height="19" rx="3.5" fill={colors[0]} />
              </>
            ) : i === 1 ? (
              <path d="M-15-11h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H-2l-9 8v-8h-4a4 4 0 0 1-4-4V-7a4 4 0 0 1 4-4z" fill={colors[1]} />
            ) : (
              <>
                <circle r="17" className="ana-seal" />
                <path d={check} className="ana-tick" />
              </>
            )}
          </g>
        </g>
      ))}
    </svg>
  );
}

const art: Record<ServiceId, () => React.JSX.Element> = { gestcost: Invoice, gesthelp: Phone, gestmentoring: Steps };

/** El dibuix d'un servei tot sol, per a la seva targeta de la portada (`Services`). */
export function ServiceArt({ id }: { id: ServiceId }) {
  const Art = art[id];
  return <Art />;
}
