/* =============================================
   SITE — shared page setup

   Loaded in the <head> of every editorial page (not photography.html).
   - Diagonal full-screen menu: the Menu button freezes the page where it
     is, then tilts it and slides it off diagonally to reveal the menu
     underneath, which sweeps in from the top left. Styles: diagonal-nav.css.
   - Scrolled nav state and .reveal fade-ins.
   - Pages load normally; the browser's own view transition (styles.css)
     fades between them.
   - Scripts that start loops or window listeners can register a clean-up
     with WB.onLeave(fn) (kept for page scripts; pages now load normally).
   ============================================= */
(function () {
  var leaving = [];
  window.WB = {
    onLeave: function (fn) { leaving.push(fn); },
    leave: function () {
      var fns = leaving;
      leaving = [];
      fns.forEach(function (fn) {
        try { fn(); } catch (err) { console.error(err); }
      });
    },
    lenis: null // wb-motion.js puts its Lenis instance here so the menu can pause it
  };

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Diagonal full-screen menu ---------- */
  function setUpMenu() {
    var root = document.getElementById('dnavRoot');
    if (!root) return;
    var page = document.getElementById('dpage');
    var menu = document.getElementById('dmenu');
    var openBtn = document.getElementById('dmenuOpen');
    var closeBtn = document.getElementById('dmenuClose');
    var links = menu.querySelectorAll('.dmenu__links a');
    var imgs = menu.querySelectorAll('.dmenu__frame img');
    var caption = menu.querySelector('[data-caption]');
    var state = 'closed'; // closed | opening | open | closing
    var savedY = 0;
    var timer = 0;

    // Hovering or focusing a link swaps the arch photo
    links.forEach(function (a, i) {
      a.style.setProperty('--i', i);
      function pick() {
        imgs.forEach(function (img) { img.classList.toggle('is-active', img.dataset.key === a.dataset.key); });
        if (a.dataset.caption) caption.textContent = a.dataset.caption;
      }
      a.addEventListener('mouseenter', pick);
      a.addEventListener('focus', pick);
    });

    function after(ms, fn) {
      clearTimeout(timer);
      timer = setTimeout(fn, reduce.matches ? 320 : ms);
    }

    function open() {
      if (state === 'open' || state === 'opening') return;
      if (state === 'closed') {
        if (WB.lenis) WB.lenis.stop();
        savedY = window.scrollY;
        root.style.setProperty('--d-y', savedY);
        root.classList.add('is-frozen');
        document.documentElement.classList.add('dnav-lock');
      }
      state = 'opening';
      page.setAttribute('inert', '');
      menu.removeAttribute('inert');
      menu.setAttribute('aria-hidden', 'false');
      openBtn.setAttribute('aria-expanded', 'true');
      // Let the frozen layout paint before the move starts
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { if (state === 'opening') root.classList.add('is-open'); });
      });
      after(1100, function () {
        state = 'open';
        closeBtn.focus({ preventScroll: true });
      });
    }

    function close(thenGo) {
      if (state === 'closed' || state === 'closing') return;
      state = 'closing';
      root.classList.remove('is-open');
      menu.setAttribute('inert', '');
      menu.setAttribute('aria-hidden', 'true');
      openBtn.setAttribute('aria-expanded', 'false');
      after(1080, function () {
        unfreeze();
        if (typeof thenGo === 'function') thenGo();
        else openBtn.focus({ preventScroll: true });
      });
    }

    function unfreeze() {
      state = 'closed';
      root.classList.remove('is-frozen');
      page.removeAttribute('inert');
      document.documentElement.classList.remove('dnav-lock');
      window.scrollTo({ top: savedY, behavior: 'instant' });
      if (WB.lenis) {
        WB.lenis.scrollTo(savedY, { immediate: true, force: true });
        WB.lenis.start();
      }
    }

    openBtn.addEventListener('click', open);
    closeBtn.addEventListener('click', function () { close(); });

    function onKey(e) { if (e.key === 'Escape' && state !== 'closed') close(); }
    document.addEventListener('keydown', onKey);

    // A link to the page that's already showing (or the logo on the home page) just closes the menu
    menu.querySelectorAll('a[href]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var url = new URL(a.href, location.href);
        var same = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '') &&
          url.search === location.search && !url.hash;
        if (same) { e.preventDefault(); close(); }
      });
    });

    // Coming back with the browser's back button can restore the page with the menu open
    window.addEventListener('pageshow', function (e) {
      if (e.persisted && state !== 'closed') {
        clearTimeout(timer);
        root.classList.remove('is-open');
        menu.setAttribute('inert', '');
        menu.setAttribute('aria-hidden', 'true');
        openBtn.setAttribute('aria-expanded', 'false');
        unfreeze();
      }
    });
  }

  /* ---------- Shared page setup ---------- */
  function setUpPage() {
    setUpMenu();

    var nav = document.getElementById('nav');
    if (nav) {
      var onScroll = function () { nav.classList.toggle('nav--scrolled', window.scrollY > 20); };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    var reveals = document.querySelectorAll('.reveal');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setUpPage);
  else setUpPage();
})();
