/* WROAKTYW · script.js (Etap 1 + Etap 2)
   Menu mobilne, cień nagłówka, Pętla WROAKTYW, kalkulator WRON. */
(() => {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu-mobile");

  /* ---- Menu mobilne ---- */
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
  };
  toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.matchMedia("(min-width: 960px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---- Cień nagłówka po przewinięciu ---- */
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Pętla WROAKTYW ---- */
  const STEPS = [
    { t: "1. Trenujesz", d: "Minimum 15 minut ruchu z zegarka lub aplikacji Zdrowia." },
    { t: "2. Zbierasz WRONY", d: "1 WRONA za 15 minut biegu albo 30 minut marszu, roweru lub treningu siłowego." },
    { t: "3. Saldo i ranking", d: "Awansujesz w Ligach: Brązowej, Srebrnej i Złotej." },
    { t: "4. Katalog lub wyzwanie", d: "Wybierasz voucher albo podejmujesz wyzwanie." },
    { t: "5. Kod u partnera", d: "Pokazujesz kod QR lub 6-znakowy kod przy kasie." },
    { t: "6. Kolejny trening", d: "Wracasz na trasę i utrzymujesz serię." }
  ];
  const buttons = Array.from(document.querySelectorAll(".loop-step"));
  const title = document.getElementById("loop-title");
  const text = document.getElementById("loop-text");

  const activate = (i) => {
    buttons.forEach((b, k) => {
      const on = k === i;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    title.textContent = STEPS[i].t;
    text.textContent = STEPS[i].d;
  };
  buttons.forEach((b, i) => {
    b.addEventListener("click", () => activate(i));
    b.addEventListener("mouseenter", () => activate(i));
    b.addEventListener("focus", () => activate(i));
  });
  activate(0);

  /* ---- Kalkulator WRON ----
     Zasady z dokumentacji v1.7 (rozdz. 5): bieg 1 WRONA / 15 min,
     marsz, rower i siłownia 1 WRONA / 30 min (zaokrąglenie w dół).
     Dzienny limit ruchu 6 WRON; siłownia maks. 4 WRON dziennie.
     Bonus regularności: 3 dni aktywne +2, 5 dni aktywnych +4. */

  // Poprawna polska odmiana: 1 WRONA, 2–4 WRONY, 0 oraz 5+ WRON
  const wrony = (n) => {
    if (n === 1) return "1 WRONA";
    const m10 = n % 10, m100 = n % 100;
    if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return `${n} WRONY`;
    return `${n} WRON`;
  };

  const $ = (id) => document.getElementById(id);
  const calcMin = $("calc-min");
  const calcDays = $("calc-days");
  const out = {
    min: $("calc-min-out"),
    session: $("res-session"),
    week: $("res-week"),
    month: $("res-month")
  };

  const compute = () => {
    const disc = document.querySelector('input[name="disc"]:checked').value;
    const minutes = Number(calcMin.value);
    const unit = disc === "run" ? 15 : 30;           // minut na 1 WRONĘ
    const dayCap = disc === "gym" ? 4 : 6;           // limit dzienny (siłownia: maks. 4 WRON dziennie)
    const days = Number(calcDays.value);             // 2, 3 albo 5 (reprezentuje zakres)
    const bonus = days >= 5 ? 4 : days >= 3 ? 2 : 0;

    const session = Math.min(Math.floor(minutes / unit), dayCap);
    const week = session * days + bonus;
    const month = week * 4;

    out.min.textContent = `${minutes} min`;
    out.session.textContent = wrony(session);
    out.week.textContent = wrony(week);
    out.month.textContent = wrony(month);
  };

  document.querySelectorAll('input[name="disc"]').forEach((r) => r.addEventListener("change", compute));
  calcMin.addEventListener("input", compute);
  calcDays.addEventListener("change", compute);
  compute();
})();
