import { serviceIds, type ServiceId } from "@/i18n/types";

/**
 * El diagnòstic de cinc preguntes. No és del briefing: és una proposta nostra (11-12-2026) i les
 * preguntes i el criteri els ha de validar Gestgroup. Cada resposta és l'índex de l'opció triada, en
 * l'ordre de `diag.questions` dels diccionaris:
 *
 *   0 quantes línies · 1 qui revisa les factures · 2 quan venç el contracte
 *   3 quant triguen a respondre · 4 qui porta la tecnologia
 */
export const questionCount = 5;

/** La clau de sessionStorage on el diagnòstic deixa el resum perquè el formulari de contacte l'ompli. */
export const diagnosisStorageKey = "gg-diagnostico";

/** Per a cada pregunta, quines opcions apunten a un servei. La 0 (mida) no en recomana cap. */
const signals: { question: number; options: number[]; service: ServiceId }[] = [
  // Ningú revisa les factures a fons, o administració quan pot: el control és Gestcost.
  { question: 1, options: [0, 1], service: "gestcost" },
  // El contracte venç aviat o no se sap quan: toca negociar, que també és Gestcost.
  { question: 2, options: [0, 3], service: "gestcost" },
  // Tot el que no és respondre en minuts: el suport de GestHelp.
  { question: 3, options: [1, 2, 3], service: "gesthelp" },
  // Ningú porta la tecnologia, o un tècnic sol: la gestió del departament, GestManager.
  // GestWorld (la gestió a altres països) no surt de cap pregunta: el diagnòstic no la recomana.
  { question: 4, options: [0, 1], service: "gestmanager" },
];

/** Si la llista té una resposta vàlida per a cada pregunta. */
export function isComplete(answers: readonly number[]): boolean {
  return answers.length === questionCount && answers.every((answer) => Number.isInteger(answer) && answer >= 0);
}

/** Per a un servei, les preguntes la resposta de les quals l'ha fet sortir, en ordre. Buit: no surt. */
export function reasons(answers: readonly number[], service: ServiceId): number[] {
  return signals.filter((signal) => signal.service === service && signal.options.includes(answers[signal.question] ?? -1)).map((signal) => signal.question);
}

/** Els serveis que recomanen les respostes, en l'ordre del menú i sense repetir. Buit: tot va bé. */
export function diagnose(answers: readonly number[]): ServiceId[] {
  return serviceIds.filter((id) => reasons(answers, id).length > 0);
}

/** El resum en text pla que s'envia amb el formulari: un titular i una línia per pregunta. */
export function summarize(heading: string, questions: readonly { q: string; options: readonly string[] }[], answers: readonly number[]): string {
  const lines = questions.flatMap((question, i) => {
    const option = question.options[answers[i] ?? -1];
    return option ? [`- ${question.q} ${option}`] : [];
  });
  return [heading, ...lines].join("\n");
}
