import type { ServiceId } from "@/i18n/types";

/**
 * El color de cada línia de servei, el de la segona paraula del seu rètol a la presentació del
 * 14-12-2026 (COST magenta, HELP blau, MANAGER verd blavós, WORLD violeta), enfosquit just perquè el
 * blanc s'hi llegeixi a sobre. Un sol lloc: targetes, pàgina de servei, diagnòstic, reserva i formulari.
 */
export const serviceColors: Record<ServiceId | "unknown", string> = {
  gestcost: "#b00080",
  gesthelp: "#1977bd",
  gestmanager: "#0b8380",
  gestworld: "#6a52e0",
  unknown: "#5b6472",
};
