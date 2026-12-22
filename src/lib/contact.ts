// Validació del formulari de contacte (briefing v2.1, apartat 9.2). La fan servir el navegador i el
// servidor, igual.

import { serviceIds } from "@/i18n/types";

/** «Servicio de interés»: les tres línies i «No lo sé aún». Se'n pot marcar més d'una; «No lo sé aún» va sol. */
export const serviceChoices = [...serviceIds, "unknown"] as const;
export type ServiceChoice = (typeof serviceChoices)[number];

export type ContactInput = {
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  /** Nombre aproximat de línies o usuaris, tal com s'ha escrit. Opcional. */
  lines: string;
  /** Els serveis marcats, en l'ordre de `serviceChoices` i sense repetir. */
  services: ServiceChoice[];
  message: string;
  privacy: boolean;
};

export type ContactField = "name" | "company" | "email" | "phone" | "lines" | "service" | "privacy";
export type ContactErrors = Partial<Record<ContactField, true>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s]{6,20}$/;
const LINES = /^\d{1,6}$/;
const LIMITS = { name: 120, company: 160, role: 120, email: 200, phone: 30, lines: 10, message: 4000 };

export function isServiceChoice(value: unknown): value is ServiceChoice {
  return serviceChoices.includes(value as ServiceChoice);
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!input.name.trim() || input.name.length > LIMITS.name) errors.name = true;
  if (!input.company.trim() || input.company.length > LIMITS.company) errors.company = true;
  if (!EMAIL.test(input.email.trim()) || input.email.length > LIMITS.email) errors.email = true;
  if (!PHONE.test(input.phone.trim())) errors.phone = true;
  if (input.lines.trim() && !LINES.test(input.lines.trim())) errors.lines = true;
  const alone = input.services.includes("unknown") && input.services.length > 1;
  if (input.services.length === 0 || alone || !input.services.every(isServiceChoice)) errors.service = true;
  if (!input.privacy) errors.privacy = true;
  return errors;
}

/** Nom del camp parany: amagat a les persones, els robots l'omplen. La web vella en tenia un («atrapalo»). */
export const TRAP_FIELD = "website";

/** Si el camp parany porta text, és un robot: es respon com si s'hagués enviat, però no s'envia. */
export const isTrapped = (body: unknown) =>
  !!body && typeof body === "object" && typeof (body as Record<string, unknown>)[TRAP_FIELD] === "string" && ((body as Record<string, string>)[TRAP_FIELD] ?? "").trim() !== "";

/** Si la resposta de `/api/contact` diu que el correu ha sortit. Si no, no es poden donar les gràcies. */
export const wasDelivered = (body: unknown) => !!body && typeof body === "object" && (body as Record<string, unknown>).delivered === true;

/** Converteix un cos desconegut (JSON del navegador) en dades netes, o `null` si no té la forma esperada. */
export function parseContact(body: unknown): ContactInput | null {
  if (!body || typeof body !== "object") return null;
  const raw = body as Record<string, unknown>;
  const text = (key: string, max: number) => (typeof raw[key] === "string" ? (raw[key] as string).slice(0, max) : "");
  return {
    name: text("name", LIMITS.name + 1),
    company: text("company", LIMITS.company + 1),
    role: text("role", LIMITS.role),
    email: text("email", LIMITS.email + 1),
    phone: text("phone", LIMITS.phone + 1),
    lines: text("lines", LIMITS.lines),
    services: Array.isArray(raw.services) ? serviceChoices.filter((id) => (raw.services as unknown[]).includes(id)) : [],
    message: text("message", LIMITS.message),
    privacy: raw.privacy === true,
  };
}
