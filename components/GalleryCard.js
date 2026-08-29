export default function GalleryCard({ product, onSelect }) {
  return (
    <button
      onClick={() => onSelect(product)}
      className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-lg border border-steel-200 bg-white text-left shadow-sm transition-shadow hover:shadow-xl"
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
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            Ver foto
          </span>
        </div>
      </div>

      <div className="p-3">
        {product.category && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-gold-dark">{product.category}</span>
        )}
        <p className="font-display text-sm font-bold uppercase leading-snug text-steel-900">{product.name}</p>
      </div>
    </button>
  )
}
