const integer = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 });

export function formatNumber(value) {
  return integer.format(value);
}

export function formatDecimal(value, digits = 1) {
  return value.toLocaleString("fr-FR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatEuros(value) {
  return `${formatNumber(value)} €`;
}

export function formatThousands(value) {
  return `${formatNumber(value)} k€`;
}

export function formatChange(value, digits = 1) {
  const sign = value > 0 ? "+" : value < 0 ? "−" : "";
  return `${sign}${formatDecimal(Math.abs(value), digits)} %`;
}

export function monthlyToYearly(monthly) {
  return (monthly * 12) / 1000;
}

export function percentGap(value, reference) {
  return ((value - reference) / reference) * 100;
}
