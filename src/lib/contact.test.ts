import { describe, expect, it } from "vitest";
import { isTrapped, parseContact, validateContact, wasDelivered, type ContactInput } from "./contact";

const valid: ContactInput = {
  name: "Marta",
  company: "Exemple, S.L.",
  role: "",
  email: "marta@exemple.cat",
  phone: "+34 972 000 000",
  lines: "",
  services: ["gestcost"],
  message: "",
  privacy: true,
};

describe("validateContact", () => {
  it("accepta una sol·licitud completa; càrrec, línies i missatge són opcionals", () => {
    expect(validateContact(valid)).toEqual({});
    expect(validateContact({ ...valid, role: "Gerent", lines: "40", message: "Hola" })).toEqual({});
    expect(validateContact({ ...valid, services: ["unknown"] })).toEqual({});
    expect(validateContact({ ...valid, services: ["gestcost", "gestmanager"] })).toEqual({});
  });

  it("marca cada camp obligatori que falla", () => {
    expect(validateContact({ ...valid, name: "  ", company: "", email: "marta@", phone: "abc", lines: "moltes", services: [], privacy: false })).toEqual({
      name: true,
      company: true,
      email: true,
      phone: true,
      lines: true,
      service: true,
      privacy: true,
    });
  });

  it("«No lo sé aún» no pot anar amb un servei", () => {
    expect(validateContact({ ...valid, services: ["gesthelp", "unknown"] })).toEqual({ service: true });
  });

  it("el telèfon és obligatori", () => {
    expect(validateContact({ ...valid, phone: "" })).toEqual({ phone: true });
  });

  it("rebutja textos massa llargs", () => {
    expect(validateContact({ ...valid, name: "a".repeat(121) }).name).toBe(true);
  });
});

describe("parseContact", () => {
  it("rebutja el que no és un objecte", () => {
    expect(parseContact(null)).toBeNull();
    expect(parseContact("hola")).toBeNull();
  });

  it("descarta els serveis desconeguts i els repetits, els ordena, i només accepta privacy === true", () => {
    const parsed = parseContact({ ...valid, services: ["hack", "gesthelp", "gestcost", "gesthelp", 3], privacy: "true" });
    expect(parsed?.services).toEqual(["gestcost", "gesthelp"]);
    expect(parseContact({ ...valid, services: "gestcost" })?.services).toEqual([]);
    expect(parsed?.privacy).toBe(false);
  });

  it("omple amb text buit els camps que no són text", () => {
    expect(parseContact({ name: 3 })?.name).toBe("");
  });
});

describe("isTrapped", () => {
  it("només atrapa qui omple el camp parany", () => {
    expect(isTrapped({ ...valid, website: "" })).toBe(false);
    expect(isTrapped(valid)).toBe(false);
    expect(isTrapped({ ...valid, website: "http://spam.test" })).toBe(true);
  });
});

// Fins al 22-12-2026 la pantalla deia «Gracias. Hemos recibido tu solicitud» encara que no s'hagués enviat res.
describe("wasDelivered", () => {
  it("només dona les gràcies si el correu ha sortit de debò", () => {
    expect(wasDelivered({ ok: true, delivered: true })).toBe(true);
    expect(wasDelivered({ ok: true, delivered: false })).toBe(false);
    expect(wasDelivered({ ok: true })).toBe(false);
    expect(wasDelivered(null)).toBe(false);
  });
});
