import { useRef } from 'react';
import { NOTS } from '../data/content';
import { useScrollProgress } from '../hooks/useScrollProgress';
import { clamp01 } from '../lib/motion';
import { cx } from '../components/ui/cx';

const SEG = 0.75 / NOTS.length;

/**
 * "Lo que no somos": each line gets struck through as you scroll,
 * then the Flowp statement fades in over the textured background.
 */
export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [np] = useScrollProgress(ref, (r, vh) => [clamp01((vh * 0.85 - r.top) / (r.height * 0.55))], [0], [1]);
  const finished = np >= 0.75;

  return (
    <section id="nosotros" className="relative scroll-mt-[72px] overflow-hidden bg-ink text-cream">
      <img
        src="/assets/textura-nosotros.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-0 size-full object-cover"
      />
      {/* Darkens the bright band of the texture so the cream type stays readable. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/55" />
      <div
        ref={ref}
        className="relative mx-auto flex max-w-[1360px] flex-col items-center gap-[clamp(8px,1.4vw,16px)] px-[clamp(20px,4vw,48px)] pt-[clamp(80px,10vw,150px)] pb-[clamp(120px,14vw,200px)] text-center"
      >
        <div className="mb-[clamp(14px,2vw,28px)] text-xs font-extrabold uppercase tracking-[0.3em] text-cream/75">Lo que no somos</div>
        {NOTS.map((t, i) => {
          const s = clamp01((np - i * SEG) / SEG);
          return (
            <div
              key={t}
              className="font-display text-[clamp(36px,7vw,108px)] font-black uppercase leading-[0.95] tracking-[-0.06em] transition-opacity duration-300"
              style={{ opacity: s >= 1 ? 0.3 : 1 }}
            >
              <span
                className="bg-[linear-gradient(#FF2E88,#FF2E88)] bg-no-repeat [background-position:0_56%] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]"
                style={{ backgroundSize: `${(s * 100).toFixed(1)}% 0.14em` }}
              >
                {t}
              </span>
            </div>
          );
        })}
        <h2
          className={cx(
            'relative z-2 m-0 mt-[clamp(36px,5vw,72px)] font-display text-[clamp(40px,7.6vw,118px)] font-black uppercase leading-[0.9] tracking-[-0.06em] [text-shadow:0_0.04em_0.3em_rgba(11,10,13,0.45)] transition-[opacity,transform] duration-[500ms,600ms] ease-out-quint',
            finished ? 'opacity-100' : 'translate-y-[18px] opacity-[0.12]',
          )}
        >
          Somos Flowp.
          <br />
          <span className="text-pink">Jugamos en serio.</span>
        </h2>
        <div className={cx('relative z-2 mt-[clamp(18px,2vw,28px)] flex flex-wrap justify-center gap-2 transition-opacity delay-150 duration-500', finished ? 'opacity-100' : 'opacity-[0.12]')}>
          <span className="rounded-full bg-pink px-4 py-[9px] text-[15px] font-extrabold text-ink">Juguetones</span>
          <span className="rounded-full bg-cream px-4 py-[9px] text-[15px] font-extrabold text-ink">Irreverentes</span>
          <span className="rounded-full border-2 border-cream px-4 py-[7px] text-[15px] font-extrabold">Optimistas</span>
        </div>
      </div>

      {/* Dark wave that blends into the next section. */}
      <svg aria-hidden="true" viewBox="0 0 1440 80" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(46px,5.5vw,80px)] w-full">
        <path d="M0 20 C 300 -10, 560 60, 860 30 S 1260 -10, 1440 0 L 1440 80 L 0 80 Z" fill="#0B0A0D" />
      </svg>
    </section>
  );
}
