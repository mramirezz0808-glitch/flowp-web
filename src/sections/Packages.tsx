import { PACKS } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { PillLink } from '../components/ui/PillCta';
import { Container, SectionHeader, SectionTitle } from '../components/ui/Typography';
import { cx } from '../components/ui/cx';

export function Packages() {
  const { contactWith } = useSite();
  return (
    <section id="paquetes" className="relative scroll-mt-[72px] overflow-hidden bg-ink">
      <Container className="flex flex-col gap-[clamp(36px,4.5vw,60px)] pt-[clamp(40px,5vw,72px)] pb-[clamp(64px,8vw,110px)]">
        <SectionHeader
          title={<SectionTitle accent="flow.">Elige tu</SectionTitle>}
          intro="Tres formas de empezar. Cotiza la que más se parezca a lo que necesitas y la ajustamos contigo."
        />
        <div className="grid items-stretch gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))]">
          {PACKS.map((p) => {
            const top = !!p.top;
            return (
              <article
                key={p.name}
                className={cx(
                  'relative flex flex-col gap-[22px] rounded-3xl border p-[clamp(24px,2.4vw,34px)] transition-transform duration-300 ease-out-quint hover:-translate-y-1',
                  top ? 'border-pink bg-pink text-ink' : 'border-cream/16 bg-cream/4 text-cream',
                )}
              >
                <div className="flex min-h-[30px] items-center justify-between gap-3">
                  <span className="text-[13px] font-extrabold uppercase tracking-[0.14em] opacity-75">{p.para}</span>
                  {top && <span className="rounded-full bg-ink px-3 py-[7px] text-xs font-extrabold text-cream">El más elegido</span>}
                </div>
                <h3 className="m-0 font-display text-[clamp(30px,3vw,44px)] font-black uppercase leading-none tracking-[-0.05em]">{p.name}</h3>
                <p className="-mt-1.5 mb-0 text-[15px] font-bold leading-normal text-pretty opacity-85">{p.problema}</p>
                <ul className="m-0 flex flex-1 list-none flex-col p-0">
                  {p.items.map((it) => (
                    <li key={it} className={cx('flex items-start gap-3 border-b py-[11px] text-[15px] font-bold leading-[1.4]', top ? 'border-ink/16' : 'border-cream/10')}>
                      <span aria-hidden="true" className={cx('flex-none font-extrabold', top ? 'text-ink' : 'text-pink')}>
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-extrabold uppercase tracking-[0.18em] opacity-70">Obtienes</span>
                  <span className="text-base font-extrabold leading-[1.4]">{p.obtienes}</span>
                </div>
                <PillLink
                  size="md"
                  spread
                  href="#contacto"
                  rootClassName={top ? 'bg-ink text-cream hover:text-cream' : 'bg-pink text-ink hover:text-ink'}
                  dotClassName={top ? 'bg-pink text-ink' : 'bg-ink text-cream'}
                  onClick={anchorClick(() => contactWith({ mensaje: `Quiero cotizar el paquete ${p.name}.` }))}
                >
                  Solicitar {p.name}
                </PillLink>
              </article>
            );
          })}
        </div>
        <p className="m-0 text-base leading-normal text-cream/78">
          ¿Necesitas algo a medida?{' '}
          <a href="#contacto" onClick={anchorClick(() => contactWith({ mensaje: 'Quiero agendar mi asesoría gratis.' }))} className="font-extrabold text-lime hover:text-cream">
            Arrancamos con tu asesoría gratis ↗
          </a>
        </p>
      </Container>
    </section>
  );
}
