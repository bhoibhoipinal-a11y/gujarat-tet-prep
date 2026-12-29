/* ==========================================================================
   App Controller — Routing, Exam Switcher, Theme, Modal, Toast & SW Init
   ========================================================================== */

window.TETApp = (function () {
  let activeView = 'home';

  function getActiveExam() {
    return window.TETStorage.getSettings().activeExam === 'tet2' ? 'tet2' : 'tet1';
  }

  function applyThemeAndExam() {
    const settings = window.TETStorage.getSettings();
    const examId = settings.activeExam === 'tet2' ? 'tet2' : 'tet1';
    const theme = settings.theme === 'dark' ? 'dark' : 'light';

    document.documentElement.setAttribute('data-exam', examId);
    document.documentElement.setAttribute('data-theme', theme);

    const meta = document.getElementById('metaThemeColor');
    if (meta) meta.setAttribute('content', examId === 'tet2' ? '#3730a3' : '#0f766e');

    const sub = document.getElementById('brandSub');
    if (sub) sub.textContent = window.TET_CONFIG.exams[examId].shortTitle;

    document.querySelectorAll('[data-exam-switch]').forEach(btn => {
      const isAct = btn.dataset.examSwitch === examId;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });

    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun && moon) {
      sun.classList.toggle('hidden', theme === 'dark');
      moon.classList.toggle('hidden', theme !== 'dark');
    }
  }

  function refreshBadges() {
    const examId = getActiveExam();
    const mistakesMap = window.TETStorage.getMistakes(examId);
    const activeCount = Object.values(mistakesMap).filter(m => !m.mastered).length;

    ['desktopMistakeBadge', 'mobileMistakeBadge'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = String(activeCount);
      el.classList.toggle('hidden', activeCount === 0);
    });
  }

  function renderCurrentView() {
    const settings = window.TETStorage.getSettings();
    const examId = settings.activeExam === 'tet2' ? 'tet2' : 'tet1';
    const main = document.getElementById('mainContent');
    if (!main) return;

    const ctx = { examId, settings };

    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === activeView);
    });

    if (activeView === 'home') window.TETUI.renderHome(main, ctx);
    else if (activeView === 'pyq') window.TETUI.renderPYQ(main, ctx);
    else if (activeView === 'mistakes') window.TETUI.renderMistakes(main, ctx);
    else if (activeView === 'analytics') window.TETUI.renderAnalytics(main, ctx);
    else if (activeView === 'manage') window.TETUI.renderManage(main, ctx);

    if ((activeView === 'home' || activeView === 'analytics') && window.TETAds) {
      window.TETAds.mount(main, 'banner_320x50');
    }

    refreshBadges();
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'auto' : 'auto' });
  }

  function navigate(view) {
    activeView = view;
    renderCurrentView();
  }

  function switchExam(examId) {
    if (examId !== 'tet1' && examId !== 'tet2') return;
    if (getActiveExam() === examId) return;
    window.TETStorage.updateSettings({ activeExam: examId });
    applyThemeAndExam();
    renderCurrentView();
    toast(examId === 'tet1' ? 'TET-1 (ધોરણ 1–5) વર્કસ્પેસ સક્રિય થયું.' : 'TET-2 (ધોરણ 6–8) વર્કસ્પેસ સક્રિય થયું.', 'info');
  }

  function toggleTheme() {
    const cur = window.TETStorage.getSettings().theme === 'dark' ? 'dark' : 'light';
    window.TETStorage.updateSettings({ theme: cur === 'dark' ? 'light' : 'dark' });
    applyThemeAndExam();
  }

  function openModal({ title, html, actions = [] }) {
    const backdrop = document.getElementById('modalBackdrop');
    const box = document.getElementById('modalBox');
    if (!backdrop || !box) return;

    box.innerHTML = `
      <h3 id="modalTitle" class="modal-title">${title}</h3>
      <div>${html}</div>
      <div class="modal-actions">
        ${actions.map((a, idx) => `<button type="button" class="btn btn-sm ${a.cls || 'btn-secondary'}" data-modal-act="${idx}">${a.label}</button>`).join('')}
      </div>
    `;

    backdrop.classList.remove('hidden');

    const close = () => backdrop.classList.add('hidden');
    box.querySelectorAll('[data-modal-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = actions[Number(btn.dataset.modalAct)];
        close();
        if (act && typeof act.onClick === 'function') act.onClick();
      });
    });

    backdrop.onclick = (e) => {
      if (e.target === backdrop) close();
    };
  }

  function toast(message, type = 'info') {
    const host = document.getElementById('toastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    host.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2800);
  }

  function init() {
    applyThemeAndExam();

    document.querySelectorAll('[data-exam-switch]').forEach(btn => {
      btn.addEventListener('click', () => switchExam(btn.dataset.examSwitch));
    });

    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.view));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const backdrop = document.getElementById('modalBackdrop');
        if (backdrop && !backdrop.classList.contains('hidden')) {
          backdrop.classList.add('hidden');
        }
      }
    });

    renderCurrentView();

    // Register Service Worker for offline app-shell caching
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(err => {
        console.warn('SW register skipped:', err);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return { navigate, renderCurrentView, refreshBadges, openModal, toast, switchExam };
})();
