/* WROAKTYW · app.js
   Menu mobilne, komunikat pilotażu, okna, Aktualności (SZKIC),
   Pętla WROAKTYW (węzły + automatyczne przełączanie), Kluby (PRZYKŁAD). */
(() => {
  const LOGO_MARK = "assets/01_WROAKTYW_Logo_znak.svg";
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Menu mobilne ---- */
  const menuBtn = $("#menu-btn");
  const mobileMenu = $("#mobile-menu");
  menuBtn.addEventListener("click", () => {
    const hidden = mobileMenu.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!hidden));
  });
  $$("#mobile-menu a").forEach((a) => a.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---- Komunikat i okna ---- */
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
      <div class="mb-3 flex flex-wrap gap-3 text-sm text-navy/60"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <p class="notice">${NOTE}</p>
      <h2 class="text-3xl font-bold tracking-tight">${esc(n.title)}</h2>
      <div class="mt-4 grid gap-3 text-navy/80">${n.body.map((p) => `<p>${esc(p)}</p>`).join("")}</div>`;
    articleDialog.showModal();
  };

  $("#news-grid").innerHTML = news.map((n, i) => `
    <article class="card cursor-pointer ${i === 0 ? "md:col-span-3" : ""}" role="button" tabindex="0" data-id="${esc(n.id)}">
      <div class="mb-3 flex flex-wrap gap-3 text-sm text-navy/60"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <h3 class="text-xl font-bold">${esc(n.title)}</h3>
      <p class="mt-2 text-navy/70">${esc(n.excerpt)}</p>
    </article>`).join("");
  $$("#news-grid .card").forEach((card) => {
    const item = () => news.find((n) => n.id === card.dataset.id);
    card.addEventListener("click", () => openArticle(item()));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(item()); }
    });
  });

  if (news[0]) {
    const latest = $("#latest-news");
    latest.innerHTML = `
      <div class="card grid gap-3 border-0 bg-magenta text-white md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p class="text-sm font-bold uppercase tracking-widest text-white/80">Najnowszy wpis</p>
          <h3 class="mt-1 text-2xl font-bold">${esc(news[0].title)}</h3>
          <p class="mt-1 text-white/90">${esc(news[0].excerpt)}</p>
        </div>
        <span class="badge self-start md:self-center">SZKIC</span>
      </div>`;
    latest.addEventListener("click", (e) => { e.preventDefault(); openArticle(news[0]); });
  }
  $("#copy-link").addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#aktualnosci";
    try { await navigator.clipboard.writeText(url); showToast("Link skopiowany."); }
    catch (e) { showToast("Nie udało się skopiować. Skopiuj adres z paska przeglądarki."); }
  });

  /* ---- Pętla WROAKTYW ---- */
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
  let visible = false;

  const setStep = (i) => {
    step = i;
    nodes.forEach((n, k) => n.classList.toggle("is-active", k === i));
    $("#step-title").textContent = STEPS[i].t;
    $("#step-text").textContent = STEPS[i].d;
  };
  const stopLoop = () => { clearInterval(timer); timer = null; };
  const startLoop = () => {
    if (reduceMotion || timer || !visible) return;
    timer = setInterval(() => setStep((step + 1) % STEPS.length), 3500);
  };
  nodes.forEach((n, k) => {
    const pick = () => { stopLoop(); setStep(k); startLoop(); };
    n.addEventListener("click", pick);
    n.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); }
    });
  });
  setStep(0);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        visible = en.isIntersecting;
        if (visible) startLoop(); else stopLoop();
      });
    }, { threshold: 0.4 }).observe($("#loop"));
  }

  /* ---- Kluby (PRZYKŁAD) ---- */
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
      <div class="rounded-2xl bg-paper p-4 text-center">
        <img class="mx-auto mb-2 h-16 w-16 object-contain" src="${esc(p.photo || LOGO_MARK)}" alt=""
             onerror="this.onerror=null;this.src='${LOGO_MARK}'">
        <p class="font-bold">${esc(p.name)}</p>
        <p class="text-sm text-navy/60">${esc(p.position)}</p>
        <p class="text-sm text-navy/60">Rocznik ${esc(p.year)} · nr ${esc(p.number)}</p>
      </div>`).join("")
      : `<p class="col-span-full text-navy/60">Brak zawodników na tej pozycji w przykładowych danych.</p>`;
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
