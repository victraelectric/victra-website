/* Victra Electric site behaviour. No dependencies. Every feature degrades to plain HTML without JS. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ICON_ARROWS = '<svg viewBox="0 0 24 24" fill="none" stroke="#2aa7d8" stroke-width="2.5" stroke-linecap="square"><path d="M9 6l-5 6 5 6M15 6l5 6-5 6"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Toast ---------- */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.hidden = true; }, 2600);
  }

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

  /* ---------- Scroll-spy: mark the nav link for the section in view ---------- */
  (function () {
    var links = $$('.nav a, .sheet nav a');
    var ids = ['services', 'work', 'about', 'licence', 'contact'];
    var secs = ids.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!('IntersectionObserver' in window) || !secs.length) return;
    var visible = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { visible[en.target.id] = en.isIntersecting; });
      // later ids win, so #licence (inside #about) takes over once it reaches the band
      var current = null;
      ids.forEach(function (id) { if (visible[id]) current = id; });
      links.forEach(function (a) {
        if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  })();

  /* ---------- Filters (services + job log) ---------- */
  function filterGroup(toolbar, items, noun) {
    var btns = $$('button', toolbar), count = $('.count', toolbar);
    function apply(val) {
      var shown = 0, total = 0;
      items.forEach(function (el) {
        var cats = (el.getAttribute('data-cat') || '').split(' ');
        var countable = !el.classList.contains('keyplate') && !el.classList.contains('ph-plate');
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
  var svcBar = $('[data-filter="svc"]'), logBar = $('[data-filter="log"]');
  if (svcBar) filterGroup(svcBar, $$('#svc-list > .svc'), 'services');
  if (logBar) filterGroup(logBar, $$('#log > *'), 'photos');

  /* ---------- Before / after ---------- */
  var JOBS = {
    exterior: {
      tab: 'tab-exterior', view: 'slider', land: false,
      before: { src: 'img/ba-exterior-before-1600.jpg', date: '2026‑10‑02', alt: 'Before: the same corner of the house with old cables stapled along the wall and no mast or meter base.' },
      after: { src: 'img/ba-exterior-after-1600.jpg', date: '2026‑10‑05', alt: 'After: a new service mast in metal conduit runs down the wall to a new meter base with the meter installed.' },
      range: '2–5 OCT 2026',
      notes: [
        ['2026‑10‑02', 'Before. No mast; old cables run along the stucco.'],
        ['2026‑10‑05', 'New meter base mounted and wired before the meter goes in.'],
        ['2026‑10‑05', 'New mast in metal conduit, strapped to the corner. Meter in.']
      ],
      spec: [['Job', 'Service upgrade'], ['Scope', 'Mast · meter base · meter']]
    },
    panel: {
      tab: 'tab-panel', view: 'split', land: false,
      before: { src: 'img/ba-panel-before-1600.jpg', date: '2026‑10‑05', alt: 'Before: an old panel with the cover off, mixed breakers and old cloth-insulated conductors crowding the bottom of the box.' },
      after: { src: 'img/ba-panel-after-1600.jpg', date: '2026‑10‑05', alt: 'After: a new panel set into the wall with the cover off, breakers installed and conductors neatly routed in.' },
      range: '5 OCT 2026',
      notes: [
        ['08:41', 'Before. Old panel, mixed breakers, conductors crowding the bottom of the box.'],
        ['11:34', 'New panel in. Service conductors dressed to the main, ground run to the lug.'],
        ['13:19', 'Breakers in, every conductor routed and landed. Cover off for the last check.']
      ],
      spec: [['Job', 'Panel replacement'], ['Scope', 'Panel · breakers · directory'], ['Time', 'One day']]
    },
    commercial: {
      tab: 'tab-commercial', view: 'split', land: true,
      before: { src: 'img/ba-commercial-before-1600.jpg', date: '2026‑04‑15', alt: 'Before: a commercial service room with older fused disconnects, meters and a rusted panel on a plywood backboard.' },
      after: { src: 'img/ba-commercial-after-1600.jpg', date: '2026‑04‑22', alt: 'After: the same service room with a new panel set into the wall on the left and a new disconnect added beside the existing gear.' },
      range: '15–22 APR 2026',
      notes: [
        ['2026‑04‑15', 'Before. Meters, fused disconnects and an old panel, with no room for more.'],
        ['2026‑04‑22', 'Wall opened on the left. New panel set in, wired and tagged.'],
        ['2026‑04‑22', 'New disconnect for the new panel beside the existing gear, which stays in service.']
      ],
      spec: [['Job', 'Light commercial service'], ['Scope', 'Panel · disconnect · labelling']]
    }
  };

  (function () {
    var stage = $('#ba-stage'), notes = $('#ba-notes'), panel = $('#ba-panel');
    var tabs = $$('#ba-jobs [role=tab]'), viewBtns = $$('#ba-view button');
    if (!stage || !notes || !tabs.length) return;
    var state = { job: 'exterior', view: 'slider', pos: 50 };

    function sliderHTML(j) {
      return '<div class="compare' + (j.land ? ' land' : '') + '" id="compare" style="--pos:' + state.pos + '%">' +
        '<img class="after" src="' + j.after.src + '" alt="' + esc(j.after.alt) + '">' +
        '<img class="before" src="' + j.before.src + '" alt="' + esc(j.before.alt) + '">' +
        '<span class="divider" aria-hidden="true"></span>' +
        '<span class="knob" aria-hidden="true">' + ICON_ARROWS + '</span>' +
        '<span class="lab l" aria-hidden="true">BEFORE<span class="d"> · ' + j.before.date + '</span></span>' +
        '<span class="lab r" aria-hidden="true">AFTER<span class="d"> · ' + j.after.date + '</span></span>' +
        '<label class="sr-only" for="ba-range">Compare before and after. Lower values show more of the before photo.</label>' +
        '<input id="ba-range" type="range" min="0" max="100" step="1" value="' + state.pos + '">' +
        '</div><p class="ba-hint">Left: before. Right: after.</p>';
    }
    function splitHTML(j) {
      return '<div class="split' + (j.land ? ' land' : '') + '">' +
        '<figure><img src="' + j.before.src + '" alt="' + esc(j.before.alt) + '"><figcaption class="lab">BEFORE · ' + j.before.date + '</figcaption></figure>' +
        '<figure><img src="' + j.after.src + '" alt="' + esc(j.after.alt) + '"><figcaption class="lab">AFTER · ' + j.after.date + '</figcaption></figure>' +
        '</div>';
    }
    function notesHTML(j) {
      return '<div class="plate-head"><h3>Job notes</h3><span class="cls">' + j.range + '</span></div><ol>' +
        j.notes.map(function (n) { return '<li><span><span class="when">' + n[0] + '</span>' + esc(n[1]) + '</span></li>'; }).join('') +
        '</ol><dl class="spec">' +
        j.spec.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + esc(s[1]).replace(/ · /g, ' <span class="arrow">·</span> ') + '</dd></div>'; }).join('') +
        '</dl>';
    }
    function wireSlider() {
      var box = $('#compare'), r = $('#ba-range');
      if (!box || !r) return;
      function set() {
        state.pos = +r.value;
        box.style.setProperty('--pos', r.value + '%');
        r.setAttribute('aria-valuetext', r.value + '% before photo shown');
      }
      r.addEventListener('input', set);
      set();
    }
    function render(animate) {
      var j = JOBS[state.job];
      stage.innerHTML = state.view === 'slider' ? sliderHTML(j) : splitHTML(j);
      notes.innerHTML = notesHTML(j);
      if (state.view === 'slider') wireSlider();
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-job') === state.job;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute('aria-labelledby', j.tab);
      viewBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === state.view)); });
      if (animate && !reduceMotion) {
        stage.classList.remove('swap'); void stage.offsetWidth; stage.classList.add('swap');
      }
    }
    function pickJob(key, focus) {
      state.job = key; state.view = JOBS[key].view; state.pos = 50;
      render(true);
      if (focus) $('#' + JOBS[key].tab).focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pickJob(t.getAttribute('data-job')); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); pickJob(tabs[n].getAttribute('data-job'), true); }
      });
    });
    viewBtns.forEach(function (b) {
      b.addEventListener('click', function () { state.view = b.getAttribute('data-view'); render(true); });
    });
    render(false);
  })();

  /* ---------- Lightbox (job log) ---------- */
  (function () {
    var dlg = $('#lightbox');
    if (!dlg || typeof dlg.showModal !== 'function') {
      // No <dialog> support: open the full-size file instead.
      $$('#log .ph').forEach(function (b) { b.addEventListener('click', function () { location.href = b.getAttribute('data-full'); }); });
      return;
    }
    var img = $('#lb-img'), cap = $('#lb-cap'), cnt = $('#lb-count');
    var list = [], idx = 0, opener = null;

    function visibleItems() {
      return $$('#log figure').filter(function (f) { return !f.classList.contains('is-out'); });
    }
    function show(i) {
      idx = (i + list.length) % list.length;
      var f = list[idx], b = $('.ph', f), thumb = $('img', b), fc = $('figcaption', f);
      img.src = b.getAttribute('data-full');
      img.alt = thumb.alt;
      cap.innerHTML = '<p>' + fc.innerHTML + '</p>';
      cnt.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0');
      // warm the neighbours
      [idx + 1, idx - 1].forEach(function (k) {
        var n = list[(k + list.length) % list.length];
        if (n) (new Image()).src = $('.ph', n).getAttribute('data-full');
      });
    }
    function open(fig) {
      list = visibleItems();
      opener = document.activeElement;
      show(list.indexOf(fig));
      dlg.showModal();
      document.body.classList.add('menu-open');
      $('#lb-close').focus();
    }
    function close() { dlg.close(); }
    dlg.addEventListener('close', function () {
      document.body.classList.remove('menu-open');
      img.removeAttribute('src');
      if (opener) opener.focus();
    });
    $$('#log .ph').forEach(function (b) {
      b.addEventListener('click', function () { open(b.closest('figure')); });
    });
    $('#lb-close').addEventListener('click', close);
    $('#lb-prev').addEventListener('click', function () { show(idx - 1); });
    $('#lb-next').addEventListener('click', function () { show(idx + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
    });
    // click on the dark area around the photo closes
    $('#lb-stage').addEventListener('click', function (e) { if (e.target.id === 'lb-stage') close(); });
    // swipe
    var x0 = null, y0 = null;
    $('#lb-stage').addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    $('#lb-stage').addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    }, { passive: true });
  })();

  /* ---------- Copy licence number ---------- */
  (function () {
    var b = $('#copy-lic');
    if (!b) return;
    var label = $('span', b);
    b.addEventListener('click', function () {
      var text = b.getAttribute('data-copy');
      function done() {
        b.classList.add('done'); label.textContent = 'Copied';
        toast(text + ' copied');
        setTimeout(function () { b.classList.remove('done'); label.textContent = 'Copy number'; }, 2000);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else fallback();
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'absolute'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { toast('Licence number: ' + text); }
        ta.remove();
      }
    });
  })();

  /* ---------- Quote form ---------- */
  (function () {
    var f = $('#quote');
    if (!f) return;
    var st = $('#f-status'), body = $('#form-body');
    var fileIn = $('#f-photo'), drop = $('#drop'), thumbs = $('#thumbs'), photoErr = $('#e-photo');
    var need = $('#f-need'), needCount = $('#need-count');
    var draftNote = $('#draft-note');
    var KEY = 'victra-quote-draft';
    var MAX_FILES = 5, MAX_MB = 10;
    var files = [];
    var sent = false; // once a request goes out, nothing may re-save the draft

    /* validation */
    function digits(s) { return s.replace(/\D/g, ''); }
    function valid(el) {
      var v = el.value.trim();
      if (!v) return false;
      if (el.getAttribute('data-check') === 'phone') {
        var d = digits(v);
        return d.length === 10 || (d.length === 11 && d.charAt(0) === '1');
      }
      return true;
    }
    function check(el) {
      var ok = valid(el);
      el.closest('.fld').classList.toggle('bad', !ok);
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }
    var required = $$('[required]', f);
    required.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value.trim()) check(el); });
      el.addEventListener('input', function () { if (el.closest('.fld').classList.contains('bad')) check(el); });
    });

    /* tidy the phone number as it's typed: (250) 555-0123 */
    var phone = $('#f-phone');
    phone.addEventListener('blur', function () {
      var d = digits(phone.value);
      if (d.length === 11 && d.charAt(0) === '1') d = d.slice(1);
      if (d.length === 10) phone.value = '(' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6);
      saveDraft();
    });

    /* character count */
    function updateCount() { needCount.textContent = need.value.length + ' / 1000'; }
    need.addEventListener('input', updateCount);

    /* draft autosave (text fields only; photos can't be stored) */
    var fields = ['name', 'phone', 'area', 'need'];
    function saveDraft() {
      if (sent) return;
      try {
        var d = {}, any = false;
        fields.forEach(function (n) { d[n] = f.elements[n].value; if (d[n].trim()) any = true; });
        if (any) { localStorage.setItem(KEY, JSON.stringify(d)); draftNote.hidden = false; }
        else { localStorage.removeItem(KEY); draftNote.hidden = true; }
      } catch (e) { /* storage blocked: fine, the form still works */ }
    }
    function loadDraft() {
      try {
        var d = JSON.parse(localStorage.getItem(KEY) || 'null');
        if (!d) return;
        fields.forEach(function (n) { if (d[n]) f.elements[n].value = d[n]; });
        draftNote.hidden = false;
      } catch (e) { /* ignore */ }
    }
    function clearDraft() { sent = true; clearTimeout(saveT); try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } draftNote.hidden = true; }
    var saveT;
    f.addEventListener('input', function (e) {
      if (e.target.type === 'file') return;
      clearTimeout(saveT); saveT = setTimeout(saveDraft, 400);
    });
    $('#clear-draft').addEventListener('click', function () {
      f.reset(); files = []; renderThumbs(); clearDraft(); sent = false; updateCount();
      $$('.fld.bad', f).forEach(function (x) { x.classList.remove('bad'); });
      st.textContent = ''; st.className = 'status';
      $('#f-name').focus();
    });

    /* photos: previews, remove, limits, drag and drop */
    function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.round(b / 1024) + ' KB'; }
    function addFiles(list) {
      var msgs = [];
      Array.prototype.forEach.call(list, function (file) {
        if (!/^image\//.test(file.type)) { msgs.push(file.name + ' isn’t a photo.'); return; }
        if (file.size > MAX_MB * 1048576) { msgs.push(file.name + ' is over ' + MAX_MB + ' MB.'); return; }
        if (files.length >= MAX_FILES) { msgs.push('Up to ' + MAX_FILES + ' photos. Send more by email after.'); return; }
        if (files.some(function (x) { return x.name === file.name && x.size === file.size; })) return;
        files.push(file);
      });
      photoErr.textContent = msgs.filter(function (m, i, a) { return a.indexOf(m) === i; }).join(' ');
      photoErr.classList.toggle('show', msgs.length > 0);
      renderThumbs();
    }
    function syncInput() {
      // Keep the real <input> in step so a plain form post would carry the same files.
      try {
        var dt = new DataTransfer();
        files.forEach(function (x) { dt.items.add(x); });
        fileIn.files = dt.files;
      } catch (e) { /* older browsers: files[] is still used for the fetch path */ }
    }
    function renderThumbs() {
      thumbs.querySelectorAll('img').forEach(function (i) { URL.revokeObjectURL(i.src); });
      thumbs.innerHTML = files.map(function (file, i) {
        return '<li><img src="' + URL.createObjectURL(file) + '" alt="">' +
          '<span class="meta">' + esc(fmtSize(file.size)) + '</span>' +
          '<button type="button" data-i="' + i + '" aria-label="Remove photo ' + (i + 1) + ', ' + esc(file.name) + '">' + ICON_X + '</button></li>';
      }).join('');
      syncInput();
    }
    fileIn.addEventListener('change', function () {
      var picked = Array.prototype.slice.call(fileIn.files);
      addFiles(picked);
    });
    thumbs.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-i]');
      if (!b) return;
      files.splice(+b.getAttribute('data-i'), 1);
      photoErr.textContent = ''; photoErr.classList.remove('show');
      renderThumbs();
      (thumbs.querySelector('button') || fileIn).focus();
    });
    ['dragenter', 'dragover'].forEach(function (t) {
      drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'drop'].forEach(function (t) {
      drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) { if (e.dataTransfer && e.dataTransfer.files) addFiles(e.dataTransfer.files); });

    /* submit */
    function refNo() {
      var d = new Date();
      var p = function (n) { return String(n).padStart(2, '0'); };
      return 'WR-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
    }
    function receipt(ref, viaEmail) {
      var v = function (n) { return esc(f.elements[n].value.trim()); };
      body.innerHTML =
        '<div class="receipt" tabindex="-1" id="receipt">' +
        '<h4>' + (viaEmail ? 'Almost done' : 'Request sent') + '</h4>' +
        (viaEmail
          ? '<p>Your email app should have opened with the request filled in. Press send there' + (files.length ? ', and attach your ' + files.length + ' photo' + (files.length > 1 ? 's' : '') + ' first' : '') + '. If nothing opened, email <a href="mailto:nathan@victraelectric.ca">nathan@victraelectric.ca</a> or call <a href="tel:+16723241366">(672)&nbsp;324&#8209;1366</a>.</p>'
          : '<p>Thanks. I’ll call you back at the number below. If it’s urgent, call <a href="tel:+16723241366">(672)&nbsp;324&#8209;1366</a>.</p>') +
        '<dl class="spec">' +
        '<div><dt>Ref.</dt><dd class="mono">' + ref + '</dd></div>' +
        '<div><dt>Name</dt><dd>' + v('name') + '</dd></div>' +
        '<div><dt>Phone</dt><dd>' + v('phone') + '</dd></div>' +
        '<div><dt>Area</dt><dd>' + v('area') + '</dd></div>' +
        '<div><dt>Photos</dt><dd>' + files.length + '</dd></div>' +
        '</dl>' +
        '<div class="actions"><button class="btn-line" type="button" id="new-req">Start a new request</button></div>' +
        '</div>';
      $('#req-no').textContent = ref;
      $('#receipt').focus();
      $('#new-req').addEventListener('click', function () { location.reload(); });
    }

    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      required.forEach(function (el) { if (!check(el) && !first) first = el; });
      if (first) {
        first.focus();
        st.className = 'status bad';
        st.textContent = 'A few fields need filling in.';
        return;
      }
      var ref = refNo();
      var endpoint = (f.getAttribute('data-endpoint') || '').trim();
      var btn = $('.submit', f);

      if (endpoint) {
        var data = new FormData();
        fields.forEach(function (n) { data.append(n, f.elements[n].value.trim()); });
        data.append('reference', ref);
        files.forEach(function (x) { data.append('photo', x, x.name); });
        btn.disabled = true; st.className = 'status'; st.textContent = 'Sending…';
        fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); clearDraft(); receipt(ref, false); })
          .catch(function () {
            btn.disabled = false;
            st.className = 'status bad';
            st.textContent = 'That didn’t send. Please call (672) 324-1366 or email nathan@victraelectric.ca.';
          });
        return;
      }

      // No endpoint configured: hand off to the visitor's email app.
      var lines = [
        'Work request ' + ref, '',
        'Name: ' + f.elements.name.value.trim(),
        'Phone: ' + f.elements.phone.value.trim(),
        'Address or area: ' + f.elements.area.value.trim(), '',
        'What I need:', f.elements.need.value.trim()
      ];
      if (files.length) lines.push('', 'Photos: ' + files.length + ' (attached)');
      var url = 'mailto:nathan@victraelectric.ca?subject=' + encodeURIComponent('Work request ' + ref + ': ' + f.elements.area.value.trim()) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      clearDraft();
      receipt(ref, true);
      location.href = url;
    });

    loadDraft();
    updateCount();
  })();
})();
