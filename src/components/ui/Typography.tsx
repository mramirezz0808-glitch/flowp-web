import type { ReactNode } from 'react';
import { cx } from './cx';

export function Eyebrow({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('text-xs font-extrabold uppercase tracking-[0.3em]', className)}>{children}</div>;
}

/** Small uppercase label used above content blocks ("Lo que logras", "Entregables"…). */
export function Label({ className, children }: { className?: string; children: ReactNode }) {
  return <span className={cx('text-xs font-extrabold uppercase tracking-[0.22em] text-cream/60', className)}>{children}</span>;
}

/** Section title: Unbounded black, uppercase, with a pink accent tail. */
export function SectionTitle({ children, accent, className }: { children: ReactNode; accent?: ReactNode; className?: string }) {
  return (
    <h2 className={cx('m-0 font-display text-[clamp(34px,5vw,72px)] font-black uppercase leading-[0.96] tracking-[-0.05em]', className)}>
      {children}
      {accent && (
        <>
          {' '}
          <span className="text-pink">{accent}</span>
        </>
      )}
    </h2>
  );
}

/** Two-column header: title on the left, short intro on the right (stacks on mobile). */
export function SectionHeader({ title, intro }: { title: ReactNode; intro: ReactNode }) {
  return (
    <div className="grid items-end gap-x-16 gap-y-5 grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]">
      {title}
      <p className="m-0 max-w-[400px] text-[17px] leading-[1.55] text-cream/78">{intro}</p>
    </div>
  );
}

/** Shared page container. */
export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('relative mx-auto max-w-[1360px] px-[clamp(20px,4vw,48px)]', className)}>{children}</div>;
}
