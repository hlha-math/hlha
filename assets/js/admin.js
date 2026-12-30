/* حلّها | 7ELHA ACADEMY — لوحة تحكم المدرسة */
(function (global) {
  'use strict';
  var esc = UI.esc;
  var tab = 'overview';
  var draft = { questions: [] };

  function gName(id) { var g = Store.grade(id); return g ? g.name : '—'; }
  function uName(id) { var u = Store.user(id); return u ? u.name : '—'; }

  function counts() {
    var db = Store.db();
    return {
      students: Store.students().length, grades: db.grades.length, units: db.units.length,
      lessons: db.lessons.length, exams: db.exams.length, homework: db.homework.length,
      submissions: db.submissions.length, pending: db.submissions.filter(function (s) { return s.marks == null; }).length
    };
  }

  function overview() {
    var c = counts();
    var recent = Store.results().slice(-5).reverse().map(function (r) {
      var ex = Store.exam(r.examId);
      return '<tr><td>' + esc(uName(r.userId)) + '</td><td>' + esc(ex ? ex.title : '—') + '</td><td>' + r.score + '/' + r.total + '</td><td>' + r.percent + '%</td><td>' + UI.fmtDate(r.finishedAt) + '</td></tr>';
    }).join('') || '<tr><td colspan="5" class="empty">مفيش نتائج بعد.</td></tr>';
    return '<div class="dash-grid">' +
      '<div class="dash-card"><b>' + c.students + '</b><span>طالب</span></div>' +
      '<div class="dash-card"><b>' + c.lessons + '</b><span>درس</span></div>' +
      '<div class="dash-card"><b>' + c.exams + '</b><span>امتحان</span></div>' +
      '<div class="dash-card"><b>' + c.pending + '</b><span>واجب بانتظار التصحيح</span></div></div>' +
      '<h3 class="mt-16">آخر نتائج الطلاب</h3><div class="table-wrap mt-8"><table><thead><tr><th>الطالب</th><th>الامتحان</th><th>الدرجة</th><th>النسبة</th><th>التاريخ</th></tr></thead><tbody>' + recent + '</tbody></table></div>';
  }

  function students() {
    var rows = Store.students().map(function (s) {
      return '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.email) + '</td><td>' + esc(gName(s.gradeId)) + '</td><td>' + UI.fmtDate(s.createdAt) + '</td>' +
        '<td><button class="btn btn-sm btn-danger" data-act="del-student" data-id="' + s.id + '">حذف</button></td></tr>';
    }).join('') || '<tr><td colspan="5" class="empty">مفيش طلاب بعد.</td></tr>';
    return '<div class="grid grid-2"><div><h3>إضافة طالب</h3><form id="addStudent" class="mt-8">' +
      '<div class="form-row"><div class="field"><label>الاسم</label><input name="name" required data-error="اكتب اسم الطالب"></div>' +
      '<div class="field"><label>البريد الإلكتروني</label><input name="email" type="email" required data-error="اكتب بريد صحيح"></div></div>' +
      '<div class="form-row"><div class="field"><label>كلمة المرور</label><input name="password" type="password" required minlength="6" data-error="كلمة المرور 6 حروف على الأقل"></div>' +
      '<div class="field"><label>الصف</label><select name="gradeId">' + Store.grades().map(function (g) { return '<option value="' + g.id + '">' + esc(g.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<button class="btn" type="submit">أضف الطالب</button></form></div>' +
      '<div><h3>الطلاب المسجلون</h3><div class="table-wrap mt-8"><table><thead><tr><th>الاسم</th><th>البريد</th><th>الصف</th><th>تاريخ التسجيل</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div></div></div>';
  }

  function curriculum() {
    var gid = draft.gradeId || Store.grades()[0].id;
    draft.gradeId = gid;
    var units = Store.unitsByGrade(gid);
    var unitBlocks = units.map(function (u) {
      var lessons = Store.lessonsByUnit(u.id).map(function (l) {
        return '<tr><td>' + l.order + '</td><td>' + esc(l.title) + '</td><td><a href="' + esc(l.videoUrl) + '" target="_blank" rel="noreferrer">فيديو</a></td><td>' + (l.pdfs && l.pdfs.length ? l.pdfs.length + ' ملف' : '—') + '</td>' +
          '<td><button class="btn btn-sm btn-danger" data-act="del-lesson" data-id="' + l.id + '">حذف</button></td></tr>';
      }).join('') || '<tr><td colspan="5" class="empty">مفيش دروس في الوحدة دي.</td></tr>';
      return '<div class="card mt-16"><div class="between"><h4>' + esc(u.title) + '</h4>' +
        '<button class="btn btn-sm btn-ghost" data-act="del-unit" data-id="' + u.id + '">حذف الوحدة</button></div>' +
        '<div class="table-wrap mt-8"><table><thead><tr><th>#</th><th>الدرس</th><th>الفيديو</th><th>ملفات</th><th></th></tr></thead><tbody>' + lessons + '</tbody></table></div></div>';
    }).join('') || '<div class="empty mt-16">مفيش وحدات للصف ده.</div>';

    return '<div class="between"><h3>منهج ' + esc(gName(gid)) + '</h3>' +
      '<select id="gradePick">' + Store.grades().map(function (g) { return '<option value="' + g.id + '"' + (g.id === gid ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="grid grid-2 mt-16"><form id="addUnit"><h4>إضافة وحدة</h4>' +
        '<div class="field mt-8"><label>عنوان الوحدة</label><input name="title" required data-error="اكتب عنوان الوحدة" placeholder="الوحدة 3: الجبر"></div>' +
        '<button class="btn btn-sm" type="submit">أضف الوحدة</button></form>' +
      '<form id="addLesson"><h4>إضافة درس</h4>' +
        '<div class="field mt-8"><label>عنوان الدرس</label><input name="title" required data-error="اكتب عنوان الدرس"></div>' +
        '<div class="field"><label>الوحدة</label><select name="unitId">' + units.map(function (u) { return '<option value="' + u.id + '">' + esc(u.title) + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label>رابط الفيديو (يوتيوب)</label><input name="videoUrl" placeholder="https://youtube.com/..."></div>' +
        '<div class="field"><label>عنوان ملف PDF (اختياري)</label><input name="pdfTitle"></div>' +
        '<div class="field"><label>رابط ملف PDF</label><input name="pdfUrl" placeholder="https://.../file.pdf"></div>' +
        '<button class="btn btn-sm" type="submit">أضف الدرس</button></form></div>' + unitBlocks;
  }

  function exams() {
    var list = Store.exams().map(function (e) {
      return '<tr><td>' + esc(e.title) + '</td><td>' + esc(gName(e.gradeId)) + '</td><td>' + e.questions.length + '</td><td>' + e.durationMin + ' د</td>' +
        '<td>' + (e.published ? '<span class="chip chip-ok">منشور</span>' : '<span class="chip chip-err">مسودة</span>') + '</td>' +
        '<td><button class="btn btn-sm btn-ghost" data-act="toggle-exam" data-id="' + e.id + '">' + (e.published ? 'إخفاء' : 'نشر') + '</button> ' +
        '<button class="btn btn-sm btn-danger" data-act="del-exam" data-id="' + e.id + '">حذف</button></td></tr>';
    }).join('') || '<tr><td colspan="6" class="empty">مفيش امتحانات.</td></tr>';

    var qRows = draft.questions.map(function (q, i) {
      return '<tr><td>' + (i + 1) + '</td><td>' + esc(q.q.slice(0, 40)) + '</td><td>' + q.type + '</td><td>' + q.marks + '</td>' +
        '<td><button class="btn btn-sm btn-danger" type="button" data-act="del-q" data-i="' + i + '">حذف</button></td></tr>';
    }).join('') || '<tr><td colspan="5" class="empty">مفيش أسئلة مضافة.</td></tr>';

    return '<h3>الامتحانات</h3><div class="table-wrap mt-8"><table><thead><tr><th>العنوان</th><th>الصف</th><th>أسئلة</th><th>المدة</th><th>الحالة</th><th></th></tr></thead><tbody>' + list + '</tbody></table></div>' +
      '<div class="card mt-24"><h4>إنشاء امتحان جديد</h4><form id="examForm" class="mt-8">' +
        '<div class="form-row"><div class="field"><label>عنوان الامتحان</label><input name="title" required data-error="اكتب عنوان الامتحان"></div>' +
        '<div class="field"><label>الصف</label><select name="gradeId">' + Store.grades().map(function (g) { return '<option value="' + g.id + '">' + esc(g.name) + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="field"><label>مدة الامتحان (دقايق)</label><input name="durationMin" type="number" min="1" max="120" value="10" required></div>' +
        '<h4 class="mt-16">الأسئلة</h4><div class="table-wrap mt-8"><table><thead><tr><th>#</th><th>السؤال</th><th>النوع</th><th>درجة</th><th></th></tr></thead><tbody id="qRows">' + qRows + '</tbody></table></div>' +
        '<div class="form-row mt-16"><div class="field"><label>نوع السؤال</label><select id="qType"><option value="mcq">اختيار من متعدد</option><option value="tf">صح / خطأ</option><option value="text">إجابة مكتوبة</option></select></div>' +
        '<div class="field"><label>درجة السؤال</label><input id="qMarks" type="number" min="1" max="20" value="2"></div></div>' +
        '<div class="field"><label>نص السؤال</label><input id="qText" placeholder="اكتب السؤال"></div>' +
        '<div class="field" id="optWrap"><label>الاختيارات (افصل بينهم بفاصلة)</label><input id="qOptions" placeholder="5 سم, 6 سم, 7 سم, 12 سم"></div>' +
        '<div class="field"><label>الإجابة الصحيحة</label><input id="qAnswer" placeholder="لازم تكون واحدة من الاختيارات أو صح/خطأ"></div>' +
        '<div class="row"><button class="btn btn-sm btn-ghost" type="button" id="addQ">أضف السؤال للامتحان</button>' +
        '<button class="btn" type="submit">حفظ الامتحان</button></div></form></div>';
  }

  function homework() {
    var list = Store.homework().map(function (h) {
      return '<tr><td>' + esc(h.title) + '</td><td>' + esc(gName(h.gradeId)) + '</td><td>' + UI.fmtDate(h.dueAt) + '</td><td>' + h.marks + '</td>' +
        '<td><button class="btn btn-sm btn-danger" data-act="del-hw" data-id="' + h.id + '">حذف</button></td></tr>';
    }).join('') || '<tr><td colspan="5" class="empty">مفيش واجبات.</td></tr>';

    var subs = Store.submissions().map(function (s) {
      var h = Store.homework().filter(function (x) { return x.id === s.homeworkId; })[0];
      var graded = s.marks != null;
      return '<tr><td>' + esc(uName(s.userId)) + '</td><td>' + esc(h ? h.title : '—') + '</td><td>' + UI.fmtDate(s.submittedAt) + '</td>' +
        '<td style="max-width:280px">' + esc(s.text) + '</td>' +
        '<td>' + (graded ? '<span class="chip chip-ok">' + s.marks + '/' + (h ? h.marks : '') + '</span>' : '<span class="chip chip-warn">بانتظار التصحيح</span>') + '</td>' +
        '<td><form class="row" data-grade="' + s.id + '"><input type="number" min="0" max="' + (h ? h.marks : 10) + '" placeholder="درجة" style="width:80px;padding:6px;border:1px solid var(--line);border-radius:8px" required>' +
        '<input placeholder="تعليق" style="width:140px;padding:6px;border:1px solid var(--line);border-radius:8px">' +
        '<button class="btn btn-sm" type="submit">حفظ</button></form></td></tr>';
    }).join('') || '<tr><td colspan="6" class="empty">مفيش تسليمات.</td></tr>';

    return '<h3>إضافة واجب</h3><form id="addHw" class="card mt-8">' +
      '<div class="form-row"><div class="field"><label>عنوان الواجب</label><input name="title" required data-error="اكتب عنوان الواجب"></div>' +
      '<div class="field"><label>الصف</label><select name="gradeId">' + Store.grades().map(function (g) { return '<option value="' + g.id + '">' + esc(g.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="field"><label>الوصف</label><textarea name="desc" required data-error="اكتب وصف الواجب"></textarea></div>' +
      '<div class="form-row"><div class="field"><label>آخر موعد للتسليم</label><input name="dueAt" type="date" required></div>' +
      '<div class="field"><label>الدرجة</label><input name="marks" type="number" min="1" max="50" value="10" required></div></div>' +
      '<button class="btn" type="submit">أضف الواجب</button></form>' +
      '<h3 class="mt-24">الواجبات</h3><div class="table-wrap mt-8"><table><thead><tr><th>الواجب</th><th>الصف</th><th>التسليم</th><th>الدرجة</th><th></th></tr></thead><tbody>' + list + '</tbody></table></div>' +
      '<h3 class="mt-24">تسليمات الطلاب</h3><div class="table-wrap mt-8"><table><thead><tr><th>الطالب</th><th>الواجب</th><th>التاريخ</th><th>الإجابة</th><th>الحالة</th><th>تصحيح</th></tr></thead><tbody>' + subs + '</tbody></table></div>';
  }

  function attendance() {
    var date = draft.attDate || Store.isoDay(Date.now());
    draft.attDate = date;
    var rows = Store.students().map(function (s) {
      var rec = Store.attendance().filter(function (a) { return a.userId === s.id && a.date === date; })[0];
      var status = rec ? rec.status : '—';
      return '<tr><td>' + esc(s.name) + '</td><td>' + esc(gName(s.gradeId)) + '</td><td>' + status + '</td>' +
        '<td><button class="btn btn-sm btn-ok" data-act="att" data-id="' + s.id + '" data-status="حاضر">حاضر</button> ' +
        '<button class="btn btn-sm btn-danger" data-act="att" data-id="' + s.id + '" data-status="غائب">غائب</button></td></tr>';
    }).join('');
    return '<div class="between"><h3>الحضور والغياب</h3><input type="date" id="attDate" value="' + date + '"></div>' +
      '<div class="table-wrap mt-16"><table><thead><tr><th>الطالب</th><th>الصف</th><th>الحالة</th><th>تسجيل</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  function reports() {
    var rows = Store.students().map(function (s) {
      var res = Store.resultsByUser(s.id);
      var avg = res.length ? Math.round(res.reduce(function (a, r) { return a + r.percent; }, 0) / res.length) : 0;
      var subs = Store.submissionsByUser(s.id);
      var att = Store.attendanceByUser(s.id);
      var present = att.filter(function (a) { return a.status === 'حاضر'; }).length;
      var rate = att.length ? Math.round(present / att.length * 100) : 0;
      var lessons = Store.lessonsByGrade(s.gradeId).length;
      var done = Store.enrollmentsByUser(s.id).length;
      return '<tr><td>' + esc(s.name) + '</td><td>' + esc(gName(s.gradeId)) + '</td><td>' + res.length + '</td><td>' + avg + '%</td>' +
        '<td>' + subs.length + '</td><td>' + rate + '%</td><td>' + (lessons ? Math.round(done / lessons * 100) : 0) + '%</td></tr>';
    }).join('') || '<tr><td colspan="7" class="empty">مفيش طلاب.</td></tr>';
    return '<h3>تقارير أداء الطلاب</h3><div class="table-wrap mt-8"><table><thead><tr><th>الطالب</th><th>الصف</th><th>امتحانات</th><th>المتوسط</th><th>واجبات</th><th>حضور</th><th>تقدم الدروس</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }

  var tabs = {
    overview: overview, students: students, curriculum: curriculum,
    exams: exams, homework: homework, attendance: attendance, reports: reports
  };
  var labels = {
    overview: 'نظرة عامة', students: 'الطلاب', curriculum: 'المنهج والدروس',
    exams: 'الامتحانات', homework: 'الواجبات', attendance: 'الحضور', reports: 'التقارير'
  };

  function render() {
    document.getElementById('adminBody').innerHTML = tabs[tab]();
    document.querySelectorAll('.tabs button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    bind();
  }

  function bind() {
    var body = document.getElementById('adminBody');

    var pick = document.getElementById('gradePick');
    if (pick) pick.addEventListener('change', function () { draft.gradeId = pick.value; render(); });

    var attDate = document.getElementById('attDate');
    if (attDate) attDate.addEventListener('change', function () { draft.attDate = attDate.value; render(); });

    var addStudent = document.getElementById('addStudent');
    if (addStudent) addStudent.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(addStudent)) return;
      if (Store.findByEmail(addStudent.email.value)) { UI.toast('البريد مسجّل بالفعل', 'err'); return; }
      var gid = addStudent.gradeId.value;
      var g = Store.grade(gid);
      Store.addUser({ role: 'student', name: addStudent.name.value.trim(), email: addStudent.email.value.trim(), password: addStudent.password.value, stageId: g ? g.stageId : '', gradeId: gid });
      UI.toast('تم إضافة الطالب', 'ok'); render();
    });

    var addUnit = document.getElementById('addUnit');
    if (addUnit) addUnit.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(addUnit)) return;
      Store.addUnit({ gradeId: draft.gradeId, title: addUnit.title.value.trim(), order: Store.unitsByGrade(draft.gradeId).length + 1 });
      UI.toast('تم إضافة الوحدة', 'ok'); render();
    });

    var addLesson = document.getElementById('addLesson');
    if (addLesson) addLesson.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(addLesson)) return;
      var unitId = addLesson.unitId.value;
      if (!unitId) { UI.toast('أضف وحدة الأول', 'err'); return; }
      var pdfs = [];
      if (addLesson.pdfTitle.value && addLesson.pdfUrl.value) pdfs.push({ title: addLesson.pdfTitle.value.trim(), url: addLesson.pdfUrl.value.trim() });
      Store.addLesson({
        gradeId: draft.gradeId, unitId: unitId, title: addLesson.title.value.trim(),
        order: Store.lessonsByUnit(unitId).length + 1, summary: 'درس جديد — عدّل الشرح من لوحة التحكم.',
        goals: [], examples: [], exercises: [],
        videoUrl: addLesson.videoUrl.value.trim() || ('https://www.youtube.com/results?search_query=' + encodeURIComponent(addLesson.title.value.trim())),
        pdfs: pdfs
      });
      UI.toast('تم إضافة الدرس', 'ok'); render();
    });

    var addQ = document.getElementById('addQ');
    if (addQ) addQ.addEventListener('click', function () {
      var type = document.getElementById('qType').value;
      var text = document.getElementById('qText').value.trim();
      var marks = Number(document.getElementById('qMarks').value) || 1;
      var answer = document.getElementById('qAnswer').value.trim();
      var opts = document.getElementById('qOptions').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      if (!text || !answer) { UI.toast('اكتب نص السؤال والإجابة', 'err'); return; }
      if (type === 'mcq' && opts.length < 2) { UI.toast('لازم اختيارين على الأقل', 'err'); return; }
      if (type === 'mcq' && opts.indexOf(answer) === -1) { UI.toast('الإجابة لازم تكون من الاختيارات', 'err'); return; }
      if (type === 'tf' && ['صح', 'خطأ'].indexOf(answer) === -1) { UI.toast('الإجابة تكون صح أو خطأ', 'err'); return; }
      draft.questions.push({ id: 'q' + (draft.questions.length + 1), type: type, q: text, options: type === 'mcq' ? opts : undefined, answer: answer, marks: marks });
      render();
    });

    var examForm = document.getElementById('examForm');
    if (examForm) examForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(examForm)) return;
      if (!draft.questions.length) { UI.toast('أضف سؤال واحد على الأقل', 'err'); return; }
      Store.saveExam({
        gradeId: examForm.gradeId.value, title: examForm.title.value.trim(),
        durationMin: Number(examForm.durationMin.value) || 10, published: true,
        questions: draft.questions.slice()
      });
      draft.questions = [];
      UI.toast('تم حفظ الامتحان', 'ok'); render();
    });

    var addHw = document.getElementById('addHw');
    if (addHw) addHw.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!UI.validate(addHw)) return;
      Store.addHomework({
        gradeId: addHw.gradeId.value, title: addHw.title.value.trim(), desc: addHw.desc.value.trim(),
        dueAt: new Date(addHw.dueAt.value).getTime(), marks: Number(addHw.marks.value) || 10
      });
      UI.toast('تم إضافة الواجب', 'ok'); render();
    });

    body.querySelectorAll('form[data-grade]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var marks = f.querySelector('input[type=number]').value;
        var fb = f.querySelectorAll('input')[1].value;
        Store.gradeSubmission(f.dataset.grade, Number(marks), fb);
        UI.toast('تم حفظ الدرجة', 'ok'); render();
      });
    });

    body.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-act]');
      if (!btn) return;
      var act = btn.dataset.act, id = btn.dataset.id;
      if (act === 'del-student') { if (confirm('تأكيد حذف الطالب؟')) { Store.deleteUser(id); UI.toast('تم الحذف', 'ok'); render(); } }
      if (act === 'del-lesson') { if (confirm('تأكيد حذف الدرس؟')) { Store.deleteLesson(id); UI.toast('تم الحذف', 'ok'); render(); } }
      if (act === 'del-unit') { if (confirm('حذف الوحدة بكل دروسها؟')) { Store.deleteUnit(id); UI.toast('تم الحذف', 'ok'); render(); } }
      if (act === 'del-exam') { if (confirm('تأكيد حذف الامتحان؟')) { Store.deleteExam(id); UI.toast('تم الحذف', 'ok'); render(); } }
      if (act === 'toggle-exam') { var ex = Store.exam(id); ex.published = !ex.published; Store.saveExam(ex); render(); }
      if (act === 'del-hw') { if (confirm('تأكيد حذف الواجب؟')) { Store.deleteHomework(id); UI.toast('تم الحذف', 'ok'); render(); } }
      if (act === 'del-q') { draft.questions.splice(Number(btn.dataset.i), 1); render(); }
      if (act === 'att') { Store.markAttendance(id, draft.attDate, btn.dataset.status); UI.toast('تم التسجيل', 'ok'); render(); }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    UI.mount();
    var user = UI.requireAuth('admin');
    if (!user) return;
    document.getElementById('adminName').textContent = user.name;
    document.querySelectorAll('.tabs button').forEach(function (b) {
      b.addEventListener('click', function () { tab = b.dataset.tab; render(); });
    });
    render();
  });
})(window);
