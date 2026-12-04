export function sourceLabel(source) {
  return `${source.producteur}, ${source.nom}, ${source.periode}`;
}

export function sourceLink(source) {
  const label = sourceLabel(source);
  return source.url ? `<a href="${source.url}" target="_blank" rel="noopener">${label}</a>` : label;
}

export function renderSourceList(sources) {
  document.querySelector("#source-list").innerHTML = Object.values(sources)
    .map((source) => `<li>${sourceLink(source)}<span>${source.description}</span></li>`)
    .join("");
}

export function renderCaptions(sources) {
  document.querySelectorAll("[data-sources]").forEach((element) => {
    const labels = element.dataset.sources.split(" ").map((id) => sourceLabel(sources[id]));
    const title = labels.length > 1 ? "Sources" : "Source";
    element.insertAdjacentText("beforeend", ` ${title} : ${labels.join(" ; ")}.`);
  });
}
