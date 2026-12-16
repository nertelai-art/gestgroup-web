import type { Locale } from "../config";
import ca from "./ca";
import en from "./en";
import es, { type Dictionary } from "./es";
import fr from "./fr";

const dictionaries: Record<Locale, Dictionary> = { es, ca, fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
