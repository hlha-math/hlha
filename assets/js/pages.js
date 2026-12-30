/* حلّها | 7ELHA ACADEMY — منطق الصفحات */
(function (global) {
  'use strict';
  var esc = UI.esc, qs = UI.qs;

  function gradeName(id) { var g = Store.grade(id); return g ? g.name : '—'; }

  /* ---------- الرئيسية ---------- */
  function home() {
    var grades = Store.grades(), lessons = [], exams = Store.publishedExams();
    Store.unitsByGrade && grades.forEach(function (g) { lessons = lessons.concat(Store.lessonsByGrade(g.id)); });
    var latest = lessons.slice(0, 6);
    var students = Store.students().length;

    var stagesHTML = Store.stages().map(function (s) {
      var list = Store.gradesByStage(s.id).map(function (g) {
        return '<a class="list-item" href="grade.html?g=' + g.id + '">' +
          '<span class="list-num">' + esc(g.name.split(' ')[1] || '') + '</span>' +
          '<span class="list-body"><b>' + esc(g.name) + '</b><span>' + esc(g.blurb) + '</span></span>' +
          '<span class="list-arrow">←</span></a>';
      }).join('');
      return '<div class="card"><span class="chip">' + esc(s.name) + '</span><h3 class="mt-8">' + esc(s.desc) + '</h3>' +
        '<div class="list mt-16">' + list + '</div></div>';
    }).join('');

    var lessonsHTML = latest.map(function (l) {
      return '<a class="card" href="lesson.html?id=' + l.id + '">' +
        '<span class="chip chip-navy">' + esc(gradeName(l.gradeId)) + '</span>' +
        '<h3 class="mt-8">' + esc(l.title) + '</h3>' +
        '<p>' + esc(l.summary).slice(0, 90) + '…</p>' +
        '<div class="card-foot"><span class="meta">فيديو + ملخص + تدريبات</span><span class="chip">ابدأ</span></div></a>';
    }).join('');

    var examsHTML = exams.slice(0, 3).map(function (e) {
      return '<a class="card" href="exam.html?id=' + e.id + '">' +
        '<span class="chip chip-warn">امتحان</span>' +
        '<h3 class="mt-8">' + esc(e.title) + '</h3>' +
        '<p>' + esc(gradeName(e.gradeId)) + '</p>' +
        '<div class="card-foot"><span class="meta">' + e.questions.length + ' أسئلة · ' + e.durationMin + ' دقيقة</span><span class="chip">ابدأ</span></div></a>';
    }).join('');

    var reviews = Store.testimonials().map(function (t) {
      return '<div class="card"><p>«' + esc(t.text) + '»</p><div class="card-foot"><b>' + esc(t.name) + '</b><span class="chip chip-navy">' + esc(t.grade) + '</span></div></div>';
    }).join('');

    document.getElementById('app').innerHTML = '' +
      '<section class="hero"><div class="container hero-inner">' +
        '<div><span class="tag">مدرسة رياضيات أونلاين · مصر</span>' +
          '<h1>افهم، تدرب،<br>حلّها بنفسك.</h1>' +
          '<p class="lead">منصة حلّها بتشرح الرياضيات بالعامية المصرية، بفيديو قصير لكل درس، ملخص وتمارين، وامتحانات إلكترونية بتصحح نفسها وبتوريك غلطك فين.</p>' +
          '<div class="hero-actions"><a class="btn btn-sky" href="grades.html">ابدأ التعلم</a><a class="btn btn-ghost" href="exams.html" style="color:#fff;border-color:rgba(255,255,255,.4)">جرّب امتحان</a></div>' +
        '</div>' +
        '<div class="hero-card"><h3>المنصة فيها إيه؟</h3><ul class="hero-list">' +
          '<li><span class="tick">✓</span> 9 صفوف من الأول الابتدائي للثالث الإعدادي</li>' +
          '<li><span class="tick">✓</span> وحدات ودروس بشرح وأمثلة محلولة وتدريبات</li>' +
          '<li><span class="tick">✓</span> امتحانات بمؤقت وتصحيح فوري وترتيب عشوائي</li>' +
          '<li><span class="tick">✓</span> واجبات بتتسلّم أونلاين وبتتصحح بدرجات</li>' +
          '<li><span class="tick">✓</span> لوحة طالب ولوحة تحكم للمدرسة</li>' +
        '</ul></div>' +
      '</div></section>' +

      '<section class="block"><div class="container">' +
        '<div class="stats">' +
          '<div class="stat"><b>' + grades.length + '</b><span>صف دراسي</span></div>' +
          '<div class="stat"><b>' + Store.db().lessons.length + '</b><span>درس</span></div>' +
          '<div class="stat"><b>' + Store.db().units.length + '</b><span>وحدة</span></div>' +
          '<div class="stat"><b>' + students + '</b><span>طالب مسجّل</span></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="block" id="stages"><div class="container">' +
        '<div class="section-head"><p class="eyebrow">المراحل الدراسية</p><h2>اختار مرحلتك وابدأ</h2><p>كل صف فيه وحداته ودروسه وامتحاناته.</p></div>' +
        '<div class="grid grid-3">' + stagesHTML + '</div>' +
      '</div></section>' +

      '<section class="block" style="background:#fff"><div class="container">' +
        '<div class="section-head"><p class="eyebrow">أحدث الدروس</p><h2>ابدأ من هنا</h2></div>' +
        '<div class="grid grid-3">' + lessonsHTML + '</div>' +
      '</div></section>' +

      '<section class="block"><div class="container">' +
        '<div class="section-head"><p class="eyebrow">الامتحانات المتاحة</p><h2>اختبر نفسك</h2></div>' +
        '<div class="grid grid-3">' + examsHTML + '</div>' +
      '</div></section>' +

      '<section class="block" style="background:#fff"><div class="container">' +
        '<div class="section-head"><p class="eyebrow">آراء الطلاب</p><h2>قالوا عن حلّها</h2></div>' +
        '<div class="grid grid-3">' + reviews + '</div>' +
      '</div></section>' +

      '<section class="block"><div class="container">' +
        '<div class="section-head"><p class="eyebrow">الأسئلة الشائعة</p><h2>أسئلة بتتكرر</h2></div>' +
        '<div class="faq">' +
          '<details open><summary>هل المنصة مجانية؟</summary><p>النسخة الحالية تجريبية، وكل المحتوى متاح للتجربة. في النسخة الكاملة بعض الامتحانات والواجبات بتكون لحساب الطالب.</p></details>' +
          '<details><summary>هل محتاج أحمل أي برنامج؟</summary><p>لا، المنصة بتشتغل من المتصفح على الموبايل أو التابلت أو الكمبيوتر.</p></details>' +
          '<details><summary>إزاي أشوف نتيجتي؟</summary><p>بعد ما تسلّم الامتحان بتظهر النتيجة فورًا مع الإجابات الصحيحة والغلط، وبتتحفظ في لوحتك.</p></details>' +
          '<details><summary>هل الواجبات بتتصحح؟</summary><p>أيوه، المدرسة بتراجع الواجب وتحط درجة وتعليق، وبتشوفهم في لوحتك.</p></details>' +
        '</div>' +
      '</div></section>' +

      '<section class="block" style="background:linear-gradient(135deg,#0b2545,#1d6fd0);color:#fff"><div class="container center">' +
        '<h2 style="font-size:30px;font-weight:900">جاهز تبدأ؟</h2>' +
        '<p style="color:#cfe2f4;margin:10px 0 22px">اعمل حساب في دقيقة، وابدأ من أول درس في صفك.</p>' +
        '<div class="row" style="justify-content:center"><a class="btn btn-sky" href="signup.html">إنشاء حساب طالب</a><a class="btn btn-ghost" href="login.html" style="color:#fff;border-color:rgba(255,255,255,.4)">عندي حساب</a></div>' +
      '</div></section>';
  }

  /* ---------- المراحل والصفوف ---------- */
  function gradesPage() {
    var html = Store.stages().map(function (s) {
      var cards = Store.gradesByStage(s.id).map(function (g) {
        var lessons = Store.lessonsByGrade(g.id).length;
        var exams = Store.examsByGrade(g.id).length;
        return '<a class="card" href="grade.html?g=' + g.id + '"><div class="card-icon">' + esc(g.name.split(' ')[1]) + '</div>' +
          '<h3>' + esc(g.name) + '</h3><p>' + esc(g.blurb) + '</p>' +
          '<div class="card-foot"><span class="meta">' + lessons + ' درس · ' + exams + ' امتحان</span><span class="chip">افتح الصف</span></div></a>';
      }).join('');
      return '<section class="block"><div class="container"><div class="section-head"><p class="eyebrow">' + esc(s.name) + '</p><h2>' + esc(s.desc) + '</h2></div>' +
        '<div class="grid grid-3">' + cards + '</div></div></section>';
    }).join('');
    document.getElementById('app').innerHTML = '<div class="page-head"><div class="container"><h1>المراحل والصفوف</h1><p>اختار صفك وشوف وحداته ودروسه وامتحاناته.</p></div></div>' + html;
  }

  /* ---------- صفحة صف ---------- */
  function gradePage() {
    var gid = qs('g'), grade = Store.grade(gid);
    var app = document.getElementById('app');
    if (!grade) { app.innerHTML = '<div class="page-body"><div class="container"><div class="alert err show">الصف المطلوب مش موجود. <a href="grades.html">ارجع للمراحل</a>.</div></div></div>'; return; }
    var stage = Store.stage(grade.stageId);
    var units = Store.unitsByGrade(gid);
    var exams = Store.examsByGrade(gid).filter(function (e) { return e.published; });

    var unitsHTML = units.map(function (u, i) {
      var lessons = Store.lessonsByUnit(u.id).map(function (l) {
        return '<a class="list-item" href="lesson.html?id=' + l.id + '"><span class="list-num">' + l.order + '</span>' +
          '<span class="list-body"><b>' + esc(l.title) + '</b><span>شرح · أمثلة محلولة · تدريبات · فيديو</span></span>' +
          '<span class="list-arrow">←</span></a>';
      }).join('');
      return '<div class="card mt-16"><div class="between"><h3>' + esc(u.title) + '</h3><span class="chip">' + Store.lessonsByUnit(u.id).length + ' دروس</span></div>' +
        '<div class="list mt-16">' + lessons + '</div></div>';
    }).join('');

    var examsHTML = exams.length ? exams.map(function (e) {
      return '<a class="card" href="exam.html?id=' + e.id + '"><span class="chip chip-warn">امتحان</span><h3 class="mt-8">' + esc(e.title) + '</h3>' +
        '<div class="card-foot"><span class="meta">' + e.questions.length + ' أسئلة · ' + e.durationMin + ' دقيقة</span><span class="chip">ابدأ</span></div></a>';
    }).join('') : '<div class="empty">مفيش امتحانات منشورة للصف ده لحد الآن.</div>';

    app.innerHTML = '<div class="page-head"><div class="container">' +
      '<div class="breadcrumb"><a href="index.html">الرئيسية</a> / <a href="grades.html">المراحل والصفوف</a> / ' + esc(grade.name) + '</div>' +
      '<h1>' + esc(grade.name) + '</h1><p>' + esc(grade.blurb) + ' — ' + esc(stage ? stage.name : '') + '</p></div></div>' +
      '<div class="page-body"><div class="container">' +
        '<div class="between"><h2>الوحدات والدروس</h2><span class="chip chip-navy">' + Store.lessonsByGrade(gid).length + ' درس</span></div>' +
        (unitsHTML || '<div class="empty">مفيش وحدات للصف ده لحد الآن.</div>') +
        '<h2 class="mt-32">امتحانات الصف</h2><div class="grid grid-3 mt-16">' + examsHTML + '</div>' +
      '</div></div>';
  }

  /* ---------- صفحة درس ---------- */
  function lessonPage() {
    var id = qs('id'), l = Store.lesson(id), app = document.getElementById('app');
    if (!l) { app.innerHTML = '<div class="page-body"><div class="container"><div class="alert err show">الدرس مش موجود. <a href="grades.html">ارجع للمراحل</a>.</div></div></div>'; return; }
    var user = Store.currentUser();
    if (user && user.role === 'student') Store.enroll(user.id, l.id);
    var grade = Store.grade(l.gradeId);
    var unit = Store.db().units.filter(function (u) { return u.id === l.unitId; })[0];
    var siblings = Store.lessonsByUnit(l.unitId);
    var idx = siblings.findIndex(function (s) { return s.id === l.id; });
    var prev = siblings[idx - 1], next = siblings[idx + 1];
    var exams = Store.examsByGrade(l.gradeId).filter(function (e) { return e.published; });

    var goals = (l.goals || []).map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('');
    var examples = (l.examples || []).map(function (e) {
      return '<div class="card mt-8"><b>' + esc(e.q) + '</b><p class="mt-8">' + esc(e.a) + '</p></div>';
    }).join('');
    var exercises = (l.exercises || []).map(function (e, i) {
      return '<div class="card mt-8"><b>تدريب ' + (i + 1) + ':</b> ' + esc(e.q) +
        '<details class="mt-8"><summary>اعرض الحل</summary><p class="muted">' + esc(e.a) + '</p></details></div>';
    }).join('');
    var pdfs = (l.pdfs || []).length ? l.pdfs.map(function (p) {
      return '<a class="list-item" href="' + esc(p.url) + '" target="_blank" rel="noreferrer"><span class="list-num">PDF</span><span class="list-body"><b>' + esc(p.title) + '</b><span>ملف للتحميل</span></span><span class="list-arrow">↓</span></a>';
    }).join('') : '<div class="empty">مفيش ملفات مرفوعة للدرس ده لحد الآن.</div>';

    app.innerHTML = '<div class="page-head"><div class="container">' +
      '<div class="breadcrumb"><a href="index.html">الرئيسية</a> / <a href="grades.html">المراحل</a> / <a href="grade.html?g=' + l.gradeId + '">' + esc(grade ? grade.name : '') + '</a> / ' + esc(unit ? unit.title : '') + '</div>' +
      '<h1>' + esc(l.title) + '</h1><p>' + esc(l.summary) + '</p></div></div>' +
      '<div class="page-body"><div class="container">' +
        '<div class="grid grid-2">' +
          '<div><div class="card"><h3>هتتعلم إيه</h3><ul class="mt-8" style="padding-inline-start:20px">' + goals + '</ul></div>' +
            '<div class="card mt-16"><h3>الفيديو</h3><p class="mt-8">' + esc(l.title) + '</p>' +
              '<a class="btn mt-8" href="' + esc(l.videoUrl) + '" target="_blank" rel="noreferrer">افتح الفيديو على يوتيوب</a></div>' +
            '<div class="card mt-16"><h3>ملفات الدرس</h3><div class="mt-8">' + pdfs + '</div></div></div>' +
          '<div><div class="card"><h3>أمثلة محلولة</h3>' + examples + '</div>' +
            '<div class="card mt-16"><h3>تدريبات بعد الدرس</h3>' + exercises + '</div>' +
            '<div class="card mt-16"><h3>امتحانات الصف</h3>' + (exams.length ? exams.map(function (e) {
              return '<a class="list-item mt-8" href="exam.html?id=' + e.id + '"><span class="list-num">✓</span><span class="list-body"><b>' + esc(e.title) + '</b><span>' + e.questions.length + ' أسئلة · ' + e.durationMin + ' دقيقة</span></span><span class="list-arrow">←</span></a>';
            }).join('') : '<div class="empty">مفيش امتحانات منشورة.</div>') + '</div></div>' +
        '</div>' +
        '<div class="between mt-24">' +
          (prev ? '<a class="btn btn-ghost" href="lesson.html?id=' + prev.id + '">→ الدرس السابق: ' + esc(prev.title) + '</a>' : '<span></span>') +
          (next ? '<a class="btn" href="lesson.html?id=' + next.id + '">الدرس التالي: ' + esc(next.title) + ' ←</a>' : '<span></span>') +
        '</div>' +
      '</div></div>';
  }

  /* ---------- قائمة الامتحانات ---------- */
  function examsPage() {
    var user = Store.currentUser();
    var exams = Store.publishedExams();
    var byGrade = {};
    exams.forEach(function (e) { (byGrade[e.gradeId] = byGrade[e.gradeId] || []).push(e); });
    var html = Object.keys(byGrade).map(function (gid) {
      var cards = byGrade[gid].map(function (e) {
        var mine = user ? Store.resultsByUser(user.id).filter(function (r) { return r.examId === e.id; })[0] : null;
        return '<a class="card" href="exam.html?id=' + e.id + '"><div class="between"><span class="chip chip-warn">امتحان</span>' +
          (mine ? '<span class="chip chip-ok">أعلى نتيجة ' + mine.percent + '%</span>' : '') + '</div>' +
          '<h3 class="mt-8">' + esc(e.title) + '</h3><p>' + esc(gradeName(gid)) + '</p>' +
          '<div class="card-foot"><span class="meta">' + e.questions.length + ' أسئلة · ' + e.durationMin + ' دقيقة</span><span class="chip">ابدأ</span></div></a>';
      }).join('');
      return '<section class="block"><div class="container"><div class="section-head"><p class="eyebrow">' + esc(gradeName(gid)) + '</p><h2>امتحانات الصف</h2></div><div class="grid grid-3">' + cards + '</div></div></section>';
    }).join('');
    document.getElementById('app').innerHTML = '<div class="page-head"><div class="container"><h1>الامتحانات الإلكترونية</h1><p>امتحانات بمؤقت، تصحيح تلقائي، وتوضيح الإجابات الصحيحة والغلط.</p></div></div>' + (html || '<div class="page-body"><div class="container"><div class="empty">مفيش امتحانات منشورة لحد الآن.</div></div></div>');
  }

  /* ---------- الواجبات ---------- */
  function homeworkPage() {
    var user = Store.requireAuth ? Store.currentUser() : null;
    var app = document.getElementById('app');
    var gradeId = user && user.gradeId ? user.gradeId : (qs('g') || '');
    var list = gradeId ? Store.homeworkByGrade(gradeId) : Store.homework();

    var items = list.map(function (h) {
      var sub = user ? Store.submissionFor(h.id, user.id) : null;
      var status = sub ? (sub.marks != null ? '<span class="chip chip-ok">مصحح: ' + sub.marks + '/' + h.marks + '</span>' : '<span class="chip chip-warn">تم التسليم</span>') : '<span class="chip chip-err">لم يُسلَّم</span>';
      var form = '';
      if (user && user.role === 'student' && !sub) {
        form = '<form class="mt-16" data-submit="' + h.id + '"><div class="field"><label>إجابتك</label>' +
          '<textarea name="text" required placeholder="اكتب خطوات الحل هنا..."></textarea></div>' +
          '<button class="btn btn-sm" type="submit">سلّم الواجب</button></form>';
      } else if (sub && sub.marks != null) {
        form = '<div class="alert ok show mt-16">درجتك ' + sub.marks + '/' + h.marks + (sub.feedback ? ' — تعليق المدرسة: ' + esc(sub.feedback) : '') + '</div>';
      } else if (sub) {
        form = '<div class="alert info show mt-16">تم التسليم، وبانتظار التصحيح.</div>';
      }
      return '<div class="card mt-16"><div class="between"><h3>' + esc(h.title) + '</h3>' + status + '</div>' +
        '<p class="mt-8">' + esc(h.desc) + '</p>' +
        '<div class="meta mt-8"><span>الصف: ' + esc(gradeName(h.gradeId)) + '</span><span>الدرجة: ' + h.marks + '</span><span>التسليم: ' + UI.fmtDate(h.dueAt) + ' (' + UI.daysLeft(h.dueAt) + ')</span></div>' +
        form + '</div>';
    }).join('');

    app.innerHTML = '<div class="page-head"><div class="container"><h1>الواجبات</h1><p>' +
      (user ? 'واجبات صفك، وسلّم إجابتك أونلاين.' : 'سجّل دخولك عشان تشوف واجبات صفك وتسلمها.') + '</p></div></div>' +
      '<div class="page-body"><div class="container">' +
      (items || '<div class="empty">مفيش واجبات للصف ده لحد الآن.</div>') + '</div></div>';

    app.querySelectorAll('form[data-submit]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!UI.validate(f)) return;
        var text = f.querySelector('textarea').value.trim();
        if (text.length < 5) { UI.toast('اكتب إجابة أطول شوية', 'err'); return; }
        Store.addSubmission({ homeworkId: f.dataset.submit, userId: user.id, text: text, marks: null, feedback: '', gradedAt: null });
        UI.toast('تم تسليم الواجب بنجاح', 'ok');
        setTimeout(homeworkPage, 600);
      });
    });
  }

  /* ---------- لوحة الطالب ---------- */
  function dashboard() {
    var user = UI.requireAuth('student');
    if (!user) return;
    var results = Store.resultsByUser(user.id);
    var subs = Store.submissionsByUser(user.id);
    var att = Store.attendanceByUser(user.id);
    var lessons = Store.lessonsByGrade(user.gradeId);
    var enrolled = Store.enrollmentsByUser(user.id).filter(function (e) {
      return lessons.some(function (l) { return l.id === e.lessonId; });
    });
    var avg = results.length ? Math.round(results.reduce(function (s, r) { return s + r.percent; }, 0) / results.length) : 0;
    var progress = lessons.length ? Math.round(enrolled.length / lessons.length * 100) : 0;

    var resultsRows = results.length ? results.map(function (r) {
      var ex = Store.exam(r.examId);
      return '<tr><td>' + esc(ex ? ex.title : '—') + '</td><td>' + r.score + ' / ' + r.total + '</td><td>' + r.percent + '%</td><td>' + UI.fmtDate(r.finishedAt) + '</td>' +
        '<td>' + (r.percent >= 50 ? '<span class="chip chip-ok">ناجح</span>' : '<span class="chip chip-err">محتاج مراجعة</span>') + '</td></tr>';
    }).join('') : '<tr><td colspan="5" class="empty">مفيش امتحانات مسجلة لحد الآن. <a href="exams.html">ابدأ امتحان</a></td></tr>';

    var hwRows = subs.length ? subs.map(function (s) {
      var h = Store.db().homework.filter(function (x) { return x.id === s.homeworkId; })[0];
      return '<tr><td>' + esc(h ? h.title : '—') + '</td><td>' + UI.fmtDate(s.submittedAt) + '</td><td>' +
        (s.marks != null ? s.marks + ' / ' + (h ? h.marks : '—') : '<span class="chip chip-warn">بانتظار التصحيح</span>') + '</td></tr>';
    }).join('') : '<tr><td colspan="3" class="empty">مفيش واجبات مسلّمة. <a href="homework.html">شوف واجباتك</a></td></tr>';

    var attRows = att.length ? att.map(function (a) {
      return '<tr><td>' + a.date + '</td><td>' + (a.status === 'حاضر' ? '<span class="chip chip-ok">حاضر</span>' : '<span class="chip chip-err">غائب</span>') + '</td></tr>';
    }).join('') : '<tr><td colspan="2" class="empty">مفيش سجل حضور بعد.</td></tr>';

    var lessonList = lessons.slice(0, 8).map(function (l) {
      var done = enrolled.some(function (e) { return e.lessonId === l.id; });
      return '<a class="list-item" href="lesson.html?id=' + l.id + '"><span class="list-num">' + (done ? '✓' : l.order) + '</span>' +
        '<span class="list-body"><b>' + esc(l.title) + '</b><span>' + (done ? 'تم فتح الدرس' : 'لم يُفتح بعد') + '</span></span><span class="list-arrow">←</span></a>';
    }).join('');

    document.getElementById('app').innerHTML = '<div class="page-head"><div class="container">' +
      '<div class="breadcrumb">لوحة الطالب</div><h1>أهلاً ' + esc(user.name) + '</h1>' +
      '<p>' + esc(gradeName(user.gradeId)) + ' · ' + esc((Store.stage(user.stageId) || {}).name || '') + '</p></div></div>' +
      '<div class="page-body"><div class="container">' +
        '<div class="dash-grid">' +
          '<div class="dash-card"><b>' + results.length + '</b><span>امتحانات مسجلة</span></div>' +
          '<div class="dash-card"><b>' + avg + '%</b><span>متوسط الدرجات</span></div>' +
          '<div class="dash-card"><b>' + subs.length + '</b><span>واجبات مسلّمة</span></div>' +
          '<div class="dash-card"><b>' + att.filter(function (a) { return a.status === 'حاضر'; }).length + '</b><span>حضور</span></div>' +
        '</div>' +
        '<div class="card"><div class="between"><h3>نسبة التقدم في صفك</h3><span class="chip">' + enrolled.length + ' من ' + lessons.length + ' دروس</span></div>' +
          '<div class="progress mt-16"><i style="width:' + progress + '%"></i></div><p class="muted mt-8">' + progress + '%</p></div>' +
        '<div class="tabs mt-24"><button class="active" data-tab="res">سجل الامتحانات</button><button data-tab="hw">الواجبات</button><button data-tab="att">الحضور</button><button data-tab="les">الدروس</button></div>' +
        '<div class="tab-panel active" id="tab-res"><div class="table-wrap"><table><thead><tr><th>الامتحان</th><th>الدرجة</th><th>النسبة</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>' + resultsRows + '</tbody></table></div></div>' +
        '<div class="tab-panel" id="tab-hw"><div class="table-wrap"><table><thead><tr><th>الواجب</th><th>تاريخ التسليم</th><th>الدرجة</th></tr></thead><tbody>' + hwRows + '</tbody></table></div></div>' +
        '<div class="tab-panel" id="tab-att"><div class="table-wrap"><table><thead><tr><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>' + attRows + '</tbody></table></div></div>' +
        '<div class="tab-panel" id="tab-les"><div class="list mt-8">' + (lessonList || '<div class="empty">مفيش دروس للصف ده.</div>') + '</div></div>' +
      '</div></div>';

    document.querySelectorAll('.tabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.tabs button').forEach(function (x) { x.classList.remove('active'); });
        document.querySelectorAll('.tab-panel').forEach(function (x) { x.classList.remove('active'); });
        b.classList.add('active');
        document.getElementById('tab-' + b.dataset.tab).classList.add('active');
      });
    });
  }

  /* ---------- دخول / تسجيل ---------- */
  function login() {
    var form = document.getElementById('loginForm');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(form)) return;
      var email = form.email.value, pass = form.password.value;
      var user = Store.login(email, pass);
      var alertBox = document.getElementById('loginAlert');
      if (!user) { alertBox.className = 'alert err show'; alertBox.textContent = 'البريد أو كلمة المرور غير صحيحة. جرّب تاني.'; return; }
      alertBox.className = 'alert ok show';
      alertBox.textContent = 'تم الدخول بنجاح، جاري التحويل...';
      var next = UI.qs('next');
      setTimeout(function () { location.href = next || (user.role === 'admin' ? 'admin.html' : 'dashboard.html'); }, 700);
    });
    var u = Store.currentUser();
    if (u) { location.href = u.role === 'admin' ? 'admin.html' : 'dashboard.html'; }
  }

  function signup() {
    var form = document.getElementById('signupForm');
    var stageSel = form.stageId, gradeSel = form.gradeId;
    function fillGrades() {
      var list = Store.gradesByStage(stageSel.value);
      gradeSel.innerHTML = list.map(function (g) { return '<option value="' + g.id + '">' + esc(g.name) + '</option>'; }).join('');
    }
    stageSel.innerHTML = Store.stages().map(function (s) { return '<option value="' + s.id + '">' + esc(s.name) + '</option>'; }).join('');
    fillGrades();
    stageSel.addEventListener('change', fillGrades);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(form)) return;
      var alertBox = document.getElementById('signupAlert');
      if (Store.findByEmail(form.email.value)) {
        alertBox.className = 'alert err show'; alertBox.textContent = 'البريد ده مسجّل بالفعل. جرّب تسجيل الدخول.'; return;
      }
      var user = Store.addUser({
        role: 'student', name: form.name.value.trim(), email: form.email.value.trim(),
        password: form.password.value, stageId: stageSel.value, gradeId: gradeSel.value
      });
      Store.login(user.email, user.password);
      alertBox.className = 'alert ok show'; alertBox.textContent = 'تم إنشاء الحساب بنجاح، جاري التحويل للوحتك...';
      setTimeout(function () { location.href = 'dashboard.html'; }, 800);
    });
  }

  /* ---------- عن المنصة ---------- */
  function about() {
    document.getElementById('app').innerHTML = '<div class="page-head"><div class="container"><h1>عن حلّها</h1><p>مدرسة رياضيات أونلاين، هدفها إن الطالب يفهم مش يحفظ.</p></div></div>' +
      '<div class="page-body"><div class="container"><div class="grid grid-2">' +
        '<div class="card"><h3>الفكرة</h3><p>الرياضيات مش حفظ قوانين. في حلّها بنبدأ من فكرة بسيطة، وبعدها القاعدة، وبعدها تدريب، وبعدها امتحان صغير يقولك إنت فهمت فعلًا ولا لأ.</p></div>' +
        '<div class="card"><h3>لمين؟</h3><p>من الصف الأول الابتدائي للثالث الإعدادي، بمنهج مصري وشرح بالعامية، مع أمثلة محلولة وتمارين وواجبات.</p></div>' +
        '<div class="card"><h3>إزاي بتشتغل؟</h3><p>الطالب بيعمل حساب، بيختار صفه، بيمشي على الوحدات والدروس، بيسلّم واجباته، وبيمتحن إلكترونيًا وبيشوف نتيجته فورًا.</p></div>' +
        '<div class="card"><h3>للمدرسة</h3><p>لوحة تحكم كاملة: طلاب، مراحل وصفوف، وحدات ودروس، امتحانات وأسئلة ودرجات، واجبات وتصحيح، حضور وتقارير أداء.</p></div>' +
      '</div></div></div>';
  }

  var pages = {
    home: home, grades: gradesPage, grade: gradePage, lesson: lessonPage,
    exams: examsPage, homework: homeworkPage, dashboard: dashboard,
    login: login, signup: signup, about: about
  };

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount();
    var page = document.body.dataset.page;
    if (pages[page]) pages[page]();
  });
})(window);
