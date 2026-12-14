/** Les quatre línies de servei de la presentació del 14-12-2026, en l'ordre de les seves diapositives. */
export const serviceIds = ["gestcost", "gesthelp", "gestmanager", "gestworld"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Un dels tres punts de la dreta de cada diapositiva de servei: la lletra del cercle, títol, subtítol i text. */
export type ServicePoint = { mark: string; title: string; subtitle: string; text: string };

/**
 * Un bloc de més a la pàgina d'una línia, amb el que el PowerPoint original de Gestgroup hi afegeix
 * (docs/presentacio-2026-12.md): passos numerats (amb l'anell d'una xifra al costat), l'anàlisi gratuïta,
 * targetes, el gràfic del suport (les dades són a `support`) i la franja de tancament de GestWorld.
 */
export type ServiceBlock =
  | { kind: "steps"; title: string; figure: { value: number; suffix: string; label: string }; items: { title: string; text: string }[] }
  | { kind: "audit"; title: string; heading: string; paragraphs: string[]; facts: string[]; phases: string[] }
  | { kind: "cards"; title: string; items: { title: string; text: string }[] }
  | { kind: "support" }
  | { kind: "band"; title: string; text: string; words: string[] };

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
  blocks: ServiceBlock[];
};
