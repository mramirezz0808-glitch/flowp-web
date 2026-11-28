import { createContext, useContext } from 'react';
import type { Need, SectionId, SpecialKey } from './data/content';

export interface ContactForm {
  nombre: string;
  empresa: string;
  contacto: string;
  presupuesto: string;
  mensaje: string;
}

export interface ContactPrefill {
  mensaje?: string;
  /** Only set the message if the user hasn't typed one yet. */
  keepMensaje?: boolean;
  needs?: Need[];
}

export interface SiteApi {
  /** Closes overlays and smooth-scrolls to a section. */
  go: (id: SectionId) => void;
  openService: (key: SpecialKey) => void;
  closeService: () => void;
  openPortfolio: () => void;
  closePortfolio: () => void;
  /** Prefills the contact form, closes overlays and scrolls to #contacto. */
  contactWith: (prefill: ContactPrefill) => void;
  form: ContactForm;
  setForm: (patch: Partial<ContactForm>) => void;
  needs: Need[];
  toggleNeed: (need: Need) => void;
}

export const SiteContext = createContext<SiteApi | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteContext.Provider>');
  return ctx;
}

/** onClick helper for in-page anchors: keeps the href for no-JS/new-tab, scrolls smoothly otherwise. */
export function anchorClick(fn: () => void) {
  return (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    fn();
  };
}
