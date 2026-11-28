import { useState } from 'react';
import { SERVICES, SPECIAL_ORDER, SPECIAL_SERVICES } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { PillLink } from '../components/ui/PillCta';
import { Container, Label, SectionTitle } from '../components/ui/Typography';
import { Glow } from '../components/ui/Icons';
import { cx } from '../components/ui/cx';

export function Services() {
  const { contactWith } = useSite();
  const [open, setOpen] = useState(0);

  return (
    <section id="servicios" className="relative scroll-mt-[72px] overflow-hidden bg-ink">
      <Glow className="-right-1/4 -top-1/5 w-[min(1000px,120vw)] bg-[radial-gradient(circle,rgba(255,46,136,0.32),rgba(58,20,70,0.25)_35%,rgba(11,10,13,0)_65%)]" />
      <Container className="flex flex-col gap-[clamp(36px,5vw,64px)] py-[clamp(80px,10vw,140px)]">
        <div className="grid items-end gap-x-16 gap-y-5 grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
          <SectionTitle accent="un flujo.">Tres áreas,</SectionTitle>
          <p className="m-0 max-w-[360px] text-base leading-[1.55] text-cream/72">
            Cada área resuelve un problema distinto. Toca una para ver qué logras y qué te entregamos.
          </p>
        </div>

        <div className="flex flex-col border-t border-cream/16">
          {SERVICES.map((s, i) => {
            const on = open === i;
            const panelId = `svc-${s.n}`;
            return (
              <div key={s.n} className="border-b border-cream/16">
                <button
                  type="button"
                  onClick={() => setOpen(on ? -1 : i)}
                  aria-expanded={on}
                  aria-controls={panelId}
                  className="grid w-full grid-cols-[clamp(44px,6vw,80px)_minmax(0,1fr)_48px] items-center gap-4 border-none bg-transparent py-[clamp(22px,2.6vw,34px)] text-left font-sans text-cream"
                >
                  <span className={cx('text-[15px] font-bold transition-colors duration-200', on ? 'text-pink' : 'text-cream/55')}>[{s.n}]</span>
                  <span
                    className={cx(
                      'font-display text-[clamp(26px,4vw,58px)] font-black uppercase leading-none tracking-[-0.05em] transition-colors duration-200',
                      on ? 'text-cream' : 'text-cream/60',
                    )}
                  >
                    {s.name}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cx(
                      'flex size-[46px] items-center justify-center rounded-full text-base transition-[transform,background-color] duration-300 ease-out-quint',
                      on ? 'rotate-90 bg-pink text-ink' : 'bg-cream/8 text-cream',
                    )}
                  >
                    ↗
                  </span>
                </button>
                <div
                  id={panelId}
                  className={cx('grid transition-[grid-template-rows] duration-[420ms] ease-out-quint', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}
                  inert={!on}
                >
                  <div className="overflow-hidden">
                    <div
                      className={cx(
                        'grid gap-[clamp(24px,3vw,56px)] pb-[clamp(28px,3vw,44px)] grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] transition-[opacity,transform] duration-[420ms] ease-out-quint',
                        on ? 'opacity-100' : '-translate-y-2 opacity-0',
                      )}
                    >
                      <div className="flex flex-col gap-[22px]">
                        <div className="flex flex-col gap-2">
                          <Label>El problema</Label>
                          <p className="m-0 text-base leading-[1.55] text-pretty text-cream/80">{s.problema}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Label className="text-pink">Lo que logras</Label>
                          <p className="m-0 font-display text-[clamp(18px,1.6vw,24px)] font-medium leading-[1.3] tracking-[-0.02em] text-pretty">{s.valor}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {s.beneficios.map((b) => (
                            <span key={b} className="flex items-center gap-2 rounded-full border border-lime/50 px-3.5 py-2 text-sm font-extrabold text-lime">
                              <span aria-hidden="true">+</span>
                              {b}
                            </span>
                          ))}
                        </div>
                        <PillLink
                          href="#contacto"
                          className="self-start"
                          onClick={anchorClick(() => contactWith({ needs: [s.need], mensaje: `Quiero cotizar ${s.short}.`, keepMensaje: true }))}
                        >
                          {s.cta}
                        </PillLink>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Entregables</Label>
                        <ul className="m-0 grid list-none gap-x-6 p-0 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
                          {s.items.map((it) => (
                            <li key={it} className="flex items-center gap-2.5 border-b border-cream/10 py-3 text-[15px] font-bold">
                              <span className="size-1.5 flex-none rounded-full bg-pink" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

/** Pink marquee of specialised services; each opens its detail overlay. Pauses on hover. */
export function SpecialMarquee() {
  const { openService } = useSite();
  const items = [...SPECIAL_ORDER, ...SPECIAL_ORDER];
  return (
    <section aria-label="Servicios especializados" className="overflow-hidden border-y-2 border-ink bg-pink text-ink">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        {items.map((key, i) => (
          <a
            key={key + i}
            href={`#servicio-${key}`}
            aria-hidden={i >= SPECIAL_ORDER.length ? true : undefined}
            tabIndex={i >= SPECIAL_ORDER.length ? -1 : undefined}
            onClick={anchorClick(() => openService(key))}
            className="flex items-center gap-[clamp(18px,2vw,32px)] whitespace-nowrap px-[clamp(14px,1.4vw,22px)] py-[clamp(18px,2vw,28px)] font-display text-[clamp(26px,3.6vw,54px)] font-black uppercase leading-none tracking-[-0.04em] text-ink no-underline transition-colors duration-200 hover:text-cream"
          >
            {SPECIAL_SERVICES[key].name}
            <span aria-hidden="true" className="flex size-[clamp(34px,3.4vw,50px)] items-center justify-center rounded-full bg-ink text-[0.45em] text-pink">
              ✦
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
