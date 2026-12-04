const TEXT_COLUMNS = new Set([
  "code", "region", "metier", "niveau", "indicateur", "unite", "libelle", "statut",
  "source_id", "fourchette", "id", "nom", "producteur", "periode", "description", "url",
]);

function parseValue(column, raw) {
  if (TEXT_COLUMNS.has(column)) return raw;
  if (raw === "") return null;
  const number = Number(raw);
  return Number.isNaN(number) ? raw : number;
}

function splitLine(line) {
  const cells = [];
  let cell = "";
  let quoted = false;

  for (let i = 0; i < line.length; i += 1) {
    const char = line[i];
    if (char === '"' && quoted && line[i + 1] === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      quoted = !quoted;
    } else if (char === "," && !quoted) {
      cells.push(cell);
      cell = "";
    } else {
      cell += char;
    }
  }
  cells.push(cell);
  return cells;
}

function parseCsv(text) {
  const [header, ...lines] = text.trim().split(/\r?\n/);
  const columns = splitLine(header);

  return lines.map((line) => {
    const cells = splitLine(line);
    return Object.fromEntries(columns.map((column, i) => [column, parseValue(column, cells[i] ?? "")]));
  });
}

async function fetchCsv(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Impossible de charger ${path}`);
  return parseCsv(await response.text());
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Impossible de charger ${path}`);
  return response.json();
}

export async function loadData() {
  const [regions, france, jobs, experience, context, sources, geo] = await Promise.all([
    fetchCsv("data/regions.csv"),
    fetchCsv("data/france.csv"),
    fetchCsv("data/metiers.csv"),
    fetchCsv("data/experience.csv"),
    fetchCsv("data/contexte.csv"),
    fetchCsv("data/sources.csv"),
    fetchJson("data/regions.geojson"),
  ]);

  return {
    regions,
    france: france[0],
    jobs,
    experience,
    context,
    sources: Object.fromEntries(sources.map((row) => [row.id, row])),
    geo,
  };
}
