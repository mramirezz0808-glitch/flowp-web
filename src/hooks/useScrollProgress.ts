import { useEffect, useState, type RefObject } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Re-computes a numeric value from an element's bounding rect on every scroll.
 * Returns `reducedValue` when the user prefers reduced motion.
 */
export function useScrollProgress<T extends number[]>(
  ref: RefObject<HTMLElement | null>,
  compute: (rect: DOMRect, vh: number) => T,
  initial: T,
  reducedValue: T,
): T {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(reducedValue);
      return;
    }
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const next = compute(el.getBoundingClientRect(), window.innerHeight);
      setValue((prev) => (prev.every((p, i) => Math.abs(p - next[i]) <= 0.004) ? prev : next));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
    // compute is expected to be a stable, pure function
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
  return value;
}
