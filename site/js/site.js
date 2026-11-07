/* Victra Electric site behaviour. No dependencies. Every feature degrades to plain HTML without JS. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  /* ---------- Footer year ---------- */
  var yr = $('#yr');
  if (yr) yr.textContent = String(Math.max(2026, new Date().getFullYear()));

  /* ---------- Mobile menu ---------- */
  (function () {
    var btn = $('.menubtn'), sheet = $('#sheet');
    if (!btn || !sheet) return;
    var label = btn.querySelector('span'), path = btn.querySelector('path');
    function set(open) {
      sheet.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Close' : 'Menu';
      path.setAttribute('d', open ? 'M5 5l14 14M19 5L5 19' : 'M3 6h18M3 12h18M3 18h18');
      document.body.classList.toggle('menu-open', open);
      if (open) sheet.querySelector('a').focus();
    }
    btn.addEventListener('click', function () { set(sheet.hidden); });
    sheet.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !sheet.hidden) { set(false); btn.focus(); }
    });
    window.matchMedia('(min-width:900px)').addEventListener('change', function (m) { if (m.matches) set(false); });
  })();

  /* ---------- Filters (services + job log) ---------- */
  function filterGroup(toolbar, items, noun) {
    var btns = $$('button', toolbar), count = $('.count', toolbar);
    function apply(val) {
      var shown = 0, total = 0;
      items.forEach(function (el) {
        var cats = (el.getAttribute('data-cat') || '').split(' ');
        var countable = !el.classList.contains('ph-plate');
        var on = val === 'all' || cats.indexOf(val) !== -1;
        el.classList.toggle('is-out', !on);
        if (countable) { total++; if (on) shown++; }
      });
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-val') === val)); });
      if (count) count.textContent = (shown < 10 ? '0' : '') + shown + ' / ' + (total < 10 ? '0' : '') + total + ' ' + noun;
    }
    btns.forEach(function (b) { b.addEventListener('click', function () { apply(b.getAttribute('data-val')); }); });
    apply('all');
    return apply;
  }
  var svcBar = $('[data-filter="svc"]');
  if (svcBar) filterGroup(svcBar, $$('#services .svc-list > .svc'), 'services');


  // Home: recent work slideshow. Advances every 5 s, pauses on hover/focus or a hidden tab; dots jump to a photo. It only cross-fades, so it still runs with reduced motion on.
  // Also used once per group on the Services page; there the caption line under the photo follows the active slide.
  $$('[data-slides]').forEach(function (box) {
    var slides = $$('.slide', box), dotsWrap = $('.dots', box), cap = $('.slides-cap', box), i = 0, t = null;
    if (!slides.length || !dotsWrap) return;
    // A blurred copy of each photo fills the frame behind it, so portrait shots sit centred without empty bars.
    slides.forEach(function (s) { var im = $('img', s), bg = im.cloneNode(); bg.className = 'bg'; bg.alt = ''; bg.setAttribute('aria-hidden', 'true'); s.insertBefore(bg, im); });
    var dots = slides.map(function (s, n) {
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', 'Photo ' + (n + 1) + ' of ' + slides.length);
      b.addEventListener('click', function () { show(n); restart(); });
      dotsWrap.appendChild(b); return b;
    });
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-on', k === i); s.setAttribute('aria-hidden', String(k !== i)); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === i)); });
      if (cap) cap.textContent = slides[i].getAttribute('data-cap') || '';
    }
    function stop() { clearInterval(t); t = null; }
    function restart() { stop(); t = setInterval(function () { show(i + 1); }, 5000); }
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', restart);
    box.addEventListener('focusin', stop); box.addEventListener('focusout', restart);
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else restart(); });
    show(0); restart();
  });

})();
