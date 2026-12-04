import { formatDecimal, formatNumber } from "../format.js";

const COUNT_DURATION = 900;

function previousYear(current, change) {
  return Math.round(current / (1 + change / 100) / 10) * 10;
}

function share(part, whole) {
  return Math.round((part / whole) * 100);
}

function buildStates({ france, regions, experience }) {
  const before = previousYear(france.offres, france.offres_evolution);
  const idf = regions.find((region) => region.code === "11");
  const withProfile = experience.reduce((sum, row) => sum + row.offres, 0);
  const junior = share(experience[0].offres, withProfile);

  return [
    {
      key: "before",
      value: before,
      label: "offres il y a un an",
      text: `Au deuxième trimestre 2025, France Travail comptait environ <strong>${formatNumber(before)} offres</strong> d’emploi d’ingénieur informaticien. Chaque point en représente dix.`,
    },
    {
      key: "after",
      value: france.offres,
      label: "offres aujourd’hui",
      text: `Un an plus tard, il n’en reste que <strong>${formatNumber(france.offres)}</strong>. Dans le même temps, le nombre de candidats a augmenté de ${formatDecimal(france.demandeurs_evolution, 0)} %, à ${formatNumber(france.demandeurs)} personnes.`,
    },
    {
      key: "idf",
      value: idf.offres,
      label: "en Île-de-France",
      text: `L’Île-de-France en concentre à elle seule <strong>${formatNumber(idf.offres)}</strong>, soit ${share(idf.offres, france.offres)} % du total.`,
    },
    {
      key: "junior",
      value: junior,
      label: "% visent des débutants",
      text: `Et ces offres cherchent surtout des débutants : parmi celles qui précisent l’expérience demandée, <strong>${junior} %</strong> s’adressent à des profils de moins d’un an.`,
    },
  ];
}

function renderDots({ france, regions, experience }, states) {
  const total = Math.round(states[0].value / 10);
  const kept = Math.round(france.offres / 10);
  const idfDots = Math.round(regions.find((region) => region.code === "11").offres / 10);
  const juniorDots = Math.round((kept * states.at(-1).value) / 100);

  document.querySelector("#dots").innerHTML = Array.from({ length: total }, (_, index) => {
    if (index >= kept) return `<span class="dot dot--gone" style="--i: ${index - kept}"></span>`;
    const classes = ["dot", "dot--kept"];
    if (index < idfDots) classes.push("dot--idf");
    if (index < juniorDots) classes.push("dot--junior");
    return `<span class="${classes.join(" ")}"></span>`;
  }).join("");
}

function renderSteps(states) {
  document.querySelector("#steps").innerHTML = states
    .map((state) => `<div class="step" data-state="${state.key}"></div>`)
    .join("");
  document.querySelector("#dots-progress").innerHTML = states
    .map((state, index) => `<button type="button" data-index="${index}" aria-label="Étape ${index + 1} : ${state.label}"></button>`)
    .join("");
}

function showStory(element, html) {
  element.classList.remove("is-visible");
  requestAnimationFrame(() => {
    element.innerHTML = html;
    requestAnimationFrame(() => element.classList.add("is-visible"));
  });
}

function createCounter(element, initial) {
  let current = initial;
  let frame = null;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  element.textContent = formatNumber(initial);

  return (target) => {
    cancelAnimationFrame(frame);
    const from = current;
    const start = performance.now();

    const tick = (now) => {
      const progress = reduced ? 1 : Math.min((now - start) / COUNT_DURATION, 1);
      current = Math.round(from + (target - from) * (1 - (1 - progress) ** 3));
      element.textContent = formatNumber(current);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  };
}

function watchSteps(states) {
  const figure = document.querySelector("#dots-figure");
  const label = document.querySelector("#dots-label");
  const story = document.querySelector("#dots-story");
  const grid = document.querySelector("#dots");
  const bars = document.querySelectorAll("#dots-progress button");
  const countTo = createCounter(document.querySelector("#dots-count"), states[0].value);
  const steps = document.querySelectorAll(".step");

  function activate(key) {
    if (figure.dataset.state === key && story.innerHTML) return;
    const state = states.find((item) => item.key === key);
    figure.dataset.state = key;
    label.textContent = state.label;
    grid.setAttribute("aria-label", `${formatNumber(state.value)} ${state.label}`);
    const position = states.indexOf(state);
    bars.forEach((bar, index) => bar.classList.toggle("is-done", index <= position));
    showStory(story, state.text);
    countTo(state.value);
  }

  const observer = new IntersectionObserver(
    (entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => activate(entry.target.dataset.state)),
    { rootMargin: "-50% 0px -50% 0px" },
  );

  steps.forEach((step) => observer.observe(step));
  document.querySelector("#dots-progress").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) steps[Number(button.dataset.index)].scrollIntoView({ behavior: "smooth", block: "center" });
  });
  activate(states[0].key);
}

export function renderMarket(data) {
  const states = buildStates(data);
  renderDots(data, states);
  renderSteps(states);
  watchSteps(states);
  return [];
}
