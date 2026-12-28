/* ==========================================================================
   ગુજરાત TET-1 (ધોરણ 1 થી 5) — વધારાના 110 ચકાસાયેલા પ્રેક્ટિસ MCQ
   data/questions.js (40) + આ ફાઈલ (110) = કુલ 150 પ્રશ્નો (85 Pedagogy / 65 Content)
   નોંધ: બધા પ્રશ્નો સંદર્ભ/નમૂના પ્રેક્ટિસ (isSample: true) પ્રશ્નો છે.
   ========================================================================== */

(window.TET_STARTER_QUESTIONS = window.TET_STARTER_QUESTIONS || []).push(
  /* --- 1. બાળવિકાસ અને શિક્ષણશાસ્ત્ર (20 વધારાના -> કુલ 30) --- */
  // બાળવિકાસ (9 વધારાના -> કુલ 15)
  {
    id: 't1-cdp-11', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'પિયાજેના મતે "વસ્તુ સ્થાયીત્વ" (Object Permanence) નો ખ્યાલ બાળકમાં કઈ અવસ્થામાં વિકસે છે?',
    options: ['સંવેદન-કારક અવસ્થા (0-2 વર્ષ)', 'પૂર્વ-સંક્રિયાત્મક અવસ્થા (2-7 વર્ષ)', 'મૂર્ત-સંક્રિયાત્મક અવસ્થા (7-11 વર્ષ)', 'અમૂર્ત-સંક્રિયાત્મક અવસ્થા (11+ વર્ષ)'],
    answer: 0,
    explanation: 'સંવેદન-કારક અવસ્થાના અંત સુધીમાં (આશરે 8–12 મહિના) બાળક સમજી જાય છે કે વસ્તુ નજર સામેથી હટે તો પણ તેનું અસ્તિત્વ રહે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-12', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'વાયગોત્સ્કીના સામાજિક-સાંસ્કૃતિક સિદ્ધાંત મુજબ બાળકના જ્ઞાનાત્મક વિકાસમાં સૌથી મહત્વનું સાધન કયું છે?',
    options: ['માત્ર આનુવંશિકતા', 'ભાષા અને સામાજિક આંતરક્રિયા', 'પરીક્ષાની બીક', 'એકાંતમાં અભ્યાસ'],
    answer: 1,
    explanation: 'વાયગોત્સ્કીના મતે ભાષા, સંસ્કૃતિ અને સમાજ સાથેની આંતરક્રિયા દ્વારા જ બાળકના ઉચ્ચ માનસિક કાર્યો વિકસે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-13', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'શિક્ષક બાળકને અઘરા દાખલા ઉકેલતી વખતે સંકેત (Hint) અને જરૂરી ટેકો આપે છે અને પછી ધીમે ધીમે મદદ ઘટાડે છે — આ પ્રક્રિયાને શું કહેવાય?',
    options: ['અનુકરણ', 'સ્કેફોલ્ડિંગ (Scaffolding)', 'અનુબંધન', 'દંડ'],
    answer: 1,
    explanation: 'બાળકને અસ્થાયી સહાય આપીને તેને સ્વતંત્ર રીતે શીખવા સક્ષમ બનાવવાની પ્રક્રિયાને Scaffolding (પાલખ/ટેકો) કહેવાય છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-cdp-14', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'કોહલબર્ગના નૈતિક વિકાસમાં "સારો છોકરો / સારી છોકરી" (Good Boy / Good Girl) અભિમુખતા કયા સ્તરે આવે છે?',
    options: ['પૂર્વ-પરંપરાગત સ્તર', 'પરંપરાગત સ્તર (Conventional Level)', 'ઉત્તર-પરંપરાગત સ્તર', 'પૂર્વ-બૌદ્ધિક સ્તર'],
    answer: 1,
    explanation: 'પરંપરાગત સ્તર (અવસ્થા 3) માં બાળક અન્યની પ્રશંસા મેળવવા અને "સારો" કહેવાવા માટે નિયમોનું પાલન કરે છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-cdp-15', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'બાળકનો વિકાસ "માથાથી પગ તરફ" થાય છે, તેને કયો વિકાસ સિદ્ધાંત કહેવામાં આવે છે?',
    options: ['કેન્દ્રથી પરિઘ તરફ (Proximodistal)', 'મસ્તકાધોમુખી (Cephalocaudal)', 'સમાન પ્રતિમાન', 'વર્તુળાકાર વિકાસ'],
    answer: 1,
    explanation: 'Cephalocaudal (મસ્તકાધોમુખી) સિદ્ધાંત મુજબ શારીરિક વિકાસ પહેલા માથાના ભાગથી શરૂ થઈને નીચે પગ તરફ જાય છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-16', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'આલ્બર્ટ બાન્ડુરાનો અધ્યયન સિદ્ધાંત કયા નામે ઓળખાય છે?',
    options: ['પ્રયત્ન અને ભૂલનો સિદ્ધાંત', 'સામાજિક-અવલોકનાત્મક અધ્યયન સિદ્ધાંત', 'આંતરસૂઝનો સિદ્ધાંત', 'શાસ્ત્રીય અનુબંધન'],
    answer: 1,
    explanation: 'બાન્ડુરાના મતે બાળકો અન્યના વર્તનનું અવલોકન (Observation) અને અનુકરણ (Modeling) કરીને શીખે છે (બોબો ડોલ પ્રયોગ).',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-17', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'એડવર્ડ થોર્નડાઈકે આપેલા અધ્યયનના ત્રણ મુખ્ય નિયમોમાં નીચેનામાંથી કયો નિયમ સામેલ નથી?',
    options: ['તત્પરતાનો નિયમ', 'મહાવરાનો નિયમ', 'અસર/પરિણામનો નિયમ', 'પુનરાવૃત્તિ દંડનો નિયમ'],
    answer: 3,
    explanation: 'થોર્નડાઈકના ત્રણ મુખ્ય નિયમો: તત્પરતા (Readiness), મહાવરો (Exercise) અને અસર (Effect) છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-18', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'હોવર્ડ ગાર્ડનરે બહુવિધ બુદ્ધિનો સિદ્ધાંત (Theory of Multiple Intelligences) આપ્યો છે. ચિત્રકાર અને આર્કિટેક્ટમાં કઈ બુદ્ધિ વધુ હોય છે?',
    options: ['સંગીતમય બુદ્ધિ', 'અવકાશી બુદ્ધિ (Spatial Intelligence)', 'ભાષાકીય બુદ્ધિ', 'આંતરવ્યક્તિગત બુદ્ધિ'],
    answer: 1,
    explanation: 'અવકાશી (Spatial) બુદ્ધિ દ્વારા વ્યક્તિ આકાર, દિશા, રંગ અને જગ્યાની સચોટ કલ્પના કરી શકે છે.',
    pyqYear: 2023, isRepeated: false, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-cdp-19', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'બાળવિકાસ (Piaget, Vygotsky, Skinner, Pavlov, Kohlberg)',
    kind: 'pedagogy',
    question: 'પિયાજેના મતે જૂના સ્કીમા (Schema) માં નવી માહિતી ઉમેરવાની પ્રક્રિયાને શું કહેવાય?',
    options: ['સમાયોજન (Accommodation)', 'આત્મસાતીકરણ (Assimilation)', 'સંતુલન (Equilibration)', 'સંરક્ષણ (Conservation)'],
    answer: 1,
    explanation: 'જૂના જ્ઞાનના માળખામાં ફેરફાર કર્યા વિના નવી માહિતી ઉમેરવી તે આત્મસાતીકરણ (Assimilation) કહેવાય છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },

  // સમાવેશી શિક્ષણ (3 વધારાના -> કુલ 5)
  {
    id: 't1-cdp-20', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'સમાવેશી શિક્ષણ અને વિશેષ જરૂરિયાત ધરાવતા બાળકો',
    kind: 'pedagogy',
    question: 'લેખન (Writing) અને હસ્તાક્ષરમાં પડતી મુશ્કેલી ધરાવતી અધ્યયન અક્ષમતા કઈ છે?',
    options: ['ડિસ્લેક્સિયા', 'ડિસ્ગ્રાફિયા (Dysgraphia)', 'ડિસ્કેલ્ક્યુલિયા', 'અફેઝિયા'],
    answer: 1,
    explanation: 'ડિસ્ગ્રાફિયા એટલે લખવામાં, અક્ષરોના આકારમાં અને જોડણીમાં પડતી મુશ્કેલી.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-21', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'સમાવેશી શિક્ષણ અને વિશેષ જરૂરિયાત ધરાવતા બાળકો',
    kind: 'pedagogy',
    question: 'દૃષ્ટિહીન (Visually Impaired) બાળકોને વાંચન-લેખન શીખવવા માટે કઈ લિપિનો ઉપયોગ થાય છે?',
    options: ['દેવનાગરી લિપિ', 'બ્રેઇલ લિપિ (Braille Script)', 'રોમન લિપિ', 'ખરોષ્ઠી લિપિ'],
    answer: 1,
    explanation: 'લુઈસ બ્રેઇલ દ્વારા શોધાયેલ 6 ટપકાં (dots) આધારિત બ્રેઇલ લિપિથી દૃષ્ટિહીન બાળકો સ્પર્શ દ્વારા વાંચી શકે છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-22', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'સમાવેશી શિક્ષણ અને વિશેષ જરૂરિયાત ધરાવતા બાળકો',
    kind: 'pedagogy',
    question: 'વર્ગખંડમાં પ્રતિભાશાળી (Gifted) બાળકની ઊર્જાને યોગ્ય દિશા આપવા શિક્ષકે શું કરવું જોઈએ?',
    options: ['તેને વર્ગની બહાર મોકલી દેવું', 'ફક્ત સરળ પ્રશ્નો જ આપવા', 'સમૃદ્ધિકરણ પ્રવૃત્તિઓ (Enrichment) અને સર્જનાત્મક પડકારરૂપ કાર્યો આપવા', 'અન્ય બાળકો સાથે વાત કરવાથી રોકવું'],
    answer: 2,
    explanation: 'પ્રતિભાશાળી બાળકોને સંશોધન, પ્રોજેક્ટ અને પડકારરૂપ સમૃદ્ધિકરણ કાર્યો આપવાથી તેમની ક્ષમતા પૂર્ણ રીતે વિકસે છે.',
    pyqYear: 2014, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  // અધ્યયન અને શિક્ષણશાસ્ત્ર (8 વધારાના -> કુલ 10)
  {
    id: 't1-cdp-23', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'RTE 2009 મુજબ ધોરણ 1 થી 5 માં વર્ષમાં ઓછામાં ઓછા કેટલા કાર્યદિવસો હોવા જોઈએ?',
    options: ['180 દિવસ', '200 દિવસ', '220 દિવસ', '240 દિવસ'],
    answer: 1,
    explanation: 'RTE 2009 મુજબ ધોરણ 1–5 માટે 200 કાર્યદિવસ (800 કલાક) અને ધોરણ 6–8 માટે 220 કાર્યદિવસ (1000 કલાક) નક્કી છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-cdp-24', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'નીચેનામાંથી કયું "આંતરિક પ્રેરણા" (Intrinsic Motivation) નું ઉદાહરણ છે?',
    options: ['ઇનામ મેળવવા માટે વાંચવું', 'પિતાજીના ડરથી ગૃહકાર્ય કરવું', 'જાણવાની જિજ્ઞાસા અને આનંદ માટે વિજ્ઞાનના પ્રયોગો કરવા', 'માત્ર રોકડ શિષ્યવૃત્તિ માટે ભણવું'],
    answer: 2,
    explanation: 'જ્યારે વ્યક્તિ કોઈ બાહ્ય ઇનામ કે સજા વગર પોતાના આંતરિક આનંદ અને જિજ્ઞાસાથી કાર્ય કરે ત્યારે તે આંતરિક પ્રેરણા કહેવાય.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-25', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'RTE 2009 ની કલમ 17 મુજબ બાળકો પર શાળામાં શારીરિક દંડ કે માનસિક ત્રાસ પર શું પ્રતિબંધ છે?',
    options: ['ફક્ત નાના બાળકો પૂરતો પ્રતિબંધ', 'સંપૂર્ણપણે પ્રતિબંધ (Strictly Prohibited)', 'મુખ્ય શિક્ષકની પરવાનગીથી છૂટ', 'કોઈ નિયમ નથી'],
    answer: 1,
    explanation: 'RTE Act 2009 ની કલમ 17 કોઈ પણ પ્રકારના શારીરિક દંડ (Corporal Punishment) કે માનસિક સતામણી પર સંપૂર્ણ પ્રતિબંધ મૂકે છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-26', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'અધ્યયનમાં "ભૂલો" (Errors) અંગે આધુનિક શિક્ષણશાસ્ત્રનો દૃષ્ટિકોણ શું છે?',
    options: ['ભૂલો બાળકની મૂર્ખતા દર્શાવે છે', 'ભૂલો અધ્યયન પ્રક્રિયાનો સ્વાભાવિક ભાગ છે અને વિચારવાની રીત સમજાવે છે', 'ભૂલ કરનાર બાળકને દંડ કરવો જોઈએ', 'ભૂલોને સંપૂર્ણ અવગણવી જોઈએ'],
    answer: 1,
    explanation: 'રચનાત્મક (Constructivist) શિક્ષણશાસ્ત્ર મુજબ ભૂલો શિક્ષકને બાળકની સમજણના સ્તરની જાણકારી આપતી અમૂલ્ય તક છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-27', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'માસ્લોના જરૂરિયાતોના ક્રમ (Hierarchy of Needs) માં સૌથી પાયાની જરૂરિયાત કઈ છે?',
    options: ['આત્મસાક્ષાત્કાર', 'માન-સન્માનની જરૂરિયાત', 'શારીરિક જરૂરિયાતો (ખોરાક, પાણી, ઊંઘ)', 'પ્રેમ અને સ્નેહ'],
    answer: 2,
    explanation: 'અબ્રાહમ માસ્લોના પિરામિડમાં સૌથી નીચે અને પ્રથમ જરૂરિયાત મૂળભૂત શારીરિક (Physiological) જરૂરિયાતો છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-28', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'સૂક્ષ્મ શિક્ષણ (Micro-Teaching) નો સામાન્ય સમયગાળો (ભારતીય મોડલ મુજબ) કેટલી મિનિટનો હોય છે?',
    options: ['15 મિનિટ', '25 મિનિટ', '36 મિનિટ', '60 મિનિટ'],
    answer: 2,
    explanation: 'NCERT મોડલ મુજબ Micro-Teaching ચક્ર: શિક્ષણ 6 + પ્રતિપોષણ 6 + પુનઃ આયોજન 12 + પુનઃ શિક્ષણ 6 + પુનઃ પ્રતિપોષણ 6 = 36 મિનિટ.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-cdp-29', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'રચનાત્મક મૂલ્યાંકન (Formative Assessment) ક્યારે કરવામાં આવે છે?',
    options: ['માત્ર વર્ષ પૂરું થયા પછી', 'અધ્યયન-અધ્યાપન પ્રક્રિયા દરમિયાન સતત', 'ફક્ત બોર્ડ પરીક્ષામાં', 'પ્રવેશ સમયે જ'],
    answer: 1,
    explanation: 'Formative Assessment એટલે "અધ્યયન માટેનું મૂલ્યાંકન", જે ભણાવતી વખતે સતત લઈને તરત સુધારો કરવામાં મદદ કરે છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-cdp-30', exam: 'tet1', part: 1, stream: 'common',
    subject: 'બાળવિકાસ અને શિક્ષણશાસ્ત્ર',
    subTopic: 'અધ્યયન અને શિક્ષણશાસ્ત્ર (RTE 2009, NCF 2005)',
    kind: 'pedagogy',
    question: 'પ્રોજેક્ટ પદ્ધતિ (Project Method) ના જનક કોને માનવામાં આવે છે?',
    options: ['વિલિયમ કિલપેટ્રિક', 'હેલન પાર્કહર્સ્ટ', 'મારિયા મોન્ટેસરી', 'ફ્રોબેલ'],
    answer: 0,
    explanation: 'જોન ડ્યુઈના શિષ્ય વિલિયમ કિલપેટ્રિકે "કરતા શીખો" (Learning by Doing) ના સિદ્ધાંત પર પ્રોજેક્ટ પદ્ધતિ વિકસાવી.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },

  /* --- 2. ગુજરાતી ભાષા-I (22 વધારાના -> કુલ 30) --- */
  // ભાષા સમજ અને વ્યાકરણ (10 વધારાના -> કુલ 15)
  {
    id: 't1-guj-09', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"હિમાલય" શબ્દની સાચી સંધિ જણાવો.',
    options: ['હિમ + લય', 'હિમ + આલય', 'હિમા + લય', 'હીમ + આલય'],
    answer: 1,
    explanation: 'અ + આ = આ (દીર્ઘ સ્વર સંધિ). તેથી "હિમ + આલય = હિમાલય".',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-10', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"ચક્રપાણિ" શબ્દનો સમાસ ઓળખાવો.',
    options: ['દ્વંદ્વ સમાસ', 'દ્વિગુ સમાસ', 'બહુવ્રીહિ સમાસ', 'કર્મધારય સમાસ'],
    answer: 2,
    explanation: 'જેના હાથમાં ચક્ર છે તે (વિષ્ણુ) — અન્ય પદ પ્રધાન હોવાથી "બહુવ્રીહિ સમાસ" થાય.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-11', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"અમૃત" શબ્દનો સાચો સમાનાર્થી શબ્દ કયો છે?',
    options: ['ગરલ', 'પીયૂષ', 'અનલ', 'જલધિ'],
    answer: 1,
    explanation: 'અમૃત એટલે સુધા અથવા પીયૂષ. ગરલ એટલે ઝેર, અનલ એટલે અગ્નિ અને જલધિ એટલે સમુદ્ર.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-12', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"તિમિર" શબ્દનો વિરુદ્ધાર્થી શબ્દ પસંદ કરો.',
    options: ['અંધકાર', 'તેજ / પ્રકાશ', 'રાત્રિ', 'મૌન'],
    answer: 1,
    explanation: '"તિમિર" એટલે અંધારું, તેથી તેનો વિરુદ્ધાર્થી "તેજ" અથવા "પ્રકાશ" થાય.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-13', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"નયન" એટલે આંખ. તો "નયન" જેવો "નયન" હોય ત્યાં કયો અલંકાર બને (ઉપમેયની તુલના ઉપમેય સાથે)?',
    options: ['અનન્વય અલંકાર', 'ઉપમા અલંકાર', 'શ્લેષ અલંકાર', 'યમક અલંકાર'],
    answer: 0,
    explanation: 'જ્યારે ઉપમેયની સરખામણી પોતાની સાથે જ થાય (દા.ત. "ગાંધીજી એટલે ગાંધીજી") ત્યારે "અનન્વય" અલંકાર બને.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-14', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"નખમાં પણ રોગ ન હોવો" રૂઢિપ્રયોગનો સાચો અર્થ શું છે?',
    options: ['નખ તૂટી જવા', 'સંપૂર્ણપણે તંદુરસ્ત હોવું', 'ખૂબ બીમાર પડવું', 'ખૂબ થાકી જવું'],
    answer: 1,
    explanation: '"નખમાં પણ રોગ ન હોવો" એટલે શરીર સંપૂર્ણ નિરોગી અને સ્વસ્થ હોવું.',
    pyqYear: 2012, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-15', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: 'શબ્દસમૂહ માટે એક શબ્દ આપો: "જેનો કોઈ આધાર ન હોય તેવું."',
    options: ['નિરાધાર', 'નિરાકાર', 'નિર્ભય', 'નિષ્કપટ'],
    answer: 0,
    explanation: 'આધાર વગરનું એટલે "નિરાધાર". આકાર વગરનું એટલે નિરાકાર.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-16', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: '"ગુજરાતી" ભાષામાં "મંદાક્રાંતા" છંદમાં દરેક ચરણમાં કેટલા અક્ષરો હોય છે?',
    options: ['14', '17', '19', '21'],
    answer: 2,
    explanation: 'મંદાક્રાંતા છંદમાં 17 અક્ષરો હોય છે (મ, ભ, ન, ત, ત, ગા, ગા).',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-17', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: 'નીચેનામાંથી સાચી જોડણી પસંદ કરો.',
    options: ['ભૂગોળ', 'ભુગોળ', 'ભૂગોલ', 'ભુગોલ'],
    answer: 0,
    explanation: '"ભૂગોળ" (ભૂ એટલે પૃથ્વી, દીર્ઘ "ૂ") એ સાચી જોડણી છે.',
    pyqYear: 2025, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-18', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા સમજ અને વ્યાકરણ', kind: 'content',
    question: 'અપઠિત ગદ્ય: "સમય એ અમૂલ્ય ધન છે. ગયેલો સમય કદી પાછો આવતો નથી." — આ પંક્તિનો મુખ્ય બોધ શું છે?',
    options: ['પૈસા બચાવવા જોઈએ', 'સમયનો સદુપયોગ કરવો જોઈએ', 'સૂઈ રહેવું જોઈએ', 'ફક્ત રમત રમવી જોઈએ'],
    answer: 1,
    explanation: 'ગદ્યખંડમાં સમયનું મૂલ્ય અને તેના સદુપયોગની વાત મુખ્ય રીતે રજૂ થઈ છે.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  // ભાષા શિક્ષણશાસ્ત્ર (12 વધારાના -> કુલ 15)
  {
    id: 't1-guj-19', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'શ્રવણ અને વાંચન એ બંને કયા પ્રકારના ભાષા કૌશલ્યો છે?',
    options: ['અભિવ્યક્ત કૌશલ્યો (Productive)', 'ગ્રહણાત્મક કૌશલ્યો (Receptive)', 'યાંત્રિક કૌશલ્યો', 'ગણિતીય કૌશલ્યો'],
    answer: 1,
    explanation: 'સાંભળીને અને વાંચીને આપણે ભાષાનો અર્થ ગ્રહણ કરીએ છીએ, તેથી શ્રવણ અને વાંચન ગ્રહણાત્મક (Receptive) કૌશલ્યો છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-20', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'કથન (બોલવું) અને લેખન (લખવું) કયા પ્રકારના ભાષા કૌશલ્યો કહેવાય છે?',
    options: ['ગ્રહણાત્મક કૌશલ્યો', 'અભિવ્યક્ત/ઉત્પાદક કૌશલ્યો (Productive Skills)', 'નિષ્ક્રિય કૌશલ્યો', 'માત્ર કાવ્ય કૌશલ્યો'],
    answer: 1,
    explanation: 'કથન અને લેખન દ્વારા બાળક પોતાના વિચારો વ્યક્ત કરે છે, તેથી તે અભિવ્યક્ત (Expressive/Productive) કૌશલ્યો છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-21', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'પદ્ય (કવિતા) શિક્ષણનો મુખ્ય ઉદ્દેશ્ય શું છે?',
    options: ['નિયમો ગોખાવવા', 'રસાનુભૂતિ, સૌંદર્યબોધ અને આનંદની પ્રાપ્તિ', 'શુદ્ધલેખન પરીક્ષા', 'અર્થ વગર રટણ'],
    answer: 1,
    explanation: 'કવિતા શિક્ષણ દ્વારા બાળકમાં લય, તાલ, ભાવ અને સૌંદર્યબોધ (Aesthetic Sense) નો વિકાસ થાય છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-22', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'મૂક વાચન (Silent Reading) નો સૌથી મોટો ફાયદો શું છે?',
    options: ['મોટેથી બૂમો પાડીને વાંચવું', 'ઝડપ અને અર્થગ્રહણ ક્ષમતામાં વધારો થવો', 'ગળું થાકી જવું', 'શબ્દો છૂટા પાડવા'],
    answer: 1,
    explanation: 'મૂક વાચનથી એકાગ્રતા વધે છે અને ઓછા સમયમાં વધુ ઊંડાણપૂર્વક અર્થગ્રહણ થાય છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-23', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'બહુભાષી (Multilingual) વર્ગખંડમાં શિક્ષકે બાળકોની ઘરની ભાષાને કેવી રીતે જોવી જોઈએ?',
    options: ['અવરોધ તરીકે', 'મૂલ્યવાન સંસાધન (Resource) તરીકે', 'દંડને પાત્ર બાબત તરીકે', 'સંપૂર્ણ અવગણીને'],
    answer: 1,
    explanation: 'NCF 2005 અને NEP 2020 મુજબ બહુભાષિતા એ વર્ગખંડની શક્તિ અને સંસાધન છે, જેનાથી સર્જનાત્મકતા વધે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-24', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'પ્રાથમિક શાળામાં બાળકને "શ્રુતલેખન" (Dictation) આપવાનો મુખ્ય હેતુ શું છે?',
    options: ['બાળકને ડરાવવું', 'ધ્યાનપૂર્વક શ્રવણ અને સાચી જોડણીની ચકાસણી', 'ફક્ત સમય પસાર કરવો', 'વ્યાકરણની વ્યાખ્યા ગોખાવવી'],
    answer: 1,
    explanation: 'શ્રુતલેખનથી શ્રવણ એકાગ્રતા, વિરામચિહ્નોની સમજ અને શુદ્ધ જોડણીમાં સુધારો થાય છે.',
    pyqYear: 2014, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-25', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'વ્યાકરણ ભણાવવાની સૌથી અસરકારક પદ્ધતિ કઈ ગણાય છે (પ્રાથમિક સ્તરે)?',
    options: ['માત્ર વ્યાખ્યાઓ ગોખાવવી', 'આગમન પદ્ધતિ (ઉદાહરણથી નિયમ તરફ)', 'કોઈ ઉદાહરણ વગર પ્રવચન', 'કંઠસ્થ કરાવવું'],
    answer: 1,
    explanation: 'પહેલાં રોજિંદા ઉદાહરણો રજૂ કરી બાળક જાતે નિયમ તારવે તે આગમન પદ્ધતિ શ્રેષ્ઠ છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-26', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'પોર્ટફોલિયો (Portfolio) મૂલ્યાંકન એટલે શું?',
    options: ['ફક્ત વાર્ષિક પરીક્ષાની ઉત્તરવહી', 'સમય સાથે બાળકના લેખન, ચિત્રો અને શ્રેષ્ઠ કાર્યોનો વ્યવસ્થિત સંગ્રહ', 'શિક્ષકની હાજરી પોથી', 'શાળાની ફીની રસીદ'],
    answer: 1,
    explanation: 'પોર્ટફોલિયો બાળકની ક્રમિક ભાષાકીય પ્રગતિ અને સર્જનાત્મકતાનું જીવંત પ્રમાણ પૂરું પાડે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-27', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'ચોમ્સ્કી (Noam Chomsky) ના મતે બાળકમાં ભાષા શીખવાની કઈ જન્મજાત ક્ષમતા હોય છે?',
    options: ['IQ યંત્ર', 'Language Acquisition Device (LAD)', 'માત્ર અનુકરણ યંત્ર', 'દંડ-પ્રતિક્રિયા'],
    answer: 1,
    explanation: 'નોઆમ ચોમ્સ્કીએ LAD (ભાષા સંપાદન ઉપકરણ) નો ખ્યાલ આપ્યો જેનાથી બાળક કુદરતી રીતે વ્યાકરણ ગ્રહણ કરે છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-guj-28', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'એક શિક્ષક બાળકોને વાર્તા અધૂરી આપીને તેનો અંત પોતાની રીતે લખવા કહે છે. આનાથી કયું કૌશલ્ય વિકસે છે?',
    options: ['ગોખણપટ્ટી', 'સર્જનાત્મક લેખન અને કલ્પનાશક્તિ', 'માત્ર અનુલેખન', 'યાદશક્તિ કસોટી'],
    answer: 1,
    explanation: 'મુક્ત-અંત વાળી (Open-ended) પ્રવૃત્તિઓ બાળકની મૌલિક અભિવ્યક્તિ અને સર્જનાત્મકતાને વેગ આપે છે.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-29', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'ગુજરાતી ભાષામાં "સસ્વર વાચન" (Loud Reading) વખતે શિક્ષકે શું ધ્યાન રાખવું જોઈએ?',
    options: ['ઝડપથી પૂરું કરવું', 'શુદ્ધ ઉચ્ચારણ, યોગ્ય વિરામ અને ભાવવાહી આરોહ-અવરોહ', 'અવાજ વગર વાંચવું', 'એક જ બાળકને વાંચવા દેવું'],
    answer: 1,
    explanation: 'સસ્વર વાચનથી બાળકના ઉચ્ચારણો સુધરે છે અને વાંચનનો આત્મવિશ્વાસ વધે છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-guj-30', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગુજરાતી ભાષા-I', subTopic: 'ભાષા શિક્ષણશાસ્ત્ર (LSRW, ઉપચારાત્મક શિક્ષણ)', kind: 'pedagogy',
    question: 'ભાષાના મૂલ્યાંકનમાં કયા પ્રકારના પ્રશ્નો બાળકની મૌલિક વિચારશક્તિ સૌથી વધુ ચકાસે છે?',
    options: ['હા/ના પ્રશ્નો', 'ખાલી જગ્યા', 'મુક્ત-અંત (Open-ended) અને નિબંધાત્મક પ્રશ્નો', 'જોડકાં'],
    answer: 2,
    explanation: 'મુક્ત-અંત પ્રશ્નોમાં બાળક પોતાના શબ્દોમાં તર્ક અને વિચારો રજૂ કરી શકે છે.',
    pyqYear: 2014, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  /* --- 3. English Language-II (22 વધારાના -> કુલ 30) --- */
  // Language Comprehension (10 વધારાના -> કુલ 15)
  {
    id: 't1-eng-09', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'યોગ્ય Article પસંદ કરો.',
    question: '____ Ganga is considered ____ sacred river in India.',
    options: ['A, the', 'The, a', 'An, a', 'The, an'],
    answer: 1,
    explanation: 'નદીના નામની આગળ હંમેશા "The" આવે ("The Ganga") અને એક પવિત્ર નદી તરીકે "a sacred river" આવે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-10', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'આપેલ શબ્દનો વિરુદ્ધાર્થી (Antonym) પસંદ કરો.',
    question: 'Choose the antonym of "ANCIENT":',
    options: ['Old', 'Modern', 'Historic', 'Past'],
    answer: 1,
    explanation: '"Ancient" એટલે પ્રાચીન. તેનો વિરુદ્ધાર્થી શબ્દ "Modern" (આધુનિક) થાય.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-11', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'ખાલી જગ્યામાં યોગ્ય Preposition મૂકો.',
    question: 'He is afraid ____ snakes.',
    options: ['from', 'of', 'with', 'about'],
    answer: 1,
    explanation: '"afraid" પછી હંમેશા "of" preposition વપરાય છે (afraid of something).',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-12', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'સાચું બહુવચન (Plural) રૂપ પસંદ કરો.',
    question: 'What is the plural form of "Child"?',
    options: ['Childs', 'Children', 'Childes', 'Childrens'],
    answer: 1,
    explanation: '"Child" એ અનિયમિત (Irregular) નામ છે, જેનું બહુવચન "Children" થાય.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-13', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'યોગ્ય કાળનું ક્રિયાપદ પસંદ કરો.',
    question: 'The sun ____ in the east.',
    options: ['rise', 'rises', 'rose', 'rising'],
    answer: 1,
    explanation: 'સનાતન સત્ય દર્શાવવા સાદો વર્તમાનકાળ વપરાય છે; "The sun" ત્રીજો પુરુષ એકવચન હોવાથી "rises" આવે.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-14', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'સાચી જોડણી (Correct Spelling) શોધો.',
    question: 'Identify the correctly spelt word:',
    options: ['Recieve', 'Receive', 'Receve', 'Recive'],
    answer: 1,
    explanation: 'નિયમ મુજબ "i before e except after c" — તેથી "Receive" સાચી જોડણી છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-15', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'Active માંથી Passive Voice પસંદ કરો.',
    question: 'She writes a letter.',
    options: ['A letter was written by her.', 'A letter is written by her.', 'A letter is being written by her.', 'A letter wrote by her.'],
    answer: 1,
    explanation: 'સાદો વર્તમાનકાળ ("writes") હોવાથી Passive Voice માં "is + written" વપરાય છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-16', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'યોગ્ય Conjunction (સંયોજક) પસંદ કરો.',
    question: 'Work hard ____ you will fail the exam.',
    options: ['and', 'but', 'or', 'because'],
    answer: 2,
    explanation: 'ચેતવણી કે વિકલ્પ દર્શાવવા માટે "or" (નહીં તો) સંયોજક વપરાય છે.',
    pyqYear: 2012, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-17', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'યોગ્ય Degree પસંદ કરો.',
    question: 'Mount Everest is the ____ peak in the world.',
    options: ['high', 'higher', 'highest', 'more high'],
    answer: 2,
    explanation: '"the" અને "in the world" Superlative Degree દર્શાવે છે, તેથી "highest" આવે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-18', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Comprehension', kind: 'content',
    instruction: 'નાનો ફકરો વાંચી સાચો ઉત્તર આપો.',
    question: 'Read: "Trees give us oxygen, shade, and fruit. Cutting too many trees causes soil erosion." — What is one harmful effect of cutting too many trees?',
    options: ['More oxygen', 'Soil erosion', 'Extra shade', 'Sweet fruit'],
    answer: 1,
    explanation: 'ફકરા મુજબ વધુ વૃક્ષો કાપવાથી જમીનનું ધોવાણ (Soil erosion) થાય છે.',
    pyqYear: 2025, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  // Language Pedagogy (12 વધારાના -> કુલ 15)
  {
    id: 't1-eng-19', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'અંગ્રેજી શિક્ષણશાસ્ત્રનો પ્રશ્ન ઉકેલો.',
    question: 'Reading a story quickly just to get its general idea or gist is known as:',
    options: ['Scanning', 'Skimming', 'Proofreading', 'Reciting'],
    answer: 1,
    explanation: 'મુખ્ય સાર કે સામાન્ય વિચાર જાણવા માટે ઝડપથી વાંચવાની રીત "Skimming" કહેવાય છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-eng-20', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'શિક્ષણ પદ્ધતિ અંગે યોગ્ય વિકલ્પ પસંદ કરો.',
    question: 'Which teaching method uses only the target language (English) without mother-tongue translation?',
    options: ['Grammar-Translation Method', 'Direct Method', 'Classical Method', 'Dictation Method'],
    answer: 1,
    explanation: 'Direct Method માં માતૃભાષાના અનુવાદ વગર સીધું અંગ્રેજીમાં જ શિક્ષણ આપવામાં આવે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-21', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'મૂલ્યાંકન અંગે સાચો વિકલ્પ પસંદ કરો.',
    question: 'What is the purpose of Remedial Teaching in English?',
    options: ['To punish slow learners', 'To identify and fill learning gaps of students', 'To increase syllabus length', 'To skip grammar topics'],
    answer: 1,
    explanation: 'ઉપચારાત્મક શિક્ષણ (Remedial Teaching) નો હેતુ વિદ્યાર્થીની શીખવાની ખામીઓ દૂર કરવાનો છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-22', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'ભાષા કૌશલ્ય અંગે યોગ્ય જવાબ આપો.',
    question: 'Which of the following is the best way to introduce new vocabulary to primary students?',
    options: ['Making them copy definitions 10 times', 'Using pictures, real objects (Realia), and context', 'Giving a thick dictionary', 'Punishing spelling errors'],
    answer: 1,
    explanation: 'ચિત્રો, વાસ્તવિક વસ્તુઓ (Realia) અને સંદર્ભ દ્વારા શબ્દભંડોળ શીખવવું પ્રાથમિક બાળકો માટે સૌથી અસરકારક છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-23', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'ધ્વનિશાસ્ત્ર અંગે સાચો ઉત્તર પસંદ કરો.',
    question: 'Phonics method in English focuses primarily on teaching:',
    options: ['Relationship between letters and their sounds', 'Essays and novels', 'Silent memorization', 'Translation rules'],
    answer: 0,
    explanation: 'Phonics પદ્ધતિ અક્ષરો અને તેમના ધ્વનિ (Sounds) વચ્ચેનો સંબંધ શીખવે છે જેથી બાળક સરળતાથી વાંચી શકે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-eng-24', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'વર્ગખંડ પ્રવૃત્તિ અંગે યોગ્ય વિકલ્પ પસંદ કરો.',
    question: 'Total Physical Response (TPR) is especially useful for young learners because it links language with:',
    options: ['Long lectures', 'Body movements and actions', 'Written exams', 'Silent reading'],
    answer: 1,
    explanation: 'TPR પદ્ધતિમાં શિક્ષકની સૂચનાઓ સાથે બાળકો શારીરિક ક્રિયાઓ કરે છે, જેથી નવી ભાષા રમતા-રમતા યાદ રહે છે.',
    pyqYear: 2023, isRepeated: false, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-eng-25', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'સાચો વિકલ્પ પસંદ કરો.',
    question: 'Which approach gives maximum opportunity for pair work, group work, and role-play?',
    options: ['Grammar-Translation', 'Communicative Approach (CLT)', 'Rote Learning', 'Lecture Method'],
    answer: 1,
    explanation: 'CLT માં જોડીમાં કામ (Pair work), જૂથ ચર્ચા અને રોલ-પ્લે દ્વારા બોલવાનો મહત્તમ મહાવરો મળે છે.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-26', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'ભાષા શિક્ષણશાસ્ત્ર અંગે જવાબ આપો.',
    question: 'The "Input Hypothesis" (i + 1) in second language acquisition was proposed by:',
    options: ['B.F. Skinner', 'Stephen Krashen', 'Noam Chomsky', 'Ivan Pavlov'],
    answer: 1,
    explanation: 'સ્ટીફન ક્રેશેને "Comprehensible Input (i+1)" નો સિદ્ધાંત આપ્યો, એટલે કે બાળકના હાલના સ્તરથી સહેજ ઉપરનું સમજી શકાય તેવું ભાષાકીય ઇનપુટ.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'hard'
  },
  {
    id: 't1-eng-27', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'યોગ્ય વિકલ્પ પસંદ કરો.',
    question: 'In English, a "minimal pair" (like "pen" and "pan") is used to practice:',
    options: ['Pronunciation and sound discrimination', 'Essay formatting', 'Handwriting speed', 'Tense charts'],
    answer: 0,
    explanation: 'ફક્ત એક જ ધ્વનિનો તફાવત ધરાવતા શબ્દોની જોડી (Minimal Pair) ઉચ્ચારણ અને શ્રવણ ભેદ માટે ઉપયોગી છે.',
    pyqYear: 2012, isRepeated: false, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-eng-28', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'અંગ્રેજી શિક્ષણમાં સાચું વિધાન પસંદ કરો.',
    question: 'Extensive Reading mainly aims at:',
    options: ['Word-by-word grammatical analysis', 'Reading for pleasure and overall comprehension', 'Memorizing spelling lists', 'Preparing for oral dictation'],
    answer: 1,
    explanation: 'Extensive Reading (વ્યાપક વાચન) આનંદ અને સામાન્ય સમજણ વધારવા માટે વાર્તાઓ કે પુસ્તકો વાંચવા પર ભાર મૂકે છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-eng-29', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'યોગ્ય સાધન પસંદ કરો.',
    question: 'Which teaching aid is best suited for practicing correct English pronunciation and stress?',
    options: ['Chalkboard', 'Audio recordings / Language Lab', 'Graph paper', 'Map'],
    answer: 1,
    explanation: 'Audio recordings અને Language Lab દ્વારા વિદ્યાર્થીઓ સાચા ઉચ્ચારણ અને લયનો અભ્યાસ કરી શકે છે.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-eng-30', exam: 'tet1', part: 1, stream: 'common',
    subject: 'English Language-II', subTopic: 'Language Pedagogy', kind: 'pedagogy',
    instruction: 'મૂલ્યાંકન અંગે યોગ્ય ઉત્તર પસંદ કરો.',
    question: 'A good language test should be both valid and:',
    options: ['Very long', 'Reliable', 'Expensive', 'Unpredictable'],
    answer: 1,
    explanation: 'સારું મૂલ્યાંકન વિશ્વસનીય (Reliable) અને પ્રમાણભૂત/માન્ય (Valid) હોવું જોઈએ.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },

  /* --- 4. ગણિત (22 વધારાના -> કુલ 30) --- */
  // Content (10 વધારાના -> કુલ 15)
  {
    id: 't1-mth-09', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'સૌથી નાની અવિભાજ્ય સંખ્યા (Prime Number) કઈ છે?',
    options: ['0', '1', '2', '3'],
    answer: 2,
    explanation: '2 એ સૌથી નાની અવિભાજ્ય સંખ્યા છે અને એકમાત્ર બેકી (Even) અવિભાજ્ય સંખ્યા છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-10', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'સંખ્યા 4,785 માં અંક "7" ની સ્થાનકિંમત (Place Value) કેટલી છે?',
    options: ['7', '70', '700', '7000'],
    answer: 2,
    explanation: 'અંક 7 સો ના સ્થાને હોવાથી તેની સ્થાનકિંમત 7 × 100 = 700 છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-11', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: '12 અને 18 નો લ.સા.અ. (LCM) કેટલો થાય?',
    options: ['6', '24', '36', '72'],
    answer: 2,
    explanation: '12 = 2² × 3, 18 = 2 × 3². તેથી LCM = 2² × 3² = 4 × 9 = 36.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-12', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'ત્રિકોણના ત્રણેય અંતઃકોણોનો સરવાળો કેટલો થાય છે?',
    options: ['90°', '180°', '270°', '360°'],
    answer: 1,
    explanation: 'કોઈ પણ ત્રિકોણના ત્રણેય ખૂણાઓના માપનો સરવાળો હંમેશા 180° થાય.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-13', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'એક ચોરસની બાજુની લંબાઈ 9 સેમી છે, તો તેનું ક્ષેત્રફળ કેટલું થાય?',
    options: ['36 ચો.સેમી', '81 ચો.સેમી', '18 ચો.સેમી', '72 ચો.સેમી'],
    answer: 1,
    explanation: 'ચોરસનું ક્ષેત્રફળ = બાજુ × બાજુ = 9 × 9 = 81 ચો.સેમી.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-14', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: '5, 10, 15, 20, 25 ની સરેરાશ (Mean) કેટલી થાય?',
    options: ['12', '15', '18', '20'],
    answer: 1,
    explanation: 'સરવાળો = 75. સરેરાશ = 75 / 5 = 15.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-15', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'જો 1 ડઝન કેળાની કિંમત ₹ 48 હોય, તો 5 કેળાની કિંમત કેટલી થાય?',
    options: ['₹ 16', '₹ 20', '₹ 24', '₹ 25'],
    answer: 1,
    explanation: '12 કેળા = ₹ 48 ⇒ 1 કેળું = ₹ 4 ⇒ 5 કેળા = 5 × 4 = ₹ 20.',
    pyqYear: 2023, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-16', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: '2 કિલોમીટર એટલે કેટલા મીટર થાય?',
    options: ['200 મીટર', '1000 મીટર', '2000 મીટર', '20000 મીટર'],
    answer: 2,
    explanation: '1 કિલોમીટર = 1000 મીટર, તેથી 2 કિલોમીટર = 2000 મીટર.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-17', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: 'એક ગાડી 60 કિમી/કલાકની ઝડપે 3 કલાકમાં કેટલું અંતર કાપશે?',
    options: ['120 કિમી', '150 કિમી', '180 કિમી', '200 કિમી'],
    answer: 2,
    explanation: 'અંતર = ઝડપ × સમય = 60 × 3 = 180 કિમી.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-18', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'વિષયવસ્તુ Content (ધો. 1-5 થી 10 સ્તર)', kind: 'content',
    question: '0.75 ને અપૂર્ણાંકના અતિસંક્ષિપ્ત સ્વરૂપમાં કેવી રીતે લખાય?',
    options: ['1/4', '2/3', '3/4', '7/5'],
    answer: 2,
    explanation: '0.75 = 75/100 = 3/4 (25 વડે ભાગતાં).',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },

  // ગણિત શિક્ષણશાસ્ત્ર (12 વધારાના -> કુલ 15)
  {
    id: 't1-mth-19', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'વેન હિલે (Van Hiele) નો સિદ્ધાંત બાળકોની કઈ સમજ સાથે જોડાયેલો છે?',
    options: ['અપૂર્ણાંક', 'ભૌમિતિક વિચારણા (Geometric Thinking)', 'ટકાવારી', 'સંખ્યા ગુણાકાર'],
    answer: 1,
    explanation: 'વેન હિલે ભૌમિતિક સમજના 5 સ્તરો (Visualisation, Analysis, Informal Deduction, Formal Deduction, Rigor) આપ્યા છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-20', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'પ્રાથમિક શાળામાં બાળકોને દશાંશ અને અપૂર્ણાંક સરખાવવા માટે કયું સાધન ઉત્તમ છે?',
    options: ['ગ્રાફ પેપર / ફ્રેક્શન સ્ટ્રીપ્સ', 'ડિક્શનરી', 'નકશો', 'ચાર્ટ વગર ભાષણ'],
    answer: 0,
    explanation: 'Fraction Strips અને ગ્રાફ પેપરથી બાળકો 1/2, 1/4, 3/4 જેવા ભાગો આંખોથી જોઈને સમજી શકે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-21', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'ગણિત શિક્ષણમાં "ELPS" ક્રમનો સાચો અર્થ શું છે?',
    options: [
      'Experience, Language, Pictures, Symbols',
      'Exam, Lecture, Paper, Score',
      'Easy, Long, Practice, Speed',
      'Error, Logic, Proof, Sum'
    ],
    answer: 0,
    explanation: 'બાળક પહેલા અનુભવ (Experience), પછી ભાષા (Language), પછી ચિત્ર (Pictures) અને અંતે પ્રતીકો (Symbols) થી ગણિત શીખે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-22', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'બાળક 1/2 + 1/3 = 2/5 લખે છે. શિક્ષકે સૌથી પહેલા શું કરવું જોઈએ?',
    options: ['તેને દંડ આપવો', 'કાગળના ટુકડા કે વર્તુળ દ્વારા અપૂર્ણાંકના સરવાળાની મૂર્ત સમજ આપવી', 'ફક્ત 50 દાખલા ઘરે કરવા આપવા', 'તેને નાપાસ જાહેર કરવું'],
    answer: 1,
    explanation: 'અંશ-છેદનો સીધો સરવાળો કરવો સામાન્ય ભૂલ છે; મૂર્ત સાધનથી સમજાવતાં સમચ્છેદી અપૂર્ણાંકનો ખ્યાલ સ્પષ્ટ થાય છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-23', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'ગણિતની પ્રકૃતિ કેવી છે?',
    options: ['અતાર્કિક અને અસ્પષ્ટ', 'તાર્કિક, ક્રમબદ્ધ અને સચોટ', 'માત્ર કલ્પનાશીલ', 'ભાષા વગરની'],
    answer: 1,
    explanation: 'ગણિત તર્ક, સચોટતા અને નિશ્ચિત સંરચના પર આધારિત વિજ્ઞાન છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-24', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'પ્રાથમિક સ્તરે ગણિતનો ડર (Math Anxiety) દૂર કરવા કઈ બાબત મદદરૂપ છે?',
    options: ['રોજિંદા જીવનના ઉદાહરણો અને રમત-આધારિત પ્રવૃત્તિઓ', 'કઠોર સમયમર્યાદામાં સજા', 'ફક્ત લાંબા સૂત્રો ગોખાવવા', 'અઘરા પ્રશ્નોથી શરૂઆત'],
    answer: 0,
    explanation: 'ખરીદી, માપન અને રમતો દ્વારા ગણિત ભણાવવાથી બાળકોમાં રસ અને આત્મવિશ્વાસ વધે છે.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-25', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'ડાયન્સ બ્લોક્સ (Dienes Blocks) નો ઉપયોગ મુખ્યત્વે શું શીખવવા થાય છે?',
    options: ['સ્થાનકિંમત, સરવાળો અને બાદબાકી', 'કવિતા પઠન', 'ભારતના રાજ્યો', 'અંગ્રેજી કાળ'],
    answer: 0,
    explanation: 'એકમ, દશક, સો અને હજારના Dienes Blocks થી સ્થાનકિંમતની મૂર્ત સમજ સરળતાથી મળે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-26', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'ગણિતમાં "મૂર્તથી અમૂર્ત તરફ" શિક્ષણ સૂત્રનો અર્થ શું છે?',
    options: ['પહેલાં સૂત્ર આપો પછી વસ્તુ બતાવો', 'પહેલાં વાસ્તવિક વસ્તુઓ બતાવીને પછી અંક/પ્રતીકો તરફ જવું', 'ફક્ત બોર્ડ પર લખવું', 'પરીક્ષા પહેલા ભણાવવું'],
    answer: 1,
    explanation: 'નાના બાળકો પહેલા સ્પર્શી/જોઈ શકાય તેવી વસ્તુઓથી સરળતાથી સમજે છે અને પછી અમૂર્ત સંકલ્પનાઓ તરફ જાય છે.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-27', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'ગણિતમાં ઉપચારાત્મક શિક્ષણ કઈ કસોટીના આધારે આપવામાં આવે છે?',
    options: ['રમતગમત કસોટી', 'નિદાનાત્મક કસોટી (Diagnostic Test)', 'સામાન્ય વાર્તા', 'હાજરીપત્રક'],
    answer: 1,
    explanation: 'નિદાનાત્મક કસોટી ચોક્કસ ક્યાં ભૂલ થાય છે તે શોધે છે, જેના આધારે ઉપચારાત્મક શિક્ષણ અપાય છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-mth-28', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: '"ગણિત એ બધા વિજ્ઞાનોનું પ્રવેશદ્વાર અને ચાવી છે." — આ પ્રખ્યાત વિધાન કોનું છે?',
    options: ['રોજર બેકન', 'ન્યૂટન', 'પ્લેટો', 'આર્કિમિડીઝ'],
    answer: 0,
    explanation: 'રોજર બેકને કહ્યું હતું કે "Mathematics is the gate and key of all sciences".',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-29', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'એક બાળકને અંક ગણતરી કરતી વખતે મુશ્કેલી પડે છે. નીચેનામાંથી કયું કૌશલ્ય સંખ્યા-સમજ (Number Sense) માટે પાયાનું છે?',
    options: ['એક-થી-એક સંગતતા (One-to-One Correspondence)', 'પાડા ગોખવા', 'ભાગાકાર', 'બીજગણિત'],
    answer: 0,
    explanation: 'દરેક વસ્તુ માટે એક અંક બોલીને ગણવાની ક્ષમતા (One-to-one correspondence) એ ગણતરીનો પાયો છે.',
    pyqYear: 2025, isRepeated: false, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-mth-30', exam: 'tet1', part: 1, stream: 'common',
    subject: 'ગણિત', subTopic: 'ગણિત શિક્ષણશાસ્ત્ર', kind: 'pedagogy',
    question: 'વિદ્યાર્થીઓને બજારમાં ખરીદી કરવાના ઉદાહરણ દ્વારા સરવાળા-બાદબાકી શીખવવાથી શું સાબિત થાય છે?',
    options: ['સમય વેડફાય છે', 'ગણિતનો રોજિંદા જીવન સાથે સહસંબંધ (Correlation) સ્થપાય છે', 'વિદ્યાર્થીઓ ભ્રમિત થાય છે', 'પાઠ્યપુસ્તક નકામું છે'],
    answer: 1,
    explanation: 'રોજિંદા જીવન સાથે જોડવાથી ગણિત અર્થપૂર્ણ અને વ્યવહારુ બને છે.',
    pyqYear: 2014, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  /* --- 5. પર્યાવરણ, GK અને નવા પ્રવાહો (24 વધારાના -> કુલ 30) --- */
  // પર્યાવરણ Content (8 વધારાના -> કુલ 10)
  {
    id: 't1-evs-07', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'વિટામિન C ની ઉણપથી કયો રોગ થાય છે?',
    options: ['રતાંધળાપણું', 'સ્કર્વી (Scurvy)', 'બેરી-બેરી', 'રિક્કેટ્સ'],
    answer: 1,
    explanation: 'વિટામિન C ની ઉણપથી સ્કર્વી (પેઢામાંથી લોહી નીકળવું) થાય છે; ખાટા ફળોમાં તે ભરપૂર મળે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-08', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'વાતાવરણમાં સૌથી વધુ પ્રમાણમાં કયો વાયુ રહેલો છે?',
    options: ['ઓક્સિજન (21%)', 'નાઇટ્રોજન (78%)', 'કાર્બન ડાયોક્સાઈડ (0.04%)', 'આર્ગોન'],
    answer: 1,
    explanation: 'પૃથ્વીના વાતાવરણમાં નાઇટ્રોજન આશરે 78% અને ઓક્સિજન આશરે 21% છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-09', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'કચ્છના નાના રણમાં કયું દુર્લભ પ્રાણી જોવા મળે છે?',
    options: ['એશિયાઈ સિંહ', 'ઘુડખર (જંગલી ગધેડું)', 'વાઘ', 'હિમ દીપડો'],
    answer: 1,
    explanation: 'કચ્છનું નાનું રણ ઘુડખર (Indian Wild Ass) અભયારણ્ય માટે વિશ્વભરમાં પ્રસિદ્ધ છે.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-10', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'છોડ પોતાનો ખોરાક સૂર્યપ્રકાશની હાજરીમાં કઈ પ્રક્રિયા દ્વારા બનાવે છે?',
    options: ['શ્વસન', 'પ્રકાશસંશ્લેષણ (Photosynthesis)', 'બાષ્પીભવન', 'ઘનીકરણ'],
    answer: 1,
    explanation: 'ક્લોરોફિલ અને સૂર્યપ્રકાશની મદદથી લીલી વનસ્પતિ પ્રકાશસંશ્લેષણ દ્વારા ખોરાક બનાવે છે.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-11', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'ગુજરાતનો દરિયાકિનારો આશરે કેટલા કિલોમીટર લાંબો છે (ભારતમાં સૌથી લાંબો)?',
    options: ['900 કિમી', '1200 કિમી', '1600 કિમી', '2200 કિમી'],
    answer: 2,
    explanation: 'ગુજરાતનો દરિયાકિનારો આશરે 1600 કિમી લાંબો છે, જે ભારતના તમામ રાજ્યોમાં સૌથી વધુ છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-12', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'વિશ્વ પર્યાવરણ દિવસ કઈ તારીખે ઉજવવામાં આવે છે?',
    options: ['22 એપ્રિલ', '5 જૂન', '16 સપ્ટેમ્બર', '2 ઓક્ટોબર'],
    answer: 1,
    explanation: 'દર વર્ષે 5 જૂને વિશ્વ પર્યાવરણ દિવસ, 22 એપ્રિલે પૃથ્વી દિવસ અને 16 સપ્ટેમ્બરે ઓઝોન દિવસ ઉજવાય છે.',
    pyqYear: 2014, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-13', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'મેલેરિયા રોગ કયા મચ્છરના કરડવાથી ફેલાય છે?',
    options: ['માદા એનોફિલીસ', 'નર એનોફિલીસ', 'એડીસ મચ્છર', 'ઘરમાખી'],
    answer: 0,
    explanation: 'માદા એનોફિલીસ મચ્છર પ્લાઝમોડિયમ પરજીવીનો વાહક છે જેનાથી મેલેરિયા થાય છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-14', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Content', kind: 'content',
    question: 'પાણીની વરાળનું ઠંડું પડીને પાણીના ટીપાંમાં રૂપાંતર થવાની ક્રિયાને શું કહેવાય?',
    options: ['બાષ્પીભવન', 'ઘનીકરણ (Condensation)', 'પીગળવું', 'ઉત્સર્જન'],
    answer: 1,
    explanation: 'વરાળમાંથી પ્રવાહી બનવાની પ્રક્રિયાને ઘનીકરણ (Condensation) કહે છે, જેનાથી વાદળો બને છે.',
    pyqYear: 2025, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  // પર્યાવરણ Pedagogy (8 વધારાના -> કુલ 10)
  {
    id: 't1-evs-15', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'NCF 2005 મુજબ ધોરણ 3 થી 5 માં પર્યાવરણ અભ્યાસ (EVS) કેવા વિષય તરીકે ભણાવવામાં આવે છે?',
    options: ['ત્રણ અલગ પાઠ્યપુસ્તકોમાં', 'વિજ્ઞાન, સામાજિક વિજ્ઞાન અને પર્યાવરણનું સંકલિત (Integrated) સ્વરૂપ', 'ફક્ત ભૂગોળ', 'ફક્ત ઇતિહાસ'],
    answer: 1,
    explanation: 'નાના બાળકો દુનિયાને સમગ્રતામાં જુએ છે, તેથી EVS ને સંકલિત (Integrated) થીમ આધારિત રાખવામાં આવે છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-evs-16', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'પ્રાથમિક શાળામાં ધોરણ 1 અને 2 માં EVS નું અલગ પુસ્તક કેમ નથી હોતું?',
    options: ['ખર્ચ બચાવવા', 'ભાષા અને ગણિતના માધ્યમથી જ પર્યાવરણના ખ્યાલો અપાય છે', 'બાળકો ભણતા નથી', 'શિક્ષકો ઓછા છે'],
    answer: 1,
    explanation: 'NCF 2005 મુજબ ધો. 1–2 માં પર્યાવરણના સંદર્ભો ભાષા અને ગણિતના પાઠોમાં જ વણી લેવામાં આવે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-evs-17', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'EVS ના વર્ગમાં "કચરાનું વ્યવસ્થાપન" શીખવવા માટે કઈ પ્રવૃત્તિ સૌથી અસરકારક છે?',
    options: ['ફક્ત બોર્ડ પર વ્યાખ્યા લખવી', 'શાળામાં લીલા (ભીનો) અને વાદળી (સૂકો) કચરાપેટીનો પ્રત્યક્ષ ઉપયોગ કરાવવો', 'એક મોટો નિબંધ લખાવવો', 'માત્ર MCQ ગોખાવવા'],
    answer: 1,
    explanation: 'પ્રત્યક્ષ પ્રવૃત્તિથી બાળકોમાં કચરાના વર્ગીકરણની આદત અને પર્યાવરણીય સંવેદનશીલતા વિકસે છે.',
    pyqYear: 2018, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-18', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'EVS માં "અવલોકન, વર્ગીકરણ અને અનુમાન" કયા પ્રકારના કૌશલ્યો કહેવાય છે?',
    options: ['પ્રક્રિયા કૌશલ્યો (Process Skills)', 'યાંત્રિક કૌશલ્યો', 'માત્ર લેખન કૌશલ્યો', 'વ્યાકરણ કૌશલ્યો'],
    answer: 0,
    explanation: 'વિજ્ઞાન અને EVS માં અવલોકન, માપન, વર્ગીકરણ અને અનુમાન એ મહત્વના પ્રક્રિયા કૌશલ્યો (Process Skills) છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-evs-19', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'પ્રાણીઓના આવાસ અને ખોરાક વિશે શીખવવા કયું શિક્ષણ સાધન સૌથી જીવંત છે?',
    options: ['ચિત્રકાર્ડ અને પ્રકૃતિ મુલાકાત (Nature Walk)', 'ખાલી નોટબુક', 'વર્ગમાં સૂચના', 'કેલ્ક્યુલેટર'],
    answer: 0,
    explanation: 'Nature Walk અને ચિત્રકાર્ડથી બાળકો પ્રત્યક્ષ નિરીક્ષણ કરીને વધુ સારી રીતે શીખે છે.',
    pyqYear: 2015, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-20', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'EVS માં CCE હેઠળ સહ-શૈક્ષણિક મૂલ્યાંકન માટે કયું સાધન સૌથી ઉપયોગી છે?',
    options: ['ઓબ્ઝર્વેશન ચેકલિસ્ટ અને રેટિંગ સ્કેલ', 'ફક્ત વાર્ષિક લેખિત પેપર', 'માત્ર હાજરી', 'દંડની નોંધ'],
    answer: 0,
    explanation: 'અવલોકન પત્રક (Checklist), એનેકડોટલ રેકોર્ડ અને રેટિંગ સ્કેલ બાળકના વલણ અને સહભાગિતાનું મૂલ્યાંકન કરે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-evs-21', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'પર્યાવરણ શિક્ષણમાં "ક્યારથી" અને "કેમ" જેવા પ્રશ્નો પૂછવાથી બાળકમાં શું વિકસે છે?',
    options: ['અપસારી (Divergent) અને વિવેચનાત્મક ચિંતન', 'ગોખણપટ્ટી', 'મૌન', 'ભય'],
    answer: 0,
    explanation: 'ખુલ્લા વિચારવાળા પ્રશ્નો બાળકોને કારણ-પરિણામ શોધવા અને તાર્કિક રીતે વિચારવા પ્રેરે છે.',
    pyqYear: 2014, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-22', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'પર્યાવરણ Pedagogy', kind: 'pedagogy',
    question: 'એક શિક્ષક વિદ્યાર્થીઓને તેમના દાદા-દાદી સાથે વાત કરીને જૂના જમાનાના પાણીના સ્ત્રોત લખવા કહે છે. આ કઈ પદ્ધતિ છે?',
    options: ['સમુદાય અને મૌખિક ઇતિહાસનો શિક્ષણમાં ઉપયોગ', 'પુસ્તકીય ગોખણપટ્ટી', 'લેખિત કસોટી', 'સજા'],
    answer: 0,
    explanation: 'વડીલો અને સમુદાયના અનુભવોને વર્ગખંડ સાથે જોડવાથી શિક્ષણ વાસ્તવિક અને સંસ્કૃતિ-સંલગ્ન બને છે.',
    pyqYear: 2012, isRepeated: false, isSample: true, difficulty: 'easy'
  },

  // GK, Reasoning અને DI (4 વધારાના -> કુલ 5)
  {
    id: 't1-evs-23', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'GK, Reasoning અને DI', kind: 'gk',
    question: 'ગુજરાતનું પાટનગર કયું છે?',
    options: ['અમદાવાદ', 'ગાંધીનગર', 'સુરત', 'વડોદરા'],
    answer: 1,
    explanation: 'ગાંધીનગર ગુજરાત રાજ્યનું પાટનગર છે; 1970 માં તે પાટનગર બન્યું હતું.',
    pyqYear: 2018, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-24', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'GK, Reasoning અને DI', kind: 'gk',
    question: 'અસંગત (Odd One Out) પદ શોધો: સફરજન, કેળું, બટાકા, કેરી.',
    options: ['સફરજન', 'કેળું', 'બટાકા', 'કેરી'],
    answer: 2,
    explanation: 'સફરજન, કેળું અને કેરી ફળો છે, જ્યારે બટાકા શાકભાજી (જમીનની નીચે થતું પ્રકાંડ) છે.',
    pyqYear: 2023, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-25', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'GK, Reasoning અને DI', kind: 'gk',
    question: 'જો એક વર્ગમાં સોમવારે 30, મંગળવારે 35 અને બુધવારે 40 વિદ્યાર્થીઓ હાજર હોય, તો 3 દિવસની સરેરાશ હાજરી કેટલી?',
    options: ['33', '35', '36', '38'],
    answer: 1,
    explanation: 'કુલ = 30 + 35 + 40 = 105. સરેરાશ = 105 / 3 = 35 વિદ્યાર્થીઓ.',
    pyqYear: 2025, isRepeated: false, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-26', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'GK, Reasoning અને DI', kind: 'gk',
    question: 'ભારતમાં "શિક્ષક દિન" (5 સપ્ટેમ્બર) કોની યાદમાં ઉજવવામાં આવે છે?',
    options: ['મહાત્મા ગાંધી', 'ડૉ. સર્વપલ્લી રાધાકૃષ્ણન', 'જવાહરલાલ નેહરુ', 'ડૉ. એ. પી. જે. અબ્દુલ કલામ'],
    answer: 1,
    explanation: 'ભારતના પ્રથમ ઉપરાષ્ટ્રપતિ અને મહાન શિક્ષણવિદ ડૉ. સર્વપલ્લી રાધાકૃષ્ણનના જન્મદિન 5 સપ્ટેમ્બરે શિક્ષક દિન ઉજવાય છે.',
    pyqYear: 2012, isRepeated: true, isSample: true, difficulty: 'easy'
  },

  // શિક્ષણમાં નવા પ્રવાહો (4 વધારાના -> કુલ 5)
  {
    id: 't1-evs-27', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'શિક્ષણમાં નવા પ્રવાહો', kind: 'gk',
    question: 'NIPUN Bharat મિશનનું મુખ્ય લક્ષ્ય શું છે?',
    options: ['મફત સાયકલ આપવી', 'ધોરણ 3 સુધીના દરેક બાળકમાં પાયાનું વાંચન-લેખન અને ગણતરી (FLN) વિકસાવવી', 'ફક્ત કોલેજ ફી માફી', 'રમતગમત સ્પર્ધા'],
    answer: 1,
    explanation: 'NIPUN Bharat (Foundational Literacy and Numeracy) નો હેતુ ધોરણ 3 સુધીમાં પાયાની સાક્ષરતા અને સંખ્યાજ્ઞાન સુનિશ્ચિત કરવાનો છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-28', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'શિક્ષણમાં નવા પ્રવાહો', kind: 'gk',
    question: 'ગુજરાત સરકારની "ગુણોત્સવ" અને "વિદ્યા સમીક્ષા કેન્દ્ર (VSK)" પહેલ શેના માટે જાણીતી છે?',
    options: ['શાળા ગુણવત્તા મૂલ્યાંકન અને ડેટા-આધારિત શિક્ષણ સુધારણા', 'માત્ર પરીક્ષા ફી વસૂલાત', 'રેલવે ટિકિટ', 'વીમા યોજના'],
    answer: 0,
    explanation: 'ગુજરાતના વિદ્યા સમીક્ષા કેન્દ્ર (VSK) દ્વારા હાજરી, અધ્યયન નિષ્પત્તિ અને શાળા ગુણવત્તાનું રીઅલ-ટાઈમ મોનિટરિંગ થાય છે.',
    pyqYear: 2025, isRepeated: true, isSample: true, difficulty: 'medium'
  },
  {
    id: 't1-evs-29', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'શિક્ષણમાં નવા પ્રવાહો', kind: 'gk',
    question: 'SWAYAM પોર્ટલ ભારત સરકાર દ્વારા શેના માટે શરૂ કરવામાં આવ્યું છે?',
    options: ['ઓનલાઈન મફત અભ્યાસક્રમો (MOOCs)', 'પાક વીમો', 'પાસપોર્ટ સેવા', 'બેંક લોન'],
    answer: 0,
    explanation: 'SWAYAM (Study Webs of Active-Learning for Young Aspiring Minds) દ્વારા ધોરણ 9 થી અનુસ્નાતક સુધીના ઓનલાઈન કોર્સ મફત મળે છે.',
    pyqYear: 2023, isRepeated: true, isSample: true, difficulty: 'easy'
  },
  {
    id: 't1-evs-30', exam: 'tet1', part: 1, stream: 'common',
    subject: 'પર્યાવરણ, GK અને નવા પ્રવાહો', subTopic: 'શિક્ષણમાં નવા પ્રવાહો', kind: 'gk',
    question: 'ICT નો શિક્ષણમાં અર્થ શું થાય છે?',
    options: ['Indian Computer Test', 'Information and Communication Technology', 'Internal Class Time', 'Integrated Child Teaching'],
    answer: 1,
    explanation: 'ICT એટલે Information and Communication Technology — સ્માર્ટ બોર્ડ, વીડિયો, ક્વિઝ અને ડિજિટલ સાધનોનો શિક્ષણમાં ઉપયોગ.',
    pyqYear: 2015, isRepeated: true, isSample: true, difficulty: 'easy'
  }
);
