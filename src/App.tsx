import { useCallback, useEffect, useMemo, useState } from 'react';
import { HEADER_H, type Need, type SectionId, type SpecialKey } from './data/content';
import { SiteContext, type ContactForm, type ContactPrefill, type SiteApi } from './SiteContext';
import { scrollToSection } from './lib/scroll';
import { useIsMobile } from './hooks/useViewport';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useReveal } from './hooks/useReveal';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Services, SpecialMarquee } from './sections/Services';
import { About } from './sections/About';
import { PortfolioTeaser } from './sections/PortfolioTeaser';
import { Process } from './sections/Process';
import { Packages } from './sections/Packages';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';
import { ServiceDialog } from './sections/ServiceDialog';
import { PortfolioDialog } from './sections/PortfolioDialog';

const EMPTY_FORM: ContactForm = { nombre: '', empresa: '', contacto: '', presupuesto: '', mensaje: '' };

export default function App() {
  const mobile = useIsMobile();
  const { scrolled, active } = useScrollSpy();
  const [menu, setMenu] = useState(false);
  const [service, setService] = useState<SpecialKey | null>(null);
  const [portfolio, setPortfolio] = useState(false);
  const [form, setFormState] = useState<ContactForm>(EMPTY_FORM);
  const [needs, setNeeds] = useState<Need[]>([]);

  useReveal();

  const closeAll = useCallback(() => {
    setMenu(false);
    setService(null);
    setPortfolio(false);
  }, []);

  const go = useCallback(
    (id: SectionId) => {
      closeAll();
      scrollToSection(id);
    },
    [closeAll],
  );

  const api = useMemo<SiteApi>(
    () => ({
      go,
      openService: (key) => {
        setMenu(false);
        setService(key);
      },
      closeService: () => setService(null),
      openPortfolio: () => {
        setMenu(false);
        setPortfolio(true);
      },
      closePortfolio: () => setPortfolio(false),
      contactWith: ({ mensaje, keepMensaje, needs: n }: ContactPrefill) => {
        if (mensaje !== undefined) setFormState((f) => ({ ...f, mensaje: keepMensaje && f.mensaje ? f.mensaje : mensaje }));
        if (n) setNeeds(n);
        go('contacto');
      },
      form,
      setForm: (patch) => setFormState((f) => ({ ...f, ...patch })),
      needs,
      toggleNeed: (need) => setNeeds((xs) => (xs.includes(need) ? xs.filter((x) => x !== need) : [...xs, need])),
    }),
    [go, form, needs],
  );

  // Lock page scroll behind the mobile menu and full-screen overlays.
  const locked = (menu && mobile) || !!service || portfolio;
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [locked]);

  // Close the menu when resizing up to desktop.
  useEffect(() => {
    if (!mobile) setMenu(false);
  }, [mobile]);

  // Escape closes the top-most layer.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (portfolio) setPortfolio(false);
      else if (service) setService(null);
      else if (menu) setMenu(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [portfolio, service, menu]);

  // Deep links: #servicio-web opens that overlay; other hashes land under the fixed header.
  useEffect(() => {
    const hash = location.hash.slice(1);
    const svc = hash.match(/^servicio-(marca|web|ads|videos)$/);
    if (svc) {
      setService(svc[1] as SpecialKey);
      return;
    }
    if (!hash || hash === 'inicio') return;
    const t = setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) window.scrollTo({ top: Math.round(el.getBoundingClientRect().top + window.scrollY - HEADER_H), behavior: 'instant' });
    }, 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <SiteContext.Provider value={api}>
      <Header mobile={mobile} scrolled={scrolled} active={active} menuOpen={menu} onToggleMenu={() => setMenu((m) => !m)} />
      {service && <ServiceDialog serviceKey={service} />}
      {portfolio && <PortfolioDialog />}
      <main>
        <Hero mobile={mobile} />
        <Services />
        <SpecialMarquee />
        <About />
        <PortfolioTeaser />
        <Process />
        <Packages />
        <Contact />
      </main>
      <Footer />
    </SiteContext.Provider>
  );
}
