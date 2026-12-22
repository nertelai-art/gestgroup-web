/**
 * El titular de secció de la presentació del 14-12-2026: majúscules centrades. L'ona blava que hi
 * portava a sota es va treure (l'usuari, 14-12-2026). `as` tria el nivell (h1 a les pàgines interiors) i
 * `tone="light"` el posa en blanc sobre una foto.
 */
export function SectionTitle({ id, children, as: Tag = "h2", tone }: { id: string; children: React.ReactNode; as?: "h1" | "h2"; tone?: "light" }) {
  return (
    <div className={`sec-head reveal${tone === "light" ? " sec-head-light" : ""}`}>
      <Tag id={id} className="sec-title">
        {children}
      </Tag>
    </div>
  );
}
