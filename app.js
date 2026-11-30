import {
  cabinets,
  dataUpdatedAt,
  defaultRoomId,
  floors,
  kpoAllocations,
  kpoDelivery,
  kpoNotes,
  otherAssets,
  purchaseItems,
  purchaseLabel,
  purchaseLetter,
  purchaseTiers,
  rooms,
  standardControlTasks,
  statusLabels,
  unresolvedItems,
} from "./equipment-data.js?v=202611301944";
import { zakupyListopad } from "./zakupy-data.js?v=202611301944";
import { pokoj16 } from "./pokoj16-data.js?v=202611301944";
import {
  nis2Annex,
  nis2Deadlines,
  nis2Disclaimer,
  nis2Questions,
  nis2Recurring,
  nis2Roadmap,
  nis2SchoolDeadlines,
  nis2SchoolFindings,
  nis2Sources,
  nis2Summary,
  nis2Updated,
} from "./nis2-data.js?v=202611301944";

const els = {
  stats: document.querySelector("#stats"),
  search: document.querySelector("#search"),
  statusFilter: document.querySelector("#statusFilter"),
  floorJump: document.querySelector("#floorJump"),
  roomList: document.querySelector("#roomList"),
  resultCount: document.querySelector("#resultCount"),
  detail: document.querySelector("#roomDetail"),
  openItems: document.querySelector("#openItems"),
  openItemsCount: document.querySelector("#openItemsCount"),
  resourcesTabCount: document.querySelector("#resourcesTabCount"),
  nis2TabCount: document.querySelector("#nis2TabCount"),
  nis2Updated: document.querySelector("#nis2Updated"),
  nis2Disclaimer: document.querySelector("#nis2Disclaimer"),
  nis2Deadlines: document.querySelector("#nis2Deadlines"),
  nis2SchoolDeadlines: document.querySelector("#nis2SchoolDeadlines"),
  nis2Recurring: document.querySelector("#nis2Recurring"),
  nis2Summary: document.querySelector("#nis2Summary"),
  nis2Progress: document.querySelector("#nis2Progress"),
  nis2Roadmap: document.querySelector("#nis2Roadmap"),
  nis2Annex: document.querySelector("#nis2Annex"),
  nis2Findings: document.querySelector("#nis2Findings"),
  nis2Questions: document.querySelector("#nis2Questions"),
  nis2Sources: document.querySelector("#nis2Sources"),
  printNis2: document.querySelector("#printNis2"),
  shoppingTabCount: document.querySelector("#shoppingTabCount"),
  shoppingSummary: document.querySelector("#shoppingSummary"),
  shoppingTotals: document.querySelector("#shoppingTotals"),
  shoppingJump: document.querySelector("#shoppingJump"),
  shoppingSections: document.querySelector("#shoppingSections"),
  printShopping: document.querySelector("#printShopping"),
  resourcesSummary: document.querySelector("#resourcesSummary"),
  resourceTotal: document.querySelector("#resourceTotal"),
  resourceCards: document.querySelector("#resourceCards"),
  otherAssets: document.querySelector("#otherAssets"),
  cabinetList: document.querySelector("#cabinetList"),
  resourceNotes: document.querySelector("#resourceNotes"),
  printResources: document.querySelector("#printResources"),
  printSheet: document.querySelector("#printSheet"),
  catalogToggle: document.querySelector("#catalogToggle"),
  mobileCatalogToggle: document.querySelector("#mobileCatalogToggle"),
  catalogClose: document.querySelector("#catalogClose"),
  catalogDrawer: document.querySelector("#catalogDrawer"),
  drawerBackdrop: document.querySelector("#drawerBackdrop"),
  previousRoom: document.querySelector("#previousRoom"),
  nextRoom: document.querySelector("#nextRoom"),
  mobileRoomPosition: document.querySelector("#mobileRoomPosition"),
  viewTabs: document.querySelector("#viewTabs"),
  roomsTab: document.querySelector("#roomsTab"),
  roomsTabCount: document.querySelector("#roomsTabCount"),
  purchasesTabCount: document.querySelector("#purchasesTabCount"),
  purchaseSummary: document.querySelector("#purchaseSummary"),
  purchaseLists: document.querySelector("#purchaseLists"),
  printPurchases: document.querySelector("#printPurchases"),
  calcTotal: document.querySelector("#calcTotal"),
  calcMeta: document.querySelector("#calcMeta"),
  calcBreakdown: document.querySelector("#calcBreakdown"),
  calcWarning: document.querySelector("#calcWarning"),
  calcSelectAll: document.querySelector("#calcSelectAll"),
  calcClear: document.querySelector("#calcClear"),
  calcReset: document.querySelector("#calcReset"),
};

const VIEW_HASHES = { purchases: "#zakupy", resources: "#zasoby", nis2: "#nis2", shopping: "#zakupy-listopad", room16: "#pokoj-nauczycielski-16" };
const VIEW_TITLES = { purchases: "Do zakupu", resources: "Zasoby", nis2: "NIS2. Przepisy", shopping: zakupyListopad.tytul, room16: "Pokój nauczycielski 16" };
const baseTitle = document.title;

const mobileCatalogQuery = window.matchMedia("(max-width: 980px)");
const catalogToggles = [els.catalogToggle, els.mobileCatalogToggle];
let lastCatalogTrigger = els.catalogToggle;

const roomIdFromHash = () => decodeURIComponent(location.hash.replace("#room-", ""));
const roomExists = (id) => rooms.some((room) => room.id === id);
const viewFromHash = () => Object.keys(VIEW_HASHES).find((view) => VIEW_HASHES[view] === location.hash) ?? "rooms";

const state = {
  view: viewFromHash(),
  query: "",
  status: "all",
  activeId: roomExists(roomIdFromHash()) ? roomIdFromHash() : defaultRoomId,
};

const normalize = (value) => String(value)
  .toLowerCase()
  .normalize("NFD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/ł/g, "l");

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
}[char]));

const floorById = (id) => floors.find((floor) => floor.id === id);
const roomById = (id) => rooms.find((room) => room.id === id);
const roomsOnFloor = (floorId) => rooms.filter((room) => room.floor === floorId);
const chipLabel = (room) => room.short || room.name.replace(/^Sala\s+/, "");

const roomPath = (room) => {
  const floor = floorById(room.floor);
  return [floor?.building, floor?.label, room.place].filter(Boolean);
};

const roomSearchText = (room) => normalize([
  room.name,
  roomPath(room).join(" "),
  room.purpose,
  room.teachers.join(" "),
  room.equipment.flatMap((item) => [item.name, ...item.items]).join(" "),
  standardControlTasks.join(" "),
  room.urgentTasks.map((task) => task.text).join(" "),
  room.tasks.map((task) => task.text).join(" "),
  room.decisions.join(" "),
  room.notes.join(" "),
].join(" "));

const searchIndex = new Map(rooms.map((room) => [room.id, roomSearchText(room)]));

const filteredRooms = () => {
  const query = normalize(state.query.trim());
  return rooms.filter((room) => {
    const matchesQuery = !query || searchIndex.get(room.id).includes(query);
    const matchesStatus = state.status === "all" || room.status === state.status;
    return matchesQuery && matchesStatus;
  });
};

const activeRoom = () => roomById(state.activeId) || filteredRooms()[0] || rooms[0];

const listItems = (items, className = "") => {
  if (!items?.length) return "";
  return `<ul${className ? ` class="${className}"` : ""}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
};

const taskItems = (tasks, className = "") => {
  if (!tasks?.length) return "";
  const items = tasks.map((task) => `<li${task.done ? ' class="is-done"' : ""}>${task.done ? '<span class="visually-hidden">Zrobione: </span>' : ""}${escapeHtml(task.text)}</li>`);
  return `<ul${className ? ` class="${className}"` : ""}>${items.join("")}</ul>`;
};

const taskTitle = (title, tasks) => {
  const doneCount = tasks.filter((task) => task.done).length;
  return doneCount ? `${title} · zrobione ${doneCount} z ${tasks.length}` : title;
};

const statusBadge = (status) => `<span class="badge ${status}">${escapeHtml(statusLabels[status])}</span>`;

const setCatalogOpen = (isOpen, { restoreFocus = true } = {}) => {
  if (!mobileCatalogQuery.matches) isOpen = false;
  document.body.classList.toggle("catalog-open", isOpen);
  document.documentElement.classList.toggle("catalog-open", isOpen);
  els.catalogDrawer.dataset.open = String(isOpen);
  els.catalogDrawer.toggleAttribute("inert", mobileCatalogQuery.matches && !isOpen);
  els.catalogDrawer.setAttribute("aria-hidden", String(mobileCatalogQuery.matches && !isOpen));
  catalogToggles.forEach((toggle) => toggle.setAttribute("aria-expanded", String(isOpen)));
  els.drawerBackdrop.hidden = !isOpen;

  if (isOpen) {
    requestAnimationFrame(() => els.catalogClose.focus());
  } else if (restoreFocus && mobileCatalogQuery.matches) {
    lastCatalogTrigger?.focus();
  }
};

const openCatalog = (trigger) => {
  lastCatalogTrigger = trigger;
  setCatalogOpen(true);
};

const renderStats = () => {
  const counts = rooms.reduce((acc, room) => {
    acc[room.status] = (acc[room.status] || 0) + 1;
    return acc;
  }, {});

  const tiles = [
    ["all", "Wszystkie sale", rooms.length],
    ...["missing", "todo", "decision", "check", "ready"].map((status) => [status, statusLabels[status], counts[status] || 0]),
  ];

  els.stats.innerHTML = tiles.map(([status, label, value]) => `
    <button class="stat ${status}" type="button" data-status="${status}" aria-pressed="${state.status === status}">
      <span class="stat-value">${value}</span>
      <span class="stat-label">${escapeHtml(label)}</span>
    </button>
  `).join("");
};

const renderFilters = () => {
  els.statusFilter.innerHTML += Object.entries(statusLabels)
    .map(([value, label]) => `<option value="${value}">${escapeHtml(label)}</option>`)
    .join("");
};

const renderFloorJump = () => {
  const visibleRooms = filteredRooms();
  const activeFloor = activeRoom().floor;

  els.floorJump.innerHTML = floors.map((floor) => {
    const count = visibleRooms.filter((room) => room.floor === floor.id).length;
    return `
      <button class="floor-chip ${floor.id === activeFloor ? "is-current" : ""}" type="button" data-floor="${escapeHtml(floor.id)}" ${count ? "" : "disabled"}>
        ${escapeHtml(floor.short)}
        <span>${count}</span>
      </button>
    `;
  }).join("");
};

const renderList = () => {
  const visibleRooms = filteredRooms();
  els.resultCount.textContent = visibleRooms.length;

  if (!visibleRooms.length) {
    els.roomList.innerHTML = `<div class="empty-state">Brak sal dla wybranych filtrów.</div>`;
    return;
  }

  els.roomList.innerHTML = floors.map((floor) => {
    const floorRooms = visibleRooms.filter((room) => room.floor === floor.id);
    if (!floorRooms.length) return "";

    return `
      <section class="floor-group" data-floor="${escapeHtml(floor.id)}">
        <h3 class="floor-heading">
          <span>${escapeHtml(floor.label)}</span>
          <span class="floor-count">${floorRooms.length}</span>
        </h3>
        ${floorRooms.map((room) => `
          <button class="room-row ${room.id === state.activeId ? "is-active" : ""}" type="button" data-room-id="${escapeHtml(room.id)}" ${room.id === state.activeId ? 'aria-current="true"' : ""}>
            <span class="row-top">
              <span class="row-title">${escapeHtml(room.name)}</span>
              ${statusBadge(room.status)}
            </span>
            ${room.purpose ? `<span class="row-purpose">${escapeHtml(room.purpose)}</span>` : ""}
          </button>
        `).join("")}
      </section>
    `;
  }).join("");
};

const keepActiveRowVisible = () => {
  const row = els.roomList.querySelector(".room-row.is-active");
  if (!row) return;
  const listRect = els.roomList.getBoundingClientRect();
  const rowRect = row.getBoundingClientRect();
  const headingOffset = 40;
  if (rowRect.top < listRect.top + headingOffset || rowRect.bottom > listRect.bottom) {
    const rowCenter = rowRect.top + rowRect.height / 2;
    const listCenter = listRect.top + listRect.height / 2;
    els.roomList.scrollTop += rowCenter - listCenter;
  }
};

const renderMobileNavigation = () => {
  const visibleRooms = filteredRooms();
  const activeIndex = visibleRooms.findIndex((room) => room.id === state.activeId);
  const hasActiveRoom = activeIndex >= 0;
  const floorLabel = floorById(activeRoom().floor)?.short;

  els.previousRoom.disabled = !hasActiveRoom || activeIndex === 0;
  els.nextRoom.disabled = !hasActiveRoom || activeIndex === visibleRooms.length - 1;
  els.mobileRoomPosition.textContent = `${floorLabel} · ${hasActiveRoom ? activeIndex + 1 : 0} z ${visibleRooms.length}`;
};

const roomLink = (room, { current = false, label = chipLabel(room), extraClass = "" } = {}) => `
  <a class="room-chip ${current ? "is-current" : ""} ${extraClass}" href="#room-${encodeURIComponent(room.id)}" data-room-id="${escapeHtml(room.id)}" title="${escapeHtml(room.name)}" ${current ? 'aria-current="page"' : ""}>${escapeHtml(label)}</a>
`;

const renderSwitcher = (room) => `
  <nav class="room-switcher" aria-label="Przełączanie sal">
    <div class="switcher-row floor-tabs">
      ${floors.map((floor) => {
        const first = roomsOnFloor(floor.id)[0];
        return `<a class="floor-tab ${floor.id === room.floor ? "is-current" : ""}" href="#room-${encodeURIComponent(first.id)}" data-room-id="${escapeHtml(first.id)}" ${floor.id === room.floor ? 'aria-current="true"' : ""}>${escapeHtml(floor.short)}</a>`;
      }).join("")}
    </div>
    <div class="switcher-row room-chips">
      ${roomsOnFloor(room.floor).map((item) => roomLink(item, { current: item.id === room.id })).join("")}
    </div>
  </nav>
`;

const renderPager = () => {
  const visibleRooms = filteredRooms();
  const index = visibleRooms.findIndex((room) => room.id === state.activeId);
  const previous = index > 0 ? visibleRooms[index - 1] : null;
  const next = index >= 0 ? visibleRooms[index + 1] : null;

  const link = (target, direction) => {
    if (!target) return `<span class="pager-link is-empty" aria-hidden="true"></span>`;
    const floor = floorById(target.floor);
    return `
      <a class="pager-link ${direction}" href="#room-${encodeURIComponent(target.id)}" data-room-id="${escapeHtml(target.id)}">
        <span class="pager-hint">${direction === "prev" ? "← Poprzednia" : "Następna →"}</span>
        <strong>${escapeHtml(target.name)}</strong>
        <span class="pager-floor">${escapeHtml(floor.label)}</span>
      </a>
    `;
  };

  return `<nav class="detail-pager" aria-label="Sąsiednie sale">${link(previous, "prev")}${link(next, "next")}</nav>`;
};

const section = (title, body, className = "") => `
  <section class="detail-section ${className}">
    <h3>${escapeHtml(title)}</h3>
    ${body}
  </section>
`;

const renderDetail = () => {
  const room = activeRoom();
  state.activeId = room.id;

  const equipment = room.equipment.length
    ? `<div class="equipment-groups">${room.equipment.map((item) => `
        <div class="equipment-group">
          <h4>${escapeHtml(item.name)}</h4>
          ${listItems(item.items)}
        </div>
      `).join("")}</div>`
    : `<p class="placeholder">Brak wpisanego wyposażenia.</p>`;

  const teachers = room.teachers.length
    ? listItems(room.teachers, "plain-list")
    : `<p class="placeholder">Do uzupełnienia.</p>`;

  const controls = `
    <section class="detail-section control-section">
      <details class="control-details" open>
        <summary>Stała kontrola techniczna</summary>
        ${listItems(standardControlTasks, "checklist")}
      </details>
    </section>
  `;

  els.detail.innerHTML = `
    <header class="detail-header">
      <nav class="breadcrumb" aria-label="Położenie sali">
        ${roomPath(room).map((part) => `<span>${escapeHtml(part)}</span>`).join("")}
      </nav>
      <div class="detail-title">
        <h2 tabindex="-1">${escapeHtml(room.name)}</h2>
        ${statusBadge(room.status)}
      </div>
      ${room.purpose ? `<p class="detail-purpose">${escapeHtml(room.purpose)}</p>` : ""}
      <div class="detail-actions">
        <button class="primary" id="printRoom" type="button">Drukuj kartę</button>
        <a href="https://nawigacja.szkolamistrzow.info/?room=${encodeURIComponent(room.id)}">Pokaż na planie</a>
      </div>
      ${renderSwitcher(room)}
    </header>

    <div class="detail-layout">
      <div class="detail-main">
        ${room.urgentTasks.length ? section(taskTitle("Pilne zakupy i dostawy", room.urgentTasks), taskItems(room.urgentTasks, "checklist"), "is-urgent") : ""}
        ${room.tasks.length ? section(taskTitle("Do zrobienia", room.tasks), taskItems(room.tasks, "checklist")) : ""}
        ${section("Wyposażenie", equipment)}
        ${room.decisions.length ? section("Decyzje", listItems(room.decisions)) : ""}
        ${room.notes.length ? section("Uwagi", listItems(room.notes)) : ""}
      </div>
      <div class="detail-side">
        ${section("Użytkownicy sali", teachers)}
        ${controls}
      </div>
    </div>

    ${renderPager()}
  `;

  document.querySelector("#printRoom")?.addEventListener("click", () => window.print());
  renderPrintSheet(room);
};

const printSection = (title, body, className = "") => `
  <section class="print-section ${className}">
    <h2>${escapeHtml(title)}</h2>
    ${body}
  </section>
`;

const renderPrintSheet = (room) => {
  const equipmentPrint = room.equipment.length
    ? room.equipment.map((item) => printSection(item.name, listItems(item.items))).join("")
    : printSection("Wyposażenie", "<p>Brak wpisanego wyposażenia.</p>");

  els.printSheet.innerHTML = `
    <h1>${escapeHtml(room.name)}</h1>
    <div class="print-meta">
      <div><strong>Lokalizacja:</strong> ${escapeHtml(roomPath(room).join(", "))}</div>
      <div><strong>Status:</strong> ${escapeHtml(statusLabels[room.status])}</div>
      <div><strong>Przeznaczenie:</strong> ${escapeHtml(room.purpose || "Do uzupełnienia")}</div>
      <div><strong>Aktualizacja danych:</strong> ${escapeHtml(dataUpdatedAt)}</div>
    </div>
    ${room.teachers.length ? printSection("Użytkownicy sali", listItems(room.teachers)) : ""}
    ${room.urgentTasks.length ? printSection(taskTitle("Pilne zakupy i dostawy", room.urgentTasks), taskItems(room.urgentTasks), "print-urgent") : ""}
    ${room.tasks.length ? printSection(taskTitle("Do zrobienia", room.tasks), taskItems(room.tasks)) : ""}
    ${equipmentPrint}
    ${room.decisions.length ? printSection("Decyzje", listItems(room.decisions)) : ""}
    ${room.notes.length ? printSection("Uwagi", listItems(room.notes)) : ""}
    ${printSection("Stała kontrola techniczna", listItems(standardControlTasks))}
    ${printSection("Uwagi ręczne", "<p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p>")}
    <div class="signatures">
      <div class="signature-line">Sprawdził/a</div>
      <div class="signature-line">Data</div>
      <div class="signature-line">Braki przekazane do</div>
      <div class="signature-line">Podpis</div>
    </div>
  `;
};

const purchaseRoomGroups = (item) => {
  const priority = item.priorityRoomIds ?? [];
  const rest = item.roomIds.filter((id) => !priority.includes(id));
  return [
    { label: "Najpierw", ids: priority, priority: true },
    { label: priority.length ? "Potem" : "Sale", ids: rest, priority: false },
  ].filter((group) => group.ids.length);
};

const MAX_QTY = 99;
const PURCHASE_STORAGE_KEY = "sprzet-zakupy-v2";

const purchaseItemsOf = (tier) => purchaseItems.filter((item) => item.tier === tier.id);
const purchaseItemById = (id) => purchaseItems.find((item) => item.id === id);
const totalQty = (items) => items.reduce((sum, item) => sum + item.qty, 0);

// Stan kalkulatora: domyślnie wszystko zaznaczone, ilości z listy; zapamiętywany w przeglądarce.
const defaultPurchaseState = () => Object.fromEntries(
  purchaseItems.map((item) => [item.id, { checked: true, qty: item.qty }]),
);

const loadPurchaseState = () => {
  const saved = defaultPurchaseState();
  try {
    const stored = JSON.parse(localStorage.getItem(PURCHASE_STORAGE_KEY) ?? "{}");
    Object.entries(stored).forEach(([id, entry]) => {
      if (!saved[id] || !entry) return;
      if (typeof entry.checked === "boolean") saved[id].checked = entry.checked;
      if (Number.isInteger(entry.qty) && entry.qty >= 1 && entry.qty <= MAX_QTY) saved[id].qty = entry.qty;
    });
  } catch {
    // Brak dostępu do pamięci przeglądarki: kalkulator działa na wartościach domyślnych.
  }
  return saved;
};

const purchaseState = loadPurchaseState();

const savePurchaseState = () => {
  try {
    localStorage.setItem(PURCHASE_STORAGE_KEY, JSON.stringify(purchaseState));
  } catch {
    // Zapis jest tylko udogodnieniem.
  }
};

const currentQty = (item) => purchaseState[item.id].qty;
const sumQty = (items) => items.reduce((sum, item) => sum + currentQty(item), 0);

const numberFormat = (options) => new Intl.NumberFormat("pl-PL", { useGrouping: "always", ...options });

const formatPrice = ({ amount, vat }) => {
  const number = numberFormat({ minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount);
  return `${number} zł ${vat}`;
};

const formatPrices = (offer) => offer.prices.map(formatPrice).join(" / ");

const formatMoney = (cents) => `${numberFormat({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cents / 100)} zł`;

const vatNote = (offer) => ({
  true: "VAT 0%",
  false: "brak możliwości VAT 0%",
  unknown: "VAT 0% do potwierdzenia",
}[offer.zeroVat] ?? "");

// Cena jednostkowa do sumy: netto tylko przy pewnym VAT 0%, w pozostałych przypadkach brutto.
const unitPrice = (item) => {
  const offer = item.offers?.[0];
  if (!offer) return null;
  const wanted = offer.zeroVat === true ? "netto" : "brutto";
  const price = offer.prices.find((entry) => entry.vat === wanted) ?? offer.prices[0];
  return { cents: Math.round(price.amount * 100), vat: price.vat };
};

const calcSummary = () => {
  const selected = purchaseItems.filter((item) => purchaseState[item.id].checked);
  const lineCents = (item) => (unitPrice(item)?.cents ?? 0) * currentQty(item);
  const sumCents = (items) => items.reduce((sum, item) => sum + lineCents(item), 0);
  return {
    selected,
    unpriced: selected.filter((item) => !unitPrice(item)),
    total: sumCents(selected),
    tierTotals: purchaseTiers.map((tier) => ({
      tier,
      cents: sumCents(selected.filter((item) => item.tier === tier.id)),
    })),
  };
};

const calcLineText = (item) => {
  const price = unitPrice(item);
  if (!price) return "Brak ceny, pozycja nie wchodzi do sumy";
  const qty = currentQty(item);
  return `Do sumy: ${formatMoney(price.cents)} ${price.vat} × ${qty} = ${formatMoney(price.cents * qty)}`;
};

const offersBlock = (item) => {
  if (!item.offers?.length) return "";
  const checked = [...new Set(item.offers.map((offer) => offer.checkedAt))].join(", ");
  return `
    <div class="purchase-offers">
      <ul>${item.offers.map((offer) => `
        <li>
          <a href="${escapeHtml(offer.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(offer.label)}</a>
          <span class="offer-price">${formatPrices(offer)}</span>
          ${vatNote(offer) ? `<span class="offer-vat">${escapeHtml(vatNote(offer))}</span>` : ""}
          <span class="offer-shop">${escapeHtml(offer.shop)}</span>
        </li>
      `).join("")}</ul>
      <p>Stan cen z ${escapeHtml(checked)}.</p>
    </div>
  `;
};

const placeBlock = (item) => {
  if (!item.place) return `<p class="placeholder">Miejsce do ustalenia</p>`;
  const reference = roomById(item.place.roomId);
  return `
    <p class="purchase-place">
      <strong>Miejsce:</strong> ${escapeHtml(item.place.text)}
      ${reference ? roomLink(reference, { label: reference.name }) : ""}
    </p>
  `;
};

const purchaseCard = (item) => {
  const groups = purchaseRoomGroups(item);
  const roomsBlock = groups.length
    ? `<dl class="purchase-rooms">${groups.map((group) => `
        <div>
          <dt>${group.label}</dt>
          <dd>${group.ids.map(roomById).filter(Boolean).map((room) => roomLink(room, {
            label: room.name,
            extraClass: group.priority ? "is-priority" : "",
          })).join("")}</dd>
        </div>
      `).join("")}</dl>`
    : placeBlock(item);
  const label = escapeHtml(purchaseLabel(item));

  return `
    <article class="purchase-card" data-item-id="${escapeHtml(item.id)}">
      <header class="purchase-head">
        <input class="purchase-check" id="check-${escapeHtml(item.id)}" type="checkbox" data-item-check aria-label="Uwzględnij w kalkulacji: ${label}" />
        <h3><label for="check-${escapeHtml(item.id)}">${escapeHtml(item.name)}</label></h3>
        <div class="qty-control" role="group" aria-label="Ilość: ${label}">
          <button type="button" data-qty-step="-1" aria-label="Zmniejsz ilość">−</button>
          <output class="qty-value" data-qty-value></output>
          <span class="qty-unit">szt.</span>
          <button type="button" data-qty-step="1" aria-label="Zwiększ ilość">+</button>
        </div>
      </header>
      <ul class="spec-tags">${item.specs.map((spec) => `<li>${escapeHtml(spec)}</li>`).join("")}</ul>
      ${item.note ? `<p class="purchase-note">${escapeHtml(item.note)}</p>` : ""}
      ${offersBlock(item)}
      <p class="calc-line" data-calc-line></p>
      ${roomsBlock}
    </article>
  `;
};

const renderCalcSummary = () => {
  const { selected, unpriced, total, tierTotals } = calcSummary();
  els.calcTotal.textContent = formatMoney(total);
  els.calcMeta.textContent = `Zaznaczone: ${selected.length} poz. · ${sumQty(selected)} szt.`;
  els.calcBreakdown.innerHTML = tierTotals.map(({ tier, cents }) => `
    <div><dt>${escapeHtml(tier.label)}</dt><dd>${formatMoney(cents)}</dd></div>
  `).join("");
  els.calcWarning.hidden = !unpriced.length;
  els.calcWarning.textContent = unpriced.length
    ? `Bez ceny, nie wliczono do sumy: ${unpriced.map(purchaseLabel).join("; ")}`
    : "";
};

const syncPurchaseView = () => {
  els.purchaseLists.querySelectorAll(".purchase-card").forEach((card) => {
    const item = purchaseItemById(card.dataset.itemId);
    const entry = purchaseState[item.id];
    card.classList.toggle("is-excluded", !entry.checked);
    card.querySelector("[data-item-check]").checked = entry.checked;
    card.querySelector("[data-qty-value]").textContent = entry.qty;
    card.querySelector('[data-qty-step="-1"]').setAttribute("aria-disabled", String(entry.qty <= 1));
    card.querySelector('[data-qty-step="1"]').setAttribute("aria-disabled", String(entry.qty >= MAX_QTY));
    card.querySelector("[data-calc-line]").textContent = calcLineText(item);
  });
  els.purchaseLists.querySelectorAll("[data-tier-count]").forEach((counter) => {
    const items = purchaseItemsOf({ id: counter.dataset.tierCount });
    counter.textContent = `${items.length} poz. · ${sumQty(items)} szt.`;
  });
  renderCalcSummary();
  if (state.view === "purchases") renderPurchasePrint();
};

const commitPurchaseState = () => {
  savePurchaseState();
  syncPurchaseView();
};

const renderPurchaseView = () => {
  els.purchaseSummary.textContent = `Sprzęt, który dobrze byłoby kupić. Zaznacz pozycje i ustaw ilości, a kalkulator policzy koszt. Pozycje z przypisanymi salami są też na kartach tych sal. Już kupione, według: ${purchaseLetter}: 5 monitorów interaktywnych na statywach i 5 szaf na 30 urządzeń (patrz zakładka Zasoby), więc nie ma ich na tej liście. Stan z ${dataUpdatedAt}.`;
  els.purchasesTabCount.textContent = purchaseItems.length;

  els.purchaseLists.innerHTML = purchaseTiers.map((tier) => {
    const items = purchaseItemsOf(tier);
    if (!items.length) return "";
    return `
      <section class="purchase-tier" aria-labelledby="tier-${tier.id}">
        <div class="panel-heading">
          <div>
            <h2 id="tier-${tier.id}">${escapeHtml(tier.label)}</h2>
            <p>${escapeHtml(tier.hint)}</p>
          </div>
          <span data-tier-count="${tier.id}"></span>
        </div>
        <div class="purchase-grid">${items.map(purchaseCard).join("")}</div>
      </section>
    `;
  }).join("");

  syncPurchaseView();
};

const placePrintText = (item) => {
  if (!item.place) return "miejsce do ustalenia";
  const reference = roomById(item.place.roomId);
  return `miejsce: ${item.place.text.toLowerCase()}${reference ? ` (${reference.name.toLowerCase()})` : ""}`;
};

const purchasePrintLine = (item) => {
  const roomText = purchaseRoomGroups(item).map((group) => {
    const labels = group.ids.map(roomById).filter(Boolean).map((room) => (group.priority ? `${chipLabel(room)} (najpierw)` : chipLabel(room)));
    return labels.join(", ");
  }).join(", ");

  return [
    `${purchaseLabel(item)}, ${currentQty(item)} szt.`,
    item.note,
    ...(item.offers ?? []).map((offer) => `np. ${offer.label}, ${[formatPrices(offer), vatNote(offer)].filter(Boolean).join(", ")} (${offer.shop})`),
    roomText ? `sale: ${roomText}` : placePrintText(item),
  ].filter(Boolean).join("; ");
};

const calcPrintSection = () => {
  const { selected, unpriced, total } = calcSummary();
  if (!selected.length) return printSection("Kalkulacja (zaznaczone pozycje)", "<p>Nie zaznaczono żadnych pozycji.</p>");

  const lines = selected.map((item) => {
    const price = unitPrice(item);
    const amount = price ? `${formatMoney(price.cents * currentQty(item))} (${price.vat})` : "brak ceny";
    return `${purchaseLabel(item)} × ${currentQty(item)}: ${amount}`;
  });
  return printSection("Kalkulacja (zaznaczone pozycje)", `
    ${listItems(lines)}
    <p><strong>Razem: ${formatMoney(total)}</strong></p>
    ${unpriced.length ? `<p>Nie wliczono pozycji bez ceny: ${escapeHtml(unpriced.map(purchaseLabel).join("; "))}</p>` : ""}
    <p>Ceny netto przy pewnym VAT 0%, w pozostałych przypadkach brutto.</p>
  `);
};

const renderPurchasePrint = () => {
  els.printSheet.innerHTML = `
    <h1>Lista zakupów</h1>
    <div class="print-meta">
      <div><strong>Aktualizacja danych:</strong> ${escapeHtml(dataUpdatedAt)}</div>
    </div>
    ${purchaseTiers.map((tier) => printSection(tier.label, listItems(purchaseItemsOf(tier).map(purchasePrintLine)))).join("")}
    ${calcPrintSection()}
  `;
};

// ---------- NIS2. Przepisy ----------

const NIS2_STORAGE_KEY = "sprzet-nis2-v1";
const nis2StepIds = nis2Roadmap.flatMap((phase) => phase.steps.map((step) => step.id));

const loadNis2State = () => {
  const saved = Object.fromEntries(nis2StepIds.map((id) => [id, false]));
  try {
    const stored = JSON.parse(localStorage.getItem(NIS2_STORAGE_KEY) ?? "{}");
    Object.entries(stored).forEach(([id, value]) => {
      if (id in saved && value === true) saved[id] = true;
    });
  } catch {
    // Brak dostępu do pamięci przeglądarki: plan działa bez zapamiętywania.
  }
  return saved;
};

const nis2State = loadNis2State();

const saveNis2State = () => {
  try {
    localStorage.setItem(NIS2_STORAGE_KEY, JSON.stringify(nis2State));
  } catch {
    // Zapis jest tylko udogodnieniem.
  }
};

const nis2DateFormat = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });

// Dni kalendarzowe między dziś (czas lokalny) a datą RRRR-MM-DD; ujemne = termin minął.
const daysUntil = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.UTC(year, month - 1, day) - today) / 86400000);
};

const pluralDays = (count) => (count === 1 ? "dzień" : "dni");

const deadlineStatus = (iso) => {
  const days = daysUntil(iso);
  if (days < 0) {
    const past = Math.abs(days);
    return { tone: "past", text: `Termin minął ${past} ${pluralDays(past)} temu` };
  }
  if (days === 0) return { tone: "soon", text: "Termin mija dzisiaj" };
  const tone = days <= 90 ? "soon" : "future";
  return { tone, text: days === 1 ? "Pozostał 1 dzień" : `Pozostało ${days} dni` };
};

const formatIsoDate = (iso) => {
  const [year, month, day] = iso.split("-").map(Number);
  return nis2DateFormat.format(new Date(year, month - 1, day));
};

const deadlineCard = (item) => {
  const status = item.date ? deadlineStatus(item.date) : { tone: "soon", text: "Termin do ustalenia" };
  const when = item.date
    ? `<time datetime="${escapeHtml(item.date)}">${escapeHtml(formatIsoDate(item.date))}</time>`
    : escapeHtml(item.when);
  return `
    <article class="nis2-deadline is-${status.tone}${item.urgent ? " is-urgent" : ""}" data-deadline="${escapeHtml(item.id)}">
      <p class="nis2-date">${when}</p>
      <p class="nis2-status">${escapeHtml(status.text)}</p>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.detail)}</p>
    </article>
  `;
};

const nis2AnnexItem = (item) => `
  <li><strong>${escapeHtml(item.lead)}.</strong>${item.text ? ` ${escapeHtml(item.text)}` : ""}${item.sub ? `<ul>${item.sub.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}</ul>` : ""}</li>
`;

const nis2StepHtml = (step) => `
  <li class="${nis2State[step.id] ? "is-done" : ""}" data-step="${escapeHtml(step.id)}">
    <label>
      <input class="purchase-check nis2-check" type="checkbox" data-step-check${nis2State[step.id] ? " checked" : ""} />
      <span>${escapeHtml(step.text)}</span>
    </label>
    ${(step.links ?? []).map((link) => `<a class="nis2-step-link" href="${VIEW_HASHES[link.view] ?? "#"}" data-view="${escapeHtml(link.view)}">${escapeHtml(link.label)}</a>`).join("")}
  </li>
`;

const nis2PhaseHtml = (phase) => `
  <section class="nis2-phase" data-phase="${escapeHtml(phase.id)}">
    <div class="nis2-phase-head">
      <h3>${escapeHtml(phase.title)}</h3>
      <p class="nis2-when">${escapeHtml(phase.when)}</p>
    </div>
    <ul class="nis2-steps">${phase.steps.map(nis2StepHtml).join("")}</ul>
  </section>
`;

const nis2Remaining = () => nis2StepIds.filter((id) => !nis2State[id]).length;

const updateNis2Progress = () => {
  const done = nis2StepIds.length - nis2Remaining();
  els.nis2Progress.textContent = `Zrobione: ${done} z ${nis2StepIds.length} kroków. Zaznaczenia zapamiętuje ta przeglądarka.`;
  els.nis2TabCount.textContent = nis2Remaining();
};

// Odliczanie zależy od bieżącej daty, więc odświeżamy je przy każdym wejściu w zakładkę.
const renderNis2Deadlines = () => {
  els.nis2Deadlines.innerHTML = nis2Deadlines.map(deadlineCard).join("");
  els.nis2SchoolDeadlines.innerHTML = nis2SchoolDeadlines.length
    ? nis2SchoolDeadlines.map(deadlineCard).join("")
    : '<p class="placeholder">Brak terminów podanych przez szkołę.</p>';
};

const renderNis2 = () => {
  els.nis2Updated.textContent = `Opracowanie robocze, stan z ${nis2Updated}.`;
  els.nis2Disclaimer.textContent = nis2Disclaimer;
  renderNis2Deadlines();
  els.nis2Recurring.innerHTML = nis2Recurring.map((item) => `<li><strong>${escapeHtml(item.title)}.</strong> ${escapeHtml(item.detail)}</li>`).join("");
  els.nis2Summary.innerHTML = nis2Summary.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  els.nis2Roadmap.innerHTML = nis2Roadmap.map(nis2PhaseHtml).join("");
  els.nis2Annex.innerHTML = `
    <p>${escapeHtml(nis2Annex.intro)}</p>
    ${nis2Annex.groups.map((group) => `
      <section class="nis2-annex-group" data-group="${escapeHtml(group.id)}">
        <h3>${escapeHtml(group.title)}</h3>
        <ul>${group.items.map(nis2AnnexItem).join("")}</ul>
      </section>
    `).join("")}
    <p class="nis2-extra">${escapeHtml(nis2Annex.extra)}</p>
  `;
  els.nis2Findings.innerHTML = nis2SchoolFindings.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  els.nis2Questions.innerHTML = nis2Questions.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  els.nis2Sources.innerHTML = nis2Sources.map((source) => `
    <li><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a> <span class="nis2-kind">${escapeHtml(source.kind)}</span></li>
  `).join("");
  updateNis2Progress();
};

const renderNis2Print = () => {
  const deadlineLine = (item) => (item.date
    ? `${formatIsoDate(item.date)}: ${item.title}. ${deadlineStatus(item.date).text}.`
    : `${item.when}: ${item.title}. Termin do ustalenia.`);
  els.printSheet.innerHTML = `
    <h1>NIS2. Przepisy i plan działania</h1>
    <div class="print-meta">
      <div><strong>Stan opracowania:</strong> ${escapeHtml(nis2Updated)}</div>
      <div><strong>Wydruk:</strong> ${escapeHtml(formatIsoDate(new Date().toLocaleDateString("sv-SE")))}</div>
    </div>
    <p>${escapeHtml(nis2Disclaimer)}</p>
    ${printSection("Terminy", listItems([...nis2Deadlines, ...nis2SchoolDeadlines].map(deadlineLine)))}
    ${printSection("Obowiązki stałe", listItems(nis2Recurring.map((item) => `${item.title}. ${item.detail}`)))}
    ${nis2Roadmap.map((phase) => printSection(`${phase.title} (${phase.when})`, `<ul>${phase.steps.map((step) => `<li>${nis2State[step.id] ? "[x]" : "[ ]"} ${escapeHtml(step.text)}</li>`).join("")}</ul>`)).join("")}
    ${nis2Annex.groups.map((group) => printSection(group.title, `<ul>${group.items.map(nis2AnnexItem).join("")}</ul>`)).join("")}
    ${printSection("Pytania do dalszych badań", listItems(nis2Questions))}
  `;
};

// ---------- Zakupy listopad 2026 ----------

const moneyFormat = new Intl.NumberFormat("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: "always" });
const zl = (value) => `${moneyFormat.format(value)} zł`;
const isoToPl = (iso) => (iso ? iso.split("-").reverse().join(".") : "");
const hasPrice = (item) => item.cena_szt_brutto != null || item.cena_szt_netto != null;

// Kwota, która zostanie poniesiona: przy VAT 0% cena netto, przy VAT 23% cena z VAT (wartosc_brutto).
const shopItemsOf = (node) => node.pozycje ?? node.sekcje.flatMap((section) => section.pozycje);

const shopTotals = (node) => {
  const items = shopItemsOf(node);
  const priced = items.filter(hasPrice);
  return {
    pay: priced.reduce((sum, item) => sum + (item.wartosc_brutto ?? 0), 0),
    count: items.length,
    missing: items.filter((item) => !hasPrice(item) && !item.kupione && !item.przenoszone).length,
    bought: items.filter((item) => item.kupione).length,
    moved: items.filter((item) => item.przenoszone).length,
  };
};

const shopPriceLine = (item, sheet) => {
  if (item.kupione) return "Kupione według pisma (kwota poza tym zestawieniem)";
  if (item.przenoszone) return "Bez zakupu: sprzęt już jest w szkole, tylko do przeniesienia";
  if (!hasPrice(item)) return "Brak ceny, pozycja nie wchodzi do sumy";
  if (sheet.ceny === "netto") {
    return item.vat === 0
      ? `${zl(item.cena_szt_netto)} za szt., VAT 0%: taka cena zostanie poniesiona`
      : `${zl(item.cena_szt_brutto)} za szt. z VAT ${Math.round(item.vat * 100)}%${item.rabat ? ` po rabacie IKEA ${Math.round(item.rabat * 100)}% (cena katalogowa ${zl(item.cena_katalogowa_brutto)})` : ""}: taka cena zostanie poniesiona`;
  }
  return `${zl(item.cena_szt_brutto)} za szt.`;
};

// Cena kontroferty w tej samej logice: przy VAT 0% netto, przy VAT 23% z VAT.
const shopOfferPay = (offer, item) => (offer.cena_brutto != null
  ? offer.cena_brutto
  : Math.round(offer.cena_netto * (1 + (item.vat ?? 0)) * 100) / 100);

const shopFact = (label, value) => (value ? `<div><dt>${label}</dt><dd>${value}</dd></div>` : "");

const shopItemCard = (item, sheet) => {
  const shop = item.link
    ? `<a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sklep)}</a>`
    : escapeHtml(item.sklep ?? "");
  const offers = (item.kontroferty ?? []).map((offer) => `
    <li><a href="${escapeHtml(offer.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(offer.opis)}</a> <strong>${zl(shopOfferPay(offer, item))}</strong></li>
  `).join("");
  return `
    <article class="shop-item${hasPrice(item) || item.kupione || item.przenoszone ? "" : " is-unpriced"}" data-lp="${escapeHtml(item.lp)}">
      <header class="shop-head">
        <span class="shop-lp">${escapeHtml(item.lp)}</span>
        <div class="shop-title">
          <p class="shop-category">${escapeHtml(item.kategoria)}</p>
          <h4>${escapeHtml(item.produkt)}</h4>
        </div>
        <p class="shop-value">${item.wartosc_brutto != null ? `<span>Razem do zapłaty</span><strong>${zl(item.wartosc_brutto)}</strong>` : `<span>Razem</span><strong>${item.kupione ? "kupione" : item.przenoszone ? "do przeniesienia" : "brak ceny"}</strong>`}</p>
      </header>
      ${item.parametry ? `<p class="shop-specs">${escapeHtml(item.parametry)}</p>` : ""}
      <dl class="shop-facts">
        ${shopFact("Ilość", `${item.ilosc} szt.`)}
        ${item.lokalizacja ? `<div class="shop-place"><dt>Lokalizacja</dt><dd><strong>${escapeHtml(item.lokalizacja)}</strong></dd></div>` : ""}
        ${item.przeniesienie ? `<div class="shop-place"><dt>Przeniesienie</dt><dd>${escapeHtml(item.przeniesienie)}</dd></div>` : ""}
        ${shopFact("Cena", escapeHtml(shopPriceLine(item, sheet)))}
        ${shopFact("Sklep", shop)}
        ${shopFact("Dostępność", item.dostepnosc ? escapeHtml(item.dostepnosc) : "")}
        ${shopFact("Dostawa", item.dostawa ? escapeHtml(item.dostawa) : "")}
        ${shopFact("Sprawdzono", item.data_sprawdzenia ? escapeHtml(isoToPl(item.data_sprawdzenia)) : "")}
      </dl>
      ${item.uwagi ? `<p class="shop-note">${escapeHtml(item.uwagi)}</p>` : ""}
      ${item.weryfikacja ? `<p class="shop-verify"><strong>Weryfikacja:</strong> ${escapeHtml(item.weryfikacja)}</p>` : ""}
      ${offers ? `<div class="shop-offers"><p class="shop-offers-title">Kontroferty (kwota do zapłaty)</p><ul>${offers}</ul></div>` : ""}
    </article>
  `;
};

const shopSummaryText = (node) => {
  const totals = shopTotals(node);
  const allSpecial = totals.bought + totals.moved === totals.count;
  return [
    `${totals.count} poz.`,
    allSpecial ? null : `${zl(totals.pay)} do zapłaty`,
    totals.bought ? `${totals.bought} kupione` : null,
    totals.moved ? `${totals.moved} do przeniesienia` : null,
    totals.missing ? `${totals.missing} bez ceny` : null,
  ].filter(Boolean).join(" · ");
};

// Kwota z pisma dla działu (np. pracowni) i porównanie z obecną sumą pozycji: ile zostaje albo brakuje.
const shopBudgetHtml = (section) => {
  if (section.kwota_pisma == null) return "";
  const pay = shopTotals(section).pay;
  const diff = Math.round((section.kwota_pisma - pay) * 100) / 100;
  const discounted = section.pozycje.filter((item) => item.rabat && item.cena_katalogowa_brutto != null);
  const discount = discounted.reduce((sum, item) => sum + Math.round((item.cena_katalogowa_brutto * item.ilosc - item.wartosc_brutto) * 100), 0) / 100;
  return `<div class="shop-budget">
    <div><span>${escapeHtml(section.kwota_pisma_opis ?? "Kwota z pisma")}</span><strong>${zl(section.kwota_pisma)}</strong></div>
    <div><span>Suma pozycji po zmianach${discounted.length ? ` (z rabatem IKEA ${Math.round(discounted[0].rabat * 100)}%)` : ""}</span><strong>${zl(pay)}</strong></div>
    ${discounted.length ? `<div><span>W tym rabat IKEA ${Math.round(discounted[0].rabat * 100)}%</span><strong>${zl(discount)}</strong></div>` : ""}
    <div class="${diff >= 0 ? "is-saving" : "is-over"}"><span>${diff >= 0 ? "Oszczędność względem pisma" : "Brakuje względem pisma"}</span><strong>${zl(Math.abs(diff))}</strong></div>
    ${section.kwota_pisma_uwagi ? `<p>${escapeHtml(section.kwota_pisma_uwagi)}</p>` : ""}
  </div>`;
};

const shopItemsHtml = (items, sheet) => `<div class="shop-items">${items.map((item) => shopItemCard(item, sheet)).join("")}</div>`;

const shopSheetHtml = (sheet) => {
  const contra = sheet.sumy?.suma_kontra_1_brutto != null
    ? `<p class="shop-contra">Gdyby kupić według kontrofert: <strong>${zl(sheet.sumy.suma_kontra_1_brutto)}</strong> (oferta kontra 1) lub <strong>${zl(sheet.sumy.suma_kontra_2_brutto)}</strong> (oferta kontra 2).</p>`
    : "";
  const body = sheet.pozycje
    ? shopItemsHtml(sheet.pozycje, sheet)
    : sheet.sekcje.map((section) => `
      <section class="shop-section" id="shop-${escapeHtml(section.id)}" data-section="${escapeHtml(section.id)}" aria-labelledby="shop-title-${escapeHtml(section.id)}">
        <div class="panel-heading">
          <h3 id="shop-title-${escapeHtml(section.id)}">${escapeHtml(section.nazwa)}</h3>
          <span>${escapeHtml(shopSummaryText(section))}</span>
        </div>
        ${shopBudgetHtml(section)}
        ${shopItemsHtml(section.pozycje, sheet)}
      </section>
    `).join("");
  return `
    <section class="shop-sheet" id="shop-${escapeHtml(sheet.id)}" data-sheet="${escapeHtml(sheet.id)}" aria-labelledby="shop-title-${escapeHtml(sheet.id)}">
      <div class="panel-heading">
        <h2 id="shop-title-${escapeHtml(sheet.id)}">${escapeHtml(sheet.nazwa)}</h2>
        <span>${escapeHtml(shopSummaryText(sheet))}</span>
      </div>
      ${sheet.opis ? `<p class="shop-section-note">${escapeHtml(sheet.opis)}</p>` : ""}
      ${contra}
      ${body}
    </section>
  `;
};

// Wszystkie sumy liczone z pozycji: osobno wyposażenie maturalne i wyposażenie pracowni, potem razem.
const shopAllTotals = () => zakupyListopad.arkusze.reduce((sum, sheet) => {
  const totals = shopTotals(sheet);
  return { pay: sum.pay + totals.pay, count: sum.count + totals.count, missing: sum.missing + totals.missing };
}, { pay: 0, count: 0, missing: 0 });

const shopJumpTargets = () => zakupyListopad.arkusze.flatMap((sheet) => (sheet.sekcje ?? [sheet]).map((node) => ({ id: node.id, nazwa: node.nazwa })));

const renderShopping = () => {
  const all = shopAllTotals();
  els.shoppingTabCount.textContent = all.count;
  els.shoppingSummary.textContent = `Wyposażenie maturalne, wyposażenie pracowni (gastronomiczno-spożywcza, fryzjerska) i monitory interaktywne z pisma p. Kalety, z linkami do sklepów, kontrofertami i lokalizacjami sprzętu. Przy każdej pozycji kwota do zapłaty: przy VAT 0% cena netto, przy VAT 23% cena z VAT. Ceny sprawdzone ${isoToPl(zakupyListopad.data_eksportu)}. Pozycje bez ceny nie wchodzą do sum.`;
  const tiles = [
    ...zakupyListopad.arkusze.map((sheet) => {
      const totals = shopTotals(sheet);
      return [`sheet-${sheet.id}`, sheet.nazwa, totals.bought === totals.count ? `${totals.count} kupione` : totals.moved === totals.count ? `${totals.count} do przeniesienia` : zl(totals.pay)];
    }),
    ["total", "Razem do zapłaty", zl(all.pay)],
    ["count", "Pozycji", all.count],
    ["missing", "Bez ceny", all.missing],
  ];
  els.shoppingTotals.innerHTML = tiles.map(([key, label, value]) => `
    <div class="total-tile" data-total="${key}">
      <span class="total-value">${value}</span>
      <span class="total-label">${escapeHtml(label)}</span>
    </div>
  `).join("");
  els.shoppingJump.innerHTML = shopJumpTargets().map((target) => `<a class="floor-chip" href="#shop-${escapeHtml(target.id)}" data-shop-jump="${escapeHtml(target.id)}">${escapeHtml(target.nazwa)}</a>`).join("");
  els.shoppingSections.innerHTML = zakupyListopad.arkusze.map(shopSheetHtml).join("");
};

const renderShoppingPrint = () => {
  const line = (item, sheet) => {
    const price = hasPrice(item) ? `${item.ilosc} szt. × ${shopPriceLine(item, sheet)}, razem ${zl(item.wartosc_brutto)} do zapłaty` : `${item.ilosc} szt., ${item.kupione ? "kupione według pisma" : item.przenoszone ? "do przeniesienia, bez zakupu" : "brak ceny"}`;
    const place = [item.lokalizacja && `lokalizacja: ${item.lokalizacja}`, item.przeniesienie && `przeniesienie: ${item.przeniesienie}`].filter(Boolean).join("; ");
    return [`${item.lp}. ${item.produkt}`, price, place, item.sklep, item.link].filter(Boolean).join("; ");
  };
  const sections = zakupyListopad.arkusze.flatMap((sheet) => (sheet.sekcje ?? [sheet]).map((node) => ({ sheet, node })));
  els.printSheet.innerHTML = `
    <h1>${escapeHtml(zakupyListopad.tytul)}</h1>
    <div class="print-meta">
      <div><strong>Ceny sprawdzone:</strong> ${escapeHtml(isoToPl(zakupyListopad.data_eksportu))}</div>
      ${zakupyListopad.arkusze.map((sheet) => `<div><strong>${escapeHtml(sheet.nazwa)}:</strong> ${escapeHtml(zl(shopTotals(sheet).pay))}</div>`).join("")}
      <div><strong>Razem do zapłaty:</strong> ${escapeHtml(zl(shopAllTotals().pay))}</div>
    </div>
    ${sections.map(({ sheet, node }) => printSection(`${node.nazwa} (${zl(shopTotals(node).pay)})`, listItems(node.pozycje.map((item) => line(item, sheet))))).join("")}
  `;
};

// Plan sali 16 to osobna, ciężka strona (model 3D): ładujemy ją dopiero przy pierwszym wejściu w zakładkę.
// Rabat IKEA (pokoj16.rabat_ikea, np. 0.1 = 10%) na pozycje z IKEA: cena za sztukę po rabacie zaokrąglona do grosza.
const r16IsIkea = (item) => /IKEA/.test(item.sklep ?? "");
const r16Unit = (item) => (pokoj16.rabat_ikea && r16IsIkea(item)
  ? Math.round(item.cena_szt * (1 - pokoj16.rabat_ikea) * 100) / 100
  : item.cena_szt);
const r16Value = (item) => Math.round(r16Unit(item) * item.ilosc * 100) / 100;
const r16Total = (items) => items.reduce((sum, item) => sum + r16Value(item), 0);
const r16CatalogTotal = (items) => items.reduce((sum, item) => sum + Math.round(item.cena_szt * item.ilosc * 100) / 100, 0);
const r16PriceHtml = (item) => (r16Unit(item) !== item.cena_szt
  ? `<s class="r16-catalog">${zl(item.cena_szt)}</s> ${zl(r16Unit(item))}<span class="r16-discount">rabat ${Math.round(pokoj16.rabat_ikea * 100)}%</span>`
  : zl(item.cena_szt));

// Zdjęcie poglądowe z oferty (pole zdjecie, uzupełniane skryptem tools/fetch-product-images.mjs); bez zdjęcia: link do oferty.
// Znacznik wersji plików (zmienia go tools/bump-version.mjs), żeby po publikacji przeglądarka nie brała starych plików z pamięci podręcznej.
const ASSET_VERSION = "202611301944";
const withVersion = (url) => `${url}?v=${ASSET_VERSION}`;

const r16Photo = (item) => (item.zdjecie
  ? `<a class="r16-photo" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(item.nazwa)}"><img src="${escapeHtml(withVersion(item.zdjecie))}" alt="${escapeHtml(item.rodzaj)}: zdjęcie poglądowe z oferty" decoding="async" /></a>`
  : `<a class="r16-photo is-empty" href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer"><span>Zobacz w sklepie</span></a>`);

const r16Row = (item) => `
  <tr data-r16="${escapeHtml(item.id)}">
    <td class="r16-photo-cell">${r16Photo(item)}</td>
    <td class="r16-type">${escapeHtml(item.rodzaj)}</td>
    <td class="r16-name">
      <a href="${escapeHtml(item.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.nazwa)}</a>
      ${item.uwagi ? `<span class="r16-note">${escapeHtml(item.uwagi)}</span>` : ""}
      ${(item.zamienniki ?? []).map((alt) => `<span class="r16-alt">Zamiennik: <a href="${escapeHtml(alt.link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(alt.nazwa)}</a>${alt.cena != null ? ` (${zl(alt.cena)})` : ""}</span>`).join("")}
    </td>
    <td class="r16-num">${item.ilosc}</td>
    <td class="r16-num">${r16PriceHtml(item)}</td>
    <td class="r16-num"><strong>${zl(r16Value(item))}</strong></td>
    <td class="r16-shop">${escapeHtml(item.sklep)}</td>
  </tr>
`;

const renderRoom16List = () => {
  const items = pokoj16.pozycje;
  const ikea = items.filter(r16IsIkea);
  const rabat = r16CatalogTotal(ikea) - r16Total(ikea);
  const tiles = [
    ["total", pokoj16.rabat_ikea ? `Razem do zapłaty (brutto, z rabatem IKEA ${Math.round(pokoj16.rabat_ikea * 100)}%)` : "Razem do zapłaty (brutto)", zl(r16Total(items))],
    ...(pokoj16.ikea_kwota_bazowa != null ? [
      ["ikea-base", "Kwota bazowa IKEA (zaplanowana wcześniej, bez rabatu)", zl(pokoj16.ikea_kwota_bazowa)],
    ] : []),
    ...(pokoj16.rabat_ikea ? [
      ["ikea", `IKEA teraz: z rabatem ${Math.round(pokoj16.rabat_ikea * 100)}% i dodatkowym wyposażeniem (katalogowo ${zl(r16CatalogTotal(ikea))})`, zl(r16Total(ikea))],
      ["discount", `Rabat IKEA ${Math.round(pokoj16.rabat_ikea * 100)}%`, zl(rabat)],
    ] : []),
    ...(pokoj16.ikea_kwota_bazowa != null ? [
      ["ikea-diff", r16Total(ikea) <= pokoj16.ikea_kwota_bazowa ? "IKEA teraz poniżej kwoty bazowej o" : "IKEA teraz powyżej kwoty bazowej o", zl(Math.abs(Math.round((pokoj16.ikea_kwota_bazowa - r16Total(ikea)) * 100) / 100))],
    ] : []),
    ["count", "Pozycji", items.length],
  ];
  document.querySelector("#room16Totals").innerHTML = tiles.map(([key, label, value]) => `
    <div class="total-tile" data-total="${key}">
      <span class="total-value">${value}</span>
      <span class="total-label">${escapeHtml(label)}</span>
    </div>
  `).join("");
  document.querySelector("#room16List").innerHTML = pokoj16.grupy.map((group) => {
    const rows = items.filter((item) => item.grupa === group);
    if (!rows.length) return "";
    return `
      <section class="r16-group">
        <div class="panel-heading">
          <h2>${escapeHtml(group)}</h2>
          <span>${rows.length} poz. · ${escapeHtml(zl(r16Total(rows)))}</span>
        </div>
        <div class="r16-wrap">
          <table class="r16-table">
            <thead><tr><th>Podgląd</th><th>Rodzaj</th><th>Nazwa i link do sklepu</th><th>Ilość</th><th>Cena za szt.</th><th>Razem</th><th>Sklep</th></tr></thead>
            <tbody>${rows.map(r16Row).join("")}</tbody>
          </table>
        </div>
      </section>
    `;
  }).join("");
};

// Gdy zdjęcie się nie wczyta (np. sklep blokuje podlinkowanie), pokazujemy link do oferty.
document.addEventListener("error", (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.closest(".r16-photo")) return;
  const link = image.closest(".r16-photo");
  link.classList.add("is-empty");
  link.innerHTML = "<span>Zobacz w sklepie</span>";
}, true);

// Plan sali 16 (rzut, elewacje, model 3D) rysuje pokoj16-plan.js w #pn16; wczytujemy go z three.js przy pierwszym otwarciu zakładki.
const THREE_URL = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
let room16PlanRequested = false;
const loadScript = (src) => new Promise((resolve) => {
  const script = document.createElement("script");
  script.src = src;
  script.onload = resolve;
  script.onerror = resolve;
  document.head.append(script);
});
const loadRoom16Plan = () => {
  if (room16PlanRequested) return;
  room16PlanRequested = true;
  window.pokoj16RabatIkea = pokoj16.rabat_ikea ?? 0;
  window.pokoj16Photos = Object.fromEntries(pokoj16.pozycje.filter((item) => item.zdjecie).map((item) => [item.id, withVersion(item.zdjecie)]));
  loadScript(THREE_URL).then(() => loadScript(withVersion("pokoj16-plan.js")));
};

document.querySelector("#room16Jump").addEventListener("click", (event) => {
  const button = event.target.closest("[data-r16-jump]");
  if (!button) return;
  document.getElementById(button.dataset.r16Jump)?.scrollIntoView({ block: "start" });
});

const renderRoom16Print = () => {
  loadRoom16Plan();
  els.printSheet.innerHTML = `
    <h1>Pokój nauczycielski, sala 16: lista zakupów</h1>
    <div class="print-meta">
      <div><strong>Ceny brutto sprawdzone:</strong> ${escapeHtml(pokoj16.sprawdzono)}</div>
      <div><strong>Razem do zapłaty:</strong> ${escapeHtml(zl(r16Total(pokoj16.pozycje)))}${pokoj16.rabat_ikea ? ` (z rabatem IKEA ${Math.round(pokoj16.rabat_ikea * 100)}%)` : ""}</div>
    </div>
    ${pokoj16.grupy.map((group) => {
      const rows = pokoj16.pozycje.filter((item) => item.grupa === group);
      return rows.length ? printSection(`${group} (${zl(r16Total(rows))})`, listItems(rows.map((item) => `${item.rodzaj}: ${item.nazwa}; ${item.ilosc} szt. × ${zl(r16Unit(item))}${r16Unit(item) !== item.cena_szt ? ` (katalogowo ${zl(item.cena_szt)}, rabat ${Math.round(pokoj16.rabat_ikea * 100)}%)` : ""} = ${zl(r16Value(item))}; ${item.sklep}; ${item.link}`))) : "";
    }).join("")}
  `;
};

const renderViewTabs = () => {
  document.body.dataset.view = state.view;
  document.title = VIEW_TITLES[state.view] ? `${VIEW_TITLES[state.view]} | ${baseTitle}` : baseTitle;
  els.roomsTab.href = `#room-${encodeURIComponent(state.activeId)}`;
  els.viewTabs.querySelectorAll("[data-view]").forEach((tab) => {
    if (tab.dataset.view === state.view) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
};

const renderOpenItems = () => {
  els.openItemsCount.textContent = unresolvedItems.length;
  els.openItems.innerHTML = unresolvedItems.map((item) => {
    const targets = item.roomIds.map(roomById).filter(Boolean);
    const links = targets.length
      ? targets.map((room) => `<a class="item-room" href="#room-${encodeURIComponent(room.id)}" data-room-id="${escapeHtml(room.id)}">${escapeHtml(room.name)}</a>`).join("")
      : `<span class="item-room is-general">${escapeHtml(item.scope ?? "Wszystkie sale")}</span>`;
    return `<li>${links}<span>${escapeHtml(item.text)}</span></li>`;
  }).join("");
};

// Zasoby: sprzęt z KPO, ile jest w salach, ile ma tam trafić, ile leży jeszcze w pudełkach.
const kpoStats = (device) => {
  const entries = kpoAllocations.filter((entry) => entry.deviceId === device.id);
  const byRoom = (state) => {
    const totals = new Map();
    entries.filter((entry) => entry.state === state).forEach((entry) => {
      const key = entry.roomId ?? `@${entry.assignee}`;
      const row = totals.get(key) ?? { roomId: entry.roomId, assignee: entry.assignee, qty: 0 };
      row.qty += entry.qty;
      totals.set(key, row);
    });
    return [...totals.values()];
  };
  const sum = (rows) => rows.reduce((total, row) => total + row.qty, 0);
  const placedRooms = byRoom("placed");
  const plannedRooms = byRoom("planned");
  const movingRooms = byRoom("moving");
  const placed = sum(placedRooms);
  const planned = sum(plannedRooms);
  return {
    placedRooms,
    plannedRooms,
    movingRooms,
    placed,
    planned,
    inBoxes: device.qty - placed,
    free: Math.max(0, device.qty - placed - planned),
  };
};

const kpoTotals = () => {
  const stats = kpoDelivery.map(kpoStats);
  const sum = (key) => stats.reduce((total, item) => total + item[key], 0);
  return {
    delivered: totalQty(kpoDelivery),
    placed: sum("placed"),
    planned: sum("planned"),
    inBoxes: sum("inBoxes"),
  };
};

const percentOf = (part, whole) => (whole ? Math.round((part / whole) * 1000) / 10 : 0);

// Skrót sali w podziale sprzętu: "s.2", "s.05" (bez dopisku "nowa"); pracownie zewnętrzne mają krótkie nazwy.
const allocLabel = (room) => room.short || room.name.replace(/^Sala\s+/, "s.").replace(/\s*\(nowa\)$/, "");

const roomQtyChips = (rows) => {
  if (!rows.length) return `<p class="placeholder">Brak</p>`;
  return `<div class="allocation-chips">${rows.map(({ roomId, assignee, qty }) => {
    const room = roomId ? roomById(roomId) : null;
    const label = room ? allocLabel(room) : roomId ?? assignee;
    const text = `${escapeHtml(label)} <span class="alloc-qty">– <strong>${qty} szt.</strong></span>`;
    const wide = `${label} – ${qty} szt.`.length > 16 ? " is-wide" : "";
    return room
      ? `<a class="room-chip alloc-cell${wide}" href="#room-${encodeURIComponent(room.id)}" data-room-id="${escapeHtml(room.id)}" title="${escapeHtml(room.name)}">${text}</a>`
      : `<span class="room-chip alloc-cell${wide}">${text}</span>`;
  }).join("")}</div>`;
};

const resourceCard = (device) => {
  const stats = kpoStats(device);
  const segments = [
    ["placed", "W salach i u osób", stats.placed],
    ["planned", "Do wstawienia", stats.planned],
    ["free", "Wolne", stats.free],
  ];
  const summary = segments.map(([, label, qty]) => `${label.toLowerCase()} ${qty}`).join(", ");

  return `
    <article class="resource-card" data-device-id="${escapeHtml(device.id)}">
      <header class="resource-head">
        <h3>${escapeHtml(device.name)}</h3>
        <span class="resource-qty">${device.qty} szt.</span>
      </header>
      ${device.note ? `<p class="resource-note">${escapeHtml(device.note)}</p>` : ""}
      <div class="resource-bar" role="img" aria-label="${escapeHtml(`Z ${device.qty} szt.: ${summary}`)}">
        ${segments.map(([key, , qty]) => `<span class="bar-${key}" style="width: ${percentOf(qty, device.qty)}%"></span>`).join("")}
      </div>
      <dl class="resource-numbers">
        <div class="is-placed"><dt>W salach i u osób</dt><dd data-stat="placed">${stats.placed}</dd></div>
        <div><dt>W pudełkach</dt><dd data-stat="inBoxes">${stats.inBoxes}</dd></div>
        <div class="is-sub is-planned"><dt>z tego przydzielone (do wstawienia lub wydania)</dt><dd data-stat="planned">${stats.planned}</dd></div>
        <div class="is-sub is-free"><dt>z tego wolne, bez przydziału</dt><dd data-stat="free">${stats.free}</dd></div>
        <div class="is-total"><dt>Rozdysponowane łącznie (w salach i do wstawienia)</dt><dd data-stat="allocated">${stats.placed + stats.planned}</dd></div>
      </dl>
      <details class="resource-details">
        <summary>Podział na sale i osoby</summary>
        <h4>Już na miejscu</h4>
        ${roomQtyChips(stats.placedRooms)}
        <h4>Do wstawienia lub wydania</h4>
        ${roomQtyChips(stats.plannedRooms)}
      </details>
    </article>
  `;
};

const otherAssetCard = (asset) => {
  const stats = kpoStats(asset);
  const sumRows = (rows) => rows.reduce((total, row) => total + row.qty, 0);
  const lines = [
    ["is-placed", "Teraz w salach i u osób", "placed", stats.placed, stats.placedRooms, "Teraz"],
    ["is-planned", "Do dostarczenia", "planned", stats.planned, stats.plannedRooms, "Do dostarczenia do"],
    ["is-planned", "Do przeniesienia", "moving", sumRows(stats.movingRooms), stats.movingRooms, "Do przeniesienia do"],
  ].filter(([, , key, value]) => key === "placed" || value > 0);
  const boxRows = asset.inBoxes
    ? `<div class="is-free"><dt>W pudełkach (niewykorzystane)</dt><dd data-stat="inBoxes">${asset.inBoxes}</dd></div>
        ${(asset.inBoxesDetails ?? []).map((detail) => `<div class="is-sub"><dt>${escapeHtml(detail.label)}</dt><dd>${detail.qty}</dd></div>`).join("")}`
    : "";

  return `
    <article class="resource-card" data-device-id="${escapeHtml(asset.id)}">
      <header class="resource-head">
        <h3>${escapeHtml(asset.name)}</h3>
        <span class="resource-qty">${asset.qty} szt.</span>
      </header>
      ${asset.note ? `<p class="resource-note">${escapeHtml(asset.note)}</p>` : ""}
      ${asset.plan ? `<p class="resource-note"><strong>Plan:</strong> ${escapeHtml(asset.plan)}</p>` : ""}
      <dl class="resource-numbers">
        ${lines.map(([cls, label, key, value]) => `<div class="${cls}"><dt>${label}</dt><dd data-stat="${key}">${value}</dd></div>`).join("")}
        ${boxRows}
      </dl>
      <details class="resource-details" open>
        <summary>Podział na sale i osoby</summary>
        ${lines.map(([, , , , rows, heading]) => `<h4>${heading}</h4>${roomQtyChips(rows)}`).join("")}
      </details>
    </article>
  `;
};

const cabinetPlace = (place) => {
  if (!place) return "";
  if (place.roomId) {
    const room = roomById(place.roomId);
    return room ? roomLink(room, { label: room.name }) : escapeHtml(place.roomId);
  }
  return escapeHtml(place.text);
};

const cabinetContentQty = (cabinet) => cabinet.contents.reduce((sum, item) => sum + item.qty, 0);

const cabinetStatusText = (item) => {
  if (item.status === "done") return "zrobione, zakończone";
  if (item.status === "progress") return `w trakcie${item.by ? `: ${item.by}` : ""}`;
  return "";
};

const cabinetContentItem = (item) => {
  const status = cabinetStatusText(item);
  if (!status) return `<li>${escapeHtml(item.label)}</li>`;
  return `<li class="${item.status === "done" ? "is-done" : ""}">${escapeHtml(item.label)} <span class="badge ${item.status === "done" ? "ready" : "todo"}">${escapeHtml(status)}</span></li>`;
};

const cabinetCard = (cabinet) => {
  const qty = cabinetContentQty(cabinet);
  const isNew = !cabinet.from && !cabinet.needed && !cabinet.bought;
  const target = roomById(cabinet.toRoomId);
  const badge = cabinet.needed ? ["missing", "Potrzebna (do zakupu)"] : cabinet.unassigned ? ["todo", "Kupiona, niezagospodarowana"] : cabinet.bought ? ["ready", "Kupiona (do dostarczenia)"] : isNew ? ["ready", "Nowa"] : ["todo", "Do przeniesienia"];
  return `
    <article class="resource-card cabinet-card" data-cabinet-id="${escapeHtml(cabinet.id)}">
      <header class="resource-head">
        <h3>${escapeHtml(cabinet.name)}</h3>
        <span class="badge ${badge[0]}">${badge[1]}</span>
      </header>
      <p class="cabinet-route">
        ${cabinet.from ? `<span><strong>Teraz:</strong> ${cabinetPlace(cabinet.from)}</span>` : ""}
        <span><strong>Do sali:</strong> ${target ? roomLink(target, { label: target.name }) : escapeHtml(cabinet.toRoomId ?? "niezagospodarowana")}</span>
      </p>
      <p class="resource-note"><strong>Pojemność:</strong> ${cabinet.capacity} szt.</p>
      ${cabinet.bought ? `<p class="resource-note">Kupiona według: ${escapeHtml(purchaseLetter)} Taka sama jak kupione ostatnio (30 miejsc).</p>` : ""}
      <ul class="cabinet-contents">
        ${cabinet.contents.map(cabinetContentItem).join("")}
      </ul>
      ${qty > cabinet.capacity ? `<p class="cabinet-warning" role="alert">Uwaga: w szafie ma stać ${qty} szt., a mieści się ${cabinet.capacity}${cabinet.knownOverfill ? " (przyjęte świadomie)" : ""}</p>` : ""}
    </article>
  `;
};

const renderResources = () => {
  const totals = kpoTotals();
  els.resourcesTabCount.textContent = totals.delivered;
  els.resourcesSummary.textContent = `Podliczenie sprzętu otrzymanego w ramach KPO: ile jest już w salach, ile ma tam trafić i ile leży jeszcze w pudełkach. Stan z ${dataUpdatedAt}.`;

  const tiles = [
    ["delivered", "Dostarczono z KPO", totals.delivered],
    ["placed", "W salach i u osób", totals.placed],
    ["inBoxes", "W pudełkach", totals.inBoxes],
    ["planned", "Z tego przydzielone", totals.planned],
  ];
  els.resourceTotal.innerHTML = tiles.map(([key, label, value]) => `
    <div class="total-tile" data-total="${key}">
      <span class="total-value">${value}</span>
      <span class="total-label">${escapeHtml(label)}</span>
    </div>
  `).join("");

  els.resourceCards.innerHTML = kpoDelivery.map(resourceCard).join("");
  els.otherAssets.innerHTML = otherAssets.map(otherAssetCard).join("");
  els.cabinetList.innerHTML = cabinets.map(cabinetCard).join("");
  els.resourceNotes.innerHTML = kpoNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("");
};

const roomQtyText = (rows) => (rows.length
  ? rows.map(({ roomId, assignee, qty }) => `${roomById(roomId) ? allocLabel(roomById(roomId)) : roomId ?? assignee} – ${qty} szt.`).join(", ")
  : "brak");

const renderResourcesPrint = () => {
  const totals = kpoTotals();
  els.printSheet.innerHTML = `
    <h1>Zasoby sprzętu</h1>
    <div class="print-meta">
      <div><strong>Dostarczono z KPO:</strong> ${totals.delivered} szt.</div>
      <div><strong>W salach i u osób:</strong> ${totals.placed} szt.</div>
      <div><strong>W pudełkach:</strong> ${totals.inBoxes} szt.</div>
      <div><strong>Aktualizacja danych:</strong> ${escapeHtml(dataUpdatedAt)}</div>
    </div>
    ${kpoDelivery.map((device) => {
      const stats = kpoStats(device);
      return printSection(device.name, listItems([
        `Dostarczono: ${device.qty} szt.`,
        `W salach i u osób: ${stats.placed} szt.`,
        `W pudełkach: ${stats.inBoxes} szt. (przydzielone: ${stats.planned}, wolne: ${stats.free})`,
        `Rozdysponowane łącznie (na miejscu i do wstawienia): ${stats.placed + stats.planned} szt.`,
        `Miejsca, w których już jest: ${roomQtyText(stats.placedRooms)}`,
        `Miejsca, do których ma trafić: ${roomQtyText(stats.plannedRooms)}`,
        device.note,
      ].filter(Boolean)));
    }).join("")}
    ${otherAssets.map((asset) => {
      const stats = kpoStats(asset);
      return printSection(`${asset.name}: inny sprzęt`, listItems([
        `${asset.qty} szt.`,
        asset.note,
        asset.plan && `Plan: ${asset.plan}`,
        `Teraz: ${roomQtyText(stats.placedRooms)}`,
        stats.plannedRooms.length ? `Do dostarczenia do: ${roomQtyText(stats.plannedRooms)}` : "",
        stats.movingRooms.length ? `Do przeniesienia do: ${roomQtyText(stats.movingRooms)}` : "",
        asset.inBoxes ? `W pudełkach (niewykorzystane): ${asset.inBoxes} szt.${(asset.inBoxesDetails ?? []).map((detail) => `, ${detail.label}: ${detail.qty}`).join("")}` : "",
      ].filter(Boolean)));
    }).join("")}
    ${printSection("Szafy na laptopy i iPady", listItems(cabinets.map((cabinet) => {
      const from = cabinet.from?.roomId ? `sala ${chipLabel(roomById(cabinet.from.roomId))}` : cabinet.from?.text;
      const target = roomById(cabinet.toRoomId);
      const qty = cabinetContentQty(cabinet);
      return [
        `${cabinet.name} (pojemność ${cabinet.capacity})`,
        from ? `teraz: ${from}` : cabinet.needed ? "potrzebna (do zakupu)" : cabinet.unassigned ? "kupiona wg pisma, niezagospodarowana" : cabinet.bought ? "kupiona wg pisma, do dostarczenia" : "nowa",
        `do sali: ${target ? chipLabel(target) : cabinet.toRoomId ?? "niezagospodarowana"}`,
        `w szafie: ${cabinet.contents.map((item) => (cabinetStatusText(item) ? `${item.label} (${cabinetStatusText(item)})` : item.label)).join("; ")}`,
        qty > cabinet.capacity ? `uwaga: ${qty} szt. przekracza pojemność${cabinet.knownOverfill ? " (przyjęte świadomie)" : ""}` : "",
      ].filter(Boolean).join(", ");
    })))}
    ${printSection("Założenia zestawienia", listItems(kpoNotes))}
  `;
};

const syncHash = (historyMode = "replace") => {
  const hash = VIEW_HASHES[state.view] ?? `#room-${encodeURIComponent(state.activeId)}`;
  if (location.hash === hash) return;
  const method = historyMode === "push" ? "pushState" : "replaceState";
  history[method](null, "", hash);
};

const render = ({ historyMode = "replace", moveFocus = false } = {}) => {
  const visibleRooms = filteredRooms();
  if (!visibleRooms.some((room) => room.id === state.activeId) && visibleRooms[0]) {
    state.activeId = visibleRooms[0].id;
  }

  renderViewTabs();
  renderStats();
  renderFloorJump();
  renderList();
  renderDetail();
  renderMobileNavigation();
  if (state.view === "purchases") renderPurchasePrint();
  if (state.view === "resources") renderResourcesPrint();
  if (state.view === "shopping") renderShoppingPrint();
  if (state.view === "room16") renderRoom16Print();
  if (state.view === "nis2") {
    renderNis2Deadlines();
    renderNis2Print();
  }
  syncHash(historyMode);
  if (state.view === "rooms") keepActiveRowVisible();

  if (moveFocus) {
    requestAnimationFrame(() => {
      els.detail.scrollIntoView({ behavior: "smooth", block: "start" });
      els.detail.querySelector("h2")?.focus({ preventScroll: true });
    });
  }
};

const resetFilters = () => {
  state.query = "";
  state.status = "all";
  els.search.value = "";
  els.statusFilter.value = "all";
};

const showRoom = (id, { historyMode = "push", moveFocus = true } = {}) => {
  if (!roomExists(id)) return;
  state.view = "rooms";
  state.activeId = id;
  if (!filteredRooms().some((room) => room.id === id)) resetFilters();
  setCatalogOpen(false, { restoreFocus: false });
  render({ historyMode, moveFocus });
};

const showView = (view, { historyMode = "push" } = {}) => {
  state.view = view;
  setCatalogOpen(false, { restoreFocus: false });
  render({ historyMode });
};

const moveToAdjacentRoom = (direction) => {
  if (state.view !== "rooms") return;
  const visibleRooms = filteredRooms();
  const activeIndex = visibleRooms.findIndex((room) => room.id === state.activeId);
  const nextRoom = visibleRooms[activeIndex + direction];
  if (!nextRoom) return;
  showRoom(nextRoom.id);
};

const setStatusFilter = (status) => {
  state.status = status;
  els.statusFilter.value = status;
  render();
};

els.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

els.statusFilter.addEventListener("change", (event) => setStatusFilter(event.target.value));

els.stats.addEventListener("click", (event) => {
  const tile = event.target.closest("[data-status]");
  if (!tile) return;
  const status = tile.dataset.status;
  setStatusFilter(state.status === status ? "all" : status);
});

els.roomList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-room-id]");
  if (button) showRoom(button.dataset.roomId);
});

els.floorJump.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-floor]");
  if (!chip) return;
  const group = [...els.roomList.querySelectorAll(".floor-group")].find((item) => item.dataset.floor === chip.dataset.floor);
  if (!group) return;
  els.roomList.scrollTo({ top: group.offsetTop - els.roomList.offsetTop, behavior: "smooth" });
});

// Linki do sal (przełącznik pięter i sal, pager, sprawy do potwierdzenia).
document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
  const viewLink = event.target.closest("a[data-view]");
  if (viewLink) {
    event.preventDefault();
    showView(viewLink.dataset.view);
    return;
  }
  const link = event.target.closest("a[data-room-id]");
  if (!link) return;
  event.preventDefault();
  showRoom(link.dataset.roomId);
});

els.catalogToggle.addEventListener("click", () => openCatalog(els.catalogToggle));
els.mobileCatalogToggle.addEventListener("click", () => openCatalog(els.mobileCatalogToggle));
els.catalogClose.addEventListener("click", () => setCatalogOpen(false));
els.drawerBackdrop.addEventListener("click", () => setCatalogOpen(false));
els.previousRoom.addEventListener("click", () => moveToAdjacentRoom(-1));
els.nextRoom.addEventListener("click", () => moveToAdjacentRoom(1));
els.printPurchases.addEventListener("click", () => window.print());
els.printResources.addEventListener("click", () => window.print());
els.printNis2.addEventListener("click", () => window.print());
els.printShopping.addEventListener("click", () => window.print());

els.nis2Roadmap.addEventListener("change", (event) => {
  const box = event.target.closest("[data-step-check]");
  if (!box) return;
  const item = box.closest("[data-step]");
  nis2State[item.dataset.step] = box.checked;
  item.classList.toggle("is-done", box.checked);
  saveNis2State();
  updateNis2Progress();
  renderNis2Print();
});

els.purchaseLists.addEventListener("change", (event) => {
  const box = event.target.closest("[data-item-check]");
  if (!box) return;
  purchaseState[box.closest(".purchase-card").dataset.itemId].checked = box.checked;
  commitPurchaseState();
});

els.purchaseLists.addEventListener("click", (event) => {
  const button = event.target.closest("[data-qty-step]");
  if (!button) return;
  const entry = purchaseState[button.closest(".purchase-card").dataset.itemId];
  entry.qty = Math.min(MAX_QTY, Math.max(1, entry.qty + Number(button.dataset.qtyStep)));
  commitPurchaseState();
});

const setAllChecked = (checked) => {
  purchaseItems.forEach((item) => { purchaseState[item.id].checked = checked; });
  commitPurchaseState();
};

els.calcSelectAll.addEventListener("click", () => setAllChecked(true));
els.calcClear.addEventListener("click", () => setAllChecked(false));
els.calcReset.addEventListener("click", () => {
  Object.assign(purchaseState, defaultPurchaseState());
  commitPurchaseState();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setCatalogOpen(false);
    return;
  }

  const isTyping = event.target.closest("input, select, textarea, [contenteditable]");
  if (isTyping || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") moveToAdjacentRoom(-1);
  if (event.key === "ArrowRight") moveToAdjacentRoom(1);
});

window.addEventListener("popstate", () => {
  const hashView = viewFromHash();
  if (hashView !== "rooms") {
    showView(hashView, { historyMode: "replace" });
    return;
  }
  const nextId = roomIdFromHash();
  if (roomExists(nextId)) showRoom(nextId, { historyMode: "replace", moveFocus: false });
});

mobileCatalogQuery.addEventListener("change", () => setCatalogOpen(false, { restoreFocus: false }));

els.roomsTabCount.textContent = rooms.length;
renderFilters();
renderOpenItems();
renderResources();
renderPurchaseView();
renderNis2();
renderShopping();
renderRoom16List();
render();
setCatalogOpen(false, { restoreFocus: false });
