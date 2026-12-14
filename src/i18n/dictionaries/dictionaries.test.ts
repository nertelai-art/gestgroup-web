import { describe, expect, it } from "vitest";
import ca from "./ca";
import en from "./en";
import es from "./es";
import fr from "./fr";

/** El castellà és la referència (surt de la presentació del 14-12-2026); la resta són traduccions nostres. */
const translations = { ca, fr, en };
const all = [es, ca, fr, en];

/** Totes les rutes de claus d'un objecte, amb la mida de cada llista (les llistes han de quadrar). */
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((item, i) => shape(item, `${path}[${i}]`))];
  if (value && typeof value === "object") return Object.entries(value).flatMap(([key, child]) => shape(child, path ? `${path}.${key}` : key));
  return [path];
}

/** Tots els textos, menys el prefix i el sufix dels comptadors, que poden ser buits a posta. */
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object")
    return Object.entries(value).flatMap(([key, child]) => (key === "prefix" || key === "suffix" ? [] : strings(child)));
  return [];
}

describe("diccionaris", () => {
  it.each(Object.entries(translations))("%s té les mateixes claus i llistes que el castellà", (_code, dictionary) => {
    expect(shape(dictionary)).toEqual(shape(es));
  });

  it("cap text queda buit", () => {
    for (const text of all.flatMap(strings)) expect(text.trim()).not.toBe("");
  });

  it.each(Object.entries(translations))("les xifres dels comptadors de %s són les del castellà", (_code, dictionary) => {
    expect(dictionary.figures.items.map((i) => i.value)).toEqual(es.figures.items.map((i) => i.value));
  });

  it.each(Object.entries(translations))("les xifres del gràfic de suport de %s són les del castellà", (_code, dictionary) => {
    expect(dictionary.support.chart.map((i) => i.value.replace(/[.,\s\u202f\u00a0]/g, ""))).toEqual(es.support.chart.map((i) => i.value.replace(/\./g, "")));
  });

  it.each(Object.entries(translations))("les línies de servei de %s tenen el mateix nom, foto i lletres", (_code, dictionary) => {
    const fixed = (d: typeof es) => Object.values(d.servicePages).map((page) => [page.name, page.word, page.image, page.points.map((point) => point.mark)]);
    expect(fixed(dictionary)).toEqual(fixed(es));
  });

  // La presentació del 14-12-2026 anava adreçada a un client concret: el seu nom no pot arribar al web.
  // Les paraules prohibides del briefing v2.1 («ahorro», «telecomunicaciones», IT general…) ja no valen:
  // la presentació les fa servir i l'usuari va decidir (14-12-2026) que mana ella.
  it("cap text anomena el client per a qui era la presentació", () => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(/bianna|tavil/i);
  });

  it("cap text porta una fletxa", () => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(/[→←↗↘›‹»«]\s*$|^\s*[→←]/);
  });

  it("no es publica cap preu ni cap import", () => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(/€|\beur(os)?\b/i);
  });
});
