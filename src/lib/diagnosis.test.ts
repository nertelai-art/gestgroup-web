import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { diagnose, isComplete, questionCount, reasons, summarize } from "./diagnosis";

describe("diagnòstic", () => {
  it("si tot està controlat no recomana res", () => {
    expect(diagnose([1, 2, 2, 0, 2])).toEqual([]);
  });

  it("factures sense revisar o contracte a punt de vèncer porten a Gestcost, un sol cop", () => {
    expect(diagnose([0, 0, 2, 0, 2])).toEqual(["gestcost"]);
    expect(diagnose([0, 2, 0, 0, 2])).toEqual(["gestcost"]);
    expect(diagnose([0, 1, 3, 0, 2])).toEqual(["gestcost"]);
  });

  it("una resposta que no arriba en minuts porta a GestHelp", () => {
    for (const slow of [1, 2, 3]) expect(diagnose([1, 2, 2, slow, 2])).toEqual(["gesthelp"]);
  });

  it("sense ningú, o amb un tècnic sol, porta a GestMentoring", () => {
    expect(diagnose([1, 2, 2, 0, 0])).toEqual(["gestmentoring"]);
    expect(diagnose([1, 2, 2, 0, 1])).toEqual(["gestmentoring"]);
  });

  it("els serveis surten en l'ordre del menú", () => {
    expect(diagnose([3, 0, 0, 2, 0])).toEqual(["gestcost", "gesthelp", "gestmentoring"]);
  });

  it("diu quines respostes han fet sortir cada servei", () => {
    const answers = [0, 0, 3, 2, 2];
    expect(reasons(answers, "gestcost")).toEqual([1, 2]);
    expect(reasons(answers, "gesthelp")).toEqual([3]);
    expect(reasons(answers, "gestmentoring")).toEqual([]);
  });

  it("la mida de l'empresa sola no recomana res", () => {
    for (const size of [0, 1, 2, 3]) expect(diagnose([size, 2, 2, 0, 2])).toEqual([]);
  });

  it("només és complet amb una resposta per pregunta", () => {
    expect(isComplete([0, 1, 2, 3, 0])).toBe(true);
    expect(isComplete([0, 1, 2, 3])).toBe(false);
    expect(isComplete([0, 1, 2, 3, -1])).toBe(false);
  });

  it("el resum porta una línia per resposta i salta les que falten", () => {
    const questions = [
      { q: "¿A?", options: ["uno", "dos"] },
      { q: "¿B?", options: ["tres", "cuatro"] },
    ];
    expect(summarize("Resumen:", questions, [1, 0])).toBe("Resumen:\n- ¿A? dos\n- ¿B? tres");
    expect(summarize("Resumen:", questions, [1])).toBe("Resumen:\n- ¿A? dos");
  });

  it.each(locales)("%s: cinc preguntes de quatre opcions, com espera el criteri", (locale) => {
    const { questions } = getDictionary(locale).diag;
    expect(questions).toHaveLength(questionCount);
    for (const question of questions) expect(question.options).toHaveLength(4);
  });
});
