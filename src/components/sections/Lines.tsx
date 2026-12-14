import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds, type ServiceId } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { serviceColors } from "@/lib/service-colors";
import { SectionTitle } from "./SectionTitle";

/**
 * Les línies de servei, cadascuna amb el rètol de la seva diapositiva («GEST» + la paraula de color),
 * el lema i la barra inclinada. `except` treu la línia de la pàgina on som.
 */
export function Lines({ locale, t, except, headingId = "lineas-title" }: { locale: Locale; t: Dictionary; except?: ServiceId; headingId?: string }) {
  const ids = serviceIds.filter((id) => id !== except);
  return (
    <section aria-labelledby={headingId} className="band relative overflow-x-clip py-20 md:py-28">
      <div className="container-x">
        <SectionTitle id={headingId}>{t.lines.title}</SectionTitle>
        <ul className={`mt-14 grid gap-6 sm:grid-cols-2 ${ids.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
          {ids.map((id, i) => {
            const page = t.servicePages[id];
            return (
              <li key={id} className="reveal" style={{ "--i": i } as React.CSSProperties}>
                <Link href={routes.service(locale, id)} className="line-card" style={{ "--svc": serviceColors[id] } as React.CSSProperties}>
                  <h3 className="svc-name">
                    <span>Gest</span>
                    <span className="svc-word">{page.word}</span>
                  </h3>
                  <span aria-hidden className="svc-bar" />
                  <p className="line-tagline">{page.tagline}</p>
                  <span className="line-link">{page.cardLink}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
