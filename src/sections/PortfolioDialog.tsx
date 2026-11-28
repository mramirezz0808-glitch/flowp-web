import { useEffect, useRef, useState } from 'react';
import { INSTAGRAM_URL, PORTFOLIO_URL, REELS } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { Overlay } from '../components/ui/Overlay';
import { PillLink } from '../components/ui/PillCta';
import { prefersReducedMotion } from '../lib/motion';
import { cx } from '../components/ui/cx';

const dt = 'text-xs font-extrabold uppercase tracking-[0.18em] text-pink';
const dd = 'mt-1.5 mb-0 ml-0 text-[15px] leading-normal text-cream/80';

export function PortfolioDialog() {
  const { closePortfolio, contactWith } = useSite();
  const [index, setIndex] = useState(0);
  const [sound, setSound] = useState(false);
  const [paused, setPaused] = useState(true);
  const wantPause = useRef(prefersReducedMotion());
  const videoRef = useRef<HTMLVideoElement>(null);
  const reel = REELS[index];

  // (Re)start playback whenever the dialog opens or the reel changes.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.load();
    if (!wantPause.current) v.play().catch(() => {});
  }, [index]);

  const toggleSound = () => {
    const v = videoRef.current;
    const on = !sound;
    if (v) {
      v.muted = !on;
      if (on) {
        wantPause.current = false;
        v.play().catch(() => {});
      }
    }
    setSound(on);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      wantPause.current = false;
      v.play().catch(() => {});
    } else {
      wantPause.current = true;
      v.pause();
    }
  };

  return (
    <Overlay
      label="Portafolio"
      onClose={closePortfolio}
      maxWidth="max-w-[1360px]"
      glowClassName="-right-1/5 -top-[10%] w-[min(900px,110vw)] bg-[radial-gradient(circle,rgba(255,46,136,0.28),rgba(58,20,70,0.22)_38%,rgba(11,10,13,0)_66%)]"
      barExtra={<span className="ml-2 font-sans text-[13px] font-extrabold uppercase tracking-[0.2em] text-cream/65">Portafolio</span>}
    >
      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-[clamp(36px,5vw,64px)] px-[clamp(20px,4vw,48px)] pt-[clamp(40px,6vw,96px)] pb-[clamp(64px,8vw,110px)]">
        <h2 className="m-0 font-display text-[clamp(34px,5vw,72px)] font-black uppercase leading-[0.96] tracking-[-0.05em]">
          Trabajo <span className="text-pink">real.</span>
        </h2>

        <article className="grid items-center gap-[clamp(32px,5vw,80px)] grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))]">
          <div className="flex flex-col gap-[22px]">
            <div role="tablist" aria-label="Proyectos" className="flex flex-wrap gap-2 pb-1.5">
              {REELS.map((r, i) => {
                const on = index === i;
                return (
                  <button
                    key={r.cliente}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setIndex(i)}
                    className={cx(
                      'flex min-h-11 items-center gap-2.5 rounded-full border py-2.5 pr-[18px] pl-3 font-sans text-sm font-extrabold transition-[background-color,color,transform] duration-200 ease-out-quint active:scale-[0.97]',
                      on ? 'border-pink bg-pink text-ink' : 'border-cream/30 bg-transparent text-cream',
                    )}
                  >
                    <span className="text-xs opacity-70">0{i + 1}</span>
                    {r.cliente}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-pink px-[13px] py-[7px] text-xs font-extrabold uppercase tracking-[0.08em] text-ink">Audiovisual</span>
              <span className="rounded-full border border-cream/30 px-[13px] py-1.5 text-xs font-extrabold uppercase tracking-[0.08em]">{reel.formato}</span>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="text-sm font-extrabold uppercase tracking-[0.18em] text-cream/65">{reel.cliente}</span>
              <h3 className="m-0 font-display text-[clamp(32px,4.4vw,64px)] font-black uppercase leading-[0.95] tracking-[-0.05em] text-balance">{reel.titulo}</h3>
            </div>
            <dl className="m-0 grid gap-x-7 gap-y-4 border-t border-cream/14 pt-5 grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
              <div>
                <dt className={dt}>Objetivo</dt>
                <dd className={dd}>{reel.objetivo}</dd>
              </div>
              <div>
                <dt className={dt}>Solución</dt>
                <dd className={dd}>{reel.solucion}</dd>
              </div>
            </dl>
            <PillLink
              href="#contacto"
              className="self-start"
              onClick={anchorClick(() => contactWith({ needs: ['Audiovisual'], mensaje: `Vi el video de ${reel.cliente} y quiero algo así para mi marca.` }))}
            >
              Quiero un video así
            </PillLink>
          </div>

          <div className="flex justify-center">
            <div className="relative aspect-[9/16] w-[min(100%,380px)] overflow-hidden rounded-[28px] border border-cream/14 bg-ink-2 shadow-[0_30px_80px_rgba(255,46,136,0.25)]">
              <video
                ref={videoRef}
                src={reel.src}
                muted={!sound}
                loop
                playsInline
                autoPlay={!wantPause.current}
                onPlay={() => setPaused(false)}
                onPause={() => setPaused(true)}
                preload="auto"
                aria-label={`Video de ${reel.cliente}: ${reel.titulo}`}
                className="absolute inset-0 size-full bg-ink object-contain"
              />
              <button
                type="button"
                onClick={toggleSound}
                aria-pressed={sound}
                className="absolute right-3.5 bottom-3.5 flex min-h-11 items-center gap-2 rounded-full border border-cream/30 bg-ink/75 px-4 py-2.5 font-sans text-[13px] font-extrabold text-cream backdrop-blur-sm transition-transform duration-150 ease-out-quint active:scale-[0.96]"
              >
                {sound ? 'Silenciar' : 'Activar sonido'}
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={paused ? 'Reproducir reel' : 'Pausar reel'}
                className="absolute left-3.5 bottom-3.5 flex size-11 items-center justify-center rounded-full border-none bg-pink text-sm font-extrabold text-ink transition-transform duration-150 ease-out-quint active:scale-[0.94]"
              >
                {paused ? '▶' : '❚❚'}
              </button>
            </div>
          </div>
        </article>

        <div className="flex flex-wrap gap-2.5">
          <PillLink size="md" href={PORTFOLIO_URL} target="_blank" rel="noopener">
            Ver portafolio completo
          </PillLink>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener"
            className="flex min-h-[52px] items-center gap-2.5 rounded-full border border-cream/30 px-[18px] text-[15px] font-extrabold text-cream no-underline transition-[border-color] duration-200 hover:border-pink hover:text-cream"
          >
            Ver más en Instagram <span className="text-pink">↗</span>
          </a>
        </div>
      </div>
    </Overlay>
  );
}
