// Page views for the NationalStat site. Every value is escaped before it
// goes into the page, and every control on a page does what it says.

import { meta, headline, gdpYears, sectors, ageGroups, provinces, trade, labour } from './data.js';
import { barChart, lineChart, hbarChart } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const fmtUsd = (v) => `$${Math.round(v).toLocaleString('en-US')}`;
const fmtBn = (v) => `$${Math.round(v).toLocaleString('en-US')}bn`;

function cards(items) {
  return `<section class="cards">${items
    .map(
      (c) => `<a class="card" href="#/${c.slug}"><span class="card-label">${esc(c.label)}</span><span class="card-value">${esc(c.value)}</span><span class="card-detail">${esc(c.detail)}</span></a>`,
    )
    .join('')}</section>`;
}

function sourceNote() {
  return `<p class="source">Source: ${esc(meta.sources)}. ${esc(meta.note)}</p>`;
}

export function overview() {
  return `
  <h1>Indonesia in numbers</h1>
  <p class="lede">The headline statistics for the world's fourth most populous country — population, economy, work and living standards — from the official figures, kept in one place and updated as new releases arrive.</p>
  ${cards(headline)}
  <section class="panel">
    <h2>GDP, 2019–2024</h2>
    <p>Gross domestic product in current US dollars. The economy passed $1.3 trillion in 2022 and kept growing through 2024.</p>
    ${barChart({ values: gdpYears.map((d) => d.gdp), labels: gdpYears.map((d) => String(d.year)), format: fmtBn })}
    ${sourceNote()}
  </section>
  <section class="panel">
    <h2>Where to look next</h2>
    <ul class="links">
      <li><a href="#/population">Population</a> — how many people, where they live, and how the age structure is shifting.</li>
      <li><a href="#/economy">Economy</a> — GDP, growth, prices and trade, year by year.</li>
      <li><a href="#/labour">Work &amp; living standards</a> — jobs, wages and poverty.</li>
      <li><a href="#/regions">Provinces</a> — the ten most populous provinces, ranked and searchable.</li>
    </ul>
  </section>`;
}

export function population() {
  return `
  <p class="crumb"><a href="#/">&larr; Overview</a></p>
  <h1>Population</h1>
  <p class="lede">281.6 million people at mid-2024, growing about 0.9% a year. Two in three Indonesians live on Java, and the median age is just over 30 — a young country that is ageing slowly.</p>
  ${cards([
    { label: 'Population', value: '281.6m', detail: 'Mid-2024 estimate', slug: 'population' },
    { label: 'Annual growth', value: '0.9%', detail: '2023–2024', slug: 'population' },
    { label: 'Median age', value: '30.5 yrs', detail: '2024', slug: 'population' },
    { label: 'Life expectancy', value: '72.3 yrs', detail: '2023', slug: 'population' },
  ])}
  <section class="panel">
    <h2>Age structure, 2024</h2>
    <p>Almost a quarter of the population is under 15; about 69% is of working age.</p>
    ${hbarChart({ rows: ageGroups.map((a) => ({ name: a.group, value: a.share })), format: (v) => `${v.toFixed(1)}%` })}
    ${sourceNote()}
  </section>
  <section class="panel">
    <h2>Most populous provinces</h2>
    <p>West Java alone holds more people than most countries. See the full ranking on the <a href="#/regions">provinces page</a>.</p>
    <table>
      <thead><tr><th>Province</th><th>Population</th><th>Capital</th></tr></thead>
      <tbody>${provinces.slice(0, 5).map((p) => `<tr><td>${esc(p.name)}</td><td>${p.pop.toFixed(1)}m</td><td>${esc(p.capital)}</td></tr>`).join('')}</tbody>
    </table>
    ${sourceNote()}
  </section>`;
}

const metrics = {
  gdp: { label: 'GDP (US$ bn)', values: gdpYears.map((d) => d.gdp), format: fmtBn },
  perCapita: { label: 'GDP per capita (US$)', values: gdpYears.map((d) => d.perCapita), format: fmtUsd },
  inflation: { label: 'Inflation (% per year)', values: gdpYears.map((d) => d.inflation), format: (v) => `${v.toFixed(2)}%` },
  unemployment: { label: 'Unemployment (% of labour force)', values: gdpYears.map((d) => d.unemployment), format: (v) => `${v.toFixed(2)}%` },
};

export function economy(metric = 'gdp') {
  const m = metrics[metric] || metrics.gdp;
  const buttons = Object.entries(metrics)
    .map(
      ([key, def]) =>
        `<button type="button" data-metric="${key}" class="${key === metric ? 'active' : ''}" aria-pressed="${key === metric}">${esc(def.label)}</button>`,
    )
    .join('');
  return `
  <p class="crumb"><a href="#/">&larr; Overview</a></p>
  <h1>Economy</h1>
  <p class="lede">Real GDP grew 5.03% in 2024. Inflation fell back to 1.57% after the 2022 spike, and exports of $264.7 billion outpaced imports of $233.7 billion.</p>
  ${cards([
    { label: 'GDP', value: '$1.40tn', detail: '2024, current US$', slug: 'economy' },
    { label: 'Real growth', value: '5.03%', detail: '2024', slug: 'economy' },
    { label: 'Inflation', value: '1.57%', detail: 'CPI average, 2024', slug: 'economy' },
    { label: 'Trade balance', value: '+$31.0bn', detail: '2024 surplus', slug: 'economy' },
  ])}
  <section class="panel">
    <h2>Pick a series, 2019–2024</h2>
    <div class="metric-switch" role="group" aria-label="Choose a series">${buttons}</div>
    <div id="metric-chart">${lineChart({ values: m.values, labels: gdpYears.map((d) => String(d.year)), format: m.format })}</div>
    ${sourceNote()}
  </section>
  <section class="panel">
    <h2>What the economy makes</h2>
    <p>Share of GDP by sector, 2024. Manufacturing is the largest single sector; services together are more than half of output.</p>
    ${hbarChart({ rows: sectors.map((s) => ({ name: s.name, value: s.share })), format: (v) => `${v.toFixed(1)}%` })}
    ${sourceNote()}
  </section>
  <section class="panel">
    <h2>Top exports, 2024</h2>
    <table>
      <thead><tr><th>Product</th><th>Share of exports</th></tr></thead>
      <tbody>${trade.topExports.map((t) => `<tr><td>${esc(t.item)}</td><td>${t.share.toFixed(1)}%</td></tr>`).join('')}</tbody>
    </table>
    <p>Total exports $${trade.exports2024}bn · imports $${trade.imports2024}bn · surplus $31.0bn.</p>
    ${sourceNote()}
  </section>`;
}

export function labourPage() {
  return `
  <p class="crumb"><a href="#/">&larr; Overview</a></p>
  <h1>Work &amp; living standards</h1>
  <p class="lede">Unemployment fell to 4.91% in August 2024, the lowest in years, and the poverty rate eased to 9.03%. Most workers — 59.2% — are still in informal employment.</p>
  ${cards([
    { label: 'Unemployment', value: '4.91%', detail: 'August 2024', slug: 'labour' },
    { label: 'Workforce', value: '153.0m', detail: 'August 2024', slug: 'labour' },
    { label: 'Poverty rate', value: '9.03%', detail: 'March 2024', slug: 'labour' },
    { label: 'Informal work', value: '59.2%', detail: 'Share of workers', slug: 'labour' },
  ])}
  <section class="panel">
    <h2>Unemployment, 2019–2024</h2>
    <p>The pandemic pushed joblessness above 7% in 2020; it has fallen every year since.</p>
    ${lineChart({ values: gdpYears.map((d) => d.unemployment), labels: gdpYears.map((d) => String(d.year)), format: (v) => `${v.toFixed(2)}%` })}
    ${sourceNote()}
  </section>
  <section class="panel">
    <h2>Pay</h2>
    <p>${esc(labour.note)}</p>
    <table>
      <thead><tr><th>Measure</th><th>Value</th></tr></thead>
      <tbody>
        <tr><td>Workforce</td><td>${labour.workforce.toFixed(1)} million</td></tr>
        <tr><td>Employed</td><td>${labour.employed.toFixed(1)} million</td></tr>
        <tr><td>Informal employment</td><td>${labour.informalShare.toFixed(1)}% of workers</td></tr>
        <tr><td>Jakarta monthly minimum wage, 2024</td><td>Rp ${labour.minimumWageJakarta.toLocaleString('en-US')}</td></tr>
      </tbody>
    </table>
    ${sourceNote()}
  </section>`;
}

export function regions() {
  const rows = provinces
    .map(
      (p) =>
        `<tr><td>${esc(p.name)}</td><td data-sort="${p.pop}">${p.pop.toFixed(1)}m</td><td>${esc(p.capital)}</td><td data-sort="${p.density}">${p.density.toLocaleString('en-US')}</td></tr>`,
    )
    .join('');
  return `
  <p class="crumb"><a href="#/">&larr; Overview</a></p>
  <h1>Provinces</h1>
  <p class="lede">Indonesia has 38 provinces. The ten below hold about 192 million people — more than two-thirds of the country. Use the search box to filter, or click a column heading to sort.</p>
  <section class="panel">
    <label class="search-label" for="province-search">Search provinces</label>
    <input id="province-search" type="search" placeholder="Type a province name, e.g. java" autocomplete="off">
    <table id="province-table">
      <thead><tr>
        <th><button type="button" data-sort-col="0">Province</button></th>
        <th><button type="button" data-sort-col="1">Population</button></th>
        <th><button type="button" data-sort-col="2">Capital</button></th>
        <th><button type="button" data-sort-col="3">Density /km²</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p id="province-count">Showing 10 of 10 provinces.</p>
    ${sourceNote()}
  </section>`;
}

export function about() {
  return `
  <p class="crumb"><a href="#/">&larr; Overview</a></p>
  <h1>About this site</h1>
  <p class="lede">NationalStat gathers Indonesia's headline official statistics in one place: population, economy, work and living standards, and the provinces.</p>
  <section class="panel">
    <h2>Method &amp; sources</h2>
    <p>Figures come from BPS (Statistics Indonesia) and the World Bank, and are the published headline values for the year shown. Provincial populations are BPS mid-year estimates for 2024. GDP is in current US dollars; growth is real (constant-price) GDP. The poverty rate is the March 2024 release; unemployment is the August 2024 labour-force survey.</p>
    <p>Figures are rounded for readability. Where a series was revised after publication, this site shows the latest published value.</p>
  </section>
  <section class="panel">
    <h2>How the site works</h2>
    <p>Every page is a static file — no network requests, no tracking, no build step. Charts are drawn as inline SVG from the same data files the tables use. The site works on a desktop browser and on a phone.</p>
  </section>
  <section class="panel">
    <h2>Sections</h2>
    <ul class="links">
      <li><a href="#/">Overview</a> — the eight headline indicators.</li>
      <li><a href="#/population">Population</a> — age structure and the largest provinces.</li>
      <li><a href="#/economy">Economy</a> — GDP, prices, sectors and trade.</li>
      <li><a href="#/labour">Work &amp; living standards</a> — jobs, pay and poverty.</li>
      <li><a href="#/regions">Provinces</a> — the ten most populous provinces, searchable and sortable.</li>
    </ul>
  </section>`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no page at this address. <a href="#/">Back to the overview</a>.</p>`;
}
