import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { serviceIds } from "@/i18n/types";
import { routes } from "@/lib/routes";
import { Logo } from "./Logo";
import { nertelCreditUrl } from "./nertel-credit";

/** Peu del briefing v2.1 (apartat 10): marca, serveis, empresa, contacte i els tres enllaços legals. */
export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const legal = [
    { href: `/${locale}/aviso-legal`, label: t.legal.notice },
    { href: `/${locale}/privacidad`, label: t.legal.privacy },
    { href: `/${locale}/cookies`, label: t.legal.cookies },
  ];
  // «Actualidad» hi entrarà quan el web tingui notícies (pendent de confirmar amb Gestgroup).
  const company = [
    { href: routes.about(locale), label: t.nav.about },
    { href: routes.diagnostic(locale), label: t.diag.teaser.cta },
    { href: routes.contact(locale), label: t.nav.contact },
  ];
  const heading = "eyebrow text-slate";
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night">
      <div aria-hidden className="h-px w-full bg-[image:var(--brand-gradient)] opacity-70" />
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr_1fr]">
        <div>
          <Logo className="text-lg" />
          <p className="display mt-5 max-w-xs text-2xl">{t.footer.tagline}</p>
        </div>
        <nav aria-labelledby="peu-serveis" className="flex flex-col items-start gap-3 text-slate">
          <h2 id="peu-serveis" className={heading}>
            {t.footer.services}
          </h2>
          {serviceIds.map((id) => (
            <Link key={id} href={routes.service(locale, id)} className="hover:text-snow">
              {t.servicePages[id].name}
            </Link>
          ))}
        </nav>
        <nav aria-labelledby="peu-empresa" className="flex flex-col items-start gap-3 text-slate">
          <h2 id="peu-empresa" className={heading}>
            {t.footer.company}
          </h2>
          {company.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-snow">
              {link.label}
            </Link>
          ))}
        </nav>
        <address className="flex flex-col items-start gap-3 not-italic text-slate">
          <h2 className={heading}>{t.footer.contact}</h2>
          <a href={`mailto:${site.email}`} className="text-snow/90 hover:text-sky-light">
            {site.email}
          </a>
          <a href={site.phoneHref} className="num font-bold text-snow hover:text-sky-light">
            {site.phone}
          </a>
          <p>
            {site.street}, {site.postalCode} {site.city}
          </p>
        </address>
        <nav aria-labelledby="peu-legal" className="flex flex-col items-start gap-3 text-slate">
          <h2 id="peu-legal" className={heading}>
            {t.footer.legal}
          </h2>
          {legal.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-snow">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="container-x flex flex-wrap justify-between gap-3 border-t border-line py-6 text-xs text-slate">
        <span>
          © {site.copyrightYear} {site.name}. {t.footer.rights}
        </span>
        <a href="#top" className="hover:text-snow">
          {t.footer.top}
        </a>
      </div>

      {/* Qui ha fet la web. Franja pròpia sota el peu, discreta, que porta a nertel.ai. */}
      <div className="border-t border-line bg-night-2">
        <div className="container-x flex justify-center py-4">
          <a
            href={nertelCreditUrl(locale)}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 text-xs text-slate transition-colors hover:text-snow"
          >
            <span>{t.footer.madeBy}</span>
            {/* El filtre és un token del tema: aclareix el símbol en fosc i el deixa tal com és en clar. */}
            <Image src="/images/logos/nertel-mark.png" alt="" width={116} height={96} className="h-6 w-auto [filter:var(--nertel-mark-filter)]" />
            <span className="text-sm font-semibold tracking-tight text-snow">Nertel</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
