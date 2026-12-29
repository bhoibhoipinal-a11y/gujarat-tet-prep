/* ==========================================================================
   Smart Live Exam Engine & Post-Test Result Review
   Supports: Timer, auto-submit, per-Q timing, Mark for Review, Palette
   (mobile drawer + desktop sticky sidebar), keyboard shortcuts, modals.
   ========================================================================== */

window.TETExam = (function () {
  let state = null;
  let timerInterval = null;
  let keyHandler = null;
  let lastResult = null;
  let reviewFilter = 'all';

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleQuestionOptions(q) {
    if (!q || !Array.isArray(q.options) || q.options.length !== 4) return q;
    const indices = [0, 1, 2, 3];
    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = indices[i];
      indices[i] = indices[j];
      indices[j] = tmp;
    }
    const newOptions = indices.map(i => q.options[i]);
    const newAnswer = indices.indexOf(Number(q.answer));
    return Object.assign({}, q, { options: newOptions, answer: newAnswer });
  }

  function start(config) {
    const questions = (config.questions || []).map(shuffleQuestionOptions);
    if (!questions.length) {
      window.TETApp.toast('આ વિભાગમાં હાલ કોઈ પ્રશ્નો ઉપલબ્ધ નથી.', 'warn');
      return;
    }

    const toastHost = document.getElementById('toastHost');
    if (toastHost) toastHost.innerHTML = '';

    // Proportional timer: 48 sec per Q (150 Qs = 120 min), min 3 min, max 120 min
    const computedSec = config.durationSec || Math.min(120 * 60, Math.max(180, questions.length * 48));

    state = {
      examId: config.examId,
      streamId: config.streamId || 'common',
      testType: config.testType || 'mock',
      testTitle: config.testTitle || 'મોક ટેસ્ટ',
      pyqYear: config.pyqYear || null,
      questions,
      answers: {},
      marked: {},
      timeSpentByQ: {},
      currentIndex: 0,
      remainingSec: computedSec,
      durationSec: computedSec,
      lastTickAt: Date.now(),
      startedAt: Date.now(),
      drawerOpen: false
    };

    const overlay = document.getElementById('examOverlay');
    const resultOverlay = document.getElementById('resultOverlay');
    resultOverlay.classList.add('hidden');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    startTimer();
    bindKeys();
    renderExam();
  }

  function flushCurrentQuestionTime() {
    if (!state) return;
    const now = Date.now();
    const delta = Math.max(0, (now - state.lastTickAt) / 1000);
    state.lastTickAt = now;
    const q = state.questions[state.currentIndex];
    if (q) {
      state.timeSpentByQ[q.id] = (state.timeSpentByQ[q.id] || 0) + Math.min(delta, 10);
    }
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => {
      if (!state) return;
      flushCurrentQuestionTime();
      state.remainingSec = Math.max(0, state.remainingSec - 1);
      updateTimerDom();
      if (state.remainingSec <= 0) {
        stopTimer();
        window.TETApp.toast('સમય પૂર્ણ! તમારી પરીક્ષા આપોઆપ સબમિટ થઈ રહી છે.', 'warn');
        submitExam();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function updateTimerDom() {
    const el = document.getElementById('examTimerPill');
    if (!el || !state) return;
    const h = Math.floor(state.remainingSec / 3600);
    const m = Math.floor((state.remainingSec % 3600) / 60);
    const s = state.remainingSec % 60;
    const txt = h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    el.querySelector('span').textContent = txt;
    el.classList.toggle('danger', state.remainingSec <= 60);
  }

  function bindKeys() {
    unbindKeys();
    keyHandler = (e) => {
      if (!state) return;
      const modalOpen = !document.getElementById('modalBackdrop').classList.contains('hidden');
      if (modalOpen) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const k = e.key.toLowerCase();
      if (['1', '2', '3', '4'].includes(k)) {
        selectOption(Number(k) - 1);
      } else if (['a', 'b', 'c', 'd'].includes(k)) {
        selectOption(['a', 'b', 'c', 'd'].indexOf(k));
      } else if (k === 'arrowright') {
        e.preventDefault();
        goTo(state.currentIndex + 1);
      } else if (k === 'arrowleft') {
        e.preventDefault();
        goTo(state.currentIndex - 1);
      } else if (k === 'm') {
        toggleMark();
      }
    };
    window.addEventListener('keydown', keyHandler);
  }

  function unbindKeys() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
  }

  function getCounts() {
    let answered = 0;
    let marked = 0;
    state.questions.forEach(q => {
      if (state.answers[q.id] !== undefined) answered++;
      if (state.marked[q.id]) marked++;
    });
    const skipped = state.questions.length - answered;
    return { answered, marked, skipped };
  }

  function selectOption(optIdx) {
    if (!state) return;
    const q = state.questions[state.currentIndex];
    state.answers[q.id] = optIdx;
    renderExam();
  }

  function clearResponse() {
    if (!state) return;
    const q = state.questions[state.currentIndex];
    delete state.answers[q.id];
    renderExam();
  }

  function toggleMark() {
    if (!state) return;
    const q = state.questions[state.currentIndex];
    state.marked[q.id] = !state.marked[q.id];
    renderExam();
  }

  function goTo(index) {
    if (!state) return;
    const bounded = Math.max(0, Math.min(state.questions.length - 1, index));
    if (bounded === state.currentIndex) {
      state.drawerOpen = false;
      renderExam();
      return;
    }
    flushCurrentQuestionTime();
    state.currentIndex = bounded;
    state.drawerOpen = false;
    renderExam();
    const overlay = document.getElementById('examOverlay');
    if (overlay) overlay.scrollTop = 0;
  }

  function toggleDrawer(open) {
    if (!state) return;
    state.drawerOpen = typeof open === 'boolean' ? open : !state.drawerOpen;
    renderExam();
  }

  function buildPaletteInner() {
    const groups = [];
    const seen = {};
    state.questions.forEach((q, idx) => {
      const label = state.examId === 'tet2'
        ? `ભાગ-${q.part || 1}: ${q.subject}`
        : q.subject;
      if (!seen[label]) {
        seen[label] = { label, items: [] };
        groups.push(seen[label]);
      }
      seen[label].items.push({ q, idx });
    });

    const { answered, marked, skipped } = getCounts();
    return `
      <div class="card-header" style="margin-bottom:6px">
        <div>
          <div class="card-title" style="font-size:0.95rem">પ્રશ્ન પેલેટ</div>
          <div class="card-subtitle">${answered} ઉત્તરિત • ${marked} રિવ્યૂ • ${skipped} બાકી</div>
        </div>
        ${state.drawerOpen ? `<button type="button" class="btn btn-sm btn-secondary" data-exam-act="closeDrawer">બંધ કરો</button>` : ''}
      </div>
      <div class="palette-legend">
        <div class="pal-leg-item"><span class="pal-swatch answered"></span>ઉત્તર આપેલ (${answered})</div>
        <div class="pal-leg-item"><span class="pal-swatch marked"></span>રિવ્યૂ માર્ક (${marked})</div>
        <div class="pal-leg-item"><span class="pal-swatch unanswered"></span>બાકી (${skipped})</div>
        <div class="pal-leg-item"><span class="pal-swatch current"></span>ચાલુ પ્રશ્ન</div>
      </div>
      ${groups.map(g => `
        <div class="palette-section-title">${esc(g.label)}</div>
        <div class="palette-grid">
          ${g.items.map(({ q, idx }) => {
            const cls = [
              'pal-num',
              state.answers[q.id] !== undefined ? 'answered' : '',
              state.marked[q.id] ? 'marked' : '',
              idx === state.currentIndex ? 'current' : ''
            ].filter(Boolean).join(' ');
            return `<button type="button" class="${cls}" data-exam-go="${idx}" aria-label="પ્રશ્ન ${idx + 1}">${idx + 1}</button>`;
          }).join('')}
        </div>
      `).join('')}
    `;
  }

  function renderExam() {
    if (!state) return;
    const overlay = document.getElementById('examOverlay');
    const q = state.questions[state.currentIndex];
    const isMarked = Boolean(state.marked[q.id]);
    const selected = state.answers[q.id];
    const keys = ['A', 'B', 'C', 'D'];
    const { answered, marked, skipped } = getCounts();

    const h = Math.floor(state.remainingSec / 3600);
    const m = Math.floor((state.remainingSec % 3600) / 60);
    const s = state.remainingSec % 60;
    const timerTxt = h > 0
      ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

    const examBadge = state.examId === 'tet1' ? 'TET-1' : `TET-2 • ${window.TET_CONFIG.getStreamLabel(state.streamId)}`;
    const isPed = window.TETAnalytics.isPedagogyQuestion(q);

    overlay.innerHTML = `
      <header class="exam-header">
        <div class="exam-header-inner">
          <div class="exam-header-left">
            <button type="button" class="btn btn-sm btn-secondary" data-exam-act="exit" aria-label="પરીક્ષા બહાર નીકળો">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              <span>બહાર</span>
            </button>
            <div style="min-width:0">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                <span class="badge badge-accent">${esc(examBadge)}</span>
                ${state.pyqYear ? `<span class="badge badge-neutral">PYQ ${esc(state.pyqYear)}</span>` : ''}
              </div>
              <div class="tabular" style="font-size:0.8rem;color:var(--text-muted);font-weight:700;margin-top:2px">
                પ્રશ્ન ${state.currentIndex + 1} / ${state.questions.length}
              </div>
            </div>
          </div>

          <div class="exam-header-right">
            <div id="examTimerPill" class="timer-pill ${state.remainingSec <= 60 ? 'danger' : ''}" aria-live="off">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>${timerTxt}</span>
            </div>
            <button type="button" class="btn btn-sm btn-secondary mobile-palette-btn" data-exam-act="openDrawer" aria-label="પ્રશ્ન પેલેટ ખોલો">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
              <span class="tabular">${answered}/${state.questions.length} • પેલેટ</span>
            </button>
            <button type="button" class="btn btn-sm btn-primary" data-exam-act="submit">સબમિટ</button>
          </div>
        </div>
      </header>

      <div class="exam-body">
        <article class="question-card">
          <div class="q-meta-row">
            <div class="q-badges">
              ${state.examId === 'tet2' ? `<span class="badge badge-neutral">ભાગ-${q.part || 1}</span>` : ''}
              <span class="badge badge-accent">${esc(q.subject)}</span>
              <span class="badge badge-neutral">${isPed ? 'શિક્ષણશાસ્ત્ર' : 'વિષયવસ્તુ'}</span>
              ${q.pyqYear ? `<span class="badge badge-warn">PYQ ${esc(q.pyqYear)}${q.isSample ? ' (નમૂનો)' : ''}</span>` : ''}
              ${q.isRepeated ? `<span class="badge badge-wrong">વારંવાર પૂછાતું</span>` : ''}
            </div>
            <button type="button" class="btn btn-sm ${isMarked ? 'btn-warn-soft' : 'btn-secondary'}" data-exam-act="mark">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="${isMarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
              <span>${isMarked ? 'માર્ક કરેલ' : 'રિવ્યૂ માટે માર્ક કરો'}</span>
            </button>
          </div>

          <div style="font-size:0.78rem;color:var(--text-muted);font-weight:600">
            પેટા-વિષય: ${esc(q.subTopic)}
          </div>

          ${q.instruction ? `<div class="q-instruction">સૂચના: ${esc(q.instruction)}</div>` : ''}

          <h2 class="q-text">${esc(q.question)}</h2>

          <div class="options-list" role="radiogroup" aria-label="વિકલ્પો">
            ${q.options.map((opt, idx) => `
              <button type="button" class="option-btn ${selected === idx ? 'selected' : ''}" role="radio" aria-checked="${selected === idx}" data-exam-opt="${idx}">
                <span class="option-key">${keys[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div class="exam-footer-actions">
            <button type="button" class="btn btn-sm btn-secondary exam-nav-prev" data-exam-act="prev" ${state.currentIndex === 0 ? 'disabled' : ''}>← પાછળ</button>
            <button type="button" class="btn btn-sm btn-secondary exam-nav-clear" data-exam-act="clear" ${selected === undefined ? 'disabled' : ''}>જવાબ સાફ કરો</button>
            ${state.currentIndex < state.questions.length - 1
              ? `<button type="button" class="btn btn-sm btn-primary exam-nav-next" data-exam-act="next">આગળ →</button>`
              : `<button type="button" class="btn btn-sm btn-primary exam-nav-next" data-exam-act="submit">પરીક્ષા સબમિટ કરો</button>`
            }
          </div>

          <p class="kbd-hint">શોર્ટકટ: 1–4 અથવા A–D વિકલ્પ પસંદ કરવા • ←/→ પ્રશ્ન બદલવા • M રિવ્યૂ માર્ક કરવા</p>
        </article>

        <aside class="palette-sidebar-wrap">
          <div class="palette-card desktop-only-palette">
            ${buildPaletteInner()}
          </div>
        </aside>
      </div>

      ${state.drawerOpen ? `
        <div class="mobile-drawer-backdrop" data-exam-act="closeDrawer">
          <div class="mobile-drawer-sheet" onclick="event.stopPropagation()">
            ${buildPaletteInner()}
          </div>
        </div>
      ` : ''}
    `;

    // Hide desktop sidebar card on narrow screens cleanly
    const sideWrap = overlay.querySelector('.palette-sidebar-wrap');
    if (sideWrap && window.innerWidth < 960) sideWrap.style.display = 'none';
    else if (sideWrap) sideWrap.style.display = 'block';

    // Wire events
    overlay.querySelectorAll('[data-exam-opt]').forEach(btn => {
      btn.addEventListener('click', () => selectOption(Number(btn.dataset.examOpt)));
    });
    overlay.querySelectorAll('[data-exam-go]').forEach(btn => {
      btn.addEventListener('click', () => goTo(Number(btn.dataset.examGo)));
    });
    overlay.querySelectorAll('[data-exam-act]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const act = btn.dataset.examAct;
        if (act === 'prev') goTo(state.currentIndex - 1);
        else if (act === 'next') goTo(state.currentIndex + 1);
        else if (act === 'clear') clearResponse();
        else if (act === 'mark') toggleMark();
        else if (act === 'openDrawer') toggleDrawer(true);
        else if (act === 'closeDrawer') {
          if (e.target === btn || btn.tagName === 'BUTTON') toggleDrawer(false);
        } else if (act === 'exit') confirmExit();
        else if (act === 'submit') confirmSubmit();
      });
    });
  }

  function confirmExit() {
    window.TETApp.openModal({
      title: 'પરીક્ષા અધવચ્ચે છોડવી છે?',
      html: `<p class="modal-desc">તમારી ચાલુ પ્રગતિ સાચવવામાં આવશે નહીં. શું તમે ખરેખર બહાર નીકળવા માંગો છો?</p>`,
      actions: [
        { label: 'પરીક્ષા ચાલુ રાખો', cls: 'btn-secondary' },
        {
          label: 'હા, બહાર નીકળો',
          cls: 'btn-danger',
          onClick: () => closeExamOverlays()
        }
      ]
    });
  }

  function confirmSubmit() {
    const { answered, marked, skipped } = getCounts();
    window.TETApp.openModal({
      title: 'પરીક્ષા સબમિટ કરવી છે?',
      html: `
        <p class="modal-desc">સબમિટ કર્યા પછી તમારું પરિણામ, વિશ્લેષણ અને ભૂલ બેંક તરત અપડેટ થશે.</p>
        <div class="modal-stats-row">
          <div class="modal-stat"><strong style="color:var(--correct)">${answered}</strong><span>ઉત્તરિત</span></div>
          <div class="modal-stat"><strong style="color:var(--warn)">${marked}</strong><span>રિવ્યૂ માર્ક</span></div>
          <div class="modal-stat"><strong style="color:var(--wrong)">${skipped}</strong><span>છોડેલા</span></div>
        </div>
        ${skipped > 0 ? `<p class="modal-desc" style="color:var(--warn);font-weight:600">નોંધ: ગુજરાત TET માં કોઈ નેગેટિવ માર્કિંગ નથી — બધા પ્રશ્નોના ઉત્તર આપવાનો પ્રયાસ કરો!</p>` : ''}
      `,
      actions: [
        { label: 'પાછા જાઓ', cls: 'btn-secondary' },
        {
          label: 'હા, સબમિટ કરો',
          cls: 'btn-primary',
          onClick: () => submitExam()
        }
      ]
    });
  }

  function submitExam() {
    if (!state) return;
    flushCurrentQuestionTime();
    stopTimer();
    unbindKeys();

    const totalTimeSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const settings = window.TETStorage.getSettings();

    lastResult = window.TETAnalytics.evaluateAttempt({
      examId: state.examId,
      streamId: state.streamId,
      testType: state.testType,
      testTitle: state.testTitle,
      pyqYear: state.pyqYear,
      questions: state.questions,
      answers: state.answers,
      timeSpentByQ: state.timeSpentByQ,
      totalTimeSec,
      cutoffCategory: settings.cutoffCategory
    });

    state = null;
    reviewFilter = 'all';
    document.getElementById('examOverlay').classList.add('hidden');
    window.TETApp.refreshBadges();
    renderResult();
  }

  function renderResult() {
    if (!lastResult) return;
    const { attempt, details, graduatedIds } = lastResult;
    const resultOverlay = document.getElementById('resultOverlay');
    resultOverlay.classList.remove('hidden');

    const radius = 54;
    const circ = 2 * Math.PI * radius;
    const offset = circ - (attempt.scorePct / 100) * circ;
    const ringColor = attempt.passed ? 'var(--correct)' : 'var(--wrong)';
    const keys = ['A', 'B', 'C', 'D'];

    const filteredDetails = details.filter(d => {
      if (reviewFilter === 'correct') return d.isCorrect;
      if (reviewFilter === 'wrong') return !d.isCorrect && !d.isSkipped;
      if (reviewFilter === 'skipped') return d.isSkipped;
      return true;
    });

    const wrongQuestions = details.filter(d => !d.isCorrect).map(d => d.question);

    resultOverlay.innerHTML = `
      <header class="exam-header">
        <div class="exam-header-inner">
          <div class="exam-header-left">
            <div>
              <div style="font-size:0.95rem;font-weight:800">${esc(attempt.testTitle)} — પરિણામ</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">${attempt.exam === 'tet1' ? 'TET-1 (ધોરણ 1-5)' : `TET-2 • ${window.TET_CONFIG.getStreamLabel(attempt.stream)}`} • ${window.TETAnalytics.formatDateGujarati(attempt.date)}</div>
            </div>
          </div>
          <div class="exam-header-right">
            <button type="button" class="btn btn-sm btn-secondary" data-res-act="analytics">વિશ્લેષણ જુઓ</button>
            <button type="button" class="btn btn-sm btn-primary" data-res-act="done">પૂર્ણ</button>
          </div>
        </div>
      </header>

      <div class="result-body">
        <section class="score-hero">
          <div class="score-ring-wrap">
            <svg width="132" height="132" viewBox="0 0 132 132">
              <circle cx="66" cy="66" r="${radius}" fill="none" stroke="var(--border)" stroke-width="11" />
              <circle cx="66" cy="66" r="${radius}" fill="none" stroke="${ringColor}" stroke-width="11"
                stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
                transform="rotate(-90 66 66)" />
            </svg>
            <div class="score-ring-label">
              <span class="score-big">${attempt.correct}</span>
              <span class="score-denom">/ ${attempt.total}</span>
            </div>
          </div>

          <div class="score-hero-info">
            <div style="display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;margin-bottom:8px" class="result-badge-row">
              <span class="badge ${attempt.passed ? 'badge-correct' : 'badge-wrong'}" style="font-size:0.84rem;padding:4px 12px">
                ${attempt.passed ? '✓ ઉત્તીર્ણ (Qualified)' : '✗ વધુ મહેનત જરૂરી (Below Cutoff)'}
              </span>
              <span class="badge badge-neutral">કટ-ઓફ: ${esc(attempt.cutoffLabel)} (${attempt.cutoffPercent}%)</span>
              ${graduatedIds.length ? `<span class="badge badge-correct">🎉 ${graduatedIds.length} ભૂલ સુધારેલ!</span>` : ''}
            </div>
            <h2 style="font-size:1.35rem;font-weight:800;margin-bottom:10px">${attempt.scorePct}% ગુણ પ્રાપ્ત થયા</h2>

            <div class="result-kpi-grid">
              <div class="result-kpi">
                <div class="result-kpi-val" style="color:var(--correct)">${attempt.accuracyPct}%</div>
                <div class="result-kpi-lbl">ચોકસાઈ (Accuracy)</div>
              </div>
              <div class="result-kpi">
                <div class="result-kpi-val">${window.TETAnalytics.formatSeconds(attempt.totalTimeSec)}</div>
                <div class="result-kpi-lbl">કુલ સમય</div>
              </div>
              <div class="result-kpi">
                <div class="result-kpi-val" style="color:${attempt.avgSecPerQ > 48 ? 'var(--wrong)' : 'var(--text)'}">${attempt.avgSecPerQ} સે.</div>
                <div class="result-kpi-lbl">સરેરાશ સમય/પ્રશ્ન</div>
              </div>
              <div class="result-kpi">
                <div class="result-kpi-val" style="color:var(--wrong)">${attempt.wrong} / ${attempt.skipped}</div>
                <div class="result-kpi-lbl">ખોટા / છોડેલા</div>
              </div>
            </div>

            ${wrongQuestions.length > 0 ? `
              <div style="margin-top:12px">
                <button type="button" class="btn btn-sm btn-warn-soft" data-res-act="retryWrong">
                  ખોટા/છોડેલા (${wrongQuestions.length}) પ્રશ્નોનો રિ-ટેસ્ટ આપો
                </button>
              </div>
            ` : ''}
          </div>
        </section>

        <!-- Splits Card -->
        <section class="grid-2">
          <div class="card card-compact">
            <h3 class="card-title" style="font-size:0.95rem;margin-bottom:10px">
              ${attempt.exam === 'tet1' ? 'શિક્ષણશાસ્ત્ર (85 ગુણ) vs વિષયવસ્તુ (65 ગુણ)' : 'શિક્ષણશાસ્ત્ર vs વિષયવસ્તુ વિભાજન'}
            </h3>
            ${attempt.splits.pedagogy.total ? `
              <div style="margin-bottom:10px">
                <div class="heatmap-head" style="margin-bottom:4px">
                  <span style="font-size:0.84rem;font-weight:700">શિક્ષણશાસ્ત્ર (Pedagogy)</span>
                  <span class="tabular" style="font-size:0.82rem;font-weight:700">${attempt.splits.pedagogy.correct}/${attempt.splits.pedagogy.total} (${attempt.splits.pedagogy.pct}%)</span>
                </div>
                <div class="progress-track"><div class="progress-fill ${window.TETAnalytics.classifyAccuracy(attempt.splits.pedagogy.pct).barClass}" style="width:${attempt.splits.pedagogy.pct}%"></div></div>
              </div>
            ` : ''}
            ${attempt.splits.content.total ? `
              <div>
                <div class="heatmap-head" style="margin-bottom:4px">
                  <span style="font-size:0.84rem;font-weight:700">વિષયવસ્તુ અને GK (Content)</span>
                  <span class="tabular" style="font-size:0.82rem;font-weight:700">${attempt.splits.content.correct}/${attempt.splits.content.total} (${attempt.splits.content.pct}%)</span>
                </div>
                <div class="progress-track"><div class="progress-fill ${window.TETAnalytics.classifyAccuracy(attempt.splits.content.pct).barClass}" style="width:${attempt.splits.content.pct}%"></div></div>
              </div>
            ` : ''}
          </div>

          <div class="card card-compact">
            <h3 class="card-title" style="font-size:0.95rem;margin-bottom:10px">
              ${attempt.exam === 'tet2' ? 'ભાગ-1 (સામાન્ય) vs ભાગ-2 (વિષય વિશિષ્ટ)' : 'વિષયવાર પ્રદર્શન'}
            </h3>
            ${attempt.exam === 'tet2' ? `
              ${attempt.splits.part1.total ? `
                <div style="margin-bottom:10px">
                  <div class="heatmap-head" style="margin-bottom:4px">
                    <span style="font-size:0.84rem;font-weight:700">ભાગ-1 સામાન્ય (75 ગુણ)</span>
                    <span class="tabular" style="font-size:0.82rem;font-weight:700">${attempt.splits.part1.correct}/${attempt.splits.part1.total} (${attempt.splits.part1.pct}%)</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${window.TETAnalytics.classifyAccuracy(attempt.splits.part1.pct).barClass}" style="width:${attempt.splits.part1.pct}%"></div></div>
                </div>
              ` : ''}
              ${attempt.splits.part2.total ? `
                <div>
                  <div class="heatmap-head" style="margin-bottom:4px">
                    <span style="font-size:0.84rem;font-weight:700">ભાગ-2 વિષય વિશિષ્ટ (75 ગુણ)</span>
                    <span class="tabular" style="font-size:0.82rem;font-weight:700">${attempt.splits.part2.correct}/${attempt.splits.part2.total} (${attempt.splits.part2.pct}%)</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${window.TETAnalytics.classifyAccuracy(attempt.splits.part2.pct).barClass}" style="width:${attempt.splits.part2.pct}%"></div></div>
                </div>
              ` : ''}
            ` : `
              <div style="display:flex;flex-direction:column;gap:8px">
                ${attempt.subjects.map(s => {
                  const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
                  return `
                    <div>
                      <div class="heatmap-head" style="margin-bottom:3px">
                        <span style="font-size:0.8rem;font-weight:600">${esc(s.subject)}</span>
                        <span class="tabular" style="font-size:0.78rem;font-weight:700">${s.correct}/${s.total} (${pct}%)</span>
                      </div>
                      <div class="progress-track"><div class="progress-fill ${window.TETAnalytics.classifyAccuracy(pct).barClass}" style="width:${pct}%"></div></div>
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>
        </section>

        <!-- Answer Review -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">ઉત્તર સમીક્ષા (Answer Review)</h3>
              <p class="card-subtitle">દરેક પ્રશ્નનો સાચો ઉત્તર અને ગુજરાતી સમજૂતી</p>
            </div>
            <div class="filter-bar">
              <button type="button" class="filter-chip ${reviewFilter === 'all' ? 'active' : ''}" data-rev-filter="all">બધા (${details.length})</button>
              <button type="button" class="filter-chip ${reviewFilter === 'correct' ? 'active' : ''}" data-rev-filter="correct">સાચા (${attempt.correct})</button>
              <button type="button" class="filter-chip ${reviewFilter === 'wrong' ? 'active' : ''}" data-rev-filter="wrong">ખોટા (${attempt.wrong})</button>
              <button type="button" class="filter-chip ${reviewFilter === 'skipped' ? 'active' : ''}" data-rev-filter="skipped">છોડેલા (${attempt.skipped})</button>
            </div>
          </div>

          <div class="view-stack" style="gap:12px">
            ${filteredDetails.length === 0 ? `<p style="color:var(--text-muted);text-align:center;padding:20px">આ ફિલ્ટરમાં કોઈ પ્રશ્ન નથી.</p>` : filteredDetails.map(d => {
              const q = d.question;
              return `
                <article class="mistake-card">
                  <div class="q-meta-row">
                    <div class="q-badges">
                      <span class="badge badge-neutral">પ્ર. ${d.index + 1}</span>
                      <span class="badge badge-accent">${esc(q.subject)}</span>
                      ${d.isCorrect
                        ? `<span class="badge badge-correct">✓ સાચું</span>`
                        : d.isSkipped
                          ? `<span class="badge badge-warn">− છોડેલ</span>`
                          : `<span class="badge badge-wrong">✗ ખોટું</span>`}
                      ${d.savedInMistake ? `<span class="badge badge-wrong">આ પ્રશ્ન ભૂલ બેંકમાં ઉમેરેલ છે</span>` : ''}
                    </div>
                    <span class="tabular" style="font-size:0.75rem;color:var(--text-muted)">${d.timeSec} સેકન્ડ</span>
                  </div>
                  ${q.instruction ? `<div class="q-instruction">સૂચના: ${esc(q.instruction)}</div>` : ''}
                  <div class="mistake-q">${esc(q.question)}</div>
                  <div class="options-list" style="gap:7px">
                    ${q.options.map((opt, oIdx) => {
                      const cls = ['option-btn'];
                      if (oIdx === q.answer) cls.push('review-correct');
                      else if (d.userAnswer === oIdx && !d.isCorrect) cls.push('review-wrong');
                      return `
                        <div class="${cls.join(' ')}" style="cursor:default;padding:10px 12px;font-size:0.88rem">
                          <span class="option-key" style="width:24px;height:24px;font-size:0.76rem">${keys[oIdx]}</span>
                          <span>${esc(opt)}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                  <div class="explanation-box">
                    <strong>સમજૂતી:</strong> ${esc(q.explanation)}
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    `;

    if (window.TETAds) {
      window.TETAds.mount(resultOverlay.querySelector('.result-body'), 'result_banner');
    }

    resultOverlay.querySelectorAll('[data-rev-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        reviewFilter = btn.dataset.revFilter;
        renderResult();
      });
    });

    resultOverlay.querySelectorAll('[data-res-act]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.resAct;
        if (act === 'done') {
          closeExamOverlays();
          window.TETApp.renderCurrentView();
        } else if (act === 'analytics') {
          closeExamOverlays();
          window.TETApp.navigate('analytics');
        } else if (act === 'retryWrong') {
          closeExamOverlays();
          start({
            examId: attempt.exam,
            streamId: attempt.stream,
            testType: 'mistake_retry',
            testTitle: 'ખોટા/છોડેલા પ્રશ્નોનો રિ-ટેસ્ટ',
            questions: wrongQuestions
          });
        }
      });
    });
  }

  function closeExamOverlays() {
    stopTimer();
    unbindKeys();
    state = null;
    document.getElementById('examOverlay').classList.add('hidden');
    document.getElementById('resultOverlay').classList.add('hidden');
    document.body.style.overflow = '';
    if (window.TETApp && typeof window.TETApp.renderCurrentView === 'function') {
      window.TETApp.renderCurrentView();
    }
  }

  // Re-render responsive palette visibility on window resize
  window.addEventListener('resize', () => {
    if (!state) return;
    const sideWrap = document.querySelector('#examOverlay .palette-sidebar-wrap');
    if (sideWrap) {
      sideWrap.style.display = window.innerWidth < 960 ? 'none' : 'block';
    }
  });

  return { start, closeExamOverlays };
})();
