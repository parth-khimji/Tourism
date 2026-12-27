(() => {
  'use strict';
  const words = {
    skip: ['Skip to content', 'انتقل إلى المحتوى'],
    brand: ['SAFAR', 'سفر'],
    brandSub: ['JOURNEYS THROUGH OMAN', 'رحلات عبر عُمان'],
    home: ['Home', 'الرئيسية'],
    myBookings: ['My bookings', 'حجوزاتي'],
    admin: ['Admin', 'الإدارة'],
    explore: ['Explore experiences', 'استكشف التجارب'],
    footer: ['Safar · Demonstration bookings. No payment is taken.', 'سفر · حجوزات تجريبية. لا يتم تحصيل أي مبلغ.'],
    eyebrow: ['Website administration', 'إدارة الموقع'],
    title: ['All bookings', 'جميع الحجوزات'],
    intro: ['View every demonstration booking made on the website.', 'اعرض جميع الحجوزات التجريبية التي تم إجراؤها على الموقع.'],
    refresh: ['Refresh', 'تحديث'],
    totalBookings: ['Total bookings', 'إجمالي الحجوزات'],
    activeBookings: ['Saved bookings', 'الحجوزات المحفوظة'],
    cancelledBookings: ['Cancelled bookings', 'الحجوزات الملغاة'],
    travellers: ['Travellers', 'المسافرون'],
    value: ['Estimated value', 'القيمة التقديرية'],
    summaryNote: ['Summary of all bookings. Traveller counts and estimated value exclude cancelled bookings.', 'ملخص لجميع الحجوزات. لا تشمل أعداد المسافرين والقيمة التقديرية الحجوزات الملغاة.'],
    search: ['Search bookings', 'البحث في الحجوزات'],
    searchPh: ['Name, email, reference, or experience', 'الاسم أو البريد الإلكتروني أو رقم الحجز أو التجربة'],
    status: ['Status', 'الحالة'],
    allStatuses: ['All statuses', 'جميع الحالات'],
    saved: ['Saved', 'محفوظ'],
    cancelled: ['Cancelled', 'ملغى'],
    past: ['Past', 'سابق'],
    destination: ['Destination', 'الوجهة'],
    allDestinations: ['All destinations', 'جميع الوجهات'],
    experience: ['Experience', 'التجربة'],
    allExperiences: ['All experiences', 'جميع التجارب'],
    from: ['Travel from', 'السفر من'],
    to: ['Travel until', 'السفر حتى'],
    sort: ['Sort by', 'ترتيب حسب'],
    newest: ['Newest bookings', 'أحدث الحجوزات'],
    oldest: ['Oldest bookings', 'أقدم الحجوزات'],
    travel: ['Travel date: earliest first', 'تاريخ السفر: الأقدم أولًا'],
    travelDesc: ['Travel date: latest first', 'تاريخ السفر: الأحدث أولًا'],
    totalSort: ['Total: highest first', 'المجموع: الأعلى أولًا'],
    clear: ['Clear filters', 'مسح عوامل التصفية'],
    customer: ['Customer', 'العميل'],
    date: ['Travel date', 'تاريخ السفر'],
    total: ['Total', 'المجموع'],
    details: ['Details', 'التفاصيل'],
    view: ['View details', 'عرض التفاصيل'],
    reference: ['Booking reference', 'رقم الحجز'],
    email: ['Email address', 'البريد الإلكتروني'],
    name: ['Full name', 'الاسم الكامل'],
    notes: ['Special requests', 'طلبات خاصة'],
    unit: ['Sample price per person', 'سعر توضيحي للشخص'],
    createdAt: ['Created', 'تاريخ الإنشاء'],
    updatedAt: ['Last updated', 'آخر تحديث'],
    cancelledAt: ['Cancelled at', 'تاريخ الإلغاء'],
    history: ['Booking history', 'سجل الحجز'],
    created: ['Booking saved', 'تم حفظ الحجز'],
    updated: ['Booking updated', 'تم تحديث الحجز'],
    cancelledEvent: ['Booking cancelled', 'تم إلغاء الحجز'],
    none: ['None', 'لا يوجد'],
    close: ['Close', 'إغلاق'],
    loading: ['Loading bookings…', 'جارٍ تحميل الحجوزات…'],
    empty: ['No bookings yet', 'لا توجد حجوزات بعد'],
    emptyText: ['Bookings from all visitors will appear here when they are saved.', 'ستظهر هنا حجوزات جميع الزوار عند حفظها.'],
    noResults: ['No matching bookings', 'لا توجد حجوزات مطابقة'],
    noResultsText: ['Try a different search or clear the filters.', 'جرّب البحث بكلمات أخرى أو امسح عوامل التصفية.'],
    unauthorized: ['Sign in to access the admin page.', 'سجّل الدخول للوصول إلى صفحة الإدارة.'],
    loginTitle: ['Administrator sign in', 'تسجيل دخول المسؤول'],
    loginIntro: ['Enter your username and password to view all bookings.', 'أدخل اسم المستخدم وكلمة المرور لعرض جميع الحجوزات.'],
    setupTitle: ['Create administrator account', 'إنشاء حساب المسؤول'],
    setupIntro: ['Choose a username and password to protect the admin page.', 'اختر اسم مستخدم وكلمة مرور لحماية صفحة الإدارة.'],
    username: ['Username', 'اسم المستخدم'],
    password: ['Password', 'كلمة المرور'],
    confirmPassword: ['Confirm password', 'تأكيد كلمة المرور'],
    usernameHint: ['3–50 characters: English letters, numbers, dots, underscores, hyphens, or @.', 'من 3 إلى 50 حرفًا: أحرف إنجليزية وأرقام ونقاط وشرطات سفلية وشرطات أو @.'],
    passwordHint: ['Use between 10 and 128 characters.', 'استخدم من 10 إلى 128 حرفًا.'],
    signIn: ['Sign in', 'تسجيل الدخول'],
    signOut: ['Sign out', 'تسجيل الخروج'],
    createAccount: ['Create account', 'إنشاء الحساب'],
    pleaseWait: ['Please wait…', 'يُرجى الانتظار…'],
    signedInAs: ['Signed in as', 'تم تسجيل الدخول باسم'],
    invalid_credentials: ['Incorrect username or password.', 'اسم المستخدم أو كلمة المرور غير صحيحة.'],
    invalid_username: ['Enter a username of 3–50 characters using English letters, numbers, dots, underscores, hyphens, or @.', 'أدخل اسم مستخدم من 3 إلى 50 حرفًا باستخدام أحرف إنجليزية أو أرقام أو نقاط أو شرطات سفلية أو شرطات أو @.'],
    invalid_password: ['Use a password between 10 and 128 characters.', 'استخدم كلمة مرور تتكون من 10 إلى 128 حرفًا.'],
    passwordMismatch: ['The passwords do not match.', 'كلمتا المرور غير متطابقتين.'],
    too_many_attempts: ['Too many sign-in attempts. Try again in 15 minutes.', 'محاولات تسجيل دخول كثيرة جدًا. حاول مرة أخرى بعد 15 دقيقة.'],
    already_setup: ['An administrator account already exists. Sign in to continue.', 'يوجد حساب مسؤول بالفعل. سجّل الدخول للمتابعة.'],
    setup_forbidden: ['Only the website owner or a team administrator can create the administrator account.', 'يمكن لمالك الموقع أو مسؤول الفريق فقط إنشاء حساب المسؤول.'],
    requiredLogin: ['Enter your username and password.', 'أدخل اسم المستخدم وكلمة المرور.'],
    showPassword: ['Show password', 'إظهار كلمة المرور'],
    authError: ['Unable to complete the request. Please try again.', 'تعذّر إكمال الطلب. يُرجى المحاولة مرة أخرى.'],
    forbidden: ['You do not have permission to view all bookings.', 'ليست لديك صلاحية لعرض جميع الحجوزات.'],
    preview_unavailable: ['The admin booking list is unavailable in preview to protect customer data.', 'قائمة حجوزات الإدارة غير متاحة في المعاينة لحماية بيانات العملاء.'],
    server_error: ['Unable to load bookings. Please try again.', 'تعذّر تحميل الحجوزات. يُرجى المحاولة مرة أخرى.'],
    invalid_dates: ['Choose a valid date range. The end date must be on or after the start date.', 'اختر نطاقًا زمنيًا صالحًا. يجب أن يكون تاريخ الانتهاء في تاريخ البدء أو بعده.'],
    not_found: ['This booking could not be found.', 'تعذّر العثور على هذا الحجز.'],
    retry: ['Try again', 'حاول مرة أخرى'],
    previous: ['Previous', 'السابق'],
    next: ['Next', 'التالي'],
    results: ['Matching bookings: {n}', 'الحجوزات المطابقة: {n}'],
    page: ['Page {page} of {pages}', 'الصفحة {page} من {pages}'],
    pagination: ['Booking pages', 'صفحات الحجوزات'],
    navigation: ['Admin navigation', 'تنقل الإدارة'],
    currency: ['Currency', 'العملة'],
    language: ['Switch to Arabic', 'التبديل إلى الإنجليزية'],
    bookingDetails: ['Booking details', 'تفاصيل الحجز']
  };

  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem('safar-preferences')) || {}; } catch {}
  const initialFilters = () => ({ search: '', status: 'all', region: '', tour: '', from: '', to: '', sort: 'newest' });
  const state = {
    lang: prefs.lang === 'ar' ? 'ar' : 'en',
    currency: prefs.currency === 'USD' ? 'USD' : 'OMR',
    filters: initialFilters(),
    page: 1, data: null, loading: true, error: '',
    detail: null, detailOpen: false, detailError: '', detailId: null,
    auth: 'checking', username: '', authError: '', authBusy: false,
    credentials: { username: '', password: '', confirm: '', show: false }
  };
  let sequence = 0;
  let detailSequence = 0;
  let timer;
  const dialog = $('#admin-dialog');

  function t(key, vars = {}) {
    let s = (words[key] || words.server_error)[state.lang === 'ar' ? 1 : 0];
    for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
    return s;
  }
  const loc = v => v ? v[state.lang] : '';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  function money(omr) {
    const usd = state.currency === 'USD';
    const value = usd ? omr * 2.6008 : omr;
    const n = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: usd ? 2 : Number.isInteger(value) ? 0 : 3,
      maximumFractionDigits: usd ? 2 : 3
    }).format(value);
    return `<bdi class="price-value">${esc(state.lang === 'ar' ? `${n} ${usd ? 'دولار' : 'ر.ع.'}` : `${usd ? 'USD' : 'OMR'} ${n}`)}</bdi>`;
  }
  function date(value) {
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-OM' : 'en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    }).format(new Date(value + 'T12:00:00Z'));
  }
  function time(value) {
    return new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar-OM' : 'en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Muscat'
    }).format(new Date(value)) + (state.lang === 'ar' ? ' (توقيت عُمان)' : ' (Oman time)');
  }
  const badge = status => `<span class="bp-status bp-${esc(status)}">${esc(t(status))}</span>`;

  async function api(url) {
    const response = await fetch(url, { credentials: 'same-origin', cache: 'no-store' });
    let data;
    try { data = await response.json(); } catch { throw new Error('server_error'); }
    if (!response.ok) throw new Error(data.error || 'server_error');
    return data;
  }

  function options(items, selected) {
    return items.map(([value, label]) => `<option value="${esc(value)}" ${value === selected ? 'selected' : ''}>${esc(label)}</option>`).join('');
  }
  function select(key, label, items) {
    return `<div class="field"><label for="admin-${key}">${esc(t(label))}</label><select id="admin-${key}" data-admin-filter="${key}">${options(items, state.filters[key])}</select></div>`;
  }

  function authHTML() {
    if (state.auth === 'checking') return `<div class="admin-loading" role="status">${esc(t('loading'))}</div>`;
    if (state.auth === 'error') {
      return `<div class="empty-state" role="alert"><p>${esc(t(state.authError || 'server_error'))}</p><button type="button" class="btn btn-dark" data-action="refresh">${esc(t('retry'))}</button></div>`;
    }
    if (state.auth === 'blocked') {
      return `<div class="empty-state" role="alert"><p>${esc(t(state.authError))}</p><a class="btn btn-dark" href="index.html">${esc(t('home'))}</a></div>`;
    }
    const setup = state.auth === 'setup';
    const c = state.credentials;
    return `<section class="bp-panel admin-login" aria-labelledby="admin-login-title">
      <div class="eyebrow">${esc(t('eyebrow'))}</div>
      <h1 id="admin-login-title">${esc(t(setup ? 'setupTitle' : 'loginTitle'))}</h1>
      <p class="muted">${esc(t(setup ? 'setupIntro' : 'loginIntro'))}</p>
      <div id="admin-auth-error" class="bp-error" role="alert">${state.authError ? esc(t(state.authError)) : ''}</div>
      <form id="admin-auth-form" method="post">
        <fieldset ${state.authBusy ? 'disabled' : ''}>
          <div class="field">
            <label for="admin-username">${esc(t('username'))}</label>
            <input id="admin-username" name="username" type="text" dir="ltr" autocomplete="username" required maxlength="50" ${setup ? 'minlength="3" aria-describedby="admin-username-hint"' : ''} value="${esc(c.username)}">
            ${setup ? `<small id="admin-username-hint">${esc(t('usernameHint'))}</small>` : ''}
          </div>
          <div class="field">
            <label for="admin-password">${esc(t('password'))}</label>
            <input id="admin-password" name="password" type="${c.show ? 'text' : 'password'}" dir="ltr" autocomplete="${setup ? 'new-password' : 'current-password'}" required maxlength="128" ${setup ? 'minlength="10" aria-describedby="admin-password-hint"' : ''} value="${esc(c.password)}">
            ${setup ? `<small id="admin-password-hint">${esc(t('passwordHint'))}</small>` : ''}
          </div>
          ${setup ? `<div class="field"><label for="admin-confirm">${esc(t('confirmPassword'))}</label>
            <input id="admin-confirm" name="confirm" type="${c.show ? 'text' : 'password'}" dir="ltr" autocomplete="new-password" required maxlength="128" value="${esc(c.confirm)}"></div>` : ''}
          <label class="consent"><input type="checkbox" id="admin-show-password" ${c.show ? 'checked' : ''}><span>${esc(t('showPassword'))}</span></label>
          <button type="submit" class="btn btn-dark w-full">${esc(t(state.authBusy ? 'pleaseWait' : setup ? 'createAccount' : 'signIn'))}</button>
        </fieldset>
      </form>
    </section>`;
  }

  async function post(url, body = {}) {
    const response = await fetch(url, {
      method: 'POST', credentials: 'same-origin', cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'X-Safar-Request': '1' },
      body: JSON.stringify(body)
    });
    let data;
    try { data = await response.json(); } catch { throw new Error('authError'); }
    if (!response.ok) throw new Error(words[data.error] ? data.error : 'authError');
    return data;
  }

  function clearPrivateData() {
    sequence++;
    clearTimeout(timer);
    state.data = null;
    state.filters = initialFilters();
    state.page = 1;
    state.error = '';
    state.username = '';
    closeDetail();
    dialog.innerHTML = '';
  }

  async function checkSession() {
    clearPrivateData();
    state.auth = 'checking';
    state.authError = '';
    renderShell();
    try {
      const data = await api('/api/admin/session');
      if (data.authenticated) {
        state.auth = 'authenticated';
        state.username = data.username;
        renderShell();
        await load();
      } else {
        if (data.setupRequired && !data.canSetup) {
          state.auth = 'blocked';
          state.authError = 'setup_forbidden';
        } else {
          state.auth = data.setupRequired ? 'setup' : 'login';
        }
        renderShell();
      }
    } catch (error) {
      state.auth = error.message === 'preview_unavailable' ? 'blocked' : 'error';
      state.authError = words[error.message] ? error.message : 'server_error';
      renderShell();
    }
  }

  function captureCredentials() {
    const form = $('#admin-auth-form');
    if (!form) return;
    state.credentials.username = form.elements.username.value;
    state.credentials.password = form.elements.password.value;
    state.credentials.confirm = form.elements.confirm?.value || '';
    state.credentials.show = $('#admin-show-password').checked;
  }

  document.addEventListener('change', event => {
    if (event.target.id !== 'admin-show-password') return;
    captureCredentials();
    for (const id of ['admin-password', 'admin-confirm']) {
      const el = document.getElementById(id);
      if (el) el.type = state.credentials.show ? 'text' : 'password';
    }
  });

  document.addEventListener('submit', async event => {
    if (event.target.id !== 'admin-auth-form') return;
    event.preventDefault();
    if (state.authBusy) return;
    captureCredentials();
    const c = state.credentials;
    const setup = state.auth === 'setup';
    let error = '';
    if (!c.username.trim() || !c.password) error = 'requiredLogin';
    else if (setup && !/^[a-z0-9][a-z0-9._@-]{2,49}$/.test(c.username.trim().toLowerCase())) error = 'invalid_username';
    else if (setup && (c.password.length < 10 || c.password.length > 128)) error = 'invalid_password';
    else if (setup && c.password !== c.confirm) error = 'passwordMismatch';
    if (error) {
      state.authError = error;
      $('#admin-auth-error').textContent = t(error);
      return;
    }
    state.authBusy = true;
    state.authError = '';
    renderShell();
    try {
      const data = await post(setup ? '/api/admin/setup' : '/api/admin/login', {
        username: c.username.trim(), password: c.password
      });
      state.credentials = { username: '', password: '', confirm: '', show: false };
      state.auth = 'authenticated';
      state.username = data.username;
      state.authBusy = false;
      renderShell();
      await load();
    } catch (e) {
      state.authBusy = false;
      state.authError = words[e.message] ? e.message : 'authError';
      if (e.message === 'already_setup') state.auth = 'login';
      state.credentials.password = '';
      state.credentials.confirm = '';
      renderShell();
      $('#admin-password')?.focus();
    }
  });

  function renderShell() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = `${t('title')} — ${t('brand')}`;
    $$('[data-b]').forEach(el => { el.textContent = t(el.dataset.b); });
    $$('[data-currency]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.currency === state.currency)));
    $('#bp-language').textContent = state.lang === 'en' ? 'العربية' : 'English';
    $('#bp-language').setAttribute('aria-label', t('language'));
    $('#bp-currency').setAttribute('aria-label', t('currency'));
    $('#bp-nav').setAttribute('aria-label', t('navigation'));

    if (state.auth !== 'authenticated') {
      $('#main').innerHTML = authHTML();
      return;
    }
    const denied = ['unauthorized', 'forbidden', 'preview_unavailable'].includes(state.error);
    let html = `<div class="bp-heading"><div><div class="eyebrow">${esc(t('eyebrow'))}</div><h1>${esc(t('title'))}</h1><p>${esc(t('intro'))}</p></div>
      ${denied ? '' : `<div class="bp-actions"><span class="bp-small">${esc(t('signedInAs'))} <bdi>${esc(state.username)}</bdi></span><button type="button" class="btn bp-outline" data-action="refresh">${esc(t('refresh'))}</button><button type="button" class="btn btn-dark" data-action="logout">${esc(t('signOut'))}</button></div>`}</div>`;
    if (!denied) {
      html += `<div id="admin-summary"></div>
      <section class="bp-panel admin-filters" aria-label="${esc(t('search'))}">
        <div class="field admin-search"><label for="admin-search">${esc(t('search'))}</label>
          <input id="admin-search" type="search" maxlength="200" data-admin-filter="search" value="${esc(state.filters.search)}" placeholder="${esc(t('searchPh'))}"></div>
        ${select('status', 'status', [['all', t('allStatuses')], ['saved', t('saved')], ['cancelled', t('cancelled')], ['past', t('past')]])}
        ${select('region', 'destination', [['', t('allDestinations')], ...(state.data?.regions || []).map(r => [r.id, loc(r.name)])])}
        ${select('tour', 'experience', [['', t('allExperiences')], ...(state.data?.tours || []).map(r => [r.id, loc(r.title)])])}
        <div class="field"><label for="admin-from">${esc(t('from'))}</label><input id="admin-from" type="date" data-admin-filter="from" value="${esc(state.filters.from)}"></div>
        <div class="field"><label for="admin-to">${esc(t('to'))}</label><input id="admin-to" type="date" data-admin-filter="to" value="${esc(state.filters.to)}"></div>
        ${select('sort', 'sort', [['newest', t('newest')], ['oldest', t('oldest')], ['travel', t('travel')], ['travelDesc', t('travelDesc')], ['total', t('totalSort')]])}
        <div class="admin-clear"><button type="button" class="text-button" data-action="clear">${esc(t('clear'))}</button></div>
      </section>
      <section id="admin-results" aria-live="polite"></section>`;
    } else {
      html += `<div class="empty-state" role="alert"><p>${esc(t(state.error))}</p><a class="btn btn-dark" href="index.html">${esc(t('home'))}</a></div>`;
    }
    $('#main').innerHTML = html;
    renderResults();
    if (state.detailOpen) renderDetail();
  }

  function renderResults() {
    if (!$('#admin-results')) return;
    const summary = state.data?.summary;
    $('#admin-summary').innerHTML = summary ? `<div class="admin-stats">
      ${[
        ['totalBookings', esc(summary.total)],
        ['activeBookings', esc(summary.saved)],
        ['cancelledBookings', esc(summary.cancelled)],
        ['travellers', esc(summary.guests)],
        ['value', money(summary.value)]
      ].map(([key, value]) => `<div class="bp-panel admin-stat"><span>${esc(t(key))}</span><strong>${value}</strong></div>`).join('')}
      </div><p class="bp-small admin-summary-note">${esc(t('summaryNote'))}</p>` : '';

    const results = $('#admin-results');
    results.setAttribute('aria-busy', String(state.loading));
    if (state.loading) {
      results.innerHTML = `<div class="admin-loading">${esc(t('loading'))}</div>`;
      return;
    }
    if (state.error) {
      results.innerHTML = `<div class="empty-state admin-empty" role="alert"><p>${esc(t(state.error))}</p><button type="button" class="btn btn-dark" data-action="refresh">${esc(t('retry'))}</button></div>`;
      return;
    }
    const d = state.data;
    if (!d) return;
    if (!d.bookings.length) {
      const none = d.summary.total === 0;
      results.innerHTML = `<div class="empty-state admin-empty"><h2>${esc(t(none ? 'empty' : 'noResults'))}</h2><p>${esc(t(none ? 'emptyText' : 'noResultsText'))}</p>
        ${none ? '' : `<button type="button" class="btn bp-outline" data-action="clear">${esc(t('clear'))}</button>`}</div>`;
      return;
    }
    results.innerHTML = `<p class="bp-small bp-count">${esc(t('results', { n: d.total }))}</p>
      <div class="bp-panel admin-table-wrap"><table class="admin-table">
        <thead><tr>${['customer', 'experience', 'date', 'travellers', 'total', 'status', 'details'].map(k => `<th scope="col">${esc(t(k))}</th>`).join('')}</tr></thead>
        <tbody>${d.bookings.map(b => `<tr>
          <td data-label="${esc(t('customer'))}"><div><strong><bdi>${esc(b.name)}</bdi></strong><small><bdi dir="ltr">${esc(b.email)}</bdi></small><small><bdi>${esc(b.reference)}</bdi></small></div></td>
          <td data-label="${esc(t('experience'))}"><div><strong>${esc(loc(b.title))}</strong><small>${esc(loc(b.regionName))}</small></div></td>
          <td data-label="${esc(t('date'))}"><span>${esc(date(b.date))}</span></td>
          <td data-label="${esc(t('travellers'))}"><span>${b.guests}</span></td>
          <td data-label="${esc(t('total'))}"><span>${money(b.total)}</span></td>
          <td data-label="${esc(t('status'))}"><span>${badge(b.status)}</span></td>
          <td data-label="${esc(t('details'))}"><button type="button" class="book-small" data-detail="${esc(b.id)}" aria-label="${esc(t('view') + ' ' + b.reference)}">${esc(t('view'))}</button></td>
        </tr>`).join('')}</tbody>
      </table></div>
      <nav class="admin-pagination" aria-label="${esc(t('pagination'))}">
        <button type="button" class="btn bp-outline" data-page-step="-1" ${d.page <= 1 ? 'disabled' : ''}>${esc(t('previous'))}</button>
        <span>${esc(t('page', { page: d.page, pages: d.pages }))}</span>
        <button type="button" class="btn bp-outline" data-page-step="1" ${d.page >= d.pages ? 'disabled' : ''}>${esc(t('next'))}</button>
      </nav>`;
  }

  async function load() {
    clearTimeout(timer);
    const current = ++sequence;
    state.loading = true;
    const wasDenied = ['unauthorized', 'forbidden', 'preview_unavailable'].includes(state.error);
    state.error = '';
    if (wasDenied) renderShell();
    else renderResults();
    try {
      const query = new URLSearchParams({ ...state.filters, page: String(state.page) });
      const data = await api('/api/admin/bookings?' + query);
      if (current !== sequence) return;
      const first = !state.data;
      state.data = data;
      state.page = data.page;
      state.loading = false;
      if (first) preserveShell();
      else renderResults();
    } catch (error) {
      if (current !== sequence) return;
      state.loading = false;
      state.error = words[error.message] ? error.message : 'server_error';
      if (['unauthorized', 'forbidden', 'preview_unavailable'].includes(state.error)) {
        clearPrivateData();
        if (error.message === 'unauthorized') {
          state.auth = 'login';
          state.authError = '';
        } else {
          state.auth = 'blocked';
          state.authError = error.message;
        }
        renderShell();
      } else renderResults();
    }
  }

  function preserveShell() {
    const active = document.activeElement;
    const id = active?.id;
    let range = null;
    if (active && ['search', 'text'].includes(active.type)) range = [active.selectionStart, active.selectionEnd];
    renderShell();
    if (id && document.getElementById(id)) {
      const el = document.getElementById(id);
      el.focus({ preventScroll: true });
      if (range) el.setSelectionRange(...range);
    }
  }

  function renderDetail() {
    let content;
    if (state.detailError) {
      content = `<p role="alert">${esc(t(state.detailError))}</p>`;
    } else if (!state.detail) {
      content = `<p role="status">${esc(t('loading'))}</p>`;
    } else {
      const b = state.detail.booking;
      const rows = [
        ['reference', `<bdi>${esc(b.reference)}</bdi>`],
        ['status', badge(b.status)],
        ['name', `<bdi>${esc(b.name)}</bdi>`],
        ['email', `<bdi dir="ltr">${esc(b.email)}</bdi>`],
        ['experience', esc(loc(b.title))],
        ['destination', esc(loc(b.regionName))],
        ['date', esc(date(b.date))],
        ['travellers', esc(b.guests)],
        ['unit', money(b.unitPrice)],
        ['total', `<strong>${money(b.total)}</strong>`],
        ['notes', b.notes ? `<bdi class="bp-notes">${esc(b.notes)}</bdi>` : esc(t('none'))],
        ['createdAt', esc(time(b.createdAt))],
        ['updatedAt', esc(time(b.updatedAt))]
      ];
      if (b.cancelledAt) rows.push(['cancelledAt', esc(time(b.cancelledAt))]);
      content = `<dl class="bp-details">${rows.map(([k, v]) => `<div><dt>${esc(t(k))}</dt><dd>${v}</dd></div>`).join('')}</dl>
        <div class="admin-history"><h3>${esc(t('history'))}</h3><ol>
        ${state.detail.events.map(e => `<li><strong>${esc(t(e.type === 'cancelled' ? 'cancelledEvent' : e.type))}</strong><span>${esc(time(e.createdAt))}</span></li>`).join('')}
        </ol></div>`;
    }
    dialog.innerHTML = `<div class="modal-toolbar"><div class="preferences">
      <div class="currency-toggle" role="group" aria-label="${esc(t('currency'))}">
        <button type="button" data-currency="OMR" aria-pressed="${state.currency === 'OMR'}">OMR</button>
        <button type="button" data-currency="USD" aria-pressed="${state.currency === 'USD'}">USD</button>
      </div>
      <button type="button" class="lang-toggle" data-action="language" aria-label="${esc(t('language'))}">${state.lang === 'en' ? 'العربية' : 'English'}</button>
      </div><button type="button" class="admin-close" data-action="close">${esc(t('close'))}</button></div>
      <div class="modal-body"><h2 id="admin-dialog-title">${esc(t('bookingDetails'))}</h2>${content}</div>`;
  }

  let detailTrigger = null;
  async function openDetail(id, trigger) {
    const current = ++detailSequence;
    detailTrigger = trigger;
    state.detailOpen = true;
    state.detail = null;
    state.detailError = '';
    state.detailId = id;
    renderDetail();
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('modal-open');
    try {
      const data = await api('/api/admin/bookings/' + encodeURIComponent(id));
      if (current !== detailSequence) return;
      state.detail = data;
    } catch (error) {
      if (current !== detailSequence) return;
      if (error.message === 'unauthorized') {
        clearPrivateData();
        state.auth = 'login';
        renderShell();
        return;
      }
      state.detailError = words[error.message] ? error.message : 'server_error';
    }
    renderDetail();
  }

  function closeDetail() {
    detailSequence++;
    state.detailOpen = false;
    state.detail = null;
    if (dialog.open) dialog.close();
    document.body.classList.remove('modal-open');
  }
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    state.detailOpen = false;
    detailSequence++;
    document.body.classList.remove('modal-open');
    if (detailTrigger?.isConnected) detailTrigger.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDetail();
  });

  function savePreferences() {
    captureCredentials();
    try { localStorage.setItem('safar-preferences', JSON.stringify({ lang: state.lang, currency: state.currency })); } catch {}
    preserveShell();
  }

  document.addEventListener('click', async event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.dataset.currency) {
      state.currency = target.dataset.currency;
      savePreferences();
    } else if (target.id === 'bp-language' || target.dataset.action === 'language') {
      state.lang = state.lang === 'en' ? 'ar' : 'en';
      savePreferences();
    } else if (target.dataset.detail) {
      openDetail(target.dataset.detail, target);
    } else if (target.dataset.action === 'close') {
      closeDetail();
    } else if (target.dataset.action === 'refresh') {
      if (state.auth === 'authenticated') load();
      else checkSession();
    } else if (target.dataset.action === 'logout') {
      target.disabled = true;
      try {
        await post('/api/admin/logout');
        await checkSession();
      } catch {
        target.disabled = false;
        alert(t('authError'));
      }
    } else if (target.dataset.action === 'clear') {
      state.filters = initialFilters();
      state.page = 1;
      renderShell();
      load();
    } else if (target.dataset.pageStep) {
      state.page += Number(target.dataset.pageStep);
      load();
      $('#admin-results')?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  });

  document.addEventListener('input', event => {
    const key = event.target.dataset.adminFilter;
    if (key !== 'search') return;
    state.filters.search = event.target.value;
    state.page = 1;
    clearTimeout(timer);
    // Ignore any earlier response while the new search is pending.
    sequence++;
    timer = setTimeout(load, 250);
  });
  document.addEventListener('change', event => {
    const key = event.target.dataset.adminFilter;
    if (!key || key === 'search') return;
    state.filters[key] = event.target.value;
    state.page = 1;
    load();
  });

  window.addEventListener('storage', event => {
    if (event.key !== 'safar-preferences') return;
    try {
      const p = JSON.parse(event.newValue) || {};
      state.lang = p.lang === 'ar' ? 'ar' : 'en';
      state.currency = p.currency === 'USD' ? 'USD' : 'OMR';
      captureCredentials();
      preserveShell();
    } catch {}
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) {
      checkSession();
    }
  });

  checkSession();
})();
