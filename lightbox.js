/*
  Click to enlarge for case study images (styles in styles.css, "Click to enlarge").
  Any <img data-zoom> opens at its natural size in an overlay.
  Closes with the button, a click anywhere, or Escape, and gives focus back to the image.
*/
(() => {
  const images = document.querySelectorAll('img[data-zoom]');
  if (!images.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');

  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'lightbox-close';
  close.setAttribute('aria-label', 'Close');
  close.textContent = '×';

  const big = document.createElement('img');
  box.append(close, big);
  document.body.append(box);

  let opener = null;

  const hide = () => {
    box.hidden = true;
    document.documentElement.style.overflow = '';
    if (opener) opener.focus();
  };

  const show = img => {
    opener = img;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    box.setAttribute('aria-label', img.alt);
    box.hidden = false;
    box.scrollTop = 0;
    document.documentElement.style.overflow = 'hidden';
    close.focus();
  };

  images.forEach(img => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', () => show(img));
    img.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(img); }
    });
  });

  box.addEventListener('click', hide);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) hide(); });
})();
