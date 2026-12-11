import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { serviceIds } from "@/i18n/types";
import { pagePaths, routes } from "./routes";

describe("rutes", () => {
  it("tots els botons de reserva porten a l'àncora #reunion de Contacte", () => {
    expect(routes.booking("es")).toBe("/es/contacto#reunion");
    expect(routes.booking("ca")).toBe("/ca/contacto#reunion");
  });

  it("cada camí del sitemap té la seva pàgina", () => {
    for (const path of pagePaths) expect(existsSync(`src/app/[lang]${path}/page.tsx`), path).toBe(true);
  });

  it("cada servei té pàgina i surt al sitemap", () => {
    for (const id of serviceIds) expect(pagePaths).toContain(`/${id}`);
  });
});
