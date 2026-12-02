export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-teal-dark">Sur Digital · información legal</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">Tratamiento de datos personales</h1>
      <p className="mt-4 max-w-2xl text-lg leading-7 text-ink-soft">
        Información sobre el uso de los datos compartidos al registrarte o solicitar nuestros servicios.
      </p>
      <div className="mt-8 rounded-2xl border border-amber/50 bg-amber/10 p-5 text-sm leading-6 text-ink" role="note">
        <p className="font-bold">Revisión legal recomendada</p>
        <p className="mt-1">Verifica que este contenido cumpla con la política oficial y la normativa aplicable antes de publicar el sitio.</p>
      </div>
      <div className="mt-8 space-y-6 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-9">
        <section>
          <h2 className="text-xl font-bold text-ink">Uso de la información</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Al crear una cuenta, autorizas a Sur Digital a utilizar los datos suministrados para gestionar tu registro, prestar los servicios solicitados y responder tus consultas.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-ink">Solicitudes sobre tus datos</h2>
          <p className="mt-3 leading-7 text-ink-soft">
            Puedes solicitar la consulta, actualización o eliminación de tus datos escribiendo a{' '}
            <a className="break-all font-semibold text-teal-dark underline underline-offset-4" href="mailto:miguelangel0rojas.2@gmail.com">
              miguelangel0rojas.2@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  )
}
