'use client';

import { useEffect } from 'react';

/**
 * Pure IntersectionObserver without synchronous `getBoundingClientRect()` calls,
 * eliminating Lighthouse "Forced reflow" warnings and keeping CLS at 0.
 */
export function useRevealObserver(deps: ReadonlyArray<unknown> = []) {
  useEffect(() => {
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('.reveal, .dia-reveal')
    );
    if (targets.length === 0) return;

    const activate = (el: HTMLElement) => {
      if (el.classList.contains('dia-reveal')) {
        el.classList.add('dia-animating');
        el.addEventListener(
          'animationend',
          () => {
            el.classList.remove('dia-animating');
            el.classList.add('is-visible');
          },
          { once: true }
        );
      } else {
        el.classList.add('is-visible');
      }
    };

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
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
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    targets.forEach((el) => {
      if (
        el.classList.contains('is-visible') ||
        el.classList.contains('dia-animating')
      ) {
        return;
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
