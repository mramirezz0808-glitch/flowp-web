import { useRef } from 'react';
import { STEPS } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { clamp01 } from '../lib/motion';
import { PillLink } from '../components/ui/PillCta';
import { Container, SectionHeader, SectionTitle } from '../components/ui/Typography';
import { Glow } from '../components/ui/Icons';
import { cx } from '../components/ui/cx';

/** Five steps whose progress bars fill in sequence as the section scrolls by. */
export function Process() {
  const { contactWith } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const [pp] = useScrollProgress(ref, (r, vh) => [clamp01((vh * 0.85 - r.top) / (r.height * 0.7))], [0], [1]);

  return (
    <section id="proceso" className="relative scroll-mt-[72px] overflow-hidden bg-ink">
      <Glow className="-left-[30%] top-[10%] w-[min(1100px,130vw)] bg-[radial-gradient(circle,rgba(58,20,70,0.75),rgba(58,20,70,0.2)_40%,rgba(11,10,13,0)_66%)]" />
      <div ref={ref}>
        <Container className="flex flex-col gap-[clamp(40px,5vw,72px)] py-[clamp(72px,9vw,130px)]">
          <SectionHeader
            title={<SectionTitle accent="trabajamos.">Así</SectionTitle>}
            intro={
              <>
                Empezamos escuchando. <strong className="text-lime">La primera conversación no te cuesta nada.</strong>
              </>
            }
          />
          <ol className="m-0 grid list-none gap-x-[clamp(20px,2vw,28px)] gap-y-[clamp(28px,2.4vw,36px)] p-0 grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))]">
            {STEPS.map((step, i) => {
              const fill = clamp01(pp * STEPS.length - i);
              const on = fill > 0.02;
              return (
                <li
                  key={step.t}
                  className={cx('flex flex-col gap-3.5 transition-[opacity,transform] duration-[400ms,500ms] ease-out-quint', on ? 'opacity-100' : 'translate-y-3 opacity-40')}
                >
                  <div className="relative h-[3px] overflow-hidden rounded-xs bg-cream/14">
                    <span
                      className={cx('absolute inset-0 origin-left transition-transform duration-200 ease-linear', step.free ? 'bg-lime' : 'bg-pink')}
                      style={{ transform: `scaleX(${fill.toFixed(3)})` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2.5 pt-2">
                    <span
                      className={cx(
                        'font-display text-[clamp(40px,4vw,58px)] font-black leading-none tracking-[-0.05em] transition-colors duration-300',
                        on ? (step.free ? 'text-lime' : 'text-pink') : 'text-cream/28',
                      )}
                    >
                      0{i + 1}
                    </span>
                    {step.free && <span className="rounded-full bg-lime px-3 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-ink">Gratis</span>}
                  </div>
                  <h3 className="m-0 font-display text-[clamp(19px,1.5vw,23px)] font-medium leading-[1.15] tracking-[-0.02em]">{step.t}</h3>
                  <p className="m-0 text-[15px] leading-[1.55] text-pretty text-cream/72">{step.d}</p>
                </li>
              );
            })}
          </ol>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-cream/12 pt-[clamp(8px,1vw,16px)]">
            <PillLink tone="lime" size="md" href="#contacto" className="mt-6" onClick={anchorClick(() => contactWith({ mensaje: 'Quiero agendar mi asesoría gratis.' }))}>
              Agendar asesoría gratis
            </PillLink>
            <span className="mt-6 text-sm font-bold text-cream/70">30 minutos · por videollamada o en Lima</span>
          </div>
        </Container>
      </div>
    </section>
  );
}
