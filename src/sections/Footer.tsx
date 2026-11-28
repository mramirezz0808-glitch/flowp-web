import { EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, NAV_MAIN, WHATSAPP_URL } from '../data/content';
import { anchorClick, useSite } from '../SiteContext';
import { InstagramIcon, WhatsAppIcon } from '../components/ui/Icons';
import { LogoText } from '../components/ui/Logo';

const link = 'py-2 text-cream/85 no-underline hover:text-pink';

export function Footer() {
  const { go } = useSite();
  return (
    <footer className="relative overflow-hidden border-t border-cream/10 bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 -bottom-[40%] aspect-square w-[min(1100px,140vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,46,136,0.5),rgba(58,20,70,0.3)_35%,rgba(11,10,13,0)_64%)]"
      />
      <div className="relative z-2 mx-auto grid max-w-[1360px] gap-7 px-[clamp(20px,4vw,48px)] pt-[clamp(40px,5vw,64px)] text-sm grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))]">
        <div className="flex flex-col gap-1.5 text-cream/70">
          Marketing × Audiovisual
          <br />
          Lima, Perú
        </div>
        <div className="flex flex-col gap-1">
          {NAV_MAIN.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={anchorClick(() => go(id))} className={link}>
              {label}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-1 text-cream/70">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className={`flex items-center gap-2.5 ${link}`}>
            <WhatsAppIcon size={18} />
            WhatsApp
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className={`flex items-center gap-2.5 ${link}`}>
            <InstagramIcon size={18} />
            {INSTAGRAM_HANDLE}
          </a>
          <a href={`mailto:${EMAIL}`} className={`flex items-center gap-2.5 ${link}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" className="flex-none" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {EMAIL}
          </a>
        </div>
        <div className="flex flex-col gap-1">
          <a href="#" className={link}>
            Política de privacidad
          </a>
          <a href="#" className={link}>
            Libro de reclamaciones
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="relative z-1 h-[clamp(110px,20vw,300px)]">
        <LogoText className="absolute left-1/2 -bottom-[0.17em] -translate-x-1/2 whitespace-nowrap text-[clamp(90px,22vw,340px)] leading-none tracking-[-0.065em] text-blush" />
      </div>
      <div className="relative z-2 mx-auto flex max-w-[1360px] flex-wrap justify-between gap-3 bg-ink px-[clamp(20px,4vw,48px)] py-4 text-[13px] text-cream/65">
        <span>© 2026 Flowp</span>
        <a href="#inicio" onClick={anchorClick(() => go('inicio'))} className="py-1.5 text-cream/85 hover:text-pink">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}
