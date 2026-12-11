import { describe, expect, it } from "vitest";
import { parseContact, validateContact, type ContactInput } from "./contact";

const valid: ContactInput = {
  name: "Marta",
  company: "Exemple, S.L.",
  role: "",
  email: "marta@exemple.cat",
  phone: "+34 972 000 000",
  lines: "",
  service: "gestcost",
  message: "",
  privacy: true,
};

describe("validateContact", () => {
  it("accepta una sol·licitud completa; càrrec, línies i missatge són opcionals", () => {
    expect(validateContact(valid)).toEqual({});
    expect(validateContact({ ...valid, role: "Gerent", lines: "40", message: "Hola" })).toEqual({});
    expect(validateContact({ ...valid, service: "unknown" })).toEqual({});
  });

  it("marca cada camp obligatori que falla", () => {
    expect(validateContact({ ...valid, name: "  ", company: "", email: "marta@", phone: "abc", lines: "moltes", service: "", privacy: false })).toEqual({
      name: true,
      company: true,
      email: true,
      phone: true,
      lines: true,
      service: true,
      privacy: true,
    });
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

  it("descarta un servei desconegut i només accepta privacy === true", () => {
    const parsed = parseContact({ ...valid, service: "hack", privacy: "true" });
    expect(parsed?.service).toBe("");
    expect(parsed?.privacy).toBe(false);
  });

  it("omple amb text buit els camps que no són text", () => {
    expect(parseContact({ name: 3 })?.name).toBe("");
  });
});
