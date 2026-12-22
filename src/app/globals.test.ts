import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync("src/app/globals.css", "utf8");

/**
 * Les rajoles de «Servicios» (`.tile`) són d'aquella secció i prou. El 14-12-2026 un segon bloc `.tile`,
 * pensat per a les altres targetes, les va tenyir i va deixar el text de les plenes blanc sobre clar.
 */
describe("globals.css", () => {
  it("defineix la rajola de «Servicios» en un sol lloc", () => {
    expect(css.match(/^\.tile \{$/gm)).toHaveLength(1);
  });
});
