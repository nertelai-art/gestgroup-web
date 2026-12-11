import { describe, expect, it } from "vitest";
import { detailErrors, isPast, isoDate, packDiagnosis, slotsFor, toggleTopic, unpackDiagnosis, workWeek } from "./booking";

describe("workWeek", () => {
  it("un divendres, la primera setmana és la següent, de dilluns a divendres", () => {
    expect(workWeek("2026-12-11", 0)).toEqual(["2026-12-14", "2026-12-15", "2026-12-16", "2026-12-17", "2026-12-18"]);
  });

  it("un dimarts, la primera setmana és la mateixa", () => {
    expect(workWeek("2026-12-15", 0)[0]).toBe("2026-12-14");
  });

  it("un diumenge, comença l'endemà", () => {
    expect(workWeek("2026-12-13", 0)[0]).toBe("2026-12-14");
  });

  it("cada setmana avança set dies i passa de mes i d'any", () => {
    expect(workWeek("2026-12-11", 1)[0]).toBe("2026-12-21");
    expect(workWeek("2026-12-11", 3)).toEqual(["2027-01-04", "2027-01-05", "2027-01-06", "2027-01-07", "2027-01-08"]);
  });
});

describe("isPast", () => {
  it("avui i els dies d'abans no es poden triar; demà sí", () => {
    expect(isPast("2026-12-15", "2026-12-14")).toBe(true);
    expect(isPast("2026-12-15", "2026-12-15")).toBe(true);
    expect(isPast("2026-12-15", "2026-12-16")).toBe(false);
  });
});

describe("slotsFor", () => {
  it("dona sempre les mateixes hores per al mateix dia", () => {
    expect(slotsFor("2026-12-14")).toEqual(slotsFor("2026-12-14"));
  });

  it("cada dia té hores lliures, en ordre i sense repetir", () => {
    for (const date of [...workWeek("2026-12-11", 0), ...workWeek("2026-12-11", 1), ...workWeek("2026-12-11", 2)]) {
      const slots = slotsFor(date);
      expect(slots.length).toBeGreaterThan(3);
      expect(slots).toEqual([...new Set(slots)].sort());
    }
  });

  it("no tots els dies tenen les mateixes hores", () => {
    const week = workWeek("2026-12-11", 0).map((date) => slotsFor(date).join());
    expect(new Set(week).size).toBeGreaterThan(1);
  });
});

describe("unpackDiagnosis", () => {
  it("torna tots els serveis recomanats i les respostes", () => {
    const stored = packDiagnosis(["gesthelp", "gestmentoring"], ["Pregunta Resposta", "Una altra"]);
    expect(unpackDiagnosis(stored)).toEqual({ topics: ["gesthelp", "gestmentoring"], lines: ["Pregunta Resposta", "Una altra"] });
  });

  it("sense serveis recomanats, les respostes viatgen igualment", () => {
    expect(unpackDiagnosis(packDiagnosis([], ["Tot va bé"]))).toEqual({ topics: [], lines: ["Tot va bé"] });
  });

  it("sense res desat, o amb una cosa que no té la forma esperada, no torna res", () => {
    expect(unpackDiagnosis(null)).toBeNull();
    expect(unpackDiagnosis("no és json")).toBeNull();
    expect(unpackDiagnosis('{"services":"gesthelp","lines":[]}')).toBeNull();
    expect(unpackDiagnosis('{"services":[],"lines":[1,2]}')).toBeNull();
  });

  it("un servei que no existeix no es tria, i les línies massa llargues es descarten", () => {
    const stored = JSON.stringify({ services: ["altres"], lines: ["bona", "x".repeat(301)] });
    expect(unpackDiagnosis(stored)).toEqual({ topics: [], lines: ["bona"] });
  });
});

describe("toggleTopic", () => {
  it("se'n poden triar diversos, i surten en l'ordre del menú", () => {
    expect(toggleTopic(["gestmentoring"], "gestcost")).toEqual(["gestcost", "gestmentoring"]);
  });

  it("tornar a prémer un tema el treu", () => {
    expect(toggleTopic(["gestcost", "gesthelp"], "gestcost")).toEqual(["gesthelp"]);
  });

  it("«encara no ho sé» va sol", () => {
    expect(toggleTopic(["gestcost", "gesthelp"], "unknown")).toEqual(["unknown"]);
    expect(toggleTopic(["unknown"], "gesthelp")).toEqual(["gesthelp"]);
  });
});

describe("detailErrors", () => {
  it("amb tot ple i un correu vàlid no falta res", () => {
    expect(detailErrors({ name: "Marta", company: "Dilme", email: "marta@example.com" })).toEqual([]);
  });

  it("diu quins camps falten", () => {
    expect(detailErrors({ name: " ", company: "", email: "marta@" })).toEqual(["name", "company", "email"]);
  });
});

describe("isoDate", () => {
  it("és la data local, amb zeros", () => {
    expect(isoDate(new Date(2027, 0, 5, 23, 30))).toBe("2027-01-05");
  });
});
