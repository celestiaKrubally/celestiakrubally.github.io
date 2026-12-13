/* ---------- Writing lists (from posts.js) ---------- */
(function () {
  var P = window.POSTS || [];
  document.querySelectorAll('[data-posts]').forEach(function (ul) {
    var lim = +ul.getAttribute('data-posts') || P.length;
    if (!P.length) { ul.outerHTML = '<p class="empty">First post coming soon.</p>'; return; }
    ul.innerHTML = P.slice(0, lim).map(function (p) {
      return '<li><a href="' + p.url + '"><span class="d">' + p.date + '</span><span><span class="t">' + p.title + '</span>' +
        (p.summary ? '<span class="s">' + p.summary + '</span>' : '') + '</span></a></li>';
    }).join('');
  });
})();

/* ---------- Light / dark toggle ---------- */
(function () {
  var root = document.documentElement, btn = document.getElementById('toggle');
  if (!btn) return;
  function label() {
    btn.setAttribute('aria-label', root.getAttribute('data-theme') === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  label();
  btn.addEventListener('click', function () {
    var n = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', n);
    try { localStorage.setItem('theme', n); } catch (e) {}
    label();
  });
})();

/* ---------- High five counter ---------- */
(function () {
  var hf = document.getElementById('hf');
  if (!hf) return;
  var NS = 'celestiakrubally-site', KEY = 'highfives', API = 'https://abacus.jasoncameron.dev/';
  var START = 50; // display offset; set to 0 for the raw count
  var b = hf.querySelector('button'), n = hf.querySelector('.n'), m = hf.querySelector('.msg');

  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function show(v) { n.textContent = (+v || 0) + START; }
  function done() {
    b.disabled = true;
    b.querySelector('span').textContent = 'high fived';
    m.textContent = "you're in the count";
  }

  fetch(API + 'get/' + NS + '/' + KEY)
    .then(function (r) { return r.ok ? r.json() : { value: 0 }; })
    .then(function (d) { show(d.value || 0); })
    .catch(function () { show(get('hf-local') || 0); });

  if (get('hf-done')) done();

  b.addEventListener('click', function () {
    b.classList.add('pop');
    set('hf-done', '1');
    done();
    fetch(API + 'hit/' + NS + '/' + KEY)
      .then(function (r) { return r.json(); })
      .then(function (d) { show(d.value); })
      .catch(function () {
        var v = (+get('hf-local') || 0) + 1;
        set('hf-local', v);
        show(v);
      });
  });
})();
