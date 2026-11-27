// The deal finder's wiring: hash routing between the board and each deal's page, the search box,
// the category / store / discount filters, the sort order, the real-deals-only toggle, and the
// Cyber Monday countdown. All state lives here; views.js only turns state into HTML.

import { deals } from "./data.js";
import { discountPct, amountSaved, verdictFor } from "./verdict.js";
import { boardHero, filterBar, dealCard, detailView } from "./views.js";

const app = document.getElementById("app");

const state = { query: "", category: "All", store: "All stores", minPct: 0, sort: "pct", realOnly: false };

const categories = [...new Set(deals.map((deal) => deal.category))];
const stores = [...new Set(deals.map((deal) => deal.store))].sort();

const boardStats = {
  count: deals.length,
  stores: stores.length,
  realCount: deals.filter((deal) => verdictFor(deal).key === "real").length,
  bestPct: Math.max(...deals.map(discountPct)),
};

function visibleDeals() {
  const query = state.query.trim().toLowerCase();
  let list = deals.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All stores" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minPct) return false;
    if (state.realOnly && verdictFor(deal).key !== "real") return false;
    if (query && !`${deal.title} ${deal.store} ${deal.category}`.toLowerCase().includes(query)) return false;
    return true;
  });
  if (state.sort === "pct") list.sort((a, b) => discountPct(b) - discountPct(a));
  if (state.sort === "saved") list.sort((a, b) => amountSaved(b) - amountSaved(a));
  if (state.sort === "price") list.sort((a, b) => a.price - b.price);
  return list;
}

function renderGrid() {
  const list = visibleDeals();
  const grid = document.getElementById("grid");
  const count = document.getElementById("result-count");
  if (count) count.textContent = `${list.length} of ${deals.length} deals`;
  if (grid) {
    grid.innerHTML = list.length
      ? list.map(dealCard).join("")
      : `<p class="empty">No deals match that — clear the search or pick a wider discount.</p>`;
  }
}

function renderBoard() {
  app.innerHTML = `
    ${boardHero(boardStats)}
    ${filterBar(categories, stores, state)}
    <p id="result-count" class="result-count"></p>
    <div id="grid" class="grid"></div>`;
  renderGrid();
  startCountdown();
  document.getElementById("search").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderGrid();
  });
  document.getElementById("store-filter").addEventListener("change", (event) => {
    state.store = event.target.value;
    renderGrid();
  });
  document.getElementById("discount-filter").addEventListener("change", (event) => {
    state.minPct = Number(event.target.value);
    renderGrid();
  });
  document.getElementById("sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderGrid();
  });
  document.getElementById("real-only").addEventListener("click", (event) => {
    state.realOnly = !state.realOnly;
    event.currentTarget.classList.toggle("chip-on", state.realOnly);
    renderGrid();
  });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("chip-on", c === chip));
      renderGrid();
    });
  });
}

function renderDetail(id) {
  const deal = deals.find((candidate) => candidate.id === id);
  if (!deal) {
    renderBoard();
    return;
  }
  const related = deals
    .filter((candidate) => candidate.category === deal.category && candidate.id !== deal.id)
    .sort((a, b) => discountPct(b) - discountPct(a))
    .slice(0, 4);
  app.innerHTML = detailView(deal, related);
  window.scrollTo(0, 0);
}

function route() {
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/(.+)$/);
  if (dealMatch) renderDetail(dealMatch[1]);
  else renderBoard();
}

// Cyber Monday 2026 ends at midnight US Eastern on Tuesday 1 December (05:00 UTC).
const CYBER_MONDAY_END = Date.UTC(2026, 11, 1, 5, 0, 0);
let countdownTimer = null;

function startCountdown() {
  const el = document.getElementById("countdown");
  if (!el) return;
  const tick = () => {
    const left = Math.max(0, CYBER_MONDAY_END - Date.now());
    const hours = Math.floor(left / 3_600_000);
    const minutes = Math.floor((left % 3_600_000) / 60_000);
    const seconds = Math.floor((left % 60_000) / 1000);
    el.textContent = `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  };
  tick();
  clearInterval(countdownTimer);
  countdownTimer = setInterval(tick, 1000);
}

window.addEventListener("hashchange", route);
route();
