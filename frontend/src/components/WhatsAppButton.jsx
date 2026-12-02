import { useEffect, useState } from 'react'

const whatsappUrl =
  'https://wa.me/573117006818?text=Hola%2C%20quiero%20conocer%20los%20servicios%20de%20Sur%20Digital.'

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <div className="fixed bottom-5 right-5 z-[60]">
      {open && (
        <section
          id="sur-digital-chat"
          aria-label="Chat de Sur Digital"
          className="absolute bottom-20 right-0 w-[min(22rem,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-white">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-teal font-bold text-ink">SD</span>
              <span>
                <span className="block text-sm font-bold">Sur Digital</span>
                <span className="block text-xs text-slate-300">Atención por WhatsApp</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-9 w-9 place-items-center rounded-full text-xl text-slate-200 hover:bg-white/10 hover:text-white"
              aria-label="Cerrar chat"
            >
              ×
            </button>
          </div>
          <div className="p-4">
            <p className="rounded-2xl rounded-tl-sm bg-slate-100 p-3 text-sm leading-6 text-ink">
              ¡Hola! ¿En qué podemos ayudarte? Escríbenos y continuaremos la conversación por WhatsApp.
            </p>
            <a
              href={whatsappUrl}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-700 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber"
            >
              <span aria-hidden="true">◉</span>
              Iniciar conversación
            </a>
          </div>
        </section>
      )}
      <button
        type="button"
        onClick={() => setOpen((isOpen) => !isOpen)}
        className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-xl transition hover:scale-105 hover:bg-emerald-600 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-amber"
        aria-label={open ? 'Cerrar chat con Sur Digital' : 'Abrir chat con Sur Digital'}
        aria-expanded={open}
        aria-controls="sur-digital-chat"
        title="Chat de Sur Digital"
      >
        {open ? (
          <span className="text-3xl leading-none" aria-hidden="true">×</span>
        ) : (
          <svg viewBox="0 0 32 32" className="h-7 w-7 fill-current" aria-hidden="true">
            <path d="M16 .5C7.45.5.5 7.35.5 15.8c0 2.67.7 5.29 2.03 7.6L.4 31.5l8.36-2.12a15.7 15.7 0 0 0 7.23 1.76h.01c8.55 0 15.5-6.85 15.5-15.3A15.1 15.1 0 0 0 16 .5Zm0 27.99h-.01c-2.25 0-4.46-.6-6.4-1.74l-.46-.27-4.96 1.26 1.32-4.79-.3-.49a12.55 12.55 0 0 1-1.94-6.66C3.25 8.86 8.97 3.2 16 3.2c3.4 0 6.6 1.3 9 3.67a12.3 12.3 0 0 1 3.74 8.97c0 6.98-5.72 12.65-12.74 12.65Zm6.99-9.48c-.38-.19-2.24-1.1-2.59-1.23-.35-.12-.6-.18-.85.19-.26.38-.98 1.23-1.2 1.48-.22.25-.44.28-.82.09-.38-.19-1.6-.58-3.05-1.84-1.13-.98-1.9-2.19-2.13-2.57-.22-.37-.02-.57.17-.75.17-.17.38-.44.57-.66.19-.22.25-.38.38-.63.13-.25.07-.47-.03-.66-.09-.19-.85-2.02-1.17-2.77-.31-.73-.63-.63-.85-.64l-.73-.02c-.25 0-.66.09-1.01.47-.35.38-1.33 1.29-1.33 3.14s1.36 3.64 1.55 3.89c.19.25 2.67 4.03 6.47 5.65.9.38 1.6.61 2.15.78.9.28 1.72.24 2.37.15.72-.11 2.24-.91 2.56-1.79.32-.88.32-1.63.22-1.79-.1-.16-.35-.25-.73-.44Z" />
          </svg>
        )}
      </button>
    </div>
  )
}
