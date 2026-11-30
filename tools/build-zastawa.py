# Generuje osobną, niepodlinkowaną stronę do wglądu: zestawienie zakupów do pracowni gastronomiczno-spożywczej
# (zastawa na 120 osób, zastawa kawowa na 24 osoby, sprzęt) z oznaczeniem, co było na liście z pisma z 17.11.2026,
# oraz porównanie zastawy Lubiana/Krosno/Luca z IKEA. Dane zestawienia: zakupy-data.js (sekcja "gastronomiczna").
# Uruchom z katalogu głównego repozytorium:  python3 tools/build-zastawa.py
# Wynik: zastawa-7hq2mx/index.html (zdjęcia w zastawa-7hq2mx/img/: g_<lp>.jpg, cur_<id>.jpg, ikea_<id>.jpg).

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
         uw="Ceny Luca w Prime Gastro wzrosły od 27.11 o ok. 3%. Sztućce IKEA: komplet MARTORP 30 szt. (129 zł) ma po 6 łyżek, widelców, noży, łyżeczek i widelczyków do ciasta; 20 kompletów daje po 120 szt. każdego rodzaju."),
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

for _p in POZYCJE: _p["ilosc"] = 120  # porównanie dla zastawy na 120 osób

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

# ---------- Zestawienie zakupów z zakupy-data.js (sekcja "gastronomiczna") ----------
import json, re
_src = Path("zakupy-data.js").read_text(encoding="utf-8")
_pre = "export const zakupyListopad = "
_data = json.loads(_src[_src.index(_pre) + len(_pre):].rstrip().rstrip(";"))
SEC = next(se for sh in _data["arkusze"] for se in sh.get("sekcje", []) if se.get("id") == "gastronomiczna")
ITEMS = {p["lp"]: p for p in SEC["pozycje"]}

# Pierwotna lista z pisma z 17.11.2026 zgłoszona do miasta: poz., rzecz, produkt, ilość, kwota do planu (brutto).
PISMO = [
    ("1", "Komputer All-in-One", "MSI PRO AP242P 14M (Win11 Pro)", 1, 4267.48),
    ("2", "Urządzenie wielofunkcyjne", "Xerox VersaLink B7130 MFP (B7101V_D)", 1, 6129.01),
    ("3", "Wentylator", "Velano VELWEPR0007, wentylator przemysłowy podłogowy 61 cm", 2, 898.0),
    ("4", "Robot planetarny z podgrzewaniem", "Kenwood Titanium Chef Patissier XL KWL90.124SI", 1, 3599.0),
    ("5", "Blender kielichowy do robota", "Kenwood KAH359GL, blender szklany 1,6 l", 1, 369.0),
    ("6", "Mały robot planetarny", "Maestro MR-557, misa 3 l", 1, 237.0),
    ("7", "Zmywarka", "Bosch Serie 4 SMS4HVI14E, wolnostojąca 60 cm", 2, 4855.96),
    ("8", "Talerz obiadowy płytki", "Lubiana Kaszub/Hel 26,5 cm", 100, 2099.61),
    ("9", "Talerz obiadowy głęboki", "Lubiana Kaszub/Hel 22,5 cm", 100, 1200.48),
    ("10", "Talerz deserowy", "Lubiana Kaszub/Hel 19 cm", 100, 1089.78),
    ("11", "Bulionówka", "Lubiana Kaszub/Hel 300 ml", 100, 1389.9),
    ("12", "Spodek do bulionówki", "Lubiana Kaszub/Hel 16 cm", 100, 730.62),
    ("13", "Filiżanka", "Lubiana Kaszub/Hel 200 ml", 100, 1182.03),
    ("14", "Spodek pod filiżankę", "Lubiana Kaszub/Hel 15 cm", 100, 824.1),
    ("15", "Szklanka", "Krosno Basic 300 ml, komplet 6 szt.", 17, 423.22),
    ("16", "Łyżka stołowa", "Luca 198 mm, op. 12 szt.", 9, 1521.46),
    ("17", "Widelec stołowy", "Luca 200 mm, op. 12 szt.", 9, 1521.46),
    ("18", "Nóż stołowy", "Luca 244 mm, op. 12 szt.", 9, 1859.65),
    ("19", "Łyżeczka deserowa", "Luca 140 mm, op. 12 szt.", 9, 1267.74),
    ("20", "Widelczyk deserowy", "Luca 140 mm, op. 12 szt.", 9, 1267.74),
    ("21", "Szafa metalowa", "Umstahl M 2OLA 1000 MAG", 6, 9505.44),
    ("22", "Podgrzewacz gastronomiczny", "Technica GN 1/1 9 l na pastę, zestaw 2 szt.", 2, 526.39),
    ("23", "Patera na ciasto", "Rita Lubiana 30 cm", 4, 103.96),
    ("24", "Łopatka do ciasta", "THSL 250 mm", 4, 325.46),
]
# Co kupujemy zamiast pozycji z pisma (lp pozycji na obecnej liście) albo powód rezygnacji.
PISMO_MAP = {"1": [1], "2": [2], "3": [3], "4": [4], "5": None, "6": [5], "7": [6], "8": [7], "9": [8], "10": [9],
             "11": [10], "12": None, "13": [11, 20], "14": [11, 20], "15": [12], "16": [13], "17": [13], "18": [13],
             "19": [13], "20": [13, 24], "21": [14], "22": [15], "23": [16, 29], "24": [17, 30]}
PISMO_SKIP = {p["poz"]: p["powod"] for p in SEC.get("pismo_pominiete", [])}

GRUPY = [
    ("zastawa", "Zastawa do pracowni: na 120 osób",
     "Komplet nakrycia dla 120 osób (100 osób z planu i zapas): talerz płytki, głęboki i deserowy, miska, filiżanka ze spodkiem, szklanka i sztućce (łyżka, widelec, nóż, łyżeczka, widelczyk do ciasta).",
     [7, 8, 9, 10, 11, 12, 13]),
    ("serwowanie", "Do serwowania w pracowni",
     "Patery i łopatki w ilości z pisma (po 4 szt.), półmiski do wydawania potraw i podgrzewacze.",
     [16, 17, 18, 19, 15]),
    ("kawowa", "Zastawa kawowa: na 24 osoby",
     "Osobny zestaw do kawy i herbaty na spotkania i przyjęcia dla 24 osób. Patery i łopatki są tu dodatkowo, oprócz 4 + 4 szt. dla pracowni.",
     [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]),
    ("sprzet", "Sprzęt i wyposażenie pracowni",
     "Urządzenia, meble i sprzęt z pisma.",
     [4, 5, 6, 14, 3, 1, 2]),
]
OSOBY = {
    7: "120 szt.: na 120 osób", 8: "120 szt.: na 120 osób", 9: "120 szt.: na 120 osób", 10: "120 szt.: na 120 osób",
    11: "120 szt. (filiżanka + spodek): na 120 osób",
    12: "20 opak. × 6 szt. = 120 szklanek: na 120 osób",
    13: "20 kompletów × 6 nakryć = po 120 łyżek, widelców, noży, łyżeczek i widelczyków: na 120 osób",
    15: "2 zestawy × 2 szt. = 4 podgrzewacze GN 1/1",
    16: "4 szt. (jak w piśmie)", 17: "4 szt. (jak w piśmie)", 18: "2 szt.", 19: "2 szt.",
    20: "24 szt.: na 24 osoby", 21: "24 szt.: na 24 osoby", 22: "24 szt.: na 24 osoby", 23: "24 szt.: na 24 osoby",
    24: "4 opak. × 6 szt. = 24 widelczyki: na 24 osoby",
    25: "8 szt. × 0,8 l: 1 czajniczek na 3 osoby",
    26: "8 szt. × 1,2 l: kawa, gorąca woda",
    27: "8 szt. × 1,5 l: woda, soki",
    28: "2 szt. × 0,5 l: mleko do kawy",
    29: "4 szt. dodatkowo (oprócz 4 dla pracowni)", 30: "4 szt. dodatkowo (oprócz 4 dla pracowni)",
}

def ilosc_txt(p):
    n = p["ilosc"]
    if "opak." in p["produkt"]: return f"{n} opak."
    if "komplet" in p["produkt"].lower(): return f"{n} kompl."
    if "zestaw" in p["produkt"].lower(): return f"{n} zest."
    return f"{n} szt."

def nr_art(p):
    m = re.search(r"Nr art\. ([\d.]+\d)", p.get("uwagi", ""))
    return m.group(1) if m else ""

def badge(p, short=False):
    w = p.get("wg_pisma", {})
    if w.get("status") == "z_listy":
        if short: return f'<span class="b on">z listy · poz. {e(w["poz"])}</span>'
        return f'<div class="b on">Z listy zgłoszonej do miasta · poz. {e(w["poz"])} pisma</div><div class="pl">Na liście: {e(w["nazwa"])}. <span>{e(w["zmiana"][:1].upper() + w["zmiana"][1:])}.</span></div>'
    return '<span class="b off">spoza listy</span>' if short else '<div class="b off">Spoza listy zgłoszonej do miasta</div>'

def foto(p, cls="ph"):
    f = Path(SLUG, "img", f'g_{p["lp"]}.jpg')
    if f.exists():
        return f'<a class="{cls}" href="{e(p["link"])}" target="_blank" rel="noopener"><img src="img/g_{p["lp"]}.jpg" alt="{e(p["produkt"])}" loading="lazy" width="480" height="480"></a>'
    return f'<a class="{cls} noimg" href="{e(p["link"])}" target="_blank" rel="noopener">zdjęcie<br>w sklepie</a>'

def item_card(p):
    nr = nr_art(p)
    nr = f'<span class="nr">nr art. {e(nr)}</span>' if nr else ""
    os_ = OSOBY.get(p["lp"], "")
    os_ = f'<div class="os">{e(os_)}</div>' if os_ else ""
    w = p.get("wg_pisma", {}).get("status", "")
    return f'''<article class="it {"on" if w == "z_listy" else "off"}">{foto(p)}
  <div class="bd">{badge(p)}
    <a class="nm" href="{e(p["link"])}" target="_blank" rel="noopener">{e(p["produkt"])}</a>
    <div class="par">{e(p["parametry"])}</div>
    <div class="meta">{e(p["sklep"])} {nr}</div>{os_}
  </div>
  <div class="pr"><div><span>Ilość</span><b>{ilosc_txt(p)}</b></div><div><span>Cena za szt.</span><b>{zl(p["cena_szt_brutto"])}</b></div><div class="tot"><span>Razem</span><b>{zl(p["wartosc_brutto"])}</b></div></div>
</article>'''

sekcje_html, nav = "", ""
for gid, tytul, opis, lps in GRUPY:
    its = [ITEMS[l] for l in lps]
    s = sum(p["wartosc_brutto"] for p in its)
    nav += f'<a href="#{gid}"><span>{e(tytul)}</span><b>{zl(s)}</b></a>'
    sekcje_html += f'<section id="{gid}"><h2>{e(tytul)} <span class="h2s">{zl(s)}</span></h2><p class="sec">{e(opis)}</p>{"".join(item_card(p) for p in its)}</section>'

suma = sum(p["wartosc_brutto"] for p in SEC["pozycje"])
kwota = SEC["kwota_pisma"]
on = [p for p in SEC["pozycje"] if p.get("wg_pisma", {}).get("status") == "z_listy"]
off = [p for p in SEC["pozycje"] if p.get("wg_pisma", {}).get("status") != "z_listy"]
s_on, s_off = sum(p["wartosc_brutto"] for p in on), sum(p["wartosc_brutto"] for p in off)
assert abs(sum(x[4] for x in PISMO) - kwota) < 0.01, sum(x[4] for x in PISMO)

def mini(p):
    kaw = " · zastawa kawowa" if p["lp"] in GRUPY[2][3] else ""
    return f'<span class="mini">{foto(p, "mph")}<span>{e(p["produkt"])} <i>{ilosc_txt(p)}{kaw}</i></span></span>'
rows = ""
for poz, rzecz, prod, il, kw in PISMO:
    lps = PISMO_MAP[poz]
    if lps:
        teraz = "".join(mini(ITEMS[l]) for l in lps)
        st = '<span class="b on">kupujemy</span>'
    else:
        teraz = f'<span class="skip">{e(PISMO_SKIP.get(poz, "Nie kupujemy."))}</span>'
        st = '<span class="b no">nie kupujemy</span>'
    rows += f'<tr><td class="r">{poz}</td><td><b>{e(rzecz)}</b><div class="sm">{e(prod)} · {il} {"opak." if "op." in prod or "komplet" in prod else "szt."}</div></td><td class="r">{zl(kw)}</td><td>{st}</td><td class="now">{teraz}</td></tr>'
off_rows = "".join(f'<tr><td>{foto(p, "mph")}</td><td>{e(p["produkt"])}<div class="sm">{e(next(g[1] for g in GRUPY if p["lp"] in g[3]))}</div></td><td class="r">{ilosc_txt(p)}</td><td class="r">{zl(p["wartosc_brutto"])}</td></tr>' for p in off)

page = f'''<!doctype html>
<html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive">
<title>Pracownia gastronomiczna: zakupy</title>
<style>
:root {{ --paper:#f5f2eb; --sheet:#fff; --ink:#1c2321; --muted:#566360; --line:#dcd6ca; --soft:#ebe6dc; --accent:#17695f; --accent-soft:#e2efec; --ikea:#0b5aa8; --ikea-soft:#e4eef8; --warn:#8a5a0c; --warn-soft:#f8e8cf; --no:#8f2d24; --no-soft:#f6e0dc; }}
* {{ box-sizing:border-box; }}
body {{ margin:0; background:var(--paper); color:var(--ink); font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; font-size:16px; line-height:1.5; }}
.wrap {{ max-width:1120px; margin:0 auto; padding:24px 16px 48px; }}
.eyebrow {{ font-size:13px; letter-spacing:.05em; text-transform:uppercase; color:var(--muted); }}
h1 {{ font-size:clamp(26px,4vw,38px); line-height:1.15; margin:6px 0 10px; }}
.lead {{ color:var(--muted); max-width:78ch; margin:0 0 18px; }}
a {{ color:var(--accent); }}
.sum {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr)); gap:12px; margin:0 0 14px; }}
.card {{ background:var(--sheet); border:1px solid var(--line); border-radius:10px; padding:14px 16px; border-top:4px solid var(--accent); }}
.card.ikea {{ border-top-color:var(--ikea); }} .card.d {{ border-top-color:var(--warn); }} .card.g {{ border-top-color:var(--muted); }}
.card dt {{ font-size:13px; color:var(--muted); }} .card dd {{ margin:4px 0 0; font-size:26px; font-weight:700; font-variant-numeric:tabular-nums; }}
.card small {{ display:block; color:var(--muted); font-size:13px; font-weight:400; }}
.nav {{ display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr)); gap:8px; margin:0 0 10px; }}
.nav a {{ display:flex; justify-content:space-between; gap:8px; background:var(--sheet); border:1px solid var(--line); border-radius:8px; padding:8px 12px; text-decoration:none; color:var(--ink); font-size:14px; }}
.nav b {{ font-variant-numeric:tabular-nums; white-space:nowrap; }}
.legend {{ display:flex; flex-wrap:wrap; gap:8px 18px; align-items:center; font-size:14px; color:var(--muted); margin:14px 0 0; }}
h2 {{ font-size:23px; margin:36px 0 6px; display:flex; flex-wrap:wrap; justify-content:space-between; gap:4px 12px; align-items:baseline; }}
.h2s {{ font-variant-numeric:tabular-nums; font-size:19px; color:var(--muted); }}
.sec {{ color:var(--muted); margin:0 0 14px; max-width:78ch; }}
.b {{ display:inline-block; font-size:12px; font-weight:700; letter-spacing:.03em; text-transform:uppercase; padding:2px 9px; border-radius:999px; white-space:nowrap; }}
.b.on {{ color:var(--accent); background:var(--accent-soft); }} .b.off {{ color:var(--warn); background:var(--warn-soft); }} .b.no {{ color:var(--no); background:var(--no-soft); }}
.it {{ display:grid; grid-template-columns:140px minmax(0,1fr) 210px; gap:12px 16px; background:var(--sheet); border:1px solid var(--line); border-left:5px solid var(--accent); border-radius:10px; padding:12px; margin:0 0 10px; align-items:start; }}
.it.off {{ border-left-color:#d49a3a; }}
.ph {{ display:block; width:140px; height:140px; border:1px solid var(--soft); border-radius:8px; background:#fff; overflow:hidden; }}
.ph img, .mph img {{ width:100%; height:100%; object-fit:contain; display:block; }}
.noimg {{ display:grid; place-items:center; text-align:center; font-size:13px; color:var(--muted); background:var(--soft); text-decoration:none; }}
.bd {{ min-width:0; display:grid; gap:4px; font-size:14px; }}
.bd .b {{ justify-self:start; }}
.pl {{ font-size:13px; color:var(--muted); }} .pl span {{ color:var(--ink); }}
.nm {{ font-weight:650; font-size:16px; color:var(--ink); }}
.par {{ color:var(--muted); }}
.meta {{ font-size:13px; color:var(--muted); }} .nr {{ font-family:ui-monospace,Menlo,Consolas,monospace; margin-left:6px; }}
.os {{ font-weight:600; color:var(--ink); background:var(--soft); border-radius:6px; padding:3px 8px; justify-self:start; font-size:14px; }}
.pr {{ display:grid; gap:4px; font-size:14px; }}
.pr div {{ display:flex; justify-content:space-between; gap:8px; border-bottom:1px dashed var(--soft); padding-bottom:3px; }}
.pr span {{ color:var(--muted); }} .pr b {{ font-variant-numeric:tabular-nums; text-align:right; }}
.pr .tot b {{ font-size:18px; }}
.tw {{ overflow-x:auto; background:var(--sheet); border:1px solid var(--line); border-radius:10px; }}
table {{ border-collapse:collapse; width:100%; font-size:14px; }}
th, td {{ padding:7px 10px; border-bottom:1px solid var(--soft); text-align:left; vertical-align:top; }}
th {{ font-size:12px; text-transform:uppercase; letter-spacing:.04em; color:var(--muted); }}
.sm {{ font-size:12.5px; color:var(--muted); }}
.r {{ text-align:right; white-space:nowrap; font-variant-numeric:tabular-nums; }}
.now {{ min-width:260px; }}
.mini {{ display:flex; gap:8px; align-items:center; margin:0 0 4px; }}
.mini i {{ font-style:normal; color:var(--muted); white-space:nowrap; }}
.mph {{ flex:0 0 auto; display:block; width:40px; height:40px; border:1px solid var(--soft); border-radius:4px; background:#fff; overflow:hidden; font-size:9px; line-height:1.1; }}
.skip {{ color:var(--no); }}
tr.t td {{ font-weight:700; border-top:2px solid var(--ink); }}
details.cmp {{ margin-top:36px; background:var(--sheet); border:1px solid var(--line); border-radius:10px; padding:4px 16px; }}
details.cmp > summary {{ cursor:pointer; font-weight:700; font-size:19px; padding:10px 0; }}
.poz {{ background:var(--sheet); border:1px solid var(--line); border-radius:10px; padding:14px; margin:0 0 14px; }}
.poz header {{ display:flex; flex-wrap:wrap; gap:6px 14px; align-items:baseline; margin-bottom:10px; }}
.poz h3 {{ margin:0; font-size:18px; }} .qty {{ color:var(--muted); font-size:14px; }}
.diff {{ margin-left:auto; font-size:13px; font-weight:600; color:var(--accent); background:var(--accent-soft); padding:2px 10px; border-radius:999px; }}
.pair {{ display:grid; grid-template-columns:1fr 1fr; gap:12px; }}
.opt {{ display:grid; grid-template-columns:110px 1fr; gap:10px 12px; border:1px solid var(--soft); border-radius:8px; padding:10px; align-content:start; }}
.opt.ikea {{ background:#fbfdff; }}
.opt .ph {{ width:110px; height:110px; }}
.tag {{ grid-column:1/-1; font-size:12px; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:var(--accent); }}
.opt.ikea .tag {{ color:var(--ikea); }}
.txt {{ min-width:0; display:grid; gap:2px; font-size:14px; }}
.kv {{ display:flex; justify-content:space-between; gap:10px; border-top:1px dashed var(--soft); padding-top:3px; }}
.kv span {{ color:var(--muted); }} .kv b {{ font-variant-numeric:tabular-nums; text-align:right; }}
.nonebox {{ grid-column:1/-1; display:grid; place-items:center; gap:4px; min-height:110px; background:var(--warn-soft); color:var(--warn); border-radius:6px; text-align:center; padding:10px; }}
.uw {{ margin:10px 0 0; font-size:14px; color:var(--warn); }}
.foot {{ color:var(--muted); font-size:13px; margin-top:30px; }}
@media (max-width:820px) {{ .it {{ grid-template-columns:96px minmax(0,1fr); }} .bd .b {{ white-space:normal; }} .ph {{ width:96px; height:96px; }} .pr {{ grid-column:1/-1; }} .pair {{ grid-template-columns:1fr; }} .diff {{ margin-left:0; }} }}
@media print {{ body {{ background:#fff; }} details.cmp {{ display:none; }} .it {{ break-inside:avoid; }} }}
</style></head>
<body><div class="wrap">
<div class="eyebrow">ZSZ nr 5 we Wrocławiu · pracownia gastronomiczno-spożywcza</div>
<h1>Pracownia gastronomiczna: zestawienie zakupów</h1>
<p class="lead">Zestawienie do wglądu. <b>Zastawa do pracowni jest na 120 osób</b> (100 osób z planu i zapas), a osobna <b>zastawa kawowa na 24 osoby</b>. Przy każdej pozycji jest oznaczenie, czy ta rzecz była na pierwotnej liście zgłoszonej do miasta (pismo z 17.11.2026, niezależnie od ilości i modelu), czy jest spoza listy. Ceny brutto z {CHECKED}. Kliknij zdjęcie albo nazwę, żeby otworzyć produkt w sklepie.</p>
<dl class="sum">
  <div class="card g"><dt>Kwota z pisma z 17.11.2026</dt><dd>{zl(kwota)}<small>24 pozycje zgłoszone do miasta</small></dd></div>
  <div class="card"><dt>Suma zestawienia</dt><dd>{zl(suma)}<small>{len(SEC["pozycje"])} pozycji, ceny brutto</small></dd></div>
  <div class="card d"><dt>{"Oszczędność względem pisma" if kwota >= suma else "Przekroczenie kwoty z pisma"}</dt><dd>{zl(abs(kwota - suma))}<small>kwota z pisma minus suma zestawienia</small></dd></div>
</dl>
<dl class="sum">
  <div class="card"><dt>Rzeczy z listy zgłoszonej do miasta</dt><dd>{zl(s_on)}<small>{len(on)} pozycji</small></dd></div>
  <div class="card d"><dt>Rzeczy spoza listy</dt><dd>{zl(s_off)}<small>{len(off)} pozycji: półmiski i część zastawy kawowej</small></dd></div>
</dl>
<nav class="nav">{nav}<a href="#spis"><span>Spis rzeczowy wg pisma</span><b>24 poz.</b></a></nav>
<div class="legend"><span class="b on">z listy</span> rzecz była na liście zgłoszonej do miasta <span class="b off">spoza listy</span> nowa rzecz, której nie było w piśmie</div>
{sekcje_html}

<section id="spis"><h2>Spis rzeczowy: lista zgłoszona do miasta</h2>
<p class="sec">Wszystkie 24 pozycje z pisma z 17.11.2026 i co kupujemy w ich miejsce. Ilości i kwoty w kolumnie „Pismo” są z pisma.</p>
<div class="tw"><table><thead><tr><th class="r">Poz.</th><th>Pismo: rzecz i produkt</th><th class="r">Kwota w piśmie</th><th>Status</th><th>Kupujemy teraz</th></tr></thead><tbody>{rows}
<tr class="t"><td></td><td>Razem wg pisma</td><td class="r">{zl(kwota)}</td><td></td><td></td></tr></tbody></table></div>
</section>

<section id="spoza"><h2>Spoza listy <span class="h2s">{zl(s_off)}</span></h2>
<p class="sec">Rzeczy, których nie było na liście zgłoszonej do miasta.</p>
<div class="tw"><table><thead><tr><th></th><th>Produkt</th><th class="r">Ilość</th><th class="r">Razem</th></tr></thead><tbody>{off_rows}
<tr class="t"><td></td><td>Razem spoza listy</td><td></td><td class="r">{zl(s_off)}</td></tr></tbody></table></div>
</section>

<details class="cmp"><summary>Porównanie zastawy na 120 osób: Lubiana, Krosno, Luca a IKEA</summary>
<p class="sec">Zamówienie 1: porcelana Lubiana Kaszub/Hel, szklanki Krosno i sztućce Luca (cztery sklepy), razem <b>{zl(tot_cur)}</b>. Zamówienie 2: IKEA, razem <b>{zl(tot_ikea)}</b>, czyli o <b>{zl(diff)}</b> mniej. Ilości: po 120 szt. porcelany, szklanek i każdego rodzaju sztućców.</p>
{"".join(cards)}
<h3>Zamówienie 1 według sklepów</h3>
{order1}
</details>

<p class="foot">Ceny brutto ze stron sklepów z {CHECKED}, bez kosztów dostawy (u IKEA jedno zamówienie przez IKEA dla Firm). Ceny w Media Expert trzeba potwierdzić przy zamówieniu; kody rabatowe mają krótki termin. Strona robocza do wglądu.</p>
</div></body></html>
'''
Path(SLUG).mkdir(exist_ok=True)
Path(SLUG, "index.html").write_text(page, encoding="utf-8")
print(f"Suma: {zl(suma)} | pismo: {zl(kwota)} | z listy: {zl(s_on)} | spoza: {zl(s_off)} | porównanie Lubiana {zl(tot_cur)} vs IKEA {zl(tot_ikea)}")
