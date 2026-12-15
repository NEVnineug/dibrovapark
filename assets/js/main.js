/* Dibrova Park — site interactions. No dependencies. */
(function () {
  'use strict';
  var CFG = window.DP_CONFIG || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var IS_PROD = (CFG.productionHosts || []).indexOf(location.hostname) !== -1;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  function track(event, data) {
    var payload = { event: event };
    for (var k in data || {}) payload[k] = data[k];
    window.dataLayer.push(payload);
  }

  /* ---------- UTM capture ---------- */
  (function () {
    try {
      var q = new URLSearchParams(location.search);
      var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
      var found = {};
      keys.forEach(function (k) { if (q.get(k)) found[k] = q.get(k); });
      if (Object.keys(found).length) sessionStorage.setItem('dp_utm', JSON.stringify(found));
      if (!sessionStorage.getItem('dp_landing')) sessionStorage.setItem('dp_landing', location.href);
    } catch (e) { /* storage unavailable */ }
  })();

  /* ---------- Header ---------- */
  var header = $('[data-header]');
  var actionbar = $('[data-actionbar]');
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (actionbar) actionbar.classList.toggle('is-visible', y > 480);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = $('[data-burger]');
  var mnav = $('[data-mnav]');
  function setMenu(open) {
    if (!burger || !mnav) return;
    mnav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    document.body.classList.toggle('no-scroll', open);
  }
  if (burger) burger.addEventListener('click', function () { setMenu(!mnav.classList.contains('is-open')); });
  if (mnav) mnav.addEventListener('click', function (e) { if (e.target.closest('a, [data-lead]')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mnav && mnav.classList.contains('is-open')) setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth >= 1240 && mnav && mnav.classList.contains('is-open')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  var reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Dialog helpers ---------- */
  function openDialog(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); } else d.setAttribute('open', '');
    document.body.classList.add('no-scroll');
  }
  function closeDialog(d) {
    if (!d) return;
    if (typeof d.close === 'function') d.close(); else d.removeAttribute('open');
  }
  $$('dialog.modal').forEach(function (d) {
    d.addEventListener('close', function () { if (!$('dialog.modal[open]')) document.body.classList.remove('no-scroll'); });
    d.addEventListener('click', function (e) {
      if (e.target === d) closeDialog(d); /* backdrop */
      if (e.target.closest('[data-close]')) closeDialog(d);
    });
  });

  /* ---------- Lead modal ---------- */
  var TOPICS = {
    price: ['Відділ продажу', 'Отримайте ціни та презентацію', 'Менеджер надішле актуальні ціни, PDF-презентацію комплексу та прорахує вартість під обрані умови оплати.'],
    calc: ['Будинок №7', 'Прорахунок вартості квартири', 'Менеджер прорахує вартість квартири відповідно до обраних умов: розстрочка без % на 36 місяців або 100% оплата зі знижкою.'],
    presentation: ['PDF-презентація', 'Отримайте презентацію комплексу', 'Надішлемо pdf-презентацію ЖК Діброва Парк та актуальні ціни на квартири.'],
    visit: ['Офіс продажу', 'Запис на візит до офісу продажу', 'Менеджер узгодить зручний час. Офіс: вул. Віктора Некрасова, 57 — тут встановлено макет комплексу.'],
    parking: ['Паркінг №2', 'Бронювання паркомісця', 'Введення в експлуатацію — 4 квартал 2027 року. При купівлі від двох паркомісць діє знижка — розмір уточнить менеджер.'],
    consult: ['Відділ продажу', 'Отримайте консультацію', 'Залиште контакти — менеджер відділу продажу зв’яжеться з вами в робочий час.']
  };
  var leadModal = $('#lead-modal');
  function openLead(btn) {
    if (!leadModal) return;
    var topic = btn.getAttribute('data-lead') || 'price';
    var t = TOPICS[topic] || TOPICS.price;
    var body = $('[data-lead-body]', leadModal);
    var form = $('form', leadModal);
    resetForm(form);
    $('[data-lead-eyebrow]', leadModal).textContent = t[0];
    $('[data-lead-heading]', leadModal).textContent = btn.getAttribute('data-lead-title') || t[1];
    $('[data-lead-sub]', leadModal).textContent = t[2];
    $('[data-lead-sub]', leadModal).hidden = false;
    var ctx = $('[data-lead-context]', leadModal);
    var plan = btn.getAttribute('data-lead-plan');
    if (plan) {
      var im = btn.getAttribute('data-lead-img');
      ctx.innerHTML = (im ? '<img src="' + im + '" alt="">' : '') + '<div><b></b><span>Ціна та наявність — у відповіді менеджера</span></div>';
      $('b', ctx).textContent = plan;
      ctx.hidden = false;
    } else { ctx.hidden = true; ctx.innerHTML = ''; }
    form.setAttribute('data-topic', topic);
    form.setAttribute('data-plan', plan || '');
    body.hidden = false;
    openDialog(leadModal);
    track('lead_form_open', { lead_topic: topic });
    setTimeout(function () { var n = $('input[name="name"]', form); if (n && window.innerWidth > 760) n.focus(); }, 60);
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-lead]');
    if (!btn) return;
    e.preventDefault();
    var openPlan = $('#plan-modal');
    if (openPlan && openPlan.open) closeDialog(openPlan);
    openLead(btn);
  });

  /* ---------- Forms ---------- */
  function digits(v) { return (v || '').replace(/\D/g, ''); }
  function formatPhone(v) {
    var d = digits(v);
    if (d.indexOf('380') === 0) d = d.slice(2); else if (d.indexOf('80') === 0) d = d.slice(1);
    if (d && d[0] !== '0') d = '0' + d;
    d = d.slice(0, 10);
    var out = '+38';
    if (d.length) out += ' (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 8);
    if (d.length > 8) out += '-' + d.slice(8, 10);
    return out;
  }
  function phoneValid(v) { var d = digits(v); return /^380\d{9}$/.test(d); }
  $$('input[type="tel"]').forEach(function (inp) {
    inp.addEventListener('focus', function () { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('blur', function () { if (digits(inp.value).length <= 3) inp.value = ''; });
    inp.addEventListener('input', function () {
      var atEnd = inp.selectionStart === inp.value.length;
      inp.value = formatPhone(inp.value);
      if (atEnd) inp.setSelectionRange(inp.value.length, inp.value.length);
    });
  });
  function setInvalid(field, bad) { if (field) field.classList.toggle('is-invalid', bad); }
  function validate(form) {
    var ok = true;
    var name = form.elements.name, tel = form.elements.tel, email = form.elements.email;
    var nBad = !name.value.trim() || name.value.trim().length < 2;
    setInvalid(name.closest('.field'), nBad); if (nBad) ok = false;
    var tBad = !phoneValid(tel.value);
    setInvalid(tel.closest('.field'), tBad); if (tBad) ok = false;
    if (email && email.value.trim()) {
      var eBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setInvalid(email.closest('.field'), eBad); if (eBad) ok = false;
    }
    if (!ok) { var first = $('.is-invalid .input', form); if (first) first.focus(); }
    return ok;
  }
  function resetForm(form) {
    if (!form) return;
    var holder = form.parentNode;
    var success = $('.form-success', holder);
    if (success) success.remove();
    form.hidden = false;
    $$('.is-invalid', form).forEach(function (f) { f.classList.remove('is-invalid'); });
    var st = $('.form__status', form); if (st) { st.textContent = ''; st.classList.remove('is-error'); }
    var b = $('button[type="submit"]', form); if (b) b.classList.remove('is-loading');
  }
  function buildText(form, data) {
    var lines = [];
    var topicNames = { price: 'Ціни та презентація', calc: 'Прорахунок вартості', presentation: 'Презентація', visit: 'Візит до офісу продажу', parking: 'Бронювання паркомісця', consult: 'Консультація' };
    lines.push('Запит: ' + (topicNames[form.getAttribute('data-topic')] || form.getAttribute('data-topic') || 'Заявка'));
    if (form.getAttribute('data-plan')) lines.push('Планування: ' + form.getAttribute('data-plan'));
    if (data.contact) lines.push('Зв’язок: ' + data.contact);
    if (data.message) lines.push('Повідомлення: ' + data.message);
    lines.push('Сторінка: ' + location.href);
    try {
      var utm = sessionStorage.getItem('dp_utm');
      if (utm) { var u = JSON.parse(utm); lines.push('UTM: ' + Object.keys(u).map(function (k) { return k + '=' + u[k]; }).join('&')); }
    } catch (e) { /* ignore */ }
    return lines.join('\n');
  }
  function send(params) {
    if (!IS_PROD) {
      if (window.console) console.info('[demo] Заявка не надсилається поза робочим доменом:', params);
      return new Promise(function (res) { setTimeout(function () { res(true); }, 650); });
    }
    var qs = Object.keys(params).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(CFG.formEndpoint + (CFG.formEndpoint.indexOf('?') === -1 ? '?' : '&') + qs, { credentials: 'same-origin' })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (d) { if (!d || String(d.result) !== '1') throw new Error('Rejected'); return true; });
  }
  function successView(form) {
    var el = document.createElement('div');
    el.className = 'form-success';
    el.setAttribute('role', 'status');
    el.innerHTML = '<div class="form-success__icon"><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg></div>' +
      '<p class="form-card__title">Дякуємо! Заявку отримано</p>' +
      '<p class="muted">Менеджер відділу продажу зв’яжеться з вами найближчим часом. Графік: Пн–Пт 10:00–18:00, Сб–Нд 10:00–17:00.</p>' +
      '<a class="link-arrow" href="tel:' + (CFG.salesTel || '') + '">Або зателефонуйте: ' + (CFG.salesPhone || '') + '</a>';
    form.hidden = true;
    form.parentNode.appendChild(el);
    var modal = form.closest('.modal');
    if (modal) {
      $('[data-lead-heading]', modal).textContent = 'Заявку надіслано';
      $('[data-lead-sub]', modal).hidden = true;
    }
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  $$('[data-lead-form]').forEach(function (form) {
    $$('.input', form).forEach(function (inp) {
      inp.addEventListener('input', function () { var f = inp.closest('.field'); if (f && f.classList.contains('is-invalid')) f.classList.remove('is-invalid'); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; /* honeypot */
      if (!validate(form)) return;
      var data = {
        name: form.elements.name.value.trim(),
        tel: form.elements.tel.value.trim(),
        email: form.elements.email ? form.elements.email.value.trim() : '',
        contact: form.elements.contact ? (form.querySelector('input[name="contact"]:checked') || {}).value : '',
        message: form.elements.message ? form.elements.message.value.trim() : ''
      };
      var btn = $('button[type="submit"]', form);
      var status = $('.form__status', form);
      btn.classList.add('is-loading');
      status.textContent = ''; status.classList.remove('is-error');
      send({ name: data.name, tel: data.tel, email: data.email, text: buildText(form, data), lang: 'ua' })
        .then(function () {
          track('lead_submit', { lead_topic: form.getAttribute('data-topic') || 'price', lead_plan: form.getAttribute('data-plan') || '' });
          if (window.fbq) window.fbq('track', 'Lead');
          var redirect = form.getAttribute('data-redirect');
          if (redirect) { location.href = redirect; return; }
          btn.classList.remove('is-loading');
          form.reset();
          successView(form);
        })
        .catch(function () {
          btn.classList.remove('is-loading');
          status.classList.add('is-error');
          status.textContent = 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте: ' + (CFG.salesPhone || '');
        });
    });
  });

  /* Phone click tracking */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"]');
    if (a) track('phone_click', { phone: a.getAttribute('href').slice(4) });
  });

  /* ---------- Lightbox ---------- */
  var lb = $('[data-lightbox]');
  var lbItems = [], lbIndex = 0, lbLast = null;
  function lbShow(i) {
    if (!lbItems.length) return;
    lbIndex = (i + lbItems.length) % lbItems.length;
    var a = lbItems[lbIndex];
    var img = $('[data-lb-img]', lb);
    img.classList.add('is-loading');
    img.onload = function () { img.classList.remove('is-loading'); };
    img.src = a.getAttribute('href');
    var inner = a.querySelector('img');
    img.alt = inner ? inner.alt : '';
    $('[data-lb-count]', lb).textContent = (lbIndex + 1) + ' / ' + lbItems.length;
    $('[data-lb-caption]', lb).textContent = a.getAttribute('data-caption') || (inner ? inner.alt : '');
    [lbIndex + 1, lbIndex - 1].forEach(function (j) { var n = lbItems[(j + lbItems.length) % lbItems.length]; if (n) { var p = new Image(); p.src = n.getAttribute('href'); } });
    var single = lbItems.length < 2;
    $('[data-lb-prev]', lb).hidden = single; $('[data-lb-next]', lb).hidden = single;
  }
  function lbOpen(a) {
    var g = a.getAttribute('data-gallery');
    lbItems = $$('[data-gallery="' + g + '"]');
    lbLast = a;
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.body.classList.add('no-scroll');
    lbShow(lbItems.indexOf(a));
    $('[data-lb-close]', lb).focus();
  }
  function lbClose() {
    lb.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(function () { lb.hidden = true; $('[data-lb-img]', lb).removeAttribute('src'); }, 300);
    if (lbLast) lbLast.focus();
  }
  if (lb) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-gallery]');
      if (!a) return;
      e.preventDefault();
      lbOpen(a);
    });
    $('[data-lb-close]', lb).addEventListener('click', lbClose);
    $('[data-lb-prev]', lb).addEventListener('click', function () { lbShow(lbIndex - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { lbShow(lbIndex + 1); });
    $('[data-lb-stage]', lb).addEventListener('click', function (e) { if (e.target === e.currentTarget) lbClose(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') lbClose();
      if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
      if (e.key === 'Tab') { /* keep focus inside */
        var f = $$('button:not([hidden])', lb); var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx; tx = null;
      if (Math.abs(dx) > 45) lbShow(lbIndex + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var btns = $$('[data-tab]', wrap);
    function select(id, focus) {
      btns.forEach(function (b) {
        var on = b.getAttribute('data-tab') === id;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      $$('.tabpanel', wrap).forEach(function (p) {
        var show = p.id === 'panel-' + id;
        p.hidden = !show;
        if (show) $$('[data-reveal]', p).forEach(function (el) { el.classList.add('is-in'); });
      });
    }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        select(b.getAttribute('data-tab'));
        if (history.replaceState && !wrap.hasAttribute('data-tabs-hash')) history.replaceState(null, '', '#' + b.getAttribute('data-tab'));
      });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return;
        var n = btns[(i + d + btns.length) % btns.length];
        select(n.getAttribute('data-tab'), true);
      });
    });
    function fromHash() {
      var h = location.hash.slice(1);
      if (!h) return;
      if (btns.some(function (b) { return b.getAttribute('data-tab') === h; })) { select(h); return; }
      var panel = $$('.tabpanel', wrap).filter(function (p) { return (p.getAttribute('data-months') || '').split(' ').indexOf(h) !== -1; })[0];
      if (panel) {
        select(panel.id.replace('panel-', ''));
        var el = document.getElementById(h);
        if (el) setTimeout(function () { el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' }); el.classList.add('is-in'); }, 80);
      }
    }
    fromHash();
    window.addEventListener('hashchange', fromHash);
  });

  /* ---------- Video (lite YouTube) ---------- */
  $$('[data-video]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('is-playing')) return;
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + btn.getAttribute('data-video') + '?autoplay=1&rel=0&iv_load_policy=3';
      f.title = 'Відео про ЖК Діброва Парк';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
      f.setAttribute('allowfullscreen', '');
      btn.classList.add('is-playing');
      btn.appendChild(f);
      track('video_play', {});
    });
  });

  /* ---------- Map & panoramas ---------- */
  var map = $('[data-map]');
  function loadMap(src, title) {
    if (!map) return;
    var old = $('iframe', map); if (old) old.remove();
    var ph = $('.map__placeholder', map); if (ph) ph.hidden = true;
    var f = document.createElement('iframe');
    f.src = src; f.title = title || 'Карта: офіс продажу ЖК Діброва Парк'; f.loading = 'lazy';
    f.setAttribute('allowfullscreen', ''); f.referrerPolicy = 'no-referrer-when-downgrade';
    map.appendChild(f);
  }
  if (map) {
    var mb = $('[data-map-load]', map);
    if (mb) mb.addEventListener('click', function () { loadMap(map.getAttribute('data-src')); });
    $$('[data-pano]').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('[data-pano]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        loadMap(b.getAttribute('data-pano'), b.textContent.trim());
      });
    });
  }

  /* ---------- Layouts catalog ---------- */
  var plansWrap = $('[data-plans]');
  if (plansWrap) {
    var cards = $$('[data-plan-card]', plansWrap);
    var state = { rooms: 'all', block: 'all', sort: 'rooms' };
    var qp = new URLSearchParams(location.search);
    if (qp.get('rooms')) state.rooms = qp.get('rooms');
    function apply() {
      var n = 0;
      cards.forEach(function (c) {
        var ok = (state.rooms === 'all' || c.getAttribute('data-rooms') === state.rooms) && (state.block === 'all' || c.getAttribute('data-block') === state.block);
        c.hidden = !ok; if (ok) n++;
      });
      var sorted = cards.slice().sort(function (a, b) {
        var aa = parseFloat(a.getAttribute('data-area')), ba = parseFloat(b.getAttribute('data-area'));
        if (state.sort === 'asc') return aa - ba;
        if (state.sort === 'desc') return ba - aa;
        return (a.getAttribute('data-rooms') - b.getAttribute('data-rooms')) || aa - ba;
      });
      sorted.forEach(function (c) { plansWrap.appendChild(c); });
      $('[data-count]').textContent = n;
      $('[data-empty]').hidden = n > 0;
      $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(state[b.getAttribute('data-filter')] === b.getAttribute('data-value'))); });
    }
    $$('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () { state[b.getAttribute('data-filter')] = b.getAttribute('data-value'); apply(); track('plans_filter', { filter: b.getAttribute('data-filter'), value: b.getAttribute('data-value') }); });
    });
    var sortSel = $('[data-sort]');
    if (sortSel) sortSel.addEventListener('change', function () { state.sort = sortSel.value; apply(); });
    apply();
  }

  /* ---------- Layout detail modal ---------- */
  var layoutsData = $('#layouts-data');
  var LAYOUTS = layoutsData ? JSON.parse(layoutsData.textContent) : [];
  var planModal = $('#plan-modal');
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function openPlan(slug) {
    var l = LAYOUTS.filter(function (x) { return x.slug === slug; })[0];
    if (!l || !planModal) return;
    var label = l.title + ' ' + l.code + ' · ' + l.total + ' м² · секція ' + l.block;
    $('[data-plan-body]', planModal).innerHTML =
      '<div class="plan-detail">' +
        '<div class="plan-detail__img"><img src="' + l.plan + '" alt="Планування ' + esc(l.code) + '"></div>' +
        '<div>' +
          '<span class="tag tag--teal">Будинок №7 · Секція ' + esc(l.block) + '</span>' +
          '<h2 class="h3 mt-1" id="plan-modal-title">' + esc(l.title) + ' квартира · ' + esc(l.code) + '</h2>' +
          '<dl class="plan-detail__areas"><div><dt>Загальна площа</dt><dd>' + esc(l.total) + ' м²</dd></div><div><dt>Житлова площа</dt><dd>' + esc(l.living) + ' м²</dd></div></dl>' +
          '<table class="rooms-table"><tbody>' + l.rooms.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + ' м²</td></tr>'; }).join('') + '</tbody></table>' +
          '<p class="plan-detail__floors">Поверхи: ' + esc(l.floors) + '</p>' +
          '<div class="plan-detail__actions">' +
            '<button type="button" class="btn btn--primary btn--lg" data-lead="price" data-lead-title="Дізнатися ціну квартири" data-lead-plan="' + esc(label) + '" data-lead-img="' + esc(l.thumb) + '">Дізнатися ціну</button>' +
            (l.pdf ? '<a class="btn btn--ghost" href="' + l.pdf + '" target="_blank" rel="noopener"><svg class="ico" aria-hidden="true"><use href="#i-download"/></svg>Завантажити план (PDF)</a>' : '') +
          '</div>' +
        '</div>' +
      '</div>';
    openDialog(planModal);
    track('plan_view', { plan: l.code });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-plan-open]');
    if (b) { e.preventDefault(); openPlan(b.getAttribute('data-plan-open')); }
  });

  /* ---------- Floor picker ---------- */
  var fp = $('[data-floorpick]');
  var floorsData = $('#floors-data');
  if (fp && floorsData) {
    var FLOORS = JSON.parse(floorsData.textContent);
    var cur = { block: FLOORS[0].block, idx: 0 };
    var list = $('[data-fp-floors]', fp);
    function floorsOf(block) { return FLOORS.filter(function (f) { return f.block === block; }); }
    function renderList() {
      var fl = floorsOf(cur.block);
      list.innerHTML = fl.map(function (f, i) { return '<button type="button" class="chip" data-fp-floor="' + i + '" aria-pressed="' + (i === cur.idx) + '">' + esc(f.label) + ' <span class="chip__count">пов.</span></button>'; }).join('');
    }
    function renderPlan() {
      var f = floorsOf(cur.block)[cur.idx];
      var img = $('[data-fp-img]', fp), svg = $('[data-fp-svg]', fp), marks = $('[data-fp-marks]', fp);
      img.src = f.plan; img.width = f.w; img.height = f.h;
      img.alt = 'План поверху: секція ' + f.block + ', поверхи ' + f.label;
      svg.setAttribute('viewBox', '0 0 ' + f.w + ' ' + f.h);
      var codes = {};
      LAYOUTS.forEach(function (l) { codes[l.slug] = l; });
      svg.innerHTML = f.polys.map(function (p) {
        var l = codes[p.slug];
        return '<path d="' + p.d + '" data-plan-open="' + p.slug + '" tabindex="0" role="button" aria-label="' + esc(l ? l.title + ' ' + l.code + ', ' + l.total + ' м²' : 'Квартира') + '"></path>';
      }).join('');
      marks.innerHTML = f.marks.map(function (m) { return '<span class="floorplan__mark" style="top:' + m.t + '%;left:' + m.l + '%">' + esc(m.c) + '<span>' + esc(m.a) + ' м²</span></span>'; }).join('');
      $('[data-fp-title]', fp).textContent = 'Секція ' + f.block + ', поверхи ' + f.label;
      var pdf = $('[data-fp-pdf]', fp);
      if (f.pdf) { pdf.href = f.pdf; pdf.hidden = false; } else pdf.hidden = true;
    }
    fp.addEventListener('click', function (e) {
      var bb = e.target.closest('[data-fp-block]');
      if (bb) {
        cur.block = bb.getAttribute('data-fp-block'); cur.idx = 0;
        $$('[data-fp-block]', fp).forEach(function (x) { x.setAttribute('aria-pressed', String(x === bb)); });
        renderList(); renderPlan();
      }
      var fb = e.target.closest('[data-fp-floor]');
      if (fb) {
        cur.idx = +fb.getAttribute('data-fp-floor');
        $$('[data-fp-floor]', fp).forEach(function (x) { x.setAttribute('aria-pressed', String(x === fb)); });
        renderPlan();
      }
    });
    fp.addEventListener('keydown', function (e) {
      var p = e.target.closest('path[data-plan-open]');
      if (p && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPlan(p.getAttribute('data-plan-open')); }
    });
    renderList(); renderPlan();
  }

  /* ---------- News filter ---------- */
  var newsGrid = $('[data-news-grid]');
  if (newsGrid) {
    var newsCat = 'all', shown = 12;
    var items = $$('.news-card', newsGrid);
    var more = $('[data-news-more]');
    function renderNews() {
      var visible = items.filter(function (it) { return newsCat === 'all' || it.getAttribute('data-cat') === newsCat; });
      items.forEach(function (it) { it.hidden = true; });
      visible.slice(0, shown).forEach(function (it) { it.hidden = false; it.classList.add('is-in'); });
      if (more) more.hidden = visible.length <= shown;
    }
    $$('[data-news-filter] [data-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        newsCat = b.getAttribute('data-cat'); shown = 12;
        $$('[data-news-filter] [data-cat]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        renderNews();
      });
    });
    if (more) more.addEventListener('click', function () { shown += 12; renderNews(); });
    renderNews();
  }

  /* ---------- Analytics (production only) ---------- */
  if (IS_PROD && CFG.analytics) {
    var A = CFG.analytics;
    if (A.gtm) {
      (function (w, d, s, l, i) { w[l] = w[l] || []; w[l].push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' }); var f = d.getElementsByTagName(s)[0], j = d.createElement(s); j.async = true; j.src = 'https://www.googletagmanager.com/gtm.js?id=' + i; f.parentNode.insertBefore(j, f); })(window, document, 'script', 'dataLayer', A.gtm);
    }
    if (A.fbPixel) {
      /* eslint-disable */
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', A.fbPixel); window.fbq('track', 'PageView');
    }
    if (A.binotel) {
      var gcw = document.createElement('script'); gcw.async = true; gcw.src = 'https://widgets.binotel.com/getcall/widgets/' + A.binotel + '.js'; document.head.appendChild(gcw);
    }
  }
})();
