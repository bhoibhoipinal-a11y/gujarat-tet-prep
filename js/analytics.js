/* ==========================================================================
   Analytics, Mistake Bank & Weak-Area Review Engine
   ========================================================================== */

window.TETAnalytics = (function () {
  function isPedagogyQuestion(q) {
    if (q.kind === 'pedagogy') return true;
    if (q.kind === 'content' || q.kind === 'gk') return false;
    return /શિક્ષણશાસ્ત્ર|pedagogy|method|શિક્ષણપદ્ધતિ|બાળવિકાસ|સમાવેશી/i.test(`${q.subject} ${q.subTopic}`);
  }

  function getCutoffInfo(categoryId) {
    const list = window.TET_CONFIG.rules.cutoffs;
    return list.find(c => c.id === categoryId) || list[0];
  }

  function classifyAccuracy(pct) {
    if (pct >= 75) return { key: 'strong', label: 'મજબૂત', badgeClass: 'badge-correct', barClass: 'strong' };
    if (pct >= 50) return { key: 'avg', label: 'મધ્યમ', badgeClass: 'badge-warn', barClass: 'avg' };
    return { key: 'weak', label: 'નબળું — વધુ મહેનત જરૂરી', badgeClass: 'badge-wrong', barClass: 'weak' };
  }

  function formatSeconds(sec) {
    const s = Math.max(0, Math.round(sec || 0));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function formatDateGujarati(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleDateString('gu-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return iso ? String(iso).slice(0, 10) : '';
    }
  }

  function evaluateAttempt({ examId, streamId, testType, testTitle, pyqYear, questions, answers, timeSpentByQ, totalTimeSec, cutoffCategory }) {
    const settings = window.TETStorage.getSettings();
    const mistakes = window.TETStorage.getMistakes(examId);
    const cutoff = getCutoffInfo(cutoffCategory || settings.cutoffCategory);
    const nowIso = new Date().toISOString();

    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    let pedTotal = 0, pedCorrect = 0;
    let conTotal = 0, conCorrect = 0;
    let p1Total = 0, p1Correct = 0;
    let p2Total = 0, p2Correct = 0;

    const subjectMap = {};
    const subTopicMap = {};
    const details = [];
    const addedToMistakeIds = [];
    const graduatedIds = [];

    questions.forEach((q, idx) => {
      const userAns = answers[q.id];
      const hasAns = userAns !== undefined && userAns !== null;
      const isCorrect = hasAns && Number(userAns) === Number(q.answer);
      const qTime = Math.max(0, Math.round((timeSpentByQ && timeSpentByQ[q.id]) || 0));
      const ped = isPedagogyQuestion(q);

      if (!hasAns) skipped++;
      else if (isCorrect) correct++;
      else wrong++;

      if (ped) {
        pedTotal++;
        if (isCorrect) pedCorrect++;
      } else {
        conTotal++;
        if (isCorrect) conCorrect++;
      }

      if (examId === 'tet2') {
        if (q.part === 2) {
          p2Total++;
          if (isCorrect) p2Correct++;
        } else {
          p1Total++;
          if (isCorrect) p1Correct++;
        }
      }

      // Subject aggregation
      if (!subjectMap[q.subject]) {
        subjectMap[q.subject] = { subject: q.subject, total: 0, correct: 0, wrong: 0, skipped: 0, timeSec: 0 };
      }
      subjectMap[q.subject].total++;
      subjectMap[q.subject].timeSec += qTime;
      if (!hasAns) subjectMap[q.subject].skipped++;
      else if (isCorrect) subjectMap[q.subject].correct++;
      else subjectMap[q.subject].wrong++;

      // SubTopic aggregation
      const stKey = `${q.subject}|||${q.subTopic}`;
      if (!subTopicMap[stKey]) {
        subTopicMap[stKey] = {
          subject: q.subject,
          subTopic: q.subTopic,
          kind: ped ? 'pedagogy' : 'content',
          stream: q.stream,
          total: 0,
          correct: 0,
          wrong: 0,
          skipped: 0,
          timeSec: 0
        };
      }
      subTopicMap[stKey].total++;
      subTopicMap[stKey].timeSec += qTime;
      if (!hasAns) subTopicMap[stKey].skipped++;
      else if (isCorrect) subTopicMap[stKey].correct++;
      else subTopicMap[stKey].wrong++;

      // Update Mistake Bank
      let savedInMistake = false;
      if (!isCorrect && (!hasAns ? settings.includeSkippedInMistakes : true)) {
        const prev = mistakes[q.id];
        mistakes[q.id] = {
          questionId: q.id,
          exam: examId,
          stream: q.stream,
          subject: q.subject,
          subTopic: q.subTopic,
          pyqYear: q.pyqYear || pyqYear || null,
          status: hasAns ? 'wrong' : 'skipped',
          wrongCount: prev ? (prev.wrongCount || 0) + 1 : 1,
          lastWrongDate: nowIso,
          consecutiveCorrect: 0,
          mastered: false
        };
        savedInMistake = true;
        addedToMistakeIds.push(q.id);
      } else if (isCorrect && mistakes[q.id]) {
        const prev = mistakes[q.id];
        const streak = (prev.consecutiveCorrect || 0) + 1;
        prev.consecutiveCorrect = streak;
        prev.lastCorrectDate = nowIso;
        if (streak >= 2 && !prev.mastered) {
          prev.mastered = true;
          graduatedIds.push(q.id);
        }
        mistakes[q.id] = prev;
      }

      details.push({
        index: idx,
        questionId: q.id,
        question: q,
        userAnswer: hasAns ? Number(userAns) : null,
        isCorrect,
        isSkipped: !hasAns,
        timeSec: qTime,
        savedInMistake
      });
    });

    window.TETStorage.saveMistakes(examId, mistakes);

    const total = questions.length;
    const scorePct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const attempted = correct + wrong;
    const accuracyPct = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const passed = scorePct >= cutoff.percent;
    const avgSecPerQ = total > 0 ? Math.round((totalTimeSec || 0) / total) : 0;

    const attemptRecord = {
      id: `att-${Date.now()}`,
      date: nowIso,
      exam: examId,
      stream: streamId || 'common',
      testType: testType || 'mock',
      testTitle: testTitle || 'મોક ટેસ્ટ',
      pyqYear: pyqYear || null,
      total,
      correct,
      wrong,
      skipped,
      scorePct,
      accuracyPct,
      passed,
      cutoffPercent: cutoff.percent,
      cutoffLabel: cutoff.shortLabel,
      totalTimeSec: Math.round(totalTimeSec || 0),
      avgSecPerQ,
      splits: {
        pedagogy: { total: pedTotal, correct: pedCorrect, pct: pedTotal ? Math.round((pedCorrect / pedTotal) * 100) : null },
        content: { total: conTotal, correct: conCorrect, pct: conTotal ? Math.round((conCorrect / conTotal) * 100) : null },
        part1: { total: p1Total, correct: p1Correct, pct: p1Total ? Math.round((p1Correct / p1Total) * 100) : null },
        part2: { total: p2Total, correct: p2Correct, pct: p2Total ? Math.round((p2Correct / p2Total) * 100) : null }
      },
      subjects: Object.values(subjectMap),
      subTopics: Object.values(subTopicMap),
      graduatedCount: graduatedIds.length,
      addedMistakesCount: addedToMistakeIds.length
    };

    window.TETStorage.saveAttempt(examId, attemptRecord);

    return {
      attempt: attemptRecord,
      details,
      graduatedIds,
      addedToMistakeIds
    };
  }

  function getCumulativeAnalytics(examId, streamId) {
    const attempts = window.TETStorage.getAttempts(examId);
    const mistakesMap = window.TETStorage.getMistakes(examId);
    const allMistakes = Object.values(mistakesMap);
    const activeMistakes = allMistakes.filter(m => !m.mastered);
    const masteredMistakes = allMistakes.filter(m => m.mastered);

    const subjectAgg = {};
    const subTopicAgg = {};
    let totalQ = 0, totalCorrect = 0, totalWrong = 0, totalSkipped = 0, totalTimeSec = 0;
    let pedTotal = 0, pedCorrect = 0, conTotal = 0, conCorrect = 0;
    let p1Total = 0, p1Correct = 0, p2Total = 0, p2Correct = 0;

    const pyqScores = {};

    attempts.forEach(a => {
      totalQ += a.total || 0;
      totalCorrect += a.correct || 0;
      totalWrong += a.wrong || 0;
      totalSkipped += a.skipped || 0;
      totalTimeSec += a.totalTimeSec || 0;

      if (a.splits) {
        if (a.splits.pedagogy) { pedTotal += a.splits.pedagogy.total || 0; pedCorrect += a.splits.pedagogy.correct || 0; }
        if (a.splits.content) { conTotal += a.splits.content.total || 0; conCorrect += a.splits.content.correct || 0; }
        if (a.splits.part1) { p1Total += a.splits.part1.total || 0; p1Correct += a.splits.part1.correct || 0; }
        if (a.splits.part2) { p2Total += a.splits.part2.total || 0; p2Correct += a.splits.part2.correct || 0; }
      }

      if (a.pyqYear) {
        if (!pyqScores[a.pyqYear]) pyqScores[a.pyqYear] = [];
        pyqScores[a.pyqYear].push(a.scorePct);
      }

      (a.subjects || []).forEach(s => {
        if (!subjectAgg[s.subject]) {
          subjectAgg[s.subject] = { subject: s.subject, total: 0, correct: 0, wrong: 0, skipped: 0, timeSec: 0 };
        }
        subjectAgg[s.subject].total += s.total || 0;
        subjectAgg[s.subject].correct += s.correct || 0;
        subjectAgg[s.subject].wrong += s.wrong || 0;
        subjectAgg[s.subject].skipped += s.skipped || 0;
        subjectAgg[s.subject].timeSec += s.timeSec || 0;
      });

      (a.subTopics || []).forEach(st => {
        const k = `${st.subject}|||${st.subTopic}`;
        if (!subTopicAgg[k]) {
          subTopicAgg[k] = { subject: st.subject, subTopic: st.subTopic, kind: st.kind, total: 0, correct: 0, wrong: 0, skipped: 0, timeSec: 0 };
        }
        subTopicAgg[k].total += st.total || 0;
        subTopicAgg[k].correct += st.correct || 0;
        subTopicAgg[k].wrong += st.wrong || 0;
        subTopicAgg[k].skipped += st.skipped || 0;
        subTopicAgg[k].timeSec += st.timeSec || 0;
      });
    });

    const subjectsList = Object.values(subjectAgg).map(s => {
      const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
      const avgSec = s.total ? Math.round(s.timeSec / s.total) : 0;
      const weight = window.TET_CONFIG.getSubjectWeight(examId, s.subject, streamId);
      const cls = classifyAccuracy(pct);
      return Object.assign({}, s, { pct, avgSec, weight, status: cls, isSlow: avgSec > window.TET_CONFIG.rules.secondsPerQuestionTarget });
    }).sort((a, b) => a.pct - b.pct);

    const subTopicsList = Object.values(subTopicAgg).map(st => {
      const pct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      const avgSec = st.total ? Math.round(st.timeSec / st.total) : 0;
      const weight = window.TET_CONFIG.getSubTopicWeight(examId, st.subject, st.subTopic, streamId);
      const cls = classifyAccuracy(pct);
      const impactScore = (100 - pct) * weight;
      return Object.assign({}, st, { pct, avgSec, weight, impactScore, status: cls });
    }).sort((a, b) => b.impactScore - a.impactScore);

    // Top 3 Focus Areas ranked by exam mark weightage × error rate
    const focusAreas = subTopicsList
      .filter(st => st.pct < 85)
      .slice(0, 3);

    const slowSubjects = subjectsList.filter(s => s.isSlow && s.total >= 2);
    const overallPct = totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
    const avgSecAll = totalQ ? Math.round(totalTimeSec / totalQ) : 0;
    const bestScore = attempts.length ? Math.max(...attempts.map(a => a.scorePct)) : 0;

    // Auto-generated actionable Gujarati tip
    let tip = '';
    if (!attempts.length) {
      tip = examId === 'tet1'
        ? 'શરૂઆત કરવા માટે "હોમ" માંથી એક મોક ટેસ્ટ આપો! TET-1 માં 85 ગુણ શિક્ષણશાસ્ત્ર (Pedagogy) ના છે — તેથી તેમાં 75%+ ચોકસાઈ રાખવાનું લક્ષ્ય રાખો.'
        : 'તમારી શાખા પસંદ કરીને પ્રથમ મોક ટેસ્ટ આપો! TET-2 માં ભાગ-1 (75 ગુણ) અને ભાગ-2 (75 ગુણ) બંનેમાં સંતુલિત તૈયારી જરૂરી છે.';
    } else if (focusAreas.length > 0) {
      const uniqueSubjects = [...new Set(focusAreas.map(f => f.subject))].slice(0, 2);
      const names = uniqueSubjects.map(s => `"${s}"`).join(' અને ');
      if (examId === 'tet1' && pedTotal > 0 && Math.round((pedCorrect / pedTotal) * 100) < 65) {
        tip = `તમારા શિક્ષણશાસ્ત્ર (Pedagogy) વિભાગની ચોકસાઈ ${Math.round((pedCorrect / pedTotal) * 100)}% છે, અને TET-1 માં તે 85/150 ગુણ ધરાવે છે! આજે 15 મિનિટ "ભૂલ બેંક" માંથી ${names} ના રિ-ટેસ્ટ આપો.`;
      } else {
        tip = `તમારા સૌથી વધુ અસર કરતા નબળા ${uniqueSubjects.length > 1 ? 'વિષયો' : 'વિષય'} ${names} છે — આજે 15 મિનિટ "ભૂલ બેંક" માંથી આ ${uniqueSubjects.length > 1 ? 'વિષયોના' : 'વિષયનો'} રિ-ટેસ્ટ આપો અને સમજૂતી ધ્યાનથી વાંચો.`;
      }
    } else if (activeMistakes.length > 0) {
      tip = `સરસ પ્રગતિ! છતાં તમારી "ભૂલ બેંક" માં ${activeMistakes.length} સક્રિય પ્રશ્નો બાકી છે — તેમને 2 વાર સતત સાચા કરીને "સુધારેલ" બનાવો.`;
    } else {
      tip = 'અભિનંદન! તમારી ચોકસાઈ ઉત્તમ છે. હવે "જૂના પેપર (PYQ)" વિભાગમાંથી વારંવાર પૂછાતા પ્રશ્નોની સમયબદ્ધ પ્રેક્ટિસ કરો.';
    }

    // PYQ Best by Year
    const pyqBestMap = {};
    attempts.forEach(a => {
      if (a.pyqYear) {
        const prev = pyqBestMap[a.pyqYear];
        if (!prev || a.scorePct > prev.scorePct) {
          pyqBestMap[a.pyqYear] = { scorePct: a.scorePct, correct: a.correct, total: a.total, passed: a.passed, date: a.date };
        }
      }
    });

    const yearTrend = Object.keys(pyqScores)
      .map(y => ({
        year: Number(y),
        avgPct: Math.round(pyqScores[y].reduce((acc, v) => acc + v, 0) / pyqScores[y].length),
        attempts: pyqScores[y].length
      }))
      .sort((a, b) => a.year - b.year);

    return {
      attempts,
      attemptCount: attempts.length,
      totalQ,
      totalCorrect,
      totalWrong,
      totalSkipped,
      overallPct,
      bestScore,
      avgSecAll,
      activeMistakes,
      masteredMistakes,
      subjectsList,
      subTopicsList,
      focusAreas,
      slowSubjects,
      splits: {
        pedagogy: { total: pedTotal, correct: pedCorrect, pct: pedTotal ? Math.round((pedCorrect / pedTotal) * 100) : null },
        content: { total: conTotal, correct: conCorrect, pct: conTotal ? Math.round((conCorrect / conTotal) * 100) : null },
        part1: { total: p1Total, correct: p1Correct, pct: p1Total ? Math.round((p1Correct / p1Total) * 100) : null },
        part2: { total: p2Total, correct: p2Correct, pct: p2Total ? Math.round((p2Correct / p2Total) * 100) : null }
      },
      pyqBestMap,
      yearTrend,
      tip
    };
  }

  return {
    isPedagogyQuestion,
    getCutoffInfo,
    classifyAccuracy,
    formatSeconds,
    formatDateGujarati,
    evaluateAttempt,
    getCumulativeAnalytics
  };
})();
