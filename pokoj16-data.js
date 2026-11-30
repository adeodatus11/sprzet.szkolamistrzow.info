// Zakładka "Pokój nauczycielski 16": lista zakupów wyposażenia sali 16 (rodzaj, nazwa, link do sklepu, cena brutto).
// Dane wyciągnięte z planu sali pokoj16-plan.js (katalog C, ceny brutto sprawdzone 24.11.2026; biurka, ekrany, lampy, podstawki i ścianka z tablicą, regał EKET i niszczarka 28.11.2026).
// Pominięte pozycje poza zakupem (lodówka, zmywarka, czajnik, podstawa pod Xeroxa, laptopy KPO, rzutnik, drukarki szkoły, zieleń, malowanie) oraz bez linku.

export const pokoj16 = {
  "tytul": "Pokój nauczycielski 16: lista zakupów",
  "sprawdzono": "24.11.2026",
  "zrodlo": "pokoj16-plan.js",
  "grupy": [
    "Szafki osobiste i ścianka",
    "Stanowiska komputerowe i stół roboczy",
    "Strefa druku i ładowania laptopów",
    "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
    "Jadalnia",
    "Wypoczynek",
    "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
    "Tablice na ścianach (ściany i zieleń poza zakupem)",
    "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora"
  ],
  "pozycje": [
    {
      "id": "szafa",
      "grupa": "Szafki osobiste i ścianka",
      "rodzaj": "Szafa skrytkowa",
      "nazwa": "JAN NOWAK KAROL Eco Design, szafa skrytkowa zamykana na klucz, 18 skrytek, biały korpus / fronty dąb sonoma",
      "ilosc": 3,
      "cena_szt": 1299,
      "sklep": "Kupmeble.pl",
      "link": "https://kupmeble.pl/produkt/szafa-skrytkowa-zamykana-na-klucz-eco-design-karol-90x40x185-cm-bialy-dab-sonoma",
      "uwagi": "Na magazynie, gwarancja 10 lat",
      "zdjecie": "assets/pokoj16/szafa.jpg"
    },
    {
      "id": "scianka",
      "grupa": "Szafki osobiste i ścianka",
      "rodzaj": "Ścianka akustyczna na kółkach",
      "nazwa": "IKEA MITTZON rama z kółkami, ekran akustyczny i tablica suchościeralna, Gunnared beżowy/biały, 85 × 205 cm",
      "ilosc": 2,
      "cena_szt": 999,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/mittzon-rama-z-kolk-ekr-akust-tabl-gunnared-bezowy-bialy-s09536177/",
      "uwagi": "1 szt. między stołem do druku a lodówką, 1 szt. bez stałego miejsca (do przestawiania); dwustronna tablica do pisania i przypinania",
      "zamienniki": [
        {
          "nazwa": "MITTZON rama z kółkami i ekranem akustycznym, bez tablicy (s39514683)",
          "cena": 699,
          "link": "https://www.ikea.com/pl/pl/p/mittzon-rama-z-kolkami-ekran-akust-gunnared-bezowy-bialy-s39514683/"
        }
      ],
      "zdjecie": "assets/pokoj16/scianka.jpg"
    },
    {
      "id": "biurko",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Biurko",
      "nazwa": "IKEA BOLLPOJKE biurko, sosna / biały, 90 × 55 cm, drewniany blat, półka pod blatem",
      "ilosc": 2,
      "cena_szt": 449,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/bollpojke-biurko-sosna-bialy-00591366/",
      "uwagi": "Przy ścianie pod tablicą magnetyczną, wys. 75 cm, otwór na kable",
      "zdjecie": "assets/pokoj16/biurko.jpg"
    },
    {
      "id": "przegroda",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Ekran akustyczny na biurko",
      "nazwa": "IKEA MITTZON ekran akustyczny na biurko, Gunnared beżowy, 70 × 72 cm (zaciski w zestawie)",
      "ilosc": 2,
      "cena_szt": 300,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/mittzon-ekran-akustyczny-na-biurko-gunnared-bezowy-10528223/",
      "uwagi": "1 szt. między szafami skrytkowymi a biurkiem 1, 1 szt. między biurkami; ekran jest do biurek MITTZON, przed zakupem sprawdzić zaciski na blacie BOLLPOJKE",
      "zdjecie": "assets/pokoj16/przegroda.jpg"
    },
    {
      "id": "lampa",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Lampa biurkowa",
      "nazwa": "IKEA TERTIAL lampa biurkowa, biały (mocowanie zaciskiem do 6 cm)",
      "ilosc": 2,
      "cena_szt": 49.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/tertial-lampa-biurkowa-bialy-70355455/",
      "uwagi": "Po jednej na biurko; żarówki SOLHETTA E27 osobną pozycją",
      "zdjecie": "assets/pokoj16/lampa.jpg"
    },
    {
      "id": "zarowki",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Żarówki do lamp",
      "nazwa": "IKEA SOLHETTA żarówka LED E27, 806 lm, 5 W, kula opalowa biel, z możliwością przyciemniania (opakowanie 2 szt.)",
      "ilosc": 1,
      "cena_szt": 16.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/solhetta-zarowka-led-e27-806-lumenow-mozna-przyciemniac-kula-opalowa-biel-60583924/",
      "uwagi": "1 opakowanie = 2 żarówki, po jednej do każdej lampy TERTIAL",
      "zdjecie": "assets/pokoj16/zarowki.jpg"
    },
    {
      "id": "podstawka",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Podstawka pod laptopa",
      "nazwa": "IKEA STENERIK podstawka pod laptopa, 26 × 24 cm",
      "ilosc": 2,
      "cena_szt": 79.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/stenerik-podstawka-pod-laptopa-30564012/",
      "uwagi": "Pod laptopy KPO na biurkach",
      "zdjecie": "assets/pokoj16/podstawka.jpg"
    },
    {
      "id": "klawiatura",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Klawiatura i mysz bezprzewodowe",
      "nazwa": "Dell KM7321W zestaw klawiatura + mysz (580-AJQJ), szary",
      "ilosc": 2,
      "cena_szt": 339,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/klawiatura-mysz-dell-km7321w-580-ajqj-8519998/",
      "uwagi": "Po 1 zestawie przy biurkach (laptopy na podstawkach STENERIK). Łączność radiowa (adapter USB) i Bluetooth, układ US, kod 580-AJQJ, EAN 0884116382058; w magazynie Morele (30.11.2026).",
      "zdjecie": "assets/pokoj16/klawiatura.jpg"
    },
    {
      "id": "krz_biuro",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Krzesło",
      "nazwa": "IKEA VIHALS krzesło, biały / Tibbleby beżowoszary",
      "ilosc": 2,
      "cena_szt": 149,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/vihals-krzeslo-bialy-tibbleby-bezowoszary-30592760/",
      "uwagi": "Przy biurkach. Nr art. 305.927.60; 49 × 55 × 81 cm, siedzisko 48 cm, bez podłokietników, sztaplowane, zdejmowane pokrycie do prania, EN 16139 (poziom 1), 110 kg. Zamiast LÄKTARE (299 zł).",
      "zdjecie": "assets/pokoj16/krzeslo_vihals.jpg"
    },
    {
      "id": "stol_pracy",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Stół konferencyjny",
      "nazwa": "IKEA MITTZON stół konferencyjny, okleina dębowa / czarny, 140 × 68 cm, jednolity blat",
      "ilosc": 4,
      "cena_szt": 649,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/mittzon-stol-konferencyjny-okl-deb-czarny-s39513952/",
      "uwagi": "W sprzedaży, na stanie",
      "zamienniki": [
        {
          "nazwa": "MITTZON 140 × 108 okleina dębowa / czarny (2 blaty z modułem na środku)",
          "cena": 1098,
          "link": "https://www.ikea.com/pl/pl/p/mittzon-stol-konferencyjny-okl-deb-czarny-s99533400/"
        }
      ],
      "zdjecie": "assets/pokoj16/stol_pracy.jpg"
    },
    {
      "id": "krz_pracy",
      "grupa": "Stanowiska komputerowe i stół roboczy",
      "rodzaj": "Krzesło",
      "nazwa": "IKEA VIHALS krzesło, biały / Tibbleby beżowoszary",
      "ilosc": 8,
      "cena_szt": 149,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/vihals-krzeslo-bialy-tibbleby-bezowoszary-30592760/",
      "uwagi": "Przy wyspie przy aneksie. Nr art. 305.927.60; 49 × 55 × 81 cm, siedzisko 48 cm, bez podłokietników, sztaplowane, zdejmowane pokrycie do prania, EN 16139 (poziom 1), 110 kg. Zamiast LÄKTARE (299 zł).",
      "zdjecie": "assets/pokoj16/krzeslo_vihals.jpg"
    },
    {
      "id": "stol_wysoki",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Biurko z regulacją wysokości",
      "nazwa": "IKEA TROTTEN biurko z regulacją wysokości, elektryczne, imitacja jesionu / biały (stół do kompletowania)",
      "ilosc": 1,
      "cena_szt": 999,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/trotten-biurko-z-regulacja-wysokosci-elektryczny-imitacja-jesionu-bialy-s39621881/",
      "uwagi": "Jeden stół obok strefy druku",
      "zdjecie": "assets/pokoj16/stol_wysoki.jpg"
    },
    {
      "id": "regal_druk",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Regał z otwartymi półkami",
      "nazwa": "IKEA EKET szafka z 4 przegrodami, biały, 70 × 35 × 70 cm (otwarta, bez drzwi)",
      "ilosc": 1,
      "cena_szt": 260,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/eket-szafka-z-4-przegrodami-bialy-60333954/",
      "uwagi": "Pod stołem do kompletowania; na nóżkach 10 cm razem 80 cm wysokości",
      "zdjecie": "assets/pokoj16/regal_druk.jpg"
    },
    {
      "id": "nogi_eket",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Nóżki do regału",
      "nazwa": "IKEA EKET noga, metal/srebrny, 10 cm (opakowanie 4 szt.)",
      "ilosc": 1,
      "cena_szt": 65,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/eket-noga-metal-srebrny-70428904/",
      "uwagi": "Regał nie stoi na podłodze; nóżki z regulowanymi stopkami",
      "zdjecie": "assets/pokoj16/nogi_eket.jpg"
    },
    {
      "id": "niszczarka",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Niszczarka",
      "nazwa": "Fellowes Powershred 99Ci, P-4 (ścinki 4 × 38 mm), 18 kartek naraz, kosz 34 l",
      "ilosc": 1,
      "cena_szt": 1519.98,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/niszczarka-fellowes-99ci-p-4-174401/",
      "uwagi": "Niszczy też zszywki, spinacze i karty; 29 × 44 × 64 cm, między bizhubem a stołem do kompletowania",
      "zamienniki": [
        {
          "nazwa": "Fellowes 79Ci P-4, 16 kartek, kosz 23 l (mniejsza)",
          "cena": 1068.93,
          "link": "https://www.morele.net/niszczarka-fellowes-79ci-p-4-225077/"
        },
        {
          "nazwa": "HP OneShred Auto 200CC P-4, automatyczny podajnik na 200 kartek, kosz 28 l",
          "cena": 1302.46,
          "link": "https://www.morele.net/niszczarka-hp-hp-niszczarka-oneshred-auto-200cc-bialo-szara-13263815/"
        }
      ],
      "zdjecie": "assets/pokoj16/niszczarka.jpg"
    },
    {
      "id": "hdmi_rzutnik",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Kabel HDMI do rzutnika (światłowodowy, 15 m)",
      "nazwa": "Claroc AOC HDMI 2.0 4K, aktywny kabel światłowodowy 15 m (FEN-HDMI-20-15M)",
      "ilosc": 1,
      "cena_szt": 132.03,
      "sklep": "Morele.net (sprzedawca NET-S)",
      "link": "https://www.morele.net/kabel-claroc-hdmi-hdmi-15m-czarny-fen-hdmi-20-15m-9457190/",
      "uwagi": "Z gniazda HDMI nad stołem do druku do rzutnika pod sufitem (trasa ok. 9 m: pion w ścianie, pod sufitem do rzutnika); kabel kierunkowy: koniec „Source” do gniazda, „Display” do rzutnika",
      "zamienniki": [
        {
          "nazwa": "Gembird AOC HDMI 10 m (CCBP-HDMI-AOC-10M-02), jeśli trasa wyjdzie krótsza niż ok. 9 m",
          "cena": 129.99,
          "link": "https://www.morele.net/kabel-gembird-hdmi-hdmi-10m-czarny-ccbp-hdmi-aoc-10m-02-12516285/"
        }
      ],
      "zdjecie": "assets/pokoj16/hdmi_rzutnik.jpg"
    },
    {
      "id": "hdmi_gniazdo",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Gniazdo ścienne HDMI (moduł keystone)",
      "nazwa": "Digitus moduł keystone HDMI z przewodem 12 cm, żeński/żeński, biały (DN-93403)",
      "ilosc": 1,
      "cena_szt": 30.49,
      "sklep": "Morele.net (sprzedawca Switchprojekt)",
      "link": "https://www.morele.net/digitus-modul-keystone-hdmi-z-kablem-12cm-lacznik-do-gniazd-i-pustych-paneli-zenski-zenski-bialy-dn-93403-4914021/",
      "uwagi": "Gotowa końcówka na ścianę: z przodu gniazdo HDMI na laptop, z tyłu przewód 12 cm, do którego wpina się kabel do rzutnika",
      "zamienniki": [
        {
          "nazwa": "Digitus moduł keystone HDMI bez przewodu (DN-93401)",
          "cena": 13.26,
          "link": "https://www.morele.net/digitus-modul-keystone-hdmi-lacznik-do-gniazd-i-pustych-paneli-zenski-zenski-bialy-dn-93401-4899322/"
        }
      ],
      "zdjecie": "assets/pokoj16/hdmi_gniazdo.jpg"
    },
    {
      "id": "hdmi_puszka",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Puszka natynkowa na gniazdo HDMI",
      "nazwa": "Lanberg puszka natynkowa na jeden moduł keystone, biała (OK1-0001-W)",
      "ilosc": 1,
      "cena_szt": 2.68,
      "sklep": "Morele.net (sprzedawca Switchprojekt)",
      "link": "https://www.morele.net/lanberg-puszka-natynkowa-na-jeden-modul-keystone-ok1-0001-w-5802527/",
      "uwagi": "Na moduł HDMI nad blatem stołu do druku (110 cm), obok gniazd 230 V",
      "zdjecie": "assets/pokoj16/hdmi_puszka.jpg"
    },
    {
      "id": "hdmi_laptop",
      "grupa": "Strefa druku i ładowania laptopów",
      "rodzaj": "Kabel HDMI 2 m (laptop → gniazdo)",
      "nazwa": "Unitek HDMI – HDMI 2 m (C11063BK-2M)",
      "ilosc": 1,
      "cena_szt": 14.99,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/kabel-unitek-hdmi-hdmi-2m-czarny-c11063bk-2m-10753408/",
      "uwagi": "Leży przy gnieździe: laptop podłącza się do rzutnika jednym kablem",
      "zdjecie": "assets/pokoj16/hdmi_laptop.jpg"
    },
    {
      "id": "an_szuflady",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Szafka kuchenna z szufladami",
      "nazwa": "IKEA METOD/MAXIMERA szafka z 3 szufladami, biały/Havstorp beżowy",
      "ilosc": 1,
      "cena_szt": 835,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/metod-maximera-szafka-stojaca-z-3-szufladami-bialy-havstorp-bezowy-s09426701/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/an_szuflady.jpg"
    },
    {
      "id": "an_polki",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Szafka kuchenna z półkami",
      "nazwa": "IKEA METOD szafka stojąca z półkami, biały/Havstorp beżowy",
      "ilosc": 2,
      "cena_szt": 325,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/metod-szafka-st-polki-bialy-havstorp-bezowy-s89469862/",
      "uwagi": "2 szt.: jedna obok szafki z szufladami, druga obok zlewu (w miejscu zmywarki): w niej bez dolnej półki, na dnie 2 wysuwane ramy HÅLLBAR z koszami 22 l",
      "zdjecie": "assets/pokoj16/an_polki.jpg"
    },
    {
      "id": "nogi",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Nóżki do szafek kuchennych",
      "nazwa": "IKEA METOD noga szafki 8 cm (opakowanie 2 szt.)",
      "ilosc": 8,
      "cena_szt": 25,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/metod-noga-szafki-70556067/",
      "uwagi": "4 szafki dolne × 4 nogi = 16 szt.",
      "zdjecie": "assets/pokoj16/nogi.jpg"
    },
    {
      "id": "an_zlew",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Szafka pod zlew",
      "nazwa": "IKEA METOD szafka pod zlew, biały/Havstorp beżowy",
      "ilosc": 1,
      "cena_szt": 340,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/metod-szafka-pod-zlew-bialy-havstorp-bezowy-s49455131/",
      "uwagi": "Pod zlewem 2 wysuwane ramy HÅLLBAR z koszami 22 l",
      "zdjecie": "assets/pokoj16/an_zlew.jpg"
    },
    {
      "id": "hallbar_rama",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Wysuwana rama na kosz do segregacji",
      "nazwa": "IKEA HÅLLBAR wysuwana rama do sortowania, jasnoszary",
      "ilosc": 4,
      "cena_szt": 100,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/hallbar-wysuwana-rama-do-sortowania-jasnoszary-20422853/",
      "uwagi": "Nr art. 204.228.53; 26,5 × 45 × 31,5 cm, przykręcana do dna szafki, na 1 kosz 22 l. Po 2 ramy obok siebie w szafce pod zlewem i w szafce obok (w tej szafce bez dolnej półki).",
      "zdjecie": "assets/pokoj16/hallbar_rama.jpg"
    },
    {
      "id": "hallbar_kosz",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Kosz do segregacji odpadów",
      "nazwa": "IKEA HÅLLBAR kosz z pokrywką, jasnoszary, 22 l",
      "ilosc": 4,
      "cena_szt": 39.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/hallbar-kosz-z-pokrywka-jasnoszary-20420203/",
      "uwagi": "Nr art. 204.202.03; 22 l, z pokrywką i naklejką do opisu. 4 kosze do segregacji (np. zmieszane, papier, plastik i metal, bio), każdy w wysuwanej ramie HÅLLBAR.",
      "zdjecie": "assets/pokoj16/hallbar_kosz.jpg"
    },
    {
      "id": "zlew",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Zlew",
      "nazwa": "IKEA LÅNGUDDEN zlew wpuszczany, 1 komora, stal nierdzewna",
      "ilosc": 1,
      "cena_szt": 289,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/langudden-zlew-wpuszczany-1-komorowy-stal-nierdz-s59157391/",
      "uwagi": "W sprzedaży, na stanie",
      "zamienniki": [
        {
          "nazwa": "VRESJÖN 54 × 44 cm, stal",
          "cena": 1079,
          "link": "https://www.ikea.com/pl/pl/p/vresjoen-zlew-wpuszczany-1-komora-stal-nierdz-s99425721/"
        }
      ],
      "zdjecie": "assets/pokoj16/zlew.jpg"
    },
    {
      "id": "bateria",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Bateria kuchenna z wysuwaną wylewką i natryskiem",
      "nazwa": "IKEA SALLSJÖN bateria z wysuwaną wylewką, natrysk, stalowy",
      "ilosc": 1,
      "cena_szt": 699,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/sallsjoen-bateria-z-wysuwana-wylewka-natrysk-stalowy-50604559/",
      "uwagi": "Nr art. 506.045.59; wysokość 480 mm (między blatem a szafkami wiszącymi jest 55 cm), wylewka wyciągana w dół, strumień prysznicowy i perlator, obrót 120° i 360°, otwór 34–37 mm, 10 lat gwarancji; w sprzedaży, na stanie (30.11.2026)",
      "zamienniki": [
        {
          "nazwa": "SALLSJÖN bateria z wyciąganą wylewką, stalowy (370 mm, 906.089.37), bez natrysku",
          "cena": 399,
          "link": "https://www.ikea.com/pl/pl/p/sallsjoen-bateria-z-wyciagana-wylewka-stalowy-90608937/"
        },
        {
          "nazwa": "Blanco WEGA-S II z wyciąganą wylewką, chrom (Morele.net)",
          "cena": 620.42,
          "link": "https://www.morele.net/bateria-kuchenna-blanco-bateria-wega-s-ii-chromowana-z-wyciagana-wylewka-13479101/"
        }
      ],
      "zdjecie": "assets/pokoj16/bateria_natrysk.jpg"
    },
    {
      "id": "blat",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Blat kuchenny",
      "nazwa": "IKEA EKBACKEN blat, efekt jasnego dębu / laminat",
      "ilosc": 1,
      "cena_szt": 299,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ekbacken-blat-efekt-jasnego-debu-laminat-50633811/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/blat.jpg"
    },
    {
      "id": "panel_sc",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Panel ścienny nad blatem",
      "nazwa": "IKEA LYSEKIL panel ścienny dwustronny, matowy biały / jasnoszary imitacja betonu, 119,6 × 55 cm",
      "ilosc": 2,
      "cena_szt": 199,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/lysekil-panel-scienny-2str-jasnoszary-imitacja-betonu-matowy-bialy-10622923/",
      "uwagi": "2 szt. na 240 cm między blatem a szafkami wiszącymi (szafki od 145 cm); przyklejany do ściany, można przyciąć; klej montażowy dokupić osobno",
      "zdjecie": "assets/pokoj16/panel_sc.jpg"
    },
    {
      "id": "an_wiszaca",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Szafka kuchenna wisząca",
      "nazwa": "IKEA METOD szafka ścienna z półkami, 2 drzwi, biały/Havstorp beżowy",
      "ilosc": 4,
      "cena_szt": 405,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/metod-szafka-scienna-z-polkami-2-drzwi-bialy-havstorp-bezowy-s89461328/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/an_wiszaca.jpg"
    },
    {
      "id": "cokol",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Cokół kuchenny",
      "nazwa": "IKEA HAVSTORP cokół, beżowy",
      "ilosc": 2,
      "cena_szt": 95,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/havstorp-cokol-bezowy-40475256/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/cokol.jpg"
    },
    {
      "id": "panel_m",
      "grupa": "Aneks kuchenny (lodówka i zmywarka poza zakupem)",
      "rodzaj": "Panel maskujący",
      "nazwa": "IKEA HAVSTORP panel maskujący, beżowy (bok szafki z szufladami)",
      "ilosc": 1,
      "cena_szt": 110,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/havstorp-panel-maskujacy-bezowy-50475251/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/panel_m.jpg"
    },
    {
      "id": "stol_jad",
      "grupa": "Jadalnia",
      "rodzaj": "Stół konferencyjny",
      "nazwa": "IKEA MITTZON stół konferencyjny, okleina dębowa / czarny, 140 × 68 cm, jednolity blat",
      "ilosc": 4,
      "cena_szt": 649,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/mittzon-stol-konferencyjny-okl-deb-czarny-s39513952/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/stol_pracy.jpg"
    },
    {
      "id": "krz_jad",
      "grupa": "Jadalnia",
      "rodzaj": "Krzesło",
      "nazwa": "IKEA VIHALS krzesło, biały / Tibbleby beżowoszary",
      "ilosc": 8,
      "cena_szt": 149,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/vihals-krzeslo-bialy-tibbleby-bezowoszary-30592760/",
      "uwagi": "Przy stole przy oknie. Nr art. 305.927.60; 49 × 55 × 81 cm, siedzisko 48 cm, bez podłokietników, sztaplowane, zdejmowane pokrycie do prania, EN 16139 (poziom 1), 110 kg. Zamiast LÄKTARE (299 zł).",
      "zdjecie": "assets/pokoj16/krzeslo_vihals.jpg"
    },
    {
      "id": "krz_zapas",
      "grupa": "Jadalnia",
      "rodzaj": "Krzesło (zapasowe)",
      "nazwa": "IKEA VIHALS krzesło, biały / Tibbleby beżowoszary (dodatkowe)",
      "ilosc": 4,
      "cena_szt": 149,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/vihals-krzeslo-bialy-tibbleby-bezowoszary-30592760/",
      "uwagi": "Zapasowe, na gości lub do dostawienia; na planie nie są pokazane. Nr art. 305.927.60; 49 × 55 × 81 cm, siedzisko 48 cm, bez podłokietników, sztaplowane, zdejmowane pokrycie do prania, EN 16139 (poziom 1), 110 kg. Zamiast LÄKTARE (299 zł).",
      "zdjecie": "assets/pokoj16/krzeslo_vihals.jpg"
    },
    {
      "id": "sofa3",
      "grupa": "Wypoczynek",
      "rodzaj": "Sofa 3-osobowa",
      "nazwa": "IKEA EKTORP sofa 3-osobowa, Hakebo ciemnoszary",
      "ilosc": 2,
      "cena_szt": 1999,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ektorp-sofa-3-osobowa-hakebo-ciemnoszary-s39508998/",
      "uwagi": "W sprzedaży, na stanie",
      "zdjecie": "assets/pokoj16/sofa3.jpg"
    },
    {
      "id": "stolik",
      "grupa": "Wypoczynek",
      "rodzaj": "Stolik",
      "nazwa": "IKEA LACK stolik, imitacja dębu bejcowanego na biało, 55 × 55 cm",
      "ilosc": 2,
      "cena_szt": 39.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/lack-stolik-imitacja-debu-bejcowanego-na-bialo-70319028/",
      "uwagi": "Jeden w narożniku przy ścianach, w kwadracie między końcami sof; drugi na razie nie ustawiony (w zapasie); wys. 45 cm",
      "zdjecie": "assets/pokoj16/stolik.jpg"
    },
    {
      "id": "cmd_monitor",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Monitor dotykowy",
      "nazwa": "Monitor dotykowy iiyama ProLite T2755MSC-B1, 27″ Full HD",
      "ilosc": 1,
      "cena_szt": 1819.94,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/monitor-iiyama-prolite-t2755msc-b1-13179166/",
      "uwagi": "Na stanie",
      "zamienniki": [
        {
          "nazwa": "iiyama ProLite T2755QSC-B1, 27″ QHD dotykowy",
          "cena": 2274.95,
          "link": "https://www.morele.net/monitor-iiyama-prolite-t2755qsc-b1-13239211/"
        }
      ],
      "zdjecie": "assets/pokoj16/cmd_monitor.jpg"
    },
    {
      "id": "cmd_pc",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Komputer stacjonarny SFF (poleasingowy)",
      "nazwa": "Lenovo ThinkCentre M70s SFF, Intel Core i5-10400, 16 GB RAM, 512 GB SSD, Windows 11 Home",
      "ilosc": 1,
      "cena_szt": 1679,
      "sklep": "AMSO Wrocław, ul. Grabiszyńska 240 (poleasingowy, klasa A)",
      "link": "https://amso.pl/product-pol-293417-Lenovo-ThinkCentre-M70s-i5-10400-6x2-9GHz-16GB-512GB-SSD-Windows-11-Home.html",
      "uwagi": "W salonie we Wrocławiu 2 szt. (28.11.2026), od ręki; 2 × DisplayPort + HDMI: DisplayPort do ekranu dotykowego, HDMI do monitora na korytarzu; gwarancja 12 mies.; stoi na regale EKET w strefie druku",
      "zamienniki": [
        {
          "nazwa": "Ten sam komputer z dyskiem 256 GB (AMSO Wrocław, 2 szt.)",
          "cena": 1599,
          "link": "https://amso.pl/product-pol-285021-Lenovo-ThinkCentre-M70s-i5-10400-6x2-9GHz-16GB-256GB-SSD-Windows-11-Home.html"
        },
        {
          "nazwa": "Dell OptiPlex 7080 SFF, i5-10500, 16 GB, 512 GB SSD (AMSO Wrocław, 3 szt.; tylko 2 × DisplayPort, do HDMI kabel DisplayPort–HDMI)",
          "cena": 1829,
          "link": "https://amso.pl/product-pol-293868-Dell-Optiplex-7080-SFF-i5-10500-6x3-1GHz-16GB-512GB-SSD-Windows-11-Home.html"
        }
      ],
      "zdjecie": "assets/pokoj16/cmd_pc.jpg"
    },
    {
      "id": "kabel_dp",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Kabel DisplayPort 5 m",
      "nazwa": "Gembird DisplayPort – DisplayPort 5 m (CC-DP2-5M)",
      "ilosc": 1,
      "cena_szt": 32.29,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/kabel-gembird-displayport-displayport-5m-czarny-cc-dp2-5m-9774142/",
      "uwagi": "Obraz z komputera na regale EKET do ekranu dotykowego, w listwie wzdłuż ściany",
      "zdjecie": "assets/pokoj16/kabel_dp.jpg"
    },
    {
      "id": "kabel_usb",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Aktywny przedłużacz USB 5 m",
      "nazwa": "Manhattan aktywny przedłużacz USB-A – USB-A 5 m (150712)",
      "ilosc": 1,
      "cena_szt": 76.43,
      "sklep": "Morele.net (sprzedawca Netinet)",
      "link": "https://www.morele.net/kabel-usb-manhattan-przedluzacz-aktywny-usb-manhattan-usb-a-usb-a-5-m-czarny-150712-705899/",
      "uwagi": "Do obsługi dotyku: przedłuża kabel USB dołączony do monitora; aktywny, bo na tej długości zwykły kabel USB może gubić sygnał",
      "zdjecie": "assets/pokoj16/kabel_usb.jpg"
    },
    {
      "id": "kabel_hdmi",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Kabel HDMI 10 m",
      "nazwa": "Digitus HDMI – HDMI 10 m (AK-330118-100-S)",
      "ilosc": 1,
      "cena_szt": 111.4,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/kabel-digitus-hdmi-hdmi-10m-czarny-ak-330118-100-s-630407/",
      "uwagi": "Do monitora na korytarzu; długość do potwierdzenia po zmierzeniu trasy (powyżej 10 m kabel aktywny/światłowodowy)",
      "zdjecie": "assets/pokoj16/kabel_hdmi.jpg"
    },
    {
      "id": "cmd_mount",
      "grupa": "Centrum dowodzenia (ekran dotykowy na ścianie przy drzwiach, obok bizhuba)",
      "rodzaj": "Uchwyt ścienny do monitora",
      "nazwa": "Neomounts NM-W25BLACK, stały płaski uchwyt ścienny, VESA 75/100, 10–32″, do 25 kg",
      "ilosc": 1,
      "cena_szt": 66.28,
      "sklep": "Morele.net",
      "link": "https://www.morele.net/neomounts-uchwyt-scienny-na-monitor-10-32-nm-w25black-4764189/",
      "uwagi": "Ekran 1,2 cm od ściany, bez ramienia: nie ugina się przy dotyku; sprawdzić, czy złącza monitora wychodzą w dół",
      "zamienniki": [
        {
          "nazwa": "Neomounts FPMA-W110BLACK, stały, 1,8 cm od ściany",
          "cena": 125.99,
          "link": "https://www.morele.net/neomounts-uchwyt-scienny-fpma-w110black-10-40-4764200/"
        }
      ],
      "zdjecie": "assets/pokoj16/cmd_mount.jpg"
    },
    {
      "id": "tablica_biurka",
      "grupa": "Tablice na ścianach (ściany i zieleń poza zakupem)",
      "rodzaj": "Tablica suchościeralna magnetyczna",
      "nazwa": "ALLboards tablica suchościeralna magnetyczna 200 × 100 cm, rama drewniana naturalna (nad biurkami)",
      "ilosc": 1,
      "cena_szt": 402.95,
      "sklep": "Castorama (sprzedawca ALLboards)",
      "link": "https://www.castorama.pl/departments/tablica-sucho-cieralna-magnetyczna-allboards-200x100-cm-rama-drewniana-naturalna-1-szt-/5902622411279_CAPL.prd",
      "uwagi": "Tylko online, dostępność potwierdzić w koszyku",
      "zamienniki": [
        {
          "nazwa": "Ta sama tablica w ramie aluminiowej Premium Expo",
          "cena": 302.99,
          "link": "https://www.castorama.pl/departments/tablica-sucho-cieralna-magnetyczna-200x100-cm-allboards-rama-aluminiowa-premium-expo-1-szt-/5902622410869_CAPL.prd"
        }
      ],
      "zdjecie": "assets/pokoj16/tablica_biurka.jpg"
    },
    {
      "id": "tablica_druk",
      "grupa": "Tablice na ścianach (ściany i zieleń poza zakupem)",
      "rodzaj": "Tablica suchościeralna magnetyczna",
      "nazwa": "ALLboards tablica suchościeralna magnetyczna 200 × 100 cm, rama drewniana naturalna (nad strefą druku)",
      "ilosc": 1,
      "cena_szt": 402.95,
      "sklep": "Castorama (sprzedawca ALLboards)",
      "link": "https://www.castorama.pl/departments/tablica-sucho-cieralna-magnetyczna-allboards-200x100-cm-rama-drewniana-naturalna-1-szt-/5902622411279_CAPL.prd",
      "uwagi": "Tylko online, dostępność potwierdzić w koszyku",
      "zdjecie": "assets/pokoj16/tablica_biurka.jpg"
    },
    {
      "id": "ogloszenia",
      "grupa": "Tablice na ścianach (ściany i zieleń poza zakupem)",
      "rodzaj": "Tablica korkowa",
      "nazwa": "ALLboards tablica korkowa 60 × 40 cm, rama drewniana naturalna (na filarach między oknami)",
      "ilosc": 2,
      "cena_szt": 27.49,
      "sklep": "Castorama (sprzedawca ALLboards)",
      "link": "https://www.castorama.pl/departments/tablica-korkowa-60x40-cm-allboards-rama-drewniana-naturalna-1-szt-/5902622411194_CAPL.prd",
      "uwagi": "Tylko online, dostępność potwierdzić w koszyku",
      "zdjecie": "assets/pokoj16/ogloszenia.jpg"
    },
    {
      "id": "ogl_rog",
      "grupa": "Tablice na ścianach (ściany i zieleń poza zakupem)",
      "rodzaj": "Tablica korkowa",
      "nazwa": "ALLboards tablica korkowa 80 × 60 cm, rama drewniana naturalna (filar w narożniku nad sofą)",
      "ilosc": 1,
      "cena_szt": 40.99,
      "sklep": "Castorama (sprzedawca ALLboards)",
      "link": "https://www.castorama.pl/departments/tablica-korkowa-allboards-80x60-cm-rama-drewniana-naturalna-1-szt-/5902622416694_CAPL.prd",
      "uwagi": "Tylko online, dostępność potwierdzić w koszyku",
      "zdjecie": "assets/pokoj16/ogl_rog.jpg"
    },
    {
      "id": "polmisek_36",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Półmisek",
      "nazwa": "IKEA 365+ półmisek, biały, 36 × 20 cm",
      "ilosc": 8,
      "cena_szt": 29.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-polmisek-bialy-00607367/",
      "uwagi": "8 szt. do podawania przekąsek i ciast. Nr art. 006.073.67. Seria VARDAGEN nie ma półmisków. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/polmisek_36.jpg"
    },
    {
      "id": "polmisek_27",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Półmisek",
      "nazwa": "IKEA 365+ półmisek, biały, 27 × 15 cm",
      "ilosc": 8,
      "cena_szt": 19.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-polmisek-bialy-70607364/",
      "uwagi": "8 szt. do podawania przekąsek i ciast. Nr art. 706.073.64. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/polmisek_27.jpg"
    },
    {
      "id": "kubek_bialy",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Kubek do kawy z mlekiem",
      "nazwa": "IKEA 365+ kubek, biały, 24 cl",
      "ilosc": 24,
      "cena_szt": 4.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-kubek-bialy-20282942/",
      "uwagi": "24 szt.: na 24 osoby. Nr art. 202.829.42; porcelana skaleniowa, wys. 7 cm, śr. 9 cm; do zmywarki i mikrofali. Zamiast VÄRDERA kubek 30 cl.",
      "zdjecie": "assets/pokoj16/kubek_bialy.jpg"
    },
    {
      "id": "podkladka_9",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Podkładka pod kubek",
      "nazwa": "IKEA 365+ podkładka pod kubek, korek, 9 cm – opak. 2 szt.",
      "ilosc": 12,
      "cena_szt": 3.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-podkladka-pod-kubek-korek-50282945/",
      "uwagi": "12 opak. × 2 szt. = 24 podkładki do białych kubków IKEA 365+. Nr art. 502.829.45.",
      "zdjecie": "assets/pokoj16/podkladka_9.jpg"
    },
    {
      "id": "espresso",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Filiżanka do espresso ze spodkiem",
      "nazwa": "IKEA 365+ filiżanka ze spodkiem do espresso, biała, 6 cl",
      "ilosc": 24,
      "cena_szt": 9.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-filizanka-ze-spodkiem-do-espresso-bialy-10283409/",
      "uwagi": "24 szt.: na 24 osoby. Nr art. 102.834.09. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/espresso.jpg"
    },
    {
      "id": "martorp",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Komplet sztućców",
      "nazwa": "IKEA MARTORP komplet sztućców, 30 szt., stal nierdzewna",
      "ilosc": 4,
      "cena_szt": 129,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/martorp-komplet-sztuccow-30-szt-stal-nierdz-30167507/",
      "uwagi": "4 komplety: na 24 osoby (po 24 noże, widelce, łyżki, łyżeczki i widelczyki do ciasta) do gabinetu dyrektora. Nr art. 301.675.07; ten sam model co w pracowni gastronomicznej.",
      "zdjecie": "assets/pokoj16/martorp.jpg"
    },
    {
      "id": "czajniczek",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Czajniczek do herbaty",
      "nazwa": "IKEA LYSRÄKA czajniczek, biały, 0,8 l",
      "ilosc": 8,
      "cena_szt": 49.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/lysraeka-czajniczek-bialy-50621912/",
      "uwagi": "8 szt. × 0,8 l: 1 czajniczek na 3 osoby; sitko na liście herbaty. Nr art. 506.219.12. Zmywać ręcznie. Zastępuje szklany SKÄLRYTA. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/czajniczek.jpg"
    },
    {
      "id": "termos",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Termos",
      "nazwa": "IKEA UNDERLÄTTA termos, czarny, 1,2 l",
      "ilosc": 8,
      "cena_szt": 99.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/underlaetta-termos-czarny-30360232/",
      "uwagi": "8 szt. × 1,2 l: kawa, gorąca woda. Nr art. 303.602.32. Zmywać ręcznie. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/termos.jpg"
    },
    {
      "id": "dzbanek",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Dzbanek z pokrywką",
      "nazwa": "IKEA 365+ dzbanek z pokrywką, szkło bezbarwne/korek, 1,5 l",
      "ilosc": 8,
      "cena_szt": 24.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-dzbanek-z-pokrywka-szklo-bezbarwne-korek-50279721/",
      "uwagi": "8 szt. × 1,5 l: woda, soki. Nr art. 502.797.21. Szkło można myć w zmywarce, pokrywkę ręcznie. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/dzbanek.jpg"
    },
    {
      "id": "dzbanek_mleko",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Dzbanek na mleko",
      "nazwa": "IKEA MÅTTLIG dzbanek do spieniania mleka, stal nierdzewna, 0,5 l",
      "ilosc": 4,
      "cena_szt": 29.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/mattlig-dzbanek-do-spieniania-mleka-stal-nierdz-50149843/",
      "uwagi": "4 szt. × 0,5 l: mleko do kawy. Nr art. 501.498.43. Można myć w zmywarce. Przeniesione z listy pracowni gastronomicznej (rzecz spoza listy zgłoszonej do miasta).",
      "zdjecie": "assets/pokoj16/dzbanek_mleko.jpg"
    },
    {
      "id": "kubek_szklo",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Kubek szklany",
      "nazwa": "IKEA 365+ kubek, szkło bezbarwne, 36 cl",
      "ilosc": 24,
      "cena_szt": 7.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-kubek-szklo-bezbarwne-90279724/",
      "uwagi": "24 szt.: na 24 osoby (kawa, herbata). Nr art. 902.797.24; szkło hartowane.",
      "zdjecie": "assets/pokoj16/kubek_szklo.jpg"
    },
    {
      "id": "podkladka_kubek",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Podkładka pod kubek",
      "nazwa": "IKEA 365+ podkładka pod kubek, korek, 10 cm – opak. 2 szt.",
      "ilosc": 12,
      "cena_szt": 4.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/ikea-365-podkladka-pod-kubek-korek-30282946/",
      "uwagi": "12 opak. × 2 szt. = 24 podkładki. Nr art. 302.829.46.",
      "zdjecie": "assets/pokoj16/podkladka_kubek.jpg"
    },
    {
      "id": "serwetnik",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Serwetnik",
      "nazwa": "IKEA LIKSIDIG serwetnik, biały, 16 × 16 cm",
      "ilosc": 8,
      "cena_szt": 17.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/liksidig-serwetnik-bialy-80209901/",
      "uwagi": "8 szt. Nr art. 802.099.01.",
      "zdjecie": "assets/pokoj16/serwetnik.jpg"
    },
    {
      "id": "taca_50",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Taca",
      "nazwa": "IKEA FRUKTSKÅL taca, bambus, 50 × 30 cm",
      "ilosc": 2,
      "cena_szt": 69.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/fruktskal-taca-bambus-40367780/",
      "uwagi": "2 szt. Nr art. 403.677.80.",
      "zdjecie": "assets/pokoj16/taca_50.jpg"
    },
    {
      "id": "taca_35",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Taca",
      "nazwa": "IKEA FRUKTSKÅL taca, bambus, 35 × 23 cm",
      "ilosc": 2,
      "cena_szt": 49.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/fruktskal-taca-bambus-50376722/",
      "uwagi": "2 szt. Nr art. 503.767.22.",
      "zdjecie": "assets/pokoj16/taca_35.jpg"
    },
    {
      "id": "podstawka_heat",
      "grupa": "Dodatkowe wyposażenie: zestaw kawowy, gabinet dyrektora",
      "rodzaj": "Podstawka pod gorące naczynia",
      "nazwa": "IKEA HEAT podstawka, korek, 19 cm – opak. 3 szt.",
      "ilosc": 2,
      "cena_szt": 9.99,
      "sklep": "IKEA (Wrocław Bielany / ikea.com/pl)",
      "link": "https://www.ikea.com/pl/pl/p/heat-podstawka-korek-87077700/",
      "uwagi": "2 opak. × 3 szt. = 6 podstawek. Nr art. 870.777.00.",
      "zdjecie": "assets/pokoj16/podstawka_heat.jpg"
    }
  ],
  "rabat_ikea": 0.1,
  "rabat_ikea_opis": "Rabat 10% na wszystkie zakupy z IKEA; ceny katalogowe z ikea.com/pl.",
  "ikea_kwota_bazowa": 26274.93,
  "ikea_kwota_bazowa_opis": "Kwota bazowa IKEA: zakupy w IKEA zaplanowane przed dodaniem dodatkowego wyposażenia, bez rabatu (lista z maila do IKEA).",
  "ikea_kwota_bazowa_po_rabacie": 23647.43,
  "ikea_zmiany": [
    {
      "opis": "Krzesła: 22 × IKEA VIHALS (149 zł) zamiast LÄKTARE (299 zł)",
      "bez_rabatu": -3300.0,
      "z_rabatem": -2970.0
    },
    {
      "opis": "Bateria: SALLSJÖN z natryskiem (699 zł) zamiast z wyciąganą wylewką (399 zł)",
      "bez_rabatu": 300.0,
      "z_rabatem": 270.0
    },
    {
      "opis": "Aneks: 4 kosze HÅLLBAR 22 l z wysuwanymi ramami (2 pod zlewem, 2 w szafce obok)",
      "bez_rabatu": 559.96,
      "z_rabatem": 503.96
    }
  ]
};
