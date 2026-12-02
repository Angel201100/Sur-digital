import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Alert from '../components/ui/Alert.jsx'
import Carousel from '../components/Carousel.jsx'
import slides from '../data/slides.js'
import { servicesApi } from '../services/api.js'

export default function Index() {
  const [services, setServices] = useState(slides)
  const [catalogWarning, setCatalogWarning] = useState('')

  useEffect(() => {
    let active = true
    servicesApi
      .publicList()
      .then((items) => {
        if (!active) return
        if (!items.length) {
          setCatalogWarning('El catálogo de la base de datos no tiene servicios activos. Se muestran los datos de ejemplo.')
          return
        }
        setServices(
          items.map((item) => ({
            id: item.id,
            titulo: item.title,
            descripcion: item.description,
            imagen: slides[Math.max(0, item.sort_order - 1) % slides.length].imagen,
          })),
        )
        setCatalogWarning('')
      })
      .catch((error) => {
        if (active) setCatalogWarning(`${error.message} Se muestran los servicios de ejemplo.`)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-teal/20 blur-3xl" />
        <div className="absolute -bottom-48 left-1/3 h-80 w-80 rounded-full bg-amber/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:py-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-teal">
              <span className="h-2 w-2 rounded-full bg-teal" />
              Tecnología para crecer
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Tecnología que <span className="text-teal">ordena</span> tu negocio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Diseñamos y construimos software a la medida para que tu equipo trabaje mejor y tu empresa avance con claridad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contacto" className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-amber/90">
                Hablemos de tu proyecto <span aria-hidden="true">→</span>
              </Link>
              <a href="#servicios" className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/10">
                Explorar servicios
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
              <li className="flex items-center gap-2"><span className="text-teal" aria-hidden="true">✓</span> Soluciones a la medida</li>
              <li className="flex items-center gap-2"><span className="text-teal" aria-hidden="true">✓</span> Comunicación clara</li>
              <li className="flex items-center gap-2"><span className="text-teal" aria-hidden="true">✓</span> Acompañamiento técnico</li>
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-teal/20" />
            <div className="relative rounded-[2rem] border border-white/15 bg-white/[.08] p-6 shadow-2xl backdrop-blur sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-teal">De la idea al producto</p>
              <h2 className="mt-2 text-2xl font-bold text-white">Una ruta clara para avanzar</h2>
              <div className="mt-6 space-y-3">
                {[
                  ['01', 'Entendemos tu reto'],
                  ['02', 'Diseñamos la solución'],
                  ['03', 'Desarrollamos y acompañamos'],
                ].map(([number, label]) => (
                  <div key={number} className="flex items-center gap-4 rounded-xl border border-white/10 bg-ink/40 p-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal/15 text-sm font-bold text-teal">{number}</span>
                    <span className="font-semibold text-white">{label}</span>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">Tecnología alineada con el trabajo real de tu equipo.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-dark">Lo que hacemos</p>
            <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Soluciones para tu siguiente etapa</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-ink-soft">
            Explora nuestros servicios y encuentra el apoyo tecnológico que tu organización necesita.
          </p>
        </div>
        {catalogWarning && <div className="mb-5"><Alert>{catalogWarning}</Alert></div>}
        <Carousel slides={services} />
        <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl bg-slate-100 p-5 sm:flex-row sm:items-center sm:px-7">
          <p className="max-w-2xl text-sm leading-6 text-ink-soft">
            ¿No sabes cuál servicio se ajusta mejor a tu necesidad? Cuéntanos qué quieres resolver.
          </p>
          <Link to="/contacto" className="inline-flex shrink-0 items-center gap-2 font-bold text-teal-dark hover:text-ink">
            Solicitar orientación <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-dark">Cómo trabajamos</p>
            <h2 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">Un proceso claro, de principio a fin</h2>
            <p className="mt-3 leading-7 text-ink-soft">Cada proyecto empieza por entender el problema y termina con una solución que tu equipo pueda aprovechar.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ['01', 'Escuchamos', 'Conocemos tus objetivos, procesos actuales y prioridades.'],
              ['02', 'Proponemos', 'Definimos contigo el alcance y la solución más adecuada.'],
              ['03', 'Acompañamos', 'Construimos, entregamos y te ayudamos a aprovechar la solución.'],
            ].map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-line bg-paper p-6 transition hover:-translate-y-1 hover:shadow-card">
                <span className="text-sm font-bold tracking-widest text-teal-dark">{number}</span>
                <h3 className="mt-4 text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="md:col-span-3 md:max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-dark">Lo que nos guía</p>
            <h2 className="mt-2 text-3xl font-bold text-ink">Tecnología útil, hecha contigo</h2>
          </div>
          {[
            ['Cercanía', 'Entendemos tus procesos y hablamos claro en cada etapa.'],
            ['Calidad', 'Creamos soluciones útiles, accesibles y preparadas para crecer.'],
            ['Acompañamiento', 'Te ayudamos a adoptar y aprovechar la tecnología entregada.'],
          ].map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <span className="mb-4 block h-1 w-12 rounded-full bg-amber" />
              <h3 className="text-xl font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-soft">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-teal">Siguiente paso</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">Hablemos de lo que tu negocio necesita.</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Cuéntanos tu idea y exploremos juntos una solución.</p>
          </div>
          <Link to="/contacto" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber px-6 py-3 font-bold text-ink transition hover:-translate-y-0.5 hover:bg-amber/90">
            Contactar a Sur Digital <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  )
}
