/* Diagonal full-screen nav — preview (index-diagonal-nav.html).
   Opening freezes the page at its scroll spot, then tilts and slides it
   down diagonally to reveal the menu, which sweeps in from the top left. */
(() => {
  const root = document.getElementById('dnavRoot');
  if (!root) return;
  const page = document.getElementById('dpage');
  const menu = document.getElementById('dmenu');
  const openBtn = document.getElementById('dmenuOpen');
  const closeBtn = document.getElementById('dmenuClose');
  const links = menu.querySelectorAll('.dmenu__links a');
  const imgs = menu.querySelectorAll('.dmenu__frame img');
  const caption = menu.querySelector('[data-caption]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let state = 'closed'; // closed | opening | open | closing
  let savedY = 0;
  let timer = 0;

  links.forEach((a, i) => a.style.setProperty('--i', i));

  function show(key, text) {
    imgs.forEach(img => img.classList.toggle('is-active', img.dataset.key === key));
    if (text) caption.textContent = text;
  }
  links.forEach(a => {
    const pick = () => show(a.dataset.key, a.dataset.caption);
    a.addEventListener('mouseenter', pick);
    a.addEventListener('focus', pick);
  });

  function after(ms, fn) {
    clearTimeout(timer);
    timer = setTimeout(fn, reduce ? 320 : ms);
  }

  function open() {
    if (state === 'open' || state === 'opening') return;
    if (state === 'closed') {
      savedY = window.scrollY;
      root.style.setProperty('--d-y', savedY);
      root.classList.add('is-frozen');
      document.documentElement.style.overflow = 'hidden';
    }
    state = 'opening';
    page.setAttribute('inert', '');
    menu.removeAttribute('inert');
    menu.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    // Let the frozen layout paint before the move starts
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-open')));
    after(1100, () => { state = 'open'; closeBtn.focus({ preventScroll: true }); });
  }

  function close(thenGo) {
    if (state === 'closed' || state === 'closing') return;
    state = 'closing';
    root.classList.remove('is-open');
    menu.setAttribute('inert', '');
    menu.setAttribute('aria-hidden', 'true');
    openBtn.setAttribute('aria-expanded', 'false');
    after(1080, () => {
      unfreeze();
      if (thenGo) thenGo(); else openBtn.focus({ preventScroll: true });
    });
  }

  function unfreeze() {
    state = 'closed';
    root.classList.remove('is-frozen');
    page.removeAttribute('inert');
    document.documentElement.style.overflow = '';
    window.scrollTo({ top: savedY, behavior: 'instant' });
  }

  openBtn.addEventListener('click', open);
  closeBtn.addEventListener('click', () => close());
  document.addEventListener('keydown', onKey);
  function onKey(e) { if (e.key === 'Escape' && state !== 'closed') close(); }

  // Logo in the menu: just close, we're already home
  menu.querySelector('.dmenu__logo').addEventListener('click', e => { e.preventDefault(); close(); });

  // If a page swap happens (swup) while the menu is open, put everything back
  if (window.WB) WB.onLeave(() => {
    clearTimeout(timer);
    document.removeEventListener('keydown', onKey);
    document.documentElement.style.overflow = '';
  });
})();
