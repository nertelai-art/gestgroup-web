/**
 * Quant s'omple (0-100) l'anell d'una xifra clau. Només és proporció on la xifra ho és: un percentatge
 * s'omple fins al seu valor i uns minuts, sobre l'hora. Un recompte («+25», «+100») tanca l'anell.
 */
export function gaugeFill({ value, suffix }: { value: number; suffix: string }): number {
  const unit = suffix.trim();
  if (unit === "%") return Math.min(100, Math.max(0, value));
  if (unit === "min") return Math.min(100, Math.max(0, (value / 60) * 100));
  return 100;
}
