/* WROAKTYW · script.js
   Wspólne: menu mobilne, cień nagłówka, okna i komunikaty.
   Strona startowa: Pętla WROAKTYW.
   Jak to działa: kalkulator WRON.
   Aktualności: lista wpisów (SZKIC) z data-news.js.
   Kluby: zakładki i filtr pozycji z data-clubs.js (PRZYKŁAD). */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Menu mobilne i nagłówek ---- */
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

  /* ---- Pętla WROAKTYW (strona startowa) ---- */
  const buttons = $$(".loop-step");
  if (buttons.length) {
    const STEPS = [
      { t: "1. Trenujesz", d: "Minimum 15 minut ruchu z zegarka lub aplikacji Zdrowia." },
      { t: "2. Zbierasz WRONY", d: "1 WRONA za 15 minut biegu albo 30 minut marszu, roweru lub treningu siłowego." },
      { t: "3. Saldo i ranking", d: "Awansujesz w Ligach: Brązowej, Srebrnej i Złotej." },
      { t: "4. Katalog lub wyzwanie", d: "Wybierasz voucher albo podejmujesz wyzwanie." },
      { t: "5. Kod u partnera", d: "Pokazujesz kod QR lub 6-znakowy kod przy kasie." },
      { t: "6. Kolejny trening", d: "Wracasz na trasę i utrzymujesz serię." }
    ];
    const title = $("#loop-title");
    const text = $("#loop-text");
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
  }

  /* ---- Kalkulator WRON (Jak to działa) ----
     Dokumentacja v1.7, rozdz. 5: bieg 1 WRONA / 15 min, marsz, rower
     i siłownia (inne bez GPS) 1 WRONA / 30 min, zaokrąglenie w dół.
     Limit dzienny ruchu 6 WRON; siłownia, basen i inne bez GPS: maks. 4 WRONY dziennie.
     Bonus regularności: 3 dni aktywne +2, 5+ dni +4. */
  const calc = $("#kalkulator");
  if (calc) {
    // Poprawna polska odmiana: 1 WRONA, 2–4 WRONY, 0 oraz 5+ WRON
    const wrony = (n) => {
      if (n === 1) return "1 WRONA";
      const m10 = n % 10, m100 = n % 100;
      if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return `${n} WRONY`;
      return `${n} WRON`;
    };
    const calcMin = $("#calc-min");
    const calcDays = $("#calc-days");
    const out = { min: $("#calc-min-out"), session: $("#res-session"), week: $("#res-week"), month: $("#res-month") };

    const compute = () => {
      const disc = $('input[name="disc"]:checked').value;
      const minutes = Number(calcMin.value);
      const unit = disc === "run" ? 15 : 30;      // minut na 1 WRONĘ
      const dayCap = disc === "gym" ? 4 : 6;      // limit dzienny
      const days = Number(calcDays.value);        // 2, 3 albo 5 (reprezentuje zakres)
      const bonus = days >= 5 ? 4 : days >= 3 ? 2 : 0;

      const session = Math.min(Math.floor(minutes / unit), dayCap);
      const week = session * days + bonus;
      const month = week * 4;

      out.min.textContent = `${minutes} min`;
      out.session.textContent = wrony(session);
      out.week.textContent = wrony(week);
      out.month.textContent = wrony(month);
    };
    $$('input[name="disc"]').forEach((r) => r.addEventListener("change", compute));
    calcMin.addEventListener("input", compute);
    calcDays.addEventListener("change", compute);
    compute();
  }

  /* ---- Aktualności (SZKIC) ---- */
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
      const url = location.href.split("#")[0];
      try { await navigator.clipboard.writeText(url); showToast("Link skopiowany."); }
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

  /* ---- Komunikat pilotażu (App Store / Google Play, jeśli są na stronie) ---- */
  $$("[data-store]").forEach((b) =>
    b.addEventListener("click", () => showToast("Aplikacja jest w pilotażu we Wronkach. Premiera wkrótce.")));
})();
