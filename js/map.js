import { colors } from "./theme.js";

const MAP_NAME = "regions";

export function registerRegions(geo) {
  echarts.registerMap(MAP_NAME, geo);
}

export function mapOption({ regions, metric, selectedCode = null }) {
  const values = regions.map((region) => region[metric.key]).filter((value) => value !== null);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return {
    tooltip: {
      trigger: "item",
      formatter: ({ name, value }) =>
        `${name}<br><strong>${Number.isFinite(value) ? metric.format(value) : "Non diffusé"}</strong>`,
    },
    visualMap: {
      type: "continuous",
      min,
      max,
      inRange: { color: colors.ramp },
      orient: "horizontal",
      left: 0,
      bottom: 0,
      itemWidth: 12,
      itemHeight: 200,
      calculable: false,
      text: [metric.format(max), metric.format(min)],
      textGap: 10,
      textStyle: { color: colors.inkSoft, fontSize: 13 },
    },
    series: [
      {
        type: "map",
        map: MAP_NAME,
        nameProperty: "nom",
        layoutCenter: ["50%", "45%"],
        layoutSize: "94%",
        selectedMode: "single",
        itemStyle: { areaColor: colors.empty, borderColor: colors.paper, borderWidth: 1.5 },
        emphasis: {
          label: { show: true, color: colors.ink, fontWeight: 700, fontSize: 13, textBorderColor: colors.paper, textBorderWidth: 3 },
          itemStyle: { areaColor: colors.marker },
        },
        select: {
          label: { show: true, color: colors.ink, fontWeight: 700, fontSize: 14, textBorderColor: colors.paper, textBorderWidth: 3 },
          itemStyle: { areaColor: colors.secondary, borderColor: colors.paper },
        },
        data: regions.map((region) => ({
          name: region.region,
          code: region.code,
          value: region[metric.key] ?? "-",
          selected: region.code === selectedCode,
        })),
      },
    ],
  };
}
