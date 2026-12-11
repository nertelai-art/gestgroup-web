/** Les tres línies de servei del briefing v2.1, en l'ordre del menú. */
export const serviceIds = ["gestcost", "gesthelp", "gestmentoring"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Un bloc d'una pàgina de servei. Cada pàgina del briefing és una llista d'aquests blocs. */
export type ServiceSection =
  | { kind: "cards"; title: string; items: { title: string; text: string }[]; note: string[] }
  | { kind: "list"; title: string; items: string[] }
  | { kind: "statement"; title: string; text: string };

export type ServicePage = {
  meta: { title: string; description: string };
  name: string;
  /** Subtítol i frase de la targeta de la portada (briefing 4.2). */
  tagline: string;
  cardText: string;
  cardLink: string;
  image: string;
  imageAlt: string;
  hero: { title: string; subtitle: string };
  sections: ServiceSection[];
  closing: string;
};
