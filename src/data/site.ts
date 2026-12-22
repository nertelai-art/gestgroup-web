// Dades reals de Gestgroup (gestgroup.es, consultada el 23-10-2026, i el briefing v2.1; vegeu docs/).

export const site = {
  name: "Gestgroup",
  phone: "931 156 344",
  phoneHref: "tel:+34931156344",
  street: "Carrer del Mestre Francesc Civil, 8, Bajos",
  postalCode: "17005",
  city: "Girona",
  region: "Girona",
  country: "ES",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Carrer+del+Mestre+Francesc+Civil+8+17005+Girona",
  /** Correu de contacte que dona el seu cas d'èxit del blog. */
  email: "gestgroup@gestgroup.es",
  linkedin: "https://es.linkedin.com/company/gestgroup",
  ceo: {
    name: "Albert Giró",
    fullName: "Albert Giró i Bartra",
    linkedin: "https://www.linkedin.com/in/albert-gir%C3%B3-i-bartra-3324b426/",
    photo: "/images/albert-giro.webp",
  },
  /** Dades del titular, exactes de la seva «Nota legal» (nota-legal.php). */
  legal: {
    name: "GESTGROUP IT SERVICES S.L.",
    nif: "B56762339",
    address: "C/ Manuel Cazurro Ruiz, 3 - 3º 2ª | 17003 Girona",
    email: "albert.giro@gestgroup.es",
    /** Acte 13647 del BORME núm. 7 de Girona, 10-01-2024 (BORME-A-2024-7-17). */
    registry: "Registro Mercantil de Girona, tomo 3464, folio 71, sección 8, hoja GI 73901, inscripción 1.ª",
  },
  /** Fix i no del rellotge: el web és estàtic i ha de sortir igual a cada build. */
  copyrightYear: 2026,
  /** Adreça pública del web nou. Es canvia quan passi al domini del client. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gestgroup-web.vercel.app",
  /**
   * Pàgina de Microsoft Bookings de Gestgroup (briefing 9.1). Ens l'han de passar: mentre no hi sigui,
   * la zona de reserva ensenya un avís en lloc del calendari.
   */
  bookingsUrl: process.env.NEXT_PUBLIC_BOOKINGS_URL ?? "",
  /**
   * Número amb WhatsApp, només xifres i amb el prefix (34…). No en sabem cap: a la seva web només hi ha
   * el fix. Mentre sigui buit, el botó de WhatsApp de la pàgina de contacte no surt.
   */
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(/\D/g, ""),
} as const;

/** Logos de clients que Gestgroup ja ensenya a la seva web, en el mateix ordre. */
export const clients = [
  { name: "Dilme", file: "dilmelogofnserif.png" },
  { name: "Vipram", file: "logo_vipram.png" },
  { name: "HECO", file: "Logo-HECO-300ppp.png" },
  { name: "Promindsa", file: "logo-promindsa.png" },
  { name: "Volex", file: "logo-volex-positivo.png" },
  { name: "Prefer", file: "prefer_logo.png" },
  { name: "Solutioma", file: "solutioma_logo.png" },
  { name: "Vilarmau i Freixa", file: "vilarmau_i_freixa.png" },
  { name: "Noatum", file: "noatum_logo.png" },
  { name: "Fedrigoni", file: "fedrigoni-logo-1-1.png" },
  { name: "Marco", file: "logo_marco.png" },
  { name: "Iberdigest Group", file: "iberdigest-group-logo.png" },
  { name: "Spass", file: "spass-logo.png" },
  { name: "Grup Conesa", file: "grup-conesa.png" },
  { name: "Casa Paraire", file: "casa_paraire_logo.png" },
] as const;
