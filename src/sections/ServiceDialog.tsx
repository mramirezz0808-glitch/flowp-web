import { SPECIAL_ORDER, SPECIAL_SERVICES, type SpecialKey } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { Overlay } from '../components/ui/Overlay';
import { PillLink } from '../components/ui/PillCta';

const h3 = 'm-0 font-display text-[clamp(24px,2.4vw,34px)] font-black uppercase tracking-[-0.04em]';

export function ServiceDialog({ serviceKey }: { serviceKey: SpecialKey }) {
  const { closeService, openService, contactWith } = useSite();
  const svc = SPECIAL_SERVICES[serviceKey];

  return (
    <Overlay
      label={svc.name}
      onClose={closeService}
      glowClassName="-right-1/5 -top-[30%] w-[min(900px,120vw)] bg-[radial-gradient(circle,rgba(255,46,136,0.38),rgba(58,20,70,0.3)_38%,rgba(11,10,13,0)_66%)]"
    >
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-[22px] px-[clamp(20px,4vw,48px)] pt-[clamp(48px,7vw,110px)] pb-[clamp(40px,5vw,64px)]">
        <div className="text-xs font-extrabold uppercase tracking-[0.3em] text-pink">Servicio especializado</div>
        <h2 className="m-0 font-display text-[clamp(40px,7.6vw,112px)] font-black uppercase leading-[0.92] tracking-[-0.06em] text-balance">{svc.name}</h2>
        <p className="m-0 max-w-[620px] text-[clamp(18px,1.6vw,22px)] leading-normal text-cream/82">{svc.pitch}</p>
        <div className="mt-2 flex flex-wrap gap-2.5">
          <PillLink size="md" href="#contacto" onClick={anchorClick(() => contactWith({ mensaje: `Quiero cotizar: ${svc.name}.` }))}>
            Cotizar este servicio
          </PillLink>
          <a
            href="#contacto"
            onClick={anchorClick(() => contactWith({ mensaje: `Quiero mi asesoría gratis sobre ${svc.name}.` }))}
            className="flex min-h-[52px] items-center rounded-full border border-lime px-[22px] text-[15px] font-extrabold text-lime no-underline hover:bg-lime hover:text-ink"
          >
            Asesoría gratis
          </a>
        </div>
      </div>

      <div className="relative mx-auto grid max-w-[1200px] gap-[clamp(36px,5vw,72px)] px-[clamp(20px,4vw,48px)] pt-[clamp(16px,3vw,40px)] pb-[clamp(64px,8vw,110px)] grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))]">
        <div className="flex flex-col gap-4">
          <h3 className={h3}>
            Qué <span className="text-pink">incluye</span>
          </h3>
          <ul className="m-0 list-none border-t border-cream/14 p-0">
            {svc.items.map((it) => (
              <li key={it} className="flex gap-3 border-b border-cream/14 py-3.5 text-base font-bold">
                <span aria-hidden="true" className="font-extrabold text-pink">
                  ✓
                </span>
                {it}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className={h3}>
            Para <span className="text-pink">quién</span>
          </h3>
          <p className="m-0 text-[17px] leading-[1.6] text-cream/82">{svc.forWho}</p>
          <div className="mt-3 text-xs font-extrabold uppercase tracking-[0.2em] text-cream/60">Otros servicios</div>
          <div className="flex flex-wrap gap-2">
            {SPECIAL_ORDER.filter((k) => k !== serviceKey).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => openService(k)}
                className="min-h-11 rounded-full border border-cream/25 bg-transparent px-4 py-2.5 font-sans text-sm font-extrabold text-cream hover:border-pink hover:text-pink"
              >
                {SPECIAL_SERVICES[k].name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Overlay>
  );
}
