/* ============================================================
   Shared helpers: navbar, auth state, toast, formatting
   ============================================================ */

function $(sel, root=document) { return root.querySelector(sel); }
function $$(sel, root=document) { return Array.from(root.querySelectorAll(sel)); }

function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[c]));
}

function fmtKWD(amount) {
  return new Intl.NumberFormat('ar-KW', { minimumFractionDigits: 3, maximumFractionDigits: 3 })
    .format(amount) + ' د.ك';
}

function fmtDateLong(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('ar-KW', { weekday: 'long', day: '2-digit', month: 'long' });
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function nextDays(n) {
  const out = [];
  const t = new Date();
  for (let i=0; i<n; i++) {
    const d = new Date(t);
    d.setDate(d.getDate() + i);
    const dayName = d.toLocaleDateString('ar-KW', { weekday: 'short' });
    out.push({
      iso: d.toISOString().slice(0,10),
      label: dayName,
      day: d.getDate(),
    });
  }
  return out;
}

/* --------- Navbar ---------- */
function buildNavbar(activePath='') {
  const user = Data.currentUser();
  const dashboardLink = user
    ? (user.role === 'owner'
        ? '<a href="owner-dashboard.html">لوحة الشركة</a>'
        : '<a href="customer-dashboard.html">حجوزاتي</a>')
    : '';

  const userBlock = user
    ? `<div class="nav-user">
         <span class="avatar">${escapeHtml(user.name[0])}</span>
         <span>${escapeHtml(user.name)}</span>
         <a href="#" id="navLogout" style="margin-inline-start:8px;color:#fff;font-size:13px;">خروج</a>
       </div>`
    : `<a href="login.html" class="btn gold sm">دخول / تسجيل</a>`;

  return `
    <nav class="navbar">
      <a href="index.html" class="brand">
        <span class="logo">⚽</span>
        <span>ملاعبنا</span>
        <span class="demo-pill" title="موقع تجريبي للعرض فقط">تجريبي</span>
      </a>
      <div class="nav-links">
        <a href="index.html">الرئيسية</a>
        <a href="pitches.html">تصفح الملاعب</a>
        <a href="companies.html">ملاعب</a>
        ${dashboardLink}
        ${userBlock}
      </div>
    </nav>
    <div class="toast-host" id="toastHost"></div>
  `;
}

function buildFooter() {
  return `
    <footer class="footer">
      موقع ملاعبنا — حجز ملاعب كرة القدم في الكويت
      <span class="demo-tag">موقع تجريبي للعرض فقط</span>
    </footer>
  `;
}

function renderChrome() {
  const slot = document.getElementById('navbar-slot');
  if (slot) slot.innerHTML = buildNavbar();

  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) footerSlot.innerHTML = buildFooter();

  const logoutBtn = document.getElementById('navLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      Data.clearSession();
      toast('تم تسجيل الخروج', 'gold');
      setTimeout(() => location.href = 'index.html', 600);
    });
  }
}

/* --------- Toast ---------- */
function toast(msg, type='') {
  let host = document.getElementById('toastHost');
  if (!host) {
    host = document.createElement('div');
    host.id = 'toastHost';
    host.className = 'toast-host';
    document.body.appendChild(host);
  }
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity .3s';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 2600);
}

/* --------- Guards ---------- */
function requireAuth(role=null) {
  const user = Data.currentUser();
  if (!user) {
    sessionStorage.setItem('kp_after_login', location.href);
    location.href = 'login.html';
    return null;
  }
  if (role && user.role !== role) {
    toast('غير مصرح لك بفتح هذه الصفحة', 'error');
    setTimeout(() => location.href = 'index.html', 1200);
    return null;
  }
  return user;
}

function qs(name) {
  return new URLSearchParams(location.search).get(name);
}

/* --------- Pitch card render ---------- */
function pitchCardHtml(pitch) {
  const surfaceName = Data.surfaceName(pitch.surface);
  const sizeName = Data.sizeName(pitch.size);
  const offerBadge = pitch.offer && pitch.offer.active
    ? `<span class="card-badge">🎯 ${escapeHtml(pitch.offer.label)}</span>` : '';
  return `
    <a href="pitch.html?id=${pitch.id}" class="card" style="color:inherit">
      <div class="card-img">
        ${offerBadge}
        ${pitch.emoji || '⚽'}
      </div>
      <div class="card-body">
        <div class="card-title">${escapeHtml(pitch.name)}</div>
        <div class="card-company">🏢 ${escapeHtml(pitch.company)} · 📍 ${escapeHtml(pitch.area)}</div>
        <div class="card-meta">
          <span class="tag">${escapeHtml(surfaceName)}</span>
          <span class="tag alt">${escapeHtml(sizeName)}</span>
        </div>
        <div class="card-footer">
          <div class="price">${fmtKWD(pitch.pricePerHour)}<small> / الساعة</small></div>
          <span class="btn sm">عرض</span>
        </div>
      </div>
    </a>
  `;
}

document.addEventListener('DOMContentLoaded', renderChrome);
