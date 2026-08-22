'use client'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const outOfStock = product.stock <= 0

  return (
    <div className="hex-corner group flex flex-col border border-steel-200 bg-white transition-shadow hover:shadow-lg">
      <Link href={`/producto/${product.slug}`} className="block aspect-square bg-steel-50">
        {product.images?.[0] ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.images[0]} alt={product.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#7C9CD6" strokeWidth="1.2">
              <polygon points="12,2 20,7 20,17 12,22 4,17 4,7" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="font-mono text-[11px] uppercase tracking-wider text-steel-400">{product.sku}</span>
        <Link href={`/producto/${product.slug}`} className="font-display text-base font-bold uppercase leading-snug text-steel-900 hover:text-signal">
          {product.name}
        </Link>
        <span className="text-xs text-steel-600">{product.category}</span>
        <div className="mt-2 flex items-center justify-between">
          <span className="font-mono text-lg font-bold text-steel-900">${product.price.toLocaleString('es-CO')}</span>
          <span className={`text-xs font-semibold ${outOfStock ? 'text-warn' : 'text-ok'}`}>
            {outOfStock ? 'Agotado' : `${product.stock} disp.`}
          </span>
        </div>
        <button
          disabled={outOfStock}
          onClick={() => addItem(product, 1)}
          className="mt-3 rounded bg-signal py-2 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-signal-dark disabled:cursor-not-allowed disabled:bg-steel-200 disabled:text-steel-400"
        >
          {outOfStock ? 'Sin stock' : 'Agregar al carrito'}
        </button>
      </div>
    </div>
  )
}
