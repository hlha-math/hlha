/* حلّها | 7ELHA ACADEMY — عناصر الواجهة المشتركة */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function qs(name) {
    return new URLSearchParams(location.search).get(name);
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return d.toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
  }
  function fmtDateTime(ts) {
    if (!ts) return '—';
    var d = new Date(ts);
    return d.toLocaleDateString('ar-EG', { month: 'long', day: 'numeric' }) + ' — ' + d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  }
  function daysLeft(ts) {
    var diff = ts - Date.now();
    var d = Math.ceil(diff / 86400000);
    if (d < 0) return 'انتهى الموعد';
    if (d === 0) return 'آخر يوم';
    if (d === 1) return 'باقي يوم';
    if (d === 2) return 'باقي يومان';
    return 'باقي ' + d + ' أيام';
  }

  function toast(msg, type) {
    var box = document.getElementById('toasts');
    if (!box) { box = document.createElement('div'); box.id = 'toasts'; document.body.appendChild(box); }
    var t = document.createElement('div');
    t.className = 'toast ' + (type || '');
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(function () { t.style.opacity = '0'; t.style.transform = 'translateY(8px)'; }, 2600);
    setTimeout(function () { t.remove(); }, 3100);
  }

  var NAV = [
    { href: 'index.html', label: 'الرئيسية' },
    { href: 'grades.html', label: 'المراحل والصفوف' },
    { href: 'exams.html', label: 'الامتحانات' },
    { href: 'homework.html', label: 'الواجبات' },
    { href: 'about.html', label: 'عن المنصة' }
  ];

  function headerHTML(active) {
    var user = Store.currentUser();
    var links = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.href === active ? ' class="active"' : '') + '>' + n.label + '</a>';
    }).join('');
    var actions;
    if (user) {
      actions = '<a class="btn btn-sky btn-sm" href="' + (user.role === 'admin' ? 'admin.html' : 'dashboard.html') + '">' +
        (user.role === 'admin' ? 'لوحة التحكم' : 'لوحتي') + '</a>' +
        '<button class="btn btn-ghost btn-sm" data-action="logout" style="color:#fff;border-color:rgba(255,255,255,.35)">خروج</button>';
    } else {
      actions = '<a class="btn btn-ghost btn-sm" href="login.html" style="color:#fff;border-color:rgba(255,255,255,.35)">دخول</a>' +
        '<a class="btn btn-sky btn-sm" href="signup.html">سجّل الآن</a>';
    }
    return '' +
      '<header class="site-header"><div class="container header-inner">' +
        '<a class="brand" href="index.html"><span class="brand-mark">√</span><span>حلّها<small>7ELHA ACADEMY</small></span></a>' +
        '<button class="menu-toggle" aria-label="القائمة" data-action="menu">☰</button>' +
        '<nav class="nav" id="mainNav">' + links + '</nav>' +
        '<div class="header-actions">' + actions + '</div>' +
      '</div></header>';
  }

  function footerHTML() {
    return '' +
      '<footer class="site-footer"><div class="container">' +
        '<div class="footer-grid">' +
          '<div><h4>حلّها | 7ELHA ACADEMY</h4><p>منصة رياضيات مصرية: افهم، تدرب، حلّها بنفسك.</p><p>من الصف الأول الابتدائي حتى الثالث الإعدادي.</p></div>' +
          '<div><h4>روابط سريعة</h4><a href="index.html">الرئيسية</a><a href="grades.html">المراحل والصفوف</a><a href="exams.html">الامتحانات</a><a href="homework.html">الواجبات</a></div>' +
          '<div><h4>الحساب</h4><a href="login.html">تسجيل الدخول</a><a href="signup.html">إنشاء حساب</a><a href="dashboard.html">لوحة الطالب</a><a href="admin.html">لوحة التحكم</a></div>' +
          '<div><h4>تواصل معنا</h4><p>بيانات التواصل هتتضاف هنا قريبًا.</p><a href="about.html">عن المنصة</a></div>' +
        '</div>' +
        '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' حلّها — جميع الحقوق محفوظة.</span><span>النسخة التجريبية — البيانات محفوظة على جهازك فقط.</span></div>' +
      '</div></footer>';
  }

  var REAL_URL = 'https://dentora.pythonanywhere.com/hlha/';

  function realVersionBar() {
    return '<div class="real-bar" role="note">' +
      '<div class="container real-bar-inner">' +
        '<span class="real-bar-text">دي نسخة تجريبية للمعاينة. النسخة الكاملة بحسابات حقيقية وقاعدة بيانات على <b dir="ltr">dentora.pythonanywhere.com/hlha</b>.</span>' +
        '<a class="real-bar-btn" href="' + REAL_URL + '" target="_blank" rel="noreferrer">افتح النسخة الكاملة</a>' +
      '</div></div>';
  }

  function mount() {
    var page = document.body.dataset.page;
    if (!document.querySelector('.real-bar')) {
      document.body.insertAdjacentHTML('afterbegin', realVersionBar());
    }
    var active = document.body.dataset.nav || (page + '.html');
    var headerSlot = document.getElementById('site-header');
    if (headerSlot) headerSlot.outerHTML = headerHTML(active);
    var footerSlot = document.getElementById('site-footer');
    if (footerSlot) footerSlot.outerHTML = footerHTML();

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var action = btn.dataset.action;
      if (action === 'menu') { document.getElementById('mainNav').classList.toggle('open'); }
      if (action === 'logout') {
        Store.logout(); toast('تم تسجيل الخروج', 'ok');
        setTimeout(function () { location.href = 'index.html'; }, 500);
      }
    });
  }

  function requireAuth(role) {
    var user = Store.currentUser();
    if (!user) {
      location.href = 'login.html?next=' + encodeURIComponent(location.pathname.split('/').pop() + location.search);
      return null;
    }
    if (role && user.role !== role) {
      toast('الصفحة دي مخصصة لـ' + (role === 'admin' ? 'حساب المدرسة' : 'حساب الطالب'), 'err');
      setTimeout(function () { location.href = user.role === 'admin' ? 'admin.html' : 'dashboard.html'; }, 900);
      return null;
    }
    return user;
  }

  function validate(form) {
    var ok = true;
    form.querySelectorAll('[required]').forEach(function (input) {
      var field = input.closest('.field');
      var valid = input.checkValidity();
      if (input.type === 'email' && input.value) valid = /^[^@\s]+@[^@\s]+\.[a-zA-Z]{2,}$/.test(input.value);
      if (input.type === 'password' && input.value) valid = input.value.length >= 6;
      if (field) field.classList.toggle('invalid', !valid);
      var err = field && field.querySelector('.error');
      if (err && !valid) err.textContent = input.dataset.error || 'من فضلك اكتب قيمة صحيحة هنا.';
      if (!valid) ok = false;
    });
    return ok;
  }

  global.UI = {
    esc: esc, qs: qs, fmtDate: fmtDate, fmtDateTime: fmtDateTime, daysLeft: daysLeft,
    toast: toast, mount: mount, requireAuth: requireAuth, validate: validate
  };
})(window);
