/* NO17 ROOF — dijital menü (vanilla JS, bağımlılık yok) */
(function () {
  'use strict';

  var M = window.MENU;
  if (!M) { console.error('MENU verisi yüklenemedi (data/menu.js).'); return; }

  var $ = function (s) { return document.querySelector(s); };
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var noVideo = reduced || saveData;
  var NB = ' ';

  var state = { screen: 'splash', tab: 'yemek', query: '', sheetOpen: false };
  var el = {
    splash: $('#splash'), menu: $('#menu'), cats: $('#cats'), results: $('#results'), tabs: $('#tabs'),
    search: $('#searchInput'), track: $('#sliderTrack'), dots: $('#sliderDots')
  };

  /* ---------- yardımcılar ---------- */
  function h(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + NB + '₺'; }
  function norm(s) {
    return String(s).toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD')
      .replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  var catById = {};
  M.categories.forEach(function (c) { catById[c.id] = c; });

  /* ---------- medya (poster + tembel video) ---------- */
  var vids = new Set();
  var boxMap = new WeakMap();

  function screenActive(box) {
    if (box.closest('.sheet')) return true;
    if (box.closest('#menu')) return state.screen === 'menu' && !state.sheetOpen;
    if (box.closest('#splash')) return state.screen === 'splash';
    return true;
  }
  function syncVideo(m) {
    if (!document.body.contains(m.box)) { vids.delete(m); if (io) io.unobserve(m.box); return; }
    var v = m.video;
    if (!v || !v.isConnected) return;
    var want = m.inView && screenActive(m.box) && !document.hidden;
    if (want) {
      if (!v.getAttribute('src')) v.src = m.src;
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    } else if (v.getAttribute('src')) {
      v.pause();
    }
  }
  function syncAll() { vids.forEach(syncVideo); }
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var m = boxMap.get(e.target);
      if (!m) return;
      m.inView = e.isIntersecting;
      syncVideo(m);
    });
  }, { threshold: 0.2 }) : null;
  document.addEventListener('visibilitychange', syncAll);

  /* slug -> box içine poster (img) + video koyar. Poster yoksa onFail çağrılır. */
  function attachMedia(box, slug, opts) {
    opts = opts || {};
    var base = 'assets/media/' + slug;
    var img = new Image();
    img.className = 'media-fill';
    img.alt = opts.alt || '';
    img.decoding = 'async';
    img.loading = opts.eager ? 'eager' : 'lazy';
    img.addEventListener('error', function () { if (opts.onFail) opts.onFail(); });
    img.src = base + '.webp';
    box.appendChild(img);
    if (noVideo) return;

    var v = document.createElement('video');
    v.className = 'media-fill';
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.preload = opts.eager ? 'metadata' : 'none';
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1; v.disablePictureInPicture = true;
    v.addEventListener('playing', function () { v.classList.add('is-playing'); });
    v.addEventListener('error', function () { v.remove(); });
    box.appendChild(v);

    var m = { box: box, video: v, src: base + '.mp4', inView: !io };
    boxMap.set(box, m);
    vids.add(m);
    if (io) io.observe(box); else syncVideo(m);
  }

  /* ---------- açılış ekranı ---------- */
  var V = M.venue;
  $('#lnkInsta').href = V.instagram;
  $('#lnkMap').href = V.maps;
  $('#lnkTel').href = 'tel:' + V.phones[0].tel;
  $('#lnkTel').setAttribute('aria-label', 'Ara: ' + V.phones[0].label);

  (function initHero() {
    // Varsayılan: gerçek kapak fotoğrafı (HTML'de). Opsiyonel: data'da splash.media verilirse video üstüne biner.
    var bg = $('#splashBg');
    if (!M.splash || !M.splash.media) return;
    var layer = h('div'); layer.style.cssText = 'position:absolute;inset:0';
    bg.insertBefore(layer, bg.querySelector('.splash__sweep'));
    attachMedia(layer, M.splash.media, { eager: true, onFail: function () { layer.remove(); } });
  })();

  function setScreen(name, opts) {
    var quick = opts && opts.quick;
    state.screen = name;
    var toMenu = name === 'menu';
    if (quick) { el.splash.style.transition = 'none'; el.menu.style.transition = 'none'; }
    el.splash.classList.toggle('is-gone', toMenu);
    el.splash.inert = toMenu;
    el.menu.classList.toggle('is-on', toMenu);
    el.menu.inert = !toMenu;
    if (quick) { void el.menu.offsetWidth; el.splash.style.transition = ''; el.menu.style.transition = ''; }
    syncAll();
    if (toMenu) { var b = $('#backBtn'); if (b) b.focus({ preventScroll: true }); }
    else { var e = $('#enterBtn'); if (e) e.focus({ preventScroll: true }); }
  }
  function enterMenu() {
    try { history.pushState({ menu: 1 }, '', '#menu'); } catch (e) { /* file:// vb. */ }
    setScreen('menu');
  }
  function leaveMenu() {
    if (history.state && history.state.menu) history.back(); else setScreen('splash');
  }
  $('#enterBtn').addEventListener('click', enterMenu);
  $('#backBtn').addEventListener('click', leaveMenu);
  window.addEventListener('popstate', function () {
    var wantMenu = location.hash === '#menu';
    if (wantMenu !== (state.screen === 'menu')) setScreen(wantMenu ? 'menu' : 'splash');
  });

  /* ---------- duyuru bandı ---------- */
  (function () {
    var inner = $('#marqueeInner');
    for (var i = 0; i < 2; i++) { inner.appendChild(h('span', '', M.announcement)); }
    inner.lastChild.setAttribute('aria-hidden', 'true');
  })();

  /* ---------- ürün kartı ---------- */
  function priceNode(item, big) {
    var wrap = h('div', 'prod__price');
    if (item.prices) {
      item.prices.forEach(function (p) {
        var s = h('small', '', p.label + ' ');
        s.appendChild(h('b', '', fmt(p.value)));
        wrap.appendChild(s);
      });
    } else if (item.price != null) {
      wrap.textContent = fmt(item.price);
    }
    return wrap;
  }

  function prodCard(item, cat, showCat) {
    var b = h('button', 'prod' + (item.media ? ' prod--media' : ''));
    b.type = 'button';
    var label = item.name + ', ' + (item.prices
      ? item.prices.map(function (p) { return p.label + ' ' + p.value + ' lira'; }).join(', ')
      : item.price + ' lira');
    b.setAttribute('aria-label', label + (item.description ? '. ' + item.description : '') + '. Ayrıntı için dokunun.');
    b.setAttribute('aria-haspopup', 'dialog');

    if (item.media) {
      var mb = h('div', 'prod__media');
      attachMedia(mb, item.media, { alt: item.name + ' (temsili görsel)', onFail: function () { mb.remove(); } });
      mb.appendChild(h('span', 'cap', 'temsili görsel'));
      b.appendChild(mb);
    }
    var body = h('div', 'prod__body');
    if (showCat) body.appendChild(h('p', 'prod__cat', cat.name));
    var name = h('h4', 'prod__name', item.name);
    name.style.margin = '0';
    if (item.isNew) name.appendChild(h('span', 'prod__new', 'YENİ'));
    body.appendChild(name);
    if (item.description) body.appendChild(h('p', 'prod__desc', item.description));
    b.appendChild(body);
    b.appendChild(priceNode(item));
    b.addEventListener('click', function () { openSheet(item, cat, b); });
    return b;
  }

  /* ---------- sekmeler ---------- */
  M.tabs.forEach(function (t) {
    var b = h('button', 'tab', t.label);
    b.type = 'button'; b.id = 'tab-' + t.id; b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'cats');
    b.addEventListener('click', function () { setTab(t.id); });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var other = M.tabs.filter(function (x) { return x.id !== t.id; })[0];
      setTab(other.id, true);
    });
    el.tabs.appendChild(b);
  });
  function setTab(id, focus) {
    state.tab = id;
    M.tabs.forEach(function (t) {
      var b = $('#tab-' + t.id);
      b.setAttribute('aria-selected', String(t.id === id));
      b.tabIndex = t.id === id ? 0 : -1;
      if (focus && t.id === id) b.focus();
    });
    el.cats.setAttribute('role', 'tabpanel');
    el.cats.setAttribute('aria-labelledby', 'tab-' + id);
    renderCats();
  }

  /* ---------- kategori kartları ---------- */
  function renderCats() {
    el.cats.textContent = '';
    var list = M.categories.filter(function (c) { return c.group === state.tab; });
    list.forEach(function (c, i) { el.cats.appendChild(catCard(c, i)); });
  }

  function catCard(cat, idx) {
    var card = h('div', 'cat' + (cat.media ? ' cat--media' : ''));
    card.id = 'cat-' + cat.id;
    card.dataset.id = cat.id;
    card.style.setProperty('--d', (idx * -1.7).toFixed(1) + 's');

    var hd = h('h3'); hd.style.margin = '0';
    var head = h('button', 'cat__head');
    head.type = 'button';
    head.id = 'cath-' + cat.id;
    head.setAttribute('aria-expanded', 'false');
    head.setAttribute('aria-controls', 'catp-' + cat.id);

    head.appendChild(h('div', 'cat__pattern'));
    if (cat.media) {
      var mb = h('div', 'cat__media');
      attachMedia(mb, cat.media, {
        onFail: function () { mb.remove(); cap.remove(); card.classList.remove('cat--media'); }
      });
      head.appendChild(mb);
    }
    var txt = h('span', 'cat__text');
    txt.appendChild(h('span', 'cat__name', cat.name));
    if (cat.note) txt.appendChild(h('span', 'cat__note', cat.note));
    head.appendChild(txt);
    var cnt = h('span', 'cat__count', cat.items.length + ' ürün');
    head.appendChild(cnt);
    var chev = h('span', 'cat__chev');
    chev.setAttribute('aria-hidden', 'true');
    chev.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    head.appendChild(chev);
    var cap = null;
    if (cat.media) { cap = h('span', 'cat__cap', 'temsili görsel'); head.appendChild(cap); }
    hd.appendChild(head);
    card.appendChild(hd);

    var panel = h('div', 'cat__panel');
    panel.id = 'catp-' + cat.id;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', head.id);
    var inner = h('div', 'cat__inner');
    panel.appendChild(inner);
    card.appendChild(panel);

    head.addEventListener('click', function () { toggleCat(card); });
    return card;
  }

  function fillPanel(card) {
    var inner = card.querySelector('.cat__inner');
    if (inner.firstChild) return;
    var cat = catById[card.dataset.id];
    var grid = h('div', 'list');
    cat.items.forEach(function (it) { grid.appendChild(prodCard(it, cat, false)); });
    inner.appendChild(grid);
  }

  function setOpen(card, open) {
    card.classList.toggle('is-open', open);
    card.querySelector('.cat__head').setAttribute('aria-expanded', String(open));
  }

  function scrollToCard(card) {
    // scrollIntoView, overflow:hidden olan .app'i de kaydırabildiği için yalnız .menu kaydırılır
    var top = card.getBoundingClientRect().top - el.menu.getBoundingClientRect().top + el.menu.scrollTop - 60 - 8;
    el.menu.scrollTo({ top: Math.max(0, top), behavior: reduced ? 'auto' : 'smooth' });
  }

  function toggleCat(card, noScroll) {
    var wasOpen = card.classList.contains('is-open');
    if (wasOpen) { setOpen(card, false); return; }
    var other = el.cats.querySelector('.cat.is-open');
    var otherAbove = !!other && (other.compareDocumentPosition(card) & Node.DOCUMENT_POSITION_FOLLOWING);
    if (other) setOpen(other, false);
    fillPanel(card);
    setOpen(card, true);
    if (noScroll) return;
    setTimeout(function () {
      scrollToCard(card);
    }, otherAbove && !reduced ? 470 : 90);
  }

  function openCategory(id) {
    var cat = catById[id];
    if (!cat) return;
    if (state.query) { el.search.value = ''; onSearch(); }
    if (state.tab !== cat.group) setTab(cat.group);
    var card = document.getElementById('cat-' + id);
    if (card && !card.classList.contains('is-open')) toggleCat(card);
    else if (card) scrollToCard(card);
  }

  /* ---------- arama ---------- */
  var index = [];
  M.categories.forEach(function (c) {
    c.items.forEach(function (it) { index.push({ item: it, cat: c, hay: norm(it.name + ' ' + (it.description || '') + ' ' + c.name) }); });
  });
  function onSearch() {
    var q = el.search.value;
    state.query = q.trim();
    var searching = state.query.length > 0;
    el.cats.hidden = searching; el.tabs.hidden = searching; el.results.hidden = !searching;
    if (!searching) { el.results.textContent = ''; return; }
    var toks = norm(state.query).split(' ').filter(Boolean);
    var hits = index.filter(function (e) { return toks.every(function (t) { return e.hay.indexOf(t) !== -1; }); });
    el.results.textContent = '';
    if (!hits.length) { el.results.appendChild(h('p', 'results__empty', '“' + state.query + '” için sonuç bulunamadı.')); return; }
    el.results.appendChild(h('p', 'results__head', hits.length + ' sonuç'));
    var grid = h('div', 'list');
    hits.forEach(function (e) { grid.appendChild(prodCard(e.item, e.cat, true)); });
    el.results.appendChild(grid);
  }
  el.search.addEventListener('input', onSearch);
  el.search.addEventListener('search', onSearch);
  el.search.addEventListener('keydown', function (e) { if (e.key === 'Enter') el.search.blur(); });

  /* ---------- kampanya slider ---------- */
  var slideCount = M.campaigns.length;
  M.campaigns.forEach(function (c, i) {
    var s = h('div', 'slide');
    s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'slayt');
    s.setAttribute('aria-label', (i + 1) + ' / ' + slideCount);
    var b = h('button', 'slide__btn'); b.type = 'button';
    b.setAttribute('aria-label', c.title + ', ' + c.sub + '. Kategoriyi aç.');
    if (c.poster) {
      var img = new Image();
      img.className = 'slide__img'; img.alt = ''; img.decoding = 'async';
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.addEventListener('error', function () { img.remove(); shade.remove(); });
      img.src = 'assets/media/' + c.poster + '.webp';
      b.appendChild(img);
    }
    var shade = h('span', 'slide__shade');
    b.appendChild(shade);
    b.appendChild(h('span', 'slide__eyebrow', c.sub));
    b.appendChild(h('span', 'slide__title', c.title));
    b.appendChild(h('span', 'slide__cta', 'Menüyü gör'));
    b.addEventListener('click', function () { openCategory(c.category); });
    s.appendChild(b);
    el.track.appendChild(s);

    var d = h('button', 'dot'); d.type = 'button';
    d.setAttribute('role', 'tab'); d.setAttribute('aria-label', (i + 1) + '. kampanya');
    d.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    d.appendChild(document.createElement('i'));
    d.addEventListener('click', function () { goSlide(i); pauseAuto(); });
    el.dots.appendChild(d);
  });
  var cur = 0, sliderInView = true, pausedUntil = 0, ticking = false;
  function goSlide(i) {
    el.track.scrollTo({ left: i * el.track.clientWidth, behavior: reduced ? 'auto' : 'smooth' });
  }
  function markDot(i) {
    cur = i;
    Array.prototype.forEach.call(el.dots.children, function (d, k) { d.setAttribute('aria-selected', String(k === i)); });
  }
  el.track.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var w = el.track.clientWidth || 1;
      var i = Math.round(el.track.scrollLeft / w);
      if (i !== cur) markDot(Math.max(0, Math.min(slideCount - 1, i)));
    });
  }, { passive: true });
  function pauseAuto() { pausedUntil = Date.now() + 9000; }
  ['touchstart', 'pointerdown', 'focusin', 'wheel'].forEach(function (ev) {
    el.track.addEventListener(ev, pauseAuto, { passive: true });
  });
  if (io) {
    new IntersectionObserver(function (es) { sliderInView = es[0].isIntersecting; }, { threshold: 0.4 }).observe(el.track);
  }
  if (!reduced && slideCount > 1) {
    setInterval(function () {
      if (state.screen !== 'menu' || state.sheetOpen || document.hidden || !sliderInView || Date.now() < pausedUntil) return;
      goSlide((cur + 1) % slideCount);
    }, 5200);
  }

  /* ---------- ürün detay (alt sayfa) ---------- */
  var sheet = $('#sheet'), panel = $('#sheetPanel'), sScroll = $('#sheetScroll'), lastOpener = null, closeTimer = 0;

  function openSheet(item, cat, opener) {
    clearTimeout(closeTimer);
    lastOpener = opener || null;
    var mediaBox = $('#sheetMedia');
    mediaBox.textContent = '';
    if (item.media) {
      var box = h('div', 'sheet__media');
      attachMedia(box, item.media, { alt: item.name + ' (temsili görsel)', eager: true, onFail: function () { box.remove(); } });
      box.appendChild(h('span', 'cap', 'temsili görsel'));
      mediaBox.appendChild(box);
    }
    $('#sheetCat').textContent = cat.name;
    $('#sheetTitle').textContent = item.name;
    var d = $('#sheetDesc'); d.textContent = item.description || ''; d.hidden = !item.description;
    var ul = $('#sheetPrices'); ul.textContent = '';
    (item.prices || [{ label: 'Fiyat', value: item.price }]).forEach(function (p) {
      var li = h('li');
      if (item.prices) li.appendChild(h('span', '', p.label));
      li.appendChild(h('b', '', fmt(p.value)));
      ul.appendChild(li);
    });
    sScroll.scrollTop = 0;
    state.sheetOpen = true;
    el.menu.inert = true;
    sheet.hidden = false;
    void sheet.offsetWidth;
    sheet.classList.add('is-open');
    syncAll();
    $('#sheetClose').focus({ preventScroll: true });
  }
  function closeSheet() {
    if (!state.sheetOpen) return;
    state.sheetOpen = false;
    sheet.classList.remove('is-open', 'is-drag');
    panel.style.removeProperty('--drag');
    sheet.style.removeProperty('--drag');
    el.menu.inert = state.screen !== 'menu';
    if (lastOpener && lastOpener.isConnected) lastOpener.focus({ preventScroll: true });
    closeTimer = setTimeout(function () {
      sheet.hidden = true;
      $('#sheetMedia').textContent = '';
      syncAll();
    }, reduced ? 20 : 480);
  }
  $('#sheetClose').addEventListener('click', closeSheet);
  $('#sheetBackdrop').addEventListener('click', closeSheet);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });

  // aşağı kaydırarak kapatma
  (function () {
    var startY = 0, dy = 0, dragging = false, allowed = false, t0 = 0;
    var grab = $('#sheetGrab');
    panel.addEventListener('touchstart', function (e) {
      startY = e.touches[0].clientY; dy = 0; dragging = false; t0 = Date.now();
      allowed = grab.contains(e.target) || sScroll.scrollTop <= 0;
    }, { passive: true });
    panel.addEventListener('touchmove', function (e) {
      dy = e.touches[0].clientY - startY;
      if (!dragging) {
        if (!allowed || dy < 8) return;
        dragging = true; sheet.classList.add('is-drag');
      }
      e.preventDefault();
      panel.style.setProperty('--drag', Math.max(0, dy) + 'px');
    }, { passive: false });
    function end() {
      if (!dragging) return;
      var fast = dy / Math.max(1, Date.now() - t0) > 0.6;
      dragging = false;
      sheet.classList.remove('is-drag');
      if (dy > 110 || (fast && dy > 40)) { closeSheet(); }
      else panel.style.setProperty('--drag', '0px');
    }
    panel.addEventListener('touchend', end);
    panel.addEventListener('touchcancel', end);
  })();

  /* ---------- alt bilgi ---------- */
  (function () {
    var a = $('#footAddress');
    a.textContent = V.address;
    var link = document.createElement('a');
    link.href = V.maps; link.target = '_blank'; link.rel = 'noopener'; link.textContent = 'Haritada aç';
    var p = h('p', 'foot__row'); p.appendChild(link); a.after(p);
    $('#footHours').innerHTML = '';
    V.hours.forEach(function (x) {
      var s = h('span'); s.style.display = 'block';
      s.textContent = x.label + ': ' + x.time;
      $('#footHours').appendChild(s);
    });
    var ph = $('#footPhones'); ph.innerHTML = '';
    var lab = h('small', '', 'Rezervasyon'); ph.appendChild(lab);
    V.phones.forEach(function (x, i) {
      if (i) ph.appendChild(document.createTextNode(' · '));
      var l = h('a', '', x.label); l.href = 'tel:' + x.tel; ph.appendChild(l);
    });
    $('#footInsta').href = V.instagram; $('#footInsta').textContent = V.instagramHandle;
  })();

  /* ---------- başlat ---------- */
  setTab('yemek');
  markDot(0);
  if (location.hash === '#menu') setScreen('menu', { quick: true });
  else { el.menu.inert = true; syncAll(); }
})();
