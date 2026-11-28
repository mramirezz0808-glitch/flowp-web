import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cx } from './cx';

type Tone = 'pink' | 'lime' | 'ink';
type Size = 'sm' | 'md' | 'lg';

const TONES: Record<Tone, { root: string; dot: string }> = {
  pink: { root: 'bg-pink text-ink hover:bg-cream hover:text-ink', dot: 'bg-ink text-cream' },
  lime: { root: 'bg-lime text-ink hover:bg-cream hover:text-ink', dot: 'bg-ink text-cream' },
  ink: { root: 'bg-ink text-cream hover:text-cream hover:-translate-y-0.5', dot: 'bg-pink text-ink' },
};

const SIZES: Record<Size, { root: string; dot: string }> = {
  sm: { root: 'gap-3 py-[5px] pr-[5px] pl-[18px] text-sm', dot: 'size-[34px]' },
  md: { root: 'gap-3.5 py-1.5 pr-1.5 pl-[22px] text-[15px]', dot: 'size-10' },
  lg: { root: 'gap-3 py-1.5 pr-1.5 pl-6 text-base', dot: 'size-11' },
};

interface BaseProps {
  tone?: Tone;
  size?: Size;
  /** Spread label and arrow to the edges (full-width buttons). */
  spread?: boolean;
  /** Override the tone classes, for buttons whose colors depend on context. */
  rootClassName?: string;
  dotClassName?: string;
  arrow?: ReactNode;
  className?: string;
  children: ReactNode;
}

const pillClasses = ({ tone = 'pink', size = 'sm', spread, rootClassName, className }: BaseProps) =>
  cx(
    'flex items-center rounded-full font-extrabold no-underline transition-[transform,background-color,color] duration-200 ease-out-quint active:scale-[0.97]',
    spread && 'justify-between',
    rootClassName ?? TONES[tone].root,
    SIZES[size].root,
    className,
  );

function Dot({ tone = 'pink', size = 'sm', dotClassName, arrow = '↗' }: BaseProps) {
  return (
    <span aria-hidden="true" className={cx('flex flex-none items-center justify-center rounded-full', SIZES[size].dot, dotClassName ?? TONES[tone].dot)}>
      {arrow}
    </span>
  );
}

/** The brand's primary call to action: a pill with a round arrow "dot" on the right. */
export function PillLink(props: BaseProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'>) {
  const { tone, size, spread, rootClassName, dotClassName, arrow, className, children, ...rest } = props;
  return (
    <a {...rest} className={pillClasses(props)}>
      <span>{children}</span>
      <Dot {...props} />
    </a>
  );
}

export function PillButton(props: BaseProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'>) {
  const { tone, size, spread, rootClassName, dotClassName, arrow, className, children, type = 'button', ...rest } = props;
  return (
    <button type={type} {...rest} className={cx(pillClasses(props), 'border-none font-sans')}>
      <span>{children}</span>
      <Dot {...props} />
    </button>
  );
}

/** Secondary outlined pill. */
export function GhostLink({ className, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      {...rest}
      className={cx(
        'flex min-h-[52px] items-center gap-2 rounded-full border border-cream/35 bg-cream/6 px-6 text-[15px] font-extrabold text-cream no-underline transition-[transform,background-color] duration-200 ease-out-quint hover:bg-cream/14 hover:text-cream active:scale-[0.97]',
        className,
      )}
    >
      {children}
    </a>
  );
}
