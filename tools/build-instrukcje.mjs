// Generuje dwie proste instrukcje do druku (A4, po jednej kartce), osobne, niepodlinkowane strony:
//   instrukcje-5tq8wz/monitory.html       – gdzie trafiają nowe monitory w salach lekcyjnych i jak je zamontować,
//   instrukcje-5tq8wz/serwis-kawowy.html  – z czego składa się serwis kawowy do gabinetu dyrektora (zdjęcia, ilości).
// Dane: equipment-data.js (sale, piętra, zakupy), pokoj16-data.js (serwis kawowy), zakupy-data.js (zastawa kawowa pracowni).
// Uruchom z katalogu głównego repozytorium:  node tools/build-instrukcje.mjs

import { mkdirSync, writeFileSync } from "node:fs";
import { rooms } from "../equipment-data.js";
import { pokoj16 } from "../pokoj16-data.js";
import { zakupyListopad } from "../zakupy-data.js";

const OUT = "instrukcje-5tq8wz";
const DATE = "10.12.2026";
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
const floorOf = (id) => rooms.find((r) => r.id === id)?.floor ?? "";
const FLOOR_ORDER = ["Piwnica", "Parter", "I piętro", "II piętro", "III piętro"];

const BASE_CSS = `
:root { --ink:#1c2321; --muted:#566360; --line:#cfc9bd; --soft:#ece7dd; --paper:#f5f2eb; --sheet:#fff; --accent:#17695f; --accent-soft:#e2efec; --wall:#8a5a0c; --wall-soft:#f8e8cf; }
* { box-sizing:border-box; }
html { background:var(--paper); }
body { margin:0; color:var(--ink); font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; font-size:13px; line-height:1.4; background:var(--paper); }
.page { width:210mm; min-height:297mm; margin:16px auto; padding:13mm 13mm 11mm; background:var(--sheet); box-shadow:0 1px 6px rgba(0,0,0,.12); }
.eyebrow { font-size:11px; letter-spacing:.06em; text-transform:uppercase; color:var(--muted); }
h1 { font-size:22px; line-height:1.2; margin:3px 0 6px; }
.lead { margin:0 0 10px; color:var(--muted); }
.foot { margin-top:8px; font-size:10.5px; color:var(--muted); }
@media screen and (max-width:820px) { .page { width:auto; min-height:0; margin:0; padding:16px; box-shadow:none; } }
@media print { html, body { background:#fff; } .page { margin:0; box-shadow:none; width:auto; min-height:0; padding:0; } @page { size:A4; margin:12mm; } }
`;

const page = (title, body, extraCss) => `<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>${esc(title)}</title>
<style>${BASE_CSS}${extraCss}</style></head>
<body><div class="page">${body}</div></body></html>
`;

/* ---------- 1. Monitory ---------- */
const STAND = { kind: "kolka", label: "Statyw na kółkach" };
const WALL = { kind: "sciana", label: "Na ścianie" };
const MONITORS = [
  { room: "2", what: "Monitor interaktywny 75″", mount: STAND, how: "Na statywie (stojaku) na kółkach.", status: "z pisma p. Kalety" },
  { room: "18", what: "Monitor interaktywny 75″", mount: STAND, how: "Na statywie (stojaku) na kółkach.", status: "z pisma p. Kalety" },
  { room: "29", what: "Monitor interaktywny 75″", mount: STAND, how: "Na statywie (stojaku) na kółkach.", status: "z pisma p. Kalety" },
  { room: "41", what: "Monitor interaktywny 75″", mount: WALL, how: "Na ścianie, nie na kółkach! Uchwyt ścienny.", status: "z pisma p. Kalety" },
  { room: "09", what: "Monitor interaktywny 75″", mount: STAND, how: "Na statywie (stojaku) na kółkach.", status: "z pisma p. Kalety" },
  { room: "33", what: "Monitor interaktywny 75″", mount: STAND, how: "Na stojaku na kółkach.", status: "dodatkowy" },
];
MONITORS.forEach((m) => { m.floor = floorOf(m.room); });
MONITORS.sort((a, b) => FLOOR_ORDER.indexOf(a.floor) - FLOOR_ORDER.indexOf(b.floor) || Number(a.room) - Number(b.room));
const count = (f) => MONITORS.filter(f).length;
const rows = MONITORS.map((m, i) => {
  const newFloor = i === 0 || MONITORS[i - 1].floor !== m.floor;
  return `${newFloor ? `<tr class="fl"><td colspan="5">${esc(m.floor)}</td></tr>` : ""}<tr>
    <td class="room">${esc(m.room)}</td>
    <td>${esc(m.what)}</td>
    <td><span class="mount ${m.mount.kind}">${esc(m.mount.label)}</span></td>
    <td class="how">${esc(m.how)}</td>
    <td><span class="st ${m.status === "dodatkowy" ? "todo" : "ok"}">${esc(m.status)}</span></td></tr>`;
}).join("");
const monCss = `
.sum { display:flex; flex-wrap:wrap; gap:8px; margin:0 0 10px; }
.sum div { flex:1 1 140px; border:1px solid var(--line); border-radius:8px; padding:7px 10px; }
.sum b { display:block; font-size:20px; }
.sum span { color:var(--muted); font-size:11.5px; }
table { width:100%; border-collapse:collapse; }
th, td { text-align:left; vertical-align:top; padding:6px 7px; border-bottom:1px solid var(--soft); }
th { font-size:10.5px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); border-bottom:1.5px solid var(--ink); }
tr.fl td { background:var(--soft); font-weight:700; font-size:11.5px; letter-spacing:.03em; padding:4px 7px; }
td.room { font-size:18px; font-weight:800; width:46px; }
td.how { color:var(--muted); font-size:12px; }
.mount { display:inline-block; white-space:nowrap; font-weight:700; padding:2px 8px; border-radius:999px; font-size:12px; }
.mount.kolka { background:var(--accent-soft); color:var(--accent); }
.mount.sciana { background:var(--wall-soft); color:var(--wall); }
.st { display:inline-block; white-space:nowrap; font-size:11px; padding:1px 7px; border-radius:999px; border:1px solid var(--line); }
.st.ok { background:#eef5ea; border-color:#c9dcbf; }
.rules { margin:10px 0 0; padding-left:18px; }
.rules li { margin:0 0 3px; }
`;
const monBody = `
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · instrukcja · ${DATE}</div>
<h1>Monitory interaktywne: do których sal i jak</h1>
<p class="lead">Pięć monitorów interaktywnych 75″ kupionych według pisma dyrektora Kalety z 15.11.2026 i jeden dodatkowy do sali 33. Każdy dostarczyć do wskazanej sali i ustawić albo zamontować jak w tabeli.</p>
<div class="sum">
  <div><b>${MONITORS.length}</b><span>monitorów interaktywnych 75″</span></div>
  <div><b>${count((m) => m.mount === STAND)}</b><span>na statywie / stojaku na kółkach</span></div>
  <div><b>${count((m) => m.mount === WALL)}</b><span>na ścianie (sala 41)</span></div>
</div>
<table><thead><tr><th>Sala</th><th>Co</th><th>Montaż</th><th>Szczegóły</th><th>Status</th></tr></thead><tbody>${rows}</tbody></table>
<ul class="rules">
  <li><b>Na kółkach:</b> monitor na mobilnym statywie, ustawiony przy tablicy, z zablokowanymi kółkami; nie przykręcać do ściany.</li>
  <li><b>Na ścianie (sala 41):</b> uchwyt ścienny przykręcony na osi tablicy, na wysokości ustalonej z nauczycielem sali, tak żeby dało się pisać po całym ekranie.</li>
  <li>Monitor podłączyć do komputera nauczyciela (laptop KPO) kablem HDMI; przewody w listwie, nie luzem po podłodze. Rzutniki w salach zostają.</li>
</ul>
<p class="foot">Źródło: sprzet.szkolamistrzow.info, zakładka „Zakupy listopad 2026”, sekcja „pismo p. Kaleta”.</p>
`;

/* ---------- 2. Serwis kawowy ---------- */
const G = "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora";
const NOT_BOUGHT = new Set(); // serwis według planów (bez stanu zakupów)
const QTY = {
  podkladka_9: "24 szt. (12 opak.)", podkladka_kubek: "24 szt. (12 opak.)", podstawka_heat: "6 szt. (2 opak.)",
  martorp: "4 komplety = 24 nakrycia",
};
const USE = {
  polmisek_36: "przekąski, ciasto", polmisek_27: "przekąski, ciasto", kubek_bialy: "kawa z mlekiem, herbata", podkladka_9: "pod białe kubki",
  espresso: "espresso", martorp: "noże, widelce, łyżki, łyżeczki, widelczyki do ciasta", czajniczek: "herbata liściasta (sitko), 0,8 l",
  termos: "kawa, gorąca woda, 1,2 l", dzbanek: "woda, soki, 1,5 l", dzbanek_mleko: "mleko do kawy, 0,5 l", kubek_szklo: "kawa, herbata, 36 cl",
  podkladka_kubek: "pod szklane kubki", serwetnik: "serwetki na stołach", taca_50: "duża taca 50 × 30 cm", taca_35: "mała taca 35 × 23 cm",
  podstawka_heat: "pod czajniczki i termosy",
};
const short = (n) => n.replace(/^IKEA\s+/, "").replace(/\s+–\s+opak\.\s*\d+\s*szt\./, "");
const items = pokoj16.pozycje.filter((p) => p.grupa === G).map((p) => ({
  img: `../${p.zdjecie}`, name: short(p.nazwa), qty: QTY[p.id] ?? `${p.ilosc} szt.`, use: USE[p.id] ?? "", missing: NOT_BOUGHT.has(p.id),
}));
const gas = zakupyListopad.arkusze.flatMap((a) => a.sekcje ?? []).find((s) => s.id === "gastronomiczna");
const imgKey = (link) => link.split("?")[0].replace(/\/$/, "").split("/").pop().replace(/[^a-z0-9-]/g, "").slice(-60);
const extra = gas.pozycje.filter((p) => p.kategoria.startsWith("Zastawa kawowa")).map((p) => ({
  img: `../zastawa-7hq2mx/img/g_${imgKey(p.link)}.jpg`, name: short(p.produkt), qty: `${p.ilosc} szt.`, use: "",
}));
const card = (x) => `<figure class="it${x.missing ? " miss" : ""}"><img src="${esc(x.img)}" alt="${esc(x.name)}" width="360" height="360"><figcaption><b>${esc(x.qty)}</b><span class="nm">${esc(x.name)}</span>${x.use ? `<span class="use">${esc(x.use)}</span>` : ""}${x.missing ? `<span class="flag">jeszcze nie kupione</span>` : ""}</figcaption></figure>`;
const kawCss = `
.grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:6px; }
.it { margin:0; border:1px solid var(--line); border-radius:8px; padding:5px; display:grid; grid-template-columns:52px 1fr; gap:6px; align-items:start; break-inside:avoid; }
.it img { width:52px; height:52px; object-fit:contain; background:#fff; border-radius:4px; }
.it figcaption { display:grid; gap:1px; font-size:11px; line-height:1.25; }
.it b { font-size:13px; }
.it .use { color:var(--muted); font-size:10.5px; }
.it .flag { color:#8f2d24; font-weight:700; font-size:10.5px; }
.it.miss { border-color:#e3b3ab; background:#fdf3f1; }
h2 { font-size:14px; margin:12px 0 6px; }
.note { font-size:11.5px; color:var(--muted); margin:0 0 6px; }
@media screen and (max-width:820px) { .grid { grid-template-columns:repeat(2, 1fr); } }
`;
const kawBody = `
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · instrukcja · ${DATE}</div>
<h1>Serwis kawowy do gabinetu dyrektora</h1>
<p class="lead">Zestaw na spotkania do 24 osób: kawa, herbata, woda, przekąski i ciasto, według planu zakupów. Wszystko z IKEA.</p>
<h2>Serwis kawowy</h2>
<div class="grid">${items.map(card).join("")}</div>
<h2>Do serwisu: zastawa kawowa na 24 osoby (z wyposażenia pracowni gastronomicznej)</h2>
<div class="grid">${extra.map(card).join("")}</div>
<p class="foot">Mycie: czajniczki LYSRÄKA, termosy UNDERLÄTTA i pokrywki dzbanków myć ręcznie; porcelana, szkło, sztućce i dzbanki na mleko – w zmywarce.</p>
`;

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/monitory.html`, page("Monitory interaktywne w salach", monBody, monCss));
writeFileSync(`${OUT}/serwis-kawowy.html`, page("Serwis kawowy dyrektora", kawBody, kawCss));
console.log(`Monitory: ${MONITORS.length} sal; serwis: ${items.length} + ${extra.length} pozycji`);
