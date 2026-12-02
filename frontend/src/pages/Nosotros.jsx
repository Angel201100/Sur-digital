import { Link } from 'react-router-dom'

const pillars = [
  {
    title: 'Qué hacemos',
    text: 'Creamos sitios web, aplicaciones móviles, tiendas en línea y sistemas internos. También automatizamos procesos, integramos herramientas y damos soporte después de la entrega.',
  },
  {
    title: 'Misión',
    text: 'Entregar soluciones de software confiables que hagan más simple el trabajo diario de nuestros clientes y les permitan tomar mejores decisiones.',
  },
  {
    title: 'Visión',
    text: 'Ser el aliado tecnológico de referencia para las pymes de la región, reconocido por la calidad del trabajo y la cercanía con cada cliente.',
  },
]

export default function Nosotros() {
  return (
    <>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-dark">Quiénes somos</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">Tecnología cercana, pensada para las personas.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-soft">
            Sur Digital es una empresa de desarrollo de software que ayuda a pequeñas y medianas empresas a pasar de procesos manuales a sistemas claros, seguros y fáciles de usar.
          </p>
          <Link to="/contacto" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-bold text-white transition hover:bg-teal-dark">
            Conversemos sobre tu proyecto <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ title, text }, index) => (
            <article key={title} className="rounded-3xl border border-line bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal/15 text-sm font-bold text-teal-dark">0{index + 1}</span>
              <h2 className="mt-5 text-xl font-bold text-ink">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-ink-soft">{text}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-3xl bg-ink p-7 text-white sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-teal">Nuestro enfoque</p>
          <p className="mt-3 max-w-3xl text-2xl font-semibold leading-relaxed sm:text-3xl">
            La tecnología debe resolver problemas concretos y hacer más sencillo el trabajo de las personas.
          </p>
        </div>
      </section>
    </>
  )
}
