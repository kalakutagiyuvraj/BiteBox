// BiteBox - JavaScript

// ---------- Hero dish slideshow ----------
(function () {
  var slider = document.querySelector('.hero-slider');
  if (!slider) return;

  var slides = slider.querySelectorAll('.slide');
  var dotsBox = slider.querySelector('.slider-dots');
  var current = 0;
  var timer = null;
  var DELAY = 4500;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build dots
  var dots = [];
  slides.forEach(function (_, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Show dish ' + (i + 1));
    b.addEventListener('click', function () { goTo(i); restart(); });
    dotsBox.appendChild(b);
    dots.push(b);
  });

  function goTo(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle('active', i === current);
      s.setAttribute('aria-hidden', i === current ? 'false' : 'true');
    });
    dots.forEach(function (d, i) { d.classList.toggle('active', i === current); });
    // make sure the next slide's image is already loading
    var next = slides[(current + 1) % slides.length].querySelector('img');
    if (next) next.loading = 'eager';
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () { goTo(current + 1); }, DELAY);
  }
  function stop() { clearInterval(timer); timer = null; }
  function restart() { stop(); start(); }

  slider.querySelector('.prev').addEventListener('click', function () { goTo(current - 1); restart(); });
  slider.querySelector('.next').addEventListener('click', function () { goTo(current + 1); restart(); });

  // Pause while hovering or focused
  slider.addEventListener('mouseenter', stop);
  slider.addEventListener('mouseleave', start);
  slider.addEventListener('focusin', stop);
  slider.addEventListener('focusout', start);

  // Keyboard arrows while focus is inside the slider
  slider.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { goTo(current - 1); restart(); }
    if (e.key === 'ArrowRight') { goTo(current + 1); restart(); }
  });

  // Touch swipe
  var startX = null;
  slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; stop(); }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) goTo(current + (dx < 0 ? 1 : -1));
    startX = null;
    start();
  });

  // Pause when the tab is hidden
  document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });

  goTo(0);
  start();
})();
