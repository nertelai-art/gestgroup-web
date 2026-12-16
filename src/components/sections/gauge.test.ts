import { describe, expect, it } from "vitest";
import ca from "@/i18n/dictionaries/ca";
import es from "@/i18n/dictionaries/es";
import { gaugeFill } from "./gauge";

describe("gaugeFill", () => {
  it("un percentatge omple l'anell fins al seu valor", () => {
    expect(gaugeFill({ value: 33, suffix: " %" })).toBe(33);
  });

  it("uns minuts omplen l'anell sobre una hora", () => {
    expect(gaugeFill({ value: 20, suffix: " min" })).toBeCloseTo(33.33, 1);
  });

  it("un recompte tanca l'anell", () => {
    expect(gaugeFill({ value: 25, suffix: "" })).toBe(100);
    expect(gaugeFill({ value: 100, suffix: "" })).toBe(100);
  });

  it("no surt mai del rang", () => {
    expect(gaugeFill({ value: 140, suffix: " %" })).toBe(100);
    expect(gaugeFill({ value: 90, suffix: " min" })).toBe(100);
  });

  it("les xifres del web donen el mateix anell en els dos idiomes", () => {
    expect(ca.figures.items.map(gaugeFill)).toEqual(es.figures.items.map(gaugeFill));
  });
});
