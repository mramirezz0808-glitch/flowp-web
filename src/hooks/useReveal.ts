import { useEffect } from 'react';
import { EASE, prefersReducedMotion } from '../lib/motion';

const SELECTOR = 'h2, h3, p, li, form, button[aria-expanded], img, [data-reveal]';
const SKIP = '#inicio, #nosotros, #proceso li, header, nav, [id^="svc-"], [data-no-reveal]';

/** Blur-and-rise reveal for content below the fold, staggered top-to-bottom. */
export function useReveal() {
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    let io: IntersectionObserver | undefined;
    const t = setTimeout(() => {
      const set = new Set<Element>();
      document.querySelectorAll('main section, footer').forEach((sec) =>
        sec.querySelectorAll(SELECTOR).forEach((el) => {
          if (!el.closest(SKIP)) set.add(el);
        }),
      );
      const els = [...set].filter((el) => {
        for (let p = el.parentElement; p; p = p.parentElement) if (set.has(p)) return false;
        return true;
      }) as HTMLElement[];
      const vh = window.innerHeight;
      const pending = els.filter((el) => el.getBoundingClientRect().top > vh * 0.92);
      pending.forEach((el) => (el.style.opacity = '0'));

      let queue: HTMLElement[] = [];
      let raf = 0;
      const flush = () => {
        raf = 0;
        queue.sort((a, b) => {
          const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
          return ra.top - rb.top || ra.left - rb.left;
        });
        queue.forEach((el, i) => {
          const a = el.animate(
            [
              { opacity: 0, transform: 'translateY(28px)', filter: 'blur(6px)' },
              { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' },
            ],
            { duration: 800, delay: Math.min(i, 6) * 70, easing: EASE, fill: 'backwards' },
          );
          el.style.opacity = '';
          a.onfinish = () => a.cancel();
        });
        queue = [];
      };
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              io!.unobserve(en.target);
              queue.push(en.target as HTMLElement);
            }
          });
          if (queue.length && !raf) raf = requestAnimationFrame(flush);
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      );
      pending.forEach((el) => io!.observe(el));
    }, 80);
    return () => {
      clearTimeout(t);
      io?.disconnect();
    };
  }, []);
}
