/* ==========================================================
   WROAKTYW · script.js (Apple-grade Edition)
   Obsługa nawigacji mobilnej, interaktywnej Pętli WROAKTYW,
   animacji Apple Reveal oraz podstron (kalkulator, kluby, aktualności).
   ========================================================== */

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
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

  /* 2. Menu mobilne */
  const menuBtn = document.querySelector('.menu-toggle');
  const menuMobile = document.getElementById('menu-mobile');
  if (menuBtn && menuMobile) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      menuMobile.classList.toggle('is-open', !expanded);
    });
    document.addEventListener('click', (e) => {
      if (!menuMobile.contains(e.target) && !menuBtn.contains(e.target)) {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuMobile.classList.remove('is-open');
      }
    });
  }

  /* 3. Animacje wejścia (Apple IntersectionObserver) */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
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
          <p>Automatyczny odczyt treningu z GPS lub czujników zegarka.</p>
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
          <strong>+3 WRONY</strong>
        </div>
        <div class="sim-hero-box is-navy">
          <span class="sim-big-num">48 WRON</span>
          <h4>Twoje aktualne Saldo</h4>
          <p>45 min biegu = 3 pełne bloki po 15 min.</p>
        </div>
        <div class="sim-row-card">
          <span>Dzienny limit z ruchu</span>
          <strong>3 / 6 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>Stawka: marsz / rower / siłownia</span>
          <strong>1 WRONA / 30 min</strong>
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
          <strong>94 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>2. Ty (Agnieszka B.)</span>
          <strong>88 WRON</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 4 · KATALOG KORZYŚCI</span>
          <strong>Rabat -15% w lokalnej restauracji</strong>
        </div>
        <div class="sim-hero-box">
          <span class="sim-big-emoji" aria-hidden="true">🎟️</span>
          <h4>Lokalny Partner · Wronki</h4>
          <p>Jednorazowy kupon z Katalogu korzyści u partnerów z Wronek.</p>
        </div>
        <div class="sim-row-card">
          <span>Koszt wymiany</span>
          <strong>20 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>Pozostałe Saldo po wymianie</span>
          <strong>28 WRON</strong>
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
          <div class="sim-qr-box" aria-hidden="true"></div>
          <h4>Kod: WRK-842</h4>
          <p>Pokaż przy kasie — partner zatwierdza kod jednym skanem.</p>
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
          <span class="sim-big-num">+4 WRONY</span>
          <h4>Bonus za 5 dni aktywnych</h4>
          <p>Dodatkowe WRONY za 3 i 5 dni treningowych w tygodniu oraz Złote Punkty na trasie.</p>
        </div>
        <div class="sim-row-card">
          <span>Bonus za 3 dni aktywne</span>
          <strong>+2 WRONY</strong>
        </div>
        <div class="sim-row-card">
          <span>Złoty Punkt (promień 20 m)</span>
          <strong>Aktywny na trasie</strong>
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

    const formatWron = (n) => {
      if (n === 1) return '1 WRONA';
      const mod10 = n % 10;
      const mod100 = n % 100;
      if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
        return `${n} WRONY`;
      }
      return `${n} WRON`;
    };

    const recalc = () => {
      const sport = calcBox.querySelector('input[name="disc"]:checked')?.value || 'run';
      const days = Number(calcBox.querySelector('input[name="days"]:checked')?.value || 3);
      const mins = Number(minsInput?.value || 45);

      if (minsInput) {
        const minVal = Number(minsInput.min || 15);
        const maxVal = Number(minsInput.max || 120);
        const pct = ((mins - minVal) / (maxVal - minVal)) * 100;
        minsInput.style.setProperty('--pct', `${pct}%`);
      }
      if (minsOut) minsOut.textContent = `${mins} min`;

      let perSession = 0;
      if (mins >= 15) {
        if (sport === 'run') {
          perSession = Math.min(6, Math.floor(mins / 15));
        } else if (sport === 'gym') {
          perSession = Math.min(4, Math.floor(mins / 30));
        } else {
          perSession = Math.min(6, Math.floor(mins / 30));
        }
      }
      const bonus = days >= 5 ? 4 : days >= 3 ? 2 : 0;
      const weekTotal = perSession * days + bonus;
      const monthTotal = weekTotal * 4;

      if (outSession) outSession.textContent = formatWron(perSession);
      if (outWeek) outWeek.textContent = formatWron(weekTotal);
      if (outMonth) outMonth.textContent = formatWron(monthTotal);
      if (outBonusNote) {
        outBonusNote.textContent = bonus > 0
          ? `W tym +${formatWron(bonus)} bonusu tygodniowego`
          : 'Dodaj 3. dzień treningu, aby odblokować bonus +2 WRONY';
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
        articleDialog.showModal();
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
      b.addEventListener('click', () => b.closest('dialog')?.close());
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

  /* 9. Helper Toast */
  window.showWroToast = (msg) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window._wroToastTimer);
    window._wroToastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };
});
