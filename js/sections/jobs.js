import { formatDecimal, formatThousands, monthlyToYearly, percentGap } from "../format.js";
import { sourceLabel } from "../sources.js";
import { categoryAxis, colors, createChart, labelWidth, shadowPointer, valueAxis } from "../theme.js";

function describe(job, reference, sources) {
  const gap = percentGap(job.mediane, reference);
  const direction = gap >= 0 ? "de plus" : "de moins";

  document.querySelector("#job-median").textContent = formatThousands(job.mediane);
  document.querySelector("#job-note").textContent =
    `La moitié des postes paie entre ${formatThousands(job.p25)} et ${formatThousands(job.p75)}. ` +
    `C’est ${formatDecimal(Math.abs(gap), 0)} % ${direction} que le salaire médian d’un ingénieur informaticien ` +
    `(${formatThousands(reference)}, ${sources.insee_salaires.producteur}). Source : ${sourceLabel(sources[job.source_id])}` +
    `${job.fourchette === "estimation" ? ", bornes estimées" : ""}.`;
}

function chartOption(sorted, selected) {
  const isSelected = (job) => job === selected;
  const narrow = window.innerWidth < 640;

  return {
    grid: { left: 16, right: narrow ? 16 : 120, top: 8, bottom: 32, containLabel: true },
    tooltip: {
      trigger: "axis",
      axisPointer: shadowPointer(),
      formatter: ([{ dataIndex }]) => {
        const job = sorted[dataIndex];
        return `${job.metier}<br>Médiane <strong>${formatThousands(job.mediane)}</strong><br>` +
          `De ${formatThousands(job.p25)} à ${formatThousands(job.p75)}`;
      },
    },
    xAxis: valueAxis({ min: 20, interval: narrow ? 40 : 20, axisLabel: { color: colors.inkSoft, formatter: (value) => `${value} k€` } }),
    yAxis: categoryAxis(
      sorted.map((job) => job.metier),
      {
        axisLabel: {
          width: labelWidth(),
          overflow: "truncate",
          fontSize: 14,
          color: colors.ink,
          formatter: (value) => (value === selected.metier ? `{selected|${value}}` : value),
          rich: { selected: { fontWeight: 800, fontSize: 14, color: colors.ink } },
        },
      },
    ),
    series: [
      {
        type: "bar",
        stack: "range",
        silent: true,
        data: sorted.map((job) => job.p25),
        itemStyle: { color: "transparent" },
      },
      {
        type: "bar",
        stack: "range",
        barWidth: 14,
        data: sorted.map((job) => ({
          value: job.p75 - job.p25,
          itemStyle: { color: isSelected(job) ? colors.secondary : colors.muted, borderRadius: 7 },
          label: {
            show: isSelected(job) && !narrow,
            position: "right",
            distance: 12,
            color: colors.ink,
            fontSize: 14,
            fontWeight: 700,
            formatter: () => `médiane ${formatThousands(job.mediane)}`,
          },
        })),
      },
      {
        type: "scatter",
        symbolSize: 13,
        z: 3,
        data: sorted.map((job) => ({
          value: job.mediane,
          itemStyle: {
            color: colors.paper,
            borderColor: isSelected(job) ? colors.ink : colors.primary,
            borderWidth: 3,
          },
        })),
      },
    ],
  };
}

function renderStat(jobs) {
  const medians = jobs.map((job) => job.mediane);
  const ratio = Math.max(...medians) / Math.min(...medians);
  document.querySelector("#jobs-stat").innerHTML =
    `×${formatDecimal(ratio, 1)}<small>entre le salaire médian du métier le moins payé et celui du mieux payé</small>`;
}

export function renderJobs({ jobs, france, sources }) {
  renderStat(jobs);
  const select = document.querySelector("#job-select");
  const sorted = [...jobs].sort((a, b) => a.mediane - b.mediane);
  const reference = Math.round(monthlyToYearly(france.salaire_median));
  const initial = jobs.find((job) => job.metier.startsWith("Développeur")) ?? jobs[0];

  select.innerHTML = jobs
    .map((job, index) => `<option value="${index}" ${job === initial ? "selected" : ""}>${job.metier}</option>`)
    .join("");

  const chart = createChart(document.querySelector("#jobs-chart"), chartOption(sorted, initial));

  function show(job) {
    select.value = String(jobs.indexOf(job));
    describe(job, reference, sources);
    chart.setOption(chartOption(sorted, job));
  }

  select.addEventListener("change", () => show(jobs[Number(select.value)]));
  chart.on("click", ({ dataIndex }) => show(sorted[dataIndex]));

  show(initial);
  return [chart];
}
