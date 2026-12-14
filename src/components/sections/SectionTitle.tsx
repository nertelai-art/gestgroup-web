/**
 * El titular de secció de la presentació del 14-12-2026: majúscules centrades amb l'ona blava a sota.
 * `as` tria el nivell (h1 a les pàgines interiors) i `tone="light"` el posa en blanc sobre una foto.
 */
export function SectionTitle({ id, children, as: Tag = "h2", tone }: { id: string; children: React.ReactNode; as?: "h1" | "h2"; tone?: "light" }) {
  return (
    <div className={`sec-head reveal${tone === "light" ? " sec-head-light" : ""}`}>
      <Tag id={id} className="sec-title">
        {children}
      </Tag>
      <svg aria-hidden viewBox="0 0 34 8" className="sec-wave" fill="none" strokeWidth="2" strokeLinecap="round">
        <path d="M1 5.5c2-4 4-4 6 0s4 4 6 0 4-4 6 0 4 4 6 0 4-4 6 0" />
      </svg>
    </div>
  );
}
