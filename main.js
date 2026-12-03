(function () {
  // Mobile menu
  var burger = document.getElementById('burger'), nav = document.getElementById('site-nav');
  function menu(open) { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', String(open)); }
  if (burger && nav) {
    burger.addEventListener('click', function () { menu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) menu(false); });
  }

  // Reveal on scroll + yellow highlighter sweep
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      en.target.querySelectorAll && en.target.querySelectorAll('mark.hl').forEach(function (m) { m.classList.add('in'); });
      io.unobserve(en.target);
    });
  }, { threshold: 0.15 }) : null;
  document.querySelectorAll('.reveal, mark.hl').forEach(function (el) {
    if (io) io.observe(el); else { el.classList.add('in'); }
  });

  // Scroll-linked motion: sliding words, hero zoom, rotating mountain mark
  var words = document.getElementById('slide-words');
  var hero = document.querySelector('.heroimg');
  var mark = document.querySelector('.bigmark');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function onScroll() {
    if (reduce) return;
    var y = window.scrollY;
    if (words) {
      var r = words.getBoundingClientRect();
      words.style.setProperty('--sx', Math.max(0, (window.innerHeight - r.top) * 0.5));
    }
    if (hero) hero.style.setProperty('--hz', Math.min(1, y / 600));
    if (mark) mark.style.setProperty('--rot', (y * 0.03).toFixed(2));
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Gallery arrows
  var t = document.getElementById('life-track');
  function step(d) { t.scrollBy({ left: d * t.clientWidth * 0.8, behavior: 'smooth' }); }
  if (t) {
    document.getElementById('life-prev').addEventListener('click', function () { step(-1); });
    document.getElementById('life-next').addEventListener('click', function () { step(1); });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
