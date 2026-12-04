import { loadData } from "./data.js";
import { registerRegions } from "./map.js";
import { renderContext } from "./sections/context.js";
import { renderExperience } from "./sections/experience.js";
import { renderJobs } from "./sections/jobs.js";
import { renderMarket } from "./sections/market.js";
import { renderRegions } from "./sections/regions.js";
import { renderCaptions, renderSourceList } from "./sources.js";
import { loadColors } from "./theme.js";

function trackCurrentSection() {
  const links = document.querySelectorAll(".topbar__links a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry) => {
          links.forEach((link) => link.classList.toggle("is-current", link.hash === `#${entry.target.id}`));
        });
    },
    { rootMargin: "-40% 0px -55% 0px" },
  );

  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
}

function trackProgress() {
  const bar = document.querySelector("#progress");
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
  };

  window.addEventListener("scroll", update, { passive: true });
  update();
}

function hideMissingPhotos() {
  document.querySelectorAll(".photo img").forEach((image) => {
    const hide = () => image.closest(".photo").classList.add("is-missing");
    if (image.complete && image.naturalWidth === 0) hide();
    image.addEventListener("error", hide);
  });
}

function showError(error) {
  document.querySelector("main").innerHTML = `
    <section class="chapter wrap">
      <h2>Les données ne se sont pas chargées.</h2>
      <p class="lede">Ouvrez le projet avec un serveur local, par exemple l’extension Live Server de VS Code. (${error.message})</p>
    </section>`;
}

hideMissingPhotos();

async function start() {
  const [data] = await Promise.all([loadData(), document.fonts.ready]);
  loadColors();
  registerRegions(data.geo);
  renderCaptions(data.sources);
  renderSourceList(data.sources);

  const charts = [renderMarket, renderJobs, renderRegions, renderExperience, renderContext].flatMap((render) => render(data));

  window.addEventListener("resize", () => charts.forEach((chart) => chart.resize()));
  trackCurrentSection();
  trackProgress();
}

start().catch(showError);
