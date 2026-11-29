import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CASE_STUDIES, PORTFOLIO_VIDEOS, VIDEO_FORMATS, type CaseStudy, type CaseTag, type PortfolioVideo } from '../data/portfolio';
import { LogoText } from '../components/ui/Logo';
import { PillLink } from '../components/ui/PillCta';
import { cx } from '../components/ui/cx';

const pad = 'px-[clamp(20px,5vw,64px)]';
const glowText = '[text-shadow:0_0_30px_rgba(255,46,136,0.5)]';
const display = 'm-0 font-display font-extrabold leading-none tracking-[-0.04em] text-blush text-balance';

function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('text-[13px] font-bold uppercase tracking-[0.2em] text-pink', className)}>{children}</div>;
}

function ArrowUpRight({ size = 22, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

const TAG_ICONS: Record<CaseTag, ReactNode> = {
  ai: <path d="M9.94 14.06 4 20M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" />,
  viral: (
    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
  ),
  sales: (
    <>
      <circle cx="8" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
    </>
  ),
};

/** Neon rings behind the hero. */
function NeonBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_55%,#3a0f3a_0%,rgba(11,10,13,0)_70%)]" />
      <div className="absolute -left-1/5 top-[180px] h-[1100px] w-[90%] rounded-full border-3 border-[#ff3d97] opacity-80 blur-[2px] shadow-[0_0_40px_8px_rgba(255,46,136,0.55),inset_0_0_40px_8px_rgba(255,46,136,0.35)]" />
      <div className="absolute -right-[30%] top-[340px] h-[1000px] w-[80%] rounded-full border-3 border-[#ff3d97] opacity-70 blur-[2px] shadow-[0_0_50px_10px_rgba(255,46,136,0.5),inset_0_0_40px_8px_rgba(255,46,136,0.3)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(11,10,13,0.2)_0%,rgba(11,10,13,0)_40%,#0B0A0D_100%)]" />
    </div>
  );
}

const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

function VideoCard({ video, onOpen }: { video: PortfolioVideo; onOpen: () => void }) {
  const [duration, setDuration] = useState<string>();
  return (
    <article className="flex flex-col gap-4">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] border border-blush/10 bg-[#1a1419] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(255,46,136,0.5)]">
        <video
          src={`${video.src}#t=0.8`}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedMetadata={(e) => e.currentTarget.duration && setDuration(formatTime(e.currentTarget.duration))}
          onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
          onMouseLeave={(e) => e.currentTarget.pause()}
          onClick={onOpen}
          className="block size-full cursor-pointer object-cover"
        />
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Reproducir ${video.title}`}
          className="absolute right-4 bottom-4 flex size-14 items-center justify-center rounded-full border-none bg-pink shadow-[0_0_30px_rgba(255,46,136,0.6)] transition-transform duration-200 hover:scale-[1.08] active:scale-[0.96]"
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" className="fill-ink">
            <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />
          </svg>
        </button>
        <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-bold text-blush backdrop-blur-sm">{duration ?? '—'}</div>
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col gap-1.5">
          <h3 className="m-0 font-display text-[19px] font-bold tracking-[-0.02em] text-blush">{video.title}</h3>
          <div className="text-sm text-blush/60">{video.client}</div>
        </div>
        <div className="flex-none rounded-full border border-pink/50 px-[11px] py-[5px] text-xs font-bold text-[#ff6fae]">{video.cat}</div>
      </div>
    </article>
  );
}

function VideoModal({ video, onClose }: { video: PortfolioVideo; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(8,6,8,0.88)] p-6 backdrop-blur-[10px]"
    >
      <div onClick={(e) => e.stopPropagation()} className="flex w-[min(1100px,100%)] flex-col gap-[18px]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="font-display text-xl font-bold text-blush">{video.title}</div>
            <div className="text-sm text-blush/60">
              {video.client} · {video.cat}
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-11 flex-none items-center justify-center rounded-full border border-blush/30 bg-transparent text-blush hover:border-pink hover:text-pink"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="h-[min(78vh,620px)] overflow-hidden rounded-[20px] border border-pink/40 bg-black shadow-[0_0_80px_-20px_rgba(255,46,136,0.6)]">
          <video key={video.id} src={video.src} controls autoPlay playsInline className="block size-full bg-black object-contain" />
        </div>
      </div>
    </div>
  );
}

function CaseStudyBlock({ study }: { study: CaseStudy }) {
  const tile = 'flex flex-col bg-ink p-7';
  return (
    <>
      <div className="flex flex-col gap-4">
        {study.eyebrow && <Eyebrow>{study.eyebrow}</Eyebrow>}
        <h2 className={cx(display, 'text-[clamp(30px,4.5vw,56px)]')}>{study.name}</h2>
        <p className="m-0 max-w-[640px] text-[17px] leading-[1.55] text-pretty text-blush/75">{study.description}</p>
        {study.tags && (
          <div className="mt-1 flex flex-wrap gap-2.5">
            {study.tags.map((t) => (
              <div key={t.label} className="flex items-center gap-2.5 rounded-full border border-pink/50 px-4 py-2.5 text-sm font-semibold text-blush">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF2E88" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {TAG_ICONS[t.icon]}
                </svg>
                {t.label}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid items-center gap-10 grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[20px] border border-blush/12 bg-blush/12">
          <div className={cx(tile, 'col-span-2 gap-2 px-7 py-8')}>
            <div className="flex flex-wrap items-baseline gap-[18px] font-display font-extrabold tracking-[-0.04em] tabular-nums">
              <span className="text-[clamp(32px,4vw,48px)] text-blush/40">{study.growth.from}</span>
              <span className="sr-only">a</span>
              <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FF2E88" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
              <span className={cx('text-[clamp(48px,6vw,80px)] text-pink', glowText)}>{study.growth.to}</span>
            </div>
            <div className="text-[15px] font-semibold text-blush">{study.growth.label}</div>
          </div>
          <div className={cx(tile, 'gap-1.5')}>
            <div className="font-display text-[32px] font-bold tracking-[-0.03em] text-blush tabular-nums">{study.stat.value}</div>
            <div className="text-sm text-blush/60">{study.stat.label}</div>
          </div>
          <a
            href={study.link.href}
            target="_blank"
            rel="noopener"
            className={cx(tile, 'justify-between gap-1.5 text-blush no-underline transition-colors hover:bg-[#1a0f17] hover:text-pink')}
          >
            <ArrowUpRight />
            <div className="text-sm font-bold">{study.link.label}</div>
          </a>
        </div>

        {study.image && (
          <a
            href={study.link.href}
            target="_blank"
            rel="noopener"
            className="block overflow-hidden rounded-[20px] border border-pink/35 shadow-[0_0_60px_-20px_rgba(255,46,136,0.5)]"
          >
            <img src={study.image.src} alt={study.image.alt} loading="lazy" className="block h-auto w-full" />
          </a>
        )}
        {study.shots && (
          <div className="grid grid-cols-2 gap-5">
            {study.shots.map((s) => (
              <figure key={s.src} className="m-0 flex flex-col gap-3.5">
                <div className="aspect-[3/4] overflow-hidden rounded-[20px] border border-pink/35 shadow-[0_0_60px_-20px_rgba(255,46,136,0.5)]">
                  <img src={s.src} alt={s.alt} loading="lazy" className="block size-full object-cover" />
                </div>
                <figcaption className="flex flex-col gap-1">
                  <div className="font-display text-2xl font-bold tracking-[-0.03em] text-pink tabular-nums">{s.views}</div>
                  <div className="text-[13px] text-blush/60 tabular-nums">{s.detail}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

const CATEGORIES = ['Todos', ...Array.from(new Set(PORTFOLIO_VIDEOS.map((v) => v.cat)))];
const section = cx('relative z-2 border-t border-blush/10 py-[100px]', pad);

export function PortfolioPage() {
  const [cat, setCat] = useState('Todos');
  const [open, setOpen] = useState<PortfolioVideo | null>(null);
  const videos = PORTFOLIO_VIDEOS.filter((v) => cat === 'Todos' || v.cat === cat);

  return (
    <div className="relative min-h-screen overflow-hidden bg-ink text-blush">
      <NeonBackdrop />

      <header className={cx('relative z-2 flex items-center justify-between gap-4 py-6', pad)}>
        <a href="/" aria-label="Flowp, ir al inicio" className="text-blush no-underline hover:text-blush">
          <LogoText className="text-[26px] tracking-[-0.04em]" />
        </a>
        <nav aria-label="Principal" className="flex items-center gap-2">
          <a href="/" className="px-3.5 py-2.5 text-sm font-semibold text-blush/75 no-underline hover:text-pink">
            Inicio
          </a>
          <a href="#contacto" className="flex items-center rounded-full border border-blush/30 px-[18px] py-2.5 text-sm font-bold text-blush no-underline hover:border-pink hover:text-pink">
            Contacto
          </a>
        </nav>
      </header>

      <main>
        <section className={cx('relative z-2 mx-auto max-w-[1200px] pt-[clamp(60px,10vw,120px)] pb-20 text-center', pad)}>
          <Eyebrow className="mb-5">Portafolio 2026</Eyebrow>
          <h1 className={cx(display, 'text-[clamp(40px,7vw,96px)] leading-[0.95]')}>
            Videos que <span className={cx('text-pink', glowText)}>mueven</span> marcas
          </h1>
          <p className="mx-auto mt-7 mb-0 max-w-[560px] text-lg leading-[1.55] text-pretty text-blush/75">
            Una selección de proyectos que hemos producido para nuestros clientes. Toca cualquier video para verlo.
          </p>
        </section>

        <section aria-label="Videos" className={cx('relative z-2 mx-auto max-w-[1320px] pb-[120px]', pad)}>
          <div role="group" aria-label="Filtrar por categoría" className="mb-12 flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((c) => {
              const on = c === cat;
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setCat(c)}
                  className={cx(
                    'rounded-full border px-5 py-[11px] font-sans text-sm font-bold transition-all duration-200 hover:border-pink',
                    on ? 'border-pink bg-pink text-ink' : 'border-blush/25 bg-transparent text-blush',
                  )}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <div className="grid gap-x-7 gap-y-8 grid-cols-[repeat(auto-fill,minmax(240px,1fr))]">
            {videos.map((v) => (
              <VideoCard key={v.id} video={v} onOpen={() => setOpen(v)} />
            ))}
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto grid max-w-[1200px] items-end gap-x-16 gap-y-10 grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))]">
            <h2 className={cx(display, 'text-[clamp(34px,5vw,64px)]')}>
              Nos adaptamos a <span className={cx('text-pink', glowText)}>tu marca</span>
            </h2>
            <div className="flex flex-col gap-6">
              <p className="m-0 text-[17px] leading-[1.55] text-pretty text-blush/75">
                Cada marca tiene su tono, su público y sus objetivos. Elegimos el formato y el estilo que mejor funcionan para la tuya.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {VIDEO_FORMATS.map((f) => (
                  <span key={f} className="rounded-full border border-blush/25 px-4 py-[9px] text-sm font-semibold text-blush">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
            {CASE_STUDIES.map((study, i) => (
              <div key={study.name} className="contents">
                {i > 0 && <div className="my-8 h-px bg-blush/10" />}
                <CaseStudyBlock study={study} />
              </div>
            ))}
          </div>
        </section>

        <section id="contacto" className={cx(section, 'text-center')}>
          <h2 className={cx(display, 'mx-auto max-w-[900px] text-[clamp(32px,5vw,64px)]')}>
            ¿El próximo video es <span className="text-pink">el tuyo</span>?
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3.5">
            <PillLink
              size="md"
              href="/#contacto"
              rootClassName="bg-pink text-ink hover:bg-[#ff4d9c] hover:text-ink shadow-[0_0_30px_rgba(255,46,136,0.45)]"
              dotClassName="bg-ink text-blush"
              arrow={<ArrowUpRight size={16} strokeWidth={2.2} />}
              className="pl-6 font-bold"
            >
              Hablemos de tu proyecto
            </PillLink>
          </div>
          <LogoText className="mt-20 block text-[22px] tracking-[-0.04em] text-blush" />
        </section>
      </main>

      {open && <VideoModal video={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
