// Router + chart wiring for Nusantara Stats.
// Hash routes: #/ (overview), #/indicators, #/indicator/<id>, #/compare, #/about.
// Search in the header jumps to the indicators page filtered by the query.
import { YEARS, INDICATORS, COMPARE_COUNTRIES, indicatorById } from "./data.js";
import { drawLineChart, drawBarChart, drawDonut } from "./charts.js";
import { overviewView, indicatorsView, indicatorView, compareView, aboutView } from "./views.js";
import { SECTORS } from "./data.js";

const app = document.getElementById("app");
const searchForm = document.getElementById("topsearch");
const searchInput = document.getElementById("q");

let compareIndicator = "gdp-per-capita";
let indicatorQuery = "";

function parseRoute() {
  const raw = window.location.hash.replace(/^#\/?/, "");
  const parts = raw.split("/").filter((p) => p !== "");
  if (parts.length === 0) return { page: "overview" };
  if (parts[0] === "indicators") return { page: "indicators" };
  if (parts[0] === "indicator" && parts[1]) return { page: "indicator", id: decodeURIComponent(parts[1]) };
  if (parts[0] === "compare") return { page: "compare" };
  if (parts[0] === "about") return { page: "about" };
  return { page: "overview" };
}

function setActiveNav(page) {
  document.querySelectorAll("[data-nav]").forEach((link) => {
    const name = link.getAttribute("data-nav");
    const active = name === page || (page === "indicator" && name === "indicators");
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

function paintCharts() {
  document.querySelectorAll("canvas[data-chart]").forEach((canvas) => {
    const kind = canvas.getAttribute("data-chart");
    const indicatorId = canvas.getAttribute("data-indicator");
    if (kind === "donut") {
      drawDonut(canvas, SECTORS.map((s) => ({ name: s.name, value: s.share })), { centerLabel: "100%", centerSub: "of GDP", label: "Economy by sector" });
      return;
    }
    const indicator = indicatorById(indicatorId);
    if (!indicator) return;
    if (kind === "line") {
      drawLineChart(canvas, YEARS, indicator.series.Indonesia, { decimals: indicator.decimals, label: indicator.name + " trend" });
    } else if (kind === "bar") {
      const labels = COMPARE_COUNTRIES;
      const values = labels.map((country) => indicator.compare2024[country]);
      drawBarChart(canvas, labels, values, { decimals: indicator.decimals, label: indicator.name + " by country" });
    }
  });
}

function bindControls(route) {
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      indicatorQuery = button.getAttribute("data-filter") || "";
      render();
    });
  });
  document.querySelectorAll("[data-compare]").forEach((button) => {
    button.addEventListener("click", () => {
      compareIndicator = button.getAttribute("data-compare");
      render();
    });
  });
  const select = document.getElementById("compare-select");
  if (select) {
    select.addEventListener("change", () => {
      compareIndicator = select.value;
      render();
    });
  }
  if (route.page === "compare") {
    document.title = "Compare countries — Nusantara Stats";
  } else if (route.page === "indicator" && route.id) {
    const ind = indicatorById(route.id);
    document.title = (ind ? ind.name : "Indicator") + " — Nusantara Stats";
  } else if (route.page === "indicators") {
    document.title = "All indicators — Nusantara Stats";
  } else if (route.page === "about") {
    document.title = "About & method — Nusantara Stats";
  } else {
    document.title = "Nusantara Stats — Indonesia in Numbers";
  }
}

function render() {
  const route = parseRoute();
  let html;
  if (route.page === "indicators") html = indicatorsView(indicatorQuery);
  else if (route.page === "indicator") html = indicatorView(route.id);
  else if (route.page === "compare") html = compareView(compareIndicator);
  else if (route.page === "about") html = aboutView();
  else html = overviewView();
  app.innerHTML = html;
  setActiveNav(route.page);
  paintCharts();
  bindControls(route);
  window.scrollTo(0, 0);
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  indicatorQuery = searchInput.value.trim();
  if (window.location.hash !== "#/indicators") window.location.hash = "#/indicators";
  else render();
});

// Pressing "/" anywhere focuses the header search, a small keyboard shortcut.
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== searchInput) {
    event.preventDefault();
    searchInput.focus();
  }
});

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  // Repaint charts at the new width so they stay sharp after a resize.
  clearTimeout(window.__nusantaraResizeTimer);
  window.__nusantaraResizeTimer = setTimeout(paintCharts, 150);
});

render();
