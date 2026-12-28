/* ==========================================================================
   Safe localStorage Layer — Strictly separates TET-1 and TET-2 workspaces
   Every read/write wrapped in try/catch for total resilience.
   ========================================================================== */

window.TETStorage = (function () {
  const KEYS = {
    settings: 'gtet_v1_settings',
    customQuestions: 'gtet_v1_custom_questions',
    attempts_tet1: 'gtet_v1_attempts_tet1',
    attempts_tet2: 'gtet_v1_attempts_tet2',
    mistakes_tet1: 'gtet_v1_mistakes_tet1',
    mistakes_tet2: 'gtet_v1_mistakes_tet2'
  };

  const DEFAULT_SETTINGS = {
    activeExam: 'tet1',
    tet2Stream: 'maths_sci',
    cutoffCategory: 'general', // 'general' (90) | 'reserved' (82)
    theme: 'light',
    includeSkippedInMistakes: true
  };

  function safeRead(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null || raw === undefined) return fallback;
      const parsed = JSON.parse(raw);
      return parsed === null ? fallback : parsed;
    } catch (e) {
      console.warn('localStorage read error:', key, e);
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.warn('localStorage write error:', key, e);
      return false;
    }
  }

  function getSettings() {
    const saved = safeRead(KEYS.settings, {});
    return Object.assign({}, DEFAULT_SETTINGS, saved || {});
  }

  function updateSettings(patch) {
    const next = Object.assign({}, getSettings(), patch);
    safeWrite(KEYS.settings, next);
    return next;
  }

  function getCustomQuestions() {
    const list = safeRead(KEYS.customQuestions, []);
    return Array.isArray(list) ? list : [];
  }

  function saveCustomQuestions(list) {
    return safeWrite(KEYS.customQuestions, list);
  }

  function getAllQuestions(examId, streamId) {
    const starter = Array.isArray(window.TET_STARTER_QUESTIONS) ? window.TET_STARTER_QUESTIONS : [];
    const custom = getCustomQuestions();
    const combined = [...starter, ...custom];
    if (!examId) return combined;
    return combined.filter(q => {
      if (q.exam !== examId) return false;
      if (examId === 'tet2' && streamId) {
        return q.stream === 'common' || q.stream === streamId;
      }
      return true;
    });
  }

  function validateQuestion(q) {
    const errors = [];
    if (!q || typeof q !== 'object') {
      return ['પ્રશ્ન ઓબ્જેક્ટ માન્ય નથી.'];
    }
    if (q.exam !== 'tet1' && q.exam !== 'tet2') {
      errors.push('exam ફક્ત "tet1" અથવા "tet2" હોવું જોઈએ.');
    }
    const validStreams = ['common', 'maths_sci', 'languages', 'social_sci'];
    if (!validStreams.includes(q.stream)) {
      errors.push('stream "common", "maths_sci", "languages" અથવા "social_sci" હોવું જોઈએ.');
    }
    if (!q.subject || typeof q.subject !== 'string' || !q.subject.trim()) {
      errors.push('subject ફરજિયાત છે.');
    }
    if (!q.subTopic || typeof q.subTopic !== 'string' || !q.subTopic.trim()) {
      errors.push('subTopic ફરજિયાત છે.');
    }
    if (!q.question || typeof q.question !== 'string' || !q.question.trim()) {
      errors.push('question લખાણ ફરજિયાત છે.');
    }
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => typeof o !== 'string' || !o.trim())) {
      errors.push('options માં બરાબર 4 બિન-ખાલી વિકલ્પો હોવા જોઈએ.');
    }
    if (![0, 1, 2, 3].includes(Number(q.answer))) {
      errors.push('answer 0, 1, 2 અથવા 3 હોવું જોઈએ.');
    }
    if (!q.explanation || typeof q.explanation !== 'string' || !q.explanation.trim()) {
      errors.push('explanation સમજૂતી ફરજિયાત છે.');
    }
    return errors;
  }

  function normalizeQuestion(q, fallbackId) {
    const diff = ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium';
    const partVal = q.part === 2 || q.part === 1 ? Number(q.part) : (q.exam === 'tet2' && q.stream !== 'common' ? 2 : 1);
    const pyqNum = q.pyqYear !== undefined && q.pyqYear !== null && q.pyqYear !== '' ? Number(q.pyqYear) : undefined;
    const isPed = q.kind === 'pedagogy' || /શિક્ષણશાસ્ત્ર|pedagogy|method|શિક્ષણપદ્ધતિ|બાળવિકાસ|સમાવેશી/i.test(`${q.subject} ${q.subTopic}`);
    const obj = {
      id: (q.id && String(q.id).trim()) || fallbackId || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      exam: q.exam,
      part: partVal,
      stream: q.stream,
      subject: q.subject.trim(),
      subTopic: q.subTopic.trim(),
      question: q.question.trim(),
      options: q.options.map(o => o.trim()),
      answer: Number(q.answer),
      explanation: q.explanation.trim(),
      difficulty: diff,
      kind: q.kind || (isPed ? 'pedagogy' : 'content'),
      isRepeated: Boolean(q.isRepeated),
      isCustom: true,
      isSample: Boolean(q.isSample)
    };
    if (q.instruction && String(q.instruction).trim()) obj.instruction = String(q.instruction).trim();
    if (pyqNum && !Number.isNaN(pyqNum)) obj.pyqYear = pyqNum;
    return obj;
  }

  function addCustomQuestion(q) {
    const errs = validateQuestion(q);
    if (errs.length) return { ok: false, errors: errs };
    const list = getCustomQuestions();
    const norm = normalizeQuestion(q);
    // Deduplicate by id if already exists
    const idx = list.findIndex(x => x.id === norm.id);
    if (idx >= 0) list[idx] = norm;
    else list.unshift(norm);
    saveCustomQuestions(list);
    return { ok: true, question: norm };
  }

  function bulkImportQuestions(items) {
    if (!Array.isArray(items)) {
      return { ok: false, added: 0, updated: 0, skipped: 0, errors: ['JSON એક Array ([...]) હોવો જોઈએ.'] };
    }
    const existing = getCustomQuestions();
    const starterIds = new Set((window.TET_STARTER_QUESTIONS || []).map(q => q.id));
    let added = 0;
    let updated = 0;
    let skipped = 0;
    const errors = [];

    items.forEach((raw, idx) => {
      const errs = validateQuestion(raw);
      if (errs.length) {
        skipped++;
        if (errors.length < 10) errors.push(`પ્રશ્ન #${idx + 1}: ${errs.join(' ')}`);
        return;
      }
      const norm = normalizeQuestion(raw, `imp-${Date.now()}-${idx}`);
      if (starterIds.has(norm.id)) {
        norm.id = `${norm.id}-c${Date.now().toString(36).slice(-4)}`;
      }
      const eIdx = existing.findIndex(x => x.id === norm.id);
      if (eIdx >= 0) {
        existing[eIdx] = norm;
        updated++;
      } else {
        existing.unshift(norm);
        added++;
      }
    });

    if (added > 0 || updated > 0) {
      saveCustomQuestions(existing);
    }
    return { ok: added + updated > 0, added, updated, skipped, errors };
  }

  function deleteCustomQuestion(id) {
    const list = getCustomQuestions().filter(q => q.id !== id);
    saveCustomQuestions(list);
    // Also clean from mistake banks if deleted
    ['tet1', 'tet2'].forEach(ex => {
      const mKey = ex === 'tet1' ? KEYS.mistakes_tet1 : KEYS.mistakes_tet2;
      const map = safeRead(mKey, {});
      if (map && map[id]) {
        delete map[id];
        safeWrite(mKey, map);
      }
    });
    return list;
  }

  function getAttempts(examId) {
    const key = examId === 'tet2' ? KEYS.attempts_tet2 : KEYS.attempts_tet1;
    const list = safeRead(key, []);
    return Array.isArray(list) ? list : [];
  }

  function saveAttempt(examId, attempt) {
    const key = examId === 'tet2' ? KEYS.attempts_tet2 : KEYS.attempts_tet1;
    const list = getAttempts(examId);
    list.unshift(attempt);
    // Keep latest 100 attempts per exam
    if (list.length > 100) list.length = 100;
    safeWrite(key, list);
    return list;
  }

  function getMistakes(examId) {
    const key = examId === 'tet2' ? KEYS.mistakes_tet2 : KEYS.mistakes_tet1;
    const map = safeRead(key, {});
    return map && typeof map === 'object' ? map : {};
  }

  function saveMistakes(examId, map) {
    const key = examId === 'tet2' ? KEYS.mistakes_tet2 : KEYS.mistakes_tet1;
    return safeWrite(key, map);
  }

  function resetExamProgress(examId) {
    const aKey = examId === 'tet2' ? KEYS.attempts_tet2 : KEYS.attempts_tet1;
    const mKey = examId === 'tet2' ? KEYS.mistakes_tet2 : KEYS.mistakes_tet1;
    safeWrite(aKey, []);
    safeWrite(mKey, {});
  }

  function exportJsonFile(filename, dataObj) {
    try {
      const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return true;
    } catch (e) {
      console.warn('Export error:', e);
      return false;
    }
  }

  return {
    getSettings,
    updateSettings,
    getCustomQuestions,
    getAllQuestions,
    validateQuestion,
    addCustomQuestion,
    bulkImportQuestions,
    deleteCustomQuestion,
    getAttempts,
    saveAttempt,
    getMistakes,
    saveMistakes,
    resetExamProgress,
    exportJsonFile
  };
})();
