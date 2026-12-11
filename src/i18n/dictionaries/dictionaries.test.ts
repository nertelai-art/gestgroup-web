import { describe, expect, it } from "vitest";
import ca from "./ca";
import en from "./en";
import es from "./es";
import fr from "./fr";

/** El castellà és la referència (literal del briefing); la resta són traduccions nostres. */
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

  // Regles editorials del briefing v2.1 (docs/briefing-v2.1.md, apartats 1 i 11). Els textos legals són
  // a src/data/legal.ts i no passen per aquí: són còpia de la seva «Nota legal».
  const forbidden: [string, RegExp][] = [
    ["«ahorro» i derivades", /ahorr|estalvi|économ|épargn|\bsav(e|es|ed|ing|ings)\b/i],
    ["«gratis» i derivades", /grat[uï]|gratis|sin coste|sense cost|sin compromiso|sense comprom|sans frais|sans engagement|\bfree\b|at no cost|no obligation|no commitment/i],
    ["«telecomunicaciones»", /t[eé]l[eé]com/i],
    ["«voz, fijo y móvil»", /voz, fijo|veu, fix|voix, fixe|voice, landline/i],
    ["serveis d'IT general", /puesto de trabajo|lloc de treball|licencia|llic[eè]ncia|cortafuegos|tallafocs|ciberseguridad|ciberseguretat|automatiza|automatitza|poste de travail|licen[cs]e|pare-feu|cybers|automatis|automation|workstation|firewall/i],
    ["anglicismes", /\b(SLA|RFP|CTO|CIO|reporting|blog|helpdesk|call cent(?:er|re)|online)\b/i],
  ];

  it.each(forbidden)("cap text fa servir %s", (_rule, pattern) => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(pattern);
  });

  it("cap text porta una fletxa", () => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(/[→←↗↘›‹»«]\s*$|^\s*[→←]/);
  });

  it("no es publica cap preu ni cap import", () => {
    for (const text of all.flatMap(strings)) expect(text).not.toMatch(/€|\beur(os)?\b/i);
  });
});
