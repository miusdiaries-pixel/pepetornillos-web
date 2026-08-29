'use client'
import { useEffect } from 'react'

const PHONE = '573102798151'

export default function Lightbox({ product, onClose }) {
  useEffect(() => {
    if (!product) return

    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const photoUrl = product.images?.[0] || ''
  const message = [
    `Hola, quiero cotizar este repuesto: ${product.name}`,
    product.category ? `Categoría: ${product.category}` : null,
    photoUrl ? `Foto: ${photoUrl}` : null,
  ].filter(Boolean).join('\n')

  const waUrl = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-steel-950/90 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="hex-corner flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden bg-white sm:flex-row"
      >
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-steel-900/70 text-white hover:bg-signal"
        >
          ✕
        </button>

        <div className="flex max-h-[50vh] items-center justify-center bg-steel-50 sm:max-h-[90vh] sm:w-3/5">
          {photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photoUrl} alt={product.name} className="max-h-[50vh] w-full object-contain sm:max-h-[90vh]" />
          ) : (
            <div className="flex h-64 w-full items-center justify-center text-steel-300">Sin foto</div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 sm:w-2/5">
          <div>
            {product.category && (
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-dark">{product.category}</span>
            )}
            <h2 className="mt-1 font-display text-xl font-bold uppercase leading-snug text-steel-900">{product.name}</h2>
            {product.description && <p className="mt-3 text-sm text-steel-600">{product.description}</p>}
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex items-center justify-center gap-2 rounded bg-signal py-3 font-display text-sm font-bold uppercase tracking-wide text-white hover:bg-signal-dark"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.47 1.29 4.93L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.1c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.17-1.55-1.17-2.97 0-1.41.74-2.1 1-2.39.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 2 .88 2.15.07.14.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.14-.29.3-.13.58.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.29 1.42.28.14.45.12.61-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.1 1.66.78 1.94.93.28.14.47.21.53.33.07.12.07.68-.17 1.36z" />
            </svg>
            Cotizar esta foto por WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
