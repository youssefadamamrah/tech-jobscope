export const colors = {};

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function loadColors() {
  Object.assign(colors, {
    primary: cssVar("--data-1"),
    secondary: cssVar("--data-2"),
    ink: cssVar("--ink"),
    inkSoft: cssVar("--ink-soft"),
    paper: cssVar("--paper"),
    grid: cssVar("--grid"),
    muted: cssVar("--data-1-soft"),
    connector: cssVar("--connector"),
    empty: cssVar("--empty"),
    marker: cssVar("--marker"),
    ramp: cssVar("--ramp").split(",").map((value) => value.trim()),
  });
}

const font = "'Bricolage Grotesque', system-ui, sans-serif";

function baseOption() {
  return {
    textStyle: { fontFamily: font, color: colors.ink },
    animationDuration: 700,
    tooltip: {
      backgroundColor: colors.ink,
      borderWidth: 0,
      padding: [10, 14],
      textStyle: { color: colors.paper, fontSize: 14, fontFamily: font },
      extraCssText: "border-radius: 4px;",
    },
  };
}

function axisLabel() {
  return { color: colors.inkSoft, fontSize: 13 };
}

export function shadowPointer() {
  return { type: "shadow", shadowStyle: { color: colors.ink, opacity: 0.06 } };
}

export function valueAxis(options = {}) {
  return {
    type: "value",
    axisLabel: axisLabel(),
    splitLine: { lineStyle: { color: colors.grid } },
    ...options,
  };
}

export function labelWidth() {
  return window.innerWidth < 640 ? 110 : 280;
}

export function categoryAxis(data, options = {}) {
  return {
    type: "category",
    data,
    axisTick: { show: false },
    axisLine: { show: false },
    axisLabel: { ...axisLabel(), color: colors.ink, fontSize: 14, width: labelWidth(), overflow: "truncate" },
    ...options,
  };
}

export function legend(options = {}) {
  return {
    top: 0,
    left: 0,
    icon: "circle",
    itemWidth: 11,
    itemHeight: 11,
    itemGap: 24,
    textStyle: { color: colors.ink, fontSize: 14, fontFamily: font },
    ...options,
  };
}

export function createChart(element, option) {
  const chart = echarts.init(element, null, { renderer: "svg" });
  chart.setOption(baseOption());
  chart.setOption(option);
  return chart;
}
