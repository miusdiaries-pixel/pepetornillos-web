const PHONE = '573102798151'

export default function GalleryCard({ product }) {
  const message = `Hola, quiero cotizar: ${product.name}${product.category ? ` (${product.category})` : ''}`
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative mb-4 block break-inside-avoid overflow-hidden rounded-lg border border-steel-200 bg-white shadow-sm transition-shadow hover:shadow-xl"
    >
      <div className="relative overflow-hidden bg-steel-50">
        {product.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-square w-full items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7C9CD6" strokeWidth="1.2">
              <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
        )}

        <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-steel-900/90 via-steel-900/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-white">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#25D366" aria-hidden="true">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.79.47 3.47 1.29 4.93L2 22l5.28-1.38a9.87 9.87 0 0 0 4.76 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.1c-.24.68-1.4 1.3-1.93 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.13-4.88-4.32-.14-.19-1.17-1.55-1.17-2.97 0-1.41.74-2.1 1-2.39.26-.28.57-.35.76-.35.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 2 .88 2.15.07.14.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.14.14-.29.3-.13.58.17.28.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.29 1.42.28.14.45.12.61-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.1 1.66.78 1.94.93.28.14.47.21.53.33.07.12.07.68-.17 1.36z" />
            </svg>
            Cotizar por WhatsApp
          </span>
        </div>
      </div>

      <div className="p-3">
        {product.category && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-gold-dark">{product.category}</span>
        )}
        <p className="font-display text-sm font-bold uppercase leading-snug text-steel-900">{product.name}</p>
      </div>
    </a>
  )
}
