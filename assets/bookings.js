(() => {
  'use strict';

  const words = {
    adminLink: ['Admin', 'الإدارة'],
    skip: ['Skip to content', 'انتقل إلى المحتوى'],
    brand: ['SAFAR', 'سفر'],
    brandSub: ['JOURNEYS THROUGH OMAN', 'رحلات عبر عُمان'],
    home: ['Home', 'الرئيسية'],
    myBookings: ['My bookings', 'حجوزاتي'],
    explore: ['Explore experiences', 'استكشف التجارب'],
    footer: ['Safar · Demonstration bookings. No payment is taken.', 'سفر · حجوزات تجريبية. لا يتم تحصيل أي مبلغ.'],
    navigation: ['Booking navigation', 'التنقل بين صفحات الحجز'],
    currency: ['Currency', 'العملة'],
    language: ['Switch to Arabic', 'التبديل إلى الإنجليزية'],
    eyebrow: ['Your journey through Oman', 'رحلتك عبر عُمان'],
    newTitle: ['Plan your experience', 'خطّط لتجربتك'],
    editTitle: ['Edit your booking', 'تعديل حجزك'],
    listTitle: ['My bookings', 'حجوزاتي'],
    detailTitle: ['Booking details', 'تفاصيل الحجز'],
    listIntro: ['View and manage the demonstration bookings saved in this browser.', 'اعرض الحجوزات التجريبية المحفوظة في هذا المتصفح وأدرها.'],
    formIntro: ['Choose your experience and tell us who is travelling.', 'اختر تجربتك وأخبرنا بعدد المسافرين.'],
    notice: ['This is a demonstration booking. Your details are saved in this website’s database so you and the website administrator can view the booking. No real reservation is made and no payment is taken.', 'هذا حجز تجريبي. تُحفظ بياناتك في قاعدة بيانات هذا الموقع لتتمكن أنت ومسؤول الموقع من عرض الحجز. لا يتم إنشاء حجز حقيقي ولا يتم تحصيل أي مبلغ.'],
    privacy: ['These bookings are linked to this browser. Clearing this website’s cookies will remove your access to them.', 'ترتبط هذه الحجوزات بهذا المتصفح. سيؤدي حذف ملفات تعريف الارتباط لهذا الموقع إلى فقدان إمكانية الوصول إليها.'],
    newBooking: ['New booking', 'حجز جديد'],
    experience: ['Experience', 'التجربة'],
    name: ['Full name', 'الاسم الكامل'],
    namePh: ['Enter your name', 'أدخل اسمك'],
    email: ['Email address', 'البريد الإلكتروني'],
    date: ['Travel date', 'تاريخ السفر'],
    guests: ['Travellers', 'عدد المسافرين'],
    notes: ['Special requests (optional)', 'طلبات خاصة (اختياري)'],
    notesPh: ['Any preferences or accessibility needs?', 'هل لديك تفضيلات أو احتياجات خاصة لتسهيل الرحلة؟'],
    consent: ['I agree to save these details and understand that this is a demonstration booking.', 'أوافق على حفظ هذه البيانات وأفهم أن هذا حجز تجريبي.'],
    save: ['Save demo booking', 'حفظ الحجز التجريبي'],
    saveChanges: ['Save changes', 'حفظ التغييرات'],
    saving: ['Saving…', 'جارٍ الحفظ…'],
    back: ['Back to my bookings', 'العودة إلى حجوزاتي'],
    summary: ['Trip summary', 'ملخص الرحلة'],
    unit: ['Sample price per person', 'سعر توضيحي للشخص'],
    total: ['Estimated total', 'المجموع التقديري'],
    rate: ['1 OMR = 2.6008 USD', '1 ريال عُماني = 2.6008 دولار أمريكي'],
    loading: ['Loading…', 'جارٍ التحميل…'],
    retry: ['Try again', 'حاول مرة أخرى'],
    all: ['All', 'الكل'],
    saved: ['Saved', 'محفوظ'],
    cancelled: ['Cancelled', 'ملغى'],
    past: ['Past', 'سابق'],
    search: ['Search bookings', 'ابحث في الحجوزات'],
    searchPh: ['Search by experience, reference, or name…', 'ابحث حسب التجربة أو رقم الحجز أو الاسم…'],
    empty: ['No bookings yet', 'لا توجد حجوزات بعد'],
    emptyText: ['Choose an experience and save your first demonstration booking.', 'اختر تجربة واحفظ أول حجز تجريبي لك.'],
    noResults: ['No matching bookings', 'لا توجد حجوزات مطابقة'],
    noResultsText: ['Try a different search or filter.', 'جرّب البحث بكلمات أخرى أو غيّر عامل التصفية.'],
    clear: ['Clear filters', 'مسح عوامل التصفية'],
    view: ['View booking', 'عرض الحجز'],
    edit: ['Edit booking', 'تعديل الحجز'],
    cancel: ['Cancel booking', 'إلغاء الحجز'],
    cancelQuestion: ['Cancel this demonstration booking?', 'هل تريد إلغاء هذا الحجز التجريبي؟'],
    cancelText: ['Cancelling releases the places reserved for this booking. This action cannot be undone.', 'يؤدي الإلغاء إلى تحرير الأماكن المخصصة لهذا الحجز. لا يمكن التراجع عن هذا الإجراء.'],
    keep: ['Keep booking', 'الاحتفاظ بالحجز'],
    reference: ['Booking reference', 'رقم الحجز'],
    status: ['Status', 'الحالة'],
    history: ['Booking history', 'سجل الحجز'],
    created: ['Booking saved', 'تم حفظ الحجز'],
    updated: ['Booking updated', 'تم تحديث الحجز'],
    cancelledEvent: ['Booking cancelled', 'تم إلغاء الحجز'],
    createdMsg: ['Your demonstration booking has been saved.', 'تم حفظ حجزك التجريبي.'],
    updatedMsg: ['Your changes have been saved.', 'تم حفظ تغييراتك.'],
    cancelledMsg: ['Your demonstration booking has been cancelled.', 'تم إلغاء حجزك التجريبي.'],
    availability: ['Places available on this date: {n}', 'الأماكن المتاحة في هذا التاريخ: {n}'],
    full: ['This experience is full on the selected date. Choose another date.', 'هذه التجربة مكتملة في التاريخ المحدد. اختر تاريخًا آخر.'],
    capacity: ['There are not enough places for your group on this date. Choose another date or reduce the number of travellers.', 'لا توجد أماكن كافية لمجموعتك في هذا التاريخ. اختر تاريخًا آخر أو قلل عدد المسافرين.'],
    not_found: ['This booking or experience could not be found in this browser.', 'تعذّر العثور على هذا الحجز أو هذه التجربة في هذا المتصفح.'],
    server_error: ['Unable to connect to the booking service. Please try again.', 'تعذّر الاتصال بخدمة الحجز. يُرجى المحاولة مرة أخرى.'],
    conflict: ['This booking was changed in another window. Reload it before making further changes.', 'تم تغيير هذا الحجز في نافذة أخرى. أعد تحميله قبل إجراء تغييرات أخرى.'],
    reload: ['Reload booking', 'إعادة تحميل الحجز'],
    not_editable: ['Cancelled and past bookings cannot be changed.', 'لا يمكن تغيير الحجوزات الملغاة أو السابقة.'],
    limit: ['You have reached the limit of 100 demonstration bookings for this browser.', 'لقد وصلت إلى الحد الأقصى وهو 100 حجز تجريبي لهذا المتصفح.'],
    validation: ['Please correct the highlighted fields.', 'يُرجى تصحيح الحقول المحددة.'],
    errTour: ['Choose an available experience.', 'اختر تجربة متاحة.'],
    errName: ['Enter a name between 2 and 100 characters.', 'أدخل اسمًا يتكون من حرفين إلى 100 حرف.'],
    errEmail: ['Enter a valid email address.', 'أدخل بريدًا إلكترونيًا صالحًا.'],
    errDate: ['Choose today or a future date.', 'اختر تاريخ اليوم أو تاريخًا مستقبليًا.'],
    errGuests: ['Choose a whole number of travellers from 1 to 12.', 'اختر عددًا صحيحًا من المسافرين بين 1 و12.'],
    errNotes: ['Enter no more than 500 characters.', 'أدخل 500 حرف كحد أقصى.'],
    errConsent: ['Please agree to save this demonstration booking.', 'يُرجى الموافقة على حفظ هذا الحجز التجريبي.'],
    decrease: ['Decrease travellers', 'تقليل عدد المسافرين'],
    increase: ['Increase travellers', 'زيادة عدد المسافرين'],
    combined: ['All three regions', 'المناطق الثلاث'],
    filter: ['Filter bookings by status', 'تصفية الحجوزات حسب الحالة'],
    count: ['Bookings: {n}', 'عدد الحجوزات: {n}'],
    noNotes: ['None', 'لا يوجد']
  };

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const main = $('#main');
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem('safar-preferences')) || {}; } catch {}
  const state = {
    lang: prefs.lang === 'ar' ? 'ar' : 'en',
    currency: prefs.currency === 'USD' ? 'USD' : 'OMR',
    loading: true, error: '', bookings: [], booking: null, events: [], catalog: [],
    filter: 'all', query: '', busy: false, confirmCancel: false,
    message: ['created', 'updated'].includes(params.get('result')) ? params.get('result') : '',
    availability: null
  };
  const editId = page === 'form' ? params.get('edit') : null;
  const initialTour = findTour(params.get('tour')) ? params.get('tour') : 'desert-overnight';

  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 15) | 64;
    bytes[8] = (bytes[8] & 63) | 128;
    const h = [...bytes].map(b => b.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`;
  }
  let form = { tour: initialTour, name: '', email: '', date: '', guests: '2', notes: '', consent: false };
  let errors = {};
  let requestId = uuid();
  let availabilityRequest = 0;

  function findTour(id) { return allTours.find(t => t.id === id); }
  function t(key, vars = {}) {
    let value = (words[key] || words.server_error)[state.lang === 'ar' ? 1 : 0];
    for (const [k, v] of Object.entries(vars)) value = value.replaceAll(`{${k}}`, String(v));
    return value;
  }
  const loc = value => value ? value[state.lang] : '';
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  function today() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Muscat', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const get = type => parts.find(p => p.type === type).value;
    return `${get('year')}-${get('month')}-${get('day')}`;
  }
  function money(omr) {
    const usd = state.currency === 'USD';
    const value = usd ? omr * 2.6008 : omr;
    const n = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: usd ? 2 : Number.isInteger(value) ? 0 : 3,
      maximumFractionDigits: usd ? 2 : 3
    }).format(value);
    const label = state.lang === 'ar' ? `${n} ${usd ? 'دولار' : 'ر.ع.'}` : `${usd ? 'USD' : 'OMR'} ${n}`;
    return `<bdi class="price-value">${esc(label)}</bdi>`;
  }
  function dateText(date) {
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-OM' : 'en-GB', {
      year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
    }).format(new Date(date + 'T12:00:00Z'));
  }
  function timeText(value) {
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-OM' : 'en-GB', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Muscat'
    }).format(new Date(value)) + (state.lang === 'ar' ? ' (توقيت عُمان)' : ' (Oman time)');
  }
  function region(id) { return id === 'combo' ? t('combined') : loc(regions[id]?.name); }
  function status(b) {
    return b.status === 'cancelled' ? 'cancelled' : b.date < today() ? 'past' : 'saved';
  }
  function badge(b) {
    const s = status(b);
    return `<span class="bp-status bp-${s}">${esc(t(s))}</span>`;
  }
  function editable(b) { return b.status === 'saved' && b.date >= today(); }
  function image(tour, alt) {
    return `<img src="assets/images/${esc(tour?.image || 'wahiba-sands')}.jpg" data-image="${esc(tour?.image || 'wahiba-sands')}" alt="${esc(alt)}">`;
  }
  function detailURL(id, result = '') {
    return `booking-details.html?id=${encodeURIComponent(id)}${result ? '&result=' + result : ''}`;
  }
  function unitPrice(id) {
    if (editId && state.booking?.tour === id) return state.booking.unitPrice;
    return state.catalog.find(item => item.id === id)?.price ?? findTour(id)?.price ?? 0;
  }

  async function api(url, options = {}) {
    let response;
    try {
      response = await fetch(url, {
        credentials: 'same-origin',
        cache: 'no-store',
        ...options,
        headers: options.body ? { 'Content-Type': 'application/json', 'X-Safar-Request': '1' } : {}
      });
    } catch {
      throw Object.assign(new Error('server_error'), { code: 'server_error' });
    }
    let data;
    try { data = await response.json(); }
    catch { throw Object.assign(new Error('server_error'), { code: 'server_error' }); }
    if (!response.ok) throw Object.assign(new Error(data.error), { code: data.error, fields: data.fields });
    return data;
  }

  function heading(title, intro = '', action = '') {
    return `<div class="bp-heading"><div><div class="eyebrow">${esc(t('eyebrow'))}</div><h1>${esc(t(title))}</h1>${intro ? `<p>${esc(t(intro))}</p>` : ''}</div>${action}</div>`;
  }

  function field(key, type = 'text', extra = '') {
    return `<div class="field"><label for="bp-${key}">${esc(t(key))}</label>
      <input id="bp-${key}" name="${key}" type="${type}" required value="${esc(form[key])}"
      aria-invalid="${Boolean(errors[key])}" aria-describedby="bp-error-${key}" ${extra}>
      <span class="field-error" id="bp-error-${key}">${errors[key] ? esc(t(errors[key])) : ''}</span></div>`;
  }

  function summaryHTML() {
    const tour = findTour(form.tour) || allTours[0];
    const valid = /^\d+$/.test(String(form.guests)) && Number(form.guests) >= 1 && Number(form.guests) <= 12;
    const unit = unitPrice(form.tour);
    return `<div class="bp-summary-image">${image(tour, loc(tour.title))}</div>
      <div class="bp-summary-body">
        <div class="eyebrow">${esc(region(tour.region))}</div>
        <h2>${esc(loc(tour.title))}</h2>
        <p class="muted">${esc(loc(tour.duration))}</p>
        <dl class="bp-summary-list">
          <div><dt>${esc(t('unit'))}</dt><dd>${money(unit)}</dd></div>
          <div><dt>${esc(t('guests'))}</dt><dd>${valid ? esc(form.guests) : '—'}</dd></div>
          ${form.date && !Number.isNaN(new Date(form.date + 'T12:00:00Z').getTime()) ? `<div><dt>${esc(t('date'))}</dt><dd>${esc(dateText(form.date))}</dd></div>` : ''}
          <div class="bp-total"><dt>${esc(t('total'))}</dt><dd>${valid ? money(unit * Number(form.guests)) : '—'}</dd></div>
        </dl>
        <p class="bp-small">${esc(t('rate'))}</p>
      </div>`;
  }

  function availabilityText() {
    if (!state.availability) return '';
    return state.availability.remaining === 0 ? t('full') : t('availability', { n: state.availability.remaining });
  }

  function formHTML() {
    const back = editId ? detailURL(editId) : 'bookings.html';
    return heading(editId ? 'editTitle' : 'newTitle', 'formIntro') +
      `<div class="bp-form-layout">
        <section class="bp-panel">
          <div class="demo-notice">${esc(t('notice'))}</div>
          <div id="bp-form-error" class="bp-error" role="alert">${state.error ? esc(t(state.error)) : ''}</div>
          ${state.error === 'conflict' ? `<button type="button" class="text-button" data-action="reload">${esc(t('reload'))}</button>` : ''}
          <form id="bp-form" novalidate>
            <fieldset ${state.busy ? 'disabled' : ''}>
              <div class="form-grid">
                <div class="field full"><label for="bp-tour">${esc(t('experience'))}</label>
                  <select id="bp-tour" name="tour" aria-invalid="${Boolean(errors.tour)}" aria-describedby="bp-error-tour">
                    ${allTours.filter(tour => state.catalog.some(c => c.id === tour.id)).map(tour =>
                      `<option value="${esc(tour.id)}" ${form.tour === tour.id ? 'selected' : ''}>${esc(loc(tour.title))} — ${esc(region(tour.region))}</option>`
                    ).join('')}
                  </select><span class="field-error" id="bp-error-tour">${errors.tour ? esc(t(errors.tour)) : ''}</span>
                </div>
                ${field('name', 'text', `autocomplete="name" maxlength="100" placeholder="${esc(t('namePh'))}"`)}
                ${field('email', 'email', 'autocomplete="email" maxlength="150" dir="ltr" placeholder="name@example.com"')}
                <div>${field('date', 'date', `min="${today()}"`)}<p id="bp-availability" class="bp-availability" aria-live="polite">${esc(availabilityText())}</p></div>
                <div class="field"><label for="bp-guests">${esc(t('guests'))}</label>
                  <div class="guest-control">
                    <button type="button" data-step="-1" aria-label="${esc(t('decrease'))}" ${Number(form.guests) <= 1 ? 'disabled' : ''}>−</button>
                    <input id="bp-guests" name="guests" type="number" min="1" max="12" step="1" required value="${esc(form.guests)}" aria-invalid="${Boolean(errors.guests)}" aria-describedby="bp-error-guests">
                    <button type="button" data-step="1" aria-label="${esc(t('increase'))}" ${Number(form.guests) >= 12 ? 'disabled' : ''}>+</button>
                  </div>
                  <span class="field-error" id="bp-error-guests">${errors.guests ? esc(t(errors.guests)) : ''}</span>
                </div>
                <div class="field full"><label for="bp-notes">${esc(t('notes'))}</label>
                  <textarea id="bp-notes" name="notes" rows="3" maxlength="500" placeholder="${esc(t('notesPh'))}" aria-invalid="${Boolean(errors.notes)}" aria-describedby="bp-error-notes">${esc(form.notes)}</textarea>
                  <span class="field-error" id="bp-error-notes">${errors.notes ? esc(t(errors.notes)) : ''}</span>
                </div>
                <div class="field full">
                  <label class="consent"><input type="checkbox" id="bp-consent" name="consent" ${form.consent ? 'checked' : ''} aria-invalid="${Boolean(errors.consent)}" aria-describedby="bp-error-consent"><span>${esc(t('consent'))}</span></label>
                  <span class="field-error" id="bp-error-consent">${errors.consent ? esc(t(errors.consent)) : ''}</span>
                </div>
              </div>
              <div class="bp-actions bp-form-actions">
                <a class="text-button" href="${esc(back)}">${esc(t(editId ? 'detailTitle' : 'back'))}</a>
                <button type="submit" class="btn btn-dark">${esc(t(state.busy ? 'saving' : editId ? 'saveChanges' : 'save'))}</button>
              </div>
            </fieldset>
          </form>
        </section>
        <aside class="bp-panel bp-summary" aria-label="${esc(t('summary'))}" id="bp-summary">${summaryHTML()}</aside>
      </div>`;
  }

  function listHTML() {
    const query = formNormalize(state.query);
    const list = state.bookings.filter(b => {
      if (state.filter !== 'all' && status(b) !== state.filter) return false;
      return !query || formNormalize([b.reference, b.title.en, b.title.ar, b.name, b.email].join(' ')).includes(query);
    });
    let content;
    if (!state.bookings.length) {
      content = `<div class="empty-state"><h2>${esc(t('empty'))}</h2><p>${esc(t('emptyText'))}</p><a class="btn btn-dark" href="booking.html">${esc(t('newBooking'))}</a></div>`;
    } else if (!list.length) {
      content = `<div class="empty-state"><h2>${esc(t('noResults'))}</h2><p>${esc(t('noResultsText'))}</p><button type="button" class="btn btn-dark" data-action="clear">${esc(t('clear'))}</button></div>`;
    } else {
      content = `<div class="bp-list">${list.map(b => `
        <article class="bp-panel bp-card">
          <a class="bp-card-image" href="${detailURL(b.id)}" tabindex="-1" aria-hidden="true">${image(findTour(b.tour), '')}</a>
          <div class="bp-card-body">
            <div class="bp-card-top"><span class="bp-reference"><bdi>${esc(b.reference)}</bdi></span>${badge(b)}</div>
            <h2><a href="${detailURL(b.id)}">${esc(loc(b.title))}</a></h2>
            <p class="muted">${esc(region(b.region))}</p>
            <div class="bp-card-meta"><span>${esc(dateText(b.date))}</span><span>${esc(t('guests'))}: ${b.guests}</span></div>
          </div>
          <div class="bp-card-end"><div><small>${esc(t('total'))}</small><strong>${money(b.total)}</strong></div>
            <a class="btn btn-dark" href="${detailURL(b.id)}">${esc(t('view'))}</a></div>
        </article>`).join('')}</div>`;
    }
    return heading('listTitle', 'listIntro', `<a class="btn btn-dark" href="booking.html">${esc(t('newBooking'))}</a>`) +
      `<div class="bp-panel bp-filters">
        <div class="bp-filter-buttons" role="group" aria-label="${esc(t('filter'))}">
          ${['all', 'saved', 'cancelled', 'past'].map(f => `<button type="button" class="filter-chip ${state.filter === f ? 'active' : ''}" data-filter="${f}" aria-pressed="${state.filter === f}">${esc(t(f))}</button>`).join('')}
        </div>
        <label class="bp-search"><span class="sr-only">${esc(t('search'))}</span><input id="bp-search" type="search" value="${esc(state.query)}" placeholder="${esc(t('searchPh'))}"></label>
      </div>
      <p class="bp-small bp-count" role="status">${esc(t('count', { n: list.length }))}</p>
      ${content}
      <p class="bp-small bp-privacy">${esc(t('privacy'))}</p>`;
  }

  function formNormalize(value) {
    return String(value).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F]/g, '').trim();
  }

  function detailHTML() {
    const b = state.booking;
    const tour = findTour(b.tour);
    const rows = [
      ['reference', `<bdi>${esc(b.reference)}</bdi>`],
      ['status', badge(b)],
      ['experience', esc(loc(b.title))],
      ['date', esc(dateText(b.date))],
      ['guests', esc(b.guests)],
      ['name', `<bdi>${esc(b.name)}</bdi>`],
      ['email', `<bdi dir="ltr">${esc(b.email)}</bdi>`],
      ['notes', b.notes ? `<bdi class="bp-notes">${esc(b.notes)}</bdi>` : esc(t('noNotes'))],
      ['unit', money(b.unitPrice)],
      ['total', `<strong>${money(b.total)}</strong>`]
    ];
    return `<a class="text-button bp-back" href="bookings.html">${esc(t('back'))}</a>` +
      heading('detailTitle') +
      (state.message ? `<div class="bp-success" role="status">${esc(t(state.message + 'Msg'))}</div>` : '') +
      (state.error ? `<div class="bp-error" role="alert">${esc(t(state.error))}</div>` : '') +
      (state.error === 'conflict' ? `<button type="button" class="text-button" data-action="reload">${esc(t('reload'))}</button>` : '') +
      `<div class="bp-detail-layout">
        <section class="bp-panel bp-detail">
          <div class="bp-detail-image">${image(tour, loc(b.title))}</div>
          <div class="bp-detail-body">
            <div class="eyebrow">${esc(region(b.region))}</div>
            <h2>${esc(loc(b.title))}</h2>
            <dl class="bp-details">${rows.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${v}</dd></div>`).join('')}</dl>
            ${editable(b) ? (state.confirmCancel ? `
              <div class="bp-cancel" role="group" aria-labelledby="cancel-question">
                <h3 id="cancel-question">${esc(t('cancelQuestion'))}</h3>
                <p>${esc(t('cancelText'))}</p>
                <div class="bp-actions">
                  <button type="button" class="btn bp-outline" data-action="keep" ${state.busy ? 'disabled' : ''}>${esc(t('keep'))}</button>
                  <button type="button" class="btn bp-danger" data-action="confirm-cancel" ${state.busy ? 'disabled' : ''}>${esc(t(state.busy ? 'saving' : 'cancel'))}</button>
                </div>
              </div>` : `
              <div class="bp-actions">
                <a class="btn btn-dark" href="booking.html?edit=${encodeURIComponent(b.id)}">${esc(t('edit'))}</a>
                <button type="button" class="btn bp-outline" data-action="cancel">${esc(t('cancel'))}</button>
              </div>`) : `<p class="muted">${esc(t('not_editable'))}</p>`}
          </div>
        </section>
        <aside>
          <section class="bp-panel bp-history"><h2>${esc(t('history'))}</h2>
            <ol>${state.events.map(e => `<li><strong>${esc(t(e.type === 'cancelled' ? 'cancelledEvent' : e.type))}</strong><time>${esc(timeText(e.createdAt))}</time></li>`).join('')}</ol>
          </section>
          <p class="bp-small bp-privacy">${esc(t('notice'))}</p>
        </aside>
      </div>`;
  }

  function render() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-b]').forEach(el => { el.textContent = t(el.dataset.b); });
    $$('[data-currency]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.currency === state.currency)));
    $('#bp-language').textContent = state.lang === 'en' ? 'العربية' : 'English';
    $('#bp-language').setAttribute('aria-label', t('language'));
    $('#bp-currency').setAttribute('aria-label', t('currency'));
    $('#bp-nav').setAttribute('aria-label', t('navigation'));
    const title = page === 'list' ? 'listTitle' : page === 'detail' ? 'detailTitle' : editId ? 'editTitle' : 'newTitle';
    document.title = `${t(title)} — ${t('brand')}`;

    if (state.loading) {
      main.innerHTML = `<div class="bp-loading" role="status">${esc(t('loading'))}</div>`;
    } else if (state.loadFailed) {
      main.innerHTML = `<div class="empty-state"><h1 class="bp-error-title">${esc(t(state.error))}</h1>
        <div class="bp-actions bp-center">${state.error !== 'not_found' ? `<button type="button" class="btn btn-dark" data-action="reload">${esc(t('retry'))}</button>` : ''}
        <a class="btn bp-outline" href="bookings.html">${esc(t('back'))}</a></div></div>`;
    } else {
      main.innerHTML = page === 'form' ? formHTML() : page === 'list' ? listHTML() : detailHTML();
    }
  }

  async function load() {
    state.loading = true;
    state.loadFailed = false;
    state.error = '';
    render();
    try {
      if (page === 'list') {
        state.bookings = (await api('/api/bookings')).bookings;
      } else if (page === 'detail') {
        const data = await api('/api/bookings/' + encodeURIComponent(params.get('id') || ''));
        state.booking = data.booking;
        state.events = data.events;
      } else {
        state.catalog = (await api('/api/tours')).tours;
        if (editId !== null) {
          const data = await api('/api/bookings/' + encodeURIComponent(editId));
          state.booking = data.booking;
          if (!editable(data.booking)) throw Object.assign(new Error('not_editable'), { code: 'not_editable' });
          const b = data.booking;
          form = { tour: b.tour, name: b.name, email: b.email, date: b.date, guests: String(b.guests), notes: b.notes, consent: false };
          errors = {};
        }
      }
    } catch (error) {
      state.loadFailed = true;
      state.error = error.code || 'server_error';
    }
    state.loading = false;
    render();
    if (page === 'form' && !state.loadFailed) updateAvailability();
  }

  function capture() {
    const el = $('#bp-form');
    if (!el) return;
    for (const key of ['tour', 'name', 'email', 'date', 'guests', 'notes']) form[key] = el.elements[key].value;
    form.consent = el.elements.consent.checked;
  }

  async function updateAvailability() {
    const current = ++availabilityRequest;
    state.availability = null;
    if ($('#bp-availability')) $('#bp-availability').textContent = '';
    if (!form.date) return;
    try {
      const query = new URLSearchParams({ tour: form.tour, date: form.date });
      if (editId) query.set('exclude', editId);
      const data = await api('/api/availability?' + query);
      if (current !== availabilityRequest) return;
      state.availability = data;
      if ($('#bp-availability')) $('#bp-availability').textContent = availabilityText();
    } catch {
      // Saving still checks availability on the server.
    }
  }

  function validate() {
    const e = {};
    if (!state.catalog.some(c => c.id === form.tour)) e.tour = 'errTour';
    if (form.name.trim().length < 2 || form.name.trim().length > 100) e.name = 'errName';
    if (form.email.trim().length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'errEmail';
    const d = new Date(form.date + 'T12:00:00Z');
    if (!form.date || Number.isNaN(d.getTime()) || form.date < today()) e.date = 'errDate';
    if (!/^\d+$/.test(form.guests) || Number(form.guests) < 1 || Number(form.guests) > 12) e.guests = 'errGuests';
    if (form.notes.length > 500) e.notes = 'errNotes';
    if (!form.consent) e.consent = 'errConsent';
    return e;
  }

  function preserveRender() {
    capture();
    const active = document.activeElement;
    const id = active?.id;
    let range = null;
    if (active && ['text', 'search', 'email', 'textarea'].includes(active.type)) {
      try { range = [active.selectionStart, active.selectionEnd]; } catch {}
    }
    const currency = active?.dataset?.currency;
    const filter = active?.dataset?.filter;
    render();
    const target = id ? document.getElementById(id) : currency ? $(`[data-currency="${currency}"]`) : filter ? $(`[data-filter="${filter}"]`) : null;
    if (target) {
      target.focus({ preventScroll: true });
      if (range) try { target.setSelectionRange(...range); } catch {}
    }
  }

  document.addEventListener('click', async event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.dataset.currency || target.id === 'bp-language') {
      if (target.dataset.currency) state.currency = target.dataset.currency;
      else state.lang = state.lang === 'en' ? 'ar' : 'en';
      try { localStorage.setItem('safar-preferences', JSON.stringify({ lang: state.lang, currency: state.currency })); } catch {}
      preserveRender();
      return;
    }
    if (target.dataset.filter) {
      state.filter = target.dataset.filter;
      preserveRender();
      return;
    }
    if (target.dataset.step) {
      capture();
      const n = /^\d+$/.test(form.guests) && Number(form.guests) >= 1 && Number(form.guests) <= 12 ? Number(form.guests) : 2;
      form.guests = String(Math.min(12, Math.max(1, n + Number(target.dataset.step))));
      delete errors.guests;
      $('#bp-guests').value = form.guests;
      $('#bp-guests').setAttribute('aria-invalid', 'false');
      $('#bp-error-guests').textContent = '';
      updateForm();
      return;
    }
    switch (target.dataset.action) {
      case 'reload': load(); break;
      case 'clear':
        state.query = '';
        state.filter = 'all';
        render();
        $('#bp-search')?.focus();
        break;
      case 'cancel':
        state.confirmCancel = true;
        render();
        $('[data-action="keep"]')?.focus();
        break;
      case 'keep':
        state.confirmCancel = false;
        render();
        $('[data-action="cancel"]')?.focus();
        break;
      case 'confirm-cancel': {
        if (state.busy) return;
        state.busy = true;
        state.error = '';
        render();
        try {
          await api(`/api/bookings/${encodeURIComponent(state.booking.id)}/cancel`, {
            method: 'POST', body: JSON.stringify({ version: state.booking.version })
          });
          const data = await api(`/api/bookings/${encodeURIComponent(state.booking.id)}`);
          state.booking = data.booking;
          state.events = data.events;
          state.message = 'cancelled';
          state.confirmCancel = false;
          history.replaceState(null, '', detailURL(state.booking.id));
        } catch (error) {
          state.error = error.code || 'server_error';
        }
        state.busy = false;
        render();
        break;
      }
    }
  });

  function updateForm() {
    $('#bp-summary').innerHTML = summaryHTML();
    const n = Number(form.guests);
    $('[data-step="-1"]').disabled = n <= 1;
    $('[data-step="1"]').disabled = n >= 12;
  }

  main.addEventListener('input', event => {
    if (event.target.id === 'bp-search') {
      state.query = event.target.value;
      preserveRender();
      return;
    }
    if (!event.target.closest('#bp-form')) return;
    capture();
    const key = event.target.name;
    if (errors[key]) {
      delete errors[key];
      event.target.setAttribute('aria-invalid', 'false');
      const error = $(`#bp-error-${key}`);
      if (error) error.textContent = '';
      if (!Object.keys(errors).length && state.error === 'validation') {
        state.error = '';
        $('#bp-form-error').textContent = '';
      }
    }
    updateForm();
    if (key === 'tour' || key === 'date') updateAvailability();
  });

  main.addEventListener('submit', async event => {
    if (event.target.id !== 'bp-form') return;
    event.preventDefault();
    if (state.busy) return;
    capture();
    errors = validate();
    if (Object.keys(errors).length) {
      state.error = 'validation';
      render();
      $(`#bp-${Object.keys(errors)[0]}`)?.focus();
      return;
    }
    state.busy = true;
    state.error = '';
    render();
    try {
      const payload = {
        ...form, guests: Number(form.guests),
        ...(editId ? { version: state.booking.version } : { requestId })
      };
      const data = await api(editId ? `/api/bookings/${encodeURIComponent(editId)}` : '/api/bookings', {
        method: editId ? 'PUT' : 'POST',
        body: JSON.stringify(payload)
      });
      location.assign(detailURL(data.booking.id, editId ? 'updated' : 'created'));
    } catch (error) {
      state.busy = false;
      state.error = error.code || 'server_error';
      errors = error.fields || {};
      render();
      const first = Object.keys(errors)[0];
      if (first) $(`#bp-${first}`)?.focus();
      else $('#bp-form-error')?.scrollIntoView({ block: 'center', behavior: 'instant' });
      updateAvailability();
    }
  });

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
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#234b38"/><circle cx="600" cy="140" r="70" fill="#e5cda5"/><path d="M0 400Q250 150 500 350T800 300V500H0Z" fill="#47775a"/></svg>';
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
  }, true);

  window.addEventListener('storage', event => {
    if (event.key !== 'safar-preferences') return;
    try {
      const p = JSON.parse(event.newValue) || {};
      state.lang = p.lang === 'ar' ? 'ar' : 'en';
      state.currency = p.currency === 'USD' ? 'USD' : 'OMR';
      preserveRender();
    } catch {}
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });

  load();
})();
