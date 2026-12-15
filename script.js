/* ==========================================================
   WROAKTYW · script.js
   Obsługa nawigacji mobilnej, interaktywnej Pętli WROAKTYW,
   animacji Apple Reveal oraz podstron (kalkulator, kluby, aktualności).
   ========================================================== */

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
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
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* 4. Delikatne unoszenie makiety telefonu w Hero podczas scrolla */
  const heroStage = document.getElementById('hero-phone-stage');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (heroStage && !prefersReduced) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 700) {
        const shift = Math.min(y * -0.05, 0);
        heroStage.style.transform = `translateY(${shift}px)`;
      }
    }, { passive: true });
  }

  /* 5. Interaktywna Pętla WROAKTYW (6 kroków -> dynamiczny ekran telefonu) */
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
          <strong>+3 WRON</strong>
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
          <strong>1 WRON / 30 min</strong>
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
          <h4>Strefa awansu i nagród</h4>
          <p>Wymiana WRON na nagrody obniża Saldo, ale nie obniża wyniku w Lidze.</p>
        </div>
        <div class="sim-row-card">
          <span>1. Michał K.</span>
          <strong>94 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>2. Ty (Anna K.)</span>
          <strong>88 WRON</strong>
        </div>
      </div>
    `,
    `
      <div class="sim-view">
        <div class="sim-header">
          <span class="sim-badge">KROK 4 · KATALOG NAGRÓD</span>
          <strong>Kawa i ciasto</strong>
        </div>
        <div class="sim-hero-box">
          <span class="sim-big-emoji" aria-hidden="true">☕</span>
          <h4>Lokalny Partner · Wronki</h4>
          <p>Jednorazowy kupon rabatowy dostępny w Katalogu Nagród.</p>
        </div>
        <div class="sim-row-card">
          <span>Koszt wymiany</span>
          <strong>45 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>Pozostałe Saldo po wymianie</span>
          <strong>3 WRON</strong>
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
          <span class="sim-big-num">+4 WRON</span>
          <h4>Bonus za 5 dni aktywnych</h4>
          <p>Dodatkowe WRONY za 3 i 5 dni treningowych w tygodniu oraz Złote Punkty na trasie.</p>
        </div>
        <div class="sim-row-card">
          <span>Bonus za 3 dni aktywne</span>
          <strong>+2 WRON</strong>
        </div>
        <div class="sim-row-card">
          <span>Złoty Punkt (promień 20 m)</span>
          <strong>Aktywny na trasie</strong>
        </div>
      </div>
    `
  ];

  if (stepButtons.length && screenDisplay) {
    stepButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-loop-step')) || 0;
        stepButtons.forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        screenDisplay.innerHTML = loopScreens[idx] || loopScreens[0];
      });
    });
  }

  /* 6. Zachowana obsługa kalkulatora na podstronie jak-to-dziala.html */
  const calcForm = document.getElementById('wron-calc');
  if (calcForm) {
    const minsInput = document.getElementById('calc-mins');
    const minsOut = document.getElementById('calc-mins-val');
    const daysSelect = document.getElementById('calc-days');
    const outDay = document.getElementById('res-day');
    const outWeek = document.getElementById('res-week');
    const outBonus = document.getElementById('res-bonus');

    const recalc = () => {
      const sport = calcForm.querySelector('input[name="sport"]:checked')?.value || 'run';
      const mins = Number(minsInput?.value || 30);
      const days = Number(daysSelect?.value || 3);
      if (minsOut) minsOut.textContent = `${mins} min`;

      let perDay = 0;
      if (mins >= 15) {
        if (sport === 'run') {
          perDay = Math.min(6, Math.floor(mins / 15));
        } else if (sport === 'indoor') {
          perDay = Math.min(4, Math.floor(mins / 30));
        } else {
          perDay = Math.min(6, Math.floor(mins / 30));
        }
      }
      const bonus = days >= 5 ? 4 : days >= 3 ? 2 : 0;
      const weekTotal = perDay * days + bonus;

      if (outDay) outDay.textContent = `${perDay} WRON`;
      if (outBonus) outBonus.textContent = `+${bonus} WRON`;
      if (outWeek) outWeek.textContent = `${weekTotal} WRON`;
    };

    calcForm.addEventListener('input', recalc);
    calcForm.addEventListener('change', recalc);
    recalc();
  }

  /* 7. Zachowana obsługa zakładek klubów i filtrów na podstronach */
  const clubTabs = document.querySelectorAll('.club-tab');
  const clubPanels = document.querySelectorAll('.club-panel');
  if (clubTabs.length && clubPanels.length) {
    clubTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('aria-controls');
        clubTabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
        clubPanels.forEach((p) => { p.hidden = true; });
        tab.setAttribute('aria-selected', 'true');
        const panel = document.getElementById(target);
        if (panel) panel.hidden = false;
      });
    });
  }

  /* 8. Helper Toast */
  window.showWroToast = (msg) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window._wroToastTimer);
    window._wroToastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };
});
