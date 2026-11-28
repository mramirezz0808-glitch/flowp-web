import { useEffect, useRef } from 'react';
import { NAV, NAV_MAIN, PORTFOLIO_URL, WHATSAPP_QUOTE_URL, type SectionId } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { Logo } from '../components/ui/Logo';
import { PillLink } from '../components/ui/PillCta';
import { cx } from '../components/ui/cx';
import { EASE, prefersReducedMotion } from '../lib/motion';

interface HeaderProps {
  mobile: boolean;
  scrolled: boolean;
  active: SectionId;
  menuOpen: boolean;
  onToggleMenu: () => void;
}

export function Header({ mobile, scrolled, active, menuOpen, onToggleMenu }: HeaderProps) {
  const { go } = useSite();
  const open = mobile && menuOpen;

  return (
    <>
      <a
        href="#servicios"
        onClick={anchorClick(() => go('servicios'))}
        className="fixed left-3 -top-15 z-100 rounded-full bg-pink px-4 py-2.5 font-extrabold text-ink no-underline focus:top-3"
      >
        Saltar al contenido
      </a>

      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[14px] transition-[background-color,border-color] duration-250',
          scrolled || menuOpen ? 'bg-ink/82' : 'bg-ink/0',
          scrolled ? 'border-cream/10' : 'border-transparent',
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-6 px-[clamp(20px,4vw,48px)]">
          <a
            href="#inicio"
            onClick={anchorClick(() => go('inicio'))}
            aria-label="Flowp, ir al inicio"
            className="pb-[5px] text-2xl leading-none tracking-[-0.03em] text-cream no-underline hover:text-cream"
          >
            <Logo />
          </a>

          {!mobile && (
            <>
              <nav aria-label="Principal" className="flex items-center gap-1">
                {NAV_MAIN.map(([id, label]) => {
                  const on = active === id;
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={anchorClick(() => go(id))}
                      aria-current={on ? 'true' : undefined}
                      className={cx(
                        'relative px-4 py-3 text-sm font-bold text-cream no-underline transition-opacity duration-200 hover:text-cream hover:opacity-100',
                        on ? 'opacity-100' : 'opacity-70',
                      )}
                    >
                      {label}
                      <span
                        className={cx(
                          'absolute inset-x-4 bottom-1.5 h-0.5 origin-left bg-pink transition-transform duration-300 ease-out-quint',
                          on ? 'scale-x-100' : 'scale-x-0',
                        )}
                      />
                    </a>
                  );
                })}
              </nav>
              <PillLink href="#contacto" onClick={anchorClick(() => go('contacto'))}>
                Hablemos
              </PillLink>
            </>
          )}

          {mobile && (
            <button
              type="button"
              onClick={onToggleMenu}
              aria-expanded={open}
              aria-controls="menu-movil"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="relative size-12 rounded-full border-none bg-pink p-0 transition-transform duration-150 ease-out-quint active:scale-[0.94]"
            >
              <span className={cx('absolute inset-x-[15px] top-[19px] h-0.5 bg-ink transition-transform duration-250 ease-out-quint', open && 'translate-y-1 rotate-45')} />
              <span className={cx('absolute inset-x-[15px] top-[27px] h-0.5 bg-ink transition-transform duration-250 ease-out-quint', open && '-translate-y-1 -rotate-45')} />
            </button>
          )}
        </div>
      </header>

      {open && <MobileMenu active={active} />}
    </>
  );
}

function MobileMenu({ active }: { active: SectionId }) {
  const { go } = useSite();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    ref.current?.querySelectorAll('[data-menu-item]').forEach((el, i) =>
      el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], {
        duration: 400,
        delay: 40 + i * 50,
        easing: EASE,
        fill: 'backwards',
      }),
    );
  }, []);

  return (
    <nav
      ref={ref}
      id="menu-movil"
      aria-label="Menú móvil"
      className="fixed inset-x-0 top-[72px] bottom-0 z-49 flex flex-col justify-between overflow-y-auto bg-ink px-5 pt-4 pb-7"
    >
      <div className="flex flex-col">
        {NAV.map(([id, label], i) => (
          <a
            key={id}
            data-menu-item=""
            href={`#${id}`}
            onClick={anchorClick(() => go(id))}
            className={cx(
              'flex items-baseline gap-3.5 border-b border-cream/10 py-4 font-display text-[clamp(34px,10vw,54px)] font-black uppercase leading-[1.05] tracking-[-0.04em] no-underline',
              active === id ? 'text-pink' : 'text-cream',
            )}
          >
            <span className="font-sans text-[13px] font-extrabold text-pink">0{i + 1}</span>
            {label}
          </a>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-2.5">
        <a href={PORTFOLIO_URL} target="_blank" rel="noopener" className="rounded-full border border-cream/35 p-[17px] text-center text-lg font-extrabold text-cream no-underline">
          Ver portafolio ↗
        </a>
        <a href={WHATSAPP_QUOTE_URL} target="_blank" rel="noopener" className="rounded-full bg-pink p-[18px] text-center text-lg font-extrabold text-ink no-underline hover:text-ink">
          Escribir por WhatsApp
        </a>
      </div>
    </nav>
  );
}
