(() => {
  'use strict';

  const RATE = 2.6008;
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => motionQuery.matches;

  function readStore(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value ?? fallback;
    } catch { return fallback; }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be unavailable. */ }
  }

  const prefs = readStore('safar-preferences', {});
  const storedSaved = readStore('safar-saved', []);
  const state = {
    lang: prefs && prefs.lang === 'ar' ? 'ar' : 'en',
    currency: prefs && prefs.currency === 'USD' ? 'USD' : 'OMR',
    region: 'all',
    category: 'all',
    sort: 'featured',
    query: '',
    saved: new Set(Array.isArray(storedSaved) ? storedSaved.filter(id => tours.some(t => t.id === id)) : []),
    slide: 0,
    playing: !motionQuery.matches,
    modal: null,
    faq: null
  };

  const t = (key, vars = {}) => {
    let value = translations[key]?.[state.lang] ?? key;
    for (const [k, v] of Object.entries(vars)) value = value.replaceAll(`{${k}}`, v);
    return value;
  };
  const loc = value => value ? value[state.lang] : '';
  const esc = value => String(value).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const icon = (name, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ''}</svg>`;
  const findTour = id => allTours.find(tour => tour.id === id);
  const regionName = id => id === 'combo' ? t('combined') : loc(regions[id].name);
  const regionKeys = Object.keys(regions);

  function money(omr) {
    const usd = state.currency === 'USD';
    const value = usd ? omr * RATE : omr;
    const formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: usd ? 2 : (Number.isInteger(value) ? 0 : 3),
      maximumFractionDigits: usd ? 2 : 3
    }).format(value);
    const label = state.lang === 'ar'
      ? `${formatted} ${t(usd ? 'currencyUSD' : 'currencyOMR')}`
      : `${t(usd ? 'currencyUSD' : 'currencyOMR')} ${formatted}`;
    return `<bdi class="price-value" data-omr="${omr}">${esc(label)}</bdi>`;
  }

  function imageHTML(key, alt = '', cls = '') {
    return `<img src="assets/images/${key}.jpg" data-image="${key}" alt="${esc(alt)}" class="${cls}" loading="lazy" decoding="async">`;
  }

  function fallbackSVG(key) {
    const sea = key.startsWith('damaniyat');
    const green = key.startsWith('salalah');
    const colors = sea ? ['#164e59', '#287d80', '#75aaa3'] : green ? ['#234b38', '#47775a', '#8c9e70'] : ['#78452c', '#b87543', '#d9a66c'];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><rect width="1200" height="800" fill="${colors[0]}"/><circle cx="850" cy="220" r="110" fill="#f0d7ac" opacity=".65"/><path d="M0 480 Q300 180 650 450 T1200 350V800H0Z" fill="${colors[1]}"/><path d="M0 650Q400 350 800 600T1200 520V800H0Z" fill="${colors[2]}"/></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  document.addEventListener('error', event => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement) || !img.dataset.image) return;
    const key = img.dataset.image;
    const stage = Number(img.dataset.fallback || 0);
    if (stage === 0 && photoCredits[key]?.remote) {
      img.dataset.fallback = '1';
      img.src = photoCredits[key].remote;
    } else if (stage < 2) {
      img.dataset.fallback = '2';
      img.src = fallbackSVG(key);
      img.classList.add('image-fallback');
    }
  }, true);

  // Catch images that failed before this script finished loading.
  function checkImages() {
    $$('img[data-image]').forEach(img => {
      if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) {
        img.dispatchEvent(new Event('error'));
      }
    });
  }

  let toastTimer;
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    closeMenu();
    target.scrollIntoView({ behavior: reduced() ? 'instant' : 'smooth', block: 'start' });
    if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`);
  }

  function closeMenu(returnFocus = false) {
    const menu = $('#mobile-nav');
    const button = $('#menu-toggle');
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', t('menuOpen'));
    button.innerHTML = icon('menu');
    $('#header').classList.remove('menu-open');
    if (returnFocus) button.focus();
  }

  function toggleMenu() {
    const button = $('#menu-toggle');
    if (button.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      return;
    }
    $('#mobile-nav').hidden = false;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-label', t('menuClose'));
    button.innerHTML = icon('close');
    $('#header').classList.add('menu-open');
  }

  function renderStatic() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');
    $('meta[name="description"]').content = t('pageDesc');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    $$('[data-currency]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.currency === state.currency)));
    $$('[data-language-text]').forEach(el => {
      el.textContent = state.lang === 'en' ? 'العربية' : 'English';
      el.lang = state.lang === 'en' ? 'ar' : 'en';
    });
    $$('[data-price]').forEach(el => { el.innerHTML = money(findTour(el.dataset.price).price); });
    const words = ['marquee1', 'marquee2', 'marquee3', 'marquee4'].map(k => `<span>${esc(t(k))}</span><i>✦</i>`).join('');
    $('#marquee').innerHTML = `<div>${words.repeat(3)}</div><div>${words.repeat(3)}</div>`;
    const opened = $('#menu-toggle').getAttribute('aria-expanded') === 'true';
    if (opened) $('#menu-toggle').setAttribute('aria-label', t('menuClose'));
  }

  function renderHero() {
    const key = regionKeys[state.slide];
    const region = regions[key];
    $$('.hero-slide').forEach((el, i) => el.classList.toggle('active', i === state.slide));
    $('#hero-region').textContent = loc(region.name);
    $('#hero-tag').textContent = loc(region.tag);
    $('#hero-count').textContent = `0${state.slide + 1} / 03`;
    const min = Math.min(...tours.filter(tour => tour.region === key).map(tour => tour.price));
    $('#hero-price').innerHTML = money(min);
    const activeDot = document.activeElement?.dataset?.slideTo;
    $('#slide-dots').innerHTML = regionKeys.map((r, i) =>
      `<button type="button" data-slide-to="${i}" aria-label="${esc(t('showSlide', { name: loc(regions[r].name) }))}" aria-pressed="${i === state.slide}" class="${i === state.slide ? 'active' : ''}"><span></span></button>`
    ).join('');
    if (activeDot !== undefined) $(`[data-slide-to="${activeDot}"]`)?.focus({ preventScroll: true });
    const play = $('#slide-play');
    play.innerHTML = icon(state.playing ? 'pause' : 'play');
    play.setAttribute('aria-label', t(state.playing ? 'pause' : 'play'));
    play.hidden = reduced();
  }

  let slideTimer;
  function scheduleSlides() {
    clearInterval(slideTimer);
    if (!state.playing || reduced()) return;
    slideTimer = setInterval(() => {
      if (document.hidden || $('#modal').open || $('#header').classList.contains('menu-open')) return;
      if ($('.hero-card').matches(':hover') || $('.hero-card').contains(document.activeElement)) return;
      state.slide = (state.slide + 1) % regionKeys.length;
      renderHero();
    }, 7000);
  }

  function renderDestinations() {
    $('#destination-grid').innerHTML = regionKeys.map((key, i) => {
      const r = regions[key];
      const min = Math.min(...tours.filter(tour => tour.region === key).map(tour => tour.price));
      return `<article class="destination-card tilt reveal is-visible">
        ${imageHTML(r.image, loc(r.name))}
        <div class="destination-shade"></div>
        <span class="destination-number" dir="ltr">0${i + 1}</span>
        <span class="destination-location">${icon('pin')}${esc(loc(r.location))}</span>
        <div class="destination-content">
          <p class="destination-tag">${esc(loc(r.tag))}</p>
          <h3>${esc(loc(r.name))}</h3>
          <p class="destination-desc">${esc(loc(r.desc))}</p>
          <div class="destination-bottom">
            <div><small>${esc(t('from'))}</small> <strong>${money(min)}</strong></div>
            <a href="#tours" class="circle-btn" data-region-link="${key}" aria-label="${esc(t('exploreRegion') + ': ' + loc(r.name))}">${icon('arrow', 'directional')}</a>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  function normalize(value) {
    return String(value).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').trim();
  }

  function filteredTours() {
    let list = tours.filter(tour => {
      if (state.region === 'saved' && !state.saved.has(tour.id)) return false;
      if (!['all', 'saved'].includes(state.region) && tour.region !== state.region) return false;
      if (state.category !== 'all' && tour.category !== state.category) return false;
      if (state.query.trim()) {
        const haystack = normalize([
          ...Object.values(tour.title), ...Object.values(tour.desc),
          ...Object.values(regions[tour.region].name), ...Object.values(categories[tour.category]),
          tour.region === 'damaniyat' ? 'Dimaniyat Daymaniyat Damaniyat' : ''
        ].join(' '));
        return normalize(state.query).split(/\s+/).every(word => haystack.includes(word));
      }
      return true;
    });
    if (state.sort === 'low') list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === 'high') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }

  function saveButton(tour, detailed = false) {
    const saved = state.saved.has(tour.id);
    const label = t(saved ? 'unsave' : 'save', { name: loc(tour.title) });
    return `<button type="button" class="${detailed ? 'detail-save' : 'save-btn'} ${saved ? 'saved' : ''}" data-save="${tour.id}" aria-pressed="${saved}" aria-label="${esc(label)}">${icon('heart')}${detailed ? `<span>${esc(t(saved ? 'savedButton' : 'closeSaved'))}</span>` : ''}</button>`;
  }

  function renderFilters() {
    const filters = ['all', ...regionKeys, 'saved'];
    $('#region-filters').innerHTML = filters.map(key => {
      const label = key === 'all' ? t('all') : key === 'saved' ? t('saved') : loc(regions[key].name);
      return `<button type="button" class="filter-chip ${state.region === key ? 'active' : ''}" data-filter="${key}" aria-pressed="${state.region === key}">${key === 'saved' ? icon('heart') : ''}${esc(label)}${key === 'saved' ? `<span class="saved-count">${state.saved.size}</span>` : ''}</button>`;
    }).join('');
    $('#category-filter').innerHTML = `<option value="all">${esc(t('allCategories'))}</option>` +
      Object.entries(categories).map(([key, value]) => `<option value="${key}">${esc(loc(value))}</option>`).join('');
    $('#category-filter').value = state.category;
    $('#sort-filter').innerHTML = [['featured', 'sortFeatured'], ['low', 'sortLow'], ['high', 'sortHigh']]
      .map(([key, label]) => `<option value="${key}">${esc(t(label))}</option>`).join('');
    $('#sort-filter').value = state.sort;
  }

  function renderTours(animate = false) {
    const list = filteredTours();
    $('#tour-grid').innerHTML = list.map((tour, i) => `
      <article class="tour-card tilt ${animate ? 'card-enter' : ''}" style="--index:${i}" data-tour="${tour.id}">
        <div class="tour-image">
          ${imageHTML(tour.image, loc(tour.title), tour.id === 'dune-adventure' ? 'crop-dunes' : tour.id === 'sunrise-walk' ? 'crop-sunrise' : '')}
          <span class="tour-category">${esc(loc(categories[tour.category]))}</span>
          ${saveButton(tour)}
          ${tour.badge ? `<span class="tour-badge">${esc(loc(tour.badge))}</span>` : ''}
        </div>
        <div class="tour-body">
          <div class="tour-meta"><span>${icon('pin')}${esc(regionName(tour.region))}</span><span>${icon('clock')}${esc(loc(tour.duration))}</span></div>
          <h3><button type="button" data-detail="${tour.id}">${esc(loc(tour.title))}</button></h3>
          <p class="tour-desc">${esc(loc(tour.desc))}</p>
          <div class="tour-price"><div><small>${esc(t('samplePrice'))}</small><strong>${money(tour.price)}</strong></div></div>
          <div class="tour-actions">
            <button type="button" class="details-link" data-detail="${tour.id}">${esc(t('viewDetails'))}${icon('arrow', 'directional')}</button>
            <button type="button" class="book-small" data-book="${tour.id}">${esc(t('bookDemo'))}</button>
          </div>
        </div>
      </article>`).join('');
    $('#results-count').textContent = list.length === 1 ? t('resultOne') : t('results', { n: list.length });
    const active = state.region !== 'all' || state.category !== 'all' || state.query.trim() || state.sort !== 'featured';
    $('#reset-filters').hidden = !active;
    $('#empty-state').hidden = list.length !== 0;
    $('#empty-title').textContent = t(state.region === 'saved' ? 'emptySavedTitle' : 'emptyTitle');
    $('#empty-text').textContent = t(state.region === 'saved' ? 'emptySavedText' : 'emptyText');
  }

  function renderGallery() {
    $('#gallery-grid').innerHTML = gallery.map((item, i) => `
      <button type="button" class="gallery-item gallery-${i}" data-gallery="${i}" aria-label="${esc(t('openPhoto', { name: loc(item.caption) }))}">
        ${imageHTML(item.image, loc(item.caption))}
        <span class="gallery-caption"><small>${esc(regionName(item.region))}</small><strong>${esc(loc(item.caption))}</strong></span>
        <span class="gallery-expand">${icon('expand')}</span>
      </button>`).join('');
  }

  function renderFAQ() {
    $('#faq-list').innerHTML = faqs.map((faq, i) => `
      <div class="faq-item ${state.faq === i ? 'open' : ''}">
        <h3><button type="button" id="faq-button-${i}" data-faq="${i}" aria-expanded="${state.faq === i}" aria-controls="faq-panel-${i}">
          <span>${esc(loc(faq.q))}</span>${icon('plus')}
        </button></h3>
        <div class="faq-panel" id="faq-panel-${i}" role="region" aria-labelledby="faq-button-${i}" ${state.faq === i ? '' : 'inert'}>
          <div><p>${esc(loc(faq.a))}</p></div>
        </div>
      </div>`).join('');
  }

  function detailHTML(id) {
    const tour = findTour(id);
    const r = regions[tour.region];
    return `
      <div class="detail-image">${imageHTML(tour.image, loc(tour.title))}<span class="tour-category">${esc(regionName(tour.region))}</span></div>
      <div class="modal-body">
        <div class="detail-heading">
          <div><div class="tour-meta"><span>${icon('clock')}${esc(loc(tour.duration))}</span>${r ? `<span>${icon('calendar')}${esc(t('bestTime'))}: ${esc(loc(r.season))}</span>` : ''}</div>
          <h2 id="modal-title">${esc(loc(tour.title))}</h2></div>
          ${tour.id !== 'grand-oman' ? saveButton(tour, true) : ''}
        </div>
        <p class="detail-description">${esc(loc(tour.long))}</p>
        <div class="detail-columns">
          <div><h3>${esc(t('highlights'))}</h3><ul class="check-list">${tour.highlights.map(h => `<li>${icon('check')}<span>${esc(loc(h))}</span></li>`).join('')}</ul></div>
          <div><h3>${esc(t('included'))}</h3><ul class="check-list">${tour.included.map(h => `<li>${icon('check')}<span>${esc(loc(h))}</span></li>`).join('')}</ul></div>
        </div>
        <div class="good-to-know"><h3>${esc(t('goodToKnow'))}</h3><p>${esc(loc(tour.bring))}</p></div>
        <div class="detail-footer">
          <div><small>${esc(t('samplePrice'))}</small><strong>${money(tour.price)}</strong></div>
          <button type="button" class="btn btn-dark" data-book="${tour.id}">${esc(t('bookDemo'))}${icon('arrow', 'directional')}</button>
        </div>
      </div>`;
  }

  function galleryHTML(index) {
    const item = gallery[index];
    return `<div class="lightbox">
      <h2 id="modal-title" class="sr-only">${esc(t('galleryTitleModal'))}</h2>
      <div class="lightbox-image">${imageHTML(item.image, loc(item.caption))}</div>
      <div class="lightbox-bar">
        <button type="button" class="circle-btn dark" data-gallery-step="-1" aria-label="${esc(t('prevPhoto'))}">${icon('arrow', 'previous-arrow')}</button>
        <div aria-live="polite"><small>${esc(regionName(item.region))} · <bdi>${index + 1} / ${gallery.length}</bdi></small><p>${esc(loc(item.caption))}</p></div>
        <button type="button" class="circle-btn dark" data-gallery-step="1" aria-label="${esc(t('nextPhoto'))}">${icon('arrow', 'directional')}</button>
      </div>
    </div>`;
  }

  function creditsHTML() {
    return `<div class="modal-body"><h2 id="modal-title">${esc(t('credits'))}</h2>
      <p class="detail-description">${esc(t('creditsIntro'))}</p>
      <ul class="credits-list">
        <li>${esc(t('userPhoto'))}</li>
        ${Object.values(photoCredits).map(c => `<li><a href="${esc(c.source)}" target="_blank" rel="noopener noreferrer"><bdi>${esc(c.title)}</bdi></a><span>${esc(t('photoBy'))} <bdi>${esc(c.artist)}</bdi> · <a href="${esc(c.licenseUrl)}" target="_blank" rel="noopener noreferrer"><bdi>${esc(c.license)}</bdi></a></span></li>`).join('')}
      </ul></div>`;
  }

  const dialog = $('#modal');
  let returnFocus = null;

  function renderModal() {
    if (!state.modal) return;
    const m = state.modal;
    dialog.dataset.view = m.type;
    const content = {
      detail: () => detailHTML(m.id),
      gallery: () => galleryHTML(m.index),
      credits: creditsHTML
    }[m.type]();
    $('#modal-content').innerHTML = content;
  }

  function openModal(modal, trigger = document.activeElement) {
    closeMenu();
    if (!dialog.open) returnFocus = trigger;
    state.modal = modal;
    renderModal();
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    dialog.scrollTop = 0;
    $('#modal-close').focus({ preventScroll: true });
  }

  function focusDescriptor(el) {
    if (!el || !(el instanceof HTMLElement)) return null;
    if (el.id) return `#${CSS.escape(el.id)}`;
    for (const attr of ['data-filter', 'data-save', 'data-detail', 'data-book', 'data-gallery', 'data-faq', 'data-region-link', 'data-currency']) {
      if (el.hasAttribute(attr)) {
        const scope = el.closest('#modal') ? '#modal ' : el.closest('.tour-card') ? `.tour-card[data-tour="${el.closest('.tour-card').dataset.tour}"] ` : '';
        return `${scope}[${attr}="${CSS.escape(el.getAttribute(attr))}"]`;
      }
    }
    if (el.hasAttribute('data-language')) return el.closest('#modal') ? '#modal [data-language]' : '#header [data-language]';
    return null;
  }

  function restoreFocus(descriptor, fallback = '#tours') {
    const candidates = descriptor ? $$(descriptor) : [];
    const target = candidates.find(el => el.getClientRects().length && (!dialog.open || dialog.contains(el)));
    if (target) target.focus({ preventScroll: true });
    else if (fallback) {
      const el = $(fallback);
      if (el) {
        if (!el.matches('a,button,input,select,textarea,[tabindex]')) el.setAttribute('tabindex', '-1');
        el.focus({ preventScroll: true });
      }
    }
  }

  dialog.addEventListener('close', () => {
    // Ignore a queued close event if another dialog was opened meanwhile.
    if (dialog.open) return;
    document.body.classList.remove('modal-open');
    state.modal = null;
    $('#modal-content').innerHTML = '';
    restoreFocus(focusDescriptor(returnFocus), '#tours');
  });

  function closeModal() {
    if (dialog.open) dialog.close();
  }

  let backdropDown = false;
  dialog.addEventListener('pointerdown', e => { backdropDown = e.target === dialog; });
  dialog.addEventListener('click', e => {
    if (e.target !== dialog || !backdropDown) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) closeModal();
  });

  function renderAll() {
    renderStatic();
    renderHero();
    renderDestinations();
    renderFilters();
    renderTours();
    renderGallery();
    renderFAQ();
  }

  function changePreferences(kind, value) {
    if (kind === 'lang') state.lang = state.lang === 'en' ? 'ar' : 'en';
    else state.currency = value;
    const focus = focusDescriptor(document.activeElement);
    const selection = document.activeElement;
    let selectionRange = null;
    if (selection && ['text', 'search', 'email', 'textarea'].includes(selection.type)) {
      try { selectionRange = [selection.selectionStart, selection.selectionEnd]; } catch {}
    }
    const scroll = dialog.scrollTop;
    writeStore('safar-preferences', { lang: state.lang, currency: state.currency });

    if (kind === 'lang') {
      renderAll();
      renderModal();
      $('#toast').classList.remove('show');
    } else {
      renderStatic();
      renderHero();
      renderDestinations();
      renderTours();
      if (state.modal) renderModal();
    }
    dialog.scrollTop = scroll;
    if (focus) restoreFocus(focus, dialog.open ? '#modal-close' : null);
    if (selectionRange && document.activeElement?.id === selection.id) {
      try { document.activeElement.setSelectionRange(...selectionRange); } catch {}
    }
    if (!reduced()) {
      $$('.price-value').forEach(el => {
        if (kind === 'currency') el.animate(
          [{ opacity: .25, transform: 'translateY(5px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 350, easing: 'ease-out' }
        );
      });
    }
  }

  function resetFilters() {
    state.region = 'all';
    state.category = 'all';
    state.sort = 'featured';
    state.query = '';
    $('#search').value = '';
    renderFilters();
    renderTours(true);
  }

  function setRegion(region) {
    state.region = region;
    state.category = 'all';
    state.query = '';
    $('#search').value = '';
    renderFilters();
    renderTours(true);
    scrollToSection('tours');
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target) return;

    if (target.hasAttribute('data-currency')) {
      changePreferences('currency', target.dataset.currency);
      return;
    }
    if (target.hasAttribute('data-language')) {
      changePreferences('lang');
      return;
    }
    if (target.matches('[data-close], #modal-close')) {
      closeModal();
      return;
    }
    if (target.dataset.regionLink) {
      event.preventDefault();
      setRegion(target.dataset.regionLink);
      return;
    }
    if (target.matches('a[href^="#"]')) {
      const id = target.getAttribute('href').slice(1);
      if (document.getElementById(id)) {
        event.preventDefault();
        scrollToSection(id);
        if (target.classList.contains('skip-link')) {
          $('#main').setAttribute('tabindex', '-1');
          $('#main').focus({ preventScroll: true });
        }
      }
      return;
    }
    if (target.dataset.filter) {
      state.region = target.dataset.filter;
      renderFilters();
      renderTours(true);
      restoreFocus(`[data-filter="${state.region}"]`);
      return;
    }
    if (target.dataset.save) {
      const id = target.dataset.save;
      const wasSaved = state.saved.has(id);
      if (wasSaved) state.saved.delete(id);
      else state.saved.add(id);
      writeStore('safar-saved', [...state.saved]);
      const descriptor = focusDescriptor(target);
      renderFilters();
      renderTours();
      if (state.modal?.type === 'detail') {
        const old = $('#modal [data-save]');
        if (old) old.outerHTML = saveButton(findTour(id), true);
      }
      restoreFocus(descriptor, dialog.open ? '#modal-close' : '[data-filter="saved"]');
      toast(t(wasSaved ? 'removedToast' : 'savedToast'));
      return;
    }
    if (target.dataset.detail) {
      openModal({ type: 'detail', id: target.dataset.detail }, target);
      return;
    }
    if (target.dataset.book) {
      location.assign('booking.html?tour=' + encodeURIComponent(target.dataset.book));
      return;
    }
    if (target.dataset.gallery !== undefined) {
      openModal({ type: 'gallery', index: Number(target.dataset.gallery) }, target);
      return;
    }
    if (target.dataset.galleryStep) {
      changeGallery(Number(target.dataset.galleryStep));
      return;
    }
    if (target.dataset.faq !== undefined) {
      const index = Number(target.dataset.faq);
      state.faq = state.faq === index ? null : index;
      $$('.faq-item').forEach((item, i) => {
        const open = state.faq === i;
        item.classList.toggle('open', open);
        $('button', item).setAttribute('aria-expanded', String(open));
        $('.faq-panel', item).inert = !open;
      });
      return;
    }
    if (target.dataset.slideTo !== undefined) {
      state.slide = Number(target.dataset.slideTo);
      renderHero();
      scheduleSlides();
    }
  });

  function changeGallery(step) {
    if (state.modal?.type !== 'gallery') return;
    state.modal.index = (state.modal.index + step + gallery.length) % gallery.length;
    renderModal();
    $(`[data-gallery-step="${step}"]`)?.focus({ preventScroll: true });
  }

  $('#search').addEventListener('input', event => {
    state.query = event.target.value;
    renderTours();
  });
  $('#category-filter').addEventListener('change', event => {
    state.category = event.target.value;
    renderTours(true);
  });
  $('#sort-filter').addEventListener('change', event => {
    state.sort = event.target.value;
    renderTours(true);
  });
  ['#reset-filters', '#empty-reset'].forEach(selector => $(selector).addEventListener('click', () => {
    resetFilters();
    $('#search').focus({ preventScroll: true });
  }));

  $('#menu-toggle').addEventListener('click', toggleMenu);
  $('#hero-explore').addEventListener('click', () => setRegion(regionKeys[state.slide]));
  $('#slide-play').addEventListener('click', () => {
    state.playing = !state.playing;
    renderHero();
    scheduleSlides();
  });
  $('#credits-open').addEventListener('click', event => openModal({ type: 'credits' }, event.currentTarget));
  $('#back-to-top').addEventListener('click', () => scrollToSection('home'));

  document.addEventListener('click', event => {
    if (!event.composedPath().includes($('#header')) && !$('#mobile-nav').hidden) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !$('#mobile-nav').hidden) closeMenu(true);
    if (state.modal?.type === 'gallery' && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      const forward = state.lang === 'ar' ? 'ArrowLeft' : 'ArrowRight';
      changeGallery(event.key === forward ? 1 : -1);
    }
  });

  let touchStart = null;
  dialog.addEventListener('touchstart', event => {
    if (state.modal?.type === 'gallery') touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  dialog.addEventListener('touchend', event => {
    if (!touchStart || state.modal?.type !== 'gallery') return;
    const dx = event.changedTouches[0].clientX - touchStart.x;
    const dy = event.changedTouches[0].clientY - touchStart.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      const step = (dx < 0 ? 1 : -1) * (state.lang === 'ar' ? -1 : 1);
      changeGallery(step);
    }
    touchStart = null;
  }, { passive: true });

  window.matchMedia('(min-width: 1181px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  // Scroll effects, active navigation, and reveal animations.
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    $('#scroll-progress').style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    $('#header').classList.toggle('scrolled', y > 60);
    $('#back-to-top').hidden = y < 650;
    if (!reduced()) {
      if (y < window.innerHeight * 1.3) $('#hero-media').style.transform = `translateY(${y * .18}px)`;
      const journey = $('#journey').getBoundingClientRect();
      if (journey.bottom > 0 && journey.top < window.innerHeight) {
        $('#journey-bg').style.transform = `translateY(${(journey.top - window.innerHeight / 2) * -.08}px)`;
      }
    }
    let current = '';
    for (const id of ['destinations', 'tours', 'journey', 'gallery', 'faq']) {
      const el = document.getElementById(id);
      if (el.getBoundingClientRect().top <= 180) current = id;
    }
    $$('[data-nav]').forEach(link => {
      const active = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .08, rootMargin: '0px 0px -20px 0px' }) : null;

  $$('.reveal').forEach(el => {
    if (revealObserver && !reduced()) revealObserver.observe(el);
    else el.classList.add('is-visible');
  });

  const counterObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      counterObserver.unobserve(entry.target);
      if (reduced()) return;
      const el = entry.target;
      const end = Number(el.dataset.count);
      const start = performance.now();
      function frame(now) {
        const progress = Math.min(1, (now - start) / 1100);
        el.textContent = reduced() ? end : Math.max(1, Math.round(end * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }, { threshold: .5 }) : null;
  $$('[data-count]').forEach(el => counterObserver?.observe(el));

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  document.addEventListener('pointermove', event => {
    if (!finePointer.matches || reduced()) return;
    const card = event.target.closest('.tilt');
    if (card) {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--rx', `${(.5 - y) * 4}deg`);
      card.style.setProperty('--ry', `${(x - .5) * 4}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
    }
    const magnetic = event.target.closest('.magnetic');
    if (magnetic) {
      const rect = magnetic.getBoundingClientRect();
      magnetic.style.setProperty('--tx', `${(event.clientX - rect.left - rect.width / 2) * .08}px`);
      magnetic.style.setProperty('--ty', `${(event.clientY - rect.top - rect.height / 2) * .12}px`);
    }
  });
  document.addEventListener('pointerout', event => {
    const card = event.target.closest('.tilt, .magnetic');
    if (card && !card.contains(event.relatedTarget)) {
      ['--rx', '--ry', '--tx', '--ty'].forEach(prop => card.style.removeProperty(prop));
    }
  });

  // Subtle floating particles over the hero.
  const canvas = $('#particles');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleFrame = 0;
  let heroVisible = true;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = window.innerWidth < 700 ? 22 : 48;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.clientWidth,
      y: Math.random() * canvas.clientHeight,
      r: Math.random() * 1.5 + .4,
      speed: Math.random() * .25 + .08,
      phase: Math.random() * Math.PI * 2
    }));
  }
  function drawParticles(time) {
    particleFrame = 0;
    ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    if (reduced() || !heroVisible || document.hidden) return;
    for (const p of particles) {
      p.y -= p.speed;
      p.x += Math.sin(time / 2500 + p.phase) * .15;
      if (p.y < -5) p.y = canvas.clientHeight + 5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,239,207,${.2 + .35 * (Math.sin(time / 1200 + p.phase) + 1) / 2})`;
      ctx.fill();
    }
    particleFrame = requestAnimationFrame(drawParticles);
  }
  function startParticles() {
    if (!particleFrame && !reduced() && heroVisible && !document.hidden) particleFrame = requestAnimationFrame(drawParticles);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      heroVisible = entries[0].isIntersecting;
      startParticles();
    }).observe($('#home'));
  }
  window.addEventListener('resize', resizeCanvas);
  document.addEventListener('visibilitychange', startParticles);
  motionQuery.addEventListener('change', () => {
    if (reduced()) {
      state.playing = false;
      cancelAnimationFrame(particleFrame);
      particleFrame = 0;
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      $('#hero-media').style.transform = '';
      $('#journey-bg').style.transform = '';
      $$('.reveal').forEach(el => el.classList.add('is-visible'));
    }
    renderHero();
    scheduleSlides();
    startParticles();
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });
  window.addEventListener('storage', event => {
    if (event.key !== 'safar-preferences') return;
    const p = readStore('safar-preferences', {});
    state.lang = p.lang === 'ar' ? 'ar' : 'en';
    state.currency = p.currency === 'USD' ? 'USD' : 'OMR';
    renderAll();
    renderModal();
  });

  renderAll();
  resizeCanvas();
  startParticles();
  scheduleSlides();
  onScroll();
  checkImages();
})();
