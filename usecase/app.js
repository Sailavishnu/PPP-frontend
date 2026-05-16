/* ═══════════════════════════════════════
   PPP — Application Logic
   ═══════════════════════════════════════ */

/* ── Page Navigation ── */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + id);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  }
  // Close mobile nav if open
  const mn = document.getElementById('mobile-nav');
  if (mn) mn.classList.remove('open');
}

/* ── In-app View Switching ── */
function switchView(id, navEl) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + id);
  if (target) target.classList.add('active');

  // Update sidebar active state
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (navEl) navEl.classList.add('active');

  // Update breadcrumb
  const labels = {
    dashboard: 'Dashboard', roadmap: 'Roadmap', subjects: 'Subjects',
    aptitude: 'Aptitude', resume: 'Resume', interview: 'Interview Prep',
    companies: 'Companies', mocks: 'Mock Tests', friends: 'Friend Circle',
    resources: 'Resources', notifications: 'Notifications', settings: 'Settings'
  };
  const bc = document.getElementById('breadcrumb');
  if (bc) bc.textContent = labels[id] || id;

  // Update mobile bottom nav
  document.querySelectorAll('.mobile-nav-item').forEach(n => n.classList.remove('active'));
  const mobileMap = { dashboard: 0, subjects: 1, resume: 2, interview: 3, settings: 4 };
  if (mobileMap[id] !== undefined) {
    const items = document.querySelectorAll('.mobile-nav-item');
    if (items[mobileMap[id]]) items[mobileMap[id]].classList.add('active');
  }
}

/* ── Theme ── */
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ppp-theme', theme);
}

function setThemeSystem() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
  localStorage.removeItem('ppp-theme');
}

function syncThemeBtns() {
  const theme = document.documentElement.getAttribute('data-theme');
  const light = document.getElementById('pm-btn-light');
  const dark = document.getElementById('pm-btn-dark');
  if (!light || !dark) return;
  light.classList.toggle('active', theme === 'light');
  dark.classList.toggle('active', theme === 'dark');
}

/* ── Roadmap pin popup ── */
const RM_STAGES = [
  null,
  {
    label: 'Stage 1 · Completed', labelClass: 'done',
    title: 'Foundation',
    pills: [
      { text: 'Basic DSA ✓', cls: 'done' },
      { text: 'Prog. Basics ✓', cls: 'done' },
      { text: 'Math Fundamentals ✓', cls: 'done' },
    ],
    meta: 'Completed · 100% done',
    btn: 'Review', btnClass: 'btn-ghost'
  },
  {
    label: 'Stage 2 · Active', labelClass: 'active',
    title: 'Core Building',
    pills: [
      { text: 'OOPS 60%', cls: 'prog' },
      { text: 'DSA Patterns 45%', cls: 'prog' },
      { text: 'DBMS 0%', cls: '' },
      { text: 'OS Basics 0%', cls: '' },
    ],
    meta: '~12 days at 2h/day',
    btn: 'Continue →', btnClass: 'btn-primary'
  },
  {
    label: 'Stage 3 · Locked', labelClass: 'locked',
    title: 'Advanced',
    pills: [
      { text: 'Advanced DSA', cls: '' },
      { text: 'System Design', cls: '' },
      { text: 'Competitive Patterns', cls: '' },
    ],
    meta: 'Unlocks after Stage 2',
    btn: 'Preview', btnClass: 'btn-ghost'
  },
  {
    label: 'Stage 4 · Locked', labelClass: 'locked',
    title: 'Aptitude & Comm.',
    pills: [
      { text: 'Mock Tests', cls: '' },
      { text: 'Verbal Skills', cls: '' },
      { text: 'Data Interpretation', cls: '' },
    ],
    meta: 'Unlocks after Stage 3',
    btn: 'Preview', btnClass: 'btn-ghost'
  },
  {
    label: 'Stage 5 · Locked', labelClass: 'locked',
    title: 'Interview Prep',
    pills: [
      { text: 'HR Questions', cls: '' },
      { text: 'STAR Stories', cls: '' },
      { text: 'Company Rounds', cls: '' },
    ],
    meta: 'Unlocks after Stage 4',
    btn: 'Preview', btnClass: 'btn-ghost'
  },
  {
    label: 'Stage 6 · Final', labelClass: 'locked',
    title: 'Company Crunch',
    pills: [
      { text: 'TCS Prep', cls: '' },
      { text: 'Infosys Prep', cls: '' },
      { text: 'Day-Before Mode', cls: '' },
    ],
    meta: 'The final sprint before your drive',
    btn: 'Preview', btnClass: 'btn-ghost'
  }
];

let rmHoverTimer = null;

function showRmPopup(stageNum, pinEl) {
  const data = RM_STAGES[stageNum];
  if (!data) return;
  const popup = document.getElementById('rm-popup');
  if (!popup) return;

  document.getElementById('rm-popup-stage').textContent = data.label;
  document.getElementById('rm-popup-stage').className = 'rm-popup-stage ' + data.labelClass;
  document.getElementById('rm-popup-title').textContent = data.title;
  document.getElementById('rm-popup-meta').textContent = data.meta;

  const pillsEl = document.getElementById('rm-popup-pills');
  pillsEl.innerHTML = data.pills.map(p =>
    `<span class="rm-popup-pill ${p.cls}">${p.text}</span>`
  ).join('');

  const btn = document.getElementById('rm-popup-btn');
  btn.textContent = data.btn;
  btn.className = 'rm-popup-btn btn btn-sm ' + data.btnClass;

  // Position popup above the pin using fixed coords
  if (pinEl) {
    const rect = pinEl.getBoundingClientRect();
    const popupW = 280;
    let left = rect.left + rect.width / 2 - popupW / 2;
    // Clamp to viewport
    left = Math.max(8, Math.min(left, window.innerWidth - popupW - 8));
    popup.style.left = left + 'px';
    popup.style.top = '';
    popup.style.bottom = '';
    // Show temporarily off-screen to measure height, then position
    popup.classList.add('visible');
    const popupH = popup.offsetHeight;
    const topAbovePin = rect.top - popupH - 12;
    if (topAbovePin < 60) {
      // Not enough room above — show below
      popup.style.top = (rect.bottom + 12) + 'px';
    } else {
      popup.style.top = topAbovePin + 'px';
    }
  } else {
    popup.classList.add('visible');
  }
}

function closeRmPopup() {
  document.getElementById('rm-popup')?.classList.remove('visible');
}

function rmHover(event, stageNum) {
  clearTimeout(rmHoverTimer);
  showRmPopup(stageNum, event.currentTarget);
}

function rmLeave() {
  // Small delay so moving to popup doesn't close it
  rmHoverTimer = setTimeout(() => {
    const popup = document.getElementById('rm-popup');
    if (popup && !popup.matches(':hover')) closeRmPopup();
  }, 280);
}

function rmClick(event, stageNum) {
  event.stopPropagation();
  const popup = document.getElementById('rm-popup');
  if (popup?.classList.contains('visible')) {
    closeRmPopup();
  } else {
    showRmPopup(stageNum, event.currentTarget);
  }
}

// Close popup on outside click
document.addEventListener('click', (e) => {
  const popup = document.getElementById('rm-popup');
  if (popup && popup.classList.contains('visible') && !e.target.closest('.rm-pin') && !e.target.closest('.rm-popup')) {
    closeRmPopup();
  }
});

// Keep popup open when hovering over it
document.addEventListener('DOMContentLoaded', () => {
  const popup = document.getElementById('rm-popup');
  if (popup) {
    popup.addEventListener('mouseenter', () => clearTimeout(rmHoverTimer));
    popup.addEventListener('mouseleave', () => closeRmPopup());
  }
});

// Apply saved theme on load
(function() {
  const saved = localStorage.getItem('ppp-theme');
  if (saved) setTheme(saved);
  // Sync settings segmented control
  document.addEventListener('DOMContentLoaded', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const btns = document.querySelectorAll('#settings-preferences .seg-btn');
    // theme seg is first segmented control
    if (btns.length >= 3) {
      btns.forEach(b => b.classList.remove('active'));
      if (theme === 'light') btns[0].classList.add('active');
      else btns[1].classList.add('active');
    }
  });
})();

/* ── Sidebar (overlay, hidden by default) ── */
function openSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('sidebar-backdrop')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('sidebar-backdrop')?.classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Mobile Nav ── */
function toggleMobileNav() {
  const mn = document.getElementById('mobile-nav');
  if (mn) mn.classList.toggle('open');
}

function toggleMobileBottomNav() {
  openSidebar();
}

/* ── Profile Menu ── */
function toggleProfileMenu() {
  const menu = document.getElementById('profile-menu');
  if (menu) menu.classList.toggle('open');
}

document.addEventListener('click', (e) => {
  const menu = document.getElementById('profile-menu');
  if (menu && menu.classList.contains('open')) {
    if (!menu.closest('.profile-avatar').contains(e.target)) {
      menu.classList.remove('open');
    }
  }
});

/* ── Search ── */
function openSearch() {
  const overlay = document.getElementById('search-overlay');
  if (overlay) {
    overlay.classList.add('open');
    const input = document.getElementById('search-input');
    if (input) setTimeout(() => input.focus(), 50);
  }
}

function closeSearch() {
  const overlay = document.getElementById('search-overlay');
  if (overlay) overlay.classList.remove('open');
}

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault();
    openSearch();
  }
  if (e.key === 'Escape') {
    closeSearch();
    closeSidebar();
    document.getElementById('profile-menu')?.classList.remove('open');
  }
});

function filterSearch(val) {
  // Placeholder — in real app, would query backend
  const results = document.getElementById('search-results');
  if (!results) return;
  if (!val.trim()) {
    results.innerHTML = `
      <div class="search-section-label">Recent Searches</div>
      <div class="search-result-item">Two Pointer Pattern</div>
      <div class="search-result-item">TCS NQT Pattern</div>
      <div class="search-result-item">DBMS Normalization</div>
      <div class="search-section-label">Topics</div>
      <div class="search-result-item">📚 Two Pointer · DSA</div>
      <div class="search-result-item">📚 Sliding Window · DSA</div>
      <div class="search-section-label">Companies</div>
      <div class="search-result-item">🏢 TCS — 4 rounds</div>
      <div class="search-result-item">🏢 Infosys — 3 rounds</div>
    `;
    return;
  }
  results.innerHTML = `<div class="search-section-label">Results for "${val}"</div>
    <div class="search-result-item">📚 ${val} — DSA Topic</div>
    <div class="search-result-item">🏢 ${val} — Company</div>
    <div class="search-result-item">❓ ${val} — Interview Question</div>`;
}

/* ── Password Toggle ── */
function togglePassword(id) {
  const input = document.getElementById(id);
  if (!input) return;
  input.type = input.type === 'password' ? 'text' : 'password';
}

/* ── Password Strength ── */
function updateStrength(val) {
  const fill = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!fill || !label) return;

  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const configs = [
    { w: '0%', color: '', text: 'Enter a password' },
    { w: '25%', color: 'var(--danger)', text: 'Weak' },
    { w: '50%', color: 'var(--warning)', text: 'Fair' },
    { w: '75%', color: '#84cc16', text: 'Good' },
    { w: '100%', color: 'var(--success)', text: 'Strong' },
  ];
  const cfg = configs[score] || configs[0];
  fill.style.width = cfg.w;
  fill.style.background = cfg.color;
  label.textContent = cfg.text;
  label.style.color = cfg.color;
}

/* ── Segmented Control ── */
function selectSeg(el) {
  const parent = el.closest('.segmented-control');
  if (!parent) return;
  parent.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

/* ── College Autocomplete ── */
const COLLEGES = [
  'VIT Chennai', 'VIT Vellore', 'SRM Institute', 'Anna University',
  'NIT Trichy', 'NIT Surathkal', 'BITS Pilani', 'BITS Hyderabad',
  'PSG College', 'Amrita University', 'Manipal Institute',
  'Sastra University', 'Pondicherry University', 'CEG Anna University'
];

function filterColleges(val) {
  const dropdown = document.getElementById('college-dropdown');
  if (!dropdown) return;
  if (!val.trim()) { dropdown.classList.remove('open'); return; }

  const filtered = COLLEGES.filter(c => c.toLowerCase().includes(val.toLowerCase()));
  if (!filtered.length) { dropdown.classList.remove('open'); return; }

  dropdown.innerHTML = filtered.slice(0, 6).map(c =>
    `<div class="autocomplete-item" onclick="selectCollege('${c}')">${c}</div>`
  ).join('');
  dropdown.classList.add('open');
}

function selectCollege(name) {
  const input = document.getElementById('signup-college');
  if (input) input.value = name;
  const dropdown = document.getElementById('college-dropdown');
  if (dropdown) dropdown.classList.remove('open');
}

/* ── Onboarding ── */
let currentScreen = 1;
const totalScreens = 5;

function obNext() {
  if (currentScreen < totalScreens) {
    goToScreen(currentScreen + 1);
  } else {
    showPage('dashboard');
    showToast('Welcome aboard, Vishnu! Your roadmap is ready. 🎉', 'success');
  }
}

function obPrev() {
  if (currentScreen > 1) goToScreen(currentScreen - 1);
}

function goToScreen(n) {
  document.getElementById('ob-screen-' + currentScreen)?.classList.remove('active');
  document.getElementById('prog-' + currentScreen)?.classList.remove('active');

  currentScreen = n;

  document.getElementById('ob-screen-' + currentScreen)?.classList.add('active');
  const progStep = document.getElementById('prog-' + currentScreen);
  if (progStep) progStep.classList.add('active');

  // Mark previous as done
  for (let i = 1; i < currentScreen; i++) {
    const s = document.getElementById('prog-' + i);
    if (s) { s.classList.remove('active'); s.classList.add('done'); s.textContent = '✓'; }
  }

  const label = document.getElementById('prog-label');
  if (label) label.textContent = `Step ${currentScreen} of ${totalScreens}`;

  const backBtn = document.getElementById('ob-back');
  const nextBtn = document.getElementById('ob-next');
  if (backBtn) backBtn.style.visibility = currentScreen === 1 ? 'hidden' : 'visible';
  if (nextBtn) nextBtn.textContent = currentScreen === totalScreens ? 'Generate My Roadmap →' : 'Continue →';
}

function toggleCompany(el) {
  el.classList.toggle('selected');
}

function selectChip(el) {
  el.closest('.quick-chips').querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function selectMonth(el) {
  el.closest('.month-grid').querySelectorAll('.month-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function selectLang(el) {
  el.closest('.lang-grid').querySelectorAll('.lang-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

function selectTime(el) {
  el.closest('.time-grid').querySelectorAll('.time-card').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
}

const EMOJIS = ['😣', '😕', '😐', '🙂', '💪'];
function updateEmoji(slider, index) {
  const em = document.getElementById('emoji-' + index);
  if (em) em.textContent = EMOJIS[parseInt(slider.value) - 1];
}

/* ── Testimonials Carousel ── */
let currentSlide = 0;
const slides = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  currentSlide = n;
  if (slides[n]) slides[n].classList.add('active');
  if (dots[n]) dots[n].classList.add('active');
}

setInterval(() => {
  if (slides.length) goToSlide((currentSlide + 1) % slides.length);
}, 5000);

/* ── Quote Rotator (auth pages) ── */
let currentQuote = 0;
setInterval(() => {
  const quotes = document.querySelectorAll('.quote-item');
  if (!quotes.length) return;
  quotes.forEach(q => q.classList.remove('active'));
  currentQuote = (currentQuote + 1) % quotes.length;
  if (quotes[currentQuote]) quotes[currentQuote].classList.add('active');
}, 8000);

/* ── Forgot Password ── */
function showForgotSuccess() {
  const card = document.querySelector('#page-forgot .centered-card:not(.success-state)');
  const success = document.getElementById('forgot-success');
  if (card) card.style.display = 'none';
  if (success) success.style.display = 'block';
  startResendTimer();
}

let resendTimer = null;
function startResendTimer() {
  const btn = document.getElementById('resend-btn');
  if (!btn) return;
  let sec = 60;
  btn.disabled = true;
  btn.textContent = `Resend in ${sec}s`;
  clearInterval(resendTimer);
  resendTimer = setInterval(() => {
    sec--;
    if (btn) btn.textContent = sec > 0 ? `Resend in ${sec}s` : 'Resend email';
    if (sec <= 0) {
      clearInterval(resendTimer);
      if (btn) btn.disabled = false;
    }
  }, 1000);
}

/* ── Heatmap ── */
function buildHeatmap() {
  const grid = document.getElementById('heatmap-grid');
  if (!grid) return;
  const intensities = [0, 1, 2, 3, 4];
  for (let i = 0; i < 30; i++) {
    const cell = document.createElement('div');
    cell.className = 'heatmap-cell';
    const intensity = Math.random() > 0.3 ? intensities[Math.floor(Math.random() * 4) + 1] : 0;
    const opacities = [0.08, 0.2, 0.4, 0.7, 1];
    cell.style.background = intensity === 0
      ? 'var(--border)'
      : `rgba(99,102,241,${opacities[intensity]})`;
    cell.title = `Day ${i + 1}`;
    grid.appendChild(cell);
  }
}

/* ── Accordion ── */
function toggleAccordion(header) {
  const body = header.nextElementSibling;
  const icon = header.querySelector('span:last-child');
  if (!body) return;
  const isOpen = body.style.display !== 'none';
  body.style.display = isOpen ? 'none' : 'flex';
  if (icon) icon.textContent = isOpen ? '▾' : '▴';
}

/* ── Filter Tabs ── */
function filterTab(el) {
  const parent = el.closest('.filter-tabs, .settings-tabs');
  if (!parent) return;
  parent.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
}

/* ── Settings Tabs ── */
function settingsTab(el, id) {
  // Hide all settings panels
  ['account','preferences','notifications-tab','privacy','connected'].forEach(name => {
    const panel = document.getElementById('settings-' + name);
    if (panel) panel.style.display = 'none';
  });
  // Show selected
  const target = document.getElementById('settings-' + id);
  if (target) target.style.display = 'flex';

  // Update tab active states
  const tabBar = el.closest('.settings-tabs');
  if (tabBar) {
    tabBar.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
  }
}

/* ── Time label in preferences ── */
function updateTimeLabel(slider) {
  const labels = ['1 hour/day', '2 hours/day', '3 hours/day', '4+ hours/day'];
  const el = document.getElementById('time-label');
  if (el) el.textContent = 'Currently: ' + (labels[slider.value - 1] || '2 hours/day');
}

/* ── Delete Account Modal ── */
function showDeleteModal() {
  const modal = document.getElementById('delete-modal');
  if (modal) modal.style.display = 'flex';
}

function checkDeleteConfirm(val) {
  const btn = document.getElementById('delete-confirm-btn');
  if (btn) btn.disabled = val !== 'DELETE';
}

/* ── Resume Builder placeholder ── */
function openResumeBuilder() {
  showToast('Resume Builder coming soon! This is a prototype.', 'info');
}

function openMockSetup() {
  showToast('AI Mock Interview is a backend feature — prototype only.', 'info');
}

/* ── Toast Notifications ── */
function showToast(message, type = 'info', duration = 4000) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span>${icons[type] || icons.info}</span>
    <span style="flex:1">${message}</span>
    <button onclick="this.parentElement.remove()" style="background:none;color:var(--text-tertiary);font-size:1rem;padding:0 0 0 8px">✕</button>
    <div class="toast-progress"></div>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration + 300);
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  buildHeatmap();
  syncThemeBtns();

  // Show welcome toast after landing
  setTimeout(() => {
    if (document.getElementById('page-landing')?.classList.contains('active')) {
      showToast('This is a prototype. All data is placeholder.', 'info', 5000);
    }
  }, 2000);
});

/* ── Keyboard shortcuts hint ── */
document.addEventListener('keydown', (e) => {
  if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
    const active = document.activeElement;
    if (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA') return;
    showToast('Keyboard shortcuts: ⌘K = Search, Esc = Close, ? = Help', 'info');
  }
});

/* ── Close sidebar when clicking outside on desktop ── */
document.addEventListener('DOMContentLoaded', () => {
  // Settings: show account tab by default as flex column
  const acct = document.getElementById('settings-account');
  if (acct) acct.style.display = 'flex';
});
