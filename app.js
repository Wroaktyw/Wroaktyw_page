/* WROAKTYW · app.js
   Motyw, menu, komunikat pilotażu, Aktualności (SZKIC), Pętla (węzły + autoplay),
   przełączanie sceny wg sekcji, kluby, okna, animacje wejścia. */
(() => {
  const root = document.documentElement;
  const LOGO_MARK = "assets/01_WROAKTYW_Logo_znak.svg";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Motyw Jasny / Ciemny (wszystkie przełączniki) ---- */
  const applyTheme = (t) => {
    root.dataset.theme = t;
    $$(".theme-toggle").forEach((b) =>
      b.setAttribute("aria-label", t === "dark" ? "Przełącz na tryb jasny" : "Przełącz na tryb ciemny"));
    try { localStorage.setItem("wroaktyw-theme", t); } catch (e) {}
  };
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  $$(".theme-toggle").forEach((b) =>
    b.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark")));

  /* ---- Menu mobilne ---- */
  const nav = $(".nav-mobile");
  const menuBtn = $(".menu-btn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$(".nav-links a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---- Komunikaty ---- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  };
  $$("[data-store]").forEach((b) =>
    b.addEventListener("click", () => showToast("Aplikacja jest w pilotażu we Wronkach. Premiera wkrótce.")));

  $$("[data-close]").forEach((b) => b.addEventListener("click", () => b.closest("dialog").close()));
  $("#open-support").addEventListener("click", () => $("#support-dialog").showModal());

  /* ---- Aktualności (SZKIC) ---- */
  const NOTE = "Treść poglądowa, nie opublikowany komunikat.";
  const news = (window.NEWS || []).slice().sort((a, b) => b.date.localeCompare(a.date));
  const articleDialog = $("#article-dialog");

  const openArticle = (n) => {
    $("#article-body").innerHTML = `
      <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <p class="notice">${NOTE}</p>
      <h2 id="article-title">${esc(n.title)}</h2>
      ${n.body.map((p) => `<p>${esc(p)}</p>`).join("")}`;
    articleDialog.showModal();
  };

  const newsCard = (n, i) => `
    <article class="tile news-card lift ${i === 0 ? "w-6" : "w-3"}" role="button" tabindex="0" data-id="${esc(n.id)}">
      <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.excerpt)}</p>
    </article>`;

  const grid = $("#news-grid");
  grid.innerHTML = news.map(newsCard).join("");
  grid.querySelectorAll(".news-card").forEach((card) => {
    const item = () => news.find((n) => n.id === card.dataset.id);
    card.addEventListener("click", () => openArticle(item()));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(item()); }
    });
  });

  if (news[0]) {
    const latest = $("#latest-news");
    latest.innerHTML = `<p class="label">Najnowszy wpis</p><span class="badge">SZKIC</span>
      <h2>${esc(news[0].title)}</h2><p class="muted">${esc(news[0].excerpt)}</p>`;
    latest.addEventListener("click", (e) => { e.preventDefault(); openArticle(news[0]); });
  }

  $("#copy-link").addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#aktualnosci";
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link skopiowany.");
    } catch (e) {
      showToast("Nie udało się skopiować. Skopiuj adres z paska przeglądarki.");
    }
  });

  /* ---- Pętla WROAKTYW: węzły i autoplay ---- */
  const STEPS = [
    { t: "1. Trenujesz", d: "Bieg, marsz, rower lub trening siłowy, od 15 minut czystego ruchu z GPS lub czujnika zegarka." },
    { t: "2. Zbierasz WRONY", d: "1 WRON za każde pełne 15 minut biegu lub 30 minut innego ruchu. Dzienny limit: 6 WRON." },
    { t: "3. Saldo i ranking", d: "Tygodniowe awanse i spadki w Ligach Brązowej, Srebrnej i Złotej, podliczane w niedzielę o 23:59." },
    { t: "4. Katalog lub wyzwanie", d: "Wybierasz voucher w katalogu lub udział w wyzwaniu. Wymiana nie obniża pozycji w lidze." },
    { t: "5. Kod u partnera", d: "Jednorazowy kod QR lub 6-znakowy kod realizowany przy kasie u partnera, zabezpieczony PIN-em punktu." },
    { t: "6. Kolejny trening", d: "Pętla wraca na start i nakręca regularność. Bonus: +2 WRONY za 3 dni aktywne, +4 WRONY za 5." }
  ];
  const nodes = $$(".node");
  let step = 0;
  let timer = null;

  const setStep = (i) => {
    step = i;
    nodes.forEach((n, k) => n.classList.toggle("active", k === i));
    $("#step-title").textContent = STEPS[i].t;
    $("#step-text").textContent = STEPS[i].d;
  };
  const restartTimer = () => {
    if (reduceMotion) return;
    clearInterval(timer);
    timer = setInterval(() => setStep((step + 1) % STEPS.length), 3500);
  };
  nodes.forEach((n, k) => {
    n.addEventListener("click", () => { setStep(k); restartTimer(); });
    n.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setStep(k); restartTimer(); }
    });
  });
  setStep(0);
  restartTimer();

  /* ---- Scena (lewy ekran) reaguje na przewijanie prawej strony ---- */
  const sceneMap = {
    "aktualnosci": "phone",
    "o-aplikacji": "loop",
    "kluby": "club",
    "partnerzy": "coupon",
    "wspieram": "coupon"
  };
  const panels = $$(".panel");
  const showPanel = (key) => panels.forEach((p) => p.classList.toggle("active", p.dataset.panel === key));

  if ("IntersectionObserver" in window) {
    const sceneObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && sceneMap[en.target.id]) showPanel(sceneMap[en.target.id]);
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    Object.keys(sceneMap).forEach((id) => {
      const el = document.getElementById(id);
      if (el) sceneObs.observe(el);
    });
  }

  /* ---- Animacje wejścia kafelków ---- */
  const revealEls = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("in"));
  } else {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => revealObs.observe(el));
  }

  /* ---- Kluby: zakładki, filtr pozycji, kadra ---- */
  const clubs = window.CLUBS || [];
  const POSITIONS = [
    ["Wszyscy", "Wszyscy"], ["Bramkarz", "Bramkarze"], ["Obrońca", "Obrońcy"],
    ["Pomocnik", "Pomocnicy"], ["Napastnik", "Napastnicy"]
  ];
  let clubIdx = 0;
  let pos = "Wszyscy";
  const tabs = $("#club-tabs");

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
        <img src="${esc(p.photo || LOGO_MARK)}" alt="" width="64" height="64"
             onerror="this.onerror=null;this.src='${LOGO_MARK}'">
        <strong>${esc(p.name)}</strong>
        <div class="pos">${esc(p.position)}</div>
        <div class="pos">Rocznik ${esc(p.year)} · nr ${esc(p.number)}</div>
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
})();
