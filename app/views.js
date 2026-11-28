// Page views for Nusantara Stats. Each view returns HTML; main.js mounts it
// and then calls the matching draw function to paint the canvases.
import { YEARS, INDICATORS, COMPARE_COUNTRIES, REGIONS, SECTORS, KEY_FACTS, COUNTRY, LAST_UPDATED, indicatorById, latestValue, changeSince2019, formatValue } from "./data.js";

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function kpiCard(indicator) {
  const change = changeSince2019(indicator);
  const goodWhenUp = indicator.id !== "unemployment" && indicator.id !== "inflation";
  const good = goodWhenUp ? change.points >= 0 : change.points <= 0;
  const arrow = change.points >= 0 ? "▲" : "▼";
  const sign = change.points >= 0 ? "+" : "";
  return `<article class="kpi"><a href="#/indicator/${indicator.id}">
    <div class="kpi-label">${esc(indicator.name)}</div>
    <div class="kpi-value">${esc(formatValue(indicator, latestValue(indicator)))}</div>
    <div class="kpi-change ${good ? "up" : "down"}">${arrow} ${sign}${change.points.toFixed(indicator.decimals)} since 2019</div>
    <div class="kpi-year">Latest year: 2024 · ${esc(indicator.category)} · ${esc(indicator.unit)}</div>
  </a></article>`;
}

function indicatorTable(indicator) {
  const rows = YEARS.map((year, i) => `<tr><td>${year}</td><td>${esc(formatValue(indicator, indicator.series.Indonesia[i]))}</td><td>${esc(indicator.unit)}</td></tr>`).join("");
  return `<div class="scroll-x"><table class="data"><thead><tr><th>Year</th><th>Value</th><th>Unit</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function overviewView() {
  const pop = indicatorById("population");
  const gdp = indicatorById("gdp-per-capita");
  const life = indicatorById("life-expectancy");
  const jobs = indicatorById("unemployment");
  const cards = [pop, gdp, life, jobs].map(kpiCard).join("");
  const regionRows = REGIONS.map((r) => `<li><span>${esc(r.name)} <span class="meta">— ${esc(r.note)}</span></span><b>${r.share.toFixed(1)}%</b></li>`).join("");
  const factRows = KEY_FACTS.map((f) => `<li><span>${esc(f.label)}</span><b>${esc(f.value)}</b></li>`).join("");
  return `
  <section class="hero">
    <h1>Indonesia in numbers, 2019–2024</h1>
    <p>One clear place to explore the country's people, economy, health, work and connectivity — with trends you can read at a glance and comparisons across Southeast Asia.</p>
    <div class="cta-row">
      <a class="btn" href="#/indicators">Browse all indicators</a>
      <a class="btn ghost" href="#/compare">Compare countries</a>
    </div>
    <p class="disclaimer">Sample figures: every number on this site is an illustrative figure in a realistic range, shown with its year. It is not official statistics — see About &amp; method.</p>
  </section>

  <h2>At a glance — 2024</h2>
  <p class="section-sub">The four headline numbers, each linking to its full indicator page with a chart and a year-by-year table.</p>
  <div class="kpi-grid">${cards}</div>

  <div class="grid2" style="margin-top:16px">
    <section class="panel">
      <div class="panel-head"><div><h3>Population trend</h3><p>Indonesia, 2019–2024, million people</p></div><span class="tag">People</span></div>
      <div class="chart-wrap"><canvas class="chart" id="chart-pop" data-chart="line" data-indicator="population"></canvas></div>
      <p class="chart-note">Population grew from 270.6m in 2019 to 281.6m in 2024 — about 11 million more people in six years.</p>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h3>Economy by sector</h3><p>Share of GDP, 2024 (sample shares)</p></div><span class="tag amber">Economy</span></div>
      <div class="chart-wrap"><canvas class="chart" id="chart-sectors" data-chart="donut"></canvas></div>
      <div class="legend">${SECTORS.map((s, i) => `<span><i style="background:${["#0e5a54", "#12736b", "#1a8a7c", "#e8a13a", "#c96f2e", "#8aa8a2"][i]}"></i>${esc(s.name)} ${s.share}%</span>`).join("")}</div>
    </section>
  </div>

  <div class="grid2" style="margin-top:16px">
    <section class="panel">
      <h3>Where people live</h3>
      <p class="section-sub">Share of the population by island group, 2024.</p>
      <ul class="stat-list">${regionRows}</ul>
    </section>
    <section class="panel">
      <h3>Key facts</h3>
      <p class="section-sub">The basics about the country behind the numbers.</p>
      <ul class="stat-list">${factRows}</ul>
    </section>
  </div>

  <section class="panel">
    <div class="panel-head"><div><h3>GDP per capita, 2019–2024</h3><p>US dollars per person — the pandemic dip and the recovery after it.</p></div><a class="btn small" href="#/indicator/gdp-per-capita">Full indicator →</a></div>
    <div class="chart-wrap"><canvas class="chart short" id="chart-gdp" data-chart="line" data-indicator="gdp-per-capita"></canvas></div>
  </section>`;
}

export function indicatorsView(query) {
  const q = (query || "").trim().toLowerCase();
  const list = INDICATORS.filter((ind) => !q || ind.name.toLowerCase().includes(q) || ind.category.toLowerCase().includes(q) || ind.short.toLowerCase().includes(q));
  const cards = list.map((ind) => {
    const change = changeSince2019(ind);
    return `<article class="card">
      <span class="tag">${esc(ind.category)}</span>
      <h3><a href="#/indicator/${ind.id}">${esc(ind.name)}</a></h3>
      <p>${esc(ind.short)}</p>
      <div class="big">${esc(formatValue(ind, latestValue(ind)))}</div>
      <p class="meta">${esc(ind.unit)} · 2024 · change since 2019: ${change.points >= 0 ? "+" : ""}${change.points.toFixed(ind.decimals)}</p>
      <p><a href="#/indicator/${ind.id}">See trend, chart &amp; table →</a></p>
    </article>`;
  }).join("");
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Indicators</p>
  <h2 style="margin-top:0">All indicators</h2>
  <p class="lede">Six indicators across people, economy, health, work and connectivity. Use the search box in the header or the filter below — every card opens a page with a chart and a full 2019–2024 table.</p>
  <div class="chip-row" role="group" aria-label="Filter by category">
    <button class="chip${q === "" ? " on" : ""}" data-filter="">All</button>
    ${["People", "Economy", "Health", "Work", "Connectivity"].map((c) => `<button class="chip${q === c.toLowerCase() ? " on" : ""}" data-filter="${c.toLowerCase()}">${c}</button>`).join("")}
  </div>
  ${list.length ? `<div class="cards">${cards}</div>` : `<div class="panel empty"><p>No indicator matches “${esc(query)}”. Try “economy”, “health” or “population”.</p><p><a class="btn small" href="#/indicators">Show all indicators</a></p></div>`}
  <div class="note-box">All figures are illustrative sample figures with their year shown — not official statistics. <a href="#/about">Read the method note</a>.</div>`;
}

export function indicatorView(id) {
  const ind = indicatorById(id);
  if (!ind) {
    return `<p class="breadcrumb"><a href="#/">Home</a> / <a href="#/indicators">Indicators</a> / Not found</p>
    <div class="panel empty"><h2>Indicator not found</h2><p>There is no indicator with the id “${esc(id)}”.</p><p><a class="btn" href="#/indicators">Browse all indicators</a></p></div>`;
  }
  const change = changeSince2019(ind);
  const others = INDICATORS.filter((x) => x.id !== ind.id).slice(0, 3)
    .map((x) => `<li><a href="#/indicator/${x.id}">${esc(x.name)}</a> — <b>${esc(formatValue(x, latestValue(x)))}</b> (${esc(x.unit)}, 2024)</li>`).join("");
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / <a href="#/indicators">Indicators</a> / ${esc(ind.name)}</p>
  <h2 style="margin-top:0">${esc(ind.name)}</h2>
  <p class="lede">${esc(ind.description)}</p>
  <div class="kpi-grid" style="grid-template-columns:repeat(3,1fr)">
    <article class="kpi"><div class="kpi-label">Latest (2024)</div><div class="kpi-value">${esc(formatValue(ind, latestValue(ind)))}</div><div class="kpi-year">${esc(ind.unit)} · 2024</div></article>
    <article class="kpi"><div class="kpi-label">2019 value</div><div class="kpi-value">${esc(formatValue(ind, ind.series.Indonesia[0]))}</div><div class="kpi-year">${esc(ind.unit)} · 2019</div></article>
    <article class="kpi"><div class="kpi-label">Change 2019 → 2024</div><div class="kpi-value">${change.points >= 0 ? "+" : ""}${change.points.toFixed(ind.decimals)}</div><div class="kpi-year">${change.percent >= 0 ? "+" : ""}${change.percent.toFixed(1)}% over six years</div></article>
  </div>
  <section class="panel">
    <div class="panel-head"><div><h3>Trend, 2019–2024</h3><p>${esc(ind.name)} · ${esc(ind.unit)}</p></div><span class="tag">${esc(ind.category)}</span></div>
    <div class="chart-wrap"><canvas class="chart" id="chart-detail" data-chart="line" data-indicator="${ind.id}"></canvas></div>
    <p class="chart-note">${esc(ind.sourceNote)}</p>
  </section>
  <div class="grid2" style="margin-top:16px">
    <section class="panel"><h3>Year by year</h3>${indicatorTable(ind)}</section>
    <section class="panel">
      <h3>Indonesia vs neighbours, 2024</h3>
      <p class="section-sub">${esc(ind.name)} in six Southeast Asian countries.</p>
      <div class="chart-wrap"><canvas class="chart short" id="chart-compare-mini" data-chart="bar" data-indicator="${ind.id}"></canvas></div>
      <p style="margin-top:14px"><a class="btn small" href="#/compare">Open the full comparison →</a></p>
    </section>
  </div>
  <section class="panel"><h3>More indicators</h3><ul class="stat-list">${others}</ul></section>`;
}

export function compareView(selectedId) {
  const ind = indicatorById(selectedId) || INDICATORS[0];
  const rows = COMPARE_COUNTRIES.map((country) => {
    const value = ind.compare2024[country];
    const max = Math.max(...Object.values(ind.compare2024));
    const pct = Math.round((value / max) * 100);
    return `<tr><td>${esc(country)}${country === "Indonesia" ? " ★" : ""}</td><td>${esc(formatValue(ind, value))}</td><td><div class="bar-track"><div class="bar-fill${country === "Indonesia" ? " amber" : ""}" style="width:${pct}%"></div></div></td><td>${esc(ind.unit)}</td></tr>`;
  }).join("");
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / Compare</p>
  <h2 style="margin-top:0">Compare countries</h2>
  <p class="lede">Pick an indicator and see Indonesia beside five Southeast Asian neighbours in 2024. The bar chart and the table show the same numbers, so either one answers the question.</p>
  <div class="controls">
    <label class="field">Indicator
      <select id="compare-select">${INDICATORS.map((x) => `<option value="${x.id}"${x.id === ind.id ? " selected" : ""}>${esc(x.name)} — ${esc(x.unit)}</option>`).join("")}</select>
    </label>
  </div>
  <div class="chip-row" role="group" aria-label="Choose indicator">
    ${INDICATORS.map((x) => `<button class="chip${x.id === ind.id ? " on" : ""}" data-compare="${x.id}">${esc(x.name)}</button>`).join("")}
  </div>
  <section class="panel">
    <div class="panel-head"><div><h3>${esc(ind.name)}, 2024</h3><p>${esc(ind.short)} · ${esc(ind.unit)}</p></div><span class="tag">6 countries</span></div>
    <div class="chart-wrap"><canvas class="chart" id="chart-compare" data-chart="bar" data-indicator="${ind.id}"></canvas></div>
  </section>
  <section class="panel">
    <h3>Ranked table</h3>
    <div class="scroll-x"><table class="data"><thead><tr><th>Country</th><th>Value</th><th>Share of highest</th><th>Unit</th></tr></thead><tbody>${rows}</tbody></table></div>
    <p class="chart-note">★ marks Indonesia. Ranking uses the 2024 sample figures for the chosen indicator.</p>
  </section>
  <div class="note-box teal">Reading tip: a high GDP per capita or life expectancy is generally better; a high unemployment or inflation rate is generally worse. The page never hides which direction is good — see each indicator page for context.</div>`;
}

export function aboutView() {
  return `
  <p class="breadcrumb"><a href="#/">Home</a> / About &amp; method</p>
  <h2 style="margin-top:0">About &amp; method</h2>
  <p class="lede">Nusantara Stats is an original statistics explorer made for the make.fun bounty “Make the best national statistics site”. It is a design and usability exercise: the layout, text and charts are original, and the site works entirely offline from its own files.</p>
  <section class="panel">
    <h3>What the numbers are — honestly</h3>
    <p>Every figure on this site is an <strong>illustrative sample figure</strong> in a realistic range, written to show how a national statistics site presents data. The figures are consistent across pages (the same 2024 value appears on the overview, the indicator page and the comparison), and each one carries its year. <strong>They are not official statistics.</strong> Do not cite them as data from a statistics office, and do not use them for decisions that need real data.</p>
    <p>Why sample figures? A real statistics site would source every number from a national statistics office, a central bank or an international body, with a link to the release. This entry has no live data feed by design — it works with no network — so it uses clearly labelled sample figures instead of pretending to be an official source.</p>
  </section>
  <section class="panel">
    <h3>How to use the site</h3>
    <ul class="stat-list">
      <li><span><b>Overview</b> — the headline numbers and the big trends</span><span>Start here</span></li>
      <li><span><b>Indicators</b> — all six indicators, filterable by category</span><span>6 indicators</span></li>
      <li><span><b>Indicator page</b> — one indicator's chart, table and neighbours</span><span>2019–2024</span></li>
      <li><span><b>Compare</b> — Indonesia vs five neighbours, any indicator</span><span>6 countries</span></li>
      <li><span><b>Search</b> — the header search finds an indicator by name</span><span>Top of every page</span></li>
    </ul>
  </section>
  <section class="panel">
    <h3>Country covered</h3>
    <p>${esc(COUNTRY.name)} (${esc(COUNTRY.code)}) — capital ${esc(COUNTRY.capital)}, land area ${COUNTRY.areaKm2.toLocaleString("en-US")} km², ${esc(COUNTRY.islands)} islands, language ${esc(COUNTRY.language)}, currency ${esc(COUNTRY.currency)}.</p>
    <p>Comparison countries: ${COMPARE_COUNTRIES.join(", ")}.</p>
  </section>
  <div class="note-box">Built as static files only — no build step, no network requests, no tracking. Charts are drawn by hand on canvas; the site works on desktop and on a phone. Sample dataset last reviewed ${LAST_UPDATED}.</div>`;
}

export { esc };
