import { useEffect, useState } from 'react';
import { HEADER_H, NAV, type SectionId } from '../data/content';

/** Tracks whether the page has scrolled and which section is under the header. */
export function useScrollSpy() {
  const [state, setState] = useState<{ scrolled: boolean; active: SectionId }>({ scrolled: false, active: 'inicio' });
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight;
      let active: SectionId = 'inicio';
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= HEADER_H + vh * 0.3) active = id;
      }
      if (vh + window.scrollY >= document.documentElement.scrollHeight - 4) active = 'contacto';
      const scrolled = window.scrollY > 12;
      setState((s) => (s.active === active && s.scrolled === scrolled ? s : { active, scrolled }));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return state;
}
