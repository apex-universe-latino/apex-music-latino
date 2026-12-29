import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { APPLY_URL, HERO_PHOTO, RECRUIT_WHATSAPP } from '../config';
import { track } from '../lib/lead';

/** "Por qué trabajar con Caro": where people land after the Facebook recruiting form and from
 *  the recruiting emails. MetLife is named in text as the company of the vacancy: no logo,
 *  colours or characters without their written OK. No income figures. Never mention age. */
const COMPARE: [string, string, string][] = [
  ['Quién es', 'La compañía que respalda lo que vendes', 'La líder que te acompaña'],
  ['Trayectoria', 'Fundada en 1868, más de 150 años', 'Un equipo que se está formando ahora, en Bogotá'],
  ['Alcance', 'Presencia en más de 40 mercados', 'Contacto directo con Carolina, por WhatsApp'],
  ['Qué vendes', 'Los productos de MetLife', 'Te enseño a explicarlos con claridad'],
  ['Clientes', 'El respaldo de una marca conocida', 'Personas que ya pidieron información'],
  ['Herramientas', 'Los procesos de la compañía', 'Una app con tus leads y pendientes'],
];

const DAY: [string, string][] = [
  ['En la mañana', 'Abres la app y ves a quién llamar primero.'],
  ['Durante el día', 'Llamas, escribes y agendas citas.'],
  ['En la cita', 'Escuchas, preguntas y explicas con claridad.'],
  ['Al cierre', 'Anotas qué pasó y qué sigue.'],
];

const FAQ: [string, string][] = [
  ['¿Es presencial?', 'Sí, en Bogotá y de tiempo completo.'],
  ['¿Cómo es el pago?', 'Salario base más comisiones. Las comisiones dependen de tus resultados. En la llamada ves el esquema completo, por escrito y antes de decidir.'],
  ['¿Qué contrato es?', 'A término indefinido. Lo ves por escrito antes de decidir.'],
  ['¿Hay viajes?', 'Sí. Hay viajes nacionales e internacionales y convenciones para reconocer tu desempeño. En la llamada te contamos las condiciones.'],
  ['¿Qué perfil buscan?', 'Profesional en administración de empresas, finanzas, economía o carreras afines, con experiencia en ventas consultivas.'],
  ['¿Tengo que pagar algo?', 'No. Ni por postularte, ni por la formación, ni por entrar al equipo.'],
  ['¿Y si nunca he vendido seguros?', 'Si tienes experiencia comercial, lo demás se aprende. Para asesorar y presentar pólizas hay que cumplir los requisitos como intermediario de seguros, y te explicamos el proceso.'],
  ['¿Tengo que venderle a mi familia?', 'No es el plan. Trabajas con personas que pidieron información y con los clientes que vayas construyendo.'],
];

const waLink = `https://wa.me/${RECRUIT_WHATSAPP}?text=${encodeURIComponent('Hola Caro, vi la página para trabajar contigo y quiero saber más.')}`;

function Actions({ where }: { where: string }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={`${APPLY_URL}?utm_source=mindsetcaro&utm_medium=web&utm_campaign=trabaja-con-caro&utm_content=${where}`}
        onClick={() => track('ViewContent', { content_name: 'postular' })} className="btn-primary">
        <span>Completar mi postulación</span> <ArrowRight className="h-5 w-5" aria-hidden />
      </a>
      <a href={waLink} target="_blank" rel="noopener noreferrer" onClick={() => track('Contact', { content_name: 'recruit-whatsapp' })} className="btn-ghost">
        <MessageCircle className="h-5 w-5" aria-hidden /> Escribirle a Caro
      </a>
    </div>
  );
}

export default function TrabajaConCaro() {
  return (
    <article>
      <SEOHead title="Trabaja con Caro" canonicalUrl="https://www.mindsetcaro.com/trabaja-con-caro"
        description="Conoce el Team Mindset Caro en Bogotá: qué pone MetLife, qué pone Carolina y cómo es un día de trabajo."
        ogImage="https://www.mindsetcaro.com/mindset-caro/og-blindaje.png" />

      <section className="px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
        <div className="wrap grid items-center gap-10 md:grid-cols-[1.15fr_.85fr] md:gap-16">
          <div>
            <h1 className="font-display text-[2.55rem] font-bold leading-[1.03] tracking-[-0.035em] sm:text-6xl">
              Vende con respaldo. Crece con alguien al lado.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
              Soy Carolina Cepeda. Estoy formando un equipo comercial en Bogotá para la vacante
              <b className="text-ink"> Ejecutivo(a) Comercial Renta Alta — MetLife</b>. Si ya vendes y quieres dejar de hacerlo por tu cuenta, lee esto.
            </p>
            <div className="mt-8"><Actions where="inicio" /></div>
          </div>
          <img src={HERO_PHOTO} alt="Carolina Cepeda, Mindset Caro" width={1080} height={1440}
            className="mx-auto aspect-[4/5] w-full max-w-sm rounded-3xl object-cover object-top md:max-w-none" />
        </div>
      </section>

      <section className="bg-dark-light px-4 py-16 sm:px-6 sm:py-24">
        <div className="wrap">
          <h2 className="h2 max-w-3xl">MetLife pone el respaldo. Yo pongo el día a día.</h2>
          <p className="mt-5 max-w-2xl text-lg text-ink/75">Vas a vender productos de MetLife dentro de mi equipo. Cada parte aporta algo distinto.</p>
          <div className="mt-10 overflow-hidden rounded-3xl border border-ink/10 bg-white">
            <table className="w-full text-left text-[15px] leading-snug sm:text-base">
              <thead>
                <tr className="align-bottom">
                  <th scope="col" className="hidden p-5 sm:table-cell"><span className="sr-only">Tema</span></th>
                  <th scope="col" className="w-1/2 p-4 text-lg font-bold sm:w-[38%] sm:p-5 sm:text-xl">MetLife</th>
                  <th scope="col" className="w-1/2 bg-crimson p-4 text-lg font-bold text-white sm:w-[38%] sm:p-5 sm:text-xl">Team Mindset Caro</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-ink/10 align-top">
                    <th scope="row" className="hidden p-5 font-semibold text-ink/70 sm:table-cell">{k}</th>
                    <td className="p-4 text-ink/80 sm:p-5">{a}</td>
                    <td className="bg-crimson/[.06] p-4 font-medium text-ink sm:p-5">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink/70">MetLife es una marca de su respectivo titular. Se menciona solo para identificar la vacante.</p>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="h2">Así es un día</h2>
            <dl className="mt-8">
              {DAY.map(([k, v]) => (
                <div key={k} className="border-t border-ink/10 py-5">
                  <dt className="font-bold text-ink">{k}</dt>
                  <dd className="mt-1 text-ink/75">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="h2">Es para ti si…</h2>
            <ul className="mt-8 space-y-4 text-lg text-ink/80">
              {['Tienes experiencia comercial comprobada.', 'Cumples lo que dices, aunque nadie te mire.', 'Prefieres entender a la persona antes que hablar tú.', 'Aceptas que te corrijan y quieres crecer.'].map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 h-5 w-5 shrink-0 text-crimson" aria-hidden /> {t}</li>
              ))}
            </ul>
            <p className="mt-8 rounded-2xl bg-dark-light p-5 text-ink/80"><b className="text-ink">No es para ti</b> si buscas algo por horas o plata rápida. Prefiero decírtelo hoy.</p>
          </div>
        </div>
      </section>

      <section className="bg-dark-light px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2">Lo que más me preguntan</h2>
          <div className="mt-8">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-t border-ink/10 py-5">
                <summary className="cursor-pointer text-lg font-bold text-ink">{q}</summary>
                <p className="mt-3 leading-relaxed text-ink/75">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2">Hablemos 15 minutos</h2>
          <p className="mb-8 mt-5 text-lg text-ink/75">Tú me cuentas qué buscas y yo te digo con franqueza si veo que encajas.</p>
          <Actions where="cierre" />
          <p className="mt-8 text-sm text-ink/70">Ingresos variables según desempeño. Nunca te pediremos dinero para postularte ni para unirte al equipo.</p>
        </div>
      </section>
    </article>
  );
}
