/**
 * MalaabX Core Engine v2.0 — Sports & Padel Booking & Venue Management SaaS
 * - Real Full-Page Google OAuth 2.0 Account Chooser + Email/Phone Login
 * - Completely separate Player Portal (book.html), Owner Dashboard (owner.html), Super Admin HQ (hq.html)
 * - Dynamic Peak/Off-Peak Pricing, Equipment Add-ons, Open Matches, Promo Codes, Canteen POS, P&L
 */
(function (global) {
  const STATE_KEY = 'malaabx_enterprise_state_v2';
  const SESSION_KEY = 'malaabx_session_v2';
  const THEME_KEY = 'malaabx_theme_v2';
  const GOOGLE_CLIENT_ID = '876345675638-3m731o5b6852qvib8u6k2mv13893dfin.apps.googleusercontent.com';

  const ICO = {
    logo: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>',
    calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>',
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>',
    tag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m19 9-5 5-4-4-3 3"/></svg>',
    coffee: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/></svg>',
    settings: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    qr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
    repeat: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
    google: '<svg width="18" height="18" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.48-3.48C18.14 1.38 15.35 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4.06 3.15C6.31 6.86 8.92 5.04 12 5.04z"/><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.97 3.7-8.71z"/><path fill="#FBBC05" d="M5.34 14.25A7.2 7.2 0 0 1 4.96 12c0-.78.14-1.54.38-2.25L1.28 6.6A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.28 5.4l4.06-3.15z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.08 0-5.69-1.82-6.66-4.71L1.28 17.4C3.25 21.31 7.31 24 12 24z"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    logout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>'
  };

  function todayIso(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    const t0 = todayIso(0);
    return {
      venue: {
        name: 'أرينا بادل وكرة — التجمع الخامس',
        slug: 'arena-fifth-settlement',
        city: 'القاهرة الجديدة',
        address: 'التجمع الخامس — شارع التسعين الجنوبي',
        phone: '01000000000',
        depositPct: 30,
        cancelHours: 6,
        peakStartHour: 18,
        whatsappTemplate: 'تأكيد حجزك في {venue} — {court} يوم {date} الساعة {hour}:00. كود الحجز: {code}',
      },
      courts: [
        { id: 'c1', name: 'ملعب 1 — خماسي نجيل أوروبي', sport: 'football5', city: 'القاهرة الجديدة', offPeak: 220, peak: 320, surface: 'نجيل صناعي FIFA', lights: true, active: true },
        { id: 'c2', name: 'ملعب 2 — سباعي احترافي', sport: 'football7', city: 'القاهرة الجديدة', offPeak: 320, peak: 450, surface: 'نجيل صناعي FIFA', lights: true, active: true },
        { id: 'c3', name: 'بادل بانورامي 1 (مغطى)', sport: 'padel', city: 'القاهرة الجديدة', offPeak: 350, peak: 500, surface: 'أرضية WPT زرقاء', lights: true, active: true },
        { id: 'c4', name: 'بادل VIP 2 (مكشوف)', sport: 'padel', city: 'الشيخ زايد', offPeak: 300, peak: 450, surface: 'أرضية WPT خضراء', lights: true, active: true },
      ],
      addons: [
        { id: 'a1', name: 'كرة ماتش احترافية', price: 40 },
        { id: 'a2', name: 'طقم 4 مضارب بادل + كور', price: 120 },
        { id: 'a3', name: 'صندوق مياه باردة (12 زجاجة)', price: 80 },
        { id: 'a4', name: 'بيبس فريقين (14 قطعة)', price: 30 },
        { id: 'a5', name: 'تصوير الماتش HD + ملخص', price: 250 },
      ],
      canteenItems: [
        { id: 'k1', name: 'مياه معدنية صغيرة', price: 10, stock: 120 },
        { id: 'k2', name: 'مشروب طاقة / ريد بول', price: 55, stock: 48 },
        { id: 'k3', name: 'عصير فريش بارد', price: 35, stock: 40 },
        { id: 'k4', name: 'إيجار مضرب بادل فردي', price: 45, stock: 18 },
        { id: 'k5', name: 'علبة كور بادل جديدة', price: 220, stock: 22 },
      ],
      promos: [
        { code: 'MALAAB10', type: 'pct', value: 10, active: true, uses: 14 },
        { code: 'MORNING50', type: 'fixed', value: 50, active: true, uses: 8 },
      ],
      bookings: [
        { id: 'MX-8412', courtId: 'c1', date: t0, hour: 19, duration: 1, playerName: 'كابتن أحمد حسام', playerPhone: '01011223344', players: 10, addons: ['a1', 'a3'], subtotal: 440, discount: 0, total: 440, deposit: 150, paid: 440, status: 'paid', recurring: false, source: 'online', createdAt: new Date().toISOString() },
        { id: 'MX-8419', courtId: 'c3', date: t0, hour: 20, duration: 1.5, playerName: 'عمر طارق', playerPhone: '01144556677', players: 4, addons: ['a2'], subtotal: 870, discount: 87, total: 783, deposit: 250, paid: 250, status: 'confirmed', recurring: true, source: 'online', createdAt: new Date().toISOString() },
        { id: 'MX-8425', courtId: 'c2', date: t0, hour: 21, duration: 1, playerName: 'أكاديمية النجوم', playerPhone: '01288990011', players: 14, addons: [], subtotal: 450, discount: 0, total: 450, deposit: 450, paid: 450, status: 'paid', recurring: true, source: 'owner', createdAt: new Date().toISOString() },
      ],
      openMatches: [
        { id: 'OM-1', courtId: 'c1', date: t0, hour: 22, host: 'كريم شريف', level: 'متوسط - قوي', needed: 3, joined: 7, max: 10, pricePerPlayer: 35, notes: 'ماتش ودي محترم — ناقصنا 3 لاعيبة وحارس' },
        { id: 'OM-2', courtId: 'c3', date: todayIso(1), hour: 19, host: 'يوسف هاني', level: 'مبتدئ - متوسط', needed: 1, joined: 3, max: 4, pricePerPlayer: 125, notes: 'بادل زوجي — ناقص لاعب واحد والمضارب متاحة' },
      ],
      canteenSales: [
        { id: 'CS-1', itemName: 'مشروب طاقة / ريد بول', qty: 4, total: 220, courtRef: 'MX-8412', at: new Date().toISOString() },
      ],
      expenses: [
        { id: 'EX-1', cat: 'كهرباء وكشافات', amount: 650, desc: 'استهلاك كشافات LED الأسبوعي', date: t0 },
        { id: 'EX-2', cat: 'صيانة نجيل وملاعب', amount: 400, desc: 'تمشيط نجيل وتزويد مطاط', date: t0 },
      ],
      tenants: [
        { id: 'T-01', name: 'أرينا بادل وكرة — التجمع', owner: 'أ. محمود الشريف', phone: '01012345678', plan: 'annual', price: 6000, status: 'active', expiresAt: todayIso(280), courtsCount: 4 },
        { id: 'T-02', name: 'كابتن ستاديوم — المعادي', owner: 'ك. طارق جمال', phone: '01198765432', plan: 'monthly', price: 600, status: 'active', expiresAt: todayIso(22), courtsCount: 3 },
        { id: 'T-03', name: 'بادل زون — الشيخ زايد', owner: 'م. شريف عادل', phone: '01234567890', plan: 'monthly', price: 600, status: 'pending', expiresAt: todayIso(30), courtsCount: 2 },
      ],
      playerWallet: { balance: 250, points: 420 },
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) { const s = defaultState(); save(s); return s; }
      return JSON.parse(raw);
    } catch { const s = defaultState(); save(s); return s; }
  }
  function save(s) { localStorage.setItem(STATE_KEY, JSON.stringify(s)); }
  function getSession() { try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } }
  function setSession(u) { if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u)); else localStorage.removeItem(SESSION_KEY); }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    return saved;
  }
  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    return next;
  }

  function toast(msg) {
    let el = document.getElementById('mx-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mx-toast';
      el.className = 'mx-toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function startGoogleOAuth(role = 'player') {
    const redirectUri = location.origin + location.pathname;
    const state = encodeURIComponent(JSON.stringify({ role, app: 'malaabx' }));
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth'
      + '?client_id=' + encodeURIComponent(GOOGLE_CLIENT_ID)
      + '&redirect_uri=' + encodeURIComponent(redirectUri)
      + '&response_type=token'
      + '&scope=' + encodeURIComponent('openid email profile')
      + '&prompt=select_account'
      + '&state=' + state;
  }

  async function handleGoogleReturn() {
    if (!location.hash || !location.hash.includes('access_token=')) return null;
    const hp = new URLSearchParams(location.hash.slice(1));
    const token = hp.get('access_token');
    let role = 'player';
    try { role = JSON.parse(decodeURIComponent(hp.get('state') || '{}')).role || 'player'; } catch {}
    history.replaceState(null, '', location.pathname + location.search);
    try {
      const r = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + token } });
      const info = await r.json();
      const user = { name: info.name || 'مستخدم جوجل', email: info.email || '', picture: info.picture || '', role, provider: 'google', loginAt: new Date().toISOString() };
      setSession(user);
      return user;
    } catch { return null; }
  }

  function fmt(n) { return Number(n || 0).toLocaleString('en-US') + ' ج.م'; }
  function sportLabel(s) {
    return { football5: 'كرة خماسية (5×5)', football7: 'كرة سباعية (7×7)', football11: 'ملعب كامل (11×11)', padel: 'ملعب بادل (Padel)' }[s] || s;
  }

  initTheme();
  global.MALAABX = { load, save, getSession, setSession, initTheme, toggleTheme, toast, startGoogleOAuth, handleGoogleReturn, todayIso, fmt, sportLabel, ICO, GOOGLE_CLIENT_ID };
})(window);
