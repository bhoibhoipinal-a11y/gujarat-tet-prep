/* ==========================================================================
   ગુજરાત TET-1 & TET-2 — Official Syllabus, Rules, Streams & PYQ Catalog
   ========================================================================== */

window.TET_CONFIG = {
  rules: {
    totalMarks: 150,
    totalQuestions: 150,
    durationMinutes: 120,
    secondsPerQuestionTarget: 48,
    negativeMarking: false,
    validityYears: 5,
    validityNote: '5 વર્ષની પ્રમાણપત્ર માન્યતા (10 સપ્ટેમ્બર 2025 ના સરકારી ઠરાવ મુજબ)',
    attemptsNote: 'અમર્યાદિત પુનઃ પ્રયાસો (Unlimited Re-attempts)',
    cutoffs: [
      { id: 'general', label: 'General (સામાન્ય)', shortLabel: 'General', marks: 90, percent: 60 },
      { id: 'reserved', label: 'SC / ST / SEBC / EWS / PH', shortLabel: 'SC/ST/SEBC/EWS/PH', marks: 82, percent: 55 }
    ]
  },

  streams: [
    { id: 'maths_sci', label: 'ગણિત-વિજ્ઞાન', fullLabel: 'ગણિત અને વિજ્ઞાન (Maths & Science)', badge: 'Maths-Sci' },
    { id: 'languages', label: 'ભાષા', fullLabel: 'ભાષા (Languages)', badge: 'Languages' },
    { id: 'social_sci', label: 'સામાજિક વિજ્ઞાન', fullLabel: 'સામાજિક વિજ્ઞાન (Social Science)', badge: 'Social Sci' }
  ],

  exams: {
    tet1: {
      id: 'tet1',
      code: 'TET-1',
      title: 'ગુજરાત TET-1 (ધોરણ 1 થી 5)',
      shortTitle: 'TET-1 • ધોરણ 1 થી 5 (PTC / D.El.Ed.)',
      description: 'પ્રાથમિક શાળા શિક્ષક યોગ્યતા કસોટી — 85 ગુણ શિક્ષણશાસ્ત્ર (Pedagogy) અને 65 ગુણ વિષયવસ્તુ/GK પર કેન્દ્રિત.',
      totalMarks: 150,
      durationMinutes: 120,
      pedagogyMarks: 85,
      contentMarks: 65,
      subjects: [
        {
          id: 'cdp',
          name: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
          marks: 30,
          pedagogyMarks: 30,
          contentMarks: 0,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)', marks: 15, kind: 'pedagogy' },
            { name: 'સમાવેશી શિક્ષણ અને વિશેષ જરૂરિયાત ધરાવતા બાળકો', marks: 5, kind: 'pedagogy' },
            { name: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)', marks: 10, kind: 'pedagogy' }
          ]
        },
        {
          id: 'gujarati',
          name: 'ગુજરાતી ભાષા-I',
          marks: 30,
          pedagogyMarks: 15,
          contentMarks: 15,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'ભાષા સમજ અને વ્યાકરણ', marks: 15, kind: 'content' },
            { name: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', marks: 15, kind: 'pedagogy' }
          ]
        },
        {
          id: 'english',
          name: 'English Language-II',
          marks: 30,
          pedagogyMarks: 15,
          contentMarks: 15,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'Language Comprehension', marks: 15, kind: 'content' },
            { name: 'Language Pedagogy', marks: 15, kind: 'pedagogy' }
          ]
        },
        {
          id: 'maths',
          name: 'ગણિત',
          marks: 30,
          pedagogyMarks: 15,
          contentMarks: 15,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', marks: 15, kind: 'content' },
            { name: 'ગણિત શિક્ષણશાસ્ત્ર', marks: 15, kind: 'pedagogy' }
          ]
        },
        {
          id: 'evs_gk',
          name: 'પર્યાવરણ, GK અને નવા પ્રવાહો',
          marks: 30,
          pedagogyMarks: 10,
          contentMarks: 20,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'પર્યાવરણ Content', marks: 10, kind: 'content' },
            { name: 'પર્યાવરણ Pedagogy', marks: 10, kind: 'pedagogy' },
            { name: 'GK, Reasoning અને DI', marks: 5, kind: 'gk' },
            { name: 'શિક્ષણમાં નવા પ્રવાહો', marks: 5, kind: 'gk' }
          ]
        }
      ],
      pyqYears: [
        { year: 2025, date: '21 ડિસેમ્બર 2025', tags: ['નવીનતમ પેટર્ન', 'Pedagogy Heavy', 'NEP 2020 ફોકસ'], difficulty: 'મધ્યમ-કઠિન', mode: 'Final Answer Key Mode' },
        { year: 2023, date: '16 એપ્રિલ 2023', tags: ['Pedagogy Heavy', 'વ્યાકરણ સ્કોરિંગ'], difficulty: 'મધ્યમ', mode: 'Final Answer Key Mode' },
        { year: 2018, date: '2018', tags: ['Std 10 Level Content', 'RTE/NCF પ્રશ્નો'], difficulty: 'મધ્યમ', mode: 'Standard SEB' },
        { year: 2015, date: '2015', tags: ['મૂળભૂત CDP', 'EVS ગુજરાત GK'], difficulty: 'સરળ-મધ્યમ', mode: 'Standard SEB' },
        { year: 2014, date: '2014', tags: ['ગણિત કોન્સેપ્ટ', 'ભાષા શિક્ષણશાસ્ત્ર'], difficulty: 'સરળ-મધ્યમ', mode: 'Standard SEB' },
        { year: 2012, date: '2012', tags: ['ક્લાસિક પેટર્ન', 'સંખ્યા પદ્ધતિ'], difficulty: 'સરળ', mode: 'Standard SEB' }
      ]
    },

    tet2: {
      id: 'tet2',
      code: 'TET-2',
      title: 'ગુજરાત TET-2 (ધોરણ 6 થી 8)',
      shortTitle: 'TET-2 • ધોરણ 6 થી 8 (ઉચ્ચ પ્રાથમિક)',
      description: 'ઉચ્ચ પ્રાથમિક શિક્ષક યોગ્યતા કસોટી — ભાગ-1 સામાન્ય (75 ગુણ) અને ભાગ-2 વિષય વિશિષ્ટતા (75 ગુણ).',
      totalMarks: 150,
      durationMinutes: 120,
      part1Marks: 75,
      part2Marks: 75,
      subjectsCommon: [
        {
          id: 'cdp2',
          name: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
          marks: 25,
          pedagogyMarks: 25,
          contentMarks: 0,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'બાળવિકાસ (કિશોરાવસ્થા અને સિદ્ધાંતો)', marks: 10, kind: 'pedagogy' },
            { name: 'સમાવેશી શિક્ષણ', marks: 5, kind: 'pedagogy' },
            { name: 'અધ્યયન અને શિક્ષણશાસ્ત્ર', marks: 10, kind: 'pedagogy' }
          ]
        },
        {
          id: 'lang_common',
          name: 'ભાષા: ગુજરાતી & English',
          marks: 25,
          pedagogyMarks: 10,
          contentMarks: 15,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'ગુજરાતી વ્યાકરણ અને સમજ', marks: 13, kind: 'content' },
            { name: 'English Grammar & Comprehension', marks: 12, kind: 'content' }
          ]
        },
        {
          id: 'gk_trends',
          name: 'GK અને શિક્ષણમાં નવા પ્રવાહો',
          marks: 25,
          pedagogyMarks: 5,
          contentMarks: 20,
          part: 1,
          stream: 'common',
          subTopics: [
            { name: 'સામાન્ય જ્ઞાન અને તાર્કિક ક્ષમતા', marks: 15, kind: 'gk' },
            { name: 'શિક્ષણમાં નવા પ્રવાહો (NEP, DIKSHA, CCE)', marks: 10, kind: 'gk' }
          ]
        }
      ],
      subjectsByStream: {
        maths_sci: [
          {
            id: 'ms_maths',
            name: 'ગણિત (Part-2)',
            marks: 40,
            pedagogyMarks: 15,
            contentMarks: 25,
            part: 2,
            stream: 'maths_sci',
            subTopics: [
              { name: 'ગણિત Content (ધો. 6-8 થી 12 સ્તર)', marks: 25, kind: 'content' },
              { name: 'ગણિત શિક્ષણપદ્ધતિ (Method)', marks: 15, kind: 'pedagogy' }
            ]
          },
          {
            id: 'ms_sci',
            name: 'વિજ્ઞાન (Part-2)',
            marks: 35,
            pedagogyMarks: 10,
            contentMarks: 25,
            part: 2,
            stream: 'maths_sci',
            subTopics: [
              { name: 'વિજ્ઞાન Content (ભૌતિક, રસાયણ, જીવ)', marks: 25, kind: 'content' },
              { name: 'વિજ્ઞાન શિક્ષણપદ્ધતિ (Method)', marks: 10, kind: 'pedagogy' }
            ]
          }
        ],
        languages: [
          {
            id: 'lang_guj',
            name: 'ગુજરાતી (Part-2)',
            marks: 20,
            pedagogyMarks: 5,
            contentMarks: 15,
            part: 2,
            stream: 'languages',
            subTopics: [
              { name: 'ગુજરાતી સાહિત્ય અને વ્યાકરણ', marks: 15, kind: 'content' },
              { name: 'ગુજરાતી શિક્ષણપદ્ધતિ', marks: 5, kind: 'pedagogy' }
            ]
          },
          {
            id: 'lang_eng',
            name: 'English (Part-2)',
            marks: 20,
            pedagogyMarks: 5,
            contentMarks: 15,
            part: 2,
            stream: 'languages',
            subTopics: [
              { name: 'English Literature & Grammar', marks: 15, kind: 'content' },
              { name: 'English Teaching Method', marks: 5, kind: 'pedagogy' }
            ]
          },
          {
            id: 'lang_hindi',
            name: 'હિન્દી (Part-2)',
            marks: 20,
            pedagogyMarks: 5,
            contentMarks: 15,
            part: 2,
            stream: 'languages',
            subTopics: [
              { name: 'હિન્દી વ્યાકરણ અને સાહિત્ય', marks: 15, kind: 'content' },
              { name: 'હિન્દી શિક્ષણપદ્ધતિ', marks: 5, kind: 'pedagogy' }
            ]
          },
          {
            id: 'lang_sanskrit',
            name: 'સંસ્કૃત / ઉર્દૂ / મરાઠી (Part-2)',
            marks: 15,
            pedagogyMarks: 5,
            contentMarks: 10,
            part: 2,
            stream: 'languages',
            subTopics: [
              { name: 'સંસ્કૃત વ્યાકરણ અને સાહિત્ય', marks: 10, kind: 'content' },
              { name: 'ભાષા શિક્ષણપદ્ધતિ', marks: 5, kind: 'pedagogy' }
            ]
          }
        ],
        social_sci: [
          {
            id: 'ss_content',
            name: 'સામાજિક વિજ્ઞાન Content (Part-2)',
            marks: 50,
            pedagogyMarks: 0,
            contentMarks: 50,
            part: 2,
            stream: 'social_sci',
            subTopics: [
              { name: 'ઇતિહાસ (પ્રાચીન, મધ્યકાલીન, આધુનિક)', marks: 15, kind: 'content' },
              { name: 'ભૂગોળ (ભારત, ગુજરાત અને વિશ્વ)', marks: 15, kind: 'content' },
              { name: 'નાગરિકશાસ્ત્ર અને બંધારણ', marks: 10, kind: 'content' },
              { name: 'અર્થશાસ્ત્ર', marks: 10, kind: 'content' }
            ]
          },
          {
            id: 'ss_method',
            name: 'સામાજિક વિજ્ઞાન શિક્ષણપદ્ધતિ (Part-2)',
            marks: 25,
            pedagogyMarks: 25,
            contentMarks: 0,
            part: 2,
            stream: 'social_sci',
            subTopics: [
              { name: 'સામાજિક વિજ્ઞાન Method અને મૂલ્યાંકન', marks: 25, kind: 'pedagogy' }
            ]
          }
        ]
      },
      pyqYears: [
        { year: 2023, date: '23 એપ્રિલ 2023', tags: ['Std 10/12 Level Content', 'Final Answer Key Mode'], difficulty: 'મધ્યમ-કઠિન', mode: 'Final Answer Key Mode' },
        { year: 2017, date: '2017', tags: ['વિષય વિશિષ્ટ ઊંડાણ', 'Pedagogy સંતુલિત'], difficulty: 'મધ્યમ', mode: 'Standard SEB' },
        { year: 2015, date: '2015', tags: ['બંધારણ અને ભૂગોળ', 'બીજગણિત ફોકસ'], difficulty: 'મધ્યમ', mode: 'Standard SEB' },
        { year: 2014, date: '2014', tags: ['સાહિત્ય પ્રશ્નો', 'વિજ્ઞાન પ્રયોગો'], difficulty: 'મધ્યમ', mode: 'Standard SEB' },
        { year: 2013, date: '2013', tags: ['ઇતિહાસ તારીખો', 'મૂળભૂત GK'], difficulty: 'સરળ-મધ્યમ', mode: 'Standard SEB' },
        { year: 2012, date: '2012', tags: ['વ્યાકરણ આધારિત', 'કિશોરાવસ્થા CDP'], difficulty: 'સરળ-મધ્યમ', mode: 'Standard SEB' },
        { year: 2011, date: '2011', tags: ['પ્રારંભિક પેટર્ન', 'સીધા પ્રશ્નો'], difficulty: 'સરળ', mode: 'Standard SEB' }
      ]
    }
  },

  repeatedTopics: {
    tet1: ['Piaget / Vygotsky', 'RTE 2009 / NCF 2005', 'સમાસ અને સંધિ', 'Articles & Prepositions', 'ટકાવારી અને સાદું વ્યાજ', 'LSRW કૌશલ્યો', 'ગીર અને નર્મદા GK', 'CCE મૂલ્યાંકન'],
    tet2: ['Piaget / Kohlberg', 'RTE 2009 / NEP 2020', 'બંધારણ અને મૂળભૂત અધિકારો', 'સંધિ અને અલંકાર', 'Active/Passive Voice', 'ક્ષેત્રફળ અને સમીકરણો', 'ગુજરાતનો ઇતિહાસ', 'શિક્ષણમાં નવા પ્રવાહો']
  },

  getSubjectsForExam(examId, streamId) {
    const cfg = this.exams[examId];
    if (!cfg) return [];
    if (examId === 'tet1') return cfg.subjects;
    const part2 = cfg.subjectsByStream[streamId] || cfg.subjectsByStream.maths_sci;
    return [...cfg.subjectsCommon, ...part2];
  },

  getSubjectWeight(examId, subjectName, streamId) {
    const list = this.getSubjectsForExam(examId, streamId);
    const found = list.find(s => s.name === subjectName);
    return found ? found.marks : 15;
  },

  getSubTopicWeight(examId, subjectName, subTopicName, streamId) {
    const list = this.getSubjectsForExam(examId, streamId);
    for (const s of list) {
      if (s.name === subjectName) {
        const sub = s.subTopics.find(st => st.name === subTopicName);
        if (sub) return sub.marks;
        return Math.max(5, Math.round(s.marks / Math.max(1, s.subTopics.length)));
      }
    }
    return 10;
  },

  getStreamLabel(streamId) {
    const st = this.streams.find(s => s.id === streamId);
    return st ? st.label : 'સામાન્ય';
  }
};
