"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeInfo, locales, type Locale } from "@/i18n/config";

/**
 * La bandera que l'usuari va demanar al costat de cada idioma (11-12-2026). Dibuixades aquí, sense
 * fitxers: l'espanyola, la senyera, la francesa i la del Regne Unit (simplificada) per a l'anglès.
 */
function Flag({ code }: { code: Locale }) {
  return (
    <svg viewBox="0 0 20 15" aria-hidden className="h-[0.95rem] w-5 shrink-0 rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.12)]">
      {code === "es" && (
        <>
          <rect width="20" height="15" fill="#c60b1e" />
          <rect y="3.75" width="20" height="7.5" fill="#ffc400" />
        </>
      )}
      {code === "ca" && (
        <>
          <rect width="20" height="15" fill="#fcdd09" />
          {[1, 3, 5, 7].map((band) => (
            <rect key={band} y={(band * 15) / 9} width="20" height={15 / 9} fill="#da121a" />
          ))}
        </>
      )}
      {code === "fr" && (
        <>
          <rect width="20" height="15" fill="#fff" />
          <rect width="6.67" height="15" fill="#0055a4" />
          <rect x="13.33" width="6.67" height="15" fill="#ef4135" />
        </>
      )}
      {code === "en" && (
        <>
          <rect width="20" height="15" fill="#012169" />
          <path d="M0 0 20 15M20 0 0 15" stroke="#fff" strokeWidth="3" />
          <path d="M0 0 20 15M20 0 0 15" stroke="#c8102e" strokeWidth="1.2" />
          <path d="M10 0v15M0 7.5h20" stroke="#fff" strokeWidth="5" />
          <path d="M10 0v15M0 7.5h20" stroke="#c8102e" strokeWidth="3" />
        </>
      )}
    </svg>
  );
}

/** Canvia només l'idioma i es queda a la mateixa pàgina (/es/gestcost → /fr/gestcost). */
function useLocaleHref() {
  const rest = usePathname().split("/").slice(2).join("/");
  return (code: Locale) => (rest ? `/${code}/${rest}` : `/${code}`);
}

/** El selector d'idioma de la capçalera: un botó amb la bandera de l'idioma actual que desplega els altres. */
export function LanguageMenu({ locale, label, className }: { locale: Locale; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const href = useLocaleHref();

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => !root.current?.contains(event.target as Node) && setOpen(false);
    const escape = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={root} className={`relative ${className ?? ""}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="menu-idioma"
        aria-label={`${label}: ${localeInfo[locale].name}`}
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-10 items-center gap-2 rounded-full border border-line bg-night-2 px-3 text-xs font-bold uppercase transition-colors hover:border-snow/40"
      >
        <Flag code={locale} />
        {locale}
        <svg viewBox="0 0 12 12" aria-hidden className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
        </svg>
      </button>
      <ul id="menu-idioma" hidden={!open} className="absolute right-0 top-[calc(100%+0.5rem)] z-10 min-w-44 rounded-2xl border border-line bg-night-2 p-1.5 shadow-[var(--card-shadow)]">
        {locales.map((code) => (
          <li key={code}>
            <Link
              href={href(code)}
              hrefLang={code}
              lang={code}
              aria-current={code === locale ? "true" : undefined}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${code === locale ? "bg-night-3 text-snow" : "text-slate hover:bg-night-3 hover:text-snow"}`}
            >
              <Flag code={code} />
              {localeInfo[code].name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Al menú del mòbil no hi ha desplegable: els quatre idiomes a la vista, cadascun amb la bandera. */
export function LanguageList({ locale, label }: { locale: Locale; label: string }) {
  const href = useLocaleHref();
  return (
    <nav aria-label={label} className="flex flex-wrap gap-2">
      {locales.map((code) => (
        <Link
          key={code}
          href={href(code)}
          hrefLang={code}
          lang={code}
          aria-current={code === locale ? "true" : undefined}
          className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold ${code === locale ? "border-snow bg-snow text-night" : "border-line text-slate"}`}
        >
          <Flag code={code} />
          {localeInfo[code].name}
        </Link>
      ))}
    </nav>
  );
}
