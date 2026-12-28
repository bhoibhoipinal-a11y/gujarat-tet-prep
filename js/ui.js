/* ==========================================================================
   View Renderers for All 5 Tabs:
   1. હોમ (Dashboard & Mock Tests)
   2. જૂના પેપર (PYQ Hub & Bulk Importer)
   3. ભૂલ બેંક (Mistake Bank & Re-Practice)
   4. વિશ્લેષણ (Weak-Area Review & Study Plan)
   5. પ્રશ્ન ઉમેરો (Question Bank Manager & JSON Import/Export)
   ========================================================================== */

window.TETUI = (function () {
  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ========================================================================
     1. HOME — Dashboard, Mock Launchers, Stream/Cutoff, Official Syllabus
     ======================================================================== */
  function renderHome(container, ctx) {
    const { examId, settings } = ctx;
    const examCfg = window.TET_CONFIG.exams[examId];
    const streamId = settings.tet2Stream;
    const cutoff = window.TETAnalytics.getCutoffInfo(settings.cutoffCategory);
    const questions = window.TETStorage.getAllQuestions(examId, streamId);
    const analytics = window.TETAnalytics.getCumulativeAnalytics(examId, streamId);
    const subjects = window.TET_CONFIG.getSubjectsForExam(examId, streamId);
    const repeatedCount = questions.filter(q => q.isRepeated).length;
    const subAccuracyMap = {};
    analytics.subjectsList.forEach(s => { subAccuracyMap[s.subject] = s; });

    container.innerHTML = `
      <div class="view-stack">
        <!-- Hero Banner -->
        <section class="hero-card">
          <div class="hero-top">
            <div>
              <div class="hero-kicker">${examId === 'tet1' ? 'પ્રાથમિક શિક્ષક યોગ્યતા કસોટી' : 'ઉચ્ચ પ્રાથમિક શિક્ષક યોગ્યતા કસોટી'}</div>
              <h2 class="hero-title">${esc(examCfg.title)}</h2>
              <p class="hero-desc">${esc(examCfg.description)}</p>
            </div>
          </div>

          <div class="hero-meta-row">
            <span class="hero-chip">150 પ્રશ્નો • 150 ગુણ • 120 મિનિટ</span>
            <span class="hero-chip">કોઈ નેગેટિવ માર્કિંગ નથી</span>
            <span class="hero-chip">5 વર્ષ માન્યતા (10 સપ્ટે. 2025 GR)</span>
            <span class="hero-chip">અમર્યાદિત પુનઃ પ્રયાસ</span>
          </div>

          <div class="hero-actions">
            <button type="button" class="btn btn-white btn-lg" id="btnStartFullMock">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="5 3 19 12 5 21 5 3"/></svg>
              <span>મોક ટેસ્ટ શરૂ કરો (${questions.length} પ્રશ્નો)</span>
            </button>
            <button type="button" class="btn btn-glass" id="btnStartRepeatedHome" ${repeatedCount ? '' : 'disabled'}>
              વારંવાર પૂછાતા (${repeatedCount})
            </button>
            <button type="button" class="btn btn-glass" id="btnGoMistakesHome" ${analytics.activeMistakes.length ? '' : 'disabled'}>
              ભૂલ બેંક રિ-ટેસ્ટ (${analytics.activeMistakes.length})
            </button>
          </div>
        </section>

        <!-- Qualifying Cutoff & TET-2 Stream Selector -->
        <section class="card card-compact">
          <div class="selector-grid">
            ${examId === 'tet2' ? `
              <div>
                <span class="field-label">TET-2 શાખા પસંદ કરો (Part-2: 75 ગુણ)</span>
                <div class="seg-group" role="group" aria-label="TET-2 શાખા પસંદ કરો">
                  ${window.TET_CONFIG.streams.map(st => `
                    <button type="button" class="seg-btn ${streamId === st.id ? 'active' : ''}" data-stream-pick="${st.id}">
                      ${esc(st.label)}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div class="ratio-card">
                <span class="field-label" style="margin-bottom:2px">TET-1 ગુણ ભારણ (Pedagogy vs Content)</span>
                <div class="ratio-bar" aria-label="85 ગુણ શિક્ષણશાસ્ત્ર અને 65 ગુણ વિષયવસ્તુ">
                  <div class="ratio-seg-ped" style="width:${(85 / 150) * 100}%"></div>
                  <div class="ratio-seg-con" style="width:${(65 / 150) * 100}%"></div>
                </div>
                <div class="ratio-legend">
                  <span class="ratio-item"><span class="dot" style="background:var(--accent)"></span>85 ગુણ શિક્ષણશાસ્ત્ર / CDP (57%)</span>
                  <span class="ratio-item"><span class="dot" style="background:var(--warn)"></span>65 ગુણ વિષયવસ્તુ / GK (43%)</span>
                </div>
              </div>
            `}

            <div>
              <span class="field-label">ઉત્તીર્ણ કટ-ઓફ કેટેગરી (Qualifying Cutoff)</span>
              <div class="seg-group" role="group" aria-label="કટ-ઓફ કેટેગરી">
                ${window.TET_CONFIG.rules.cutoffs.map(c => `
                  <button type="button" class="seg-btn ${settings.cutoffCategory === c.id ? 'active' : ''}" data-cutoff-pick="${c.id}">
                    ${esc(c.shortLabel)} • <strong>${c.marks}/150</strong> (${c.percent}%)
                  </button>
                `).join('')}
              </div>
            </div>
          </div>
        </section>

        <!-- Key Stats Grid -->
        <section class="stats-grid" aria-label="તમારી પ્રગતિ">
          <div class="stat-card">
            <div class="stat-label">આપેલ ટેસ્ટ</div>
            <div class="stat-value">${analytics.attemptCount}</div>
            <div class="stat-sub">${examCfg.code} અલગ હિસ્ટ્રી</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">સરેરાશ સ્કોર</div>
            <div class="stat-value" style="color:${analytics.attemptCount ? (analytics.overallPct >= cutoff.percent ? 'var(--correct)' : 'var(--warn)') : 'var(--text)'}">${analytics.overallPct}%</div>
            <div class="stat-sub">લક્ષ્ય: ${cutoff.percent}% (${cutoff.marks}/150)</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">સક્રિય ભૂલો</div>
            <div class="stat-value" style="color:${analytics.activeMistakes.length ? 'var(--wrong)' : 'var(--correct)'}">${analytics.activeMistakes.length}</div>
            <div class="stat-sub">${analytics.masteredMistakes.length} સુધારેલ (Mastered)</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">ઉપલબ્ધ પ્રશ્નો</div>
            <div class="stat-value">${questions.length}</div>
            <div class="stat-sub">બેંકમાં સક્રિય પ્રશ્નો</div>
          </div>
        </section>

        <!-- Quick Auto-Tip -->
        <section class="tip-card">
          <div class="tip-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:800;color:var(--accent);margin-bottom:2px">આજનું માર્ગદર્શન</div>
            <p style="font-size:0.88rem;line-height:1.5">${esc(analytics.tip)}</p>
          </div>
        </section>

        <!-- Subject-wise Practice Cards -->
        <section>
          <div class="section-heading" style="margin-bottom:12px">
            <h2>વિષયવાર પ્રેક્ટિસ ટેસ્ટ</h2>
            <span class="badge badge-neutral">${examId === 'tet2' ? `શાખા: ${esc(window.TET_CONFIG.getStreamLabel(streamId))}` : '5 મુખ્ય વિષયો • 150 ગુણ'}</span>
          </div>
          <div class="grid-2">
            ${subjects.map(s => {
              const subQs = questions.filter(q => q.subject === s.name);
              const stat = subAccuracyMap[s.name];
              const pct = stat ? stat.pct : 0;
              const cls = stat ? stat.status.barClass : '';
              return `
                <article class="subject-card">
                  <div class="subject-top">
                    <div>
                      ${examId === 'tet2' ? `<span class="badge badge-neutral" style="margin-bottom:4px">ભાગ-${s.part}</span>` : ''}
                      <h3 class="subject-name">${esc(s.name)}</h3>
                    </div>
                    <span class="subject-marks">${s.marks} ગુણ</span>
                  </div>
                  <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted)">
                    <span>${s.pedagogyMarks} શિક્ષણશાસ્ત્ર • ${s.contentMarks} વિષય/GK</span>
                    <span class="tabular" style="font-weight:700">${stat ? `${pct}% ચોકસાઈ` : `${subQs.length} પ્રશ્નો`}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${cls}" style="width:${stat ? pct : 0}%"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:2px">
                    <span style="font-size:0.76rem;color:var(--text-secondary)">ઉપલબ્ધ: <strong>${subQs.length}</strong> પ્રશ્નો</span>
                    <button type="button" class="btn btn-sm btn-primary" data-start-subject="${esc(s.name)}" ${subQs.length ? '' : 'disabled'}>
                      ટેસ્ટ આપો
                    </button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>

        <!-- Detailed Official Syllabus Accordion -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">સત્તાવાર અભ્યાસક્રમ અને પેટા-વિષયો (${examCfg.code})</h3>
              <p class="card-subtitle">દરેક પેટા-વિષયના ગુણ અને તમારી લાઈવ પ્રગતિ</p>
            </div>
          </div>
          <div class="accordion">
            ${subjects.map((s, idx) => `
              <div class="acc-item ${idx === 0 ? 'open' : ''}">
                <button type="button" class="acc-trigger" data-acc-toggle>
                  <span>${examId === 'tet2' ? `[ભાગ-${s.part}] ` : `${idx + 1}. `}${esc(s.name)} <span style="color:var(--accent);font-weight:800">(${s.marks} ગુણ)</span></span>
                  <svg class="acc-chevron" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                </button>
                <div class="acc-panel">
                  <div class="subtopic-list" style="margin-top:10px">
                    ${s.subTopics.map(st => {
                      const found = analytics.subTopicsList.find(x => x.subject === s.name && x.subTopic === st.name);
                      return `
                        <div class="subtopic-row">
                          <span>${esc(st.name)}</span>
                          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                            ${found ? `<span class="badge ${found.status.badgeClass}">${found.pct}%</span>` : ''}
                            <span class="badge badge-accent">${st.marks} ગુણ</span>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Honest Notice & Rules -->
        <div class="notice-banner info">
          <div class="notice-icon" aria-hidden="true">ℹ️</div>
          <div>
            <strong>પરીક્ષા નિયમો અને નમૂના પ્રશ્નોની નોંધ:</strong> ${esc(window.TET_CONFIG.rules.validityNote)} • ${esc(window.TET_CONFIG.rules.attemptsNote)} • <strong>કોઈ નેગેટિવ માર્કિંગ નથી.</strong>
            એપમાં આપેલા સંપૂર્ણ <strong>${questions.length} પ્રશ્નો (sample/practice)</strong> સત્તાવાર ${examCfg.code} પેટર્ન મુજબ દરેક વિષયના ચોક્કસ ગુણ ભારણ સાથે તૈયાર કરેલ છે; સત્તાવાર SEB પેપર PDF માટે તમે <strong>‘જૂના પેપર (PYQ)’</strong> અથવા <strong>‘પ્રશ્ન ઉમેરો’</strong> વિભાગમાંથી JSON ફાઈલ આયાત કરી શકો છો.
          </div>
        </div>
      </div>
    `;

    // Bind events
    document.getElementById('btnStartFullMock')?.addEventListener('click', () => {
      window.TETExam.start({
        examId,
        streamId,
        testType: 'mock',
        testTitle: `${examCfg.code} સંપૂર્ણ પ્રેક્ટિસ મોક ટેસ્ટ`,
        questions: shuffle(questions)
      });
    });

    document.getElementById('btnStartRepeatedHome')?.addEventListener('click', () => {
      const rep = questions.filter(q => q.isRepeated);
      window.TETExam.start({
        examId,
        streamId,
        testType: 'repeated',
        testTitle: `${examCfg.code} વારંવાર પૂછાતા પ્રશ્નોની ટેસ્ટ`,
        questions: shuffle(rep)
      });
    });

    document.getElementById('btnGoMistakesHome')?.addEventListener('click', () => {
      window.TETApp.navigate('mistakes');
    });

    container.querySelectorAll('[data-stream-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.TETStorage.updateSettings({ tet2Stream: btn.dataset.streamPick });
        window.TETApp.renderCurrentView();
      });
    });

    container.querySelectorAll('[data-cutoff-pick]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.TETStorage.updateSettings({ cutoffCategory: btn.dataset.cutoffPick });
        window.TETApp.renderCurrentView();
      });
    });

    container.querySelectorAll('[data-start-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        const subName = btn.dataset.startSubject;
        const subQs = questions.filter(q => q.subject === subName);
        window.TETExam.start({
          examId,
          streamId,
          testType: 'subject',
          testTitle: subName,
          questions: shuffle(subQs)
        });
      });
    });

    container.querySelectorAll('[data-acc-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        btn.parentElement.classList.toggle('open');
      });
    });
  }

  /* ========================================================================
     2. PYQ HUB — Previous 10+ Years Papers, Repeated Topics & Bulk Importer
     ======================================================================== */
  function renderPYQ(container, ctx) {
    const { examId, settings } = ctx;
    const examCfg = window.TET_CONFIG.exams[examId];
    const streamId = settings.tet2Stream;
    const questions = window.TETStorage.getAllQuestions(examId, streamId);
    const analytics = window.TETAnalytics.getCumulativeAnalytics(examId, streamId);
    const repeatedQs = questions.filter(q => q.isRepeated);
    const repeatedTopics = window.TET_CONFIG.repeatedTopics[examId] || [];

    container.innerHTML = `
      <div class="view-stack">
        <section class="section-heading">
          <div>
            <h2>જૂના પેપર (PYQ Hub — ${examCfg.code})</h2>
            <p class="card-subtitle">${examId === 'tet1' ? '2012 થી 2025 સુધીના SEB પરીક્ષા વર્ષો' : `2011 થી 2023 • શાખા: ${esc(window.TET_CONFIG.getStreamLabel(streamId))}`}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm btn-warn-soft" id="btnRepeatedPyq" ${repeatedQs.length ? '' : 'disabled'}>
              વારંવાર પૂછાતા (${repeatedQs.length})
            </button>
            <button type="button" class="btn btn-sm btn-primary" id="btnTogglePyqImport">
              + PYQ JSON આયાત કરો
            </button>
          </div>
        </section>

        ${examId === 'tet2' ? `
          <div class="card card-compact">
            <span class="field-label">TET-2 શાખા મુજબ પેપર ફિલ્ટર કરો</span>
            <div class="seg-group">
              ${window.TET_CONFIG.streams.map(st => `
                <button type="button" class="seg-btn ${streamId === st.id ? 'active' : ''}" data-pyq-stream="${st.id}">${esc(st.label)}</button>
              `).join('')}
            </div>
          </div>
        ` : ''}

        <!-- Honest Disclaimer -->
        <div class="notice-banner">
          <div class="notice-icon" aria-hidden="true">📌</div>
          <div>
            <strong>પારદર્શક નોંધ:</strong> હાલમાં એપમાં સામેલ પ્રારંભિક પ્રશ્નો <em>સંદર્ભ/નમૂના (Sample/Practice)</em> પ્રશ્નો છે જે જે-તે વર્ષના વાસ્તવિક પેટર્ન અને વારંવાર પૂછાતા વિષયો પર આધારિત છે — આ સત્તાવાર PDF ની યથાવત નકલ નથી. તમે નીચે આપેલ <strong>PYQ JSON Importer</strong> દ્વારા 2011–2025 ના સંપૂર્ણ 150-પ્રશ્નના સત્તાવાર પેપર ઉમેરી શકો છો.
          </div>
        </div>

        <!-- Collapsible Bulk PYQ Importer -->
        <section id="pyqImportBox" class="card hidden">
          <div class="card-header">
            <div>
              <h3 class="card-title">બલ્ક PYQ JSON આયાતકાર</h3>
              <p class="card-subtitle">કોઈપણ વર્ષ (2011–2025) ના 150 પ્રશ્નોની JSON ફાઈલ અપલોડ અથવા પેસ્ટ કરો</p>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" id="btnDownloadSampleJson">નમૂના JSON</button>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label" for="pyqJsonFile">JSON ફાઈલ પસંદ કરો (.json)</label>
              <input type="file" id="pyqJsonFile" accept=".json,application/json" class="input" />
            </div>
            <div>
              <label class="field-label" for="pyqJsonText">અથવા JSON Array સીધું પેસ્ટ કરો</label>
              <textarea id="pyqJsonText" class="textarea code" placeholder='[{ "exam": "${examId}", "part": 1, "stream": "common", "subject": "...", "subTopic": "...", "question": "...", "options": ["A","B","C","D"], "answer": 0, "explanation": "...", "pyqYear": 2025, "isRepeated": true, "difficulty": "medium" }]'></textarea>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-primary" id="btnRunPyqImport">આયાત કરો</button>
              <button type="button" class="btn btn-secondary" id="btnClosePyqImport">બંધ કરો</button>
            </div>
            <div id="pyqImportReport" class="hidden"></div>
          </div>
        </section>

        <!-- Repeated Topics Badge Tracker -->
        <section class="card card-compact">
          <div class="card-header" style="margin-bottom:8px">
            <div>
              <h3 class="card-title" style="font-size:0.96rem">વારંવાર પૂછાતા વિષયો (Repeated Topics Tracker)</h3>
              <p class="card-subtitle">પાછલા 10+ વર્ષના પેપરમાં સતત પુનરાવર્તિત થતા મહત્વના ટોપિક્સ</p>
            </div>
            <span class="badge badge-wrong">${repeatedQs.length} પ્રશ્નો</span>
          </div>
          <div class="pyq-tags" style="gap:7px">
            ${repeatedTopics.map(t => `<span class="badge badge-warn">🔥 ${esc(t)}</span>`).join('')}
          </div>
        </section>

        <!-- Year-wise Paper Cards -->
        <section class="grid-3">
          ${examCfg.pyqYears.map(py => {
            const yearQs = questions.filter(q => Number(q.pyqYear) === py.year);
            const best = analytics.pyqBestMap[py.year];
            const repInYear = yearQs.filter(q => q.isRepeated).length;
            const onlySample = yearQs.length > 0 && yearQs.every(q => q.isSample);
            return `
              <article class="pyq-card">
                <div class="pyq-year-row">
                  <span class="pyq-year">${py.year}</span>
                  ${best
                    ? `<span class="badge ${best.passed ? 'badge-correct' : 'badge-warn'}">શ્રેષ્ઠ: ${best.scorePct}%</span>`
                    : `<span class="badge badge-neutral">બાકી</span>`}
                </div>
                <div style="font-size:0.8rem;color:var(--text-secondary);font-weight:600">
                  તારીખ: ${esc(py.date)}
                  ${examId === 'tet2' ? ` • ${esc(window.TET_CONFIG.getStreamLabel(streamId))}` : ''}
                </div>
                <div class="pyq-tags">
                  ${py.tags.map(tg => `<span class="badge badge-accent">${esc(tg)}</span>`).join('')}
                  <span class="badge badge-neutral">${esc(py.difficulty)}</span>
                </div>
                <div class="pyq-meta">
                  <span>ઉપલબ્ધ: <strong>${yearQs.length}</strong> પ્રશ્નો${onlySample ? ' (નમૂના)' : ''}</span>
                  <span>${repInYear ? `વારંવાર: ${repInYear}` : esc(py.mode)}</span>
                </div>
                <button type="button" class="btn btn-primary btn-sm" style="width:100%" data-start-pyq="${py.year}" ${yearQs.length ? '' : 'disabled'}>
                  ${yearQs.length ? 'પેપર આપો (Start PYQ)' : 'JSON આયાત કરો'}
                </button>
              </article>
            `;
          }).join('')}
        </section>
      </div>
    `;

    // Bind events
    container.querySelectorAll('[data-pyq-stream]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.TETStorage.updateSettings({ tet2Stream: btn.dataset.pyqStream });
        window.TETApp.renderCurrentView();
      });
    });

    document.getElementById('btnRepeatedPyq')?.addEventListener('click', () => {
      window.TETExam.start({
        examId,
        streamId,
        testType: 'repeated',
        testTitle: `${examCfg.code} વારંવાર પૂછાતા પ્રશ્નો`,
        questions: shuffle(repeatedQs)
      });
    });

    container.querySelectorAll('[data-start-pyq]').forEach(btn => {
      btn.addEventListener('click', () => {
        const yr = Number(btn.dataset.startPyq);
        const yQs = questions.filter(q => Number(q.pyqYear) === yr);
        window.TETExam.start({
          examId,
          streamId,
          testType: 'pyq',
          pyqYear: yr,
          testTitle: `${examCfg.code} PYQ ${yr}`,
          questions: yQs
        });
      });
    });

    const box = document.getElementById('pyqImportBox');
    document.getElementById('btnTogglePyqImport')?.addEventListener('click', () => box.classList.toggle('hidden'));
    document.getElementById('btnClosePyqImport')?.addEventListener('click', () => box.classList.add('hidden'));

    document.getElementById('btnDownloadSampleJson')?.addEventListener('click', () => {
      const sample = [
        {
          id: `sample-${examId}-pyq-1`,
          exam: examId,
          part: 1,
          stream: 'common',
          subject: examId === 'tet1' ? 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર' : 'GK અને શિક્ષણમાં નવા પ્રવાહો',
          subTopic: examId === 'tet1' ? 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)' : 'શિક્ષણમાં નવા પ્રવાહો (NEP, DIKSHA, CCE)',
          question: 'નમૂના પ્રશ્ન: તમારો સાચો પ્રશ્ન અહીં લખો.',
          options: ['વિકલ્પ A', 'વિકલ્પ B', 'વિકલ્પ C', 'વિકલ્પ D'],
          answer: 0,
          explanation: 'સાચા ઉત્તરની ગુજરાતી સમજૂતી અહીં લખો.',
          pyqYear: examId === 'tet1' ? 2025 : 2023,
          isRepeated: true,
          difficulty: 'medium'
        }
      ];
      window.TETStorage.exportJsonFile(`gtet-${examId}-sample-template.json`, sample);
      window.TETApp.toast('નમૂના JSON ટેમ્પલેટ ડાઉનલોડ થયું!', 'success');
    });

    document.getElementById('pyqJsonFile')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('pyqJsonText').value = String(reader.result || '');
        window.TETApp.toast(`${file.name} લોડ થઈ ગયું — હવે "આયાત કરો" દબાવો.`, 'info');
      };
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('btnRunPyqImport')?.addEventListener('click', () => {
      const raw = document.getElementById('pyqJsonText').value.trim();
      const reportEl = document.getElementById('pyqImportReport');
      reportEl.classList.remove('hidden');
      if (!raw) {
        reportEl.innerHTML = `<div class="notice-banner" style="border-color:var(--wrong-border);background:var(--wrong-soft)">કૃપા કરીને પહેલા JSON પેસ્ટ કરો અથવા ફાઈલ પસંદ કરો.</div>`;
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const res = window.TETStorage.bulkImportQuestions(parsed);
        window.TETApp.refreshBadges();
        reportEl.innerHTML = `
          <div class="notice-banner ${res.ok ? 'success' : ''}">
            <div>
              <strong>આયાત પરિણામ:</strong> ${res.added} નવા ઉમેરાયા • ${res.updated} અપડેટ થયા • ${res.skipped} છોડ્યા.
              ${res.errors.length ? `<br><span style="color:var(--wrong)">${res.errors.map(esc).join('<br>')}</span>` : ''}
            </div>
          </div>
        `;
        if (res.ok) {
          window.TETApp.toast(`${res.added + res.updated} પ્રશ્નો સફળતાપૂર્વક આયાત થયા!`, 'success');
          setTimeout(() => window.TETApp.renderCurrentView(), 800);
        }
      } catch (err) {
        reportEl.innerHTML = `<div class="notice-banner" style="border-color:var(--wrong-border);background:var(--wrong-soft)">JSON ફોર્મેટ ખોટું છે: ${esc(err.message)}</div>`;
      }
    });
  }

  /* ========================================================================
     3. MISTAKE BANK — Deduplicated, Mastery Streak (2x = Mastered), Re-test
     ======================================================================== */
  let mistakeFilter = { tab: 'active', subject: 'all', year: 'all' };

  function renderMistakes(container, ctx) {
    const { examId, settings } = ctx;
    const examCfg = window.TET_CONFIG.exams[examId];
    const allQsMap = {};
    window.TETStorage.getAllQuestions(examId).forEach(q => { allQsMap[q.id] = q; });
    const mistakesMap = window.TETStorage.getMistakes(examId);

    const allEntries = Object.values(mistakesMap)
      .filter(m => allQsMap[m.questionId])
      .map(m => Object.assign({}, m, { q: allQsMap[m.questionId] }))
      .sort((a, b) => new Date(b.lastWrongDate || 0) - new Date(a.lastWrongDate || 0));

    const activeEntries = allEntries.filter(e => !e.mastered);
    const masteredEntries = allEntries.filter(e => e.mastered);
    const tabList = mistakeFilter.tab === 'mastered' ? masteredEntries : activeEntries;

    const subjectsInBank = [...new Set(tabList.map(e => e.subject))];
    const yearsInBank = [...new Set(tabList.map(e => e.pyqYear).filter(Boolean))].sort((a, b) => b - a);

    const filtered = tabList.filter(e => {
      if (mistakeFilter.subject !== 'all' && e.subject !== mistakeFilter.subject) return false;
      if (mistakeFilter.year !== 'all' && String(e.pyqYear) !== String(mistakeFilter.year)) return false;
      return true;
    });

    const keys = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="view-stack">
        <section class="section-heading">
          <div>
            <h2>ભૂલ બેંક (${examCfg.code})</h2>
            <p class="card-subtitle">રિ-ટેસ્ટમાં સતત 2 વાર સાચો ઉત્તર આપતાં પ્રશ્ન આપોઆપ "સુધારેલ (Mastered)" થશે</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm btn-secondary" id="btnExportMistakes" ${allEntries.length ? '' : 'disabled'}>Export JSON</button>
            <button type="button" class="btn btn-sm btn-primary" id="btnRetestMistakes" ${filtered.length ? '' : 'disabled'}>
              ભૂલોનો રિ-ટેસ્ટ આપો (${filtered.length})
            </button>
          </div>
        </section>

        <!-- Summary & Settings -->
        <section class="card card-compact">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px">
            <div class="seg-group">
              <button type="button" class="seg-btn ${mistakeFilter.tab === 'active' ? 'active' : ''}" data-mtab="active">
                સક્રિય ભૂલો (${activeEntries.length})
              </button>
              <button type="button" class="seg-btn ${mistakeFilter.tab === 'mastered' ? 'active' : ''}" data-mtab="mastered">
                સુધારેલ (${masteredEntries.length})
              </button>
            </div>
            <label class="checkbox-label">
              <input type="checkbox" id="chkIncludeSkipped" ${settings.includeSkippedInMistakes ? 'checked' : ''} />
              છોડેલા પ્રશ્નો પણ ભૂલ બેંકમાં ઉમેરો
            </label>
          </div>

          ${tabList.length ? `
            <div class="form-grid form-grid-2" style="margin-top:12px">
              <div>
                <label class="field-label" for="mFilterSubject">વિષય ફિલ્ટર</label>
                <select id="mFilterSubject" class="select">
                  <option value="all">બધા વિષયો</option>
                  ${subjectsInBank.map(s => `<option value="${esc(s)}" ${mistakeFilter.subject === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}
                </select>
              </div>
              <div>
                <label class="field-label" for="mFilterYear">PYQ વર્ષ ફિલ્ટર</label>
                <select id="mFilterYear" class="select">
                  <option value="all">બધા વર્ષ</option>
                  ${yearsInBank.map(y => `<option value="${y}" ${String(mistakeFilter.year) === String(y) ? 'selected' : ''}>${y}</option>`).join('')}
                </select>
              </div>
            </div>
          ` : ''}
        </section>

        <!-- Mistake List -->
        ${filtered.length === 0 ? `
          <div class="empty-state">
            <div class="empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 class="empty-title">${mistakeFilter.tab === 'mastered' ? 'હજી કોઈ સુધારેલ પ્રશ્ન નથી' : 'શાબાશ! અહીં કોઈ સક્રિય ભૂલ નથી'}</h3>
            <p class="empty-desc">
              ${mistakeFilter.tab === 'mastered'
                ? 'ભૂલ બેંકમાંથી રિ-ટેસ્ટ આપીને કોઈ પ્રશ્ન 2 વાર સતત સાચો કરો ત્યારે તે અહીં દેખાશે.'
                : 'તમે જ્યારે પણ કોઈ મોક ટેસ્ટ કે PYQ આપશો ત્યારે ખોટા પડેલા પ્રશ્નો આપોઆપ અહીં સંગ્રહિત થશે.'}
            </p>
            <button type="button" class="btn btn-primary btn-sm" id="btnGoHomeFromMistakes">મોક ટેસ્ટ આપો</button>
          </div>
        ` : `
          <div class="view-stack" style="gap:12px">
            ${filtered.map(item => `
              <article class="mistake-card">
                <div class="q-meta-row">
                  <div class="q-badges">
                    <span class="badge badge-accent">${esc(item.subject)}</span>
                    ${item.pyqYear ? `<span class="badge badge-neutral">PYQ ${item.pyqYear}</span>` : ''}
                    <span class="badge ${item.status === 'skipped' ? 'badge-warn' : 'badge-wrong'}">
                      ${item.status === 'skipped' ? 'છોડેલ' : `${item.wrongCount} વાર ખોટું`}
                    </span>
                    ${item.mastered ? `<span class="badge badge-correct">✓ સુધારેલ (Mastered)</span>` : ''}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px">
                    <span class="streak-dots" title="સળંગ સાચા ઉત્તરો: ${item.consecutiveCorrect || 0}/2">
                      <span class="streak-dot ${(item.consecutiveCorrect || 0) >= 1 ? 'filled' : ''}"></span>
                      <span class="streak-dot ${(item.consecutiveCorrect || 0) >= 2 ? 'filled' : ''}"></span>
                      <span style="font-size:0.72rem;color:var(--text-muted);font-weight:700">${item.consecutiveCorrect || 0}/2</span>
                    </span>
                    <button type="button" class="btn btn-sm btn-secondary" data-m-del="${esc(item.questionId)}" title="ભૂલ બેંકમાંથી દૂર કરો">દૂર કરો</button>
                  </div>
                </div>
                <div style="font-size:0.74rem;color:var(--text-muted)">
                  પેટા-વિષય: ${esc(item.subTopic)} • છેલ્લી ભૂલ: ${window.TETAnalytics.formatDateGujarati(item.lastWrongDate)}
                </div>
                ${item.q.instruction ? `<div class="q-instruction">સૂચના: ${esc(item.q.instruction)}</div>` : ''}
                <div class="mistake-q">${esc(item.q.question)}</div>
                <details>
                  <summary style="cursor:pointer;font-size:0.84rem;font-weight:700;color:var(--accent)">સાચો ઉત્તર અને સમજૂતી જુઓ</summary>
                  <div class="explanation-box" style="margin-top:8px">
                    <div style="margin-bottom:4px;color:var(--correct);font-weight:700">સાચો ઉત્તર (${keys[item.q.answer]}): ${esc(item.q.options[item.q.answer])}</div>
                    <div><strong>સમજૂતી:</strong> ${esc(item.q.explanation)}</div>
                  </div>
                </details>
              </article>
            `).join('')}
          </div>
        `}
      </div>
    `;

    container.querySelectorAll('[data-mtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        mistakeFilter.tab = btn.dataset.mtab;
        mistakeFilter.subject = 'all';
        mistakeFilter.year = 'all';
        renderMistakes(container, ctx);
      });
    });

    document.getElementById('chkIncludeSkipped')?.addEventListener('change', (e) => {
      window.TETStorage.updateSettings({ includeSkippedInMistakes: e.target.checked });
      window.TETApp.toast('ભૂલ બેંક સેટિંગ અપડેટ થયું.', 'info');
    });

    document.getElementById('mFilterSubject')?.addEventListener('change', (e) => {
      mistakeFilter.subject = e.target.value;
      renderMistakes(container, ctx);
    });

    document.getElementById('mFilterYear')?.addEventListener('change', (e) => {
      mistakeFilter.year = e.target.value;
      renderMistakes(container, ctx);
    });

    document.getElementById('btnRetestMistakes')?.addEventListener('click', () => {
      window.TETExam.start({
        examId,
        streamId: settings.tet2Stream,
        testType: 'mistake_retry',
        testTitle: `${examCfg.code} ભૂલ બેંક રિ-ટેસ્ટ`,
        questions: shuffle(filtered.map(f => f.q))
      });
    });

    document.getElementById('btnExportMistakes')?.addEventListener('click', () => {
      window.TETStorage.exportJsonFile(`gtet-${examId}-mistake-bank.json`, {
        exam: examId,
        exportedAt: new Date().toISOString(),
        mistakes: allEntries.map(e => ({
          questionId: e.questionId,
          subject: e.subject,
          subTopic: e.subTopic,
          pyqYear: e.pyqYear,
          wrongCount: e.wrongCount,
          mastered: e.mastered,
          consecutiveCorrect: e.consecutiveCorrect,
          question: e.q
        }))
      });
      window.TETApp.toast('ભૂલ બેંક JSON ડાઉનલોડ થઈ!', 'success');
    });

    document.getElementById('btnGoHomeFromMistakes')?.addEventListener('click', () => window.TETApp.navigate('home'));

    container.querySelectorAll('[data-m-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.mDel;
        const map = window.TETStorage.getMistakes(examId);
        delete map[id];
        window.TETStorage.saveMistakes(examId, map);
        window.TETApp.refreshBadges();
        window.TETApp.toast('પ્રશ્ન ભૂલ બેંકમાંથી દૂર કર્યો.', 'info');
        renderMistakes(container, ctx);
      });
    });
  }

  /* ========================================================================
     4. ANALYTICS — Top 3 Focus Areas, Heatmap, Time Review, Trend Chart
     ======================================================================== */
  function buildTrendSvg(attempts) {
    const recent = attempts.slice(0, 10).reverse();
    if (!recent.length) return '';
    const w = 520;
    const h = 180;
    const padL = 36;
    const padR = 16;
    const padT = 20;
    const padB = 34;
    const chartW = w - padL - padR;
    const chartH = h - padT - padB;

    const points = recent.map((a, idx) => {
      const x = recent.length === 1 ? padL + chartW / 2 : padL + (idx / (recent.length - 1)) * chartW;
      const y = padT + chartH - (a.scorePct / 100) * chartH;
      return { x, y, pct: a.scorePct, label: `#${idx + 1}` };
    });

    const poly = points.map(p => `${p.x},${p.y}`).join(' ');
    const cutoffPct = recent[recent.length - 1].cutoffPercent || 60;
    const cutoffY = padT + chartH - (cutoffPct / 100) * chartH;

    return `
      <svg viewBox="0 0 ${w} ${h}" class="trend-svg" role="img" aria-label="સ્કોર પ્રગતિ આલેખ">
        ${[0, 25, 50, 75, 100].map(v => {
          const y = padT + chartH - (v / 100) * chartH;
          return `
            <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="var(--border)" stroke-width="1" />
            <text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${v}%</text>
          `;
        }).join('')}
        <line x1="${padL}" y1="${cutoffY}" x2="${w - padR}" y2="${cutoffY}" stroke="var(--warn)" stroke-width="1.5" stroke-dasharray="5 4" />
        <text x="${w - padR}" y="${cutoffY - 4}" text-anchor="end" font-size="10" font-weight="700" fill="var(--warn)">કટ-ઓફ ${cutoffPct}%</text>
        ${points.length > 1 ? `<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${poly}" />` : ''}
        ${points.map(p => `
          <circle cx="${p.x}" cy="${p.y}" r="4.5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" />
          <text x="${p.x}" y="${p.y - 9}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text)">${p.pct}%</text>
          <text x="${p.x}" y="${h - 12}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${p.label}</text>
        `).join('')}
      </svg>
    `;
  }

  function renderAnalytics(container, ctx) {
    const { examId, settings } = ctx;
    const examCfg = window.TET_CONFIG.exams[examId];
    const analytics = window.TETAnalytics.getCumulativeAnalytics(examId, settings.tet2Stream);
    const cutoff = window.TETAnalytics.getCutoffInfo(settings.cutoffCategory);

    if (analytics.attemptCount === 0) {
      container.innerHTML = `
        <div class="view-stack">
          <section class="section-heading">
            <h2>નબળા વિષય વિશ્લેષણ અને અભ્યાસ આયોજન (${examCfg.code})</h2>
          </section>
          <div class="empty-state">
            <div class="empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
            </div>
            <h3 class="empty-title">હજી સુધી કોઈ પરીક્ષા આપી નથી</h3>
            <p class="empty-desc">ઓછામાં ઓછો એક મોક ટેસ્ટ અથવા PYQ આપો — એપ આપોઆપ જણાવશે કે ક્યાં ભૂલ થઈ, કયા વિષયમાં સૌથી વધુ મહેનત કરવાની જરૂર છે, અને સમય વ્યવસ્થાપન કેવું છે.</p>
            <button type="button" class="btn btn-primary btn-sm" id="btnEmptyStartTest">પ્રથમ મોક ટેસ્ટ આપો</button>
          </div>
        </div>
      `;
      document.getElementById('btnEmptyStartTest')?.addEventListener('click', () => window.TETApp.navigate('home'));
      return;
    }

    container.innerHTML = `
      <div class="view-stack">
        <section class="section-heading">
          <div>
            <h2>વિશ્લેષણ અને અભ્યાસ આયોજન (${examCfg.code})</h2>
            <p class="card-subtitle">ક્યાં ભૂલ થઈ, ક્યાં વધુ મહેનત કરવી અને સમય વ્યવસ્થાપન સમીક્ષા</p>
          </div>
          <button type="button" class="btn btn-sm btn-danger-soft" id="btnResetAnalytics">ડેટા રીસેટ કરો</button>
        </section>

        <!-- Auto-Generated Next-Step Gujarati Tip -->
        <section class="tip-card">
          <div class="tip-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          </div>
          <div>
            <div style="font-size:0.82rem;font-weight:800;color:var(--accent);margin-bottom:2px">તમારું આગામી પગલું (Smart Study Plan)</div>
            <p style="font-size:0.9rem;line-height:1.55">${esc(analytics.tip)}</p>
          </div>
        </section>

        <!-- KPI Strip -->
        <section class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">કુલ પ્રશ્નો ઉકેલ્યા</div>
            <div class="stat-value">${analytics.totalQ}</div>
            <div class="stat-sub">${analytics.attemptCount} પ્રયાસોમાં</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">કુલ ચોકસાઈ</div>
            <div class="stat-value" style="color:${analytics.overallPct >= cutoff.percent ? 'var(--correct)' : 'var(--warn)'}">${analytics.overallPct}%</div>
            <div class="stat-sub">શ્રેષ્ઠ: ${analytics.bestScore}%</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">સરેરાશ સમય / પ્રશ્ન</div>
            <div class="stat-value" style="color:${analytics.avgSecAll > 48 ? 'var(--wrong)' : 'var(--correct)'}">${analytics.avgSecAll} સે.</div>
            <div class="stat-sub">લક્ષ્ય: ≤ 48 સે./પ્રશ્ન</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">ભૂલ બેંક</div>
            <div class="stat-value" style="color:var(--wrong)">${analytics.activeMistakes.length}</div>
            <div class="stat-sub">${analytics.masteredMistakes.length} સુધારેલ</div>
          </div>
        </section>

        <!-- Top 3 Focus Areas Weighted by Marks -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">અહીં સૌથી વધુ મહેનત કરો (Top 3 Focus Areas)</h3>
              <p class="card-subtitle">ઓછી ચોકસાઈ × પરીક્ષા ગુણ ભારણ ના આધારે ક્રમબદ્ધ</p>
            </div>
          </div>
          ${analytics.focusAreas.length === 0
            ? `<div class="notice-banner success">🎉 બધા પ્રયત્ન કરેલા પેટા-વિષયોમાં તમારી ચોકસાઈ 85% થી વધુ છે!</div>`
            : `<div class="grid-3">
                ${analytics.focusAreas.map((f, idx) => `
                  <article class="focus-card">
                    <div style="display:flex;align-items:center;gap:8px">
                      <span class="focus-rank">${idx + 1}</span>
                      <span class="badge ${f.status.badgeClass}">${f.pct}% ચોકસાઈ</span>
                    </div>
                    <div style="font-size:0.88rem;font-weight:700;margin-top:4px">${esc(f.subject)}</div>
                    <div style="font-size:0.78rem;color:var(--text-secondary)">${esc(f.subTopic)}</div>
                    <div style="font-size:0.74rem;color:var(--text-muted);margin-top:auto;padding-top:6px">
                      ગુણ ભારણ: <strong>~${f.weight} ગુણ</strong> • ${f.correct}/${f.total} સાચા
                    </div>
                  </article>
                `).join('')}
              </div>`
          }
        </section>

        <!-- Splits + Time Management -->
        <section class="grid-2">
          <div class="card">
            <h3 class="card-title" style="margin-bottom:12px">
              ${examId === 'tet1' ? 'શિક્ષણશાસ્ત્ર (85) vs વિષયવસ્તુ (65)' : 'ભાગ-1/ભાગ-2 અને Pedagogy વિભાજન'}
            </h3>
            ${[
              { label: 'શિક્ષણશાસ્ત્ર (Pedagogy)', data: analytics.splits.pedagogy },
              { label: 'વિષયવસ્તુ અને GK (Content)', data: analytics.splits.content },
              ...(examId === 'tet2' ? [
                { label: 'ભાગ-1 સામાન્ય (75 ગુણ)', data: analytics.splits.part1 },
                { label: 'ભાગ-2 વિષય વિશિષ્ટ (75 ગુણ)', data: analytics.splits.part2 }
              ] : [])
            ].filter(r => r.data && r.data.total > 0).map(r => {
              const cls = window.TETAnalytics.classifyAccuracy(r.data.pct);
              return `
                <div style="margin-bottom:12px">
                  <div class="heatmap-head" style="margin-bottom:4px">
                    <span class="heatmap-name">${esc(r.label)}</span>
                    <span class="badge ${cls.badgeClass}">${r.data.correct}/${r.data.total} (${r.data.pct}%)</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill ${cls.barClass}" style="width:${r.data.pct}%"></div></div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="card">
            <h3 class="card-title" style="margin-bottom:10px">સમય વ્યવસ્થાપન સમીક્ષા (લક્ષ્ય: 48 સે./પ્રશ્ન)</h3>
            <p class="card-subtitle" style="margin-bottom:10px">150 પ્રશ્નો / 120 મિનિટ = પ્રતિ પ્રશ્ન સરેરાશ 48 સેકન્ડ</p>
            ${analytics.slowSubjects.length
              ? `<div class="view-stack" style="gap:8px">
                  ${analytics.slowSubjects.map(s => `
                    <div class="heatmap-row" style="border-color:var(--wrong-border);background:var(--wrong-soft)">
                      <div class="heatmap-head">
                        <span class="heatmap-name">${esc(s.subject)}</span>
                        <span class="badge badge-wrong">${s.avgSec} સે./પ્રશ્ન (ધીમું)</span>
                      </div>
                      <span class="heatmap-sub">લક્ષ્ય કરતાં +${s.avgSec - 48} સેકન્ડ વધુ સમય લાગે છે</span>
                    </div>
                  `).join('')}
                </div>`
              : `<div class="notice-banner success">✓ ઉત્તમ ઝડપ! કોઈ પણ વિષયમાં સરેરાશ સમય 48 સેકન્ડથી વધુ નથી.</div>`
            }
          </div>
        </section>

        <!-- Sub-topic Heatmap -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">વિષય અને પેટા-વિષય હીટમેપ (Accuracy Heatmap)</h3>
              <p class="card-subtitle">મજબૂત (≥75%) • મધ્યમ (50–74%) • નબળું (&lt;50%)</p>
            </div>
          </div>
          <div class="view-stack" style="gap:8px">
            ${analytics.subTopicsList.map(st => `
              <div class="heatmap-row">
                <div class="heatmap-head">
                  <div>
                    <div class="heatmap-name">${esc(st.subTopic)}</div>
                    <div class="heatmap-sub">${esc(st.subject)} • ${st.correct}/${st.total} સાચા • ${st.avgSec} સે./પ્ર.</div>
                  </div>
                  <span class="badge ${st.status.badgeClass}">${st.pct}% • ${st.status.label}</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill ${st.status.barClass}" style="width:${st.pct}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- Trend Chart & PYQ Year Summary -->
        <section class="grid-2">
          <div class="card">
            <h3 class="card-title" style="margin-bottom:8px">છેલ્લા 10 ટેસ્ટનો સ્કોર ટ્રેન્ડ</h3>
            <div class="chart-wrap">${buildTrendSvg(analytics.attempts)}</div>
          </div>
          <div class="card">
            <h3 class="card-title" style="margin-bottom:8px">PYQ વર્ષવાર પ્રદર્શન (2011–2025)</h3>
            ${analytics.yearTrend.length === 0
              ? `<p class="card-subtitle">જૂના પેપર (PYQ) આપો — અહીં વર્ષવાર પ્રગતિ દેખાશે.</p>`
              : `<div class="attempts-list">
                  ${analytics.yearTrend.map(y => {
                    const cls = window.TETAnalytics.classifyAccuracy(y.avgPct);
                    return `
                      <div class="attempt-row">
                        <div class="attempt-info">
                          <div class="attempt-title">વર્ષ ${y.year}</div>
                          <div class="attempt-meta">${y.attempts} પ્રયાસ</div>
                        </div>
                        <span class="badge ${cls.badgeClass}">સરેરાશ ${y.avgPct}%</span>
                      </div>
                    `;
                  }).join('')}
                </div>`
            }
          </div>
        </section>

        <!-- Recent Attempts Log -->
        <section class="card">
          <h3 class="card-title" style="margin-bottom:10px">તાજેતરના પ્રયાસો (Recent Attempts)</h3>
          <div class="attempts-list">
            ${analytics.attempts.slice(0, 10).map(a => `
              <div class="attempt-row">
                <div class="attempt-info">
                  <div class="attempt-title">${esc(a.testTitle)}</div>
                  <div class="attempt-meta">
                    ${window.TETAnalytics.formatDateGujarati(a.date)} • ${window.TETAnalytics.formatSeconds(a.totalTimeSec)} (${a.avgSecPerQ} સે./પ્ર.) • ${a.correct}/${a.total} સાચા
                  </div>
                </div>
                <span class="badge ${a.passed ? 'badge-correct' : 'badge-wrong'}">${a.scorePct}% ${a.passed ? 'ઉત્તીર્ણ' : 'અનુત્તીર્ણ'}</span>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    document.getElementById('btnResetAnalytics')?.addEventListener('click', () => {
      window.TETApp.openModal({
        title: `${examCfg.code} વિશ્લેષણ રીસેટ કરવું છે?`,
        html: `<p class="modal-desc">ફક્ત <strong>${examCfg.code}</strong> ના બધા પ્રયાસો અને ભૂલ બેંક સાફ થઈ જશે. ${examId === 'tet1' ? 'TET-2' : 'TET-1'} નો ડેટા અને તમારા કસ્ટમ પ્રશ્નો સુરક્ષિત રહેશે.</p>`,
        actions: [
          { label: 'રદ કરો', cls: 'btn-secondary' },
          {
            label: 'હા, રીસેટ કરો',
            cls: 'btn-danger',
            onClick: () => {
              window.TETStorage.resetExamProgress(examId);
              window.TETApp.refreshBadges();
              window.TETApp.toast(`${examCfg.code} વિશ્લેષણ રીસેટ થયું.`, 'info');
              renderAnalytics(container, ctx);
            }
          }
        ]
      });
    });
  }

  /* ========================================================================
     5. MANAGE — Question Bank Manager, Single Add, Bulk JSON, Export/Delete
     ======================================================================== */
  function renderManage(container, ctx) {
    const { examId, settings } = ctx;
    const customList = window.TETStorage.getCustomQuestions();
    const starterList = window.TET_STARTER_QUESTIONS || [];
    const subjectsForActive = window.TET_CONFIG.getSubjectsForExam(examId, settings.tet2Stream);

    container.innerHTML = `
      <div class="view-stack">
        <section class="section-heading">
          <div>
            <h2>પ્રશ્ન બેંક મેનેજર</h2>
            <p class="card-subtitle">સ્ટાર્ટર: ${starterList.length} પ્રશ્નો • તમારા ઉમેરેલા કસ્ટમ: ${customList.length} પ્રશ્નો</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm btn-secondary" id="btnExportAllBank">સંપૂર્ણ બેંક Export (.json)</button>
            <button type="button" class="btn btn-sm btn-secondary" id="btnExportCustomOnly" ${customList.length ? '' : 'disabled'}>કસ્ટમ Export</button>
          </div>
        </section>

        <!-- Single MCQ Add Form -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">નવો MCQ પ્રશ્ન ઉમેરો</h3>
              <p class="card-subtitle">તમારો પ્રશ્ન તરત જ મોક ટેસ્ટ અને PYQ હબમાં ઉપલબ્ધ થશે</p>
            </div>
          </div>

          <form id="singleAddForm" class="form-grid" novalidate>
            <div class="form-grid form-grid-2">
              <div>
                <label class="field-label" for="qExam">પરીક્ષા</label>
                <select id="qExam" class="select">
                  <option value="tet1" ${examId === 'tet1' ? 'selected' : ''}>TET-1 (ધોરણ 1-5)</option>
                  <option value="tet2" ${examId === 'tet2' ? 'selected' : ''}>TET-2 (ધોરણ 6-8)</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="qStream">શાખા (Stream)</label>
                <select id="qStream" class="select">
                  <option value="common">common (સામાન્ય)</option>
                  <option value="maths_sci">maths_sci (ગણિત-વિજ્ઞાન)</option>
                  <option value="languages">languages (ભાષા)</option>
                  <option value="social_sci">social_sci (સામાજિક વિજ્ઞાન)</option>
                </select>
              </div>
            </div>

            <div class="form-grid form-grid-2">
              <div>
                <label class="field-label" for="qSubject">વિષય *</label>
                <input id="qSubject" class="input" list="subjectSuggestions" placeholder="દા.ત. બાળવિકાસ અને શિક્ષણશાસ્ત્ર" required />
                <datalist id="subjectSuggestions">
                  ${subjectsForActive.map(s => `<option value="${esc(s.name)}"></option>`).join('')}
                </datalist>
              </div>
              <div>
                <label class="field-label" for="qSubTopic">પેટા-વિષય *</label>
                <input id="qSubTopic" class="input" placeholder="દા.ત. RTE 2009 / સંધિ / ટકાવારી" required />
              </div>
            </div>

            <div>
              <label class="field-label" for="qText">પ્રશ્ન *</label>
              <textarea id="qText" class="textarea" placeholder="અહીં પ્રશ્ન લખો..." required></textarea>
            </div>

            <div class="form-grid form-grid-2">
              <div><label class="field-label" for="qOpt0">વિકલ્પ A *</label><input id="qOpt0" class="input" required /></div>
              <div><label class="field-label" for="qOpt1">વિકલ્પ B *</label><input id="qOpt1" class="input" required /></div>
              <div><label class="field-label" for="qOpt2">વિકલ્પ C *</label><input id="qOpt2" class="input" required /></div>
              <div><label class="field-label" for="qOpt3">વિકલ્પ D *</label><input id="qOpt3" class="input" required /></div>
            </div>

            <div class="form-grid form-grid-2">
              <div>
                <label class="field-label" for="qAnswer">સાચો ઉત્તર</label>
                <select id="qAnswer" class="select">
                  <option value="0">વિકલ્પ A</option>
                  <option value="1">વિકલ્પ B</option>
                  <option value="2">વિકલ્પ C</option>
                  <option value="3">વિકલ્પ D</option>
                </select>
              </div>
              <div>
                <label class="field-label" for="qDiff">કઠિનાઈ સ્તર</label>
                <select id="qDiff" class="select">
                  <option value="easy">સરળ (Easy)</option>
                  <option value="medium" selected>મધ્યમ (Medium)</option>
                  <option value="hard">કઠિન (Hard)</option>
                </select>
              </div>
            </div>

            <div class="form-grid form-grid-2">
              <div>
                <label class="field-label" for="qYear">PYQ વર્ષ (વૈકલ્પિક)</label>
                <input id="qYear" type="number" min="2010" max="2030" class="input" placeholder="દા.ત. 2025" />
              </div>
              <div style="display:flex;align-items:flex-end;padding-bottom:10px">
                <label class="checkbox-label">
                  <input type="checkbox" id="qRepeated" />
                  વારંવાર પૂછાતો પ્રશ્ન (isRepeated)
                </label>
              </div>
            </div>

            <div>
              <label class="field-label" for="qExplanation">ગુજરાતી સમજૂતી *</label>
              <textarea id="qExplanation" class="textarea" placeholder="સાચા ઉત્તરની ટૂંકી અને સ્પષ્ટ સમજૂતી..." required></textarea>
            </div>

            <div id="singleAddError" class="hidden"></div>

            <div>
              <button type="submit" class="btn btn-primary">પ્રશ્ન સાચવો</button>
            </div>
          </form>
        </section>

        <!-- Bulk JSON Import -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">બલ્ક JSON આયાત (Import Full Bank / PYQ)</h3>
              <p class="card-subtitle">એક સાથે 10, 50 કે 150 પ્રશ્નોની JSON ફાઈલ અપલોડ અથવા પેસ્ટ કરો</p>
            </div>
          </div>
          <div class="form-grid">
            <input type="file" id="mgrJsonFile" accept=".json,application/json" class="input" />
            <textarea id="mgrJsonText" class="textarea code" placeholder='[{ "exam": "tet1", "stream": "common", "subject": "...", "subTopic": "...", "question": "...", "options": ["A","B","C","D"], "answer": 0, "explanation": "...", "difficulty": "medium" }]'></textarea>
            <div>
              <button type="button" class="btn btn-primary" id="btnMgrImport">JSON આયાત કરો</button>
            </div>
            <div id="mgrImportReport" class="hidden"></div>
          </div>
        </section>

        <!-- Custom Questions List & Delete -->
        <section class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">તમારા ઉમેરેલા કસ્ટમ પ્રશ્નો (${customList.length})</h3>
              <p class="card-subtitle">ફક્ત કસ્ટમ પ્રશ્નો અહીંથી ડિલીટ કરી શકાય છે</p>
            </div>
          </div>
          ${customList.length === 0
            ? `<p class="card-subtitle">હજી સુધી કોઈ કસ્ટમ પ્રશ્ન ઉમેરાયો નથી.</p>`
            : `<div class="view-stack" style="gap:10px">
                ${customList.slice(0, 50).map(q => `
                  <article class="attempt-row" style="align-items:flex-start">
                    <div class="attempt-info">
                      <div class="q-badges" style="margin-bottom:5px">
                        <span class="badge badge-accent">${q.exam.toUpperCase()}</span>
                        <span class="badge badge-neutral">${esc(q.subject)}</span>
                        ${q.pyqYear ? `<span class="badge badge-warn">PYQ ${q.pyqYear}</span>` : ''}
                        ${q.isRepeated ? `<span class="badge badge-wrong">વારંવાર</span>` : ''}
                      </div>
                      <div class="attempt-title" style="font-weight:600">${esc(q.question)}</div>
                      <div class="attempt-meta">${esc(q.subTopic)} • ઉત્તર: ${['A', 'B', 'C', 'D'][q.answer]}</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-danger-soft" data-del-custom="${esc(q.id)}">ડિલીટ</button>
                  </article>
                `).join('')}
              </div>`
          }
        </section>
      </div>
    `;

    // Bind Single Add
    document.getElementById('singleAddForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const qObj = {
        exam: document.getElementById('qExam').value,
        stream: document.getElementById('qStream').value,
        subject: document.getElementById('qSubject').value,
        subTopic: document.getElementById('qSubTopic').value,
        question: document.getElementById('qText').value,
        options: [
          document.getElementById('qOpt0').value,
          document.getElementById('qOpt1').value,
          document.getElementById('qOpt2').value,
          document.getElementById('qOpt3').value
        ],
        answer: Number(document.getElementById('qAnswer').value),
        difficulty: document.getElementById('qDiff').value,
        pyqYear: document.getElementById('qYear').value || undefined,
        isRepeated: document.getElementById('qRepeated').checked,
        explanation: document.getElementById('qExplanation').value
      };
      const errBox = document.getElementById('singleAddError');
      const res = window.TETStorage.addCustomQuestion(qObj);
      if (!res.ok) {
        errBox.classList.remove('hidden');
        errBox.innerHTML = `<div class="notice-banner" style="border-color:var(--wrong-border);background:var(--wrong-soft)">${res.errors.map(esc).join('<br>')}</div>`;
        return;
      }
      errBox.classList.add('hidden');
      window.TETApp.toast('નવો પ્રશ્ન સફળતાપૂર્વક ઉમેરાયો!', 'success');
      renderManage(container, ctx);
    });

    // Export Full Bank / Custom
    document.getElementById('btnExportAllBank')?.addEventListener('click', () => {
      window.TETStorage.exportJsonFile('gujarat-tet-full-question-bank.json', window.TETStorage.getAllQuestions());
      window.TETApp.toast('સંપૂર્ણ પ્રશ્ન બેંક ડાઉનલોડ થઈ!', 'success');
    });
    document.getElementById('btnExportCustomOnly')?.addEventListener('click', () => {
      window.TETStorage.exportJsonFile('gujarat-tet-custom-questions.json', window.TETStorage.getCustomQuestions());
      window.TETApp.toast('કસ્ટમ પ્રશ્નો ડાઉનલોડ થયા!', 'success');
    });

    // Bulk JSON Import
    document.getElementById('mgrJsonFile')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById('mgrJsonText').value = String(reader.result || '');
      };
      reader.readAsText(file, 'utf-8');
    });

    document.getElementById('btnMgrImport')?.addEventListener('click', () => {
      const raw = document.getElementById('mgrJsonText').value.trim();
      const rep = document.getElementById('mgrImportReport');
      rep.classList.remove('hidden');
      if (!raw) {
        rep.innerHTML = `<div class="notice-banner" style="border-color:var(--wrong-border);background:var(--wrong-soft)">કૃપા કરીને JSON Array પેસ્ટ કરો અથવા ફાઈલ અપલોડ કરો.</div>`;
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const res = window.TETStorage.bulkImportQuestions(parsed);
        rep.innerHTML = `
          <div class="notice-banner ${res.ok ? 'success' : ''}">
            <div>
              <strong>પરિણામ:</strong> ${res.added} ઉમેરાયા • ${res.updated} અપડેટ • ${res.skipped} છોડ્યા.
              ${res.errors.length ? `<br><span style="color:var(--wrong)">${res.errors.map(esc).join('<br>')}</span>` : ''}
            </div>
          </div>
        `;
        if (res.ok) {
          window.TETApp.toast(`${res.added + res.updated} પ્રશ્નો આયાત થયા!`, 'success');
          setTimeout(() => renderManage(container, ctx), 700);
        }
      } catch (err) {
        rep.innerHTML = `<div class="notice-banner" style="border-color:var(--wrong-border);background:var(--wrong-soft)">JSON અમાન્ય છે: ${esc(err.message)}</div>`;
      }
    });

    // Delete Custom Question (with in-page confirm modal)
    container.querySelectorAll('[data-del-custom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.delCustom;
        window.TETApp.openModal({
          title: 'કસ્ટમ પ્રશ્ન ડિલીટ કરવો છે?',
          html: `<p class="modal-desc">આ પ્રશ્ન પ્રશ્ન બેંક અને ભૂલ બેંકમાંથી કાયમ માટે દૂર થઈ જશે.</p>`,
          actions: [
            { label: 'રદ કરો', cls: 'btn-secondary' },
            {
              label: 'હા, ડિલીટ કરો',
              cls: 'btn-danger',
              onClick: () => {
                window.TETStorage.deleteCustomQuestion(id);
                window.TETApp.refreshBadges();
                window.TETApp.toast('પ્રશ્ન ડિલીટ થયો.', 'info');
                renderManage(container, ctx);
              }
            }
          ]
        });
      });
    });
  }

  return { renderHome, renderPYQ, renderMistakes, renderAnalytics, renderManage };
})();
