(function () {
  'use strict';
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var root = document.documentElement;

  // theme
  var themeBtn = document.querySelector('.theme');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('pdp-theme', root.dataset.theme); } catch (e) {}
  });

  // studied chapters
  var done = store.get('pdp-done', []);
  function paintDone() {
    document.querySelectorAll('li[data-ch]').forEach(function (li) {
      li.classList.toggle('done', done.indexOf(+li.dataset.ch) > -1);
    });
  }
  paintDone();
  var doneBtn = document.querySelector('.done-btn');
  if (doneBtn) {
    var ch = +doneBtn.dataset.ch;
    var label = doneBtn.textContent;
    var paintBtn = function () {
      var on = done.indexOf(ch) > -1;
      doneBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      doneBtn.textContent = on ? 'خلّصته ✓ (دوس عشان تلغي)' : label;
    };
    paintBtn();
    doneBtn.addEventListener('click', function () {
      var i = done.indexOf(ch);
      if (i > -1) done.splice(i, 1); else done.push(ch);
      store.set('pdp-done', done); paintBtn(); paintDone();
    });
  }

  // home: progress + continue
  var note = document.getElementById('progress-note');
  var start = document.getElementById('start');
  if (note && start && done.length) {
    var next = -1;
    for (var n = 0; n <= 40; n++) { if (done.indexOf(n) === -1) { next = n; break; } }
    note.hidden = false;
    note.textContent = 'ذاكرت ' + done.length + ' من 41 فصل.';
    if (next > -1) {
      var link = document.querySelector('.toc-list li[data-ch="' + next + '"] a');
      if (link) { start.href = link.getAttribute('href'); start.textContent = next === 0 ? 'ابدأ من المقدمة' : 'كمّل من الفصل ' + next; }
    } else { note.textContent = 'خلّصت الـ 41 فصل. راجع بملخص الملخص.'; }
  }

  // checklists
  var checks = store.get('pdp-checks', {});
  document.querySelectorAll('.checks input[data-key]').forEach(function (cb) {
    cb.checked = !!checks[cb.dataset.key];
    cb.addEventListener('change', function () { checks[cb.dataset.key] = cb.checked; store.set('pdp-checks', checks); });
  });

  // reading progress
  var bar = document.querySelector('.progress span');
  if (bar) {
    var tick = false;
    var upd = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, window.scrollY / h * 100) : 0) + '%';
      tick = false;
    };
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  // on-page nav highlight
  var links = Array.prototype.slice.call(document.querySelectorAll('.onpage a'));
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[decodeURIComponent(a.getAttribute('href').slice(1))] = a; });
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          map[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-15% 0px -75% 0px' });
    Object.keys(map).forEach(function (id) { var el = document.getElementById(id); if (el) obs.observe(el); });
  }

  // chapters drawer (mobile)
  var side = document.getElementById('side');
  var tog = document.querySelector('.side-toggle');
  if (side && tog) {
    var setOpen = function (o) { side.classList.toggle('open', o); tog.setAttribute('aria-expanded', o ? 'true' : 'false'); tog.textContent = o ? 'اقفل' : 'الفصول'; };
    tog.addEventListener('click', function () { setOpen(!side.classList.contains('open')); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', function (e) { if (side.classList.contains('open') && !side.contains(e.target) && e.target !== tog) setOpen(false); });
    var cur = side.querySelector('[aria-current="page"]');
    if (cur) side.scrollTop = Math.max(0, cur.offsetTop - side.clientHeight / 2);
  }

  // table filter
  var f = document.getElementById('filter');
  if (f) {
    var rows = Array.prototype.slice.call(document.querySelectorAll('table.filterable tbody tr'));
    var count = document.getElementById('count');
    var run = function () {
      var q = f.value.trim().toLowerCase(), shown = 0;
      rows.forEach(function (r) { var ok = !q || r.dataset.q.indexOf(q) > -1; r.hidden = !ok; if (ok) shown++; });
      count.textContent = q ? (shown ? shown + ' نتيجة' : 'مفيش نتايج. جرّب كلمة تانية بالعربي أو بالإنجليزي.') : rows.length + ' في المجموع';
    };
    f.addEventListener('input', run); run();
  }
})();
