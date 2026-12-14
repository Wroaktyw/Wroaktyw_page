/* WROAKTYW · script.js · wersja 2
   Menu mobilne, nagłówek, pojawianie się kart przy przewijaniu,
   Pętla WROAKTYW (Tablica i ruch z zegarka), kalkulator WRON,
   Aktualności (SZKIC), Kluby WZPN (PRZYKŁAD), okna i komunikaty. */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Nagłówek i menu mobilne ---- */
  const header = $(".site-header");
  const toggle = $(".menu-toggle");
  const menu = $("#menu-mobile");
  if (toggle && menu) {
    const setMenu = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
    };
    toggle.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 960px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });
  }
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---- Pojawianie się kart przy przewijaniu ---- */
  document.documentElement.classList.add("js");
  const revealTargets = $$(".info, .shortcut, .card-warm, .news-card, .league, .prize, .cta-band, .loop-card");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i % 3, 2) * 80}ms`;
      io.observe(el);
    });
  }

  /* ---- Komunikat ---- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  };
  $$("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  $$("[data-store]").forEach((b) =>
    b.addEventListener("click", () => showToast("Aplikacja jest w pilotażu we Wronkach. Premiera wkrótce.")));

  /* ---- Pętla WROAKTYW (strona startowa) ---- */
  const loopButtons = $$(".loop-step");
  if (loopButtons.length) {
    const STEPS = [
      { t: "1. Trenujesz", d: "Zegarek lub aplikacja Zdrowia zapisuje minimum 15 minut ruchu. Kroki i wpisy ręczne się nie liczą." },
      { t: "2. Zbierasz WRON", d: "1 WRON za pełne 15 min biegu albo 30 min marszu, roweru lub treningu siłowego." },
      { t: "3. Tablica i ranking", d: "Wpis treningowy pojawia się na Tablicy, a Ty awansujesz w Ligach." },
      { t: "4. Katalog lub wyzwanie", d: "Wybierasz voucher albo podejmujesz wyzwanie." },
      { t: "5. Kod u partnera", d: "Pokazujesz kod QR lub 6-znakowy kod przy kasie u partnera." },
      { t: "6. Kolejny trening", d: "Wracasz na trasę. Relacje LIVE i profile klubów z Tablicy motywują do kolejnego treningu." }
    ];
    const title = $("#loop-title");
    const text = $("#loop-text");
    const activate = (i) => {
      loopButtons.forEach((b, k) => {
        const on = k === i;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      title.textContent = STEPS[i].t;
      text.textContent = STEPS[i].d;
    };
    loopButtons.forEach((b, i) => {
      b.addEventListener("click", () => activate(i));
      b.addEventListener("mouseenter", () => { if (window.matchMedia("(hover: hover)").matches) activate(i); });
      b.addEventListener("focus", () => activate(i));
    });
    activate(0);
  }

  /* ---- Kalkulator WRON (Jak to działa) ----
     Dokumentacja v1.7, rozdz. 5: bieg WRON za pełne 15 min;
     marsz, rower: za pełne 30 min (limit 6 WRON/dzień);
     siłownia, basen, inne bez GPS: za pełne 30 min (limit 4 WRON/dzień).
     Bonus regularności: 3 dni aktywne +2 WRON, 5 dni +4 WRON. */
  const calc = $("#kalkulator");
  if (calc) {
    const wrony = (n) => `${n} WRON`;
    const calcMin = $("#calc-min");
    const calcDays = $("#calc-days");
    const out = { min: $("#calc-min-out"), session: $("#res-session"), week: $("#res-week"), month: $("#res-month") };
    const compute = () => {
      const disc = $('input[name="disc"]:checked').value;
      const minutes = Number(calcMin.value);
      const unit = disc === "run" ? 15 : 30;      // minut na WRON
      const dayCap = disc === "gym" ? 4 : 6;      // limit dzienny
      const days = Number(calcDays.value);        // 2, 3 albo 5 (reprezentuje zakres)
      const bonus = days >= 5 ? 4 : days >= 3 ? 2 : 0;
      const session = Math.min(Math.floor(minutes / unit), dayCap);
      const week = session * days + bonus;
      out.min.textContent = `${minutes} min`;
      out.session.textContent = wrony(session);
      out.week.textContent = wrony(week);
      out.month.textContent = wrony(week * 4);
    };
    $$('input[name="disc"]').forEach((r) => r.addEventListener("change", compute));
    calcMin.addEventListener("input", compute);
    calcDays.addEventListener("change", compute);
    compute();
  }

  /* ---- Aktualności (SZKIC): osobny dział, nie Tablica ---- */
  const newsGrid = $("#news-grid");
  if (newsGrid) {
    const NOTE = "Treść poglądowa, nie opublikowany komunikat.";
    const dialog = $("#article-dialog");
    const news = (window.NEWS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
    const openArticle = (n) => {
      $("#article-body").innerHTML = `
        <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
        <span class="badge">SZKIC</span>
        <p class="notice">${NOTE}</p>
        <h2>${esc(n.title)}</h2>
        ${n.body.map((p) => `<p>${esc(p)}</p>`).join("")}`;
      dialog.showModal();
    };
    newsGrid.innerHTML = news.map((n) => `
      <article class="news-card" role="button" tabindex="0" data-id="${esc(n.id)}">
        <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
        <span class="badge">SZKIC</span>
        <h3>${esc(n.title)}</h3>
        <p>${esc(n.excerpt)}</p>
      </article>`).join("");
    newsGrid.querySelectorAll(".news-card").forEach((card) => {
      const item = () => news.find((n) => n.id === card.dataset.id);
      card.addEventListener("click", () => openArticle(item()));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(item()); }
      });
    });
    const copyBtn = $("#copy-link");
    if (copyBtn) copyBtn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(location.href.split("#")[0]); showToast("Link skopiowany."); }
      catch (e) { showToast("Nie udało się skopiować. Skopiuj adres z paska przeglądarki."); }
    });
  }

  /* ---- Kluby WZPN (PRZYKŁAD) ---- */
  const tabs = $("#club-tabs");
  if (tabs) {
    const LOGO_MARK = "assets/01_WROAKTYW_Logo_znak.svg";
    const clubs = window.CLUBS || [];
    const POSITIONS = [
      ["Wszyscy", "Wszyscy"], ["Bramkarz", "Bramkarze"], ["Obrońca", "Obrońcy"],
      ["Pomocnik", "Pomocnicy"], ["Napastnik", "Napastnicy"]
    ];
    let clubIdx = 0;
    let pos = "Wszyscy";
    tabs.innerHTML = clubs.map((c, i) =>
      `<button class="club-tab" role="tab" type="button" aria-selected="${i === 0}" data-i="${i}">${esc(c.name)}</button>`).join("");
    $("#pos-filters").innerHTML = POSITIONS.map(([v, label]) =>
      `<button class="filter-btn" type="button" aria-pressed="${v === pos}" data-pos="${v}">${label}</button>`).join("");

    const renderClub = () => {
      const c = clubs[clubIdx];
      if (!c) return;
      tabs.querySelectorAll(".club-tab").forEach((b, i) => b.setAttribute("aria-selected", String(i === clubIdx)));
      $("#club-name").textContent = `${c.name} (PRZYKŁAD)`;
      $("#club-meta").textContent = `Klasa rozgrywkowa: ${c.league}`;
      $("#club-desc").textContent = c.description;
      $("#pos-filters").querySelectorAll(".filter-btn").forEach((b) =>
        b.setAttribute("aria-pressed", String(b.dataset.pos === pos)));
      const list = c.players.filter((p) => pos === "Wszyscy" || p.position === pos);
      $("#player-grid").innerHTML = list.length ? list.map((p) => `
        <div class="player">
          <img src="${esc(p.photo || LOGO_MARK)}" alt="" onerror="this.onerror=null;this.src='${LOGO_MARK}'">
          <p><strong>${esc(p.name)}</strong></p>
          <p class="pos">${esc(p.position)}</p>
          <p class="pos">Rocznik ${esc(p.year)} · nr ${esc(p.number)}</p>
        </div>`).join("")
        : `<p class="muted">Brak zawodników na tej pozycji w przykładowych danych.</p>`;
    };
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest(".club-tab");
      if (!b) return;
      clubIdx = Number(b.dataset.i);
      renderClub();
    });
    $("#pos-filters").addEventListener("click", (e) => {
      const b = e.target.closest(".filter-btn");
      if (!b) return;
      pos = b.dataset.pos;
      renderClub();
    });
    renderClub();
  }
})();
