import { cx } from './cx';

/**
 * The "flowp" wordmark: the final "p" is drawn as a play button
 * (pink stem + pink disc + ink triangle). Sized by font-size.
 */
export function Logo({ className, glow = false }: { className?: string; glow?: boolean }) {
  const shadow = glow ? 'shadow-[0_0_40px_rgba(255,46,136,0.7)]' : '';
  return (
    <span className={cx('font-display font-black whitespace-nowrap', className)}>
      flow
      <span aria-hidden="true" className="relative inline-block h-[0.56em] w-[0.6em] ml-[0.05em]">
        <span className={cx('absolute left-0 top-0 h-[0.86em] w-[0.19em] rounded-[0.03em] bg-pink', shadow)} />
        <span className={cx('absolute left-0 top-0 h-[0.56em] w-[0.6em] rounded-full bg-pink', shadow)} />
        <span className="absolute left-[0.25em] top-[0.16em] h-0 w-0 border-l-[0.2em] border-y-[0.12em] border-l-ink border-y-transparent" />
      </span>
    </span>
  );
}

/** Simplified wordmark used in overlays and the footer: "flow" + pink "p". */
export function LogoText({ className }: { className?: string }) {
  return (
    <span className={cx('font-display font-black', className)}>
      flow<span className="text-pink">p</span>
    </span>
  );
}
