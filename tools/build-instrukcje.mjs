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


/* ---------- 3. Lista kontrolna zakupów: pracownia gastronomiczna, pracownia fryzjerska, wyposażenie maturalne ---------- */
const sheet = (id) => zakupyListopad.arkusze.find((a) => a.id === id);
const section = (sid) => sheet("pracownie").sekcje.find((x) => x.id === sid);
// typ sprzętu dla pozycji, których kategoria jest zbyt ogólna (zastawa) albo zawiera markę
const TYPE_BY_NAME = [
  [/VARDAGEN talerz głęboki/, "Talerz głęboki"], [/VARDAGEN talerzyk/, "Talerz deserowy / talerzyk do ciasta"], [/VARDAGEN talerz,/, "Talerz płytki"],
  [/365\+ miska/, "Miska obiadowa"], [/VÄRDERA filiżanka/, "Filiżanka ze spodkiem"], [/365\+ szklanka/, "Szklanka"], [/MARTORP/, "Komplet sztućców"],
  [/ARV BRÖLLOP/, "Patera na ciasto"], [/DRAGON łopatka/, "Łopatka do ciasta"],
];
const typeOf = (p) => (TYPE_BY_NAME.find(([re]) => re.test(p.produkt)) ?? [null, p.kategoria])[1];
const cleanName = (p) => p.produkt.replace(/^IKEA\s+/, "").replace(/\s+–\s+opak\.\s*\d+\s*szt\./, " (opak. 6 szt.)")
  .replace(/^Velano VELWEPR0007 – wentylator przemysłowy podłogowy 61 cm$/, "Velano VELWEPR0007, przemysłowy podłogowy 61 cm")
  .replace(/^Technica – podgrzewacz gastronomiczny na pastę\/paliwo GN 1\/1 9 l – zestaw 2 szt\.$/, "Technica GN 1/1 9 l na pastę (zestaw 2 szt.)")
  .replace(/^Szafka ze stali nierdzewnej, /, "B2B Partner, ").replace(/ – robot planetarny, 700 W, misa 3,8 l$/, ", 700 W, misa 3,8 l");
const IKEA_ORDERED = "zamówione IKEA 09.12";
// notatki: co się zmieniło względem pisma i co trzeba doprecyzować
const NOTE = {
  "gastronomiczna:Komputer All-in-One": "Nie do pracowni: do gabinetu 37 (kupione z puli pracowni).",
  "gastronomiczna:Urządzenie wielofunkcyjne": "Nie do pracowni: do pokoju nauczycielskiego. Opcjonalnie podstawa z szufladą (Xerox 097S04907) – zdecydować.",
  "gastronomiczna:Robot planetarny z podgrzewaniem": "Blender jest w zestawie – osobnego blendera z pisma nie kupujemy.",
  "gastronomiczna:Mały robot planetarny": "Inny model niż w piśmie (było Maestro MR-557); 2 szt. zamiast 1.",
  "gastronomiczna:Zmywarka": "Inny model niż w piśmie (było SMS4HVI14E). Przy zamówieniu sprawdzić aktualny kod rabatowy Media Expert.",
  "gastronomiczna:Szafa ze stali nierdzewnej": "Zamiast lakierowanej szafy Umstahl z pisma.",
  "gastronomiczna:Podgrzewacz (bemar na pastę)": "2 zestawy × 2 szt. = 4 podgrzewacze; pasta paliwowa osobno.",
  "fryzjerska:Komputer All-in-One": "Nie do pracowni: do sali 41 (kupione z puli pracowni fryzjerskiej).",
  "fryzjerska:Szafa": "Doprecyzować: model, wymiary i sklep (w piśmie tylko kwota).",
  "fryzjerska:Urządzenie wielofunkcyjne A4": "Nie do pracowni: do gabinetu 13. Kwota w piśmie wyższa od oferty (rezerwa).",
  "fryzjerska:Pomocnik fryzjerski": "Doprecyzować: model i sklep.",
  "fryzjerska:Suszarka do włosów": "Doprecyzować: model i sklep.",
  "maturalne:Urządzenie wielofunkcyjne": "Do pokoju nauczycielskiego (sala 16). Oferta e-mail Copytec.",
  "maturalne:Zegar ścienny": "Dokupić 10 baterii AA (nie ma w zestawie).",
  "maturalne:Flipchart": "Potwierdzić dostępność 8 szt.",
  "maturalne:Napęd optyczny": "Potwierdzić kabel USB w zestawie.",
};
const LOC_DEFAULT = { gastronomiczna: "Pracownia gastronomiczna", fryzjerska: "Pracownia fryzjerska", maturalne: "Do ustalenia (sale egzaminacyjne)" };
const POOLS = {
  gastronomiczna: { label: "Gastronomiczna", title: "Pracownia gastronomiczno-spożywcza", money: "pismo z 17.11.2026 na wyposażenie pracowni, 47 194,49 zł" },
  fryzjerska: { label: "Fryzjerska", title: "Pracownia fryzjerska", money: "pismo z 17.11.2026 na wyposażenie pracowni, 24 230,29 zł" },
  maturalne: { label: "Maturalne", title: "Wyposażenie maturalne", money: "wniosek na wyposażenie maturalne, 15 000 zł" },
};
// łączymy w jeden wiersz ten sam produkt (np. filiżanki dla pracowni i do zastawy kawowej)
const buildRows = (pool, items) => {
  const out = [];
  for (const p of items) {
    const name = cleanName(p), type = typeOf(p);
    const kaw = p.kategoria.startsWith("Zastawa kawowa");
    const key = (p.uwagi ?? "").match(/Nr art\. ([\d.]+\d)/)?.[1] ?? name;
    const prev = out.find((r) => r.key === key);
    if (prev) { prev.qty += p.ilosc; prev.split.push(`${p.ilosc}${kaw ? " zastawa kawowa" : ""}`); continue; }
    out.push({
      key, type, name: name.replace("talerzyk deserowy", "talerzyk"), qty: p.ilosc, split: [`${p.ilosc}${kaw ? " zastawa kawowa" : " pracownia"}`],
      unit: /opak\./.test(name) ? "opak." : /komplet/i.test(type) ? "kompl." : /zestaw 2 szt/.test(name) ? "zest." : "szt.",
      loc: p.lokalizacja || LOC_DEFAULT[pool], move: p.przeniesienie || "",
      status: /IKEA/.test(p.sklep ?? "") && pool === "gastronomiczna" ? IKEA_ORDERED : "",
      note: NOTE[`${pool}:${p.kategoria}`] ?? (p.sklep === "Do ustalenia" ? "Doprecyzować: model i sklep." : ""),
    });
  }
  out.forEach((r) => { if (r.split.length > 1) r.note = [`${r.split.join(" + ")}.`, r.note].filter(Boolean).join(" "); });
  return out;
};
const groups = [
  ["gastronomiczna", section("gastronomiczna").pozycje],
  ["fryzjerska", section("fryzjerska").pozycje],
  ["maturalne", sheet("maturalne").pozycje],
];
let n = 0;
const groupHtml = groups.map(([pool, items]) => {
  const P = POOLS[pool], rows = buildRows(pool, items);
  return `<tr class="grp"><td colspan="7">${esc(P.title)} <span>· pula: ${esc(P.money)} · ${rows.length} poz.</span></td></tr>` + rows.map((r) => `<tr>
    <td class="n">${++n}</td>
    <td><b>${esc(r.type)}</b> – ${esc(r.name)}</td>
    <td class="q">${r.qty} ${r.unit}</td>
    <td class="pool">${esc(P.label)}</td>
    <td>${esc(r.loc)}${r.move ? `<div class="mv">Przeniesienie: ${esc(r.move)}</div>` : ""}</td>
    <td class="chk"><span class="box"></span>${r.status ? `<div class="stt">${esc(r.status)}</div>` : ""}</td>
    <td class="note">${esc(r.note)}</td></tr>`).join("");
}).join("");
const gas2 = section("gastronomiczna");
const skipped = (gas2.pismo_pominiete ?? []).map((x) => `poz. ${esc(x.poz)} ${esc(x.nazwa)} – ${esc(x.powod.replace(/\.$/, ""))}`).join("; ");
const moves = sheet("przeniesienia").pozycje.map((p) => `<tr><td><b>${esc(p.kategoria.replace(/ \(do przeniesienia\)/, ""))}</b> – ${esc(p.produkt.replace(/^Drukarka /, ""))}</td><td>${esc(p.przeniesienie ?? "")}</td><td>${esc(p.lokalizacja ?? "")}</td><td class="chk"><span class="box"></span></td><td class="note">${esc(p.uwagi ?? "")}</td></tr>`).join("");
const listCss = `
.page.wide { width:297mm; min-height:210mm; padding:10mm 11mm; }
table.l { width:100%; border-collapse:collapse; font-size:11.5px; }
table.l th, table.l td { text-align:left; vertical-align:top; padding:3px 6px; border-bottom:1px solid var(--soft); }
table.l th { font-size:10px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); border-bottom:1.5px solid var(--ink); }
table.l thead { display:table-header-group; }
table.l tr { break-inside:avoid; }
tr.grp td { background:var(--soft); font-weight:800; font-size:12.5px; padding:5px 6px; }
tr.grp span { font-weight:400; font-size:11px; color:var(--muted); }
td.n { width:22px; color:var(--muted); }
td.q { white-space:nowrap; width:70px; }
td.pool { width:82px; color:var(--muted); }
td.chk { width:120px; }
.stt { white-space:nowrap; }
td.note { width:250px; color:var(--muted); font-size:11px; border-left:1px dashed var(--line); }
.box { display:inline-block; width:13px; height:13px; border:1.5px solid var(--ink); border-radius:2px; vertical-align:-2px; }
.stt { font-size:10px; color:var(--accent); margin-top:2px; }
.mv { font-size:10.5px; color:var(--wall); margin-top:2px; }
h2 { font-size:14px; margin:12px 0 5px; }
.tw { overflow-x:auto; }
@media screen and (max-width:1100px) { .page.wide { width:auto; min-height:0; margin:0; padding:16px; box-shadow:none; } table.l { min-width:980px; } }
.legend { font-size:11px; color:var(--muted); margin:0 0 8px; }
@media print { .page.wide { width:auto; min-height:0; padding:0; } @page { size:A4 landscape; margin:9mm; } }
`;
const listBody = `
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · lista kontrolna zakupów · ${DATE}</div>
<h1>Zakupy: pracownia gastronomiczna, pracownia fryzjerska, wyposażenie maturalne</h1>
<p class="legend">Każdy wiersz: typ sprzętu – model, ilość, pula (z jakich pieniędzy), gdzie ma trafić i co ewentualnie trzeba przenieść. Kratka „Kupione” do odhaczenia; w kolumnie „Notatka” jest to, co zmieniło się względem pisma albo co trzeba doprecyzować, i miejsce na dopisanie.</p>
<div class="tw"><table class="l"><thead><tr><th>Lp.</th><th>Sprzęt (typ – model)</th><th>Ilość</th><th>Pula</th><th>Lokalizacja / przeniesienie</th><th>Kupione</th><th>Notatka / do doprecyzowania</th></tr></thead>
<tbody>${groupHtml}</tbody></table></div>
<p class="foot">Z pisma na pracownię gastronomiczną nie kupujemy: ${skipped}.</p>
<h2>Przeniesienia sprzętu, który już jest w szkole</h2>
<div class="tw"><table class="l"><thead><tr><th>Sprzęt</th><th>Skąd</th><th>Dokąd</th><th>Zrobione</th><th>Po co</th></tr></thead><tbody>${moves}</tbody></table></div>
<p class="foot">Źródło: sprzet.szkolamistrzow.info, zakładka „Zakupy listopad 2026”.</p>
`;


/* ---------- 3a. Każdy projekt (pula) na osobnej kartce ---------- */
const POOL_FILES = { gastronomiczna: "zakupy-gastronomia", fryzjerska: "zakupy-fryzjerska", maturalne: "zakupy-maturalne" };
const onePoolCss = listCss + `
table.l { font-size:10.5px; }
table.l th, table.l td { padding:2px 5px; line-height:1.3; }
td.note { width:270px; font-size:10.5px; }
@media print { @page { size:A4 landscape; margin:7mm; } }
td.chk { width:140px; white-space:nowrap; }
td.chk .stt { display:inline; margin-left:4px; }
h1 { margin:2px 0 4px; }
.legend { margin:0 0 6px; }
`;
const poolPages = groups.map(([pool, items]) => {
  const P = POOLS[pool], rows = buildRows(pool, items);
  const body = rows.map((r, i) => `<tr>
    <td class="n">${i + 1}</td>
    <td><b>${esc(r.type)}</b> – ${esc(r.name)}</td>
    <td class="q">${r.qty} ${r.unit}</td>
    <td>${esc(r.loc)}${r.move ? `<div class="mv">Przeniesienie: ${esc(r.move)}</div>` : ""}</td>
    <td class="chk"><span class="box"></span>${r.status ? `<div class="stt">${esc(r.status)}</div>` : ""}</td>
    <td class="note">${esc(r.note)}</td></tr>`).join("");
  const extraFoot = pool === "gastronomiczna" ? `<p class="foot">Z pisma nie kupujemy: blendera (jest w zestawie z robotem Kenwood) i spodków do bulionówek (zamiast bulionówek są miski).</p>` : "";
  const html = `
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · lista kontrolna zakupów · ${DATE}</div>
<h1>${esc(P.title)}</h1>
<p class="legend"><b>Pula:</b> ${esc(P.money)} · ${rows.length} pozycji. Kratka „Kupione” do odhaczenia; w „Notatce” to, co zmieniło się względem pisma albo co trzeba doprecyzować, i miejsce na dopisanie.</p>
<div class="tw"><table class="l"><thead><tr><th>Lp.</th><th>Sprzęt (typ – model)</th><th>Ilość</th><th>Lokalizacja / przeniesienie</th><th>Kupione</th><th>Notatka / do doprecyzowania</th></tr></thead>
<tbody>${body}</tbody></table></div>${extraFoot}
<p class="foot">Źródło: sprzet.szkolamistrzow.info, zakładka „Zakupy listopad 2026”.</p>`;
  return [POOL_FILES[pool], `Zakupy: ${P.title}`, html];
});

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/monitory.html`, page("Monitory interaktywne w salach", monBody, monCss));
writeFileSync(`${OUT}/serwis-kawowy.html`, page("Serwis kawowy dyrektora", kawBody, kawCss));
writeFileSync(`${OUT}/zakupy-pracownie.html`, page("Lista kontrolna zakupów", listBody, listCss).replace('<div class="page">', '<div class="page wide">'));
poolPages.forEach(([file, title, html]) => writeFileSync(`${OUT}/${file}.html`, page(title, html, onePoolCss).replace('<div class="page">', '<div class="page wide">')));
console.log(`Lista: ${n} poz.; Monitory: ${MONITORS.length} sal; serwis: ${items.length} + ${extra.length} pozycji`);
