import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { cookiePolicy, legalNotice, parseLinks, privacyPolicy } from "./legal";
import { site } from "./site";

const allText = (blocks: typeof privacyPolicy) =>
  blocks.flatMap((block) => ("text" in block ? [block.text] : "items" in block ? block.items : [...block.head, ...block.rows.flat()])).join("\n");

describe("textos legals", () => {
  it("porten les dades exactes del titular de la seva Nota legal", () => {
    for (const blocks of [legalNotice, privacyPolicy]) {
      const text = allText(blocks);
      expect(text).toContain("GESTGROUP IT SERVICES S.L.");
      expect(text).toContain("B56762339");
      expect(text).toContain("C/ Manuel Cazurro Ruiz, 3 - 3º 2ª | 17003 Girona");
    }
    expect(allText(privacyPolicy)).toContain(site.legal.email);
    expect(allText(legalNotice)).toContain("hoja GI 73901");
  });

  // Fins al 22-12-2026 era còpia de la web vella i deia que el web posava Google Analytics i PHPSESSID.
  it("la política de galetes no parla de les galetes de la web vella", () => {
    expect(allText(cookiePolicy)).not.toMatch(/analytics|_ga|_gid|PHPSESSID|rgpdModel|publicitari/i);
  });

  it("la política de galetes explica tot el que el codi desa al dispositiu", () => {
    const files = readdirSync("src", { recursive: true, encoding: "utf8" }).filter((file) => /\.tsx?$/.test(file) && !file.includes(".test."));
    const code = files.map((file) => readFileSync(join("src", file), "utf8"));
    const keys = new Set(code.flatMap((text) => [...text.matchAll(/"(gg-[a-z-]+)"/g)].map((match) => match[1] ?? "")));
    expect(keys.size).toBeGreaterThan(0);
    for (const key of keys) expect(allText(cookiePolicy)).toContain(key);
    // Si algun dia se'n posa una, cal refer el text («no utiliza cookies propias») i mirar el consentiment.
    for (const text of code) expect(text).not.toMatch(/document\.cookie|cookies\(\)|cookies\.set/);
  });
});

describe("parseLinks", () => {
  it("separa els enllaços i posa l'idioma", () => {
    expect(parseLinks("Vegi la [Política](/{lang}/privacidad).", "ca")).toEqual([
      { text: "Vegi la " },
      { text: "Política", href: "/ca/privacidad" },
      { text: "." },
    ]);
  });

  it("deixa igual un text sense enllaços", () => {
    expect(parseLinks("Res a fer", "es")).toEqual([{ text: "Res a fer" }]);
  });
});
