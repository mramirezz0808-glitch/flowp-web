import { useEffect, useRef, useState } from 'react';
import { BRAND_TRAITS, HERO_WORDS } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { Logo } from '../components/ui/Logo';
import { GhostLink, PillLink } from '../components/ui/PillCta';
import { Grain } from '../components/ui/Icons';
import { EASE, prefersReducedMotion } from '../lib/motion';
import { useFinePointer } from '../hooks/useViewport';

const ARC_A = 'M-80 980 C -60 120, 620 -40, 760 980';
const ARC_A2 = 'M260 980 C 280 470, 600 420, 640 980';
const ARC_B = 'M880 980 C 920 160, 1500 120, 1560 980';

/** Glowing neon arcs behind the hero; follows the pointer slightly on desktop. */
function NeonArcs() {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  useEffect(() => {
    if (!fine || prefersReducedMotion()) return;
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el || window.scrollY > window.innerHeight) return;
      const x = (e.clientX / window.innerWidth - 0.5) * -28;
      const y = (e.clientY / window.innerHeight - 0.5) * -18;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [fine]);

  return (
    <div ref={ref} aria-hidden="true" className="absolute -inset-[6%] transition-transform duration-900 ease-out-quint">
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <filter id="glowL" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="46" /></filter>
          <filter id="glowM" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
          <filter id="glowS" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter>
          <linearGradient id="arcG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FF2E88" />
            <stop offset="0.55" stopColor="#C0207A" />
            <stop offset="1" stopColor="#3A1446" />
          </linearGradient>
        </defs>
        <g className="origin-center animate-arc-a">
          <path d={ARC_A} fill="none" stroke="#3A1446" strokeWidth="260" opacity="0.8" filter="url(#glowL)" />
          <path d={ARC_A} fill="none" stroke="url(#arcG)" strokeWidth="70" opacity="0.75" filter="url(#glowM)" />
          <path d={ARC_A} fill="none" stroke="#FFC2DD" strokeWidth="5" opacity="0.8" filter="url(#glowS)" />
          <path d={ARC_A2} fill="none" stroke="url(#arcG)" strokeWidth="40" opacity="0.7" filter="url(#glowM)" />
          <path d={ARC_A2} fill="none" stroke="#FFC2DD" strokeWidth="3" opacity="0.7" filter="url(#glowS)" />
        </g>
        <g className="origin-center animate-arc-b">
          <path d={ARC_B} fill="none" stroke="#3A1446" strokeWidth="240" opacity="0.75" filter="url(#glowL)" />
          <path d={ARC_B} fill="none" stroke="url(#arcG)" strokeWidth="60" opacity="0.7" filter="url(#glowM)" />
          <path d={ARC_B} fill="none" stroke="#FFC2DD" strokeWidth="4" opacity="0.75" filter="url(#glowS)" />
          <path d="M1120 -40 C 1460 60, 1500 380, 1520 520" fill="none" stroke="#FF2E88" strokeWidth="180" opacity="0.45" filter="url(#glowL)" />
          <path d="M1040 980 C 1060 620, 1300 600, 1330 980" fill="none" stroke="#C8F031" strokeWidth="3" opacity="0.55" filter="url(#glowS)" />
        </g>
      </svg>
    </div>
  );
}

/** "Hacemos ___" — cycles through the service words with a blur swap. */
function RotatingWord() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const entering = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let out: ReturnType<typeof setTimeout>;
    const t = setInterval(() => {
      const el = ref.current;
      el?.getAnimations().forEach((a) => a.cancel());
      if (!el || document.hidden) {
        setI((n) => (n + 1) % HERO_WORDS.length);
        return;
      }
      const a = el.animate(
        [
          { opacity: 1, transform: 'none', filter: 'blur(0)' },
          { opacity: 0, transform: 'translateY(-0.35em)', filter: 'blur(6px)' },
        ],
        { duration: 260, easing: 'ease-in', fill: 'forwards' },
      );
      out = setTimeout(() => {
        a.cancel();
        entering.current = true;
        setI((n) => (n + 1) % HERO_WORDS.length);
      }, 260);
    }, 2200);
    return () => {
      clearInterval(t);
      clearTimeout(out);
    };
  }, []);

  useEffect(() => {
    if (!entering.current) return;
    entering.current = false;
    ref.current?.animate(
      [
        { opacity: 0, transform: 'translateY(0.35em)', filter: 'blur(6px)' },
        { opacity: 1, transform: 'none', filter: 'blur(0)' },
      ],
      { duration: 420, easing: EASE },
    );
  }, [i]);

  return (
    <span ref={ref} className="inline-block font-black text-pink [text-shadow:0_0_40px_rgba(255,46,136,0.45)]">
      {HERO_WORDS[i]}
    </span>
  );
}

const SKIP_LABELS = ['Saltar anuncio', '¿Seguro?', 'Casi…', 'Ya, sáltalo'];
const SKIP_NOTES = ['', 'Se movió. Así es el buen contenido.', 'Sigue intentando…', 'Este sí puedes tocarlo.'];

/** A playful "skip ad" button that dodges the pointer three times before it lets you click. */
function SkipAd({ mobile }: { mobile: boolean }) {
  const { go } = useSite();
  const [count, setCount] = useState(8);
  const [dodges, setDodges] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [skipped, setSkipped] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setCount((c) => (c <= 1 ? (clearInterval(t), 0) : c - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const dodge = () => {
    if (dodges >= 3) return;
    const range = Math.min(480, window.innerWidth * 0.5);
    let x: number;
    do x = -Math.round(Math.random() * range);
    while (Math.abs(x - pos.x) < 110 && range > 200);
    setDodges((d) => d + 1);
    setPos({ x, y: -Math.round(Math.random() * 70) });
  };

  const note = skipped ? 'Llegaste hasta aquí. Eso hace el buen contenido.' : SKIP_NOTES[Math.min(dodges, 3)];
  const offset = skipped ? { x: 0, y: 0 } : pos;

  return (
    <div
      className="absolute right-[clamp(16px,4vw,48px)] bottom-[clamp(18px,3.4vh,34px)] z-3 flex flex-col items-end gap-2 transition-transform duration-[380ms] ease-out-quint"
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
    >
      {count > 0 && !skipped && (
        <div role="status" className="rounded-md border border-cream/22 bg-ink/70 px-4 py-3 text-[13px] font-extrabold text-cream/90">
          Puedes saltar en {count}
        </div>
      )}
      {count === 0 && !skipped && (
        <button
          type="button"
          onMouseEnter={() => !mobile && dodge()}
          onClick={() => (dodges < 3 ? dodge() : setSkipped(true))}
          className="flex min-h-[46px] items-center gap-2.5 rounded-md border border-cream/35 bg-ink/80 px-4 py-3 font-sans text-[13px] font-extrabold text-cream transition-transform duration-150 ease-out-quint active:scale-[0.97]"
        >
          {SKIP_LABELS[Math.min(dodges, 3)]}
          <span aria-hidden="true">▶|</span>
        </button>
      )}
      {skipped && (
        <PillLink
          href="#contacto"
          onClick={anchorClick(() => go('contacto'))}
          rootClassName="bg-lime text-ink hover:text-ink"
          className="text-[13px]"
          dotClassName="!size-8 bg-ink text-cream"
        >
          No te lo saltaste. Hablemos
        </PillLink>
      )}
      {(skipped || (count === 0 && dodges > 0)) && <div className="text-xs font-bold text-lime">{note}</div>}
    </div>
  );
}

function ScrollBadge() {
  const { go } = useSite();
  return (
    <a
      href="#servicios"
      onClick={anchorClick(() => go('servicios'))}
      aria-label="Bajar a servicios"
      className="relative z-3 mt-[clamp(4px,1.6vh,18px)] flex size-[108px] flex-none items-center justify-center text-cream no-underline transition-transform duration-300 ease-out-quint hover:scale-110 hover:text-cream active:scale-95"
    >
      <svg aria-hidden="true" viewBox="0 0 108 108" width="108" height="108" className="absolute inset-0 origin-center animate-spin-slow">
        <defs>
          <path id="giro" d="M54 54 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" />
        </defs>
        <text fill="#FFF6EC" className="font-sans text-[9.5px] font-extrabold uppercase">
          <textPath href="#giro" textLength="262" lengthAdjust="spacing">
            Desliza · descubre · desliza · descubre ·
          </textPath>
        </text>
      </svg>
      <span aria-hidden="true" className="absolute size-[54px] animate-pulse-ring rounded-full border-2 border-pink" />
      <span aria-hidden="true" className="relative flex size-[54px] items-center justify-center overflow-hidden rounded-full bg-pink text-ink shadow-[0_0_34px_rgba(255,46,136,0.65)]">
        <span className="animate-drop text-2xl font-extrabold leading-none">↓</span>
      </span>
    </a>
  );
}

export function Hero({ mobile }: { mobile: boolean }) {
  const { go } = useSite();
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    ref.current?.querySelectorAll('[data-enter]').forEach((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: 'translateY(14px)', filter: 'blur(8px)' },
          { opacity: 1, transform: 'none', filter: 'blur(0)' },
        ],
        { duration: 900, delay: [0, 120, 220][i] ?? 520, easing: EASE, fill: 'backwards' },
      ),
    );
  }, []);

  return (
    <section ref={ref} id="inicio" className="relative h-svh min-h-[600px] overflow-hidden bg-ink">
      <NeonArcs />
      <Grain id="grano" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_52%,rgba(11,10,13,0.55),rgba(11,10,13,0)_70%)]" />

      <div className="relative z-2 mx-auto flex h-full max-w-[1360px] flex-col px-[clamp(20px,4vw,48px)] pt-[72px]">
        <div className="flex flex-1 flex-col items-center justify-center gap-[clamp(12px,2vh,24px)] pb-[clamp(24px,4vh,56px)] text-center">
          <div
            data-enter=""
            aria-hidden="true"
            className="pb-[0.46em] text-[clamp(80px,min(18vw,26vh),280px)] leading-[0.86] tracking-[-0.06em] text-blush [text-shadow:0_0_60px_rgba(255,46,136,0.45)]"
          >
            <Logo glow />
          </div>
          <h1 data-enter="" className="m-0 font-display text-[clamp(26px,3.4vw,52px)] font-medium leading-[1.1] tracking-[-0.035em] text-cream">
            <span className="sr-only">Flowp, agencia creativa en Lima. Hacemos branding, marketing, videos, páginas web y marca personal.</span>
            <span aria-hidden="true">
              Hacemos <RotatingWord />
            </span>
          </h1>
          <div data-enter="" className="mt-1.5 flex flex-wrap justify-center gap-2.5">
            <PillLink size="md" href="#contacto" onClick={anchorClick(() => go('contacto'))}>
              Hablemos de tu proyecto
            </PillLink>
            <GhostLink href="#portafolio" onClick={anchorClick(() => go('portafolio'))}>
              Ver portafolio <span className="text-pink">↓</span>
            </GhostLink>
          </div>
          {!mobile && <ScrollBadge />}
        </div>
      </div>

      {!mobile && (
        <div
          aria-hidden="true"
          className="absolute left-[clamp(20px,4vw,48px)] bottom-[clamp(22px,3.8vh,38px)] z-3 flex gap-[18px] text-xs font-bold uppercase tracking-[0.18em] text-cream/60"
        >
          {BRAND_TRAITS.map((t, i) => (
            <span key={t} className="contents">
              {i > 0 && <span className="text-pink">·</span>}
              <span>{t}</span>
            </span>
          ))}
        </div>
      )}

      <SkipAd mobile={mobile} />
    </section>
  );
}
