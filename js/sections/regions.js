import { formatChange, formatDecimal, formatEuros, formatNumber, percentGap } from "../format.js";
import { mapOption } from "../map.js";
import { metricFor, regionMetrics } from "../metrics.js";
import { sourceLabel } from "../sources.js";
import { createChart } from "../theme.js";

function renderStat(regions) {
  const salaries = regions.map((region) => region.salaire_median);
  const gap = percentGap(Math.max(...salaries), Math.min(...salaries));
  document.querySelector("#regions-stat").innerHTML =
    `+${formatDecimal(gap, 0)} %<small>d’écart de salaire médian entre la région la mieux payée et la moins bien payée</small>`;
}

function renderDotsText(regions, france) {
  const [first, second, third] = [...regions].sort((a, b) => (b.offres ?? 0) - (a.offres ?? 0));
  const share = Math.round((first.offres / france.offres) * 100);
  document.querySelector("#region-dots-text").textContent =
    `${first.region} concentre ${share} % des offres. Suivent ${second.region} et ${third.region}.`;
}

function renderOfferDots(regions, selectedCode) {
  const sorted = [...regions].sort((a, b) => (b.offres ?? -1) - (a.offres ?? -1));

  document.querySelector("#region-dots").innerHTML = sorted
    .map((region) => {
      const dots = region.offres ? "<span></span>".repeat(Math.round(region.offres / 10)) : "";
      const count = region.offres ? `${formatNumber(region.offres)} offres` : "non diffusé";
      return `
        <button type="button" class="region-block ${region.code === selectedCode ? "is-selected" : ""}" data-code="${region.code}">
          <span class="region-block__head">
            <span class="region-block__name">${region.region}</span>
            <span class="region-block__count">${count}</span>
          </span>
          <span class="mini-dots">${dots}</span>
        </button>`;
    })
    .join("");
}

function item(label, value, extra = "") {
  return `<div><dt>${label}</dt><dd>${value}${extra}</dd></div>`;
}

function renderDetail(region, france) {
  const gap = percentGap(region.salaire_median, france.salaire_median);
  const hasOffers = region.offres !== null;
  const trend = hasOffers
    ? `<small class="${region.offres_evolution < 0 ? "down" : "up"}">${formatChange(region.offres_evolution, 0)} en un an</small>`
    : "";

  document.querySelector("#region-detail").innerHTML = `
    <h3 class="region__name">${region.region}</h3>
    <p class="region__salary">
      Un ingénieur informaticien y gagne en médiane
      <strong class="mark">${formatEuros(region.salaire_median)}</strong> brut par mois,
      ${formatDecimal(Math.abs(gap), 0)} % ${gap >= 0 ? "de plus" : "de moins"} que la médiane nationale.
    </p>
    <dl class="region__list">
      ${item("Avant 35 ans", formatEuros(region.salaire_moins_35))}
      ${item("À partir de 35 ans", formatEuros(region.salaire_35_plus))}
      ${item("Offres d’emploi", hasOffers ? formatNumber(region.offres) : "Non diffusé", trend)}
      ${item("Part des offres françaises", hasOffers ? `${formatDecimal((region.offres / france.offres) * 100, 0)} %` : "—")}
      ${item("Offres pour un demandeur", region.tension !== null ? formatDecimal(region.tension, 1) : "—")}
      ${item("Loyer médian", `${formatDecimal(region.loyer_m2, 2)} € le m²`)}
    </dl>`;
}

function renderSwitch(selected, onChange) {
  const container = document.querySelector("#map-switch");
  container.innerHTML = Object.entries(regionMetrics)
    .map(([key, metric]) => `<button type="button" data-key="${key}" aria-pressed="${key === selected}">${metric.label}</button>`)
    .join("");

  container.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    container.querySelectorAll("button").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    onChange(button.dataset.key);
  });
}

export function renderRegions({ regions, france, sources }) {
  let selectedCode = "11";
  let metricKey = "salaire_median";

  renderStat(regions);
  renderDotsText(regions, france);

  const map = createChart(
    document.querySelector("#region-map"),
    mapOption({ regions, metric: metricFor(metricKey), selectedCode }),
  );

  function update() {
    const metric = metricFor(metricKey);
    renderOfferDots(regions, selectedCode);
    renderDetail(regions.find((region) => region.code === selectedCode), france);
    document.querySelector("#map-caption").textContent = `${metric.caption} Source : ${sourceLabel(sources[metric.source])}.`;
    map.setOption(mapOption({ regions, metric, selectedCode }), { replaceMerge: ["series", "visualMap"] });
  }

  function select(code) {
    if (!code) return;
    selectedCode = code;
    update();
  }

  map.on("click", ({ data }) => select(data?.code));
  document.querySelector("#region-dots").addEventListener("click", (event) => {
    select(event.target.closest(".region-block")?.dataset.code);
  });
  renderSwitch(metricKey, (key) => {
    metricKey = key;
    update();
  });

  update();
  return [map];
}
