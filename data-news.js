/* ==========================================================
   data-news.js: PRZYKŁADOWE ARTYKUŁY (SZKIC)
   Edytuj tę tablicę. Każdy wpis to jeden artykuł.
   Treść poglądowa, nie opublikowany komunikat.
   Zdjęcia: wstaw plik do assets/news/ i podaj ścieżkę w polu image (opcjonalnie).
   ========================================================== */
window.NEWS = [
  {
    id: "start-pilotazu",
    date: "2026-12-01",
    category: "Pilotaż",
    title: "Start pilotażu we Wronkach (przykład)",
    excerpt: "Krótkie podsumowanie tego, kiedy i jak ruszy pierwsza faza pilotażu w gminie.",
    image: "",
    body: [
      "Pierwsza faza pilotażu obejmuje wybrane trasy i wybranych partnerów z Wronek.",
      "Zapisy do pilotażu będą otwierane etapami, a komunikaty pojawią się na stronie i w mediach społecznościowych."
    ]
  },
  {
    id: "jak-liczymy-wrony",
    date: "2026-11-20",
    category: "Zasady",
    title: "Jak liczymy WRONY (przykład)",
    excerpt: "Minimalny czas treningu, stawki i dzienny limit punktów.",
    image: "",
    body: [
      "Liczy się czysty ruch z GPS lub czujników zegarka w 63 dyscyplinach (10 kategorii w układzie Garmin): 0,5 WRONY za każde pełne 15 minut biegu albo 30 minut marszu, roweru, pływania czy treningu siłowego.",
      "Dzienny limit z ruchu wynosi 3 WRONY (dla sportów bez GPS: 2 WRONY, dla jogi i stretchingu: 1 WRONA). Z Okienka 2× możesz zdobyć dodatkowo do +3 WRON do Salda (sufit dzienny: 6 WRON). Kroki i wpisy ręczne nie są liczone."
    ]
  },
  {
    id: "ligi-tygodniowo",
    date: "2026-11-05",
    category: "Ligi",
    title: "Ligi tygodniowe (przykład)",
    excerpt: "Jak działają awanse i spadki w Lidze Brązowej, Srebrnej i Złotej.",
    image: "",
    body: [
      "Każdy nowy użytkownik zaczyna w Lidze Brązowej. Wyniki tygodnia (ruch oraz bonus regularności: +1 WRONA za 3 dni, +2 WRONY za 5 dni) są podliczane w niedzielę o 23:59.",
      "Minimalne progi tygodniowe: awans z Brązowej do Srebrnej od 2 WRON, utrzymanie w Srebrnej od 1 WRONY i awans do Złotej od 3 WRON, utrzymanie w Złotej od 2 WRON. Wymiana WRON na voucher obniża wyłącznie Saldo — nie obniża pozycji w lidze."
    ]
  },
  {
    id: "kod-u-partnera",
    date: "2026-10-15",
    category: "Partnerzy",
    title: "Jak wygląda realizacja kodu u partnera (przykład)",
    excerpt: "Od wymiany WRON do kodu, który pokazujesz przy kasie.",
    image: "",
    body: [
      "Kupon ma jednorazowy kod QR i 6-znakowy kod, ważny 30 dni.",
      "Sprzedawca skanuje kod QR, otwiera mu się nasz panel w przeglądarce, klika Zrealizowane, potwierdza czy na pewno i klika Tak."
    ]
  }
];
