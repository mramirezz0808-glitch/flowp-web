export function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className="flex-none">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

export function InstagramIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={size} height={size} className="flex-none" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Film-grain overlay. `light` is the warm multiply version used on sand backgrounds. */
export function Grain({ id, light = false }: { id: string; light?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="100%"
      className={light ? 'pointer-events-none absolute inset-0 opacity-50 mix-blend-multiply' : 'pointer-events-none absolute inset-0 opacity-55 mix-blend-overlay'}
    >
      <filter id={id}>
        <feTurbulence type="fractalNoise" baseFrequency={light ? 0.85 : 0.9} numOctaves={light ? 3 : 2} stitchTiles="stitch" />
        <feColorMatrix values={light ? '0 0 0 0 0.3  0 0 0 0 0.28  0 0 0 0 0.26  0 0 0 0.5 0' : '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.7 0'} />
      </filter>
      <rect width="100%" height="100%" filter={`url(#${id})`} />
    </svg>
  );
}

/** Soft radial glow blob used behind sections. */
export function Glow({ className }: { className: string }) {
  return <div aria-hidden="true" className={'pointer-events-none absolute aspect-square rounded-full ' + className} />;
}
