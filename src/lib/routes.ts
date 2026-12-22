import type { Locale } from "@/i18n/config";
import type { ServiceId } from "@/i18n/types";

/** Les adreces internes en un sol lloc: el briefing demana que cap botó quedi apuntant enlloc. */
export const routes = {
  home: (locale: Locale) => `/${locale}`,
  service: (locale: Locale, id: ServiceId) => `/${locale}/${id}`,
  about: (locale: Locale) => `/${locale}/quienes-somos`,
  contact: (locale: Locale) => `/${locale}/contacto`,
  /** El formulari de contacte, on el diagnòstic envia les respostes. */
  form: (locale: Locale) => `/${locale}/contacto#formulario`,
  diagnostic: (locale: Locale) => `/${locale}/diagnostico`,
  /** On porten tots els botons «Reserva 20 minutos» (briefing 9.1). */
  booking: (locale: Locale) => `/${locale}/contacto#reunion`,
} as const;

/** Els camins de totes les pàgines, sense idioma: per al sitemap i per a les proves. */
export const pagePaths = ["", "/gestcost", "/gesthelp", "/gestmanager", "/gestworld", "/quienes-somos", "/diagnostico", "/contacto", "/aviso-legal", "/privacidad", "/cookies"] as const;
