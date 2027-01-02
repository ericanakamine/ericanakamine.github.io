// The moving name: full screen with phrases on the home page, and a low strip at the end of every page.
// Also the line of photos on the About page. Without this file the name, the headline and the photos still show.
{
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = document.querySelector('.top');
  if (document.querySelector('.sky:not(.end)')) {
    const top = () => nav.classList.toggle('over', scrollY < 40);
    top(); addEventListener('scroll', top, { passive: true });
  }
  for (const sky of document.querySelectorAll('.sky')) {
    const scene = sky.querySelector('.scene'), stop = sky.querySelector('.pause');
    for (const cls of ['pane two', 'pane']) {
      const glass = document.createElement('div'), inner = document.createElement('div'), copy = scene.cloneNode(true);
      glass.className = 'glass ' + cls; inner.className = 'in'; glass.setAttribute('aria-hidden', 'true');
      copy.querySelectorAll('h1').forEach(h => { const p = document.createElement('p'); p.className = h.className; p.innerHTML = h.innerHTML; h.replaceWith(p); });
      inner.append(copy); glass.append(inner); scene.after(glass);
    }
    if (still) continue;
    // every copy runs on the same clock, so the glass always shows what is really behind it
    const moving = () => sky.getAnimations({ subtree: true }).filter(a => a.animationName);
    const sync = () => { const t = document.timeline.currentTime; moving().forEach(a => { a.startTime = t - (!a.animationName.startsWith('belt') && a.effect.target.closest('.two') ? 15000 : 0); }); };
    const sets = [...sky.querySelectorAll('.says')].map(s => [...s.children]);
    let now = 0, timer = 0, stopped = false, seen = true;
    const turn = () => {
      const was = now; now = (now + 1) % sets[0].length;
      for (const set of sets) {
        set[now].classList.add('next'); set[now].offsetWidth;
        set[was].classList.remove('on'); set[now].classList.remove('next'); set[now].classList.add('on');
      }
    };
    // moves only while it is on screen and not paused
    const run = () => {
      const on = !stopped && seen;
      moving().forEach(a => on ? a.play() : a.pause());
      clearInterval(timer); if (sets.length && on && !document.hidden) timer = setInterval(turn, 5200);
    };
    requestAnimationFrame(() => {
      sync();
      new IntersectionObserver(([e]) => { if (e.isIntersecting !== seen || !timer) { seen = e.isIntersecting; run(); } }).observe(sky);
    });
    document.addEventListener('visibilitychange', run);
    stop.hidden = false;
    stop.addEventListener('click', () => { stopped = !stopped; stop.textContent = stopped ? 'Play' : 'Pause'; run(); });
  }
  // home: a small scroll down from the opening carries the page to the introduction; scrolling up stays free
  const open = document.querySelector('.sky:not(.end)');
  if (open && !still) {
    const end = () => Math.round(open.getBoundingClientRect().bottom + scrollY - nav.offsetHeight);
    const before = () => scrollY < end() - 2;
    let going = false, last = 0, landed = 0, from = null;
    const go = () => {
      if (going) return;
      going = true;
      const y = scrollY, far = end() - y, t0 = performance.now(), ms = 450 + 450 * Math.min(1, far / innerHeight);
      const step = t => {
        const p = Math.min(1, Math.max(0, (t - t0) / ms)), e = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
        scrollTo({ top: y + far * e, behavior: 'instant' });
        if (p < 1) requestAnimationFrame(step); else { going = false; last = landed = performance.now(); }
      };
      requestAnimationFrame(step);
    };
    addEventListener('wheel', e => {
      if (e.ctrlKey) return;
      if (going) { e.preventDefault(); return; }
      // what is left of the same trackpad swipe must not push past the introduction; held for 0.8s at most
      if (e.deltaY > 0 && last && e.timeStamp - last < 140 && e.timeStamp - landed < 800) { last = e.timeStamp; e.preventDefault(); return; }
      last = 0;
      if (e.deltaY > 0 && e.deltaY > Math.abs(e.deltaX) && before()) { e.preventDefault(); go(); }
    }, { passive: false });
    addEventListener('touchstart', e => { from = e.touches.length === 1 && before() ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
    addEventListener('touchmove', e => {
      if (going) { if (e.cancelable) e.preventDefault(); return; }
      if (!from || e.touches.length > 1) return;
      const up = from[1] - e.touches[0].clientY, side = Math.abs(from[0] - e.touches[0].clientX);
      if (up > 4 && up > side && e.cancelable) { e.preventDefault(); from = null; go(); }
    }, { passive: false });
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || !['ArrowDown', 'PageDown', ' '].includes(e.key)) return;
      if (e.key === ' ' && e.target.closest('button, a')) return;
      if (going || before()) { e.preventDefault(); go(); }
    });
  }
  const photos = document.querySelector('.photos');
  if (photos && !still) {
    const row = photos.querySelector('.photos-row'), stop = photos.querySelector('.pause');
    let stopped = false, seen = false;
    for (let i = 0; i < 3; i++) {
      const copy = row.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true'); copy.querySelectorAll('img').forEach(m => { m.alt = ''; });
      row.after(copy);
    }
    photos.classList.add('moving');
    const run = () => photos.classList.toggle('on', seen && !stopped);
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting; run();
      if (seen) photos.querySelectorAll('img').forEach(m => { m.loading = 'eager'; });
    }, { rootMargin: '300px 0px' }).observe(photos);
    stop.hidden = false;
    stop.addEventListener('click', () => { stopped = !stopped; stop.textContent = stopped ? 'Play' : 'Pause'; run(); });
  }
}
