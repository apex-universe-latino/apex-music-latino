import Reveal from '../components/Reveal';

const POINTS = [
  ['01', 'Protección desde el día uno', 'Una parte de tu aporte paga un seguro de vida: si algo te pasa, tu familia tiene respaldo cuando más lo necesita.*'],
  ['02', 'Ahorro invertido en el S&P 500', 'La otra parte se ahorra e invierte a largo plazo en un ETF del índice de las 500 empresas más grandes de EE. UU.'],
  ['03', 'Un horizonte de 10 años', 'Diseñado para que en 10 años recuperes el costo de la protección (según condiciones del plan) y te quedes con tu capital.'],
];

export default function QueEs() {
  return (
    <section id="que-es" className="section">
      <div className="wrap max-w-5xl">
        <Reveal>
          <p className="eyebrow">Qué es</p>
          <h2 className="h2 mt-3 max-w-2xl">Protección y ahorro, en un solo plan.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/78">
            El Blindaje Patrimonial es un seguro de vida con ahorro e inversión a largo plazo. Tu capital queda protegido
            desde el primer día, y lo que ahorras se construye hacia la meta que tú elijas.
          </p>
        </Reveal>
        <ol className="mt-12 grid gap-5 sm:grid-cols-3">
          {POINTS.map(([n, t, d]) => (
            <li key={n} className="rounded-2xl border border-ink/10 bg-dark-light p-6 shadow-sm">
              <span className="num font-mono text-sm font-bold text-crimson-glow">{n}</span>
              <h3 className="mt-3 text-lg font-extrabold tracking-tight">{t}</h3>
              <p className="mt-2 leading-relaxed text-ink/72">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
