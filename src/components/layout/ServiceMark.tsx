import type { ServiceId } from "@/i18n/types";

/** Tres tons del color de cada servei, per a les tres peces de l'anell: clar, base i fosc. */
const tones: Record<ServiceId, [string, string, string]> = {
  gestcost: ["#f06cc6", "#b00080", "#7a005a"],
  gesthelp: ["#4fc3ff", "#1977bd", "#0f4f80"],
  gestmanager: ["#5fd6cf", "#0b8380", "#075856"],
  gestworld: ["#b3a5ff", "#6a52e0", "#3f2fa8"],
};

/**
 * La marca d'un servei: l'anell del logotip de Gestgroup (el mateix traç de `src/app/icon.svg`) tenyit
 * amb el color del servei. És una **proposta nostra** (11-12-2026) per distingir les línies; no és
 * cap logotip oficial i Gestgroup l'ha de validar abans de fer-lo servir fora del web.
 */
export function ServiceMark({ id, className }: { id: ServiceId; className?: string }) {
  const [light, base, dark] = tones[id];
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <path d="M2.2 56 A48.3 48.3 0 0 1 93.8 28.8 C84 20 70 15 57 17 C42 19 30 26 24 34 C21 40 20 45 21.5 50.5 Z" fill={light} />
      <path d="M2.2 56 A48.3 48.3 0 0 0 97.1 60 L76 64 C67 70 58 76 49 77.5 C40 72 30 62 21.5 50.5 Z" fill={base} />
      <path d="M56 41.4 C62 35 70 31 80 30.5 C86 30.5 91 32 96.2 35 A48.3 48.3 0 0 1 83.5 84 C80 76 80 68 77 61 C72 52 64 46 56 41.4 Z" fill={dark} />
    </svg>
  );
}
