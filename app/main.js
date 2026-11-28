// Router and page controls for NationalStat. Hash routes, no network.
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { overview, population, economy, labourPage, regions, about, missing } from './views.js';
import { lineChart } from './charts.js';
import { gdpYears } from './data.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a[data-route]');

const routes = {
  '': overview,
  '/': overview,
  '/population': population,
  '/economy': economy,
  '/labour': labourPage,
  '/regions': regions,
  '/about': about,
};

let currentMetric = 'gdp';

const metrics = {
  gdp: { values: gdpYears.map((d) => d.gdp), format: (v) => `$${Math.round(v).toLocaleString('en-US')}bn` },
  perCapita: { values: gdpYears.map((d) => d.perCapita), format: (v) => `$${Math.round(v).toLocaleString('en-US')}` },
  inflation: { values: gdpYears.map((d) => d.inflation), format: (v) => `${v.toFixed(2)}%` },
  unemployment: { values: gdpYears.map((d) => d.unemployment), format: (v) => `${v.toFixed(2)}%` },
};

function wireEconomy() {
  const box = app.querySelector('.metric-switch');
  if (!box) return;
  box.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-metric]');
    if (!button) return;
    currentMetric = button.dataset.metric;
    box.querySelectorAll('button').forEach((b) => {
      const on = b.dataset.metric === currentMetric;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const m = metrics[currentMetric];
    const chart = app.querySelector('#metric-chart');
    if (chart) chart.innerHTML = lineChart({ values: m.values, labels: gdpYears.map((d) => String(d.year)), format: m.format });
  });
}

function wireRegions() {
  const search = app.querySelector('#province-search');
  const table = app.querySelector('#province-table');
  if (!search || !table) return;
  const count = app.querySelector('#province-count');
  const body = table.querySelector('tbody');
  const allRows = Array.from(body.querySelectorAll('tr'));
  let sortCol = -1;
  let sortAsc = true;

  function apply() {
    const q = search.value.trim().toLowerCase();
    let visible = allRows.filter((r) => !q || r.cells[0].textContent.toLowerCase().includes(q));
    if (sortCol >= 0) {
      visible = [...visible].sort((a, b) => {
        const av = a.cells[sortCol].dataset.sort ?? a.cells[sortCol].textContent;
        const bv = b.cells[sortCol].dataset.sort ?? b.cells[sortCol].textContent;
        const an = Number(av);
        const bn = Number(bv);
        const cmp = Number.isFinite(an) && Number.isFinite(bn) ? an - bn : String(av).localeCompare(String(bv));
        return sortAsc ? cmp : -cmp;
      });
    }
    body.replaceChildren(...visible);
    if (count) count.textContent = `Showing ${visible.length} of ${allRows.length} provinces.`;
  }

  search.addEventListener('input', apply);
  table.querySelectorAll('th button[data-sort-col]').forEach((button) => {
    button.addEventListener('click', () => {
      const col = Number(button.dataset.sortCol);
      if (sortCol === col) sortAsc = !sortAsc;
      else {
        sortCol = col;
        sortAsc = true;
      }
      table.querySelectorAll('th button').forEach((b) => b.classList.remove('sorted'));
      button.classList.add('sorted');
      apply();
    });
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#/, '') || '/';
  const view = routes[hash] || missing;
  document.title = `${hash === '/' || hash === '' ? 'Indonesia in numbers' : document.title} | NationalStat`;
  app.innerHTML = view();
  document.title =
    hash === '/' || hash === ''
      ? 'Indonesia in numbers | NationalStat'
      : `${app.querySelector('h1') ? app.querySelector('h1').textContent : 'NationalStat'} | NationalStat`;
  navLinks.forEach((a) => {
    const on = a.dataset.route === hash || (a.dataset.route === '/' && (hash === '/' || hash === ''));
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (hash === '/economy') wireEconomy();
  if (hash === '/regions') wireRegions();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
