import { HEADER_H, type SectionId } from '../data/content';
import { prefersReducedMotion } from './motion';

/** Smooth-scroll to a section, offsetting the fixed header. */
export function scrollToSection(id: SectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = id === 'inicio' ? 0 : el.getBoundingClientRect().top + window.scrollY - HEADER_H;
  requestAnimationFrame(() => window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
}
