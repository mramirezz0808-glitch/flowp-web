export const WHATSAPP_NUMBER = '51984788377';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_QUOTE_URL = `${WHATSAPP_URL}?text=${encodeURIComponent('Hola Flowp, quiero cotizar un proyecto.')}`;
export const INSTAGRAM_URL = 'https://www.instagram.com/flowp_pe/';
export const INSTAGRAM_HANDLE = '@flowp_pe';
export const EMAIL = 'flowppe@gmail.com';
/** Portfolio link used by "Ver portafolio" buttons (Claude Design). Override with VITE_PORTFOLIO_URL. */
export const PORTFOLIO_URL: string =
  import.meta.env.VITE_PORTFOLIO_URL || 'https://claude.ai/design/p/c7675f0f-6b08-4d7f-a0ad-a047f30c24e8?file=Portafolio+Flowp.dc.html';

export const HEADER_H = 72;
export const MOBILE_BP = 960;

export type SectionId = 'inicio' | 'servicios' | 'nosotros' | 'portafolio' | 'proceso' | 'paquetes' | 'contacto';

export const NAV: [SectionId, string][] = [
  ['inicio', 'Inicio'],
  ['servicios', 'Servicios'],
  ['nosotros', 'Nosotros'],
  ['portafolio', 'Portafolio'],
  ['proceso', 'Proceso'],
  ['paquetes', 'Paquetes'],
  ['contacto', 'Contacto'],
];

/** Desktop header and footer show a shorter list. */
export const NAV_MAIN = NAV.filter(([id]) => !['inicio', 'proceso', 'contacto'].includes(id));

export const HERO_WORDS = ['branding', 'marketing', 'videos', 'páginas web', 'marca personal'];
export const BRAND_TRAITS = ['Juguetones', 'Irreverentes', 'Optimistas'];

export type Need = 'Branding' | 'Marketing' | 'Audiovisual' | 'Página web' | 'Todavía no lo sé';
export const NEEDS: Need[] = ['Branding', 'Marketing', 'Audiovisual', 'Página web', 'Todavía no lo sé'];

export interface Service {
  n: string;
  name: string;
  short: string;
  need: Need;
  valor: string;
  cta: string;
  problema: string;
  beneficios: string[];
  items: string[];
}

export const SERVICES: Service[] = [
  {
    n: '01', name: 'Branding', short: 'branding', need: 'Branding', cta: 'Cotizar mi marca',
    valor: 'Una marca reconocible y coherente, con un mensaje claro que facilita que te elijan.',
    problema: 'Tu marca se ve distinta en cada red, nadie la recuerda y terminas compitiendo solo por precio.',
    beneficios: ['Te reconocen al primer vistazo', 'Cobras con más seguridad', 'Todos comunican igual'],
    items: ['Marca personal', 'Identidad verbal y visual', 'Estrategia y posicionamiento', 'Branding y rebranding', 'Manual de marca', 'Dirección de arte'],
  },
  {
    n: '02', name: 'Marketing', short: 'marketing', need: 'Marketing', cta: 'Cotizar mi plan',
    valor: 'Un plan con objetivos medibles que convierte la atención en oportunidades de venta.',
    problema: 'Publicas seguido, pero los likes no se convierten en mensajes ni en ventas.',
    beneficios: ['Objetivos y números claros', 'Más consultas por WhatsApp', 'Presupuesto de ads bien usado'],
    items: ['Estrategia de contenidos', 'Gestión de redes sociales', 'Meta Ads y TikTok Ads', 'E-commerce orgánico y pagado', 'Creatividades para conversión', 'Estrategia comercial', 'Páginas web'],
  },
  {
    n: '03', name: 'Audiovisual', short: 'producción', need: 'Audiovisual', cta: 'Cotizar mi producción',
    valor: 'Contenido pensado para atrapar en los primeros segundos y llevar a la acción.',
    problema: 'Tus videos no detienen el scroll y la gente se va antes del tercer segundo.',
    beneficios: ['Ganchos desde el segundo uno', 'Formatos para cada red', 'Calidad profesional'],
    items: ['Videos corporativos', 'Reels, TikToks y stories', 'Edición audiovisual', 'Fotografía de producto', 'Contenido UGC', 'Dirección creativa'],
  },
];

export type SpecialKey = 'marca' | 'web' | 'ads' | 'videos';

export interface SpecialService {
  name: string;
  pitch: string;
  items: string[];
  forWho: string;
}

export const SPECIAL_ORDER: SpecialKey[] = ['marca', 'web', 'ads', 'videos'];

export const SPECIAL_SERVICES: Record<SpecialKey, SpecialService> = {
  web: {
    name: 'Páginas web + SEO',
    pitch: 'Webs rápidas, claras y hechas para vender, optimizadas para que te encuentren en Google.',
    items: ['Diseño y desarrollo de páginas web', 'Landing pages para campañas', 'Tiendas online', 'Optimización SEO', 'Velocidad y versión móvil', 'Conexión con WhatsApp y analítica'],
    forWho: 'Negocios que necesitan dejar de depender solo de redes y tener un lugar propio donde convertir visitas en clientes.',
  },
  ads: {
    name: 'Ads',
    pitch: 'Campañas en Meta, TikTok y Google que llevan tu presupuesto a resultados que se pueden medir.',
    items: ['Estrategia y segmentación', 'Meta Ads (Facebook e Instagram)', 'TikTok Ads', 'Google Ads', 'Creatividades para anuncios', 'Reporte de resultados'],
    forWho: 'Marcas que ya tienen algo que vender y quieren más mensajes, ventas o visitas sin quemar presupuesto.',
  },
  videos: {
    name: 'Videos musicales',
    pitch: 'Del concepto al estreno: dirección, rodaje y edición para que tu canción se vea como suena.',
    items: ['Concepto y guion visual', 'Dirección creativa', 'Rodaje', 'Edición y color', 'Versiones para Reels y TikTok', 'Estrategia de lanzamiento'],
    forWho: 'Artistas y bandas que quieren un video con identidad propia, listo para YouTube y redes.',
  },
  marca: {
    name: 'Marca personal',
    pitch: 'Te ayudamos a mostrar quién eres y en qué eres bueno, con contenido que genera confianza.',
    items: ['Diagnóstico de tu perfil', 'Posicionamiento y mensaje', 'Identidad visual personal', 'Sesión de fotos', 'Plan de contenidos', 'Gestión de redes'],
    forWho: 'Profesionales, emprendedores y creadores que quieren ser referentes en lo suyo y atraer clientes o propuestas.',
  },
};

export const NOTS = ['Una agencia más', 'Aburridos'];

export interface Reel {
  cliente: string;
  titulo: string;
  formato: string;
  src: string;
  objetivo: string;
  solucion: string;
}

export const REELS: Reel[] = [
  { cliente: 'Trading Pro', titulo: 'No hay tiempo que perder', formato: 'Reel vertical', src: '/assets/trading-pro-reel.mp4', objetivo: '[Qué necesitaba Trading Pro]', solucion: '[Qué hicimos: guion, rodaje, edición…]' },
  { cliente: 'Tododia', titulo: 'Vajilla', formato: 'Video con subtítulos', src: '/assets/tododia-vajilla.mp4', objetivo: '[Qué necesitaba Tododia]', solucion: '[Qué hicimos: rodaje, color, subtítulos…]' },
];

export interface Step {
  t: string;
  d: string;
  free?: boolean;
}

export const STEPS: Step[] = [
  { t: 'Asesoría gratis', d: '30 minutos para entender tu negocio y decirte con honestidad por dónde empezar.', free: true },
  { t: 'Estudio de mercado', d: 'Analizamos a tu competencia, a tu público y lo que ya funciona en tu rubro.' },
  { t: 'Estrategia', d: 'Un plan claro: qué decir, dónde decirlo, con qué presupuesto y cómo lo mediremos.' },
  { t: 'Producción', d: 'Creamos marca, contenido y anuncios con un mismo equipo, sin intermediarios.' },
  { t: 'Medimos y ajustamos', d: 'Reportes mensuales con números reales. Lo que funciona se repite y lo que no, se cambia.' },
];

export interface Pack {
  name: string;
  para: string;
  top?: boolean;
  problema: string;
  obtienes: string;
  items: string[];
}

export const PACKS: Pack[] = [
  { name: 'Arranque', para: 'Marcas nuevas', problema: 'Estás empezando y necesitas verte profesional desde el primer post.', obtienes: 'Una marca lista para salir a redes.', items: ['Logo e identidad básica', 'Manual de marca corto', '8 publicaciones al mes', 'Gestión de 1 red social', 'Reporte mensual'] },
  { name: 'Flow', para: 'Para crecer', top: true, problema: 'Ya vendes, pero tus redes no traen clientes de forma constante.', obtienes: 'Contenido constante y campañas que traen consultas.', items: ['Gestión de redes sociales', '12 publicaciones al mes', '4 reels al mes', 'Campañas en Meta Ads', 'Reporte mensual con resultados'] },
  { name: 'Full Flowp', para: 'Equipo completo', problema: 'Quieres un equipo creativo completo sin armarlo dentro de tu empresa.', obtienes: 'Marca, contenido, video y web bajo una sola estrategia.', items: ['Todo lo del paquete Flow', 'Estrategia de marca y contenidos', 'Video corporativo', 'Página web', 'Reuniones quincenales'] },
];

export const FAQS: [string, string][] = [
  ['¿Cuánto cuesta trabajar con Flowp?', 'Depende de lo que necesites. Escríbenos y te enviamos una propuesta con alcance y precio, sin compromiso.'],
  ['No sé qué servicio necesito, ¿igual puedo escribirles?', 'Claro. Cuéntanos qué vendes y qué te preocupa; te decimos por dónde conviene empezar.'],
  ['¿Puedo contratar solo un servicio?', 'Sí. Puedes empezar con branding, marketing o audiovisual por separado.'],
  ['¿Trabajan solo en Lima?', 'Estamos en Lima. Estrategia, marketing y edición los hacemos a distancia; para rodajes fuera de Lima, consúltanos.'],
];
