import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { captureUtm, isValidWhatsapp, normalizeWhatsapp, postContact } from '../lib/lead';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const input = 'w-full rounded-xl border border-ink/15 bg-white px-4 py-3.5 text-lg text-ink placeholder-ink/40 focus:border-crimson focus:outline-none';

function Field({ label, error, children }: { label: string; error?: string | false; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink/80">{label}</span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-crimson-glow">{error}</span>}
    </label>
  );
}

/** The message lands in Carolina's inbox (Correo) and the person gets an answer by email. */
export default function Contacto() {
  const [f, setF] = useState({ nombre: '', email: '', whatsapp: '', mensaje: '' });
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  useEffect(() => { if (state === 'sent') window.scrollTo({ top: 0, behavior: 'instant' }); }, [state]);
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const bad = {
    nombre: f.nombre.trim().length < 2, email: !EMAIL.test(f.email.trim()),
    whatsapp: Boolean(f.whatsapp) && !isValidWhatsapp(f.whatsapp), mensaje: f.mensaje.trim().length < 2,
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (Object.values(bad).some(Boolean) || !consent || state === 'sending') return;
    setState('sending');
    const ok = await postContact({
      source: 'contacto', nombre: f.nombre.trim(), email: f.email.trim(), whatsapp: normalizeWhatsapp(f.whatsapp), mensaje: f.mensaje.trim(),
      utm: captureUtm(), consent: { datos: true, mayor_edad: true, marketing: false, ts: new Date().toISOString() },
    });
    setState(ok ? 'sent' : 'error');
  }

  return (
    <section className="px-4 pb-24 pt-10 sm:px-6 sm:pt-16">
      <SEOHead title="Contacto" canonicalUrl="https://www.mindsetcaro.com/contacto" description="Escríbele a Carolina Cepeda. Te responde a tu correo."
        ogImage="https://www.mindsetcaro.com/mindset-caro/og-blindaje.png" />
      <div className="mx-auto max-w-xl">
        {state === 'sent' ? (
          <div role="status">
            <Check className="h-10 w-10 text-crimson" aria-hidden />
            <h1 className="mt-4 text-4xl font-bold tracking-tight">Recibí tu mensaje.</h1>
            <p className="mt-4 text-lg text-ink/75">Te respondo a {f.email.trim()}. Si no ves mi correo, revisa la carpeta de spam.</p>
            <Link to="/diagnostico" className="btn-primary mt-8"><span>Hacer mi diagnóstico</span> <ArrowRight className="h-5 w-5" aria-hidden /></Link>
          </div>
        ) : (
          <>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Escríbeme</h1>
            <p className="mt-4 text-lg text-ink/75">Cuéntame qué necesitas y te respondo a tu correo.</p>
            <form noValidate onSubmit={submit} className="mt-8 space-y-5">
              <Field label="Nombre" error={touched && bad.nombre && 'Escribe tu nombre.'}>
                <input className={input} autoComplete="name" maxLength={120} value={f.nombre} onChange={set('nombre')} />
              </Field>
              <Field label="Correo" error={touched && bad.email && 'Revisa tu correo.'}>
                <input className={input} type="email" inputMode="email" autoComplete="email" maxLength={200} value={f.email} onChange={set('email')} />
              </Field>
              <Field label="WhatsApp (opcional)" error={touched && bad.whatsapp && 'Revisa tu número (10 dígitos).'}>
                <input className={input} type="tel" inputMode="tel" autoComplete="tel" maxLength={25} value={f.whatsapp} onChange={set('whatsapp')} />
              </Field>
              <Field label="Mensaje" error={touched && bad.mensaje && 'Escribe tu mensaje.'}>
                <textarea className={input} rows={5} maxLength={3000} value={f.mensaje} onChange={set('mensaje')} />
              </Field>
              <label className="flex cursor-pointer items-start gap-3">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-[#0E4A37]" />
                <span className="text-sm leading-relaxed text-ink/75">
                  Soy mayor de 18 años y autorizo el tratamiento de mis datos personales (Ley 1581) según la{' '}
                  <Link to="/privacidad" target="_blank" className="font-semibold text-ink underline">política de privacidad</Link>.
                </span>
              </label>
              {touched && !consent && <span role="alert" className="block text-sm text-crimson-glow">Necesito tu autorización para responderte.</span>}
              {state === 'error' && <p role="alert" className="text-crimson-glow">No pude enviar tu mensaje. Inténtalo de nuevo en unos minutos.</p>}
              <button type="submit" disabled={state === 'sending'} className="btn-primary w-full disabled:opacity-60">
                {state === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
              </button>
            </form>
            <p className="mt-6 text-ink/75">¿Quieres trabajar en el equipo? <Link to="/trabaja-con-caro" className="font-semibold text-ink underline">Postúlate aquí</Link>.</p>
          </>
        )}
      </div>
    </section>
  );
}
