// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('mobile-nav');
if (toggle && menu) {
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  };
  toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

// Header turns solid after the hero
const header = document.getElementById('header');
const onScroll = () => header && header.classList.toggle('solid', window.scrollY > window.innerHeight * 0.6);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Live Chiang Mai clock
const timeEl = document.getElementById('cm-time');
const dateEl = document.getElementById('cm-date');
const tick = () => {
  const now = new Date();
  try {
    const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(now);
    const d = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Bangkok', weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }).format(now);
    if (timeEl) timeEl.textContent = `${t}  Chiang Mai, Thailand`;
    if (dateEl) dateEl.textContent = d;
  } catch (e) { /* keep the static fallback text */ }
};
tick();
setInterval(tick, 1000);

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
