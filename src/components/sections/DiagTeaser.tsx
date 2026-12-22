import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { routes } from "@/lib/routes";

/** La crida al diagnòstic de la portada, sota els serveis. No és de la presentació: proposta nostra. */
export function DiagTeaser({ locale, t }: { locale: Locale; t: Dictionary }) {
  const d = t.diag.teaser;
  return (
    <section aria-labelledby="diag-teaser-title" className="relative py-20 md:py-24">
      <div className="container-x">
        <div className="diag-teaser reveal">
          <div aria-hidden className="diag-teaser-dots">
            {t.diag.questions.map((question, i) => (
              <span key={question.q} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </div>
          <div>
            <h2 id="diag-teaser-title" className="display text-[clamp(1.6rem,3.4vw,2.6rem)]">
              {d.title}
            </h2>
            <p className="mt-2 text-lg text-slate">{d.text}</p>
          </div>
          <Link href={routes.diagnostic(locale)} className="btn btn-primary">
            {d.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
