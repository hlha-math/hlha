/* حلّها | 7ELHA ACADEMY — طبقة البيانات (LocalStorage) */
(function (global) {
  'use strict';
  var KEY = '7elha_db_v1';
  var DB_VERSION = 4;
  var SESSION = '7elha_session_v1';

  /* ---------- بيانات تجريبية ---------- */
  var STAGES = [
    { id: 'primary', name: 'المرحلة الابتدائية', desc: 'من الصف الأول حتى السادس الابتدائي' },
    { id: 'prep', name: 'المرحلة الإعدادية', desc: 'من الصف الأول حتى الثالث الإعدادي' },
  ];

  var GRADES = [
    { id: 'p1', stageId: 'primary', name: 'الصف الأول الابتدائي', blurb: 'الأعداد من 1 إلى 100 والجمع والطرح' },
    { id: 'p2', stageId: 'primary', name: 'الصف الثاني الابتدائي', blurb: 'الجمع بالحمل والطرح والضرب البسيط' },
    { id: 'p3', stageId: 'primary', name: 'الصف الثالث الابتدائي', blurb: 'جدول الضرب والقسمة والكسور البسيطة' },
    { id: 'p4', stageId: 'primary', name: 'الصف الرابع الابتدائي', blurb: 'الكسور والأعداد العشرية والقياس' },
    { id: 'p5', stageId: 'primary', name: 'الصف الخامس الابتدائي', blurb: 'النسبة والتناسب والمحيط والمساحة' },
    { id: 'p6', stageId: 'primary', name: 'الصف السادس الابتدائي', blurb: 'النسبة والمعدل وحجم المجسمات' },
    { id: 'e1', stageId: 'prep', name: 'الصف الأول الإعدادي', blurb: 'الأعداد الصحيحة والجبر والهندسة' },
    { id: 'e2', stageId: 'prep', name: 'الصف الثاني الإعدادي', blurb: 'فيثاغورس والتشابه والتحليل' },
    { id: 'e3', stageId: 'prep', name: 'الصف الثالث الإعدادي', blurb: 'النسب المتناسبة والنسب المثلثية' }
  ];

  /* مواضيع كل صف: 6 دروس موزعة على وحدتين */
  var TOPICS = {
    p1: ['الأعداد من 1 إلى 20', 'الجمع لحد 20', 'الطرح لحد 20', 'الأشكال الهندسية', 'القياس والمقارنة', 'الأعداد الترتيبية'],
    p2: ['الجمع بالحمل', 'الطرح بالاستلاف', 'الضرب كجمع متكرر', 'المستقيمات والزوايا', 'القياس بالسنتيمتر', 'المسائل الكلامية'],
    p3: ['جدول الضرب', 'القسمة المطولة', 'الكسور البسيطة', 'المحيط', 'المساحة', 'الأعداد الزوجية والفردية'],
    p4: ['الكسور المتكافئة', 'جمع وطرح الكسور', 'الأعداد العشرية', 'الزوايا والمثلثات', 'وحدات القياس', 'المتوسط الحسابي'],
    p5: ['النسبة والتناسب', 'المعدل', 'مساحة المستطيل والمربع', 'حجم متوازي المستطيلات', 'الكسور العشرية', 'النسبة المئوية'],
    p6: ['النسبة والمعدل', 'التناسب الطردي والعكسي', 'مساحة الدائرة', 'حجم الأسطوانة', 'الأعداد الصحيحة', 'الإحصاء والتمثيل البياني'],
  };

  var UNIT_TITLES = ['الأعداد والعمليات', 'الهندسة والقياس'];
  var SUMMARY_TEXT = {
    default: 'بنبدأ الدرس بفكرة بسيطة من الحياة اليومية، وبعدها القاعدة، وبعدها أمثلة محلولة خطوة خطوة، وفي الآخر تدريبات تقيس إن الفكرة وصلت.'
  };


  /* منهج تالتة إعدادي — الترم الأول، زي فهرس كتاب الوزارة (4 وحدات / 15 درس) */
  var EXPLICIT = {
    e2: [
      { title: 'الوحدة الأولى: الأعداد والعمليات عليها', lessons: ['الأعداد الحقيقية', 'الفترات والعمليات عليها', 'العمليات على الأعداد الحقيقية', 'قوانين الجذور التربيعية والتكعيبية', 'قوانين الأسس في الأعداد الحقيقية'] },
      { title: 'الوحدة الثانية: الجبر', lessons: ['التحليل بإخراج العامل المشترك الأكبر', 'تحليل ثلاثية الحدود', 'تحليل الحالات الخاصة', 'التحليل بالتقسيم'] },
      { title: 'الوحدة الثالثة: الهندسة', lessons: ['التطابق', 'نظرية فيثاغورس وعكسها', 'تطبيقات التوازي', 'متوسطات المثلث', 'المثلث المتساوي الساقين', 'الزوايا الداخلة والخارجة للمضلعات'] },
      { title: 'الوحدة الرابعة: الإحصاء', lessons: ['الجدول التكراري المتجمع الصاعد وتمثيله بيانيًا', 'مقاييس النزعة المركزية للجدول التكراري ذي المجموعات'] }
    ],
    e1: [
      { title: 'الوحدة الأولى: الأعداد والعمليات عليها', lessons: ['التناسب', 'تطبيقات النسبة والتناسب', 'المجموعات والعمليات عليها', 'العمليات على الأعداد الصحيحة', 'العمليات على الأعداد النسبية'] },
      { title: 'الوحدة الثانية: الجبر', lessons: ['التعبيرات والصيغ الرياضية', 'المعادلات الخطية'] },
      { title: 'الوحدة الثالثة: الإحصاء', lessons: ['تنظيم البيانات', 'الوسط الحسابي', 'القطاعات الدائرية'] },
      { title: 'الوحدة الرابعة: الهندسة والقياس', lessons: ['أنواع الزوايا والعلاقات بين الزوايا', 'التوازي', 'المثلث', 'الأشكال الرباعية', 'المضلعات', 'الإحداثيات'] }
    ],
    e3: [
      { title: 'الوحدة الأولى: الأعداد والعمليات عليها', lessons: ['قوى القوى', 'المعادلات الأسية'] },
      { title: 'الوحدة الثانية: الجبر', lessons: ['الدالة التربيعية', 'مجموعة الأصفار الحقيقية لدوال كثيرات الحدود', 'دوال الكسور الجبرية النسبية', 'المجال المشترك وتساوي دوال الكسور الجبرية النسبية', 'العمليات على الكسور الجبرية النسبية'] },
      { title: 'الوحدة الثالثة: الهندسة', lessons: ['تشابه المضلعات', 'تشابه المثلثات', 'التمدد', 'النسب المثلثية للزاوية الحادة', 'النسب المثلثية لبعض الزوايا الخاصة', 'العلاقة بين ميلَي المستقيمين المتوازيين والمتعامدين', 'معادلة الخط المستقيم'] },
      { title: 'الوحدة الرابعة: الإحصاء', lessons: ['مقاييس التشتت'] }
    ]
  };
  var REVIEW_NOTE = 'المحتوى قيد المراجعة — الشرح والأمثلة والتدريبات لسه ما اتحطوش.';

  function buildCurriculum() {
    var units = [], lessons = [], l = 1;
    GRADES.forEach(function (g) {
      if (EXPLICIT[g.id]) {
        EXPLICIT[g.id].forEach(function (u, ui) {
          var uid = 'u-' + g.id + '-' + (ui + 1);
          units.push({ id: uid, gradeId: g.id, title: u.title, order: ui + 1 });
          u.lessons.forEach(function (t, ti) {
            lessons.push({
              id: 'l-' + g.id + '-' + (ti + 1 + ui * 3),
              unitId: uid, gradeId: g.id, title: t, order: ti + 1,
              summary: REVIEW_NOTE, goals: [], examples: [], exercises: [],
              videoUrl: '', pdfs: [], review: true, l: l++
            });
          });
        });
        return;
      }
      var topics = TOPICS[g.id] || [];
      var perUnit = Math.ceil(topics.length / 2);
      UNIT_TITLES.forEach(function (ut, ui) {
        var uid = 'u-' + g.id + '-' + (ui + 1);
        units.push({ id: uid, gradeId: g.id, title: 'الوحدة ' + (ui + 1) + ': ' + ut, order: ui + 1 });
        topics.slice(ui * perUnit, (ui + 1) * perUnit).forEach(function (t, ti) {
          lessons.push({
            id: 'l-' + g.id + '-' + (ti + 1 + ui * perUnit),
            unitId: uid, gradeId: g.id, title: t, order: ti + 1,
            summary: SUMMARY_TEXT.default,
            goals: ['تفهم فكرة ' + t + ' من غير حفظ', 'تحل أمثلة على ' + t + ' بنفسك', 'تعرف الأخطاء الشائعة وتتجنبها'],
            examples: [
              { q: 'مثال محلول على ' + t, a: 'بنحدد المعطيات، وبنكتب القانون، وبنعوّض، وبعدها بنراجع الإجابة.' }
            ],
            exercises: [{ q: 'تدريب: طبق فكرة ' + t + ' على مثال من عندك.', a: 'الحل بيتابع في آخر الدرس.' }],
            videoUrl: '',
            pdfs: [],
            l: l++
          });
        });
      });
    });
    return { units: units, lessons: lessons };
  }

  var curriculum = buildCurriculum();

  function seed() {
    var now = Date.now();
    var db = {
      version: DB_VERSION,
      stages: STAGES,
      grades: GRADES,
      units: curriculum.units,
      lessons: curriculum.lessons,
      users: [
        { id: 'u-admin', role: 'admin', name: 'أ. حلّها', email: 'admin@7elha.com', password: 'admin1234', stageId: '', gradeId: '', createdAt: now },
        { id: 'u-s1', role: 'student', name: 'سارة أحمد', email: 'student@7elha.com', password: 'student1234', stageId: 'prep', gradeId: 'e2', createdAt: now },
        { id: 'u-s2', role: 'student', name: 'محمد علي', email: 'mohamed@7elha.com', password: 'student1234', stageId: 'prep', gradeId: 'e3', createdAt: now },
        { id: 'u-s3', role: 'student', name: 'مريم حسن', email: 'mariam@7elha.com', password: 'student1234', stageId: 'primary', gradeId: 'p5', createdAt: now }
      ],
      exams: [
        {
          id: 'ex-e2-1', gradeId: 'e2', unitId: 'u-e2-1', title: 'امتحان تجريبي (قيد المراجعة)',
          durationMin: 10, published: false, createdAt: now,
          questions: [
            { id: 'q1', type: 'mcq', q: 'مثلث قائم ضلعاه 3 سم و4 سم، كام طول الوتر؟', options: ['5 سم', '6 سم', '7 سم', '12 سم'], answer: '5 سم', marks: 2 },
            { id: 'q2', type: 'mcq', q: 'في مثلث قائم، الوتر هو:', options: ['أقصر ضلع', 'الضلع المقابل للزاوية القائمة', 'أي ضلع', 'الضلع المجاور للزاوية الحادة'], answer: 'الضلع المقابل للزاوية القائمة', marks: 2 },
            { id: 'q3', type: 'tf', q: 'نظرية فيثاغورس تنفع في أي مثلث.', answer: 'خطأ', marks: 1 },
            { id: 'q4', type: 'tf', q: 'المثلثان المتشابهان زواياهم متساوية وأضلاعهم المتناظرة متناسبة.', answer: 'صح', marks: 1 },
            { id: 'q5', type: 'text', q: 'مربع الوتر 169، وطول أحد الضلعين القائمين 5. اكتب طول الضلع الآخر.', answer: '12', marks: 2 },
            { id: 'q6', type: 'text', q: 'معامل التشابه بين مثلثين 3، ومحيط المثلث الصغير 6. اكتب محيط المثلث الكبير.', answer: '18', marks: 2 }
          ]
        },
        {
          id: 'ex-e3-1', gradeId: 'e3', unitId: 'u-e3-1', title: 'امتحان الوحدة الأولى (قيد المراجعة)',
          durationMin: 12, published: false, createdAt: now,
          questions: [
            { id: 'q1', type: 'mcq', q: 'جا 30° =', options: ['1/2', '√3/2', '1', '√2/2'], answer: '1/2', marks: 2 },
            { id: 'q2', type: 'mcq', q: 'ظا 45° =', options: ['0', '1', '√3', '1/2'], answer: '1', marks: 2 },
            { id: 'q3', type: 'tf', q: 'المستقيم الموازي لضلع في مثلث يقسم الضلعين الآخرين بنسب متساوية.', answer: 'صح', marks: 1 },
            { id: 'q4', type: 'tf', q: 'جا(90 − θ) = جتا θ', answer: 'صح', marks: 1 },
            { id: 'q5', type: 'text', q: 'في مثلث قائم، الوتر 10 والزاوية 30°. اكتب طول الضلع المقابل للزاوية 30°.', answer: '5', marks: 2 },
            { id: 'q6', type: 'text', q: 'بسّط النسبة 12 : 18.', answer: '2:3', marks: 2 }
          ]
        },
        {
          id: 'ex-p5-1', gradeId: 'p5', unitId: 'u-p5-1', title: 'امتحان النسبة والتناسب',
          durationMin: 8, published: true, createdAt: now,
          questions: [
            { id: 'q1', type: 'mcq', q: 'النسبة بين 6 و9 بعد التبسيط:', options: ['2 : 3', '3 : 2', '6 : 9', '1 : 3'], answer: '2 : 3', marks: 2 },
            { id: 'q2', type: 'tf', q: 'المعدل نسبة بين كميتين من نوعين مختلفين.', answer: 'صح', marks: 1 },
            { id: 'q3', type: 'text', q: 'لو 5 أقلام بـ 20 جنيه، اكتب سعر 8 أقلام.', answer: '32', marks: 2 }
          ]
        }
      ],
      results: [
        { id: 'r-1', userId: 'u-s1', examId: 'ex-e2-1', score: 7, total: 10, percent: 70, finishedAt: now - 86400000 * 3, answers: {} },
        { id: 'r-2', userId: 'u-s1', examId: 'ex-e3-1', score: 8, total: 10, percent: 80, finishedAt: now - 86400000, answers: {} },
        { id: 'r-3', userId: 'u-s2', examId: 'ex-e3-1', score: 6, total: 10, percent: 60, finishedAt: now - 86400000 * 2, answers: {} }
      ],
      homework: [
        { id: 'hw-e2-1', gradeId: 'e2', title: 'واجب فيثاغورس — تمارين الكتاب', desc: 'حل تمارين 1 إلى 6 في صفحة 45، واكتب خطوات الحل كاملة.', dueAt: now + 86400000 * 2, marks: 10, createdAt: now },
        { id: 'hw-e3-1', gradeId: 'e3', title: 'واجب النسب المثلثية', desc: 'اكتب قيم جا وجتا وظا للزوايا 30 و45 و60، وحل المثالين في آخر الدرس.', dueAt: now + 86400000 * 4, marks: 10, createdAt: now },
        { id: 'hw-p5-1', gradeId: 'p5', title: 'واجب النسبة والتناسب', desc: 'بسّط ثلاث نسب من الكتاب، واكتب خطوات التبسيط.', dueAt: now - 86400000, marks: 10, createdAt: now }
      ],
      submissions: [
        { id: 'sub-1', homeworkId: 'hw-e2-1', userId: 'u-s1', text: 'حليت التمارين من 1 لـ 6، وأرفقت خطوات الحل في الكراسة.', submittedAt: now - 3600000 * 5, marks: null, feedback: '', gradedAt: null }
      ],
      attendance: [
        { id: 'att-1', userId: 'u-s1', date: isoDay(now - 86400000 * 2), status: 'حاضر' },
        { id: 'att-2', userId: 'u-s1', date: isoDay(now - 86400000 * 9), status: 'غائب' },
        { id: 'att-3', userId: 'u-s2', date: isoDay(now - 86400000 * 2), status: 'حاضر' }
      ],
      enrollments: [{ userId: 'u-s1', lessonId: 'l-e2-1', at: now - 86400000 * 4 }]
    };
    localStorage.setItem(KEY, JSON.stringify(db));
    return db;
  }

  function isoDay(ts) {
    var d = new Date(ts);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function read() {
    var raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    try {
      var db = JSON.parse(raw);
      /* لو البيانات المحفوظة على المتصفح من نسخة قديمة من المنهج، بنعيد التهيئة */
      if (!db || db.version !== DB_VERSION) return seed();
      return db;
    } catch (e) { return seed(); }
  }
  function write(db) { localStorage.setItem(KEY, JSON.stringify(db)); }
  function uid(prefix) { return (prefix || 'id') + '-' + Math.random().toString(36).slice(2, 9); }

  var Store = {
    init: function () { read(); return this; },
    reset: function () { localStorage.removeItem(KEY); localStorage.removeItem(SESSION); return seed(); },
    db: function () { return read(); },
    save: function (db) { write(db); },
    uid: uid,
    isoDay: isoDay,

    /* مراحل وصفوف */
    stages: function () { return read().stages; },
    grades: function () { return read().grades; },
    grade: function (id) { return read().grades.filter(function (g) { return g.id === id; })[0] || null; },
    gradesByStage: function (sid) { return read().grades.filter(function (g) { return g.stageId === sid; }); },
    stage: function (id) { return read().stages.filter(function (s) { return s.id === id; })[0] || null; },

    /* منهج */
    unitsByGrade: function (gid) { return read().units.filter(function (u) { return u.gradeId === gid; }).sort(function (a, b) { return a.order - b.order; }); },
    lessonsByUnit: function (uid) { return read().lessons.filter(function (l) { return l.unitId === uid; }).sort(function (a, b) { return a.order - b.order; }); },
    lessonsByGrade: function (gid) { return read().lessons.filter(function (l) { return l.gradeId === gid; }); },
    lesson: function (id) { return read().lessons.filter(function (l) { return l.id === id; })[0] || null; },
    addLesson: function (data) { var db = read(); data.id = uid('l'); db.lessons.push(data); write(db); return data; },
    updateLesson: function (id, patch) { var db = read(); db.lessons = db.lessons.map(function (l) { return l.id === id ? Object.assign(l, patch) : l; }); write(db); },
    deleteLesson: function (id) { var db = read(); db.lessons = db.lessons.filter(function (l) { return l.id !== id; }); write(db); },
    addUnit: function (data) { var db = read(); data.id = uid('u'); db.units.push(data); write(db); return data; },
    deleteUnit: function (id) { var db = read(); db.units = db.units.filter(function (u) { return u.id !== id; }); db.lessons = db.lessons.filter(function (l) { return l.unitId !== id; }); write(db); },
    addGrade: function (data) { var db = read(); data.id = uid('g'); db.grades.push(data); write(db); return data; },
    deleteGrade: function (id) { var db = read(); db.grades = db.grades.filter(function (g) { return g.id !== id; }); write(db); },

    /* امتحانات */
    exams: function () { return read().exams; },
    examsByGrade: function (gid) { return read().exams.filter(function (e) { return e.gradeId === gid; }); },
    publishedExams: function () { return read().exams.filter(function (e) { return e.published; }); },
    exam: function (id) { return read().exams.filter(function (e) { return e.id === id; })[0] || null; },
    saveExam: function (exam) {
      var db = read();
      if (!exam.id) { exam.id = uid('ex'); exam.createdAt = Date.now(); db.exams.push(exam); }
      else { db.exams = db.exams.map(function (e) { return e.id === exam.id ? exam : e; }); }
      write(db); return exam;
    },
    deleteExam: function (id) { var db = read(); db.exams = db.exams.filter(function (e) { return e.id !== id; }); write(db); },

    /* نتائج */
    results: function () { return read().results; },
    resultsByUser: function (uid2) { return read().results.filter(function (r) { return r.userId === uid2; }).sort(function (a, b) { return b.finishedAt - a.finishedAt; }); },
    addResult: function (r) { var db = read(); r.id = uid('r'); db.results.push(r); write(db); return r; },

    /* مستخدمين */
    users: function () { return read().users; },
    students: function () { return read().users.filter(function (u) { return u.role === 'student'; }); },
    user: function (id) { return read().users.filter(function (u) { return u.id === id; })[0] || null; },
    findByEmail: function (email) { var e = String(email || '').trim().toLowerCase(); return read().users.filter(function (u) { return u.email.toLowerCase() === e; })[0] || null; },
    addUser: function (u) { var db = read(); u.id = uid('u'); u.createdAt = Date.now(); db.users.push(u); write(db); return u; },
    updateUser: function (id, patch) { var db = read(); db.users = db.users.map(function (u) { return u.id === id ? Object.assign(u, patch) : u; }); write(db); },
    deleteUser: function (id) { var db = read(); db.users = db.users.filter(function (u) { return u.id !== id; }); write(db); },

    /* واجبات */
    homework: function () { return read().homework; },
    homeworkByGrade: function (gid) { return read().homework.filter(function (h) { return h.gradeId === gid; }); },
    addHomework: function (h) { var db = read(); h.id = uid('hw'); h.createdAt = Date.now(); db.homework.push(h); write(db); return h; },
    deleteHomework: function (id) { var db = read(); db.homework = db.homework.filter(function (h) { return h.id !== id; }); write(db); },
    submissions: function () { return read().submissions; },
    submissionsByUser: function (uid2) { return read().submissions.filter(function (s) { return s.userId === uid2; }); },
    submissionFor: function (hwId, uid2) { return read().submissions.filter(function (s) { return s.homeworkId === hwId && s.userId === uid2; })[0] || null; },
    addSubmission: function (s) { var db = read(); s.id = uid('sub'); s.submittedAt = Date.now(); db.submissions.push(s); write(db); return s; },
    gradeSubmission: function (id, marks, feedback) {
      var db = read();
      db.submissions = db.submissions.map(function (s) { return s.id === id ? Object.assign(s, { marks: marks, feedback: feedback, gradedAt: Date.now() }) : s; });
      write(db);
    },

    /* حضور */
    attendance: function () { return read().attendance; },
    attendanceByUser: function (uid2) { return read().attendance.filter(function (a) { return a.userId === uid2; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }); },
    markAttendance: function (uid2, date, status) {
      var db = read();
      var found = db.attendance.filter(function (a) { return a.userId === uid2 && a.date === date; })[0];
      if (found) found.status = status; else db.attendance.push({ id: uid('att'), userId: uid2, date: date, status: status });
      write(db);
    },

    /* تسجيل الدروس */
    enroll: function (uid2, lessonId) {
      var db = read();
      if (!db.enrollments.some(function (e) { return e.userId === uid2 && e.lessonId === lessonId; })) {
        db.enrollments.push({ userId: uid2, lessonId: lessonId, at: Date.now() }); write(db);
      }
    },
    enrollmentsByUser: function (uid2) { return read().enrollments.filter(function (e) { return e.userId === uid2; }); },


    /* الجلسة */
    login: function (email, password) {
      var u = this.findByEmail(email);
      if (!u || u.password !== password) return null;
      localStorage.setItem(SESSION, JSON.stringify({ userId: u.id, at: Date.now() }));
      return u;
    },
    logout: function () { localStorage.removeItem(SESSION); },
    currentUser: function () {
      var raw = localStorage.getItem(SESSION);
      if (!raw) return null;
      try { var s = JSON.parse(raw); return this.user(s.userId); } catch (e) { return null; }
    }
  };

  global.Store = Store.init();
})(window);
