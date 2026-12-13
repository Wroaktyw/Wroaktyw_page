/* WROAKTYW · app.js
   Menu sekcji, klimaty po lewej, treść po prawej, Pętla WROAKTYW,
   Aktualności (SZKIC), Kluby (PRZYKŁAD), okna, motyw. */
(() => {
  const root = document.documentElement;
  const LOGO_MARK = "assets/01_WROAKTYW_Logo_znak.svg";
  const ORDER = ["aktualnosci", "o-aplikacji", "kluby", "partnerzy", "wspieram"];
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---- Motyw Jasny / Ciemny ---- */
  const applyTheme = (t) => {
    root.dataset.theme = t;
    $$(".theme-toggle").forEach((b) =>
      b.setAttribute("aria-label", t === "dark" ? "Przełącz na tryb jasny" : "Przełącz na tryb ciemny"));
    try { localStorage.setItem("wroaktyw-theme", t); } catch (e) {}
  };
  applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
  $$(".theme-toggle").forEach((b) =>
    b.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark")));

  /* ---- Komunikaty, okna ---- */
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

  /* ---- Przełączanie sekcji: menu i przyciski „Dalej” ---- */
  const side = $("#side");
  let current = "aktualnosci";

  const stopLoop = () => clearInterval(loopTimer);
  const setActive = (key, { push = true } = {}) => {
    if (!ORDER.includes(key)) key = ORDER[0];
    current = key;
    side.dataset.mood = key;
    $$(".menu-item").forEach((b) => {
      if (b.dataset.key === key) b.setAttribute("aria-current", "page");
      else b.removeAttribute("aria-current");
    });
    $$(".art").forEach((a) => a.classList.toggle("is-active", a.dataset.art === key));
    $$(".pane").forEach((p) => p.classList.toggle("is-active", p.dataset.pane === key));
    if (push) history.replaceState(null, "", "#" + key);
    if (key === "o-aplikacji") restartLoop(); else stopLoop();
    if (!reduceMotion) window.scrollTo({ top: 0, behavior: "smooth" });
    else window.scrollTo(0, 0);
  };

  $$(".menu-item").forEach((b) => b.addEventListener("click", () => setActive(b.dataset.key)));
  $$("[data-go]").forEach((b) => b.addEventListener("click", () => setActive(b.dataset.go)));
  window.addEventListener("hashchange", () => {
    const h = location.hash.slice(1);
    if (ORDER.includes(h) && h !== current) setActive(h, { push: false });
  });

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
  $("#news-grid").innerHTML = news.map((n, i) => `
    <article class="card news-card ${i === 0 ? "wide" : ""}" role="button" tabindex="0" data-id="${esc(n.id)}">
      <div class="meta"><span>${esc(n.date)}</span><span>${esc(n.category)}</span></div>
      <span class="badge">SZKIC</span>
      <h3>${esc(n.title)}</h3>
      <p>${esc(n.excerpt)}</p>
    </article>`).join("");
  $$(".news-card").forEach((card) => {
    const item = () => news.find((n) => n.id === card.dataset.id);
    card.addEventListener("click", () => openArticle(item()));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openArticle(item()); }
    });
  });
  if (news[0]) {
    const latest = $("#latest-news");
    latest.innerHTML = `<div class="card"><p class="label">Najnowszy wpis</p><span class="badge">SZKIC</span>
      <h2 style="font-size:1.8rem;color:#FFFFFF">${esc(news[0].title)}</h2>
      <p style="color:#FFFFFF">${esc(news[0].excerpt)}</p></div>`;
    latest.addEventListener("click", (e) => { e.preventDefault(); openArticle(news[0]); });
  }
  $("#copy-link").addEventListener("click", async () => {
    const url = location.href.split("#")[0] + "#aktualnosci";
    try { await navigator.clipboard.writeText(url); showToast("Link skopiowany."); }
    catch (e) { showToast("Nie udało się skopiować. Skopiuj adres z paska przeglądarki."); }
  });

  /* ---- Pętla WROAKTYW: węzły w klimacie + opis po prawej ---- */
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
  let loopTimer = null;

  const setStep = (i) => {
    step = i;
    nodes.forEach((n, k) => n.classList.toggle("is-active", k === i));
    $("#step-title").textContent = STEPS[i].t;
    $("#step-text").textContent = STEPS[i].d;
  };
  function restartLoop() {
    clearInterval(loopTimer);
    if (reduceMotion) return;
    loopTimer = setInterval(() => setStep((step + 1) % STEPS.length), 3500);
  }
  nodes.forEach((n, k) => {
    n.addEventListener("click", () => { setStep(k); restartLoop(); });
    n.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setStep(k); restartLoop(); }
    });
  });
  setStep(0);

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

  /* ---- Start: sekcja z adresu #hash albo pierwsza ---- */
  const initial = location.hash.slice(1);
  setActive(ORDER.includes(initial) ? initial : ORDER[0], { push: false });
})();
