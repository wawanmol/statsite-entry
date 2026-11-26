// NusaStat — main.js: hash router. One route per section; every section is
// reachable from the nav, and the active link is marked for the reader.
import { VIEWS, drawCharts, bindView } from './views.js';
import { SECTIONS } from './data.js';

const view = document.getElementById('view');
let currentRoute = null;
let resizeTimer = null;

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  return Object.prototype.hasOwnProperty.call(VIEWS, raw) ? raw : '';
}

function render() {
  const route = routeFromHash();
  view.innerHTML = VIEWS[route]();
  bindView();
  drawCharts();
  document.querySelectorAll('.site-nav a').forEach((a) => {
    const active = a.dataset.route === route;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  const section = SECTIONS.find((s) => s.route === route);
  document.title = route
    ? `NusaStat — ${section.title} Indonesia`
    : 'NusaStat — Statistik Indonesia dalam Angka';
  if (currentRoute !== route) window.scrollTo(0, 0);
  currentRoute = route;
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
window.addEventListener('resize', () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(drawCharts, 150);
});

render();
