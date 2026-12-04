import { formatDecimal, formatEuros, formatNumber } from "./format.js";

export const regionMetrics = {
  salaire_median: {
    label: "Salaire médian",
    format: formatEuros,
    caption: "Salaire médian d’un ingénieur informaticien, en € brut par mois.",
    source: "insee_salaires",
  },
  offres: {
    label: "Offres d’emploi",
    format: formatNumber,
    caption: "Offres d’emploi d’ingénieur informaticien.",
    source: "france_travail_offres",
  },
  tension: {
    label: "Offres par demandeur",
    format: (value) => formatDecimal(value, 1),
    caption: "Nombre d’offres pour un demandeur d’emploi.",
    source: "france_travail_offres",
  },
  loyer_m2: {
    label: "Loyer au m²",
    format: (value) => `${formatDecimal(value, 2)} €`,
    caption: "Loyer d’annonce médian au m², en euros.",
    source: "carte_loyers",
  },
};

export function metricFor(key) {
  return { key, ...regionMetrics[key] };
}
