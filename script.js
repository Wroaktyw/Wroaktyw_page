/* WROAKTYW · script.js (Etap 1)
   Menu mobilne, cień nagłówka po przewinięciu, Pętla WROAKTYW. */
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
    { t: "2. Zbierasz WRONY", d: "1 WRON za 15 minut biegu albo 30 minut marszu, roweru lub treningu siłowego." },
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
})();
