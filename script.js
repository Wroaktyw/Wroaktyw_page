/* ==========================================================
   WROAKTYW · script.js (Apple-grade Edition)
   Obsługa nawigacji mobilnej, interaktywnej Pętli WROAKTYW,
   animacji Apple Reveal oraz podstron (kalkulator, kluby, aktualności).
   ========================================================== */

document.documentElement.classList.add('js');

const initWroaktyw = () => {
  const LOGO_MARK = 'assets/01_WROAKTYW_Logo_znak.svg';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* 1. Sticky Header shadow */
  const header = document.querySelector('.site-header');
  if (header) {
    const onScrollHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScrollHeader, { passive: true });
    onScrollHeader();
  }

  /* 2. Menu mobilne (Android & iOS friendly) */
  const menuBtn = document.querySelector('.menu-toggle');
  const menuMobile = document.getElementById('menu-mobile');
  if (menuBtn && menuMobile) {
    const closeMenu = () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuMobile.classList.remove('is-open');
    };
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      menuMobile.classList.toggle('is-open', !expanded);
    });
    document.addEventListener('click', (e) => {
      if (menuMobile.classList.contains('is-open') && !menuMobile.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuMobile.classList.contains('is-open')) {
        closeMenu();
      }
    });
  }

  /* 3. Animacje wejścia (Apple IntersectionObserver + fallback dla Android WebView) */
  const reveals = document.querySelectorAll('.reveal');
  const showAllReveals = () => reveals.forEach((el) => el.classList.add('in'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -16px 0px' });
    reveals.forEach((el) => io.observe(el));
    setTimeout(showAllReveals, 1200);
  } else {
    showAllReveals();
  }

  /* 4. Delikatne unoszenie karty podglądu w Hero podczas scrolla */
  const heroStage = document.getElementById('hero-phone-stage');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroStage && !prefersReduced) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 700) {
        const shift = Math.min(y * -0.04, 0);
        heroStage.style.transform = `translateY(${shift}px)`;
      }
    }, { passive: true });
  }

  /* 5. Interaktywna Pętla WROAKTYW (index.html) */
  const stepButtons = document.querySelectorAll('[data-loop-step]');
  const screenDisplay = document.getElementById('loop-screen-display');

  const loopScreens = [
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 1 · SYNCHRONIZACJA</span>
          <strong>Aktywność</strong>
        </div>
        <div class="sim-hero-box">
          <span class="sim-big-emoji" aria-hidden="true">⌚</span>
          <h4>Apple Zdrowie / Health Connect</h4>
          <p>Automatyczny odczyt treningu z GPS lub czujników zegarka (63 sporty w 10 kategoriach).</p>
        </div>
        <div class="sim-row-card">
          <span>Minimalny czas wysiłku</span>
          <strong>15 min</strong>
        </div>
        <div class="sim-row-card">
          <span>Kroki i wpisy ręczne</span>
          <strong>0 WRON</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 2 · PRZELICZNIK WRON</span>
          <strong>+1,5 WRONY</strong>
        </div>
        <div class="sim-hero-box is-navy">
          <span class="sim-big-num">24 WRONY</span>
          <h4>Twoje aktualne Saldo</h4>
          <p>45 min biegu = 3 pełne bloki po 15 min (3 × 0,5 WRONY).</p>
        </div>
        <div class="sim-row-card">
          <span>Dzienny limit z ruchu</span>
          <strong>1,5 / 3 WRONY</strong>
        </div>
        <div class="sim-row-card">
          <span>Stawka: marsz / rower / siłownia</span>
          <strong>0,5 WRONY / 30 min</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 3 · RYWALIZACJA</span>
          <strong>Liga Złota</strong>
        </div>
        <div class="sim-hero-box">
          <span class="sim-big-emoji" aria-hidden="true">🏆</span>
          <h4>Strefa awansu i voucherów ligowych</h4>
          <p>Wymiana WRON na vouchery obniża Saldo, ale nie obniża wyniku w Lidze.</p>
        </div>
        <div class="sim-row-card">
          <span>1. Michał K.</span>
          <strong>47 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>2. Ty (Agnieszka B.)</span>
          <strong>44 WRONY</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 4 · KATALOG KORZYŚCI</span>
          <strong>Rabat -15% w lokalnej restauracji</strong>
        </div>
        <div class="sim-coupon-card">
          <div class="sim-coupon-top">
            <span class="sim-coupon-kicker">OFERTA PARTNERA · WRONKI</span>
            <span class="sim-coupon-cost">10 WRON</span>
          </div>
          <h4>Rabat -15% na zamówienie</h4>
          <p>Jednorazowy kupon ważny 30 dni u lokalnego partnera.</p>
          <div class="sim-coupon-foot">
            <span>Realizacja przy kasie</span>
            <strong>Kod QR</strong>
          </div>
        </div>
        <div class="sim-row-card">
          <span>Pozostałe Saldo po wymianie</span>
          <strong>14 WRON</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 5 · REALIZACJA U PARTNERA</span>
          <strong>Kod QR</strong>
        </div>
        <div class="sim-hero-box">
          <div class="sim-qr-card" aria-hidden="true">
            <svg width="96" height="96" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
              <!-- Top-left finder -->
              <path fill="#170668" d="M0 0h7v7H0V0zm1 1v5h5V1H1zm1 1h3v3H2V2z"/>
              <!-- Top-right finder -->
              <path fill="#170668" d="M18 0h7v7h-7V0zm1 1v5h5V1h-5zm1 1h3v3h-3V2z"/>
              <!-- Bottom-left finder -->
              <path fill="#170668" d="M0 18h7v7H0v-7zm1 1v5h5v-5H1zm1 1h3v3H2v-3z"/>
              <!-- Timing & Data modules -->
              <path fill="#170668" d="M8 0h2v1H8V0zm3 0h1v2h-1V0zm2 0h2v1h-2V0zm3 0h1v3h-1V0zM9 2h1v2H9V2zm2 1h3v1h-3V3zm4 1h2v1h-2V4zM8 5h2v2H8V5zm3 1h1v1h-1V6zm2 0h2v2h-2V6zm3 0h1v1h-1V6zM0 8h1v2H0V8zm2 0h2v1H2V8zm3 0h1v3H5V8zm2 1h2v1H7V9zm3 0h1v2h-1V9zm2-1h2v1h-2V8zm3 1h3v1h-3V9zm4-1h2v2h-2V8zm3 0h3v1h-3V8zM1 11h3v1H1v-1zm5 0h1v2H6v-2zm2 0h2v2H8v-2zm3 1h2v1h-2v-1zm3-1h1v3h-1v-3zm2 1h2v1h-2v-1zm3-1h2v2h-2v-2zm3 1h2v1h-2v-1zM0 13h2v2H0v-2zm3 1h2v1H3v-1zm4 0h1v2H7v-2zm2 0h3v1H9v-1zm4 1h2v1h-2v-1zm3-1h1v2h-1v-2zm2 1h3v1h-3v-1zm4-1h3v2h-3v-2zM1 16h2v1H1v-1zm3 0h2v1H4v-1zm4 0h1v1H8v-1zm2 0h2v2h-2v-2zm3 0h2v1h-2v-1zm4 0h4v1h-4v-1zm5 0h3v1h-3v-1zM8 18h1v3H8v-3zm2 1h2v1h-2v-1zm3-1h2v2h-2v-2zm3 0h5v5h-5v-5zm1 1v3h3v-3h-3zm1 1h1v1h-1v-1zm4-2h3v1h-3v-1zm0 2h2v2h-2v-2zM8 22h2v1H8v-1zm3-1h1v4h-1v-4zm2 1h2v3h-2v-3zm3 2h2v1h-2v-1zm3 0h3v1h-3v-1zm4-1h2v2h-2v-2z"/>
            </svg>
          </div>
          <h4>Kod: WRK-842</h4>
          <p>Sprzedawca skanuje kod QR, w panelu klika „Zrealizowane” i potwierdza „Tak”.</p>
        </div>
        <div class="sim-row-card">
          <span>Status kuponu</span>
          <strong style="color:#5A09BD">Aktywny</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 6 · BONUSY I REGULARNOŚĆ</span>
          <strong>Seria 5 dni</strong>
        </div>
        <div class="sim-hero-box is-navy">
          <span class="sim-big-num">+2 WRONY</span>
          <h4>Bonus za 5 dni aktywnych</h4>
          <p>Dodatkowe WRONY za 3 i 5 dni treningowych w tygodniu oraz Złote Punkty na trasie.</p>
        </div>
        <div class="sim-row-card">
          <span>Bonus za 3 dni aktywne</span>
          <strong>+1 WRONA</strong>
        </div>
        <div class="sim-row-card">
          <span>Złoty Punkt (promień 20 m)</span>
          <strong>+1 WRONA na trasie</strong>
        </div>
      </div>
    `
  ];

  if (stepButtons.length) {
    // Wstrzyknij widok szczegółowy bezpośrednio pod treścią każdego kroku (dla widoku mobilnego)
    stepButtons.forEach((btn, i) => {
      const infoBox = btn.querySelector('.step-info');
      if (infoBox && !infoBox.querySelector('.step-inline-preview')) {
        const inlineWrap = document.createElement('div');
        inlineWrap.className = 'step-inline-preview';
        inlineWrap.innerHTML = loopScreens[i] || '';
        infoBox.appendChild(inlineWrap);
      }
    });

    const activateStep = (btn, moveFocus = false) => {
      const idx = Number(btn.getAttribute('data-loop-step')) || 0;
      stepButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      if (moveFocus) btn.focus();
      if (screenDisplay) {
        screenDisplay.innerHTML = loopScreens[idx] || loopScreens[0];
      }
    };

    stepButtons.forEach((btn, i) => {
      btn.addEventListener('click', () => activateStep(btn));
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          activateStep(stepButtons[(i + 1) % stepButtons.length], true);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          activateStep(stepButtons[(i - 1 + stepButtons.length) % stepButtons.length], true);
        }
      });
    });
  }

  /* 6. Kalkulator WRON (index.html) */
  const calcBox = document.getElementById('kalkulator');
  if (calcBox) {
    const minsInput = document.getElementById('calc-min');
    const minsOut = document.getElementById('calc-min-out');
    const outSession = document.getElementById('res-session');
    const outWeek = document.getElementById('res-week');
    const outMonth = document.getElementById('res-month');
    const outBonusNote = document.getElementById('res-bonus-note');

    const formatWron = (halves) => {
      if (halves === 2) return '1 WRONA';
      if (halves % 2 !== 0) {
        const val = (halves / 2).toFixed(1).replace('.', ',');
        return `${val} WRONY`;
      }
      const n = halves / 2;
      const mod10 = n % 10;
      const mod100 = n % 100;
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return `${n} WRONY`;
      }
      return `${n} WRON`;
    };

    const recalc = () => {
      const sport = calcBox.querySelector('input[name="disc"]:checked')?.value || 'run';
      const daysRadio = calcBox.querySelector('input[name="days"]:checked');
      const daysSelect = document.getElementById('calc-days');
      const days = Number(daysRadio ? daysRadio.value : (daysSelect ? daysSelect.value : 3));
      const mins = Number(minsInput?.value || 45);

      if (minsInput) {
        const minVal = Number(minsInput.min || 15);
        const maxVal = Number(minsInput.max || 120);
        const pct = ((mins - minVal) / (maxVal - minVal)) * 100;
        minsInput.style.setProperty('--pct', `${pct}%`);
      }
      if (minsOut) minsOut.textContent = `${mins} min`;

      // Liczymy w półwronach (liczby całkowite, bez błędów zaokrągleń)
      let perSessionHalves = 0;
      if (mins >= 15) {
        if (sport === 'run') {
          perSessionHalves = Math.min(6, Math.floor(mins / 15)); // 0,5 / 15 min, maks. 3 WRONY
        } else if (sport === 'gym') {
          perSessionHalves = Math.min(4, Math.floor(mins / 30)); // 0,5 / 30 min, maks. 2 WRONY
        } else {
          perSessionHalves = Math.min(6, Math.floor(mins / 30)); // 0,5 / 30 min, maks. 3 WRONY
        }
      }
      const bonusHalves = days >= 5 ? 4 : days >= 3 ? 2 : 0; // +2 lub +1 WRONA
      const weekHalves = perSessionHalves * days + bonusHalves;
      const monthHalves = weekHalves * 4;

      if (outSession) outSession.textContent = formatWron(perSessionHalves);
      if (outWeek) outWeek.textContent = formatWron(weekHalves);
      if (outMonth) outMonth.textContent = formatWron(monthHalves);
      if (outBonusNote) {
        outBonusNote.textContent = bonusHalves > 0
          ? `W tym +${formatWron(bonusHalves)} bonusu tygodniowego`
          : 'Dodaj 3. dzień treningu, aby odblokować bonus +1 WRONA';
      }
    };

    calcBox.addEventListener('input', recalc);
    calcBox.addEventListener('change', recalc);
    recalc();
  }

  /* 7. Aktualności (aktualnosci.html + data-news.js) */
  const newsGrid = document.getElementById('news-grid');
  const articleDialog = document.getElementById('article-dialog');
  if (newsGrid && window.NEWS) {
    const NOTE = 'Treść poglądowa, nie opublikowany komunikat.';
    const news = (window.NEWS || []).slice().sort((a, b) => b.date.localeCompare(a.date));

    const openArticle = (n) => {
      if (!n || !articleDialog) return;
      const bodyEl = document.getElementById('article-body');
      if (bodyEl) {
        bodyEl.innerHTML = `
          <div class="meta"><span>${esc(n.date)}</span><span>·</span><span>${esc(n.category)}</span></div>
          <span class="badge">SZKIC</span>
          <p class="notice" style="margin-top:10px">${NOTE}</p>
          <h2 id="article-title" style="font-size:1.75rem;margin:12px 0">${esc(n.title)}</h2>
          <div style="display:grid;gap:12px;color:var(--ink-2);line-height:1.55">
            ${n.body.map((p) => `<p style="margin:0">${esc(p)}</p>`).join('')}
          </div>`;
      }
      if (typeof articleDialog.showModal === 'function') {
        try {
          articleDialog.showModal();
        } catch (e) {
          articleDialog.setAttribute('open', '');
          articleDialog.classList.add('is-open-fallback');
        }
      } else {
        articleDialog.setAttribute('open', '');
        articleDialog.classList.add('is-open-fallback');
      }
    };

    newsGrid.innerHTML = news.map((n, i) => `
      <article class="news-card ${i === 0 ? 'is-featured' : ''}" role="button" tabindex="0" data-id="${esc(n.id)}">
        <div>
          <div class="meta"><span>${esc(n.date)}</span><span>·</span><span>${esc(n.category)}</span></div>
          <span class="badge">SZKIC</span>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
        </div>
        <span class="news-read-more">Czytaj wpis →</span>
      </article>`).join('');

    newsGrid.querySelectorAll('.news-card').forEach((card) => {
      const item = () => news.find((n) => n.id === card.dataset.id);
      card.addEventListener('click', () => openArticle(item()));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArticle(item());
        }
      });
    });

    document.querySelectorAll('[data-close]').forEach((b) => {
      b.addEventListener('click', () => {
        const dlg = b.closest('dialog');
        if (!dlg) return;
        if (typeof dlg.close === 'function' && dlg.open) {
          try { dlg.close(); } catch (e) {}
        }
        dlg.removeAttribute('open');
        dlg.classList.remove('is-open-fallback');
      });
    });

    const copyBtn = document.getElementById('copy-link');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const url = location.href.split('#')[0];
        try {
          await navigator.clipboard.writeText(url);
          window.showWroToast('Link do aktualności skopiowany.');
        } catch (e) {
          window.showWroToast('Skopiuj adres z paska przeglądarki.');
        }
      });
    }
  }

  /* 8. Kluby WZPN (kluby.html + data-clubs.js) */
  const clubTabsEl = document.getElementById('club-tabs');
  const posFiltersEl = document.getElementById('pos-filters');
  const playerGridEl = document.getElementById('player-grid');
  if (clubTabsEl && posFiltersEl && playerGridEl && window.CLUBS) {
    const clubs = window.CLUBS || [];
    const POSITIONS = [
      ['Wszyscy', 'Wszyscy'],
      ['Bramkarz', 'Bramkarze'],
      ['Obrońca', 'Obrońcy'],
      ['Pomocnik', 'Pomocnicy'],
      ['Napastnik', 'Napastnicy']
    ];
    let clubIdx = 0;
    let pos = 'Wszyscy';

    clubTabsEl.innerHTML = clubs.map((c, i) =>
      `<button class="club-tab" role="tab" type="button" aria-selected="${i === 0}" data-i="${i}">${esc(c.name)}</button>`).join('');
    posFiltersEl.innerHTML = POSITIONS.map(([v, label]) =>
      `<button class="filter-btn" type="button" aria-pressed="${v === pos}" data-pos="${v}">${label}</button>`).join('');

    const renderClub = () => {
      const c = clubs[clubIdx];
      if (!c) return;
      clubTabsEl.querySelectorAll('.club-tab').forEach((b, i) => b.setAttribute('aria-selected', String(i === clubIdx)));
      const nameEl = document.getElementById('club-name');
      const metaEl = document.getElementById('club-meta');
      const descEl = document.getElementById('club-desc');
      if (nameEl) nameEl.textContent = `${c.name} (PRZYKŁAD)`;
      if (metaEl) metaEl.textContent = `Klasa rozgrywkowa: ${c.league}`;
      if (descEl) descEl.textContent = c.description;

      posFiltersEl.querySelectorAll('.filter-btn').forEach((b) =>
        b.setAttribute('aria-pressed', String(b.dataset.pos === pos)));

      const list = c.players.filter((p) => pos === 'Wszyscy' || p.position === pos);
      playerGridEl.innerHTML = list.length ? list.map((p) => `
        <div class="player">
          <img src="${esc(p.photo || LOGO_MARK)}" alt="" onerror="this.onerror=null;this.src='${LOGO_MARK}'">
          <p style="font-weight:700;margin-bottom:2px">${esc(p.name)}</p>
          <p class="pos">${esc(p.position)}</p>
          <p class="pos">Rocznik ${esc(p.year)} · nr ${esc(p.number)}</p>
        </div>`).join('')
        : `<p class="muted small">Brak zawodników na tej pozycji w przykładowych danych.</p>`;
    };

    clubTabsEl.addEventListener('click', (e) => {
      const b = e.target.closest('.club-tab');
      if (!b) return;
      clubIdx = Number(b.dataset.i);
      renderClub();
    });
    posFiltersEl.addEventListener('click', (e) => {
      const b = e.target.closest('.filter-btn');
      if (!b) return;
      pos = b.dataset.pos;
      renderClub();
    });
    renderClub();
  }


  /* 10. Przyciski pobierania aplikacji (App Store / Google Play) */
  document.querySelectorAll('[data-store-soon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const store = btn.getAttribute('data-store-soon') || 'sklepie';
      window.showWroToast(`Aplikacja WROAKTYW w ${store} zostanie udostępniona wraz ze startem pilotażu we Wronkach.`);
    });
  });

  /* 9. Helper Toast */
  window.showWroToast = (msg) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window._wroToastTimer);
    window._wroToastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };
};
if (document.readyState === 'complete') {
  initWroaktyw();
} else {
  document.addEventListener('DOMContentLoaded', initWroaktyw);
}
