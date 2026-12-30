/* حلّها | 7ELHA ACADEMY — محرك الامتحانات */
(function (global) {
  'use strict';
  var esc = UI.esc, qs = UI.qs;
  var state = { exam: null, questions: [], answers: {}, startedAt: 0, timer: null, left: 0, submitted: false };

  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }

  function start() {
    var exam = Store.exam(qs('id'));
    var app = document.getElementById('app');
    if (!exam) { app.innerHTML = '<div class="page-body"><div class="container"><div class="alert err show">الامتحان مش موجود. <a href="exams.html">ارجع للامتحانات</a>.</div></div></div>'; return; }
    state.exam = exam;
    state.questions = shuffle(exam.questions).map(function (q) {
      var copy = JSON.parse(JSON.stringify(q));
      if (copy.type === 'mcq' && copy.options) copy.options = shuffle(copy.options);
      return copy;
    });
    state.startedAt = Date.now();
    state.left = exam.durationMin * 60;
    render();
    tick();
    state.timer = setInterval(tick, 1000);
  }

  function tick() {
    if (state.submitted) return;
    var m = Math.floor(state.left / 60), s = state.left % 60;
    var el = document.getElementById('timer');
    if (el) {
      el.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      el.classList.toggle('low', state.left <= 60);
    }
    if (state.left <= 0) { submit(true); return; }
    state.left--;
  }

  function render() {
    var exam = state.exam;
    var user = Store.currentUser();
    var cards = state.questions.map(function (q, i) {
      var body = '';
      if (q.type === 'mcq') {
        body = q.options.map(function (o) {
          return '<label class="opt"><input type="radio" name="q' + i + '" value="' + esc(o) + '" data-q="' + i + '"><span>' + esc(o) + '</span></label>';
        }).join('');
      } else if (q.type === 'tf') {
        body = ['صح', 'خطأ'].map(function (o) {
          return '<label class="opt"><input type="radio" name="q' + i + '" value="' + o + '" data-q="' + i + '"><span>' + o + '</span></label>';
        }).join('');
      } else {
        body = '<div class="field"><input type="text" data-q="' + i + '" placeholder="اكتب إجابتك هنا"></div>';
      }
      return '<div class="q-card" id="q-' + i + '"><div class="q-head"><span class="chip chip-navy">سؤال ' + (i + 1) + '</span>' +
        '<span class="meta">' + (q.type === 'mcq' ? 'اختيار من متعدد' : q.type === 'tf' ? 'صح أو خطأ' : 'إجابة مكتوبة') + ' · ' + q.marks + ' درجة</span></div>' +
        '<p class="q-text">' + esc(q.q) + '</p>' + body + '<div class="q-feedback" id="fb-' + i + '"></div></div>';
    }).join('');

    document.getElementById('app').innerHTML = '<div class="page-head"><div class="container">' +
      '<div class="breadcrumb"><a href="index.html">الرئيسية</a> / <a href="exams.html">الامتحانات</a> / ' + esc(exam.title) + '</div>' +
      '<h1>' + esc(exam.title) + '</h1><p>' + (user ? 'أهلاً ' + esc(user.name) + '، ' : '') + 'الامتحان ' + exam.questions.length + ' أسئلة، والمدة ' + exam.durationMin + ' دقيقة. الإجابات بتتصحح تلقائيًا في الآخر.</p></div></div>' +
      '<div class="page-body"><div class="container exam-shell">' +
        '<div class="exam-bar"><div class="row"><span class="chip chip-warn">المؤقت</span><span class="timer" id="timer">--:--</span></div>' +
          '<div class="meta">الدرجة الكلية: ' + totalMarks() + '</div>' +
          '<button class="btn btn-sm" id="submitBtn">سلّم الامتحان</button></div>' +
        '<div id="questions">' + cards + '</div>' +
        '<div class="row mt-16" style="justify-content:center"><button class="btn" id="submitBtn2">سلّم الامتحان</button></div>' +
      '</div></div>';

    document.getElementById('app').addEventListener('change', function (e) {
      var t = e.target;
      if (t.dataset.q == null) return;
      state.answers[t.dataset.q] = t.value;
    });
    document.getElementById('submitBtn').addEventListener('click', function () { submit(false); });
    document.getElementById('submitBtn2').addEventListener('click', function () { submit(false); });
  }

  function totalMarks() {
    return state.exam.questions.reduce(function (s, q) { return s + Number(q.marks || 0); }, 0);
  }

  function normalize(s) {
    return String(s == null ? '' : s).trim().toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
      .replace(/[\u064B-\u0652]/g, '').replace(/\s+/g, ' ')
      .replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); });
  }

  function submit(auto) {
    if (state.submitted) return;
    if (!auto) {
      var answered = Object.keys(state.answers).length;
      if (answered < state.questions.length && !confirm('فيه ' + (state.questions.length - answered) + ' سؤال من غير إجابة. تسلّم برضو؟')) return;
    }
    state.submitted = true;
    clearInterval(state.timer);

    var score = 0, total = 0, details = [];
    state.questions.forEach(function (q, i) {
      var given = state.answers[i] || '';
      var ok = normalize(given) === normalize(q.answer);
      if (ok) score += Number(q.marks || 0);
      total += Number(q.marks || 0);
      details.push({ i: i, q: q, given: given, ok: ok });
    });
    var percent = total ? Math.round(score / total * 100) : 0;
    var user = Store.currentUser();
    if (user && user.role === 'student') {
      Store.addResult({ userId: user.id, examId: state.exam.id, score: score, total: total, percent: percent, finishedAt: Date.now(), answers: state.answers });
    }
    renderResult(score, total, percent, details);
  }

  function renderResult(score, total, percent, details) {
    var user = Store.currentUser();
    var rows = details.map(function (d) {
      var cls = d.ok ? 'ok' : 'err';
      var given = d.given ? esc(d.given) : 'بدون إجابة';
      return '<div class="q-card"><div class="q-head"><span class="chip ' + (d.ok ? 'chip-ok' : 'chip-err') + '">' + (d.ok ? 'صح' : 'غلط') + '</span>' +
        '<span class="meta">' + d.q.marks + ' درجة</span></div>' +
        '<p class="q-text">' + esc(d.q.q) + '</p>' +
        '<p class="muted">إجابتك: <b>' + given + '</b></p>' +
        '<p class="muted">الإجابة الصحيحة: <b style="color:var(--ok)">' + esc(d.q.answer) + '</b></p></div>';
    }).join('');

    document.getElementById('app').innerHTML = '<div class="page-body"><div class="container exam-shell">' +
      '<div class="result-hero"><div class="score-ring" style="--p:' + percent + '"><b>' + percent + '%</b></div>' +
        '<h2>' + (percent >= 80 ? 'ممتاز! فهمت الدرس' : percent >= 50 ? 'كويس، محتاج مراجعة بسيطة' : 'محتاج ترجع للدرس تاني') + '</h2>' +
        '<p class="muted mt-8">درجتك ' + score + ' من ' + total + '</p>' +
        (user && user.role === 'student' ? '<p class="chip chip-ok mt-16">تم حفظ النتيجة في لوحتك</p>' : '<p class="alert info show mt-16">النتيجة مش محفوظة — سجّل دخولك عشان تتحفظ في سجلك.</p>') +
        '<div class="row mt-16" style="justify-content:center"><a class="btn btn-ghost" href="exams.html">امتحانات تانية</a><a class="btn" href="exam.html?id=' + state.exam.id + '">أعد الامتحان</a></div>' +
      '</div>' +
      '<h2 class="mt-32">مراجعة الإجابات</h2><div class="mt-16">' + rows + '</div>' +
      '</div></div>';
  }

  document.addEventListener('DOMContentLoaded', function () { UI.mount(); start(); });
})(window);
