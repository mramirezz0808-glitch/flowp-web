import { REELS } from '../data/content';
import { useSite } from '../SiteContext';
import { prefersReducedMotion } from '../lib/motion';

export function PortfolioTeaser() {
  const { openPortfolio } = useSite();
  return (
    <section id="portafolio" className="scroll-mt-[72px] bg-ink">
      <div className="mx-auto max-w-[1360px] px-[clamp(20px,4vw,48px)] pt-[clamp(56px,7vw,96px)]">
        <button
          type="button"
          onClick={openPortfolio}
          aria-haspopup="dialog"
          className="relative grid min-h-[clamp(260px,30vw,380px)] w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-6 overflow-hidden rounded-[clamp(20px,2.4vw,32px)] border border-cream/20 bg-ink p-[clamp(28px,4vw,56px)] text-left font-sans text-cream transition-[border-color,transform] duration-300 ease-out-quint hover:border-pink active:scale-[0.99]"
        >
          <video
            src={REELS[0].src}
            muted
            loop
            playsInline
            autoPlay={!prefersReducedMotion()}
            preload="metadata"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-40"
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(11,10,13,0.92),rgba(11,10,13,0.55)_60%,rgba(255,46,136,0.25))]" />
          <span className="relative flex flex-col gap-3">
            <span className="text-xs font-extrabold uppercase tracking-[0.28em] text-pink">Portafolio</span>
            <span className="font-display text-[clamp(32px,5.4vw,84px)] font-black uppercase leading-[0.92] tracking-[-0.055em]">
              Mira lo que
              <br />
              hacemos
            </span>
            <span className="text-base font-bold text-cream/85">
              {REELS.length} proyectos · {REELS.map((r) => r.cliente).join(', ')}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="relative flex size-[clamp(64px,8vw,112px)] items-center justify-center rounded-full bg-pink text-[clamp(22px,2.6vw,34px)] text-ink shadow-[0_0_40px_rgba(255,46,136,0.55)]"
          >
            ▶
          </span>
        </button>
      </div>
    </section>
  );
}
