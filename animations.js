/*
  Animações de texto reutilizáveis (ver animations.css).
  Carregado no <head>, para o texto não piscar antes de animar.
*/
(() => {
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('has-motion');

  const COUNT_MS = 900;

  // Conta de 0 até o número do elemento, mantendo prefixo e sufixo ("100K+", "70.4%").
  // Textos sem número, como "Millions", ficam como estão.
  function countUp(el) {
    const finalText = el.textContent;
    const match = finalText.trim().match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;

    const [, prefix, number, suffix] = match;
    const target = Number(number);
    const decimals = (number.split('.')[1] || '').length;
    let start;

    const frame = now => {
      start ??= now;
      const progress = Math.min((now - start) / COUNT_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // desacelera no final
      el.textContent = progress < 1
        ? prefix + (target * eased).toFixed(decimals) + suffix
        : finalText;
      if (progress < 1) requestAnimationFrame(frame);
    };

    el.textContent = prefix + (0).toFixed(decimals) + suffix;
    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Cada elemento anima uma única vez, quando entra na tela
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        observer.unobserve(target);
        if (target.dataset.animate === 'count') countUp(target);
        else target.classList.add('is-visible');
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('[data-animate]').forEach(el => {
      if (el.dataset.delay) el.style.setProperty('--delay', el.dataset.delay + 'ms');
      observer.observe(el);
    });
  });
})();
