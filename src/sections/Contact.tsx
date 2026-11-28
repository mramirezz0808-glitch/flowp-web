import { useState, type FormEvent } from 'react';
import { FAQS, INSTAGRAM_HANDLE, INSTAGRAM_URL, NEEDS, PORTFOLIO_URL, WHATSAPP_URL, type Need } from '../data/content';
import { useSite, type ContactForm } from '../SiteContext';
import { PillButton, PillLink } from '../components/ui/PillCta';
import { InstagramIcon, WhatsAppIcon } from '../components/ui/Icons';
import { Container } from '../components/ui/Typography';
import { cx } from '../components/ui/cx';

export function buildWhatsAppLink(form: ContactForm, needs: Need[]) {
  const lines = [`Hola Flowp, soy ${form.nombre.trim()}` + (form.empresa.trim() ? ` de ${form.empresa.trim()}.` : '.')];
  if (form.contacto.trim()) lines.push(`Mi contacto: ${form.contacto.trim()}.`);
  if (needs.length) lines.push(`Me interesa: ${needs.join(', ')}.`);
  if (form.presupuesto.trim()) lines.push(`Presupuesto estimado: ${form.presupuesto.trim()}.`);
  if (form.mensaje.trim()) lines.push(form.mensaje.trim());
  return `${WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
}

const inputBase =
  'min-w-0 rounded-xl border bg-cream/6 px-4 py-3.5 font-sans text-[17px] text-cream outline-none transition-[border-color] duration-200 focus:border-lime';

function Field({
  id,
  label,
  error,
  errorText,
  ...input
}: {
  id: string;
  label: string;
  error?: boolean;
  errorText?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[13px] font-extrabold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error || undefined}
        aria-describedby={errorText ? `${id}-err` : undefined}
        className={cx(inputBase, error ? 'border-pink' : 'border-cream/18')}
        {...input}
      />
      {error && errorText && (
        <div id={`${id}-err`} role="alert" className="text-sm font-bold text-pink">
          {errorText}
        </div>
      )}
    </div>
  );
}

function ContactCard() {
  const { form, setForm, needs, toggleNeed } = useSite();
  const [err, setErr] = useState({ nombre: false, contacto: false });
  const [sent, setSent] = useState(false);
  const link = buildWhatsAppLink(form, needs);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const nombre = !form.nombre.trim();
    const contacto = !form.contacto.trim();
    if (nombre || contacto) {
      setErr({ nombre, contacto });
      document.getElementById(nombre ? 'f-nombre' : 'f-contacto')?.focus();
      return;
    }
    window.open(link, '_blank', 'noopener');
    setSent(true);
  };

  return (
    <div className="relative grid gap-[clamp(28px,4vw,64px)] overflow-hidden rounded-[clamp(20px,2.4vw,32px)] bg-pink p-[clamp(28px,4vw,60px)] text-ink grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))]">
      <div className="flex flex-col gap-[18px]">
        <h2 className="m-0 whitespace-nowrap pt-[0.08em] pb-[0.12em] font-display text-[clamp(30px,4.4vw,72px)] font-black uppercase leading-[1.1] tracking-[-0.03em]">
          <span className="mr-[0.07em] inline-block -translate-y-[0.14em]">¿</span>Hablamos?
        </h2>
        <p className="m-0 max-w-[420px] text-lg font-bold leading-normal">Tu asesoría de 30 minutos es gratis. Te decimos sin filtro si encajamos.</p>
        <div className="mt-auto flex flex-col gap-2.5">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 font-display text-[clamp(18px,1.8vw,24px)] font-medium text-ink no-underline hover:text-cream">
            <WhatsAppIcon />
            984 788 377
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="flex min-h-11 items-center gap-3 font-display text-[clamp(18px,1.8vw,24px)] font-medium text-ink no-underline hover:text-cream">
            <InstagramIcon />
            {INSTAGRAM_HANDLE}
          </a>
          <PillLink tone="ink" href={PORTFOLIO_URL} target="_blank" rel="noopener" className="mt-2 self-start pl-5 text-[15px]" dotClassName="!size-[38px] bg-pink text-ink">
            Ver portafolio
          </PillLink>
        </div>
      </div>

      <form onSubmit={submit} noValidate aria-label="Solicitud de propuesta" className="flex flex-col gap-5 rounded-[20px] bg-ink p-[clamp(22px,2.6vw,32px)] text-cream">
        <div className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,190px),1fr))]">
          <Field
            id="f-nombre"
            label="Tu nombre *"
            autoComplete="name"
            value={form.nombre}
            onChange={(e) => {
              setForm({ nombre: e.target.value });
              setErr((x) => ({ ...x, nombre: false }));
            }}
            error={err.nombre}
            errorText="Escribe tu nombre."
          />
          <Field id="f-empresa" label="Empresa o marca" autoComplete="organization" value={form.empresa} onChange={(e) => setForm({ empresa: e.target.value })} />
          <Field
            id="f-contacto"
            label="Correo o WhatsApp *"
            autoComplete="email"
            value={form.contacto}
            onChange={(e) => {
              setForm({ contacto: e.target.value });
              setErr((x) => ({ ...x, contacto: false }));
            }}
            error={err.contacto}
            errorText="Déjanos un correo o número para responderte."
          />
          <Field
            id="f-presupuesto"
            label="Presupuesto estimado (opcional)"
            placeholder="Si ya lo tienes en mente"
            value={form.presupuesto}
            onChange={(e) => setForm({ presupuesto: e.target.value })}
          />
        </div>

        <fieldset className="m-0 flex flex-col gap-2.5 border-none p-0">
          <legend className="mb-2.5 p-0 text-[13px] font-extrabold">Servicio de interés</legend>
          <div className="flex flex-wrap gap-2">
            {NEEDS.map((n) => {
              const on = needs.includes(n);
              return (
                <button
                  key={n}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleNeed(n)}
                  className={cx(
                    'min-h-11 rounded-full border px-4 py-2.5 font-sans text-sm font-extrabold transition-[background-color,color,transform] duration-200 ease-out-quint active:scale-[0.97]',
                    on ? 'border-lime bg-lime text-ink' : 'border-cream/25 bg-transparent text-cream',
                  )}
                >
                  {n}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor="f-mensaje" className="text-[13px] font-extrabold">
            Cuéntanos tu proyecto
          </label>
          <textarea id="f-mensaje" rows={3} value={form.mensaje} onChange={(e) => setForm({ mensaje: e.target.value })} className={cx(inputBase, 'resize-y border-cream/18')} />
        </div>

        <PillButton type="submit" size="lg" spread>
          Enviar y seguir por WhatsApp
        </PillButton>
        {sent && (
          <div role="status" className="text-sm text-lime">
            Abrimos WhatsApp con tu mensaje. Si no se abrió,{' '}
            <a href={link} target="_blank" rel="noopener" className="text-lime">
              haz clic aquí
            </a>
            .
          </div>
        )}
      </form>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(-1);
  return (
    <div className="grid gap-[clamp(24px,5vw,80px)] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))]">
      <h2 className="m-0 font-display text-[clamp(28px,3.2vw,44px)] font-black uppercase leading-none tracking-[-0.045em]">
        Preguntas <span className="text-pink">rápidas.</span>
      </h2>
      <div className="flex flex-col border-t border-cream/16">
        {FAQS.map(([q, a], i) => {
          const on = open === i;
          return (
            <div key={q} className="border-b border-cream/16">
              <button
                type="button"
                onClick={() => setOpen(on ? -1 : i)}
                aria-expanded={on}
                aria-controls={`faq-${i}`}
                className="flex min-h-11 w-full items-center justify-between gap-5 border-none bg-transparent py-5 text-left font-sans text-lg font-extrabold text-cream"
              >
                <span>{q}</span>
                <span
                  aria-hidden="true"
                  className={cx('flex size-8 flex-none items-center justify-center rounded-full border border-cream/25 text-pink transition-transform duration-300 ease-out-quint', on && 'rotate-45')}
                >
                  +
                </span>
              </button>
              <div id={`faq-${i}`} inert={!on} className={cx('grid transition-[grid-template-rows] duration-[350ms] ease-out-quint', on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <div className="overflow-hidden">
                  <p data-no-reveal="" className="mt-0 mb-[22px] max-w-[620px] text-base leading-[1.6] text-cream/75">
                    {a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="relative scroll-mt-[72px] overflow-hidden bg-ink">
      <Container className="flex flex-col gap-[clamp(48px,6vw,88px)] py-[clamp(64px,8vw,112px)]">
        <ContactCard />
        <Faq />
      </Container>
    </section>
  );
}
