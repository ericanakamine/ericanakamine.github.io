// Tokyo clock, grid toggle, current section, header hidden over the footer.
{
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clocks = document.querySelectorAll('[data-clock]');
  const tick = () => { const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' }).format(new Date()); clocks.forEach(c => c.textContent = t + ' (JST)'); };
  if (clocks.length) { tick(); setInterval(tick, 15000); }

  const toggles = document.querySelectorAll('[data-grid]');
  const setGrid = on => { root.classList.toggle('grid-on', on); toggles.forEach(b => b.setAttribute('aria-pressed', on)); };
  let saved = false; try { saved = sessionStorage.grid === '1'; } catch {}
  setGrid(saved);
  const flip = () => { const on = !root.classList.contains('grid-on'); setGrid(on); try { sessionStorage.grid = on ? '1' : '0'; } catch {} };
  toggles.forEach(b => b.addEventListener('click', flip));
  addEventListener('keydown', e => { if (e.key === 'g' && !e.metaKey && !e.ctrlKey && !e.altKey) flip(); });

  const links = [...document.querySelectorAll('[data-index] a')];
  const targets = links.map(a => document.querySelector(a.getAttribute('href')));
  if (links.length) {
    const mark = () => { let n = 0; targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top < innerHeight * .4) n = i; }); links.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
    addEventListener('scroll', mark, { passive: true }); mark();
  }

  // the header leaves once the footer covers the lower 40% of the window, and returns on the way back up
  const head = document.querySelector('.top'), foot = document.querySelector('.foot');
  if (head && foot) new IntersectionObserver(([e]) => head.classList.toggle('away', e.isIntersecting), { rootMargin: '0px 0px -40% 0px' }).observe(foot);
}
