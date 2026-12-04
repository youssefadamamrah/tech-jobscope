import { formatEuros, percentGap } from "../format.js";
import { categoryAxis, colors, createChart, legend, shadowPointer, valueAxis } from "../theme.js";

function shares(values) {
  const total = values.reduce((sum, value) => sum + value, 0);
  const exact = values.map((value) => (value / total) * 100);
  const rounded = exact.map(Math.floor);
  const missing = 100 - rounded.reduce((sum, value) => sum + value, 0);

  exact
    .map((value, index) => ({ index, rest: value - Math.floor(value) }))
    .sort((a, b) => b.rest - a.rest)
    .slice(0, missing)
    .forEach(({ index }) => {
      rounded[index] += 1;
    });

  return rounded;
}

function renderIntro(experience, france) {
  const offers = shares(experience.map((row) => row.offres));
  const seekers = shares(experience.map((row) => row.demandeurs));
  const ageGap = Math.round(percentGap(france.salaire_35_plus, france.salaire_moins_35));

  document.querySelector("#xp-stat").innerHTML =
    `${offers[0]} %<small>des offres visent des profils de moins d’un an d’expérience</small>`;

  document.querySelector("#xp-lede").textContent =
    `Côté candidats, c’est l’inverse : ${seekers.at(-1)} % des demandeurs d’emploi ont plus de quatre ans de métier, ` +
    `et seulement ${seekers[0]} % sont débutants. Pour ceux qui restent, l’expérience paie : ` +
    `après 35 ans, le salaire médian est ${ageGap} % plus élevé.`;
}

function waffle(title, values, palette) {
  const cells = values.flatMap((count, level) => Array(count).fill(palette[level]));
  return `
    <div class="waffle">
      <p class="waffle__title">${title}</p>
      <div class="waffle__grid" role="img" aria-label="${title} : ${values.join(" %, ")} %">
        ${cells.map((color) => `<span style="background: ${color}"></span>`).join("")}
      </div>
    </div>`;
}

function renderWaffles(experience) {
  const palette = [colors.ramp[6], colors.ramp[4], colors.ramp[2]];
  const offers = shares(experience.map((row) => row.offres));
  const seekers = shares(experience.map((row) => row.demandeurs));

  const levels = experience.map((row) => row.niveau);
  const legendItems = levels
    .map((level, index) => `<li><button type="button" data-level="${index}" aria-pressed="false"><i style="background: ${palette[index]}"></i>${level}</button></li>`)
    .join("");

  const container = document.querySelector("#xp-waffles");
  container.innerHTML =
    waffle("Offres d’emploi", offers, palette, levels) +
    waffle("Demandeurs d’emploi", seekers, palette, levels) +
    `<ul class="waffle-legend">${legendItems}</ul>`;

  container.addEventListener("click", (event) => {
    const target = event.target.closest("[data-level]");
    if (!target) return;
    const level = container.dataset.focus === target.dataset.level ? "" : target.dataset.level;
    container.dataset.focus = level;
    container.querySelectorAll(".waffle-legend button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.level === level));
    });
  });
}

function renderByRegion(regions) {
  const sorted = [...regions].sort((a, b) => a.salaire_35_plus - b.salaire_35_plus);
  const top = sorted.at(-1);
  const young = "Avant 35 ans";
  const senior = "À partir de 35 ans";

  return createChart(document.querySelector("#xp-regions"), {
    legend: legend({ data: [young, senior] }),
    grid: { left: 16, right: 40, top: 48, bottom: 24, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: shadowPointer(),
      formatter: ([{ dataIndex }]) => {
        const region = sorted[dataIndex];
        return `${region.region}<br>${young} <strong>${formatEuros(region.salaire_moins_35)}</strong><br>` +
          `${senior} <strong>${formatEuros(region.salaire_35_plus)}</strong>`;
      },
    },
    xAxis: valueAxis({ min: 3000, max: Math.ceil(top.salaire_35_plus / 1000) * 1000, interval: 1000, axisLabel: { color: colors.inkSoft, formatter: (value) => formatEuros(value) } }),
    yAxis: categoryAxis(sorted.map((region) => region.region)),
    series: [
      {
        type: "bar",
        stack: "gap",
        silent: true,
        data: sorted.map((region) => region.salaire_moins_35),
        itemStyle: { color: "transparent" },
      },
      {
        type: "bar",
        stack: "gap",
        silent: true,
        barWidth: 2,
        data: sorted.map((region) => ({
          value: region.salaire_35_plus - region.salaire_moins_35,
          label: {
            show: region === top,
            position: "top",
            distance: 6,
            color: colors.ink,
            fontSize: 13,
            fontWeight: 700,
            formatter: () => `+${formatEuros(top.salaire_35_plus - top.salaire_moins_35)} par mois`,
          },
        })),
        itemStyle: { color: colors.connector },
      },
      {
        name: young,
        type: "scatter",
        symbolSize: 12,
        data: sorted.map((region) => region.salaire_moins_35),
        itemStyle: { color: colors.primary },
      },
      {
        name: senior,
        type: "scatter",
        symbolSize: 12,
        data: sorted.map((region) => region.salaire_35_plus),
        itemStyle: { color: colors.secondary },
      },
    ],
  });
}

export function renderExperience({ experience, france, regions }) {
  renderIntro(experience, france);
  renderWaffles(experience);
  return [renderByRegion(regions)];
}
