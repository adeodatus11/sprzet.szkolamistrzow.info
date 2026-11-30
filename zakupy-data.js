// Zakładka "Zakupy listopad 2026": zestawienie zakupów dokładnie według arkusza (JSON z arkusza Claude).
// Dwa arkusze: "Wyposażenie maturalne" (ceny brutto) i "Wyposażenie pracowni" (ceny netto + VAT) z działami:
// pracownia gastronomiczno-spożywcza i pracownia fryzjerska wg pisma z 17.11.2026 (podpisany wniosek na 125 000 zł); pracownia handlowa usunięta 27.11.2026 (niesfinansowana w całości).
// lp to numer pozycji z arkusza (5a = pozycja dopisana później). Daty w formacie RRRR-MM-DD.
// Kontroferty mają cena_brutto albo cena_netto, zależnie od arkusza. Pozycja bez ceny nie wchodzi do sum.
// Kwota do zapłaty pozycji = wartosc_brutto: przy VAT 0% to cena netto, przy VAT 23% cena brutto.
// sumy: tylko sumy przy kontrofertach dla wyposażenia maturalnego (z arkusza); pozostałe sumy liczy strona.

export const zakupyListopad = {
  "tytul": "Zakupy listopad 2026",
  "zrodlo": {
    "opis": "Arkusz Claude (zestawienie zakupów ZSZ nr 5)",
    "url": "https://claude.ai/artifact/NfdWVnneWSFudyGAmnRvdK"
  },
  "data_eksportu": "2026-11-16",
  "waluta": "PLN",
  "arkusze": [
    {
      "id": "maturalne",
      "nazwa": "Wyposażenie maturalne",
      "opis": "bizhub C450i wg oferty e-mail (Copytec) • ceny brutto • weryfikacja ofert i 2 oferty kontra: 14–16.11.2026 • kwota wniosku: 15 000 zł",
      "ceny": "brutto",
      "sumy": {
        "suma_kontra_1_brutto": 17569.93,
        "suma_kontra_2_brutto": 35056.72
      },
      "pozycje": [
        {
          "lp": 1,
          "kategoria": "Dziurkacz",
          "produkt": "Deli E0150",
          "parametry": "2 otwory, jednorazowo do 150 kartek",
          "ilosc": 1,
          "cena_szt_brutto": 370.0,
          "wartosc_brutto": 370.0,
          "sklep": "Niszczarka.net (Wrocław)",
          "dostepnosc": "Na wyczerpaniu",
          "dostawa": "Dostawa od 16 zł (Paczkomat), darmowa od 498,99 zł",
          "link": "https://niszczarka.net/pl/producer/Deli/46/1/full",
          "uwagi": "Możliwy odbiór lokalny; produkt z wymiennymi bolcami.",
          "data_sprawdzenia": "2026-11-14",
          "weryfikacja": "Aktualne, najtaniej (skrzypczak.com.pl też 370 zł, ale z dostawą).",
          "kontroferty": [
            {
              "opis": "niszczarki.org – wysyłka 1 dzień, darmowa dostawa",
              "cena_brutto": 455.1,
              "link": "https://www.niszczarki.org/dziurkacz-archiwizacyjny-dwuotworowy-deli-e0150-p-7524.html"
            },
            {
              "opis": "biurowi.pl – dostępność do sprawdzenia",
              "cena_brutto": 473.29,
              "link": "https://www.biurowi.pl/artykuly-biurowe/akcesoria-biurowe/dziurkacze/dziurkacz-2-otworowy-do-150-kartek-deli-e0150-czarny"
            }
          ]
        },
        {
          "lp": 2,
          "kategoria": "Napęd optyczny",
          "produkt": "Hitachi-LG GP57EB40, czarny",
          "parametry": "Zewnętrzna nagrywarka DVD±RW slim, USB 2.0, kabel USB w zestawie",
          "ilosc": 1,
          "cena_szt_brutto": 119.99,
          "wartosc_brutto": 119.99,
          "sklep": "Morele.net (sprzedaje Morele.net)",
          "dostepnosc": "Dostępny – odbiór ok. czw. 19.11",
          "dostawa": "Dostawa od 9,90 zł (darmowa od 399 zł)",
          "link": "https://www.morele.net/naped-lg-hlds-gp57eb40-ahle10b-5809842/",
          "uwagi": "Kabel USB w zestawie standardowo (wg opinii kupujących) – potwierdzić przy zamówieniu.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtaniej od ręki.",
          "kontroferty": [
            {
              "opis": "sferis.pl – dostępny, dostawa 17.11, od 14,90 zł",
              "cena_brutto": 125.0,
              "link": "https://www.sferis.pl/nagrywarka-lg-gp57eb40-gp57eb40-usb-2-0-zewnetrzna-i171966"
            },
            {
              "opis": "komputronik.pl – w magazynie, wysyłka 1 dzień, darmowa dostawa",
              "cena_brutto": 159.9,
              "link": "https://www.komputronik.pl/product/603159/hitachi-lg-supermulti-dvd-rw-gp57eb40-czarna.html"
            }
          ]
        },
        {
          "lp": 3,
          "kategoria": "Flipchart",
          "produkt": "Flipchart magnetyczny mobilny 70×100 cm + gratisy",
          "parametry": "Na kółkach, suchościeralny, magnetyczny, regulowana wysokość, uchwyt na blok papieru",
          "ilosc": 8,
          "cena_szt_brutto": 285.0,
          "wartosc_brutto": 2280.0,
          "sklep": "anytech.pl",
          "dostepnosc": "Dostępny – duża dostępność, wysyłka tego samego dnia (opłacone do 17:00)",
          "dostawa": "Darmowa dostawa od 100 zł",
          "link": "https://anytech.pl/strona-glowna/967-flipchart-magnetyczny-mobilny-70x100-gratisy-5904310264945",
          "uwagi": "Bez marki (kod TAB_MAG_KOL_70x100). Sklep podaje „dużą dostępność” – potwierdzić 8 szt.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtaniej od ręki.",
          "kontroferty": [
            {
              "opis": "sklep-allboards.pl – 100×70 srebrny + gratisy (gąbka, 2 markery, magnesy), wysyłka 24h, odroczona płatność dla jednostek budżetowych",
              "cena_brutto": 319.99,
              "link": "https://sklep-allboards.pl/pl/p/Flipchart-suchoscieralny-magnetyczny-mobilny-na-kolkach-100x70-cm-srebrny-GRATIS/3001"
            },
            {
              "opis": "dlabiura24.pl – 2x3 Mobilechart Red, wysyłka 24h, darmowa dostawa",
              "cena_brutto": 781.44,
              "link": "https://dlabiura24.pl/tablica-flipchart-2x3-mobilechart-red-na-kolkach"
            }
          ]
        },
        {
          "lp": 4,
          "kategoria": "Papier do flipcharta",
          "produkt": "Blok INTERDRUK 65×100 cm, 20 kartek, gładki",
          "parametry": "Zapas bloków do flipcharta",
          "ilosc": 16,
          "cena_szt_brutto": 27.39,
          "wartosc_brutto": 438.24,
          "sklep": "dlabiura24.pl",
          "dostepnosc": "Dostępny, wysyłka 72h",
          "dostawa": "0 zł – zamówienie > 250 zł",
          "link": "https://dlabiura24.pl/blok-do-flipcharta-interdruk-uniwersalny-65x100cm-20-kartek-gladki",
          "uwagi": "Same bloki (821,70 zł) przekraczają próg darmowej dostawy 250 zł.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtaniej od ręki.",
          "kontroferty": [
            {
              "opis": "tableo.eu – MemoBe, duża ilość, wysyłka 24h",
              "cena_brutto": 33.8,
              "link": "https://tableo.eu/pl/p/Blok-do-flipchartow-MemoBe-bialy-gladki-20-kartek/492"
            },
            {
              "opis": "tanietablice.pl – 98 szt. na stanie",
              "cena_brutto": 39.0,
              "link": "https://www.tanietablice.pl/flipcharty-2x3-i-nobo/2470-blok-do-flipchart%C3%B3w-bia%C5%82y-g%C5%82adki-20-kartek-65x100-cm.html"
            }
          ]
        },
        {
          "lp": 5,
          "kategoria": "Zegar ścienny",
          "produkt": "IKEA SÖNDRUM, biały, Ø 35 cm",
          "parametry": "Czarne wyraźne cyfry, cichy mechanizm (bez tykania), bateria AA osobno",
          "ilosc": 10,
          "cena_szt_brutto": 79.99,
          "wartosc_brutto": 799.9,
          "sklep": "IKEA Wrocław",
          "dostepnosc": "Dostępny w IKEA Wrocław (liczbę 10 szt. potwierdzić)",
          "dostawa": "Odbiór osobisty 0 zł lub dostawa",
          "link": "https://www.ikea.com/pl/pl/p/soendrum-zegar-scienny-bialy-60540864/",
          "uwagi": "Baterie AA nie są w zestawie (10 szt.). Taniej: BRW Edgar Ø 35 cm 74,99 zł + 13,99 zł dostawy, ale cyfry aluminiowe 3D – słabszy kontrast w klasie.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtańszy od ręki z czarnymi, wyraźnymi cyframi.",
          "kontroferty": [
            {
              "opis": "zegaryzegarki.pl – MPM E01.4205 Ø 35 cm, czarne cyfry, cichy, darmowa dostawa od 69 zł",
              "cena_brutto": 119.0,
              "link": "https://zegaryzegarki.pl/product-pol-13625-Zegar-scienny-MPM-E01-4205-0000-fi-35-cm-Czytelny.html"
            },
            {
              "opis": "selsey.pl – Basic Dome Ø 35 cm, cichy, dostawa od 29 zł",
              "cena_brutto": 199.0,
              "link": "https://selsey.pl/products/zegar-scienny-basic-dome-srednica-35-cm-bialy"
            }
          ]
        },
        {
          "lp": 6,
          "kategoria": "Markery do flipcharta",
          "produkt": "Toma, komplet 4 szt.",
          "parametry": "1 komplet (4 markery) na każdy z 8 flipchartów",
          "ilosc": 8,
          "cena_szt_brutto": 17.13,
          "wartosc_brutto": 137.04,
          "sklep": "taniaksiazka.pl",
          "dostepnosc": "Dostępny – wysyłka w 24h",
          "dostawa": "Darmowa dostawa DPD Pickup od 159 zł",
          "link": "https://www.taniaksiazka.pl/toma-marker-flipchart-4-szt-p-1078297.html",
          "uwagi": "Ilość 8 kompletów potwierdzić w sklepie. Tańsze Kamet 10,07 zł (Lobos), ale wysyłka 3–5 dni.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtaniej od ręki.",
          "kontroferty": [
            {
              "opis": "e-sklep.koh-i-noor.pl – Koh-i-noor 1405, 4 kolory, tylko 2 szt. na stanie",
              "cena_brutto": 17.87,
              "link": "https://e-sklep.koh-i-noor.pl/flamastry-markery-i-zakreslacze/889-771405jd02pk1204-kin-marker-1405-flipchart-kpl-4-kol-okragla-koncowka-8593539324423.html"
            },
            {
              "opis": "biuropaczka.pl – Staedtler Lumocolor 4 kolory, w magazynie, realizacja 2–3 dni",
              "cena_brutto": 45.46,
              "link": "https://biuropaczka.pl/marker-do-tablic-flipchart-staedtler-lumocolor-okragly-4-kolory-w-etui"
            }
          ]
        },
        {
          "lp": 8,
          "kategoria": "Papier A4",
          "produkt": "Pollux A4 80 g/m², karton 5 ryz (2 500 ark.)",
          "parametry": "Klasa B, białość CIE 161; 1 karton = 2 500 arkuszy",
          "ilosc": 1,
          "cena_szt_brutto": 76.22,
          "wartosc_brutto": 76.22,
          "sklep": "Media Expert (mediaexpert.pl)",
          "dostepnosc": "Dostępny natychmiast",
          "dostawa": "Darmowa dostawa od 99 zł",
          "link": "https://www.mediaexpert.pl/komputery-i-tablety/tusze-i-tonery/papier-i-folie-do-drukarek/papier-ksero-international-paper-a4-80g-cie161-klasa-b",
          "uwagi": "Kwota planowana w piśmie maturalnym: 76,22 zł za karton (cena w sklepie 74,95 zł). Sprzedawany jako zestaw 5 ryz (14,99 zł/ryza). Część opinii zgłasza uszkodzone opakowania przy dostawie.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Plan 76,22 zł za karton 5 ryz; osobna ryza usunięta.",
          "kontroferty": [
            {
              "opis": "smartoffice-online.pl – Pollux, karton 5 ryz, 150 szt. na stanie, darmowa dostawa od 250 zł",
              "cena_brutto": 77.31,
              "link": "https://smartoffice-online.pl/p/77848/papier-ksero-pollux-a4-80g-1-karton-5-ryz"
            },
            {
              "opis": "x-kom.pl – PolSpeed A4 80 g, karton 5 ryz, dostępny",
              "cena_brutto": 109.0,
              "link": "https://www.x-kom.pl/p/1179966-papier-do-drukarki-pol-papier-a4-polspeed-80g-karton-x5-ryza-2500-arkuszy.html"
            }
          ]
        },
        {
          "lp": 10,
          "kategoria": "Dysk przenośny SSD",
          "produkt": "SanDisk Extreme Portable SSD 1 TB",
          "parametry": "USB-C (USB 3.2 Gen 2), do 1050/1000 MB/s; w zestawie kabel USB-C–USB-C i adapter USB-A",
          "ilosc": 1,
          "cena_szt_brutto": 699.99,
          "wartosc_brutto": 699.99,
          "sklep": "Media Expert (mediaexpert.pl)",
          "dostepnosc": "Dostępny natychmiast – u Ciebie dziś/jutro",
          "dostawa": "Darmowa dostawa",
          "link": "https://www.mediaexpert.pl/komputery-i-tablety/dyski-i-pamieci/dyski-wewnetrzne/extreme-portable-ssd-1050mb-s-1tb",
          "uwagi": "Wspólne zamówienie z niszczarkami i papierem w Media Expert. Crucial X9 1 TB (taniej, ok. 439–629 zł) jest wycofany ze sprzedaży w x-kom i Komputroniku.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja. Najtańszy dostępny od ręki markowy SSD 1 TB z USB-C.",
          "kontroferty": [
            {
              "opis": "mediaexpert.pl – Samsung T7 1 TB, dostępny, darmowa dostawa",
              "cena_brutto": 799.99,
              "link": "https://www.mediaexpert.pl/komputery-i-tablety/dyski-i-pamieci/dyski-wewnetrzne/dysk-ssd-samsung-portable-touch-t7-1tbb-usb-3-2-gen-2-mu-pc1t0t-ww-grey"
            },
            {
              "opis": "morele.net – Samsung T7 1 TB, dostępny",
              "cena_brutto": 921.98,
              "link": "https://www.morele.net/dysk-zewnetrzny-ssd-samsung-t7-1tb-szary-mu-pc1t0t-ww-5942563/"
            }
          ]
        },
        {
          "lp": 11,
          "kategoria": "Urządzenie wielofunkcyjne",
          "produkt": "Konica Minolta bizhub C450i",
          "parametry": "Kolorowe MFP A3 – konfiguracja wg oferty e-mail",
          "ilosc": 1,
          "cena_szt_brutto": 7378.77,
          "wartosc_brutto": 7378.77,
          "sklep": "Copytec Sp. z o.o. (oferta e-mail)",
          "dostepnosc": "Do potwierdzenia",
          "dostawa": "Do potwierdzenia w ofercie",
          "link": "https://www.copytec.com.pl",
          "uwagi": "Cena z oferty e-mail. Kontakt: Ewelina Batko, ebatko@copytec.com.pl, tel. +48 883 787 653, +48 14 623 01 41. Copytec Sp. z o.o., NIP 9930658307, ul. Tuchowska 8, 33-100 Tarnów. Potwierdzić: stan (nowe/poleasingowe), kwotę brutto, wyposażenie, dostawę i instalację.",
          "data_sprawdzenia": "2026-11-14",
          "weryfikacja": "Oferta e-mail Copytec – nie do sprawdzenia online. Uwaga: na Allegro jest C450i za 5 989 zł + 246 zł dostawy (stan do sprawdzenia).",
          "kontroferty": [
            {
              "opis": "konica.com.pl – C450i odnowiona (584 tys. stron), darmowa dostawa",
              "cena_brutto": 8979.0,
              "link": "https://konica.com.pl/konica-minolta-bizhub-c450i-df-dual-scan-duplex-odnowiona-497-tys"
            },
            {
              "opis": "konicaminoltabizhub.pl – nowa (oferta via Ceneo), dostawa od 18 zł",
              "cena_brutto": 21463.5,
              "link": "https://www.ceneo.pl/107976503"
            }
          ],
          "lokalizacja": "Pokój nauczycielski (sala 16)",
          "przeniesienie": "Xerox 7845 z pokoju nauczycielskiego → gabinet 25 (Arek Mocarski)"
        },
        {
          "lp": 12,
          "kategoria": "Tablica magnetyczna",
          "produkt": "Tablica ścienna magnetyczna 150 × 100 cm – ALLboards",
          "parametry": "Biała, suchościeralna, w aluminiowej ramie PREMIUM EXPO, zestaw akcesoriów",
          "ilosc": 2,
          "cena_szt_brutto": 194.49,
          "wartosc_brutto": 388.98,
          "sklep": "ALLboards (sklep-allboards.pl)",
          "dostepnosc": null,
          "dostawa": null,
          "link": "https://sklep-allboards.pl/pl/p/Tablica-magnetyczna-biala-150x100-cm-suchoscieralna-w-aluminiowej-ramie-PREMIUM-EXPO-zestaw-akcesoriow/113",
          "uwagi": "Do wyposażenia maturalnego; ceny brutto z wniosku, dostępność i dostawę potwierdzić w sklepie.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja (16.11.2026).",
          "kontroferty": []
        },
        {
          "lp": 13,
          "kategoria": "Tablica magnetyczna",
          "produkt": "Tablica ścienna magnetyczna 200 × 100 cm – e-tablica.pl (TSA1020)",
          "parametry": "Suchościeralna, magnetyczna, 200 × 100 cm",
          "ilosc": 2,
          "cena_szt_brutto": 375.0,
          "wartosc_brutto": 750.0,
          "sklep": "e-tablica.pl",
          "dostepnosc": null,
          "dostawa": null,
          "link": "https://e-tablica.pl/pl/p/Tablica-magnetyczna-suchoscieralna-200x100-cm-TSA1020-/36",
          "uwagi": "Do wyposażenia maturalnego; ceny brutto z wniosku, dostępność i dostawę potwierdzić w sklepie.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja (16.11.2026).",
          "kontroferty": []
        },
        {
          "lp": 14,
          "kategoria": "Gablota",
          "produkt": "Zamykana gablota magnetyczna 140 × 100 cm, szkło hartowane – Gabloty.com (GCS)",
          "parametry": "Gablota ogłoszeniowa zamykana, szkło hartowane, 140 × 100 cm",
          "ilosc": 1,
          "cena_szt_brutto": 1560.87,
          "wartosc_brutto": 1560.87,
          "sklep": "Gabloty.com",
          "dostepnosc": null,
          "dostawa": null,
          "link": "https://gabloty.com/gabloty-ogloszeniowe-gcs/8753-gablota-ogloszeniowa-gcs-140x100cm-szklo-hartowane.html",
          "uwagi": "Do wyposażenia maturalnego; ceny brutto z wniosku, dostępność i dostawę potwierdzić w sklepie.",
          "data_sprawdzenia": "2026-11-16",
          "weryfikacja": "Nowa pozycja (16.11.2026).",
          "kontroferty": []
        }
      ]
    },
    {
      "id": "pracownie",
      "nazwa": "Wyposażenie pracowni",
      "opis": "Ceny netto + stawka VAT (0% dla sprzętu komputerowego wskazanego przez szkołę) • oferty od ręki + 2 oferty kontra (ceny netto) • weryfikacja: 16.11.2026",
      "ceny": "netto",
      "sumy": {},
      "sekcje": [
        {
          "id": "gastronomiczna",
          "nazwa": "Pracownia gastronomiczno-spożywcza",
          "pozycje": [
            {
              "lp": 1,
              "kategoria": "Komputer All-in-One",
              "produkt": "MSI PRO AP242P 14M (Win11 Pro)",
              "parametry": "Intel Core i5-14400, 16 GB DDR5, 512 GB SSD, 23,8\" FHD IPS 100 Hz, Win 11 Pro, klawiatura + mysz bezprzewodowe; wyjścia: HDMI 2.1 out + DisplayPort 1.4 out",
              "ilosc": 1,
              "cena_szt_netto": 4267.48,
              "vat": 0,
              "cena_szt_brutto": 4267.48,
              "wartosc_brutto": 4267.48,
              "sklep": "x-kom.pl",
              "dostepnosc": "Dostępny – u Ciebie pojutrze",
              "dostawa": "Darmowa do salonu, kurier od 17,99 zł",
              "link": "https://www.x-kom.pl/p/1243600-all-in-one-msi-pro-ap242p-14m-i5-14400-16gb-512-win11px.html",
              "uwagi": "MSI deklaruje obsługę 3 ekranów (wbudowany + 2 zewnętrzne przez HDMI-out i DP-out naraz). Cena netto wyliczona z 5 249 zł brutto – procedurę 0% VAT potwierdzić z x-kom. Gwarancja 36 mies. Wersja bez systemu kosztuje 4 150 zł brutto.",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "morele.net – sprzedawca FOXKOMPUTER, dostępny (5 088,16 zł brutto, 30.11.2026)",
                  "cena_netto": 4136.72,
                  "link": "https://www.morele.net/komputer-msi-pro-ap242p-14m-691eu-core-i5-14400-16-gb-512-gb-ssd-windows-11-pro-14148476/"
                },
                {
                  "opis": "sklep-dell.pl – Dell Pro 24 QC24250 (Ultra 7 265, HDMI-out + DP-out), dostępny",
                  "cena_netto": 6424.84,
                  "link": "https://www.sklep-dell.pl/dell-pro-24-all-in-one-qc24250-bto154-qc24250-emea.html"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 4 267,48 zł, oferta Y 4 467,55 zł, oferta Z 6 424,84 zł; kwota do planu 4 267,48 zł.",
              "lokalizacja": "Gabinet 37",
              "przeniesienie": "Dotychczasowy komputer z gabinetu 37 → administrator Maciej Fluder",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "1",
                "nazwa": "Komputer All-in-One MSI PRO AP242P 14M",
                "zmiana": "ten sam produkt"
              }
            },
            {
              "lp": 2,
              "kategoria": "Urządzenie wielofunkcyjne",
              "produkt": "Xerox VersaLink B7130 MFP (B7101V_D)",
              "parametry": "A3 mono, 30 str./min, dupleks, skaner dwustronny DADF 130 ark., 1 kaseta 520 ark., toner startowy",
              "ilosc": 1,
              "cena_szt_netto": 4982.93,
              "vat": 0.23,
              "cena_szt_brutto": 6129.01,
              "wartosc_brutto": 6129.01,
              "sklep": "everprint.pl",
              "dostepnosc": "5+ szt., wysyłka natychmiast",
              "dostawa": "Darmowa",
              "link": "https://everprint.pl/pl/p/Xerox-Versalink-B7130-z-1-podajnikiem-Urzadzenie-wielofunkcyjne-mono-A3/36026",
              "uwagi": "Urządzenie biurkowe – opcjonalnie podstawa z szufladą Xerox 097S04907 (1 475 zł brutto). Instalacja jest warunkiem gwarancji producenta (u części sprzedawców płatna). VAT 23% – nie było w liście 0%. Cena bez zmian 30.11.2026 (everprint.pl).",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "centrumpapieru.pl – dostępność 24h, + 24,60 zł dostawy",
                  "cena_netto": 4982.93,
                  "link": "https://www.centrumpapieru.pl/produkt/21760/urzadzenie-wielofunkcyjne-xerox-versalink-b7130d-a3"
                },
                {
                  "opis": "printmark.pl – wariant z dodatkową kasetą",
                  "cena_netto": 6400.0,
                  "link": "https://printmark.pl/sklep/xerox-versalink-b7130-2"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 6 129,01 zł, oferta Y 6 129,01 zł, oferta Z 7 872,00 zł; kwota do planu 6 129,01 zł.",
              "lokalizacja": "Pokój nauczycielski (sala 16)",
              "przeniesienie": "Canon z pokoju nauczycielskiego → administrator Maciej Fluder",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "2",
                "nazwa": "Urządzenie wielofunkcyjne Xerox VersaLink B7130",
                "zmiana": "ten sam produkt"
              }
            },
            {
              "lp": 3,
              "kategoria": "Wentylator",
              "produkt": "Velano VELWEPR0007 – wentylator przemysłowy podłogowy 61 cm",
              "parametry": "Śmigło 61 cm, 300 W, przepływ 12 000 m³/h, 1300 obr./min, 3 prędkości, wys. 70 cm, na kółkach; 65 dB(A)",
              "ilosc": 2,
              "cena_szt_netto": 365.04,
              "vat": 0.23,
              "cena_szt_brutto": 449.0,
              "wartosc_brutto": 898.0,
              "sklep": "Allegro (Tadek_Sprzedawca)",
              "dostepnosc": "80 szt. dostępnych, dostawa pojutrze",
              "dostawa": "Darmowa",
              "link": "https://allegro.pl/produkt/wentylator-podlogowy-velano-velwepr0007-czarny-bd697b16-68a3-46e7-a04a-9cd77fe62176",
              "uwagi": "Największy i najmocniejszy niski wentylator dostępny od ręki (kupowane 2 szt. w tej pracowni) Cena 449 zł brutto. Przy tej mocy jest głośniejszy (65 dB).",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "Allegro – wentylator podłogowy cyrkulator metalowy, duży (dostawa ok. 89 dni)",
                  "cena_netto": 460.16,
                  "link": "https://allegro.pl/produkt/wentylator-podlogowy-mocny-duzy-cyrkulator-powietrza-wiatrak-przemyslowy-5a8f1114-824c-49eb-9d71-a4ddc8445f5f"
                },
                {
                  "opis": "Allegro – BVN BSMS 600, wentylator osiowy 612 mm, 8000 m³/h",
                  "cena_netto": 910.52,
                  "link": "https://allegro.pl/produkt/wentylator-osiowy-bvn-bsms-600-612-mm-56215fff-6878-4254-8e60-3f73e3e7df0a"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 898,00 zł, oferta Y 1 131,99 zł, oferta Z 2 239,88 zł; kwota do planu 898,00 zł.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "3",
                "nazwa": "Wentylator podłogowy Velano VELWEPR0007",
                "zmiana": "ten sam produkt"
              }
            },
            {
              "lp": 4,
              "kategoria": "Robot planetarny z podgrzewaniem",
              "produkt": "Kenwood Titanium Chef Patissier XL KWL90.124SI",
              "parametry": "1400 W, wbudowana waga, funkcja podgrzewania misy, dwie misy (7 l i 5 l), blender w zestawie",
              "ilosc": 1,
              "cena_szt_netto": 2503.25,
              "vat": 0.23,
              "cena_szt_brutto": 3079.0,
              "wartosc_brutto": 3079.0,
              "sklep": "Media Expert",
              "dostepnosc": "W ofercie Media Expert (30.11.2026); cenę i dostępność potwierdzić na stronie przy zamówieniu",
              "dostawa": "Dostawa małego AGD 19,99 zł (Media Expert) lub odbiór w sklepie we Wrocławiu",
              "link": "https://www.mediaexpert.pl/agd-male/do-kuchni/roboty-kuchenne/robot-planetarny-kenwood-kwl90-124-si-titanium-chef-patissier-xl-2misy-1400w",
              "uwagi": "Wybór szkoły: zakup w Media Expert. Cena 3 079 zł wg Media Expert (30.11.2026); tyle samo w MediaMarkt. Blender jest w zestawie, osobny blender usunięty z listy. Kwota do planu z pisma: 3 599 zł.",
              "data_sprawdzenia": "2026-11-30",
              "weryfikacja": "Pismo z 17.11.2026: oferta X 3 799,00 zł, oferta Y 3 599,00 zł, oferta Z 4 319,00 zł; kwota do planu 3 599,00 zł.",
              "kontroferty": [
                {
                  "opis": "MediaMarkt – ten sam model KWL90.124SI",
                  "cena_netto": 2503.25,
                  "link": "https://mediamarkt.pl/pl/product/_robot-planetarny-kenwood-chef-patissier-xl-kwl90124si-srebrny-1490897.html"
                },
                {
                  "opis": "Media Expert – Kenwood KWL90.594SI (wersja z maszynką do mielenia), 4 199 zł brutto",
                  "cena_netto": 3413.82,
                  "link": "https://www.mediaexpert.pl/agd-male/do-kuchni/roboty-kuchenne/robot-kuchenny-planetarny-kenwood-kwl90-594-si-titanium-chef-patissier-xl-1400w"
                },
                {
                  "opis": "mediaexpert.pl – Kenwood Titanium Chef Patissier XL KWL90.244SI, waga i podgrzewanie, 2 misy, bez blendera kielichowego (oferta X z pisma)",
                  "cena_netto": 3088.62,
                  "link": "https://www.mediaexpert.pl/p/2465264"
                }
              ],
              "wg_pisma": {
                "status": "z_listy",
                "poz": "4",
                "nazwa": "Robot planetarny z podgrzewaniem Kenwood KWL90.124SI",
                "zmiana": "ten sam produkt"
              }
            },
            {
              "lp": 5,
              "kategoria": "Mały robot planetarny",
              "produkt": "Bosch Serie 2 MUMS2EW00 – robot planetarny, 700 W, misa 3,8 l",
              "parametry": "700 W, misa ze stali nierdzewnej 3,8 l, 4 prędkości, ruch planetarny, łagodny start, antypoślizgowe nóżki",
              "ilosc": 2,
              "cena_szt_netto": 389.43,
              "vat": 0.23,
              "cena_szt_brutto": 479.0,
              "wartosc_brutto": 958.0,
              "sklep": "Media Expert",
              "dostepnosc": "W ofercie Media Expert (30.11.2026); cenę i dostępność potwierdzić na stronie przy zamówieniu",
              "dostawa": "Do potwierdzenia w koszyku (Media Expert) lub odbiór w sklepie we Wrocławiu",
              "link": "https://www.mediaexpert.pl/agd-male/do-kuchni/roboty-kuchenne/robot-planetarny-bosch-mums2ew00",
              "uwagi": "Wybór szkoły: 2 szt. z Media Expert zamiast Maestro MR-557. Cena 479 zł za szt. wg Media Expert (30.11.2026).",
              "data_sprawdzenia": "2026-11-30",
              "weryfikacja": "Pismo z 17.11.2026: oferta X 237,00 zł, oferta Y 315,99 zł, oferta Z 319,00 zł; kwota do planu 237,00 zł.",
              "kontroferty": [
                {
                  "opis": "Maestro MR-557, misa 3 l, 1200 W (poprzedni wybór, MediaMarkt, 219 zł brutto)",
                  "cena_netto": 178.05,
                  "link": "https://mediamarkt.pl/pl/product/_mikser-planetarny-maestro-mr-557-czarny-srebrny-172612739.html"
                }
              ],
              "wg_pisma": {
                "status": "z_listy",
                "poz": "6",
                "nazwa": "Mały robot planetarny (Maestro MR-557)",
                "zmiana": "inny model: Bosch MUMS2EW00"
              }
            },
            {
              "lp": 6,
              "kategoria": "Zmywarka",
              "produkt": "Bosch Serie 4 SMS4EVI08E, wolnostojąca 60 cm, inox",
              "parametry": "Zmywarka wolnostojąca 60 cm, seria 4, stal nierdzewna",
              "ilosc": 2,
              "cena_szt_netto": 2031.71,
              "vat": 0.23,
              "cena_szt_brutto": 2499.0,
              "wartosc_brutto": 4998.0,
              "sklep": "Media Expert",
              "dostepnosc": "W ofercie Media Expert (30.11.2026); cenę i dostępność potwierdzić na stronie przy zamówieniu",
              "dostawa": "Do potwierdzenia w koszyku (Media Expert)",
              "link": "https://www.mediaexpert.pl/agd/zmywarki-i-akcesoria/zmywarki/zmywarka-bosch-sms4evi08e",
              "uwagi": "Wybór szkoły: 2 szt. z Media Expert. W zestawieniu liczona cena bez kodu: 2 499 zł za szt. Z kodem ME1311-301126 było 2 199 zł, ale kod ważny tylko do 30.11.2026 – przy zamówieniu sprawdzić aktualny kod (przy 2 199 zł suma 4 398 zł). Pismo planuje 2 zmywarki za 4 855,96 zł.",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Media Expert – Bosch Serie 4 SMS4HVI14E (poprzedni wybór), 1 699 zł z kodem ME0711-071226 do 07.12.2026",
                  "cena_netto": 1381.3,
                  "link": "https://www.mediaexpert.pl/agd/zmywarki-i-akcesoria/zmywarki/zmywarka-bosch-serie-4-sms4hvi14e"
                },
                {
                  "opis": "neonet.pl – Bosch SMS4HVW14E (wersja biała), ostatnie sztuki",
                  "cena_netto": 2031.71,
                  "link": "https://www.neonet.pl/p/1475128-zmywarka-bosch-sms4hvw14e.html"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 3 599,99 zł, oferta Y 4 998,01 zł, oferta Z 6 098,00 zł; kwota do planu 4 855,96 zł.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "7",
                "nazwa": "Zmywarka (Bosch SMS4HVI14E)",
                "zmiana": "inny model: Bosch SMS4EVI08E"
              }
            },
            {
              "lp": 7,
              "kategoria": "Zastawa – porcelana",
              "produkt": "IKEA VARDAGEN talerz, biały, 27 cm",
              "parametry": "Porcelana skaleniowa, klasyczny kształt z rantem; do zmywarki i mikrofali; na 120 osób (z zapasem)",
              "ilosc": 120,
              "cena_szt_netto": 12.19,
              "vat": 0.23,
              "cena_szt_brutto": 14.99,
              "wartosc_brutto": 1798.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vardagen-talerz-bialy-20636547/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Lubiana Kaszub/Hel 26,5 cm (Bokono) – poprzedni wybór z pisma",
                  "cena_netto": 17.07,
                  "link": "https://bokono.pl/pl/c/Lubiana-Kaszub-Hel/1431"
                }
              ],
              "uwagi": "Nr art. 206.365.47. Talerze VARDAGEN można też kupić w serwisach 18 szt. (199 zł, po 6 talerzy płytkich, głębokich i deserowych): 17 serwisów = 3 383 zł zamiast 4 297 zł za trzy pozycje na sztuki; skład serwisu potwierdzić z IKEA.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "8",
                "nazwa": "Talerz obiadowy płytki (Lubiana Kaszub/Hel 26,5 cm)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 8,
              "kategoria": "Zastawa – porcelana",
              "produkt": "IKEA VARDAGEN talerz głęboki, biały, 25 cm",
              "parametry": "Porcelana skaleniowa, klasyczny rant, 0,3 l; na 120 osób (z zapasem)",
              "ilosc": 120,
              "cena_szt_netto": 12.19,
              "vat": 0.23,
              "cena_szt_brutto": 14.99,
              "wartosc_brutto": 1798.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vardagen-talerz-gleboki-bialy-60636550/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Lubiana Kaszub/Hel 22,5 cm (Bokono) – poprzedni wybór, cena z 30.11.2026",
                  "cena_netto": 11.3,
                  "link": "https://bokono.pl/Talerz-gleboki-Kaszub-Hel-Lubiana-22-5-cm/2132"
                }
              ],
              "uwagi": "Nr art. 606.365.50.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "9",
                "nazwa": "Talerz obiadowy głęboki (Lubiana Kaszub/Hel 22,5 cm)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 9,
              "kategoria": "Zastawa – porcelana",
              "produkt": "IKEA VARDAGEN talerzyk deserowy, biały, 22 cm",
              "parametry": "Porcelana skaleniowa, klasyczny rant; na 120 osób (z zapasem)",
              "ilosc": 120,
              "cena_szt_netto": 10.56,
              "vat": 0.23,
              "cena_szt_brutto": 12.99,
              "wartosc_brutto": 1558.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vardagen-talerzyk-bialy-80636554/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Lubiana Kaszub/Hel 19 cm (Bokono) – poprzedni wybór",
                  "cena_netto": 8.86,
                  "link": "https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Talerz-Deserowy-Plytki-1-Szt.-Porcelanowy-19-cm-Bialy/2136"
                }
              ],
              "uwagi": "Nr art. 806.365.54.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "10",
                "nazwa": "Talerz deserowy (Lubiana Kaszub/Hel 19 cm)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 10,
              "kategoria": "Zastawa – porcelana",
              "produkt": "IKEA 365+ miska, zaokrąglone boki, biała, 13 cm",
              "parametry": "Porcelana skaleniowa, 0,4 l; mała miska obiadowa zamiast bulionówki ze spodkiem; na 120 osób (z zapasem)",
              "ilosc": 120,
              "cena_szt_netto": 4.87,
              "vat": 0.23,
              "cena_szt_brutto": 5.99,
              "wartosc_brutto": 718.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-miska-zaokraglone-boki-bialy-50258950/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Lubiana Kaszub/Hel salaterka 16 cm, 300 ml (Bokono)",
                  "cena_netto": 8.93,
                  "link": "https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Salaterka-Na-Przekaski-Biala-Miska-Porcelana-16-cm/2177"
                }
              ],
              "uwagi": "Nr art. 502.589.50.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "11",
                "nazwa": "Bulionówka 300 ml (Lubiana Kaszub/Hel)",
                "zmiana": "zamiast bulionówki: miska obiadowa IKEA"
              }
            },
            {
              "lp": 11,
              "kategoria": "Zastawa – porcelana",
              "produkt": "IKEA VÄRDERA filiżanka ze spodkiem do kawy, biała, 20 cl",
              "parametry": "Porcelana skaleniowa, 200 ml, spodek 15 cm w komplecie; na 120 osób (z zapasem)",
              "ilosc": 120,
              "cena_szt_netto": 14.63,
              "vat": 0.23,
              "cena_szt_brutto": 17.99,
              "wartosc_brutto": 2158.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vaerdera-filizanka-ze-spodkiem-do-kawy-bialy-60277463/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Lubiana Kaszub/Hel filiżanka 200 ml + spodek 15 cm (Bokono, Casa Mia) – poprzedni wybór",
                  "cena_netto": 16.31,
                  "link": "https://bokono.pl/pl/p/LUBIANA-KASZUBHEL-Filizanka-Do-Kawy-Herbaty-Porcelana-Biala-Ceramika-200ml/2163"
                }
              ],
              "uwagi": "Nr art. 602.774.63. Zastępuje filiżankę i spodek Lubiana (11,82 + 8,24 zł).",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "13, 14",
                "nazwa": "Filiżanka 200 ml i spodek 15 cm (Lubiana Kaszub/Hel)",
                "zmiana": "inny producent: IKEA, spodek w komplecie"
              }
            },
            {
              "lp": 12,
              "kategoria": "Zastawa – szkło",
              "produkt": "IKEA 365+ szklanka, szkło bezbarwne, 30 cl – opak. 6 szt.",
              "parametry": "Szkło hartowane, 300 ml, do zmywarki; 20 opak. = 120 szt. (na 120 osób)",
              "ilosc": 20,
              "cena_szt_netto": 20.32,
              "vat": 0.23,
              "cena_szt_brutto": 24.99,
              "wartosc_brutto": 499.8,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-szklanka-szklo-bezbarwne-70278358/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Krosno Basic long drink 300 ml, komplet 6 szt. – poprzedni wybór",
                  "cena_netto": 20.24,
                  "link": "https://krosno.com/products/szklanki-long-drink-basic-300ml"
                }
              ],
              "uwagi": "Nr art. 702.783.58.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "15",
                "nazwa": "Szklanka 300 ml (Krosno Basic)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 13,
              "kategoria": "Zastawa – sztućce",
              "produkt": "IKEA MARTORP komplet sztućców, 30 szt., stal nierdzewna",
              "parametry": "Po 6 szt.: łyżka, widelec, nóż, łyżeczka, widelec do ciast; 20 kompletów = po 120 szt. każdego rodzaju (na 120 osób)",
              "ilosc": 20,
              "cena_szt_netto": 104.88,
              "vat": 0.23,
              "cena_szt_brutto": 129.0,
              "wartosc_brutto": 2580.0,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Sztućce Luca 18/10, 5 rodzajów × 9 op. po 12 szt. (Prime Gastro) – poprzedni wybór, ceny z 30.11.2026",
                  "cena_netto": 312.72,
                  "link": "https://primegastro.pl/products/12-sztuk-lyzka-stolowa-luca-20-8-cm"
                }
              ],
              "uwagi": "Nr art. 301.675.07. Zastępuje 5 pozycji sztućców Luca z Prime Gastro (7 438,05 zł wg pisma).",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "16–20",
                "nazwa": "Sztućce Luca: łyżka, widelec, nóż, łyżeczka, widelczyk deserowy",
                "zmiana": "inny producent: komplety IKEA MARTORP"
              }
            },
            {
              "lp": 14,
              "kategoria": "Szafa ze stali nierdzewnej",
              "produkt": "Szafka ze stali nierdzewnej, 1800 × 900 × 400 mm (kod 946009)",
              "parametry": "Stal nierdzewna, drzwi skrzydłowe wzmocnione, zamek cylindryczny z kluczem, półki regulowane co 18 mm (nośność 35 kg, głęb. 350 mm), cokół; do montażu",
              "ilosc": 6,
              "cena_szt_netto": 1207.0,
              "vat": 0.23,
              "cena_szt_brutto": 1484.61,
              "wartosc_brutto": 8907.66,
              "sklep": "B2B Partner (b2b-partner.pl)",
              "dostepnosc": "W magazynie 62 szt., dostawa do 03.12.2026",
              "dostawa": "Wg koszyka B2B Partner",
              "link": "https://www.b2b-partner.pl/szafka-ze-stali-nierdzewnej-1800-x-900-x-400-mm/",
              "uwagi": "Zamiast szafy metalowej Umstahl M 2OLA 1000 (lakierowanej). Stal nierdzewna łatwiej utrzymać w czystości w pracowni gastronomicznej.",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Umstahl – szafa metalowa aktowa M 2OLA 1000 MAG (poprzedni wybór z pisma)",
                  "cena_netto": 1288.0,
                  "link": "https://umstahl.pl/szafa-metalowa-aktowa-m-2ola-1000-24h,id476.html"
                }
              ],
              "weryfikacja": "Dotyczy szafy Umstahl z pisma: Pismo z 17.11.2026: oferta X 9 505,44 zł, oferta Y 10 332,00 zł, oferta Z 11 512,80 zł; kwota do planu 9 505,44 zł.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "21",
                "nazwa": "Szafa metalowa (Umstahl M 2OLA 1000 MAG)",
                "zmiana": "inny produkt: szafka ze stali nierdzewnej"
              }
            },
            {
              "lp": 15,
              "kategoria": "Podgrzewacz (bemar na pastę)",
              "produkt": "Technica – podgrzewacz gastronomiczny na pastę/paliwo GN 1/1 9 l – zestaw 2 szt.",
              "parametry": "Stal nierdzewna, 605 × 370 × 240 mm; w zestawie 2 pojemniki GN 1/1 65 mm, 2 pokrywy, 4 pojemniki na pastę; 2 zestawy = 4 szt.",
              "ilosc": 2,
              "cena_szt_netto": 213.98,
              "vat": 0.23,
              "cena_szt_brutto": 263.2,
              "wartosc_brutto": 526.39,
              "sklep": "Allegro (Technica – oficjalny sklep)",
              "dostepnosc": "309 szt. dostępnych, dostawa pojutrze",
              "dostawa": "Darmowa",
              "link": "https://allegro.pl/oferta/podgrzewacz-gastronomiczny-na-paste-paliwo-zestaw-2szt-gn-1-1-9l-technica-17464321523",
              "uwagi": "Cena 263,19 zł brutto za zestaw 2 szt. Pasta paliwowa kupowana osobno (np. Hendi 194357, 6 × 200 g, ok. 25 zł).",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "Allegro – 2 × pojedynczy podgrzewacz Technica GN 1/1 9 l (cena za 2 szt.)",
                  "cena_netto": 218.57,
                  "link": "https://allegro.pl/produkt/podgrzewacz-gastronomiczny-technica-9-l-srebrny-model-silver-line-685ad1fd-c705-4bd2-9443-de391b377c9a"
                },
                {
                  "opis": "Allegro – 2 × Hendi podgrzewacz na pastę GN 1/1 9 l (cena za 2 szt.)",
                  "cena_netto": 403.5,
                  "link": "https://allegro.pl/listing?string=hendi%20podgrzewacz%20na%20past%C4%99%20GN%201%2F1"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 526,39 zł, oferta Y 537,68 zł, oferta Z 992,61 zł; kwota do planu 526,39 zł.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "22",
                "nazwa": "Podgrzewacz gastronomiczny Technica GN 1/1",
                "zmiana": "ten sam produkt"
              }
            },
            {
              "lp": 16,
              "kategoria": "Patera na ciasto",
              "produkt": "IKEA ARV BRÖLLOP patera z pokrywą, szkło bezbarwne, 29 cm",
              "parametry": "Patera na nóżce ze szklaną pokrywą (klosz) – wg pisma 4 szt.",
              "ilosc": 4,
              "cena_szt_netto": 48.77,
              "vat": 0.23,
              "cena_szt_brutto": 59.99,
              "wartosc_brutto": 239.96,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/arv-broellop-patera-z-pokrywka-szklo-bezbarwne-40125550/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Patera Rita Lubiana 30 cm (Bokono) – poprzedni wybór",
                  "cena_netto": 21.13,
                  "link": "https://bokono.pl/pl/p/Patera-Rita-Lubiana-30-cm/8891"
                }
              ],
              "uwagi": "Nr art. 401.255.50. Zamiast 4 pater Rita Lubiana (Bokono).",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "23",
                "nazwa": "Patera na ciasto (Rita Lubiana 30 cm)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 17,
              "kategoria": "Łopatka do ciasta",
              "produkt": "IKEA DRAGON łopatka do ciasta, stal nierdzewna, 25 cm",
              "parametry": "Stal nierdzewna – wg pisma 4 szt.",
              "ilosc": 4,
              "cena_szt_netto": 16.25,
              "vat": 0.23,
              "cena_szt_brutto": 19.99,
              "wartosc_brutto": 79.96,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/dragon-lopatka-do-ciasta-stal-nierdz-70235627/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [
                {
                  "opis": "Łopatka do tortu THSL 250 mm (Prime Gastro) – poprzedni wybór",
                  "cena_netto": 66.15,
                  "link": "https://primegastro.pl/products/serwer-do-ciasta-spiczasty-wzor"
                }
              ],
              "uwagi": "Nr art. 702.356.27. Zamiast łopatek THSL z Prime Gastro.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "24",
                "nazwa": "Łopatka do tortu (THSL 250 mm)",
                "zmiana": "inny producent: IKEA"
              }
            },
            {
              "lp": 18,
              "kategoria": "Półmisek",
              "produkt": "IKEA 365+ półmisek, biały, 36 × 20 cm",
              "parametry": "Porcelana skaleniowa; do wykładania potraw",
              "ilosc": 2,
              "cena_szt_netto": 24.38,
              "vat": 0.23,
              "cena_szt_brutto": 29.99,
              "wartosc_brutto": 59.98,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-polmisek-bialy-00607367/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 006.073.67. Seria VARDAGEN nie ma półmisków.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 19,
              "kategoria": "Półmisek",
              "produkt": "IKEA 365+ półmisek, biały, 27 × 15 cm",
              "parametry": "Porcelana skaleniowa; do wykładania potraw",
              "ilosc": 2,
              "cena_szt_netto": 16.25,
              "vat": 0.23,
              "cena_szt_brutto": 19.99,
              "wartosc_brutto": 39.98,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-polmisek-bialy-70607364/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 706.073.64.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 20,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA VÄRDERA filiżanka ze spodkiem do kawy, biała, 20 cl",
              "parametry": "Zastawa kawowa na 24 osoby; porcelana skaleniowa",
              "ilosc": 24,
              "cena_szt_netto": 14.63,
              "vat": 0.23,
              "cena_szt_brutto": 17.99,
              "wartosc_brutto": 431.76,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vaerdera-filizanka-ze-spodkiem-do-kawy-bialy-60277463/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 602.774.63.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "13",
                "nazwa": "Filiżanka 200 ml ze spodkiem",
                "zmiana": "ta sama rzecz, dodatkowe sztuki do zastawy kawowej"
              }
            },
            {
              "lp": 21,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA VÄRDERA kubek, biały, 30 cl",
              "parametry": "Większa filiżanka na kawę z mlekiem; porcelana skaleniowa",
              "ilosc": 24,
              "cena_szt_netto": 8.12,
              "vat": 0.23,
              "cena_szt_brutto": 9.99,
              "wartosc_brutto": 239.76,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vaerdera-kubek-bialy-10277366/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 102.773.66. Ta sama seria co filiżanki VÄRDERA; bez spodka.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 22,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA 365+ filiżanka ze spodkiem do espresso, biała, 6 cl",
              "parametry": "Porcelana skaleniowa",
              "ilosc": 24,
              "cena_szt_netto": 8.12,
              "vat": 0.23,
              "cena_szt_brutto": 9.99,
              "wartosc_brutto": 239.76,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-filizanka-ze-spodkiem-do-espresso-bialy-10283409/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 102.834.09.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 23,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA VARDAGEN talerzyk do ciasta, biały, 22 cm",
              "parametry": "Porcelana skaleniowa, klasyczny rant",
              "ilosc": 24,
              "cena_szt_netto": 10.56,
              "vat": 0.23,
              "cena_szt_brutto": 12.99,
              "wartosc_brutto": 311.76,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/vardagen-talerzyk-bialy-80636554/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 806.365.54.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "10",
                "nazwa": "Talerz deserowy",
                "zmiana": "ta sama rzecz, dodatkowe sztuki do zastawy kawowej"
              }
            },
            {
              "lp": 24,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA DRAGON widelec do sałatek/deserów, stal nierdzewna, 16 cm – opak. 6 szt.",
              "parametry": "4 opak. = 24 widelczyki do ciasta",
              "ilosc": 4,
              "cena_szt_netto": 16.25,
              "vat": 0.23,
              "cena_szt_brutto": 19.99,
              "wartosc_brutto": 79.96,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/dragon-widelec-do-salatek-deserow-stal-nierdz-30090382/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 300.903.82.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "20",
                "nazwa": "Widelczyk deserowy",
                "zmiana": "ta sama rzecz, dodatkowe sztuki do zastawy kawowej"
              }
            },
            {
              "lp": 25,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA LYSRÄKA czajniczek, biały, 0,8 l",
              "parametry": "Kamionka; sitko zatrzymuje liście herbaty w czajniczku",
              "ilosc": 8,
              "cena_szt_netto": 40.64,
              "vat": 0.23,
              "cena_szt_brutto": 49.99,
              "wartosc_brutto": 399.92,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/lysraeka-czajniczek-bialy-50621912/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 506.219.12. Zmywać ręcznie. Zastępuje szklany SKÄLRYTA.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 26,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA UNDERLÄTTA termos, czarny, 1,2 l",
              "parametry": "Na gorącą wodę / kawę / herbatę",
              "ilosc": 8,
              "cena_szt_netto": 81.29,
              "vat": 0.23,
              "cena_szt_brutto": 99.99,
              "wartosc_brutto": 799.92,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/underlaetta-termos-czarny-30360232/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 303.602.32. Zmywać ręcznie.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 27,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA 365+ dzbanek z pokrywką, szkło bezbarwne/korek, 1,5 l",
              "parametry": "Na wodę / soki; pokrywka z korka",
              "ilosc": 8,
              "cena_szt_netto": 20.32,
              "vat": 0.23,
              "cena_szt_brutto": 24.99,
              "wartosc_brutto": 199.92,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/ikea-365-dzbanek-z-pokrywka-szklo-bezbarwne-korek-50279721/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 502.797.21. Szkło można myć w zmywarce, pokrywkę ręcznie.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 28,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA MÅTTLIG dzbanek do spieniania mleka, stal nierdzewna, 0,5 l",
              "parametry": "Na mleko do kawy",
              "ilosc": 2,
              "cena_szt_netto": 24.38,
              "vat": 0.23,
              "cena_szt_brutto": 29.99,
              "wartosc_brutto": 59.98,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/mattlig-dzbanek-do-spieniania-mleka-stal-nierdz-50149843/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 501.498.43. Można myć w zmywarce.",
              "wg_pisma": {
                "status": "spoza_listy"
              }
            },
            {
              "lp": 29,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA ARV BRÖLLOP patera z pokrywą, szkło bezbarwne, 29 cm",
              "parametry": "Dodatkowe 4 patery do zastawy kawowej",
              "ilosc": 4,
              "cena_szt_netto": 48.77,
              "vat": 0.23,
              "cena_szt_brutto": 59.99,
              "wartosc_brutto": 239.96,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/arv-broellop-patera-z-pokrywka-szklo-bezbarwne-40125550/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 401.255.50. Zamiast 4 pater Rita Lubiana (Bokono).",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "23",
                "nazwa": "Patera na ciasto",
                "zmiana": "ta sama rzecz, dodatkowe sztuki do zastawy kawowej"
              }
            },
            {
              "lp": 30,
              "kategoria": "Zastawa kawowa (na 24 osoby)",
              "produkt": "IKEA DRAGON łopatka do ciasta, stal nierdzewna, 25 cm",
              "parametry": "Dodatkowe 4 łopatki do zastawy kawowej",
              "ilosc": 4,
              "cena_szt_netto": 16.25,
              "vat": 0.23,
              "cena_szt_brutto": 19.99,
              "wartosc_brutto": 79.96,
              "sklep": "IKEA Wrocław (IKEA dla Firm)",
              "dostepnosc": "W sprzedaży, na stanie (ikea.com/pl, 30.11.2026); ilości potwierdzić w IKEA Wrocław",
              "dostawa": "Jedno zamówienie IKEA dla Firm z dostawą do szkoły",
              "link": "https://www.ikea.com/pl/pl/p/dragon-lopatka-do-ciasta-stal-nierdz-70235627/",
              "data_sprawdzenia": "2026-11-30",
              "kontroferty": [],
              "uwagi": "Nr art. 702.356.27. Zamiast łopatek THSL z Prime Gastro.",
              "wg_pisma": {
                "status": "z_listy",
                "poz": "24",
                "nazwa": "Łopatka do ciasta",
                "zmiana": "ta sama rzecz, dodatkowe sztuki do zastawy kawowej"
              }
            }
          ],
          "kwota_pisma": 47194.49,
          "kwota_pisma_opis": "Kwota z pisma z 17.11.2026 na wyposażenie pracowni gastronomiczno-spożywczej",
          "kwota_pisma_uwagi": "Zastawa do pracowni na 120 osób (z zapasem) i osobna zastawa kawowa na 24 osoby (filiżanki, kubki, espresso, talerzyki i widelczyki do ciasta, 4 patery i 4 łopatki ponad 4+4 z pisma, czajniczki LYSRÄKA, termosy, dzbanki, dzbanki na mleko), wszystko z IKEA; roboty i zmywarki z Media Expert; szafy nierdzewne; ceny z 30.11.2026.",
          "pismo_pominiete": [
            {
              "poz": "5",
              "nazwa": "Blender kielichowy do robota (Kenwood KAH359GL)",
              "powod": "Nie kupujemy osobno: blender jest w zestawie z robotem Kenwood KWL90.124SI."
            },
            {
              "poz": "12",
              "nazwa": "Spodek 16 cm do bulionówki (Lubiana Kaszub/Hel)",
              "powod": "Nie kupujemy: zamiast bulionówki ze spodkiem jest miska obiadowa."
            }
          ]
        },
        {
          "id": "fryzjerska",
          "nazwa": "Pracownia fryzjerska",
          "pozycje": [
            {
              "lp": 1,
              "kategoria": "Komputer All-in-One",
              "produkt": "MSI PRO AP242P 14M (Win11 Pro)",
              "parametry": "Intel Core i5-14400, 16 GB DDR5, 512 GB SSD, 23,8\" FHD IPS 100 Hz, Win 11 Pro, klawiatura + mysz bezprzewodowe; wyjścia: HDMI 2.1 out + DisplayPort 1.4 out",
              "ilosc": 1,
              "cena_szt_netto": 4267.48,
              "vat": 0,
              "cena_szt_brutto": 4267.48,
              "wartosc_brutto": 4267.48,
              "sklep": "x-kom.pl",
              "dostepnosc": "Dostępny – u Ciebie pojutrze",
              "dostawa": "Darmowa do salonu, kurier od 17,99 zł",
              "link": "https://www.x-kom.pl/p/1243600-all-in-one-msi-pro-ap242p-14m-i5-14400-16gb-512-win11px.html",
              "uwagi": "MSI deklaruje obsługę 3 ekranów (wbudowany + 2 zewnętrzne przez HDMI-out i DP-out naraz). Cena netto wyliczona z 5 249 zł brutto – procedurę 0% VAT potwierdzić z x-kom. Gwarancja 36 mies. Wersja bez systemu kosztuje 4 150 zł brutto.",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "morele.net – sprzedawca FOXKOMPUTER, dostępny (5 495,09 zł brutto)",
                  "cena_netto": 4467.55,
                  "link": "https://www.morele.net/komputer-msi-pro-ap242p-14m-691eu-core-i5-14400-16-gb-512-gb-ssd-windows-11-pro-14148476/"
                },
                {
                  "opis": "sklep-dell.pl – Dell Pro 24 QC24250 (Ultra 7 265, HDMI-out + DP-out), dostępny",
                  "cena_netto": 6424.84,
                  "link": "https://www.sklep-dell.pl/dell-pro-24-all-in-one-qc24250-bto154-qc24250-emea.html"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 4 267,48 zł, oferta Y 4 467,55 zł, oferta Z 6 424,84 zł; kwota do planu 4 267,48 zł.",
              "lokalizacja": "Sala 41"
            },
            {
              "lp": 2,
              "kategoria": "Szafa",
              "produkt": "Szafa do przechowywania wyposażenia",
              "parametry": "Pozycja budżetowa z pisma: 7 245,00 zł za 1 szt.",
              "ilosc": 1,
              "cena_szt_netto": 5890.24,
              "vat": 0.23,
              "cena_szt_brutto": 7245.0,
              "wartosc_brutto": 7245.0,
              "sklep": "Do ustalenia",
              "dostepnosc": null,
              "dostawa": null,
              "link": null,
              "uwagi": "Pozycja budżetowa z pisma, bez wybranego produktu: sklep i model do ustalenia.",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 7 245,00 zł, oferta Y 8 000,00 zł, oferta Z 7 413,82 zł; kwota do planu 7 245,00 zł."
            },
            {
              "lp": 3,
              "kategoria": "Urządzenie wielofunkcyjne A4",
              "produkt": "Epson EcoTank L6570 (kolor, dolewane tusze)",
              "parametry": "A4 kolor, automatyczny druk dwustronny, ADF 50 ark. z dwustronnym skanowaniem, Wi-Fi, LAN, faks",
              "ilosc": 1,
              "cena_szt_netto": 3918.55,
              "vat": 0.23,
              "cena_szt_brutto": 4819.82,
              "wartosc_brutto": 4819.82,
              "sklep": "wmkomputer.pl",
              "dostepnosc": "Dostępne, realizacja 24h",
              "dostawa": "Do potwierdzenia w koszyku",
              "link": "https://www.wmkomputer.pl/epson-ecotank-l6570-urzadzenie-wielofunkcyjne-kolor-a4.html",
              "uwagi": "Kwota do planu 4 819,82 zł jest wyższa od oferty X (3 570 zł) o 1 249,82 zł, jako rezerwa w piśmie. Tańszy Epson L6550 (3 225 zł brutto) – do sprawdzenia, czy też ma dwustronne skanowanie z ADF. VAT 23% – jeśli szkoła kupuje drukarki z 0%, cena spadnie.",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "Media Expert – ten sam model, dostawa jutro",
                  "cena_netto": 3413.82,
                  "link": "https://www.mediaexpert.pl/komputery-i-tablety/drukarki-i-urzadzenia-biurowe/urzadzenia-wielofunkcyjne/urzadzenie-wielofunkcyjne-epson-ecotank-l6570"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 3 570,00 zł, oferta Y 4 199,00 zł, oferta Z 5 700,00 zł; kwota do planu 4 819,82 zł.",
              "lokalizacja": "Gabinet 13 (Marzena Filusz)"
            },
            {
              "lp": 4,
              "kategoria": "Wentylator",
              "produkt": "Velano VELWEPR0007 – wentylator przemysłowy podłogowy 61 cm",
              "parametry": "Śmigło 61 cm, 300 W, przepływ 12 000 m³/h, 1300 obr./min, 3 prędkości, wys. 70 cm, na kółkach; 65 dB(A)",
              "ilosc": 2,
              "cena_szt_netto": 365.04,
              "vat": 0.23,
              "cena_szt_brutto": 449.0,
              "wartosc_brutto": 897.99,
              "sklep": "Allegro (Tadek_Sprzedawca)",
              "dostepnosc": "80 szt. dostępnych, dostawa pojutrze",
              "dostawa": "Darmowa",
              "link": "https://allegro.pl/produkt/wentylator-podlogowy-velano-velwepr0007-czarny-bd697b16-68a3-46e7-a04a-9cd77fe62176",
              "uwagi": "Największy i najmocniejszy niski wentylator dostępny od ręki (kupowane 2 szt. w tej pracowni) Cena 449 zł brutto. Przy tej mocy jest głośniejszy (65 dB).",
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [
                {
                  "opis": "Allegro – wentylator podłogowy cyrkulator metalowy, duży (dostawa ok. 89 dni)",
                  "cena_netto": 460.16,
                  "link": "https://allegro.pl/produkt/wentylator-podlogowy-mocny-duzy-cyrkulator-powietrza-wiatrak-przemyslowy-5a8f1114-824c-49eb-9d71-a4ddc8445f5f"
                },
                {
                  "opis": "Allegro – BVN BSMS 600, wentylator osiowy 612 mm, 8000 m³/h",
                  "cena_netto": 910.52,
                  "link": "https://allegro.pl/produkt/wentylator-osiowy-bvn-bsms-600-612-mm-56215fff-6878-4254-8e60-3f73e3e7df0a"
                }
              ],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 897,99 zł, oferta Y 1 131,99 zł, oferta Z 2 239,88 zł; kwota do planu 897,99 zł."
            },
            {
              "lp": 5,
              "kategoria": "Pomocnik fryzjerski",
              "produkt": "Pomocnik fryzjerski drewniany",
              "parametry": "Cena 1000 zł brutto/szt. – podana przez szkołę",
              "ilosc": 4,
              "cena_szt_netto": 813.01,
              "vat": 0.23,
              "cena_szt_brutto": 1000.0,
              "wartosc_brutto": 4000.0,
              "sklep": "Do ustalenia",
              "dostepnosc": null,
              "dostawa": null,
              "link": null,
              "uwagi": null,
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 4 000,00 zł, oferta Y 5 276,84 zł, oferta Z 6 172,00 zł; kwota do planu 4 000,00 zł."
            },
            {
              "lp": 6,
              "kategoria": "Suszarka do włosów",
              "produkt": "Suszarka do włosów",
              "parametry": "Cena 500 zł brutto/szt. – podana przez szkołę",
              "ilosc": 6,
              "cena_szt_netto": 406.5,
              "vat": 0.23,
              "cena_szt_brutto": 500.0,
              "wartosc_brutto": 3000.0,
              "sklep": "Do ustalenia",
              "dostepnosc": null,
              "dostawa": null,
              "link": null,
              "uwagi": null,
              "data_sprawdzenia": "2026-11-27",
              "kontroferty": [],
              "weryfikacja": "Pismo z 17.11.2026: oferta X 3 000,00 zł, oferta Y 3 460,20 zł, oferta Z 3 954,00 zł; kwota do planu 3 000,00 zł."
            }
          ]
        }
      ]
    },
    {
      "id": "kaleta",
      "nazwa": "Zakupy listopad 2026 / pismo p. Kaleta",
      "opis": "Pismo dyrektora Kalety z 15.11.2026: 5 monitorów interaktywnych, już kupionych. Lokalizacje: sala 2, sala 18, sala 29, sala 41 (na ścianę, nie na kółkach), sala 09.",
      "ceny": "brak",
      "sumy": {},
      "pozycje": [
        {
          "lp": 1,
          "kategoria": "Monitor interaktywny",
          "produkt": "Monitor interaktywny 75″ (zakup wg pisma p. Kalety)",
          "parametry": "Kupiony wg pisma dyrektora Kalety z 15.11.2026; do dostarczenia i zamontowania",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "kupione": true,
          "lokalizacja": "Sala 2",
          "sklep": "Wg pisma dyrektora Kalety",
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Monitor na statywie (stojaku).",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 2,
          "kategoria": "Monitor interaktywny",
          "produkt": "Monitor interaktywny 75″ (zakup wg pisma p. Kalety)",
          "parametry": "Kupiony wg pisma dyrektora Kalety z 15.11.2026; do dostarczenia i zamontowania",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "kupione": true,
          "lokalizacja": "Sala 18",
          "sklep": "Wg pisma dyrektora Kalety",
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Monitor na statywie (stojaku).",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 3,
          "kategoria": "Monitor interaktywny",
          "produkt": "Monitor interaktywny 75″ (zakup wg pisma p. Kalety)",
          "parametry": "Kupiony wg pisma dyrektora Kalety z 15.11.2026; do dostarczenia i zamontowania",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "kupione": true,
          "lokalizacja": "Sala 29",
          "sklep": "Wg pisma dyrektora Kalety",
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Monitor na statywie (stojaku).",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 4,
          "kategoria": "Monitor interaktywny",
          "produkt": "Monitor interaktywny 75″ (zakup wg pisma p. Kalety)",
          "parametry": "Kupiony wg pisma dyrektora Kalety z 15.11.2026; do dostarczenia i zamontowania",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "kupione": true,
          "lokalizacja": "Sala 41: na ścianę, nie na kółkach!",
          "sklep": "Wg pisma dyrektora Kalety",
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Montaż na ścianie, nie na kółkach (uchwyt ścienny).",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 5,
          "kategoria": "Monitor interaktywny",
          "produkt": "Monitor interaktywny 75″ (zakup wg pisma p. Kalety)",
          "parametry": "Kupiony wg pisma dyrektora Kalety z 15.11.2026; do dostarczenia i zamontowania",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "kupione": true,
          "lokalizacja": "Sala 09",
          "sklep": "Wg pisma dyrektora Kalety",
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Monitor na statywie (stojaku).",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        }
      ]
    },
    {
      "id": "przeniesienia",
      "nazwa": "Sprzęt do przeniesienia",
      "opis": "Sprzęt, który już jest w szkole i zmienia miejsce po zakupach: drukarki i komputer. Bez kosztów zakupu.",
      "ceny": "brak",
      "sumy": {},
      "pozycje": [
        {
          "lp": 1,
          "kategoria": "Drukarka (do przeniesienia)",
          "produkt": "Drukarka Xerox 7845",
          "parametry": null,
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "przenoszone": true,
          "lokalizacja": "Gabinet 25 (Arek Mocarski)",
          "przeniesienie": "Z pokoju nauczycielskiego (sala 16)",
          "sklep": null,
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Zwalnia miejsce dla bizhuba C450i w pokoju nauczycielskim.",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 2,
          "kategoria": "Komputer (do przeniesienia)",
          "produkt": "Komputer z gabinetu 37",
          "parametry": null,
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "przenoszone": true,
          "lokalizacja": "Administrator Maciej Fluder",
          "przeniesienie": "Z gabinetu 37",
          "sklep": null,
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Zwalnia miejsce dla nowego MSI PRO AP242P w gabinecie 37.",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 3,
          "kategoria": "Drukarka (do przeniesienia)",
          "produkt": "Drukarka Canon",
          "parametry": null,
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "przenoszone": true,
          "lokalizacja": "Administrator Maciej Fluder",
          "przeniesienie": "Z pokoju nauczycielskiego (sala 16)",
          "sklep": null,
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": "Zwalnia miejsce dla Xerox VersaLink B7130 w pokoju nauczycielskim.",
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 4,
          "kategoria": "Drukarka (do przeniesienia)",
          "produkt": "Drukarka Xerox 3345",
          "parametry": null,
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "przenoszone": true,
          "lokalizacja": "Gabinet 04: psycholog i pedagog (Sylwia Bokuniewicz, Aleksandra Aszkiełowicz)",
          "przeniesienie": "Z sali 37",
          "sklep": null,
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": null,
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        },
        {
          "lp": 5,
          "kategoria": "Drukarka (do przeniesienia)",
          "produkt": "Drukarka Xerox 3345",
          "parametry": null,
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": null,
          "wartosc_brutto": null,
          "przenoszone": true,
          "lokalizacja": "Pedagog specjalny i asystent (Maria Kaszak, Iryna Kashtalian)",
          "przeniesienie": "Z sekretariatu",
          "sklep": null,
          "dostepnosc": null,
          "dostawa": null,
          "link": null,
          "uwagi": null,
          "data_sprawdzenia": null,
          "weryfikacja": null,
          "kontroferty": []
        }
      ]
    },
    {
      "id": "pokoj16",
      "nazwa": "Pokój nauczycielski (sala 16): komputer",
      "opis": "Mały komputer do pokoju nauczycielskiego: 2 wyjścia obrazu (HDMI i DisplayPort), Windows 11 Pro, 16 lub 24 GB RAM, poleasingowy.",
      "ceny": "brutto",
      "sumy": {},
      "pozycje": [
        {
          "lp": 1,
          "kategoria": "Komputer mini (poleasingowy)",
          "produkt": "Lenovo ThinkCentre M920q Tiny, i5-8500T, 16 GB RAM, 256 GB SSD, Windows 11 Pro (odnowiony)",
          "parametry": "Mały komputer do pokoju nauczycielskiego: 2 wyjścia obrazu (HDMI + DisplayPort), Windows 11 Pro (nie Home), 16 GB RAM, sprzęt poleasingowy/odnowiony",
          "ilosc": 1,
          "cena_szt_netto": null,
          "vat": null,
          "cena_szt_brutto": 827.11,
          "wartosc_brutto": 827.11,
          "lokalizacja": "Pokój nauczycielski (sala 16)",
          "sklep": "refurbed.pl",
          "dostepnosc": "Do potwierdzenia",
          "dostawa": "Do potwierdzenia",
          "link": "https://refurbed.pl/p/lenovo-thinkcentre-m920q-tiny",
          "uwagi": "Wymagania szkoły: koniecznie Windows 11 Pro (nie Home), złącza HDMI i DisplayPort, 16 lub 24 GB RAM, sprzęt poleasingowy. Z wyników wyszukiwarki tylko ta oferta wprost podaje Windows 11 Pro i 16 GB; w tytule oferty jest 1× DisplayPort, a HDMI tylko w specyfikacji, więc przed zakupem sprawdzić porty (HDMI + DisplayPort) i licencję Pro. Ofert z 24 GB nie znalazłem. Cena z wyszukiwarki, do potwierdzenia.",
          "data_sprawdzenia": "2026-11-30",
          "weryfikacja": "Nowa pozycja (30.11.2026).",
          "kontroferty": [
            {
              "opis": "neonet.pl – HP EliteDesk 800 G6 Mini (i5-10500T), 16 GB, 256 GB SSD, Windows 11 Pro, odnowiony; chwilowo niedostępny; sprawdzić porty HDMI i DisplayPort",
              "cena_brutto": 2049.0,
              "link": "https://www.neonet.pl/p/1580260-komputer-odnowiony-hp-elitedesk-800-g6-i5-10500t-16gb-256-win11p-odnowiony.html"
            }
          ]
        }
      ]
    }
  ]
};
