// Rendering: the board (hero, deal cards), the detail page for one deal, and the little inline
// SVG product pictures. Product art is drawn, not photographed — simple line icons in
// category-coloured tiles — because the site ships no image files and loads nothing at runtime.

import { discountPct, amountSaved, verdictFor, verdictReason } from "./verdict.js";
import { money, checkedLabel, escapeHtml } from "./format.js";

const ICON_PATHS = {
  earbuds: '<circle cx="8" cy="14" r="4"/><circle cx="24" cy="14" r="4"/><path d="M8 10V5a3 3 0 0 1 6 0M24 10V5a3 3 0 0 0-6 0"/>',
  headphones: '<path d="M5 19v-4a11 11 0 0 1 22 0v4"/><rect x="3" y="17" width="6" height="9" rx="2"/><rect x="23" y="17" width="6" height="9" rx="2"/>',
  speaker: '<rect x="9" y="3" width="14" height="26" rx="3"/><circle cx="16" cy="20" r="4"/><circle cx="16" cy="9" r="1.6"/>',
  tv: '<rect x="3" y="6" width="26" height="17" rx="2"/><path d="M12 28h8M16 23v5"/>',
  stick: '<rect x="13" y="3" width="6" height="18" rx="3"/><path d="M16 21v4M13 29h6"/>',
  laptop: '<rect x="6" y="7" width="20" height="13" rx="2"/><path d="M3 25h26l-2.5-5h-21z"/>',
  tablet: '<rect x="8" y="3" width="16" height="26" rx="2"/><path d="M15 25h2"/>',
  watch: '<rect x="10" y="8" width="12" height="15" rx="4"/><path d="M13 8V4h6v4M13 23v5h6v-5"/>',
  tag: '<path d="M4 4h10l14 14-10 10L4 14z"/><circle cx="10" cy="10" r="2.4"/>',
  reader: '<rect x="8" y="3" width="16" height="26" rx="2"/><path d="M12 9h8M12 13h8M12 17h5"/>',
  phone: '<rect x="10" y="3" width="12" height="26" rx="3"/><path d="M15 25h2"/>',
  ssd: '<rect x="4" y="10" width="24" height="12" rx="2"/><path d="M8 22v4M12 22v4M16 22v4M20 22v4M24 22v4"/>',
  board: '<rect x="5" y="5" width="22" height="22" rx="2"/><rect x="12" y="12" width="8" height="8"/><path d="M9 5V2M16 5V2M23 5V2M9 30v-3M16 30v-3M23 30v-3"/>',
  camera: '<rect x="4" y="10" width="24" height="15" rx="2"/><circle cx="16" cy="17" r="4.5"/><path d="M11 10l2-4h6l2 4"/>',
  plug: '<path d="M11 4v7M21 4v7M7 11h18v4a9 9 0 0 1-18 0zM16 24v6"/>',
  console: '<rect x="11" y="3" width="10" height="26" rx="5"/><circle cx="16" cy="10" r="1.6"/><path d="M13.5 18h5"/>',
  game: '<rect x="7" y="7" width="18" height="22" rx="2"/><path d="M7 13h18M12 22h8"/>',
  pad: '<path d="M8 11h16a7 7 0 0 1 7 7c0 4-3 6-6 4l-2.5-2.5h-13L7 22c-3 2-6 0-6-4a7 7 0 0 1 7-7z"/><path d="M10 14v6M7 17h6"/><circle cx="22" cy="15" r="1.3"/><circle cx="25" cy="18" r="1.3"/>',
  blocks: '<rect x="4" y="18" width="11" height="10"/><rect x="17" y="18" width="11" height="10"/><rect x="10" y="7" width="11" height="10"/><path d="M8 18v-3M12 18v-3M21 18v-3M25 18v-3M14 7V4M18 7V4"/>',
  bulb: '<path d="M16 3a8 8 0 0 1 5 14.6c-.7.5-1 1.2-1 2.4h-8c0-1.2-.3-1.9-1-2.4A8 8 0 0 1 16 3z"/><path d="M13 25h6M14 29h4"/>',
  vacuum: '<path d="M20 3v13l6 9"/><rect x="4" y="24" width="16" height="5" rx="2.5"/><circle cx="24" cy="27" r="2"/>',
  washer: '<rect x="7" y="3" width="18" height="26" rx="2"/><circle cx="16" cy="18" r="6"/><path d="M10 7h4"/>',
  battery: '<rect x="3" y="10" width="22" height="12" rx="2"/><path d="M28 14v4M8 14v4M13 14v4"/>',
  shoe: '<path d="M3 21c4 0 7-1 10-3l6-5c1 2 3 4 6 5l4 1v4H3z"/><path d="M3 27h26"/>',
};

export function iconSvg(name) {
  const paths = ICON_PATHS[name] ?? ICON_PATHS.tag;
  return `<svg class="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

const CATEGORY_CLASS = {
  Audio: "cat-audio", TVs: "cat-tvs", Tech: "cat-tech", Gaming: "cat-gaming",
  Toys: "cat-toys", "Smart Home": "cat-smart", Home: "cat-home", Fashion: "cat-fashion",
};

export function dealCard(deal) {
  const pct = discountPct(deal);
  const verdict = verdictFor(deal);
  return `
  <article class="card">
    <a class="tile ${CATEGORY_CLASS[deal.category] ?? ""}" href="#/deal/${deal.id}">
      ${iconSvg(deal.icon)}
      <span class="pct">−${pct}%</span>
      <span class="verdict verdict-${verdict.key}">${verdict.icon} ${verdict.label}</span>
    </a>
    <div class="card-body">
      <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
      <p class="store-line"><span class="store-chip">${escapeHtml(deal.store)}</span><span class="cat-label">${escapeHtml(deal.category)}</span></p>
      <p class="price-line"><span class="price">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span></p>
      <p class="save-line">You save ${money(amountSaved(deal))}</p>
      <p class="checked-line">Checked ${checkedLabel(deal.checked)}</p>
      <p class="card-links"><a href="#/deal/${deal.id}">Why this verdict?</a><a href="${deal.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} ↗</a></p>
    </div>
  </article>`;
}

export function boardHero(stats) {
  return `
  <section class="hero">
    <p class="hero-kicker">BLACK FRIDAY · FRIDAY 27 NOVEMBER 2026</p>
    <h1>Real deals.<br><span class="hero-accent">Checked today.</span></h1>
    <p class="hero-sub">${stats.count} deals read at the store or in a named deals source this morning —
    every one with its sale price, its usual price, and a straight answer to the only question that matters:
    is it <em>really</em> a deal?</p>
    <div class="hero-stats">
      <div class="stat"><strong>${stats.count}</strong><span>deals checked</span></div>
      <div class="stat"><strong>${stats.stores}</strong><span>stores</span></div>
      <div class="stat"><strong>${stats.realCount} 🔥</strong><span>real deals</span></div>
      <div class="stat"><strong>−${stats.bestPct}%</strong><span>deepest cut</span></div>
      <div class="stat countdown-stat"><strong id="countdown">--:--:--</strong><span>until Cyber Monday ends</span></div>
    </div>
  </section>`;
}

export function filterBar(categories, stores, state) {
  const catChips = ["All", ...categories].map((cat) =>
    `<button class="chip${state.category === cat ? " chip-on" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`).join("");
  const storeOptions = ["All stores", ...stores].map((store) =>
    `<option ${state.store === store ? "selected" : ""}>${escapeHtml(store)}</option>`).join("");
  return `
  <section class="filters" id="filters">
    <div class="filter-row">
      <input id="search" type="search" placeholder="Search deals — try “OLED”, “LEGO”, “headphones”…" value="${escapeHtml(state.query)}" aria-label="Search deals">
      <select id="store-filter" aria-label="Filter by store">${storeOptions}</select>
      <select id="discount-filter" aria-label="Filter by discount">
        <option value="0" ${state.minPct === 0 ? "selected" : ""}>Any discount</option>
        <option value="30" ${state.minPct === 30 ? "selected" : ""}>30% off or more</option>
        <option value="45" ${state.minPct === 45 ? "selected" : ""}>45% off or more</option>
        <option value="60" ${state.minPct === 60 ? "selected" : ""}>60% off or more</option>
      </select>
      <select id="sort" aria-label="Sort deals">
        <option value="pct" ${state.sort === "pct" ? "selected" : ""}>Biggest % off</option>
        <option value="saved" ${state.sort === "saved" ? "selected" : ""}>Biggest $ saved</option>
        <option value="price" ${state.sort === "price" ? "selected" : ""}>Lowest price</option>
      </select>
      <button id="real-only" class="real-toggle${state.realOnly ? " chip-on" : ""}">🔥 Real deals only</button>
    </div>
    <div class="chip-row">${catChips}</div>
  </section>`;
}

export function detailView(deal, related) {
  const pct = discountPct(deal);
  const verdict = verdictFor(deal);
  return `
  <article class="detail">
    <p><a class="back" href="#/">← All deals</a></p>
    <div class="detail-top">
      <div class="tile tile-big ${CATEGORY_CLASS[deal.category] ?? ""}">
        ${iconSvg(deal.icon)}
        <span class="pct">−${pct}%</span>
        <span class="verdict verdict-${verdict.key}">${verdict.icon} ${verdict.label}</span>
      </div>
      <div class="detail-info">
        <p class="store-line"><span class="store-chip">${escapeHtml(deal.store)}</span><span class="cat-label">${escapeHtml(deal.category)}</span></p>
        <h1>${escapeHtml(deal.title)}</h1>
        <p class="price-line price-big"><span class="price">${money(deal.price)}</span> <span class="was">${money(deal.was)}</span></p>
        <p class="save-line">You save ${money(amountSaved(deal))} (${pct}% off the usual price)</p>
        <a class="store-button" href="${deal.url}" target="_blank" rel="noopener">See it at ${escapeHtml(deal.store)} →</a>
        <p class="checked-line">Price checked ${checkedLabel(deal.checked)}</p>
        <p class="source-line">Read at: ${escapeHtml(deal.source)}</p>
      </div>
    </div>
    <section class="verdict-panel verdict-panel-${verdict.key}">
      <h2>${verdict.icon} Really a deal? ${verdict.label} — ${verdict.blurb}</h2>
      <p>${escapeHtml(verdictReason(deal))}</p>
      <p>${escapeHtml(deal.why)}</p>
    </section>
    <h2 class="related-title">More ${escapeHtml(deal.category)} deals</h2>
    <div class="grid">${related.map(dealCard).join("")}</div>
  </article>`;
}
