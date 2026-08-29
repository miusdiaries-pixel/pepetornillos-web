const PHONE = '573102798151'

export default function AboutBlock({ photo, name = 'Luis Varón' }) {
  return (
    <div id="nosotros" className="hex-corner border border-steel-700 bg-steel-900 p-6 text-steel-100 sm:p-8">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-gold bg-steel-800">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-steel-500">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
              </svg>
            </div>
          )}
        </div>
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-gold">Quién te atiende</span>
          <p className="mt-2 text-lg leading-relaxed">
            Mi nombre es <strong className="text-white">{name}</strong>, distribuyo todo tipo de repuestos,
            autopartes para diésel y gasolina, motores, cajas y transmisión, correas, tornillería
            automotriz, accesorios y lujos — <strong className="text-white">original y de todas las referencias</strong>.
            Si no lo tengo en el momento, lo consigo. Escríbeme directo y te cotizo al instante.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${PHONE}?text=${encodeURIComponent('Hola Luis, quiero hacer una cotización.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-signal px-5 py-2.5 text-sm font-bold uppercase text-white hover:bg-signal-dark"
            >
              Cotizar por WhatsApp
            </a>
            <span className="flex items-center gap-2 rounded border border-steel-600 px-5 py-2.5 text-sm font-semibold text-steel-200">
              📍 Almacén ubicado en Kr 24 #4-26, Bogotá
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
