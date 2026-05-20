/* ============================================================
   Mock data + localStorage helpers
   This is a DEMO site — all data lives in the browser only.
   ============================================================ */

const STORAGE_KEYS = {
  USERS: 'kp_users',
  PITCHES: 'kp_pitches',
  BOOKINGS: 'kp_bookings',
  SESSION: 'kp_session',
  SEED: 'kp_seeded_v4',
};

const AREAS = [
  'العاصمة', 'حولي', 'السالمية', 'الجابرية', 'الفروانية',
  'مبارك الكبير', 'الأحمدي', 'الفحيحيل', 'الجهراء', 'صباح السالم'
];

const SURFACES = [
  { id: 'natural', name: 'عشب طبيعي' },
  { id: 'artificial', name: 'عشب صناعي' },
  { id: 'concrete', name: 'أسمنت' },
  { id: 'sand', name: 'رمل' },
];

const SIZES = [
  { id: '5v5', name: '5 ضد 5', players: 10 },
  { id: '6v6', name: '6 ضد 6', players: 12 },
  { id: '7v7', name: '7 ضد 7', players: 14 },
  { id: '11v11', name: '11 ضد 11', players: 22 },
];

const HOURS = [
  '15:00','16:00','17:00','18:00','19:00','20:00','21:00','22:00','23:00','00:00','01:00'
];

/* --------- storage helpers --------- */
function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function uid(prefix='id') {
  return prefix + '_' + Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3);
}

/* --------- seed data --------- */
function seedIfEmpty() {
  if (localStorage.getItem(STORAGE_KEYS.SEED)) return;

  const owners = [
    { id: 'owner_1', role: 'owner', name: 'أحمد المطيري', phone: '99887766', email: 'kuwait.stars@demo.kw', password: '123456', company: 'نجوم الكويت الرياضية' },
    { id: 'owner_2', role: 'owner', name: 'فيصل العنزي', phone: '55443322', email: 'green.field@demo.kw', password: '123456', company: 'الملعب الأخضر' },
    { id: 'owner_3', role: 'owner', name: 'سعد الرشيدي', phone: '66778899', email: 'arena@demo.kw', password: '123456', company: 'أرينا كرة القدم' },
  ];

  const customers = [
    { id: 'cust_1', role: 'customer', name: 'مستخدم تجريبي', phone: '50001122', email: 'customer@demo.kw', password: '123456' },
  ];

  writeStore(STORAGE_KEYS.USERS, [...owners, ...customers]);

  const pitches = [
    {
      id: 'p_1', ownerId: 'owner_1', name: 'ملعب النجوم - 1',
      company: 'نجوم الكويت الرياضية',
      area: 'حولي', address: 'شارع تونس، خلف جمعية حولي التعاونية',
      surface: 'artificial', size: '7v7', pricePerHour: 25,
      openHour: '15:00', closeHour: '01:00',
      offer: { active: true, label: 'خصم 15% للحجوزات الصباحية' },
      description: 'ملعب فاخر مع إضاءة LED ومقاعد للمشاهدين وغرف تبديل ملابس.',
      facilities: ['إضاءة', 'غرف تبديل', 'مواقف سيارات', 'كافيتيريا'],
      emoji: '🏟️',
    },
    {
      id: 'p_2', ownerId: 'owner_1', name: 'ملعب النجوم - 2',
      company: 'نجوم الكويت الرياضية',
      area: 'حولي', address: 'شارع تونس، خلف جمعية حولي التعاونية',
      surface: 'natural', size: '11v11', pricePerHour: 60,
      openHour: '16:00', closeHour: '00:00',
      offer: null,
      description: 'ملعب بمقاييس فيفا، عشب طبيعي مع نظام ري آلي.',
      facilities: ['إضاءة', 'غرف تبديل', 'مواقف سيارات'],
      emoji: '⚽',
    },
    {
      id: 'p_3', ownerId: 'owner_2', name: 'الملعب الأخضر - الرئيسي',
      company: 'الملعب الأخضر',
      area: 'السالمية', address: 'شارع سالم المبارك، قطعة 4',
      surface: 'artificial', size: '5v5', pricePerHour: 18,
      openHour: '15:00', closeHour: '01:00',
      offer: { active: true, label: 'باقة الأبطال — 4 حجوزات بسعر 3' },
      description: 'ملعب مغلق بتكييف مركزي، مناسب للعب طوال السنة.',
      facilities: ['تكييف', 'إضاءة', 'كافيتيريا'],
      emoji: '🥅',
    },
    {
      id: 'p_4', ownerId: 'owner_2', name: 'الملعب الأخضر - الفرعي',
      company: 'الملعب الأخضر',
      area: 'السالمية', address: 'شارع سالم المبارك، قطعة 4',
      surface: 'artificial', size: '6v6', pricePerHour: 22,
      openHour: '17:00', closeHour: '23:00',
      offer: null,
      description: 'ملعب خارجي مغطى بمظلات.',
      facilities: ['إضاءة', 'مواقف سيارات', 'مياه'],
      emoji: '⚽',
    },
    {
      id: 'p_5', ownerId: 'owner_3', name: 'أرينا 1',
      company: 'أرينا كرة القدم',
      area: 'الأحمدي', address: 'منطقة الفحيحيل، قطعة 8',
      surface: 'concrete', size: '5v5', pricePerHour: 12,
      openHour: '15:00', closeHour: '01:00',
      offer: { active: true, label: 'احجز ساعتين واحصل على الثالثة مجاناً' },
      description: 'ملعب مفتوح بأرضية أسمنتية مع شبكات حماية عالية.',
      facilities: ['إضاءة', 'مياه'],
      emoji: '🏟️',
    },
    {
      id: 'p_6', ownerId: 'owner_3', name: 'أرينا 2',
      company: 'أرينا كرة القدم',
      area: 'الأحمدي', address: 'منطقة الفحيحيل، قطعة 8',
      surface: 'artificial', size: '7v7', pricePerHour: 28,
      openHour: '16:00', closeHour: '00:00',
      offer: null,
      description: 'عشب صناعي حديث الجيل الرابع.',
      facilities: ['إضاءة', 'غرف تبديل', 'مواقف سيارات'],
      emoji: '⚽',
    },
    {
      id: 'p_7', ownerId: 'owner_3', name: 'أرينا 3 - الكبير',
      company: 'أرينا كرة القدم',
      area: 'الجهراء', address: 'منطقة الواحة، قطعة 12',
      surface: 'natural', size: '11v11', pricePerHour: 70,
      openHour: '18:00', closeHour: '00:00',
      offer: { active: true, label: 'سعر خاص لتأجير المباريات الرسمية' },
      description: 'ملعب بمقاييس دولية مع مدرجات للمشاهدين.',
      facilities: ['إضاءة', 'غرف تبديل', 'مدرجات', 'كافيتيريا', 'مواقف'],
      emoji: '🏟️',
    },
  ];
  writeStore(STORAGE_KEYS.PITCHES, pitches);

  /* sample bookings — show realistic occupancy */
  const today = new Date();
  const bookings = [];
  function dateStr(daysFromNow) {
    const d = new Date(today);
    d.setDate(d.getDate() + daysFromNow);
    return d.toISOString().slice(0, 10);
  }

  function makeBooking(pitchId, customerId, dateOffset, hour) {
    return {
      id: uid('bk'),
      pitchId, customerId,
      date: dateStr(dateOffset),
      hour,
      status: 'confirmed',
      paid: true,
      paymentMethod: 'knet',
      createdAt: new Date().toISOString(),
    };
  }

  bookings.push(makeBooking('p_1','cust_1',0,'18:00'));
  bookings.push(makeBooking('p_1','cust_1',0,'19:00'));
  bookings.push(makeBooking('p_1','cust_1',1,'20:00'));
  bookings.push(makeBooking('p_2','cust_1',0,'21:00'));
  bookings.push(makeBooking('p_3','cust_1',0,'17:00'));
  bookings.push(makeBooking('p_3','cust_1',2,'19:00'));
  bookings.push(makeBooking('p_4','cust_1',1,'22:00'));
  bookings.push(makeBooking('p_5','cust_1',0,'16:00'));
  bookings.push(makeBooking('p_6','cust_1',0,'20:00'));
  bookings.push(makeBooking('p_7','cust_1',3,'19:00'));

  writeStore(STORAGE_KEYS.BOOKINGS, bookings);
  localStorage.setItem(STORAGE_KEYS.SEED, '1');
}

/* --------- public accessors --------- */
const Data = {
  AREAS, SURFACES, SIZES, HOURS,
  init() { seedIfEmpty(); },

  /* users */
  users() { return readStore(STORAGE_KEYS.USERS, []); },
  saveUsers(list) { writeStore(STORAGE_KEYS.USERS, list); },
  findUserByEmail(email) {
    return this.users().find(u => u.email.toLowerCase() === email.toLowerCase());
  },
  findUserById(id) { return this.users().find(u => u.id === id); },
  addUser(user) {
    const list = this.users();
    list.push(user);
    this.saveUsers(list);
  },

  /* session */
  session() { return readStore(STORAGE_KEYS.SESSION, null); },
  setSession(userId) { writeStore(STORAGE_KEYS.SESSION, { userId, at: Date.now() }); },
  clearSession() { localStorage.removeItem(STORAGE_KEYS.SESSION); },
  currentUser() {
    const s = this.session();
    return s ? this.findUserById(s.userId) : null;
  },

  /* pitches */
  pitches() { return readStore(STORAGE_KEYS.PITCHES, []); },
  savePitches(list) { writeStore(STORAGE_KEYS.PITCHES, list); },
  findPitch(id) { return this.pitches().find(p => p.id === id); },
  addPitch(p) {
    const list = this.pitches();
    list.push(p);
    this.savePitches(list);
  },
  updatePitch(id, patch) {
    const list = this.pitches();
    const i = list.findIndex(p => p.id === id);
    if (i >= 0) { list[i] = { ...list[i], ...patch }; this.savePitches(list); }
  },
  deletePitch(id) {
    this.savePitches(this.pitches().filter(p => p.id !== id));
    this.saveBookings(this.bookings().filter(b => b.pitchId !== id));
  },
  pitchesByOwner(ownerId) {
    return this.pitches().filter(p => p.ownerId === ownerId);
  },

  /* bookings */
  bookings() { return readStore(STORAGE_KEYS.BOOKINGS, []); },
  saveBookings(list) { writeStore(STORAGE_KEYS.BOOKINGS, list); },
  addBooking(b) {
    const list = this.bookings();
    list.push(b);
    this.saveBookings(list);
  },
  updateBooking(id, patch) {
    const list = this.bookings();
    const i = list.findIndex(b => b.id === id);
    if (i >= 0) { list[i] = { ...list[i], ...patch }; this.saveBookings(list); }
  },
  bookingsByCustomer(custId) {
    return this.bookings().filter(b => b.customerId === custId);
  },
  bookingsByPitch(pitchId, dateStr=null) {
    return this.bookings().filter(b => b.pitchId === pitchId && (!dateStr || b.date === dateStr));
  },
  bookingsByOwner(ownerId) {
    const pitchIds = this.pitchesByOwner(ownerId).map(p => p.id);
    return this.bookings().filter(b => pitchIds.includes(b.pitchId));
  },

  /* lookup helpers */
  surfaceName(id) { return (SURFACES.find(s => s.id === id) || {}).name || id; },
  sizeName(id) { return (SIZES.find(s => s.id === id) || {}).name || id; },

  /* operating hours helpers ----------------------------------
     Pitches define openHour and closeHour (e.g. "15:00" → "01:00").
     A closeHour that is <= openHour wraps past midnight.
  ----------------------------------------------------------- */
  hoursForPitch(pitch) {
    const open = pitch && pitch.openHour ? pitch.openHour : '15:00';
    const close = pitch && pitch.closeHour ? pitch.closeHour : '01:00';
    const openIdx = HOURS.indexOf(open);
    const closeIdx = HOURS.indexOf(close);
    if (openIdx === -1 || closeIdx === -1) return HOURS.slice();
    if (closeIdx > openIdx) {
      return HOURS.slice(openIdx, closeIdx);
    }
    // wraps past midnight (closeIdx <= openIdx)
    return HOURS.slice(openIdx).concat(HOURS.slice(0, closeIdx));
  },

  isHourInRange(hour, openHour, closeHour) {
    const list = this.hoursForPitch({ openHour, closeHour });
    return list.includes(hour);
  },
};

Data.init();
