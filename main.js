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

// Footer year
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();
