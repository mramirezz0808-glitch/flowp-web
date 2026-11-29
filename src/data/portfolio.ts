export type VideoCategory = 'Comerciales' | 'Reels' | 'Eventos' | 'Animación';

export interface PortfolioVideo {
  id: string;
  title: string;
  client: string;
  cat: VideoCategory;
  src: string;
}

const P = '/assets/portafolio/';

export const PORTFOLIO_VIDEOS: PortfolioVideo[] = [
  { id: 'v1', title: 'Vajilla de color', client: 'Tododia', cat: 'Comerciales', src: '/assets/tododia-vajilla.mp4' },
  { id: 'v2', title: 'No hay tiempo que perder', client: 'Trading Pro', cat: 'Reels', src: '/assets/trading-pro-reel.mp4' },
  { id: 'v3', title: 'FWP in Motion Costa Rica', client: 'FWP', cat: 'Eventos', src: P + 'fwp-in-motion-costa-rica.mp4' },
  { id: 'v4', title: 'Emprender con Luis Jiménez', client: 'FWP', cat: 'Reels', src: P + 'fwp-emprender-luis-jimenez.mp4' },
  { id: 'v5', title: 'Evento del año', client: 'Ultra', cat: 'Animación', src: P + 'ultra-evento-del-ano.mp4' },
  { id: 'v6', title: 'Preguntas en el sofá con Lolo Vargas', client: 'Trading Pro', cat: 'Reels', src: P + 'trading-pro-lolo-vargas-sofa.mp4' },
  { id: 'v7', title: 'Rizzrobot', client: 'Trading Pro', cat: 'Reels', src: P + 'trading-pro-rizzrobot.mp4' },
];

export const VIDEO_FORMATS = ['Reels', 'Videos con IA', 'Comerciales', 'Animación', 'Eventos'];

export type CaseTag = 'ai' | 'viral' | 'sales';

export interface CaseStudy {
  name: string;
  eyebrow?: string;
  description: string;
  tags?: { icon: CaseTag; label: string }[];
  growth: { from: string; to: string; label: string };
  stat: { value: string; label: string };
  link: { href: string; label: string };
  /** One wide screenshot, or several shots with captions. */
  image?: { src: string; alt: string };
  shots?: { src: string; alt: string; views: string; detail: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    eyebrow: 'Resultados',
    name: 'GP Car Store',
    description:
      'GP Car Store vende accesorios para autos con envíos a todo el Perú. Nos encargamos de su cuenta de Instagram desde cero con videos virales y vendedores: contenido pensado para alcanzar a más personas y convertirlas en clientes.',
    tags: [
      { icon: 'ai', label: 'Videos creados con IA' },
      { icon: 'viral', label: 'Videos virales' },
      { icon: 'sales', label: 'Videos vendedores' },
    ],
    growth: { from: '0', to: '4.269', label: 'seguidores en Instagram' },
    stat: { value: '495', label: 'publicaciones' },
    link: { href: 'https://www.instagram.com/gpcarstore/', label: 'Ver @gpcarstore' },
    image: { src: P + 'gpcarstore-perfil.png', alt: 'Perfil de Instagram de GP Car Store' },
  },
  {
    name: 'Hipercasa',
    description: 'Hipercasa es una tienda con precios mayoristas en el Centro de Lima. En TikTok, sus videos duplicaron los seguidores de la cuenta en un solo mes.',
    growth: { from: '1.007', to: '2.007', label: 'seguidores en TikTok en 1 mes' },
    stat: { value: '11.2K', label: 'me gusta' },
    link: { href: 'https://www.tiktok.com/@hipercasalima.oficial', label: 'Ver @hipercasalima.oficial' },
    shots: [
      { src: P + 'hipercasa-carteras.png', alt: 'Video de Hipercasa: carteras tipo Pinterest', views: '23K vistas', detail: '377 me gusta · 117 guardados' },
      { src: P + 'hipercasa-grinch.png', alt: 'Video de Hipercasa: decoración navideña del Grinch', views: '19.3K vistas', detail: '2.999 me gusta · 146 guardados' },
    ],
  },
];
