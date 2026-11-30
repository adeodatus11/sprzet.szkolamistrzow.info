# Generuje osobną, niepodlinkowaną stronę z porównaniem zastawy do pracowni gastronomiczno-spożywczej:
# zamówienie 1 (Lubiana Kaszub/Hel, Krosno, sztućce Luca) i zamówienie 2 (wszystko z IKEA).
# Uruchom z katalogu głównego repozytorium:  python3 tools/build-zastawa.py
# Wynik: zastawa-7hq2mx/index.html (zdjęcia w zastawa-7hq2mx/img/, nazwy cur_<id>.jpg i ikea_<id>.jpg).
# Ceny brutto sprawdzone na stronach sklepów 30.11.2026; po zmianie cen popraw dane poniżej i uruchom skrypt ponownie.

import html
from pathlib import Path

SLUG = "zastawa-7hq2mx"
CHECKED = "30.11.2026"

# Pozycja: id, nazwa, ilość potrzebna (szt.), obecny produkt, produkt IKEA (None = brak odpowiednika), uwaga.
# Produkt: nazwa, sklep, link, cena za opakowanie, sztuk w opakowaniu, nr artykułu (IKEA), parametry.
POZYCJE = [
    dict(id="plaski", nazwa="Talerz obiadowy płytki", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, talerz obiadowy płytki 26,5 cm", s="Bokono.pl", u="https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Talerz-Obiadowy-Plytki-1-Szt.-Porcelanowy-26%2C5-cm-Bialy/2138", c=21.00, op=1, p="porcelana hotelowa, biała"),
         ikea=dict(n="VARDAGEN talerz, biały, 27 cm", s="IKEA", u="https://www.ikea.com/pl/pl/p/vardagen-talerz-bialy-20636547/", c=14.99, op=1, nr="206.365.47", p="porcelana skaleniowa, klasyczny rant"),
         uw=""),
    dict(id="gleboki", nazwa="Talerz obiadowy głęboki", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, talerz głęboki 22,5 cm", s="Bokono.pl", u="https://bokono.pl/Talerz-gleboki-Kaszub-Hel-Lubiana-22-5-cm/2132", c=13.90, op=1, p="porcelana hotelowa, biała"),
         ikea=dict(n="VARDAGEN talerz głęboki, biały, 25 cm", s="IKEA", u="https://www.ikea.com/pl/pl/p/vardagen-talerz-gleboki-bialy-60636550/", c=14.99, op=1, nr="606.365.50", p="porcelana skaleniowa, klasyczny rant, 0,3 l"),
         uw="Talerz Lubiana podrożał od 27.11 z 12,00 do 13,90 zł."),
    dict(id="deser", nazwa="Talerz deserowy", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, talerz deserowy 19 cm", s="Bokono.pl", u="https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Talerz-Deserowy-Plytki-1-Szt.-Porcelanowy-19-cm-Bialy/2136", c=10.90, op=1, p="porcelana hotelowa, biała"),
         ikea=dict(n="VARDAGEN talerzyk, biały, 22 cm", s="IKEA", u="https://www.ikea.com/pl/pl/p/vardagen-talerzyk-bialy-80636554/", c=12.99, op=1, nr="806.365.54", p="porcelana skaleniowa, klasyczny rant"),
         uw="Talerzyk VARDAGEN ma 22 cm (Lubiana 19 cm)."),
    dict(id="miska", nazwa="Miska obiadowa ok. 300 ml", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, salaterka (miska) 16 cm, 300 ml", s="Bokono.pl", u="https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Salaterka-Na-Przekaski-Biala-Miska-Porcelana-16-cm/2177", c=10.99, op=1, p="porcelana hotelowa, 300 ml, wys. 4,5 cm"),
         ikea=dict(n="IKEA 365+ miska, zaokrąglone boki, biały, 13 cm", s="IKEA", u="https://www.ikea.com/pl/pl/p/ikea-365-miska-zaokraglone-boki-bialy-50258950/", c=5.99, op=1, nr="502.589.50", p="porcelana skaleniowa, 0,4 l"),
         uw="Zamiast bulionówki ze spodkiem: zwykła mała miska obiadowa w obu zamówieniach. IKEA nie ma białej miski 300 ml, najbliższa jest 0,4 l."),
    dict(id="filizanka", nazwa="Filiżanka", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, filiżanka 200 ml", s="Bokono.pl", u="https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Filizanka-Do-Kawy-Herbaty-Porcelana-Biala-Ceramika-200ml/2163", c=11.82, op=1, p="porcelana hotelowa, 200 ml"),
         ikea=dict(n="VÄRDERA filiżanka ze spodkiem do kawy, biały, 20 cl", s="IKEA", u="https://www.ikea.com/pl/pl/p/vaerdera-filizanka-ze-spodkiem-do-kawy-bialy-60277463/", c=17.99, op=1, nr="602.774.63", p="porcelana skaleniowa, 200 ml, spodek 15 cm"),
         uw="Filiżanka VÄRDERA ma tę samą pojemność (200 ml) i spodek 15 cm w komplecie."),
    dict(id="spodek15", nazwa="Spodek pod filiżankę", ilosc=100,
         cur=dict(n="Lubiana Kaszub/Hel, spodek 15 cm pod filiżankę", s="Casa Mia (sklep.casa-mia.pl)", u="https://sklep.casa-mia.pl/spodki-porcelanowe/203-lubiana-spodek-pod-filizanke-kaszubhel-15-cm-5900245042979.html", c=8.24, op=1, p="porcelana hotelowa"),
         ikea="komplet",
         uw="W IKEA spodek jest w komplecie z filiżanką (pozycja wyżej)."),
    dict(id="szklanka", nazwa="Szklanka ok. 300 ml", ilosc=102,
         cur=dict(n="Krosno Basic, szklanka long drink 300 ml, komplet 6 szt.", s="Krosno (sklep producenta)", u="https://krosno.com/products/szklanki-long-drink-basic-300ml", c=24.90, op=6, p="szkło bezołowiowe, 300 ml"),
         ikea=dict(n="IKEA 365+ szklanka, szkło bezbarwne, 30 cl, opak. 6 szt.", s="IKEA", u="https://www.ikea.com/pl/pl/p/ikea-365-szklanka-szklo-bezbarwne-70278358/", c=24.99, op=6, nr="702.783.58", p="szkło hartowane, 300 ml"),
         uw=""),
    dict(id="lyzka", nazwa="Łyżka stołowa", ilosc=108,
         cur=dict(n="Luca, łyżka stołowa 198 mm, op. 12 szt.", s="Prime Gastro (GGM)", u="https://primegastro.pl/products/12-sztuk-lyzka-stolowa-luca-20-8-cm", c=174.84, op=12, p="stal nierdzewna 18/10, gastronomiczna"),
         ikea=dict(n="MARTORP łyżka 19 cm (z kompletu MARTORP 30 szt.)", s="IKEA", u="https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/", c=129/5, op=6, nr="301.675.07", p="stal nierdzewna, klasyczny kształt", set="martorp"),
         uw="Ceny Luca w Prime Gastro wzrosły od 27.11 o ok. 3%. Sztućce IKEA: komplet MARTORP 30 szt. (129 zł) ma po 6 łyżek, widelców, noży, łyżeczek i widelczyków do ciasta; 18 kompletów daje po 108 szt. każdego rodzaju."),
    dict(id="widelec", nazwa="Widelec stołowy", ilosc=108,
         cur=dict(n="Luca, widelec stołowy 200 mm, op. 12 szt.", s="Prime Gastro (GGM)", u="https://primegastro.pl/products/12-sztuk-widelec-stolowy-luca-20-cm", c=174.84, op=12, p="stal nierdzewna 18/10, gastronomiczna"),
         ikea=dict(n="MARTORP widelec 19 cm (z kompletu MARTORP 30 szt.)", s="IKEA", u="https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/", c=129/5, op=6, nr="301.675.07", p="stal nierdzewna, klasyczny kształt", set="martorp"),
         uw=""),
    dict(id="noz", nazwa="Nóż stołowy", ilosc=108,
         cur=dict(n="Luca, nóż stołowy 244 mm, op. 12 szt.", s="Prime Gastro (GGM)", u="https://primegastro.pl/en/products/12-sztuk-noz-stolowy-luca-24-4-cm", c=213.71, op=12, p="stal nierdzewna 13/0, gastronomiczna"),
         ikea=dict(n="MARTORP nóż 22 cm (z kompletu MARTORP 30 szt.)", s="IKEA", u="https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/", c=129/5, op=6, nr="301.675.07", p="stal nierdzewna, klasyczny kształt", set="martorp"),
         uw=""),
    dict(id="lyzeczka", nazwa="Łyżeczka deserowa", ilosc=108,
         cur=dict(n="Luca, łyżeczka deserowa 140 mm, op. 12 szt.", s="Prime Gastro (GGM)", u="https://primegastro.pl/en/products/12-sztuk-lyzeczka-deserowa-luca-14-cm", c=145.69, op=12, p="stal nierdzewna 18/10, gastronomiczna"),
         ikea=dict(n="MARTORP łyżeczka 14 cm (z kompletu MARTORP 30 szt.)", s="IKEA", u="https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/", c=129/5, op=6, nr="301.675.07", p="stal nierdzewna, klasyczny kształt", set="martorp"),
         uw=""),
    dict(id="widelczyk", nazwa="Widelczyk deserowy", ilosc=108,
         cur=dict(n="Luca, widelczyk deserowy 140 mm, op. 12 szt.", s="Prime Gastro (GGM)", u="https://primegastro.pl/en/products/12-sztuk-widelec-deserowy-luca-14-cm", c=145.69, op=12, p="stal nierdzewna 18/10, gastronomiczna"),
         ikea=dict(n="MARTORP widelec do ciast (z kompletu MARTORP 30 szt.)", s="IKEA", u="https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/", c=129/5, op=6, nr="301.675.07", p="stal nierdzewna, klasyczny kształt", set="martorp"),
         uw=""),
]

e = html.escape
def zl(v): return f"{v:,.2f}".replace(",", " ").replace(".", ",") + " zł"
def opak(prod, ilosc):
    n = -(-ilosc // prod["op"])  # zaokrąglenie w górę
    return n, n * prod["c"]

tot_cur = tot_ikea = 0.0
cards = []
for p in POZYCJE:
    n_cur, v_cur = opak(p["cur"], p["ilosc"]); tot_cur += v_cur
    def side(prod, kind, n, v):
        img = f'img/{kind}_{p["id"]}.jpg'
        szt = prod["c"] / prod["op"]
        if prod.get("set"):
            pack = f'<div class="kv"><span>Komplet MARTORP</span><b>30 szt. za 129,00 zł</b></div><div class="kv"><span>Kupujemy</span><b>{n} kompletów = {n * prod["op"]} szt.</b></div>'
        elif prod["op"] > 1:
            pack = f'<div class="kv"><span>Opakowanie</span><b>{prod["op"]} szt. za {zl(prod["c"])}</b></div><div class="kv"><span>Kupujemy</span><b>{n} opak. = {n * prod["op"]} szt.</b></div>'
        else:
            pack = f'<div class="kv"><span>Kupujemy</span><b>{n} szt.</b></div>'
        nr = f'<div class="nr">nr art. {e(prod["nr"])}</div>' if prod.get("nr") else ""
        return f'''<div class="opt {kind}"><div class="tag">{"Zamówienie 1" if kind == "cur" else "Zamówienie 2 · IKEA"}</div>
          <a class="ph" href="{e(prod["u"])}" target="_blank" rel="noopener"><img src="{img}" alt="{e(prod["n"])}" loading="lazy" width="360" height="360"></a>
          <div class="txt"><a class="nm" href="{e(prod["u"])}" target="_blank" rel="noopener">{e(prod["n"])}</a>{nr}<div class="par">{e(prod["p"])} · {e(prod["s"])}</div>
          <div class="kv big"><span>Cena za sztukę</span><b>{zl(szt)}</b></div>{pack}<div class="kv sum"><span>Razem</span><b>{zl(v)}</b></div></div></div>'''
    left = side(p["cur"], "cur", n_cur, v_cur)
    if isinstance(p["ikea"], dict):
        n_i, v_i = opak(p["ikea"], p["ilosc"]); tot_ikea += v_i
        right = side(p["ikea"], "ikea", n_i, v_i); diff = v_i - v_cur
        if p["ikea"].get("set"): v_i = round(v_i, 2)
        dtxt = f'IKEA {"taniej" if diff < 0 else "drożej"} o {zl(abs(diff))}'
    else:
        msg = "W komplecie z filiżanką IKEA" if p["ikea"] == "komplet" else "Brak odpowiednika w IKEA"
        right = f'<div class="opt ikea none"><div class="tag">Zamówienie 2 · IKEA</div><div class="nonebox"><b>{msg}</b><span>0,00 zł</span></div></div>'
        dtxt = f'IKEA taniej o {zl(v_cur)} (pozycja odpada)'
    uw = f'<p class="uw">{e(p["uw"])}</p>' if p["uw"] else ""
    cards.append(f'''<article class="poz" id="{p["id"]}"><header><h3>{e(p["nazwa"])}</h3><span class="qty">potrzeba: {p["ilosc"]} szt.</span><span class="diff">{dtxt}</span></header>
      <div class="pair">{left}{right}</div>{uw}</article>''')

# zamówienie 1 według sklepów
shops = {}
for p in POZYCJE:
    shops.setdefault(p["cur"]["s"], []).append(p)
order1 = ""
for s, items in shops.items():
    sub = sum(opak(p["cur"], p["ilosc"])[1] for p in items)
    rows = "".join(f'<tr><td><img src="img/cur_{p["id"]}.jpg" alt="" width="44" height="44"></td><td><a href="{e(p["cur"]["u"])}" target="_blank" rel="noopener">{e(p["cur"]["n"])}</a></td><td class="r">{opak(p["cur"], p["ilosc"])[0]}{" opak." if p["cur"]["op"] > 1 else " szt."}</td><td class="r">{zl(p["cur"]["c"])}</td><td class="r">{zl(opak(p["cur"], p["ilosc"])[1])}</td></tr>' for p in items)
    order1 += f'<h3 class="shop">{e(s)} <span>{zl(sub)}</span></h3><div class="tw"><table><thead><tr><th></th><th>Produkt</th><th class="r">Ilość</th><th class="r">Cena</th><th class="r">Razem</th></tr></thead><tbody>{rows}</tbody></table></div>'
ik = [p for p in POZYCJE if isinstance(p["ikea"], dict) and not p["ikea"].get("set")]
def row2(img, nr, u, n, qty, c, v): return f'<tr><td><img src="img/{img}.jpg" alt="" width="44" height="44"></td><td class="mono">{e(nr)}</td><td><a href="{e(u)}" target="_blank" rel="noopener">{e(n)}</a></td><td class="r">{qty}</td><td class="r">{zl(c)}</td><td class="r">{zl(v)}</td></tr>'
order2 = "".join(row2("ikea_" + p["id"], p["ikea"]["nr"], p["ikea"]["u"], p["ikea"]["n"], f'{opak(p["ikea"], p["ilosc"])[0]}{" opak." if p["ikea"]["op"] > 1 else " szt."}', p["ikea"]["c"], opak(p["ikea"], p["ilosc"])[1]) for p in ik)
sets = [p for p in POZYCJE if isinstance(p["ikea"], dict) and p["ikea"].get("set")]
if sets:
    nk = max(opak(p["ikea"], p["ilosc"])[0] for p in sets)
    order2 += row2("ikea_widelczyk", "301.675.07", sets[0]["ikea"]["u"], "MARTORP komplet sztućców, 30 szt., stal nierdzewna (po 6: łyżka, widelec, nóż, łyżeczka, widelec do ciast)", f"{nk} kompl.", 129.0, nk * 129.0)

diff = tot_cur - tot_ikea
page = f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Zastawa do pracowni gastronomicznej: porównanie</title>
<style>
:root {{ --paper:#f5f2eb; --sheet:#fff; --ink:#1c2321; --muted:#566360; --line:#dcd6ca; --soft:#ebe6dc; --accent:#17695f; --accent-soft:#e2efec; --ikea:#0b5aa8; --ikea-soft:#e4eef8; --warn:#8a5a0c; --warn-soft:#f8e8cf; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--paper); color:var(--ink); font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; font-size:16px; line-height:1.5; }}
.wrap {{ max-width:1120px; margin:0 auto; padding:24px 16px 48px; }}
.eyebrow {{ font-size:13px; letter-spacing:.05em; text-transform:uppercase; color:var(--muted); }}
h1 {{ font-size:clamp(26px,4vw,38px); line-height:1.15; margin:6px 0 10px; }}
.lead {{ color:var(--muted); max-width:75ch; margin:0 0 18px; }}
a {{ color:var(--accent); }}
.sum {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr)); gap:12px; margin:0 0 28px; }}
.card {{ background:var(--sheet); border:1px solid var(--line); border-radius:10px; padding:14px 16px; border-top:4px solid var(--accent); }}
.card.ikea {{ border-top-color:var(--ikea); }} .card.d {{ border-top-color:var(--warn); }}
.card dt {{ font-size:13px; color:var(--muted); }} .card dd {{ margin:4px 0 0; font-size:28px; font-weight:700; font-variant-numeric:tabular-nums; }}
.card small {{ display:block; color:var(--muted); font-size:13px; font-weight:400; }}
h2 {{ font-size:23px; margin:34px 0 6px; }} .sec {{ color:var(--muted); margin:0 0 14px; max-width:75ch; }}
.poz {{ background:var(--sheet); border:1px solid var(--line); border-radius:10px; padding:14px; margin:0 0 14px; }}
.poz header {{ display:flex; flex-wrap:wrap; gap:6px 14px; align-items:baseline; margin-bottom:10px; }}
.poz h3 {{ margin:0; font-size:19px; }} .qty {{ color:var(--muted); font-size:14px; }}
.diff {{ margin-left:auto; font-size:13px; font-weight:600; color:var(--accent); background:var(--accent-soft); padding:2px 10px; border-radius:999px; }}
.pair {{ display:grid; grid-template-columns:1fr 1fr; gap:12px; }}
.opt {{ display:grid; grid-template-columns:120px 1fr; gap:10px 12px; border:1px solid var(--soft); border-radius:8px; padding:10px; align-content:start; }}
.opt.ikea {{ background:#fbfdff; }}
.tag {{ grid-column:1/-1; font-size:12px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:var(--accent); }}
.opt.ikea .tag {{ color:var(--ikea); }}
.ph {{ display:block; width:120px; height:120px; border:1px solid var(--soft); border-radius:6px; background:#fff; overflow:hidden; }}
.ph img {{ width:100%; height:100%; object-fit:contain; display:block; }}
.txt {{ min-width:0; display:grid; gap:2px; font-size:14px; }}
.nm {{ font-weight:600; color:var(--ink); }} .nr {{ font-family:ui-monospace,Menlo,Consolas,monospace; font-size:12px; color:var(--muted); }}
.par {{ color:var(--muted); font-size:13px; margin-bottom:4px; }}
.kv {{ display:flex; justify-content:space-between; gap:10px; border-top:1px dashed var(--soft); padding-top:3px; }}
.kv span {{ color:var(--muted); }} .kv b {{ font-variant-numeric:tabular-nums; text-align:right; }}
.kv.big b {{ font-size:17px; }} .kv.sum b {{ font-size:17px; color:var(--ink); }}
.nonebox {{ grid-column:1/-1; display:grid; place-items:center; gap:4px; min-height:120px; background:var(--warn-soft); color:var(--warn); border-radius:6px; text-align:center; padding:10px; }}
.uw {{ margin:10px 0 0; font-size:14px; color:var(--warn); }}
.shop {{ font-size:17px; margin:18px 0 6px; display:flex; justify-content:space-between; gap:10px; }} .shop span {{ font-variant-numeric:tabular-nums; }}
.tw {{ overflow-x:auto; background:var(--sheet); border:1px solid var(--line); border-radius:10px; }}
table {{ border-collapse:collapse; width:100%; font-size:14px; }}
th, td {{ padding:6px 10px; border-bottom:1px solid var(--soft); text-align:left; vertical-align:middle; }}
th {{ font-size:12px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); }}
td img {{ display:block; width:44px; height:44px; object-fit:contain; background:#fff; border:1px solid var(--soft); border-radius:4px; }}
.r {{ text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }} .mono {{ font-family:ui-monospace,Menlo,Consolas,monospace; white-space:nowrap; }}
tr.t td {{ font-weight:700; border-top:2px solid var(--ink); }}
ul.notes {{ padding-left:20px; display:grid; gap:6px; max-width:80ch; }}
.foot {{ color:var(--muted); font-size:13px; margin-top:30px; }}
@media (max-width:760px) {{ .pair {{ grid-template-columns:1fr; }} .diff {{ margin-left:0; }} .opt {{ grid-template-columns:96px 1fr; }} .ph {{ width:96px; height:96px; }} }}
</style></head>
<body><div class="wrap">
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · pracownia gastronomiczno-spożywcza</div>
<h1>Zastawa: porównanie dwóch zamówień</h1>
<p class="lead">Zamówienie 1: porcelana Lubiana Kaszub/Hel, szklanki Krosno i sztućce Luca (cztery sklepy). Zamówienie 2: biała, klasyczna zastawa w całości z IKEA (talerze VARDAGEN z rantem, filiżanki VÄRDERA, sztućce MARTORP), jedno zamówienie. Ilości jak w planie: po 100 sztuk porcelany, 102 szklanki i po 108 sztuk każdego rodzaju sztućców. Ceny brutto sprawdzone {CHECKED}, bez kosztów dostawy. Kliknij zdjęcie albo nazwę, żeby otworzyć produkt w sklepie.</p>
<dl class="sum">
  <div class="card"><dt>Zamówienie 1: Lubiana, Krosno, Luca</dt><dd>{zl(tot_cur)}<small>4 sklepy: Bokono, Casa Mia, Krosno, Prime Gastro</small></dd></div>
  <div class="card ikea"><dt>Zamówienie 2: IKEA</dt><dd>{zl(tot_ikea)}<small>jedno zamówienie, 8 pozycji</small></dd></div>
  <div class="card d"><dt>Różnica</dt><dd>{zl(diff)}<small>tyle mniej kosztuje zamówienie z IKEA</small></dd></div>
</dl>

<h2>Porównanie pozycji</h2>
<p class="sec">Każda pozycja pokazuje oba warianty obok siebie: cenę za sztukę, opakowanie, ile kupujemy i wartość dla całej ilości.</p>
{"".join(cards)}

<h2>Zamówienie 1: Lubiana, Krosno, Luca</h2>
<p class="sec">Razem {zl(tot_cur)}, zamówienia w czterech sklepach.</p>
{order1}

<h2>Zamówienie 2: IKEA</h2>
<p class="sec">Jedno zamówienie, razem {zl(tot_ikea)}. Numery artykułów do zamówienia przez IKEA dla Firm.</p>
<div class="tw"><table><thead><tr><th></th><th>Nr artykułu</th><th>Produkt</th><th class="r">Ilość</th><th class="r">Cena</th><th class="r">Razem</th></tr></thead>
<tbody>{order2}<tr class="t"><td></td><td></td><td>Razem</td><td></td><td></td><td class="r">{zl(tot_ikea)}</td></tr></tbody></table></div>

<h2>Co warto wiedzieć przed wyborem</h2>
<ul class="notes">
<li>Lubiana Kaszub/Hel to porcelana hotelowa: grubsza, ze wzmocnionymi brzegami, mniej się wyszczerbia. To standard w gastronomii, na którym uczniowie będą pracować. Talerze IKEA VARDAGEN mają podobny, klasyczny kształt z rantem; to porcelana skaleniowa do domu, do zmywarki i mikrofalówki.</li>
<li>Bardziej wytrzymała linia IKEA to OFANTLIGT (porcelana z restauracji IKEA, klasyczny rant): talerz 28 cm 29,99 zł, głęboki 24 cm 29,99 zł, talerzyk 22 cm 24,99 zł, miska 13 cm (0,5 l) 19,99 zł. Zamiast VARDAGEN i miski IKEA 365+ podniosłaby zamówienie IKEA o ok. 5 600 zł.</li>
<li>Bulionówkę ze spodkiem zastąpiła w obu zamówieniach zwykła mała miska obiadowa (Lubiana 300 ml, IKEA 0,4 l).</li>
<li>Sztućce Luca to seria gastronomiczna: łyżki i widelce ze stali 18/10, noże ze stali 13/0. MARTORP z IKEA ma klasyczny kształt, ale IKEA nie podaje gatunku stali. Cięższe komplety IKEA (SEDLIG 229 zł, LÖFTESRIK i BEHAGFULL po 199 zł za 24 szt.) nie mają widelczyków deserowych.</li>
<li>Ilości po 100 sztuk trzeba potwierdzić ze sklepami. Przy dużych zamówieniach warto zapytać Bokono, Krosno i Prime Gastro o rabat i koszt wysyłki palety.</li>
</ul>
<p class="foot">Ceny brutto ze stron sklepów z {CHECKED}, bez kosztów dostawy. Strona robocza do porównania, ceny mogą się zmienić.</p>
</div></body></html>
'''
Path(SLUG).mkdir(exist_ok=True)
Path(SLUG, "index.html").write_text(page, encoding="utf-8")
print(f"Zamówienie 1: {zl(tot_cur)} | IKEA: {zl(tot_ikea)} | różnica: {zl(diff)}")
