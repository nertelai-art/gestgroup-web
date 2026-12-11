import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/** Tots els .tsx de src, recursivament. */
function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? sources(path) : entry.name.endsWith(".tsx") ? [path] : [];
  });
}

/**
 * Les taques de degradat (.blob) poden sortir pels costats de la secció, però mai per dalt ni per baix:
 * la secció veïna, si té fons opac, les talla rectes. Ha passat tres cops (11-12-2026).
 */
describe("taques", () => {
  it("cap .blob surt per dalt o per baix de la seva secció", () => {
    const vertical = /(^|\s|:)(-(top|bottom|inset-y)-\S+|(top|bottom)-\[-\S+)/;
    const found = sources("src").flatMap((file) =>
      [...readFileSync(file, "utf8").matchAll(/className="(blob\b[^"]*)"/g)].filter((match) => vertical.test(match[1] ?? "")).map((match) => `${file}: ${match[1]}`),
    );
    expect(found).toEqual([]);
  });
});
