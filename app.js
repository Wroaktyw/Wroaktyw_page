/* WROAKTYW · app.js: motyw, menu, aktualności, kluby, okna, komunikaty */
(() => {
  const root = document.documentElement;
  const LOGO_MARK = "assets/01_WROAKTYW_Logo_znak.svg";
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Motyw Jasny / Ciemny (zapamiętany w localStorage) ---- */
  const themeBtn = $("#theme-toggle");
  const applyTheme = (t) => {
    root.dataset.theme = t;
    themeBtn.setAttribute("aria-label", t === "dark" ? "Przełącz na tryb jasny" : "Przełącz na tryb ciemny");
    try { localStorage.setItem("wroaktyw-theme", t); } catch (e) {}
  };
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  themeBtn.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  /* ---- Menu mobilne ---- */
  const nav = document.querySelector(".nav");
  const menuBtn = document.querySelector(".menu-btn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }));

  /* ---- Komunikat pilotażu (App Store / Google Play) ---- */
  const toast = $("#toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
  };
  document.querySelectorAll("[data-store]").forEach((b) =>
    b.addEventListener("click", () => showToast("Aplikacja jest w pilotażu we Wronkach. Premiera wkrótce.")));

  /* ---- Zamykanie okien ---- */
  document.querySelectorAll("[data-close]").forEach((b) =>
    b.addEventListener("click", () => b.closest("dialog").close()));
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
      ${n.image ? `<img src="${esc(n.image)}" alt="" onerror="this.remove()" style="border-radius:14px;margin-bottom:12px">` : ""}
      ${n.body.map((p) => `<p>${esc(p)}</p>`).join("")}`;
    articleDialog.dataset.id = n.id;
    articleDialog.showModal();
  };

  const newsCard = (n, i) => `
    <article class="tile news-card ${i === 0 ? "w-4" : "w-2"}" role="button" tabindex="0" data-id="${esc(n.id)}">
      <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.excerpt)}</p>
    </article>`;

  const grid = $("#news-grid");
  grid.innerHTML = news.map(newsCard).join("");
  grid.querySelectorAll(".news-card").forEach((card) => {
    const find = () => news.find((n) => n.id === card.dataset.id);
    card.addEventListener("click", () => openArticle(find()));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(find()); }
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
      </div>`).join("") : `<p class="muted">Brak zawodników na tej pozycji w przykładowych danych.</p>`;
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
