/**
 * Animate on Scroll Utility
 * Trigger animations when elements enter viewport using Intersection Observer
 * Respects prefers-reduce-motion
 */

const AnimateOnScroll = {
  /**
   * Initialize animations for elements with animation classes
   * @param {Object} options - Configuration options
   * @param {string} options.selector - CSS selector for elements to animate (default: '[data-animate]')
   * @param {number} options.threshold - Intersection threshold 0-1 (default: 0.1)
   * @param {string} options.rootMargin - Root margin for intersection (default: '0px')
   */
  init(options = {}) {
    const {
      selector = '[data-animate]',
      threshold = 0.1,
      rootMargin = '0px'
    } = options;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // If user prefers reduced motion, skip animation setup and just show elements
    if (prefersReducedMotion) {
      document.querySelectorAll(selector).forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    // Create Intersection Observer
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        // Add animation class when element enters viewport
        if (entry.isIntersecting) {
          const animationClass = entry.target.dataset.animate || 'animate-fade-up';
          entry.target.classList.add(animationClass);
          // Optional: unobserve after animation to improve performance
          // observer.unobserve(entry.target);
        }
      });
    }, {
      threshold,
      rootMargin
    });

    // Observe all matching elements
    document.querySelectorAll(selector).forEach(el => {
      observer.observe(el);
    });
  },

  /**
   * Manually trigger animation on specific element
   * @param {HTMLElement} element - Element to animate
   * @param {string} animationClass - Animation class to add (default: 'animate-fade-up')
   */
  animateElement(element, animationClass = 'animate-fade-up') {
    if (!element) return;
    element.classList.add(animationClass);
  }
};

// Auto-initialize if DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    AnimateOnScroll.init();
  });
} else {
  AnimateOnScroll.init();
}
