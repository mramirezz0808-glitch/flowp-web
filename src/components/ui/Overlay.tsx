import { useEffect, useRef, type ReactNode } from 'react';
import { LogoText } from './Logo';

/** Full-screen dialog with a sticky branded bar and a "Cerrar" button. */
export function Overlay({
  label,
  onClose,
  barExtra,
  maxWidth = 'max-w-[1200px]',
  glowClassName,
  children,
}: {
  label: string;
  onClose: () => void;
  barExtra?: ReactNode;
  maxWidth?: string;
  glowClassName: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
    closeRef.current?.focus({ preventScroll: true });
  }, [label]);

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-80 overflow-y-auto bg-ink">
      <div aria-hidden="true" className={'pointer-events-none absolute aspect-square rounded-full ' + glowClassName} />
      <div className="sticky top-0 z-2 border-b border-cream/10 bg-ink/85 backdrop-blur-[14px]">
        <div className={`mx-auto flex h-[72px] items-center justify-between gap-4 px-[clamp(20px,4vw,48px)] ${maxWidth}`}>
          <span className="flex items-center">
            <LogoText className="text-2xl tracking-[-0.03em]" />
            {barExtra}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-full border-none bg-pink px-[18px] py-3 font-sans text-sm font-extrabold text-ink active:scale-[0.97]"
          >
            Cerrar ✕
          </button>
        </div>
      </div>
      {children}
    </div>
  );
}
