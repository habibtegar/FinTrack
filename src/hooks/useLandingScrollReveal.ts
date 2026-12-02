import { useEffect } from 'react';

/**
 * Observes all `.ft-reveal` elements inside the landing page container
 * and marks them visible once when they enter the viewport.
 */
export function useLandingScrollReveal(): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.ft-reveal'));
    if (elements.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('ft-reveal-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('ft-reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        // Reveal elements already in the initial viewport smoothly on next frame
        requestAnimationFrame(() => {
          el.classList.add('ft-reveal-visible');
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);
}
