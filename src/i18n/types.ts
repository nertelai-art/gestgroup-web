/** Les quatre línies de servei de la presentació del 14-12-2026, en l'ordre de les seves diapositives. */
export const serviceIds = ["gestcost", "gesthelp", "gestmanager", "gestworld"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Un dels tres punts de la dreta de cada diapositiva de servei: la lletra del cercle, títol, subtítol i text. */
export type ServicePoint = { mark: string; title: string; subtitle: string; text: string };

/** Una línia de servei, tal com surt a la seva diapositiva: «GEST» + la paraula de color, lema, text i tres punts. */
export type ServicePage = {
  meta: { title: string; description: string };
  /** El nom sencer, per al menú i els enllaços («Gestcost»). */
  name: string;
  /** La segona paraula del rètol, la que va de color («Cost»). */
  word: string;
  tagline: string;
  intro: string;
  cardLink: string;
  image: string;
  imageAlt: string;
  points: ServicePoint[];
};
