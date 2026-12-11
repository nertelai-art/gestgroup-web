import { serviceIds, type ServiceId } from "@/i18n/types";

/**
 * La reserva de «Reserva 20 minutos» amb el nostre disseny (11-12-2026). **És una simulació**: ensenya
 * a Gestgroup com quedarà el flux quan ens passin l'accés al seu Microsoft Bookings, i no reserva res.
 * El calendari continuarà sent el seu; el dia que hi hagi l'accés, `slotsFor` deixa de ser inventada i
 * passa a preguntar-los la disponibilitat, i `BookingFlow` envia la cita en lloc d'ensenyar-la.
 *
 * Res d'aquí mira el rellotge: el dia d'avui entra per paràmetre, com una data `AAAA-MM-DD`.
 */

/** El tema de la reunió: un dels tres serveis, o encara no se sap. */
export type BookingTopic = ServiceId | "unknown";
export const bookingTopics: readonly BookingTopic[] = [...serviceIds, "unknown"];

/**
 * Marca o desmarca un tema. Se'n poden triar diversos, però «encara no ho sé» va sol: triar-lo treu els
 * serveis, i triar un servei el treu a ell. El resultat surt sempre en l'ordre de `bookingTopics`.
 */
export function toggleTopic(current: readonly BookingTopic[], topic: BookingTopic): BookingTopic[] {
  if (current.includes(topic)) return current.filter((item) => item !== topic);
  if (topic === "unknown") return ["unknown"];
  const next: BookingTopic[] = [...current.filter((item) => item !== "unknown"), topic];
  return bookingTopics.filter((item) => next.includes(item));
}

/** On el diagnòstic deixa el que ha de viatjar amb la cita: els serveis recomanats i les respostes. */
export const diagnosisBookingKey = "gg-diagnostico-cita";

/** Quantes setmanes endavant es pot reservar. */
export const bookingWeeks = 3;

const day = 24 * 60 * 60 * 1000;

function parse(date: string): number {
  return Date.parse(`${date}T00:00:00Z`);
}

function format(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

/** La data local d'un instant, com `AAAA-MM-DD`. L'únic lloc on entra un `Date` de fora. */
export function isoDate(now: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/**
 * Els cinc dies feiners (de dilluns a divendres) de la setmana `week` comptant des d'avui: la 0 és la
 * setmana del proper dia feiner, que mai és avui mateix (no es reserva per d'aquí a una estona).
 */
export function workWeek(today: string, week: number): string[] {
  let first = parse(today) + day;
  while ([0, 6].includes(new Date(first).getUTCDay())) first += day;
  // Dilluns de la setmana d'aquest primer dia, més les setmanes que toquin.
  const monday = first - (new Date(first).getUTCDay() - 1) * day + week * 7 * day;
  return Array.from({ length: 5 }, (_, i) => format(monday + i * day));
}

/** Si un dia ja ha passat (o és avui) i no es pot triar. */
export function isPast(today: string, date: string): boolean {
  return parse(date) <= parse(today);
}

const hours = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "16:00", "16:30", "17:00"];

/**
 * Les hores lliures d'un dia. **Inventades**, però sempre les mateixes per al mateix dia (surten de la
 * data, no de l'atzar), perquè la simulació es comporti com un calendari de debò: uns dies més plens
 * que d'altres. Aquí hi anirà la disponibilitat real del seu Bookings.
 */
export function slotsFor(date: string): string[] {
  const seed = [...date].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 9973, 7);
  return hours.filter((_, i) => (seed + i * 7) % 3 !== 0);
}

/** El que el diagnòstic desa per a la reserva (JSON a sessionStorage). */
export function packDiagnosis(services: readonly ServiceId[], lines: readonly string[]): string {
  return JSON.stringify({ services, lines });
}

/**
 * El que la reserva en llegeix: els temes amb què s'arriba (els serveis recomanats) i les respostes,
 * una per línia. El que hi ha a sessionStorage no és de fiar: si no té la forma esperada, res.
 */
export function unpackDiagnosis(stored: string | null): { topics: ServiceId[]; lines: string[] } | null {
  if (!stored) return null;
  try {
    const data: unknown = JSON.parse(stored);
    if (typeof data !== "object" || data === null) return null;
    const { services, lines } = data as { services?: unknown; lines?: unknown };
    if (!Array.isArray(services) || !Array.isArray(lines)) return null;
    const text = lines.filter((line): line is string => typeof line === "string" && line.length > 0 && line.length <= 300).slice(0, 10);
    if (text.length === 0) return null;
    return { topics: serviceIds.filter((id) => services.includes(id)), lines: text };
  } catch {
    return null;
  }
}

export type BookingDetails = { name: string; company: string; email: string };

/** Quins camps de les dades falten o no són vàlids. Buit: es pot reservar. */
export function detailErrors(details: BookingDetails): (keyof BookingDetails)[] {
  const errors: (keyof BookingDetails)[] = [];
  if (!details.name.trim()) errors.push("name");
  if (!details.company.trim()) errors.push("company");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) errors.push("email");
  return errors;
}
