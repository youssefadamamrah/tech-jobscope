import { formatDecimal, formatEuros } from "../format.js";
import { sourceLink } from "../sources.js";

function formatValue({ valeur, unite }) {
  if (unite === "personnes" && valeur >= 1_000_000) return `${formatDecimal(valeur / 1_000_000, 1)} million`;
  if (unite === "%") return `${formatDecimal(valeur, Number.isInteger(valeur) ? 0 : 1)} %`;
  if (unite.startsWith("€")) return formatEuros(valeur);
  return formatDecimal(valeur, 0);
}

export function renderContext({ context, sources }) {
  document.querySelector("#context").innerHTML = context
    .map(
      (row) => `
        <div class="context__row">
          <p class="context__value">${formatValue(row)}</p>
          <p class="context__label">${row.libelle}</p>
          <p class="context__source">${sourceLink(sources[row.source_id])}${row.statut === "source" ? "" : `<br>${row.statut}`}</p>
        </div>`,
    )
    .join("");

  return [];
}
