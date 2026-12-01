'use client';

import { useEffect } from 'react';

/**
 * Observes `.reveal`, `.dia-reveal`, and `[data-spell-reveal]` elements to replicate
 * the exact entrance animations from the original HTML demo without mutating React text nodes.
 */
export function useRevealObserver(deps: ReadonlyArray<unknown> = []) {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.reveal, .dia-reveal, [data-spell-reveal]'
      )
    );
    if (targets.length === 0) return;

    const activate = (el: HTMLElement) => {
      if (el.hasAttribute('data-spell-reveal')) {
        el.classList.add('spell-visible');
      } else {
        el.classList.add('is-visible');
        if (el.classList.contains('dia-reveal')) {
          el.addEventListener(
            'animationend',
            () => el.classList.add('dia-done'),
            { once: true }
          );
        }
      }
    };

    if (!('IntersectionObserver' in window)) {
      targets.forEach(activate);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          activate(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => {
      if (
        el.classList.contains('is-visible') ||
        el.classList.contains('spell-visible')
      ) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => activate(el));
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
